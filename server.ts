import crypto from 'node:crypto';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const DIST_DIR = path.resolve(__dirname, 'dist');
const DATA_DIR = path.resolve(__dirname, '.data');

const ADMIN_AUTH_FILE = 'admin-auth.json';
const PORTAL_CONTENT_FILE = 'portal-content.json';
const LIVE_TALLIES_FILE = 'live-tallies.json';
const USER_VOTES_FILE = 'user-votes.json';
const COUPONS_FILE = 'coupons.json';
const COUPON_REDEMPTIONS_FILE = 'coupon-redemptions.json';

function loadFirebaseProjectId(): string {
  try {
    const raw = fsSync.readFileSync(path.resolve(__dirname, 'firebase-applet-config.json'), 'utf8');
    const parsed = JSON.parse(raw) as { projectId?: string };
    if (parsed.projectId && typeof parsed.projectId === 'string') {
      return parsed.projectId;
    }
  } catch {
    // Fallback to env below
  }
  return process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || '';
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
if (getApps().length === 0 && FIREBASE_PROJECT_ID) {
  initializeApp({ projectId: FIREBASE_PROJECT_ID });
}

const FIREBASE_ADMIN_EMAILS = new Set([
  'setsenbno@gmail.com',
  'nationalyouthvoice1@gmail.com',
]);

// In-memory random fallback for session signing when SESSION_SECRET isn't configured in env
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');
function getSessionSecret(): string {
  return process.env.SESSION_SECRET || EPHEMERAL_SECRET;
}

const VALID_SECTIONS = new Set([
  'hub',
  'pulse',
  'policy',
  'survey',
  'news',
  'report',
  'org',
]);

interface StoredAdminCredential {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

interface PortalContentRecord {
  recordId: string;
  section: string;
  targetId: string;
  operation: 'upsert' | 'delete';
  payload: Record<string, unknown>;
  updatedBy: string;
  updatedAt?: string;
}

interface AdminSessionPayload {
  sub: string;
  role: 'admin';
  iat: number;
  exp: number;
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

interface StoredCoupon {
  code: string;
  label: string;
  active: boolean;
  maxUses: number;
  usedCount: number;
  expiresAt?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

interface CouponRedemptionRecord {
  uid: string;
  email: string;
  code: string;
  redeemedAt: string;
}

interface UserVoteActionRecord {
  voiceChoice?: string;
  pulseVotes: Record<string, string>;
  completedSurveys: string[];
  supportedBills: string[];
  concernedBills: string[];
  updatedAt: string;
}

// Per-IP login rate limiter (10 failed tries per 15 minutes)
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

// Per-IP sliding window limiter for tally and coupon writes (45 requests / 60 seconds)
const TALLY_WINDOW_MS = 60 * 1000;
const MAX_TALLY_REQUESTS = 45;
const tallyRequests = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_LOGIN_ATTEMPTS;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginAttempts(ip: string): void {
  loginAttempts.delete(ip);
}

function consumeTallyRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = tallyRequests.get(ip);
  if (!entry || now > entry.resetAt) {
    if (tallyRequests.size > 5000) {
      tallyRequests.clear();
    }
    tallyRequests.set(ip, { count: 1, resetAt: now + TALLY_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_TALLY_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function resolveDataFile(fileName: string): string {
  const target = path.resolve(DATA_DIR, fileName);
  if (!target.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return target;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
}

async function readJsonFile<T>(fileName: string): Promise<T | null> {
  const target = resolveDataFile(fileName);
  try {
    const raw = await fs.readFile(target, 'utf8');
    return JSON.parse(raw) as T;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') return null;
    throw err;
  }
}

async function writeJsonFileAtomic(
  fileName: string,
  data: unknown,
  exclusive = false
): Promise<void> {
  await ensureDataDir();
  const target = resolveDataFile(fileName);
  const serialized = JSON.stringify(data, null, 2);

  if (exclusive) {
    await fs.writeFile(target, serialized, { encoding: 'utf8', mode: 0o600, flag: 'wx' });
    return;
  }

  const tmpPath = resolveDataFile(`${fileName}.${crypto.randomBytes(6).toString('hex')}.tmp`);
  await fs.writeFile(tmpPath, serialized, { encoding: 'utf8', mode: 0o600 });
  await fs.rename(tmpPath, target);
}

function hashPasswordScrypt(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPasswordScrypt(password: string, salt: string, storedHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(storedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function constantTimeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signAdminToken(username: string): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + 8 * 60 * 60 * 1000; // 8 hours
  const payload: AdminSessionPayload = {
    sub: username,
    role: 'admin',
    iat: now,
    exp: expiresAt,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url');
  return { token: `${payloadB64}.${sigB64}`, expiresAt };
}

function verifyAdminToken(token: string): AdminSessionPayload | null {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url');

  const sigBuf = Buffer.from(sigB64, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as AdminSessionPayload;
    if (parsed.role !== 'admin' || typeof parsed.sub !== 'string' || parsed.exp <= Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function verifyFirebaseIdTokenString(token: string): Promise<VerifiedFirebaseUser | null> {
  if (!token || getApps().length === 0) return null;
  try {
    const decoded = await getAuth().verifyIdToken(token);
    if (!decoded.uid) return null;
    return {
      uid: decoded.uid,
      email: typeof decoded.email === 'string' ? decoded.email : '',
      emailVerified: Boolean(decoded.email_verified),
    };
  } catch {
    return null;
  }
}

interface AuthenticatedRequest extends Request {
  adminSession?: AdminSessionPayload;
  adminActor?: string;
  firebaseUser?: VerifiedFirebaseUser;
}

function requireAdminSession(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Админ эрхээр нэвтэрнэ үү.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifyAdminToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Админ нэвтрэлтийн хугацаа дууссан эсвэл хүчингүй байна.' });
    return;
  }
  req.adminSession = payload;
  req.adminActor = payload.sub;
  next();
}

async function requireAnyAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Админ эрхээр нэвтэрнэ үү.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();

  const serverPayload = verifyAdminToken(token);
  if (serverPayload) {
    req.adminSession = serverPayload;
    req.adminActor = serverPayload.sub;
    next();
    return;
  }

  const fbUser = await verifyFirebaseIdTokenString(token);
  if (fbUser && fbUser.emailVerified && FIREBASE_ADMIN_EMAILS.has(fbUser.email.toLowerCase())) {
    req.firebaseUser = fbUser;
    req.adminActor = fbUser.email;
    next();
    return;
  }

  res.status(403).json({ error: 'Энэ үйлдлийг гүйцэтгэх админ эрх хүрэлцэхгүй байна.' });
}

async function requireFirebaseAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Энэ үйлдлийг хийхийн тулд эхлээд бүртгэлээрээ нэвтэрнэ үү.',
      code: 'AUTH_REQUIRED',
    });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const fbUser = await verifyFirebaseIdTokenString(token);
  if (!fbUser) {
    res.status(401).json({
      error: 'Нэвтрэлтийн хугацаа дууссан эсвэл баталгаажаагүй байна. Дахин нэвтэрнэ үү.',
      code: 'AUTH_REQUIRED',
    });
    return;
  }

  if (!fbUser.emailVerified) {
    res.status(403).json({
      error: 'Санал өгөх болон эрх баталгаажуулахын тулд и-мэйл хаягаа баталгаажуулна уу.',
      code: 'EMAIL_NOT_VERIFIED',
    });
    return;
  }

  req.firebaseUser = fbUser;
  next();
}

function getEnvAdminConfig(): { username: string; passcode: string } | null {
  const passcode = (process.env.ADMIN_PASSCODE || '').trim();
  if (!passcode) return null;
  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  return { username, passcode };
}

function validateUsername(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(trimmed)) return null;
  return trimmed;
}

function validatePassword(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  if (raw.length < 8 || raw.length > 128) return null;
  return raw;
}

function sanitizeTargetId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const clean = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
  if (!clean) return null;
  return clean;
}

function normalizeCouponCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const normalized = raw.trim().replace(/\s+/g, '-').toUpperCase();
  if (!/^[A-Z0-9_-]{4,64}$/.test(normalized)) return null;
  return normalized;
}

function isCouponExpired(expiresAt?: string): boolean {
  if (!expiresAt || !expiresAt.trim()) return false;
  const trimmed = expiresAt.trim();
  const targetMs = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? Date.parse(`${trimmed}T23:59:59.999Z`)
    : Date.parse(trimmed);
  if (Number.isNaN(targetMs)) return false;
  return Date.now() > targetMs;
}

function sanitizeServerUrl(raw: unknown, allowRelativeAssets = false): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (allowRelativeAssets && trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }
  if (trimmed.startsWith('//') || /[\u0000-\u001f\u007f]/.test(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function sanitizePortalPayload(raw: Record<string, unknown>): Record<string, unknown> {
  const cleaned: Record<string, unknown> = { ...raw };
  const urlFields: { key: string; allowRelative: boolean }[] = [
    { key: 'externalUrl', allowRelative: false },
    { key: 'websiteUrl', allowRelative: false },
    { key: 'imageUrl', allowRelative: true },
    { key: 'coverImageUrl', allowRelative: true },
  ];
  for (const field of urlFields) {
    if (field.key in cleaned) {
      const safe = sanitizeServerUrl(cleaned[field.key], field.allowRelative);
      if (safe) {
        cleaned[field.key] = safe;
      } else {
        delete cleaned[field.key];
      }
    }
  }
  return cleaned;
}

const INITIAL_SINGLE_USE_COUPON_CODES: readonly string[] = [
  'NYV-001-KQ7', 'NYV-002-MP4', 'NYV-003-RX9', 'NYV-004-TW2', 'NYV-005-BC8',
  'NYV-006-JD5', 'NYV-007-VN3', 'NYV-008-HF6', 'NYV-009-QP1', 'NYV-010-ZM4',
  'NYV-011-KQ7', 'NYV-012-MP4', 'NYV-013-RX9', 'NYV-014-TW2', 'NYV-015-BC8',
  'NYV-016-JD5', 'NYV-017-VN3', 'NYV-018-HF6', 'NYV-019-QP1', 'NYV-020-ZM4',
  'NYV-021-KQ7', 'NYV-022-MP4', 'NYV-023-RX9', 'NYV-024-TW2', 'NYV-025-BC8',
  'NYV-026-JD5', 'NYV-027-VN3', 'NYV-028-HF6', 'NYV-029-QP1', 'NYV-030-ZM4',
  'NYV-031-KQ7', 'NYV-032-MP4', 'NYV-033-RX9', 'NYV-034-TW2', 'NYV-035-BC8',
  'NYV-036-JD5', 'NYV-037-VN3', 'NYV-038-HF6', 'NYV-039-QP1', 'NYV-040-ZM4',
  'NYV-041-KQ7', 'NYV-042-MP4', 'NYV-043-RX9', 'NYV-044-TW2', 'NYV-045-BC8',
  'NYV-046-JD5', 'NYV-047-VN3', 'NYV-048-HF6', 'NYV-049-QP1', 'NYV-050-ZM4',
];

async function readPortalRecords(): Promise<PortalContentRecord[]> {
  const stored = await readJsonFile<{ records?: PortalContentRecord[] }>(PORTAL_CONTENT_FILE);
  if (!stored || !Array.isArray(stored.records)) return [];
  return stored.records;
}

async function readCoupons(): Promise<StoredCoupon[]> {
  const stored = await readJsonFile<{ seededInitial50?: boolean; coupons?: StoredCoupon[] }>(
    COUPONS_FILE
  );
  if (!stored || !Array.isArray(stored.coupons)) return [];
  return stored.coupons;
}

async function writeCoupons(coupons: StoredCoupon[]): Promise<void> {
  await writeJsonFileAtomic(COUPONS_FILE, {
    seededInitial50: true,
    coupons,
  });
}

async function ensureSeedCoupons(): Promise<void> {
  const stored = await readJsonFile<{ seededInitial50?: boolean; coupons?: StoredCoupon[] }>(
    COUPONS_FILE
  );
  if (stored?.seededInitial50 && Array.isArray(stored.coupons)) {
    return;
  }

  const existing = Array.isArray(stored?.coupons) ? stored.coupons : [];
  const existingCodes = new Set(existing.map((c) => c.code));
  const nowIso = new Date().toISOString();
  const nextCoupons = [...existing];

  for (const code of INITIAL_SINGLE_USE_COUPON_CODES) {
    if (!existingCodes.has(code)) {
      nextCoupons.push({
        code,
        label: `Youth Hub нэг удаагийн эрх (${code.slice(4, 7)})`,
        active: true,
        maxUses: 1,
        usedCount: 0,
        createdBy: 'system_seed',
        createdAt: nowIso,
        updatedAt: nowIso,
      });
    }
  }

  await writeCoupons(nextCoupons);
}

async function readCouponRedemptions(): Promise<Record<string, CouponRedemptionRecord>> {
  const stored = await readJsonFile<{ redemptions?: Record<string, CouponRedemptionRecord> }>(
    COUPON_REDEMPTIONS_FILE
  );
  if (!stored || !stored.redemptions || typeof stored.redemptions !== 'object') return {};
  return stored.redemptions;
}

interface StoredLiveTallies {
  voiceVotes: Record<string, number>;
  pulseVotes: Record<string, Record<string, number>>;
  surveyCounts: Record<string, number>;
  policySupport: Record<string, number>;
  policyConcern: Record<string, number>;
  regionHits: Record<'ulaanbaatar' | 'central' | 'khangai' | 'western' | 'eastern', number>;
  ageHits: Record<'15–19' | '20–24' | '25–29' | '30–34', number>;
  updatedAt: string;
}

const VALID_REGIONS = new Set(['ulaanbaatar', 'central', 'khangai', 'western', 'eastern']);
const VALID_AGE_GROUPS = new Set(['15–19', '20–24', '25–29', '30–34']);

function defaultLiveTallies(): StoredLiveTallies {
  return {
    voiceVotes: {},
    pulseVotes: {},
    surveyCounts: {},
    policySupport: {},
    policyConcern: {},
    regionHits: { ulaanbaatar: 0, central: 0, khangai: 0, western: 0, eastern: 0 },
    ageHits: { '15–19': 0, '20–24': 0, '25–29': 0, '30–34': 0 },
    updatedAt: '',
  };
}

function defaultUserVoteRecord(): UserVoteActionRecord {
  return {
    pulseVotes: {},
    completedSurveys: [],
    supportedBills: [],
    concernedBills: [],
    updatedAt: '',
  };
}

async function readLiveTallies(): Promise<StoredLiveTallies> {
  const stored = await readJsonFile<Partial<StoredLiveTallies>>(LIVE_TALLIES_FILE);
  const base = defaultLiveTallies();
  if (!stored || typeof stored !== 'object') return base;
  return {
    voiceVotes: stored.voiceVotes && typeof stored.voiceVotes === 'object' ? stored.voiceVotes : {},
    pulseVotes: stored.pulseVotes && typeof stored.pulseVotes === 'object' ? stored.pulseVotes : {},
    surveyCounts: stored.surveyCounts && typeof stored.surveyCounts === 'object' ? stored.surveyCounts : {},
    policySupport: stored.policySupport && typeof stored.policySupport === 'object' ? stored.policySupport : {},
    policyConcern: stored.policyConcern && typeof stored.policyConcern === 'object' ? stored.policyConcern : {},
    regionHits: { ...base.regionHits, ...(stored.regionHits ?? {}) },
    ageHits: { ...base.ageHits, ...(stored.ageHits ?? {}) },
    updatedAt: typeof stored.updatedAt === 'string' ? stored.updatedAt : '',
  };
}

async function readAllUserVotes(): Promise<Record<string, UserVoteActionRecord>> {
  const stored = await readJsonFile<{ users?: Record<string, UserVoteActionRecord> }>(
    USER_VOTES_FILE
  );
  if (!stored || !stored.users || typeof stored.users !== 'object') return {};
  return stored.users;
}

async function createServer(): Promise<void> {
  await ensureSeedCoupons();
  const app = express();
  app.set('trust proxy', 1);

  // Baseline security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store');
    }
    next();
  });

  app.use(express.json({ limit: '256kb' }));

  // Healthcheck
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'nyv-portal',
      mode: IS_PROD ? 'production' : 'development',
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  // Admin Auth Status (never reveals credentials)
  app.get('/api/admin/status', async (_req, res, next) => {
    try {
      const envConfig = getEnvAdminConfig();
      if (envConfig) {
        res.json({ configured: true, source: 'env' });
        return;
      }
      const stored = await readJsonFile<StoredAdminCredential>(ADMIN_AUTH_FILE);
      res.json({
        configured: Boolean(stored?.username && stored?.passwordHash),
        source: stored ? 'local_setup' : 'unconfigured',
      });
    } catch (err) {
      next(err);
    }
  });

  // First-Run Admin Setup (locks permanently once claimed or when ADMIN_PASSCODE env is set)
  app.post('/api/admin/setup', async (req, res, next) => {
    try {
      const ip = getClientIp(req);
      if (isRateLimited(ip)) {
        res.status(429).json({
          error: 'Хэт олон оролдлого хийлээ. 15 минутын дараа дахин оролдоно уу.',
        });
        return;
      }
      const envConfig = getEnvAdminConfig();
      if (envConfig) {
        recordFailedAttempt(ip);
        res.status(403).json({
          error: 'Серверийн орчны хувьсагчаар админ эрх аль хэдийн тохируулагдсан байна.',
        });
        return;
      }

      const existing = await readJsonFile<StoredAdminCredential>(ADMIN_AUTH_FILE);
      if (existing) {
        res.status(409).json({
          error: 'Анхны админ аль хэдийн бүртгэгдсэн байна. Нэвтрэх хэсгээр орно уу.',
        });
        return;
      }

      const username = validateUsername(req.body?.username);
      const password = validatePassword(req.body?.password);
      if (!username) {
        res.status(400).json({
          error: 'Админ нэвтрэх нэр 3–32 тэмдэгт (латин үсэг, тоо, . _ -) байх ёстой.',
        });
        return;
      }
      if (!password) {
        res.status(400).json({
          error: 'Нууц үг хамгийн багадаа 8 тэмдэгт урттай байх ёстой.',
        });
        return;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      const passwordHash = hashPasswordScrypt(password, salt);
      const nowIso = new Date().toISOString();

      const cred: StoredAdminCredential = {
        username,
        salt,
        passwordHash,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      try {
        await writeJsonFileAtomic(ADMIN_AUTH_FILE, cred, true);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === 'EEXIST') {
          res.status(409).json({ error: 'Анхны админ аль хэдийн үүссэн байна.' });
          return;
        }
        throw err;
      }

      const { token, expiresAt } = signAdminToken(username);
      res.status(201).json({
        token,
        admin: { username, role: 'admin', expiresAt },
      });
    } catch (err) {
      next(err);
    }
  });

  // Admin Login (Username + Password)
  app.post('/api/admin/login', async (req, res, next) => {
    try {
      const ip = getClientIp(req);
      if (isRateLimited(ip)) {
        res.status(429).json({
          error: 'Хэт олон удаа буруу оролдлого хийлээ. 15 минутын дараа дахин оролдоно уу.',
        });
        return;
      }

      const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (!username || !password) {
        res.status(400).json({ error: 'Админ нэр болон нууц үгээ бүрэн оруулна уу.' });
        return;
      }

      const envConfig = getEnvAdminConfig();
      if (envConfig) {
        const userOk = constantTimeStringMatch(username.toLowerCase(), envConfig.username.toLowerCase());
        const passOk = constantTimeStringMatch(password, envConfig.passcode);
        if (!userOk || !passOk) {
          recordFailedAttempt(ip);
          res.status(401).json({ error: 'Админ нэр эсвэл нууц үг буруу байна.' });
          return;
        }
        clearLoginAttempts(ip);
        const { token, expiresAt } = signAdminToken(envConfig.username);
        res.json({ token, admin: { username: envConfig.username, role: 'admin', expiresAt } });
        return;
      }

      const stored = await readJsonFile<StoredAdminCredential>(ADMIN_AUTH_FILE);
      if (!stored) {
        res.status(404).json({
          error: 'Админ бүртгэл хараахан үүсээгүй байна. Анхны админ үүсгэнэ үү.',
        });
        return;
      }

      const userOk = constantTimeStringMatch(username.toLowerCase(), stored.username.toLowerCase());
      const passOk = verifyPasswordScrypt(password, stored.salt, stored.passwordHash);
      if (!userOk || !passOk) {
        recordFailedAttempt(ip);
        res.status(401).json({ error: 'Админ нэр эсвэл нууц үг буруу байна.' });
        return;
      }

      clearLoginAttempts(ip);
      const { token, expiresAt } = signAdminToken(stored.username);
      res.json({ token, admin: { username: stored.username, role: 'admin', expiresAt } });
    } catch (err) {
      next(err);
    }
  });

  // Verify Current Admin Session Token
  app.get('/api/admin/me', requireAdminSession, (req: AuthenticatedRequest, res) => {
    res.json({
      authenticated: true,
      admin: {
        username: req.adminSession!.sub,
        role: 'admin',
        expiresAt: req.adminSession!.exp,
      },
    });
  });

  // Admin Coupon Management (Protected by Server Admin Token OR Firebase Admin ID Token)
  app.get(
    '/api/admin/coupons',
    requireAnyAdmin,
    async (_req: AuthenticatedRequest, res, next) => {
      try {
        await ensureSeedCoupons();
        const [coupons, redemptions] = await Promise.all([
          readCoupons(),
          readCouponRedemptions(),
        ]);

        const redemptionsByCode = new Map<string, CouponRedemptionRecord>();
        for (const rec of Object.values(redemptions)) {
          const prev = redemptionsByCode.get(rec.code);
          if (!prev || rec.redeemedAt > prev.redeemedAt) {
            redemptionsByCode.set(rec.code, rec);
          }
        }

        const enriched = [...coupons]
          .sort((a, b) => a.code.localeCompare(b.code, 'en', { numeric: true }))
          .map((c) => {
            const receipt = redemptionsByCode.get(c.code);
            return {
              ...c,
              ...(receipt
                ? {
                    redeemedByUid: receipt.uid,
                    redeemedByEmail: receipt.email,
                    redeemedAt: receipt.redeemedAt,
                  }
                : {}),
            };
          });

        res.json({ coupons: enriched });
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    '/api/admin/coupons/upsert',
    requireAnyAdmin,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        await ensureSeedCoupons();
        const code = normalizeCouponCode(req.body?.code);
        if (!code) {
          res.status(400).json({
            error: 'Купон код 4–64 тэмдэгт урттай, зөвхөн латин үсэг, тоо, _ болон - агуулсан байх ёстой.',
          });
          return;
        }

        const label =
          typeof req.body?.label === 'string' && req.body.label.trim()
            ? req.body.label.trim().slice(0, 120)
            : `Youth Hub эрх (${code})`;

        const active = req.body?.active !== false;
        const maxUsesRaw = Number(req.body?.maxUses ?? 1);
        const maxUses =
          Number.isFinite(maxUsesRaw) && maxUsesRaw >= 0
            ? Math.min(1000000, Math.floor(maxUsesRaw))
            : 1;
        const expiresAt =
          typeof req.body?.expiresAt === 'string' && req.body.expiresAt.trim()
            ? req.body.expiresAt.trim().slice(0, 64)
            : undefined;

        const existingCoupons = await readCoupons();
        const prev = existingCoupons.find((c) => c.code === code);
        const nowIso = new Date().toISOString();

        const nextCoupon: StoredCoupon = {
          code,
          label,
          active,
          maxUses,
          usedCount: prev ? prev.usedCount : 0,
          ...(expiresAt ? { expiresAt } : {}),
          createdBy: prev ? prev.createdBy : req.adminActor || 'admin',
          createdAt: prev ? prev.createdAt : nowIso,
          updatedAt: nowIso,
        };

        const filtered = existingCoupons.filter((c) => c.code !== code).slice(0, 1999);
        filtered.unshift(nextCoupon);
        await writeCoupons(filtered);
        res.json({ coupon: nextCoupon });
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    '/api/admin/coupons/delete',
    requireAnyAdmin,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        await ensureSeedCoupons();
        const code = normalizeCouponCode(req.body?.code);
        if (!code) {
          res.status(400).json({ error: 'Устгах купон кодын формат буруу байна.' });
          return;
        }
        const existingCoupons = await readCoupons();
        const filtered = existingCoupons.filter((c) => c.code !== code);
        await writeCoupons(filtered);
        res.json({ ok: true, code });
      } catch (err) {
        next(err);
      }
    }
  );

  // Authenticated Youth Hub Coupon Status & Redemption
  app.get(
    '/api/coupons/status',
    requireFirebaseAuth,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const uid = req.firebaseUser!.uid;
        const redemptions = await readCouponRedemptions();
        const record = redemptions[uid];
        res.json({
          unlocked: Boolean(record?.code),
          redeemedCouponCode: record?.code ?? null,
          unlockedAt: record?.redeemedAt ?? null,
        });
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    '/api/coupons/redeem',
    requireFirebaseAuth,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        await ensureSeedCoupons();
        const ip = getClientIp(req);
        if (consumeTallyRateLimit(ip)) {
          res.status(429).json({
            error: 'Хэт олон удаа купон шалгалаа. Түр хүлээгээд дахин оролдоно уу.',
            code: 'RATE_LIMITED',
          });
          return;
        }

        const uid = req.firebaseUser!.uid;
        const email = req.firebaseUser!.email;
        const redemptions = await readCouponRedemptions();
        const existingReceipt = redemptions[uid];

        const rawCode = typeof req.body?.code === 'string' ? req.body.code : '';
        if (!rawCode.trim()) {
          res.status(400).json({
            error: 'Купон кодоо оруулна уу. Youth Hub хэсэгт нэвтрэхийн тулд төлбөр баталгаажуулах код шаардлагатай.',
            code: 'COUPON_EMPTY',
          });
          return;
        }

        const normalized = normalizeCouponCode(rawCode);
        if (!normalized) {
          res.status(400).json({
            error: 'Купон кодын формат буруу байна (хамгийн багадаа 4 тэмдэгт, зөвхөн латин үсэг, тоо, - эсвэл _).',
            code: 'COUPON_INVALID_FORMAT',
          });
          return;
        }

        // Strict 1-account = 1-coupon rule: an account that already redeemed a coupon cannot consume another
        if (existingReceipt) {
          if (constantTimeStringMatch(existingReceipt.code, normalized)) {
            res.json({
              unlocked: true,
              redeemedCouponCode: existingReceipt.code,
              unlockedAt: existingReceipt.redeemedAt,
              alreadyUnlocked: true,
            });
            return;
          }
          res.status(409).json({
            unlocked: true,
            redeemedCouponCode: existingReceipt.code,
            unlockedAt: existingReceipt.redeemedAt,
            error: 'Нэг бүртгэлд зөвхөн 1 купон код ашиглах боломжтой. Таны бүртгэл өөр купон кодоор аль хэдийн нээгдсэн байна.',
            code: 'ACCOUNT_ALREADY_REDEEMED',
          });
          return;
        }

        const coupons = await readCoupons();
        let matched: StoredCoupon | null = null;
        for (const coupon of coupons) {
          if (constantTimeStringMatch(coupon.code, normalized)) {
            matched = coupon;
          }
        }

        if (!matched) {
          res.status(404).json({
            error: 'Оруулсан купон код бүртгэлгүй эсвэл буруу байна. Төлбөр төлсний дараа олгосон зөв кодоо оруулна уу.',
            code: 'COUPON_NOT_FOUND',
          });
          return;
        }

        if (matched.maxUses > 0 && matched.usedCount >= matched.maxUses) {
          res.status(409).json({
            error: 'Энэ купон код аль хэдийн ашиглагдаж хүчингүй болсон байна. Нэг купоныг зөвхөн нэг удаа ашиглана.',
            code: 'COUPON_EXHAUSTED',
          });
          return;
        }

        if (!matched.active) {
          res.status(403).json({
            error: 'Энэ купон код хүчингүй эсвэл идэвхгүй төлөвт шилжсэн байна.',
            code: 'COUPON_INACTIVE',
          });
          return;
        }

        if (isCouponExpired(matched.expiresAt)) {
          res.status(403).json({
            error: 'Энэ купон кодын хүчинтэй хугацаа дууссан байна.',
            code: 'COUPON_EXPIRED',
          });
          return;
        }

        const nowIso = new Date().toISOString();
        const nextUsedCount = matched.usedCount + 1;
        const exhaustedNow = matched.maxUses > 0 && nextUsedCount >= matched.maxUses;

        const updatedCoupons = coupons.map((c) =>
          c.code === matched!.code
            ? {
                ...c,
                usedCount: nextUsedCount,
                active: exhaustedNow ? false : c.active,
                updatedAt: nowIso,
              }
            : c
        );
        redemptions[uid] = {
          uid,
          email,
          code: matched.code,
          redeemedAt: nowIso,
        };

        await writeCoupons(updatedCoupons);
        await writeJsonFileAtomic(COUPON_REDEMPTIONS_FILE, { redemptions });

        res.json({
          unlocked: true,
          redeemedCouponCode: matched.code,
          unlockedAt: nowIso,
        });
      } catch (err) {
        next(err);
      }
    }
  );

  // Public Read: Server-persisted Portal Content Overrides
  app.get('/api/portal-content', async (_req, res, next) => {
    try {
      const records = await readPortalRecords();
      res.json({ records });
    } catch (err) {
      next(err);
    }
  });

  // Protected Write: Upsert Portal Item
  app.post(
    '/api/portal-content/upsert',
    requireAnyAdmin,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const section = req.body?.section;
        if (typeof section !== 'string' || !VALID_SECTIONS.has(section)) {
          res.status(400).json({ error: 'Буруу хэсгийн төрөл байна.' });
          return;
        }
        const targetId = sanitizeTargetId(req.body?.targetId);
        if (!targetId) {
          res.status(400).json({ error: 'Бичлэгийн ID буруу байна.' });
          return;
        }
        const payload = req.body?.payload;
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
          res.status(400).json({ error: 'Хадгалах мэдээллийн бүтэц буруу байна.' });
          return;
        }
        const payloadObj = payload as Record<string, unknown>;
        if (Object.keys(payloadObj).length > 25) {
          res.status(400).json({ error: 'Талбарын тоо зөвшөөрөгдөх хязгаараас хэтэрсэн байна.' });
          return;
        }
        if (JSON.stringify(payloadObj).length > 32768) {
          res.status(413).json({ error: 'Мэдээллийн хэмжээ 32KB-аас хэтэрсэн байна.' });
          return;
        }

        const safePayload = sanitizePortalPayload(payloadObj);
        const recordId = `${section}__${targetId}`.slice(0, 128);
        const nextRecord: PortalContentRecord = {
          recordId,
          section,
          targetId,
          operation: 'upsert',
          payload: safePayload,
          updatedBy: req.adminActor || 'admin',
          updatedAt: new Date().toISOString(),
        };

        const existing = await readPortalRecords();
        const filtered = existing.filter((r) => r.recordId !== recordId).slice(0, 249);
        filtered.unshift(nextRecord);
        await writeJsonFileAtomic(PORTAL_CONTENT_FILE, { records: filtered });

        res.json({ record: nextRecord });
      } catch (err) {
        next(err);
      }
    }
  );

  // Protected Write: Delete / Hide Portal Item
  app.post(
    '/api/portal-content/delete',
    requireAnyAdmin,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const section = req.body?.section;
        if (typeof section !== 'string' || !VALID_SECTIONS.has(section)) {
          res.status(400).json({ error: 'Буруу хэсгийн төрөл байна.' });
          return;
        }
        const targetId = sanitizeTargetId(req.body?.targetId);
        if (!targetId) {
          res.status(400).json({ error: 'Бичлэгийн ID буруу байна.' });
          return;
        }

        const isSeedItem = Boolean(req.body?.isSeedItem);
        const recordId = `${section}__${targetId}`.slice(0, 128);
        const existing = await readPortalRecords();
        const filtered = existing.filter((r) => r.recordId !== recordId);

        if (isSeedItem) {
          const tombstone: PortalContentRecord = {
            recordId,
            section,
            targetId,
            operation: 'delete',
            payload: {},
            updatedBy: req.adminActor || 'admin',
            updatedAt: new Date().toISOString(),
          };
          filtered.unshift(tombstone);
          await writeJsonFileAtomic(PORTAL_CONTENT_FILE, { records: filtered });
          res.json({ record: tombstone });
        } else {
          await writeJsonFileAtomic(PORTAL_CONTENT_FILE, { records: filtered });
          res.json({ record: null });
        }
      } catch (err) {
        next(err);
      }
    }
  );

  // Public Read: Live Participation Tallies (starts cleanly at 0)
  app.get('/api/live-tallies', async (_req, res, next) => {
    try {
      const tallies = await readLiveTallies();
      res.json({ tallies });
    } catch (err) {
      next(err);
    }
  });

  // Authenticated Read: Current Signed-in User's Voted Actions
  app.get(
    '/api/live-tallies/my-actions',
    requireFirebaseAuth,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const uid = req.firebaseUser!.uid;
        const allUserVotes = await readAllUserVotes();
        const record = allUserVotes[uid] ?? defaultUserVoteRecord();
        res.json({ actions: record });
      } catch (err) {
        next(err);
      }
    }
  );

  // Authenticated Write: Record Verified Member Vote / Survey / Policy Action (1 vote per UID)
  app.post(
    '/api/live-tallies/record',
    requireFirebaseAuth,
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const ip = getClientIp(req);
        if (consumeTallyRateLimit(ip)) {
          res.status(429).json({
            error: 'Хэт олон санал богино хугацаанд илгээгдлээ. Түр хүлээгээд дахин оролдоно уу.',
          });
          return;
        }

        const uid = req.firebaseUser!.uid;
        const kind = req.body?.kind;
        const targetId = sanitizeTargetId(req.body?.targetId);
        const optionId = req.body?.optionId ? sanitizeTargetId(req.body.optionId) : null;
        const delta = req.body?.delta === -1 ? -1 : 1;
        const region =
          typeof req.body?.region === 'string' && VALID_REGIONS.has(req.body.region)
            ? (req.body.region as keyof StoredLiveTallies['regionHits'])
            : null;
        const ageGroup =
          typeof req.body?.ageGroup === 'string' && VALID_AGE_GROUPS.has(req.body.ageGroup)
            ? (req.body.ageGroup as keyof StoredLiveTallies['ageHits'])
            : null;

        if (!targetId) {
          res.status(400).json({ error: 'Оролцооны ID буруу байна.' });
          return;
        }

        const tallies = await readLiveTallies();
        const allUserVotes = await readAllUserVotes();
        const userRecord: UserVoteActionRecord = {
          ...defaultUserVoteRecord(),
          ...(allUserVotes[uid] ?? {}),
          pulseVotes: { ...(allUserVotes[uid]?.pulseVotes ?? {}) },
          completedSurveys: [...(allUserVotes[uid]?.completedSurveys ?? [])],
          supportedBills: [...(allUserVotes[uid]?.supportedBills ?? [])],
          concernedBills: [...(allUserVotes[uid]?.concernedBills ?? [])],
        };

        let shouldCountDemographics = false;

        if (kind === 'voice') {
          if (userRecord.voiceChoice) {
            res.status(409).json({
              error: 'Та үндсэн санал асуулгад аль хэдийн санал өгсөн байна.',
              code: 'ALREADY_VOTED',
            });
            return;
          }
          if (!(targetId in tallies.voiceVotes) && Object.keys(tallies.voiceVotes).length >= 50) {
            res.status(400).json({ error: 'Саналын сонголтын хязгаарт хүрсэн байна.' });
            return;
          }
          tallies.voiceVotes[targetId] = Math.max(0, Number(tallies.voiceVotes[targetId] ?? 0) + 1);
          userRecord.voiceChoice = targetId;
          shouldCountDemographics = true;
        } else if (kind === 'pulse') {
          if (!optionId) {
            res.status(400).json({ error: 'Саналын сонголт буруу байна.' });
            return;
          }
          if (userRecord.pulseVotes[targetId]) {
            res.status(409).json({
              error: 'Та энэ асуулгад аль хэдийн санал өгсөн байна.',
              code: 'ALREADY_VOTED',
            });
            return;
          }
          if (!(targetId in tallies.pulseVotes) && Object.keys(tallies.pulseVotes).length >= 100) {
            res.status(400).json({ error: 'Санал асуулгын хязгаарт хүрсэн байна.' });
            return;
          }
          const qMap = tallies.pulseVotes[targetId] ?? {};
          if (!(optionId in qMap) && Object.keys(qMap).length >= 30) {
            res.status(400).json({ error: 'Сонголтын хязгаарт хүрсэн байна.' });
            return;
          }
          qMap[optionId] = Math.max(0, Number(qMap[optionId] ?? 0) + 1);
          tallies.pulseVotes[targetId] = qMap;
          userRecord.pulseVotes[targetId] = optionId;
          shouldCountDemographics = true;
        } else if (kind === 'survey') {
          if (userRecord.completedSurveys.includes(targetId)) {
            res.status(409).json({
              error: 'Та энэ судалгаанд аль хэдийн оролцсон байна.',
              code: 'ALREADY_VOTED',
            });
            return;
          }
          if (!(targetId in tallies.surveyCounts) && Object.keys(tallies.surveyCounts).length >= 100) {
            res.status(400).json({ error: 'Судалгааны хязгаарт хүрсэн байна.' });
            return;
          }
          tallies.surveyCounts[targetId] = Math.max(0, Number(tallies.surveyCounts[targetId] ?? 0) + 1);
          userRecord.completedSurveys.push(targetId);
          shouldCountDemographics = true;
        } else if (kind === 'policy_support') {
          if (!(targetId in tallies.policySupport) && Object.keys(tallies.policySupport).length >= 200) {
            res.status(400).json({ error: 'Хуулийн бичлэгийн хязгаарт хүрсэн байна.' });
            return;
          }
          const alreadySupported = userRecord.supportedBills.includes(targetId);
          if (delta === 1) {
            if (alreadySupported) {
              res.status(409).json({
                error: 'Та энэ бодлогын төсөлд дэмжлэг өгсөн байна.',
                code: 'ALREADY_VOTED',
              });
              return;
            }
            userRecord.supportedBills.push(targetId);
            tallies.policySupport[targetId] = Math.max(
              0,
              Number(tallies.policySupport[targetId] ?? 0) + 1
            );
            if (!userRecord.concernedBills.includes(targetId)) {
              shouldCountDemographics = true;
            }
          } else if (alreadySupported) {
            userRecord.supportedBills = userRecord.supportedBills.filter((id) => id !== targetId);
            tallies.policySupport[targetId] = Math.max(
              0,
              Number(tallies.policySupport[targetId] ?? 0) - 1
            );
          }
        } else if (kind === 'policy_concern') {
          if (!(targetId in tallies.policyConcern) && Object.keys(tallies.policyConcern).length >= 200) {
            res.status(400).json({ error: 'Хуулийн бичлэгийн хязгаарт хүрсэн байна.' });
            return;
          }
          const alreadyConcerned = userRecord.concernedBills.includes(targetId);
          if (delta === 1) {
            if (alreadyConcerned) {
              res.status(409).json({
                error: 'Та энэ бодлогын төсөлд санал өгсөн байна.',
                code: 'ALREADY_VOTED',
              });
              return;
            }
            userRecord.concernedBills.push(targetId);
            tallies.policyConcern[targetId] = Math.max(
              0,
              Number(tallies.policyConcern[targetId] ?? 0) + 1
            );
            if (!userRecord.supportedBills.includes(targetId)) {
              shouldCountDemographics = true;
            }
          } else if (alreadyConcerned) {
            userRecord.concernedBills = userRecord.concernedBills.filter((id) => id !== targetId);
            tallies.policyConcern[targetId] = Math.max(
              0,
              Number(tallies.policyConcern[targetId] ?? 0) - 1
            );
          }
        } else {
          res.status(400).json({ error: 'Үйлдлийн төрөл буруу байна.' });
          return;
        }

        if (shouldCountDemographics) {
          if (region) {
            tallies.regionHits[region] = Math.max(0, Number(tallies.regionHits[region] ?? 0) + 1);
          }
          if (ageGroup) {
            tallies.ageHits[ageGroup] = Math.max(0, Number(tallies.ageHits[ageGroup] ?? 0) + 1);
          }
        }

        const nowIso = new Date().toISOString();
        tallies.updatedAt = nowIso;
        userRecord.updatedAt = nowIso;
        allUserVotes[uid] = userRecord;

        await writeJsonFileAtomic(LIVE_TALLIES_FILE, tallies);
        await writeJsonFileAtomic(USER_VOTES_FILE, { users: allUserVotes });
        res.json({ tallies, actions: userRecord });
      } catch (err) {
        next(err);
      }
    }
  );

  // Return JSON 404 for unknown API routes in both dev and prod
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  const httpServer = http.createServer(app);

  // Mount Vite middleware in development or serve built dist/ in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      '/assets',
      express.static(path.join(DIST_DIR, 'assets'), {
        maxAge: '7d',
        immutable: true,
      })
    );
    app.use(express.static(DIST_DIR, { maxAge: '1h' }));
    app.get('*', (_req, res, next) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'), (err) => {
        if (err) next(err);
      });
    });
  }

  // Global error handler
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[NYV Server Error]:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Серверийн дотоод алдаа гарлаа.' });
    }
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`NYV Portal Server running on http://0.0.0.0:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

void createServer();
