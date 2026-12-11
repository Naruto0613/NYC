import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import { UNDER_18_PUBLIC_ALIAS, sanitizeSafeUrl } from '../utils/portalLogic';

export type MemberAgeGroup = 'under_18' | '18_25' | '26_35';

export interface MemberProfile {
  uid: string;
  fullName: string;
  email: string;
  ageGroup: MemberAgeGroup;
  region: string;
  schoolOrOrg: string;
  photoUrl: string;
  phone: string;
  bio: string;
  interests: string[];
  role: 'member';
  youthHubUnlocked?: boolean;
  redeemedCouponCode?: string;
  youthHubUnlockedAt?: string;
  savedUniversityIds: string[];
  joinedHubIds: string[];
  supportedBillIds: string[];
  concernedBillIds: string[];
}

export interface PolicyCommentRecord {
  id: string;
  billId: string;
  authorUid: string;
  authorName: string;
  ageGroup: MemberAgeGroup;
  text: string;
  createdAtMs: number;
}

const VALID_ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
const LOCAL_AVATAR_PREFIX = 'nyv_member_avatar_';
const LEGACY_AVATAR_PREFIX = 'nycc_member_avatar_';

function clampString(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

function clampStringList(list: string[], maxItems = 30): string[] {
  return Array.from(new Set(list.map((v) => clampString(v, 128)).filter(Boolean))).slice(
    0,
    maxItems
  );
}

/**
 * Stores uploaded custom avatar thumbnail locally per user to keep Firestore user documents compact (< 1 KiB).
 * External HTTPS URLs or preset IDs sync directly to Firestore `photoUrl` (<= 512 chars).
 */
export function saveLocalMemberAvatar(uid: string, dataUrl: string | null): void {
  try {
    if (!dataUrl) {
      window.localStorage.removeItem(`${LOCAL_AVATAR_PREFIX}${uid}`);
      window.localStorage.removeItem(`${LEGACY_AVATAR_PREFIX}${uid}`);
    } else {
      window.localStorage.setItem(`${LOCAL_AVATAR_PREFIX}${uid}`, dataUrl);
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadLocalMemberAvatar(uid: string): string | null {
  try {
    const current = window.localStorage.getItem(`${LOCAL_AVATAR_PREFIX}${uid}`);
    if (current) return current;
    const legacy = window.localStorage.getItem(`${LEGACY_AVATAR_PREFIX}${uid}`);
    if (legacy) {
      window.localStorage.setItem(`${LOCAL_AVATAR_PREFIX}${uid}`, legacy);
      window.localStorage.removeItem(`${LEGACY_AVATAR_PREFIX}${uid}`);
      return legacy;
    }
    return null;
  } catch {
    return null;
  }
}

export function resolveMemberAvatarSrc(
  uid: string | null | undefined,
  photoUrl?: string | null
): string | null {
  if (uid) {
    const local = loadLocalMemberAvatar(uid);
    if (local && local.startsWith('data:image/')) return local;
  }
  return sanitizeSafeUrl(photoUrl);
}

export async function resizeImageToAvatarDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Зураг уншихад алдаа гарлаа.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Зургийн формат тохирохгүй байна.'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas боломжгүй байна.'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result ?? '');
    };
    reader.readAsDataURL(file);
  });
}

export async function fetchMemberProfile(uid: string): Promise<MemberProfile | null> {
  if (!VALID_ID_PATTERN.test(uid)) return null;
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: String(data.uid ?? uid),
      fullName: String(data.fullName ?? ''),
      email: String(data.email ?? ''),
      ageGroup:
        data.ageGroup === 'under_18' || data.ageGroup === '26_35'
          ? data.ageGroup
          : '18_25',
      region: String(data.region ?? 'Улаанбаатар'),
      schoolOrOrg: String(data.schoolOrOrg ?? ''),
      photoUrl: String(data.photoUrl ?? ''),
      phone: String(data.phone ?? ''),
      bio: String(data.bio ?? ''),
      interests: Array.isArray(data.interests) ? data.interests.map(String) : [],
      role: 'member',
      youthHubUnlocked: Boolean(data.youthHubUnlocked),
      redeemedCouponCode:
        typeof data.redeemedCouponCode === 'string' ? data.redeemedCouponCode : undefined,
      youthHubUnlockedAt:
        typeof data.youthHubUnlockedAt === 'string' ? data.youthHubUnlockedAt : undefined,
      savedUniversityIds: Array.isArray(data.savedUniversityIds)
        ? data.savedUniversityIds.map(String)
        : [],
      joinedHubIds: Array.isArray(data.joinedHubIds)
        ? data.joinedHubIds.map(String)
        : [],
      supportedBillIds: Array.isArray(data.supportedBillIds)
        ? data.supportedBillIds.map(String)
        : [],
      concernedBillIds: Array.isArray(data.concernedBillIds)
        ? data.concernedBillIds.map(String)
        : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveMemberRegistration(input: {
  uid: string;
  email: string;
  fullName: string;
  ageGroup: MemberAgeGroup;
  region: string;
  schoolOrOrg: string;
  photoUrl?: string;
  phone?: string;
  bio?: string;
  interests?: string[];
  existingProfile: MemberProfile | null;
}): Promise<MemberProfile> {
  const path = `users/${input.uid}`;
  const fullName = clampString(input.fullName, 120) || 'NYV Гишүүн';
  const email = clampString(input.email, 160);
  const region = clampString(input.region, 60) || 'Улаанбаатар';
  const schoolOrOrg = clampString(input.schoolOrOrg, 140);
  const rawPhoto = clampString(input.photoUrl ?? '', 512);
  const photoUrl = rawPhoto.startsWith('data:')
    ? 'local:uploaded'
    : sanitizeSafeUrl(rawPhoto) ?? '';
  // Strict minor data minimization: never store phone numbers for under_18 accounts
  const phone = input.ageGroup === 'under_18' ? '' : clampString(input.phone ?? '', 32);
  const bio = clampString(input.bio ?? '', 240);
  const interests = clampStringList(input.interests ?? [], 10);

  try {
    const userRef = doc(db, 'users', input.uid);
    if (input.existingProfile) {
      await updateDoc(userRef, {
        fullName,
        ageGroup: input.ageGroup,
        region,
        schoolOrOrg,
        photoUrl,
        phone,
        bio,
        interests,
        updatedAt: serverTimestamp(),
      });
      return {
        ...input.existingProfile,
        fullName,
        ageGroup: input.ageGroup,
        region,
        schoolOrOrg,
        photoUrl,
        phone,
        bio,
        interests,
      };
    }

    const newProfile: MemberProfile = {
      uid: input.uid,
      fullName,
      email,
      ageGroup: input.ageGroup,
      region,
      schoolOrOrg,
      photoUrl,
      phone,
      bio,
      interests,
      role: 'member',
      youthHubUnlocked: false,
      savedUniversityIds: [],
      joinedHubIds: [],
      supportedBillIds: [],
      concernedBillIds: [],
    };

    await setDoc(userRef, {
      ...newProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncMemberSavedLists(
  uid: string,
  patch: Partial<
    Pick<
      MemberProfile,
      'savedUniversityIds' | 'joinedHubIds' | 'supportedBillIds' | 'concernedBillIds'
    >
  >
): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== uid) return;
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.savedUniversityIds !== undefined) {
    payload.savedUniversityIds = clampStringList(patch.savedUniversityIds, 30);
  }
  if (patch.joinedHubIds !== undefined) {
    payload.joinedHubIds = clampStringList(patch.joinedHubIds, 30);
  }
  if (patch.supportedBillIds !== undefined) {
    payload.supportedBillIds = clampStringList(patch.supportedBillIds, 30);
  }
  if (patch.concernedBillIds !== undefined) {
    payload.concernedBillIds = clampStringList(patch.concernedBillIds, 30);
  }

  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchPolicyComments(billId: string): Promise<PolicyCommentRecord[]> {
  if (!VALID_ID_PATTERN.test(billId)) return [];
  const path = 'policyComments';
  try {
    const q = query(
      collection(db, path),
      where('billId', '==', billId),
      limit(25)
    );
    const snap = await getDocs(q);
    const items: PolicyCommentRecord[] = snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now();
      return {
        id: d.id,
        billId: String(data.billId ?? billId),
        authorUid: String(data.authorUid ?? ''),
        authorName: String(data.authorName ?? 'Member'),
        ageGroup:
          data.ageGroup === 'under_18' || data.ageGroup === '26_35'
            ? data.ageGroup
            : '18_25',
        text: String(data.text ?? ''),
        createdAtMs: ts,
      };
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createPolicyComment(input: {
  billId: string;
  authorUid: string;
  authorName: string;
  ageGroup: MemberAgeGroup;
  text: string;
}): Promise<PolicyCommentRecord> {
  const safeId = `pc_${Date.now()}_${input.authorUid.slice(0, 8)}`.replace(
    /[^a-zA-Z0-9_\-]/g,
    '_'
  );
  const path = `policyComments/${safeId}`;
  const cleanText = clampString(input.text, 500);
  // Protect minors (< 18): never expose real names in public policy comments
  const cleanName =
    input.ageGroup === 'under_18'
      ? UNDER_18_PUBLIC_ALIAS
      : clampString(input.authorName, 120) || 'NYV Гишүүн';

  try {
    await setDoc(doc(db, 'policyComments', safeId), {
      billId: clampString(input.billId, 64),
      authorUid: input.authorUid,
      authorName: cleanName,
      ageGroup: input.ageGroup,
      text: cleanText,
      createdAt: serverTimestamp(),
    });
    return {
      id: safeId,
      billId: input.billId,
      authorUid: input.authorUid,
      authorName: cleanName,
      ageGroup: input.ageGroup,
      text: cleanText,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
