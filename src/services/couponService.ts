import type { User as FirebaseUser } from 'firebase/auth';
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
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase';
import type { CouponCodeRecord } from '../types/portal';
import { normalizeCouponCode, validateCouponRecordLocal } from '../utils/portalLogic';

export interface CouponRedemptionStatus {
  unlocked: boolean;
  redeemedCouponCode: string | null;
  unlockedAt: string | null;
}

export interface CouponRedeemResult {
  success: boolean;
  unlocked: boolean;
  redeemedCouponCode: string | null;
  unlockedAt: string | null;
  error?: string;
  code?: string;
}

async function resolveAdminAuthHeader(
  serverAdminToken?: string | null,
  firebaseUser?: FirebaseUser | null
): Promise<string | null> {
  if (serverAdminToken) return `Bearer ${serverAdminToken}`;
  if (firebaseUser) {
    try {
      const idToken = await firebaseUser.getIdToken();
      return `Bearer ${idToken}`;
    } catch {
      return null;
    }
  }
  return null;
}

export async function fetchMyCouponStatus(
  user: FirebaseUser | null
): Promise<CouponRedemptionStatus> {
  if (!user) {
    return { unlocked: false, redeemedCouponCode: null, unlockedAt: null };
  }
  try {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/coupons/status', {
      method: 'GET',
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (res.ok) {
      const data = (await res.json()) as Partial<CouponRedemptionStatus>;
      if (data.unlocked) {
        return {
          unlocked: true,
          redeemedCouponCode: data.redeemedCouponCode ?? null,
          unlockedAt: data.unlockedAt ?? null,
        };
      }
    }
  } catch {
    // Fallback to Firestore user document state handled by App
  }
  return { unlocked: false, redeemedCouponCode: null, unlockedAt: null };
}

export async function redeemCouponCode(
  rawCode: string,
  user: FirebaseUser | null
): Promise<CouponRedeemResult> {
  if (!user) {
    return {
      success: false,
      unlocked: false,
      redeemedCouponCode: null,
      unlockedAt: null,
      error: 'Купон код идэвхжүүлэхийн тулд эхлээд бүртгэлээрээ нэвтэрнэ үү.',
      code: 'AUTH_REQUIRED',
    };
  }

  if (!user.emailVerified) {
    return {
      success: false,
      unlocked: false,
      redeemedCouponCode: null,
      unlockedAt: null,
      error: 'Купон код ашиглахын өмнө и-мэйл хаягаа баталгаажуулна уу.',
      code: 'EMAIL_NOT_VERIFIED',
    };
  }

  if (!rawCode.trim()) {
    return {
      success: false,
      unlocked: false,
      redeemedCouponCode: null,
      unlockedAt: null,
      error: 'Купон кодоо оруулна уу. Төлбөр төлсөн баталгаажуулах кодгүйгээр Youth Hub нээгдэхгүй.',
      code: 'COUPON_EMPTY',
    };
  }

  const normalized = normalizeCouponCode(rawCode);
  if (!normalized) {
    return {
      success: false,
      unlocked: false,
      redeemedCouponCode: null,
      unlockedAt: null,
      error: 'Купон кодын формат буруу байна (4–64 тэмдэгт, зөвхөн латин үсэг, тоо, - эсвэл _).',
      code: 'COUPON_INVALID_FORMAT',
    };
  }

  let serverError = 'Оруулсан купон код бүртгэлгүй эсвэл буруу байна.';
  let serverCode = 'COUPON_NOT_FOUND';

  try {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/coupons/redeem', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ code: normalized }),
    });
    const data = (await res.json()) as {
      unlocked?: boolean;
      redeemedCouponCode?: string | null;
      unlockedAt?: string | null;
      error?: string;
      code?: string;
    };

    if (res.ok && data.unlocked) {
      // Best-effort sync to Firestore receipt & profile if user profile exists
      void mirrorCouponUnlockToFirestore(
        user.uid,
        data.redeemedCouponCode || normalized,
        data.unlockedAt || new Date().toISOString()
      );
      return {
        success: true,
        unlocked: true,
        redeemedCouponCode: data.redeemedCouponCode || normalized,
        unlockedAt: data.unlockedAt || new Date().toISOString(),
      };
    }

    if (data.error) serverError = data.error;
    if (data.code) serverCode = data.code;

    // If explicitly inactive/expired/exhausted/already-redeemed/rate-limited on server, return immediately
    if (
      serverCode === 'COUPON_INACTIVE' ||
      serverCode === 'COUPON_EXPIRED' ||
      serverCode === 'COUPON_EXHAUSTED' ||
      serverCode === 'ACCOUNT_ALREADY_REDEEMED' ||
      serverCode === 'RATE_LIMITED'
    ) {
      return {
        success: false,
        unlocked: false,
        redeemedCouponCode: null,
        unlockedAt: null,
        error: serverError,
        code: serverCode,
      };
    }
  } catch {
    // Continue to Firestore exact-doc lookup fallback
  }

  // Fallback exact document lookup in Firestore `/coupons/{CODE}`
  try {
    const userDocSnap = await getDoc(doc(db, 'users', user.uid));
    if (userDocSnap.exists() && userDocSnap.data()?.youthHubUnlocked === true) {
      const existingCode = String(userDocSnap.data()?.redeemedCouponCode ?? '');
      const existingAt = String(userDocSnap.data()?.youthHubUnlockedAt ?? '');
      if (existingCode === normalized) {
        return {
          success: true,
          unlocked: true,
          redeemedCouponCode: existingCode,
          unlockedAt: existingAt || null,
        };
      }
      return {
        success: false,
        unlocked: false,
        redeemedCouponCode: null,
        unlockedAt: null,
        error:
          'Нэг бүртгэлд зөвхөн 1 купон код ашиглах боломжтой. Таны бүртгэл өөр купон кодоор аль хэдийн нээгдсэн байна.',
        code: 'ACCOUNT_ALREADY_REDEEMED',
      };
    }

    const couponSnap = await getDoc(doc(db, 'coupons', normalized));
    if (!couponSnap.exists()) {
      return {
        success: false,
        unlocked: false,
        redeemedCouponCode: null,
        unlockedAt: null,
        error: serverError,
        code: serverCode,
      };
    }

    const d = couponSnap.data();
    const record: CouponCodeRecord = {
      code: String(d.code ?? normalized),
      label: String(d.label ?? ''),
      active: Boolean(d.active),
      maxUses: Number(d.maxUses ?? 0),
      usedCount: Number(d.usedCount ?? 0),
      expiresAt: typeof d.expiresAt === 'string' ? d.expiresAt : undefined,
      createdBy: String(d.createdBy ?? ''),
      createdAt: '',
      updatedAt: '',
    };

    const validation = validateCouponRecordLocal(record);
    if (!validation.valid) {
      return {
        success: false,
        unlocked: false,
        redeemedCouponCode: null,
        unlockedAt: null,
        error: validation.message.mn,
        code: validation.reason,
      };
    }

    const nowIso = new Date().toISOString();
    const nextUsedCount = record.usedCount + 1;
    const exhaustedNow = record.maxUses > 0 && nextUsedCount >= record.maxUses;
    const redemptionId = `${record.code}__${user.uid}`;
    const batch = writeBatch(db);
    batch.set(doc(db, 'couponRedemptions', redemptionId), {
      code: record.code,
      uid: user.uid,
      redeemedAt: serverTimestamp(),
    });
    batch.update(doc(db, 'coupons', record.code), {
      usedCount: nextUsedCount,
      ...(exhaustedNow ? { active: false } : {}),
      updatedAt: serverTimestamp(),
    });
    if (userDocSnap.exists()) {
      batch.update(doc(db, 'users', user.uid), {
        youthHubUnlocked: true,
        redeemedCouponCode: record.code,
        youthHubUnlockedAt: nowIso,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();

    return {
      success: true,
      unlocked: true,
      redeemedCouponCode: record.code,
      unlockedAt: nowIso,
    };
  } catch {
    return {
      success: false,
      unlocked: false,
      redeemedCouponCode: null,
      unlockedAt: null,
      error: serverError,
      code: serverCode,
    };
  }
}

async function mirrorCouponUnlockToFirestore(
  uid: string,
  code: string,
  unlockedAt: string
): Promise<void> {
  try {
    const redemptionId = `${code}__${uid}`;
    const receiptRef = doc(db, 'couponRedemptions', redemptionId);
    const receiptSnap = await getDoc(receiptRef);
    const batch = writeBatch(db);
    if (!receiptSnap.exists()) {
      batch.set(receiptRef, {
        code,
        uid,
        redeemedAt: serverTimestamp(),
      });
    }
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      batch.update(userRef, {
        youthHubUnlocked: true,
        redeemedCouponCode: code,
        youthHubUnlockedAt: unlockedAt,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch {
    // Non-fatal mirror failure: backend .data/coupon-redemptions.json remains authoritative
  }
}

export async function adminListCoupons(
  serverAdminToken?: string | null,
  firebaseUser?: FirebaseUser | null
): Promise<CouponCodeRecord[]> {
  const authHeader = await resolveAdminAuthHeader(serverAdminToken, firebaseUser);
  const byCode = new Map<string, CouponCodeRecord>();

  if (authHeader) {
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'GET',
        headers: { Authorization: authHeader },
      });
      if (res.ok) {
        const data = (await res.json()) as { coupons?: CouponCodeRecord[] };
        for (const c of data.coupons ?? []) {
          byCode.set(c.code, c);
        }
      }
    } catch {
      // Ignore and try Firestore
    }
  }

  if (firebaseUser) {
    try {
      const snap = await getDocs(query(collection(db, 'coupons'), limit(250)));
      for (const d of snap.docs) {
        if (!byCode.has(d.id)) {
          const data = d.data();
          byCode.set(d.id, {
            code: String(data.code ?? d.id),
            label: String(data.label ?? ''),
            active: Boolean(data.active),
            maxUses: Number(data.maxUses ?? 0),
            usedCount: Number(data.usedCount ?? 0),
            expiresAt: typeof data.expiresAt === 'string' ? data.expiresAt : undefined,
            createdBy: String(data.createdBy ?? ''),
            createdAt: '',
            updatedAt: '',
          });
        }
      }
    } catch {
      // Ignore if rules forbid
    }
  }

  return Array.from(byCode.values()).sort((a, b) =>
    a.code.localeCompare(b.code, 'en', { numeric: true })
  );
}

export async function adminSyncCouponsToFirestore(
  coupons: CouponCodeRecord[],
  firebaseUser?: FirebaseUser | null
): Promise<number> {
  if (!firebaseUser) {
    throw new Error('Firestore руу синк хийхийн тулд Google админ бүртгэлээрээ нэвтэрнэ үү.');
  }
  let synced = 0;
  const chunkSize = 300;
  for (let i = 0; i < coupons.length; i += chunkSize) {
    const chunk = coupons.slice(i, i + chunkSize);
    const batch = writeBatch(db);
    for (const c of chunk) {
      batch.set(doc(db, 'coupons', c.code), {
        code: c.code,
        label: c.label || `Youth Hub эрх (${c.code})`,
        active: c.active,
        maxUses: c.maxUses,
        usedCount: c.usedCount,
        ...(c.expiresAt ? { expiresAt: c.expiresAt } : {}),
        createdBy: firebaseUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      synced += 1;
    }
    await batch.commit();
  }
  return synced;
}

export async function adminUpsertCoupon(
  input: {
    code: string;
    label: string;
    active: boolean;
    maxUses: number;
    expiresAt?: string;
  },
  serverAdminToken?: string | null,
  firebaseUser?: FirebaseUser | null
): Promise<CouponCodeRecord> {
  const normalized = normalizeCouponCode(input.code);
  if (!normalized) {
    throw new Error('Купон код 4–64 тэмдэгт урттай, зөвхөн латин үсэг, тоо, _ болон - байна.');
  }
  const authHeader = await resolveAdminAuthHeader(serverAdminToken, firebaseUser);
  if (!authHeader) {
    throw new Error('Админ эрхээр нэвтэрнэ үү.');
  }

  const res = await fetch('/api/admin/coupons/upsert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
    body: JSON.stringify({
      code: normalized,
      label: input.label.trim() || `Youth Hub эрх (${normalized})`,
      active: input.active,
      maxUses: input.maxUses,
      expiresAt: input.expiresAt?.trim() || '',
    }),
  });
  const data = (await res.json()) as { coupon?: CouponCodeRecord; error?: string };
  if (!res.ok || !data.coupon) {
    throw new Error(data.error || 'Купон код хадгалахад алдаа гарлаа.');
  }

  // Also mirror to Firestore `/coupons/{CODE}` if signed in as Firebase Admin
  if (firebaseUser) {
    void setDoc(doc(db, 'coupons', normalized), {
      code: data.coupon.code,
      label: data.coupon.label,
      active: data.coupon.active,
      maxUses: data.coupon.maxUses,
      usedCount: data.coupon.usedCount,
      ...(data.coupon.expiresAt ? { expiresAt: data.coupon.expiresAt } : {}),
      createdBy: firebaseUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }).catch(() => undefined);
  }

  return data.coupon;
}

export async function adminDeleteCoupon(
  code: string,
  serverAdminToken?: string | null,
  firebaseUser?: FirebaseUser | null
): Promise<void> {
  const normalized = normalizeCouponCode(code);
  if (!normalized) return;
  const authHeader = await resolveAdminAuthHeader(serverAdminToken, firebaseUser);
  if (!authHeader) {
    throw new Error('Админ эрхээр нэвтэрнэ үү.');
  }

  const res = await fetch('/api/admin/coupons/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
    body: JSON.stringify({ code: normalized }),
  });
  if (!res.ok) {
    const data = (await res.json()) as { error?: string };
    throw new Error(data.error || 'Купон код устгахад алдаа гарлаа.');
  }

  if (firebaseUser) {
    void deleteDoc(doc(db, 'coupons', normalized)).catch(() => undefined);
  }
}
