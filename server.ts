import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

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

// Per-IP login rate limiter (10 failed tries per 15 minutes)
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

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

interface AuthenticatedRequest extends Request {
  adminSession?: AdminSessionPayload;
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

async function readPortalRecords(): Promise<PortalContentRecord[]> {
  const stored = await readJsonFile<{ records?: PortalContentRecord[] }>(PORTAL_CONTENT_FILE);
  if (!stored || !Array.isArray(stored.records)) return [];
  return stored.records;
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

async function createServer(): Promise<void> {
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
      const envConfig = getEnvAdminConfig();
      if (envConfig) {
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
    requireAdminSession,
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
        if (JSON.stringify(payload).length > 32768) {
          res.status(413).json({ error: 'Мэдээллийн хэмжээ 32KB-аас хэтэрсэн байна.' });
          return;
        }

        const recordId = `${section}__${targetId}`.slice(0, 128);
        const nextRecord: PortalContentRecord = {
          recordId,
          section,
          targetId,
          operation: 'upsert',
          payload: payload as Record<string, unknown>,
          updatedBy: req.adminSession!.sub,
          updatedAt: new Date().toISOString(),
        };

        const existing = await readPortalRecords();
        const filtered = existing.filter((r) => r.recordId !== recordId);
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
    requireAdminSession,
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
            updatedBy: req.adminSession!.sub,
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

  // Public Write: Record Real Visitor Vote / Survey / Policy Action
  app.post('/api/live-tallies/record', async (req, res, next) => {
    try {
      const kind = req.body?.kind;
      const targetId = sanitizeTargetId(req.body?.targetId);
      const optionId = req.body?.optionId ? sanitizeTargetId(req.body.optionId) : null;
      const delta = req.body?.delta === -1 ? -1 : 1;
      const region = typeof req.body?.region === 'string' && VALID_REGIONS.has(req.body.region)
        ? (req.body.region as keyof StoredLiveTallies['regionHits'])
        : null;
      const ageGroup = typeof req.body?.ageGroup === 'string' && VALID_AGE_GROUPS.has(req.body.ageGroup)
        ? (req.body.ageGroup as keyof StoredLiveTallies['ageHits'])
        : null;

      if (!targetId) {
        res.status(400).json({ error: 'Оролцооны ID буруу байна.' });
        return;
      }

      const tallies = await readLiveTallies();

      if (kind === 'voice') {
        tallies.voiceVotes[targetId] = Math.max(0, (tallies.voiceVotes[targetId] ?? 0) + 1);
      } else if (kind === 'pulse') {
        if (!optionId) {
          res.status(400).json({ error: 'Саналын сонголт буруу байна.' });
          return;
        }
        const qMap = tallies.pulseVotes[targetId] ?? {};
        qMap[optionId] = Math.max(0, (qMap[optionId] ?? 0) + 1);
        tallies.pulseVotes[targetId] = qMap;
      } else if (kind === 'survey') {
        tallies.surveyCounts[targetId] = Math.max(0, (tallies.surveyCounts[targetId] ?? 0) + 1);
      } else if (kind === 'policy_support') {
        tallies.policySupport[targetId] = Math.max(
          0,
          (tallies.policySupport[targetId] ?? 0) + delta
        );
      } else if (kind === 'policy_concern') {
        tallies.policyConcern[targetId] = Math.max(
          0,
          (tallies.policyConcern[targetId] ?? 0) + delta
        );
      } else {
        res.status(400).json({ error: 'Үйлдлийн төрөл буруу байна.' });
        return;
      }

      if (delta === 1) {
        if (region) {
          tallies.regionHits[region] = Math.max(0, (tallies.regionHits[region] ?? 0) + 1);
        }
        if (ageGroup) {
          tallies.ageHits[ageGroup] = Math.max(0, (tallies.ageHits[ageGroup] ?? 0) + 1);
        }
      }

      tallies.updatedAt = new Date().toISOString();
      await writeJsonFileAtomic(LIVE_TALLIES_FILE, tallies);
      res.json({ tallies });
    } catch (err) {
      next(err);
    }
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
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found' });
        return;
      }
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
