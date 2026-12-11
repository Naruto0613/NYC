import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import type { User as FirebaseUser } from 'firebase/auth';
import { OperationType, db, handleFirestoreError } from '../firebase';

export type AdminSectionKey =
  | 'hub'
  | 'pulse'
  | 'policy'
  | 'survey'
  | 'news'
  | 'report'
  | 'org';

export interface PortalContentRecord {
  recordId: string;
  section: AdminSectionKey;
  targetId: string;
  operation: 'upsert' | 'delete';
  payload: Record<string, unknown>;
  updatedBy: string;
}

export interface ServerAdminSession {
  token: string;
  username: string;
  expiresAt: number;
}

export interface AdminSetupStatus {
  configured: boolean;
  source: 'env' | 'local_setup' | 'unconfigured';
}

export const BOOTSTRAP_ADMIN_EMAIL = 'setsenbno@gmail.com';
export const BOOTSTRAP_ADMIN_EMAILS = new Set([
  'setsenbno@gmail.com',
  'nationalyouthvoice1@gmail.com',
]);

export function buildRecordId(section: AdminSectionKey, targetId: string): string {
  return `${section}__${targetId}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
}

export async function checkUserIsAdmin(user: FirebaseUser | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email && BOOTSTRAP_ADMIN_EMAILS.has(user.email.toLowerCase())) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

/* ---------------- Server-side Admin Session API (Bearer Token in Memory) ---------------- */

export async function getAdminAuthStatus(): Promise<AdminSetupStatus> {
  const res = await fetch('/api/admin/status', { method: 'GET' });
  const data = (await res.json()) as AdminSetupStatus & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Админ төлөв шалгахад алдаа гарлаа.');
  }
  return data;
}

export async function setupFirstAdmin(
  username: string,
  password: string
): Promise<ServerAdminSession> {
  const res = await fetch('/api/admin/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json()) as {
    token?: string;
    admin?: { username: string; expiresAt: number };
    error?: string;
  };
  if (!res.ok || !data.token || !data.admin) {
    throw new Error(data.error || 'Анхны админ бүртгэхэд алдаа гарлаа.');
  }
  return {
    token: data.token,
    username: data.admin.username,
    expiresAt: data.admin.expiresAt,
  };
}

export async function loginAdminWithCredentials(
  username: string,
  password: string
): Promise<ServerAdminSession> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json()) as {
    token?: string;
    admin?: { username: string; expiresAt: number };
    error?: string;
  };
  if (!res.ok || !data.token || !data.admin) {
    throw new Error(data.error || 'Нэвтрэх нэр эсвэл нууц үг буруу байна.');
  }
  return {
    token: data.token,
    username: data.admin.username,
    expiresAt: data.admin.expiresAt,
  };
}

export async function fetchServerPortalOverrides(): Promise<PortalContentRecord[]> {
  try {
    const res = await fetch('/api/portal-content', { method: 'GET' });
    if (!res.ok) return [];
    const data = (await res.json()) as { records?: PortalContentRecord[] };
    return Array.isArray(data.records) ? data.records : [];
  } catch {
    return [];
  }
}

/* ---------------- Combined Content Read & Write (Server API + Firestore) ---------------- */

export async function fetchPortalContentOverrides(): Promise<PortalContentRecord[]> {
  const [serverRecords, firestoreRecords] = await Promise.all([
    fetchServerPortalOverrides(),
    (async (): Promise<PortalContentRecord[]> => {
      const path = 'portalContent';
      try {
        const q = query(collection(db, path), limit(200));
        const snap = await getDocs(q);
        return snap.docs.map((d) => {
          const data = d.data();
          return {
            recordId: d.id,
            section: (data.section as AdminSectionKey) ?? 'hub',
            targetId: String(data.targetId ?? ''),
            operation: data.operation === 'delete' ? 'delete' : 'upsert',
            payload:
              data.payload && typeof data.payload === 'object'
                ? (data.payload as Record<string, unknown>)
                : {},
            updatedBy: String(data.updatedBy ?? ''),
          };
        });
      } catch {
        return [];
      }
    })(),
  ]);

  // Merge: server-persisted records take precedence on exact recordId collisions
  const mergedMap = new Map<string, PortalContentRecord>();
  for (const r of firestoreRecords) {
    mergedMap.set(r.recordId, r);
  }
  for (const r of serverRecords) {
    mergedMap.set(r.recordId, r);
  }
  return Array.from(mergedMap.values());
}

export async function upsertPortalContentItem(input: {
  section: AdminSectionKey;
  targetId: string;
  payload: Record<string, unknown>;
  adminUid: string | null;
  serverAdminToken?: string | null;
}): Promise<PortalContentRecord> {
  const safeTargetId = input.targetId.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 100);
  const recordId = buildRecordId(input.section, safeTargetId);

  if (input.serverAdminToken) {
    const res = await fetch('/api/portal-content/upsert', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${input.serverAdminToken}`,
      },
      body: JSON.stringify({
        section: input.section,
        targetId: safeTargetId,
        payload: input.payload,
      }),
    });
    const data = (await res.json()) as { record?: PortalContentRecord; error?: string };
    if (!res.ok || !data.record) {
      throw new Error(data.error || 'Сервер рүү хадгалахад алдаа гарлаа.');
    }
    // Also mirror to Firestore if Firebase Admin happens to be signed in
    if (input.adminUid) {
      void setDoc(doc(db, 'portalContent', recordId), {
        section: input.section,
        targetId: safeTargetId,
        operation: 'upsert',
        payload: input.payload,
        updatedBy: input.adminUid,
        updatedAt: serverTimestamp(),
      }).catch(() => undefined);
    }
    return data.record;
  }

  if (!input.adminUid) {
    throw new Error('Админ эрхээр нэвтэрнэ үү.');
  }

  const path = `portalContent/${recordId}`;
  try {
    await setDoc(doc(db, 'portalContent', recordId), {
      section: input.section,
      targetId: safeTargetId,
      operation: 'upsert',
      payload: input.payload,
      updatedBy: input.adminUid,
      updatedAt: serverTimestamp(),
    });
    return {
      recordId,
      section: input.section,
      targetId: safeTargetId,
      operation: 'upsert',
      payload: input.payload,
      updatedBy: input.adminUid,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePortalContentItem(input: {
  section: AdminSectionKey;
  targetId: string;
  isSeedItem: boolean;
  adminUid: string | null;
  serverAdminToken?: string | null;
}): Promise<PortalContentRecord | null> {
  const safeTargetId = input.targetId.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 100);
  const recordId = buildRecordId(input.section, safeTargetId);

  if (input.serverAdminToken) {
    const res = await fetch('/api/portal-content/delete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${input.serverAdminToken}`,
      },
      body: JSON.stringify({
        section: input.section,
        targetId: safeTargetId,
        isSeedItem: input.isSeedItem,
      }),
    });
    const data = (await res.json()) as { record?: PortalContentRecord | null; error?: string };
    if (!res.ok) {
      throw new Error(data.error || 'Устгах явцад алдаа гарлаа.');
    }
    if (input.adminUid) {
      const firestoreOp = input.isSeedItem
        ? setDoc(doc(db, 'portalContent', recordId), {
            section: input.section,
            targetId: safeTargetId,
            operation: 'delete',
            payload: {},
            updatedBy: input.adminUid,
            updatedAt: serverTimestamp(),
          })
        : deleteDoc(doc(db, 'portalContent', recordId));
      void firestoreOp.catch(() => undefined);
    }
    return data.record ?? null;
  }

  if (!input.adminUid) {
    throw new Error('Админ эрхээр нэвтэрнэ үү.');
  }

  const path = `portalContent/${recordId}`;
  try {
    if (input.isSeedItem) {
      await setDoc(doc(db, 'portalContent', recordId), {
        section: input.section,
        targetId: safeTargetId,
        operation: 'delete',
        payload: {},
        updatedBy: input.adminUid,
        updatedAt: serverTimestamp(),
      });
      return {
        recordId,
        section: input.section,
        targetId: safeTargetId,
        operation: 'delete',
        payload: {},
        updatedBy: input.adminUid,
      };
    } else {
      await deleteDoc(doc(db, 'portalContent', recordId));
      return null;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function applySectionOverrides<T extends { id: string }>(
  seedItems: T[],
  overrides: PortalContentRecord[],
  section: AdminSectionKey
): T[] {
  const sectionOverrides = overrides.filter((o) => o.section === section);
  if (sectionOverrides.length === 0) return seedItems;

  const overrideMap = new Map<string, PortalContentRecord>();
  for (const ov of sectionOverrides) {
    overrideMap.set(ov.targetId, ov);
  }

  const merged: T[] = [];
  const seenIds = new Set<string>();

  for (const seed of seedItems) {
    const ov = overrideMap.get(seed.id);
    seenIds.add(seed.id);
    if (!ov) {
      merged.push(seed);
    } else if (ov.operation === 'upsert') {
      merged.push({ ...seed, ...(ov.payload as Partial<T>), id: seed.id });
    }
  }

  for (const ov of sectionOverrides) {
    if (!seenIds.has(ov.targetId) && ov.operation === 'upsert') {
      merged.unshift({ ...(ov.payload as T), id: ov.targetId });
    }
  }

  return merged;
}
