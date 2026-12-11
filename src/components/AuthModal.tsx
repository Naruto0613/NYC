import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  MailCheck,
  Shield,
  ShieldCheck,
  Trash2,
  User,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import {
  loadLocalMemberAvatar,
  resizeImageToAvatarDataUrl,
  saveLocalMemberAvatar,
  saveMemberRegistration,
  type MemberAgeGroup,
  type MemberProfile,
} from '../services/userService';
import {
  getAdminAuthStatus,
  loginAdminWithCredentials,
  setupFirstAdmin,
  type AdminSetupStatus,
  type ServerAdminSession,
} from '../services/adminService';
import type { Language, UniversityInfo } from '../types/portal';
import { sanitizeSafeUrl } from '../utils/portalLogic';

interface AuthModalProps {
  lang: Language;
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  initialCategory?: 'member' | 'admin';
  firebaseUser: FirebaseUser | null;
  memberProfile: MemberProfile | null;
  serverAdminSession: ServerAdminSession | null;
  isFirebaseAdmin: boolean;
  savedUniversities: UniversityInfo[];
  joinedHubCount: number;
  policyActionCount: number;
  youthHubUnlocked?: boolean;
  redeemedCouponCode?: string | null;
  onProfileSaved: (profile: MemberProfile) => void;
  onServerAdminLogin: (session: ServerAdminSession) => void;
  onServerAdminLogout: () => void;
  onOpenAdminConsole: () => void;
  onOpenUniversity?: (uni: UniversityInfo) => void;
  onOpenYouthHub?: () => void;
  onOpenPolicyDoc?: (doc: 'privacy' | 'terms') => void;
  onClose: () => void;
}

const REGION_OPTIONS = [
  'Улаанбаатар',
  'Дархан-Уул',
  'Орхон',
  'Өвөрхангай',
  'Ховд',
  'Дорнод',
  'Сэлэнгэ',
  'Өмнөговь',
  'Бусад аймаг',
];

const INTEREST_OPTIONS: { id: string; mn: string; en: string }[] = [
  { id: 'scholarships', mn: 'Тэтгэлэг', en: 'Scholarships' },
  { id: 'policy', mn: 'Хууль, бодлого', en: 'Youth Policy' },
  { id: 'research', mn: 'Судалгаа', en: 'Research' },
  { id: 'volunteer', mn: 'Сайн дурын ажил', en: 'Volunteering' },
  { id: 'tech', mn: 'Технологи / AI', en: 'Tech & AI' },
  { id: 'debate', mn: 'Мэтгэлцээн / MUN', en: 'Debate / MUN' },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  lang,
  isOpen,
  initialMode = 'login',
  initialCategory = 'member',
  firebaseUser,
  memberProfile,
  serverAdminSession,
  isFirebaseAdmin,
  savedUniversities,
  joinedHubCount,
  policyActionCount,
  youthHubUnlocked = false,
  redeemedCouponCode = null,
  onProfileSaved,
  onServerAdminLogin,
  onServerAdminLogout,
  onOpenAdminConsole,
  onOpenUniversity,
  onOpenYouthHub,
  onOpenPolicyDoc,
  onClose,
}) => {
  // Two explicit account categories: Хэрэглэгч vs Админ
  const [roleCategory, setRoleCategory] = useState<'member' | 'admin'>(initialCategory);
  const [authTab, setAuthTab] = useState<'login' | 'register'>(initialMode);

  // Member Email + Password Auth fields
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Admin Username + Password fields
  const [adminStatus, setAdminStatus] = useState<AdminSetupStatus | null>(null);
  const [adminStatusLoading, setAdminStatusLoading] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminConfirmPassword, setAdminConfirmPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // Extended Profile fields
  const [fullName, setFullName] = useState('');
  const [ageGroup, setAgeGroup] = useState<MemberAgeGroup>('18_25');
  const [region, setRegion] = useState('Улаанбаатар');
  const [schoolOrOrg, setSchoolOrOrg] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [localAvatarPreview, setLocalAvatarPreview] = useState<string | null>(null);
  const [interests, setInterests] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [consoleGuideVisible, setConsoleGuideVisible] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setAuthTab(initialMode);
    setRoleCategory(initialCategory);
    setErrorMsg(null);
    setSuccessMsg(null);
    setConsoleGuideVisible(false);
    setAdminPassword('');
    setAdminConfirmPassword('');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [initialMode, initialCategory, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || roleCategory !== 'admin') return;
    let active = true;
    setAdminStatusLoading(true);
    getAdminAuthStatus()
      .then((status) => {
        if (active) setAdminStatus(status);
      })
      .catch(() => {
        if (active) setAdminStatus({ configured: true, source: 'env' });
      })
      .finally(() => {
        if (active) setAdminStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, roleCategory]);

  useEffect(() => {
    if (memberProfile) {
      setFullName(memberProfile.fullName);
      setAgeGroup(memberProfile.ageGroup);
      setRegion(memberProfile.region);
      setSchoolOrOrg(memberProfile.schoolOrOrg);
      setPhone(memberProfile.phone || '');
      setBio(memberProfile.bio || '');
      setPhotoUrl(memberProfile.photoUrl || '');
      setInterests(memberProfile.interests || []);
      setLocalAvatarPreview(
        firebaseUser ? loadLocalMemberAvatar(firebaseUser.uid) : null
      );
      setIsEditingProfile(false);
      setConsentAccepted(true);
    } else if (firebaseUser) {
      setFullName(firebaseUser.displayName ?? '');
      setPhotoUrl(firebaseUser.photoURL ?? '');
      setLocalAvatarPreview(loadLocalMemberAvatar(firebaseUser.uid));
      setIsEditingProfile(true);
      setConsentAccepted(false);
    }
  }, [memberProfile, firebaseUser]);

  if (!isOpen) return null;

  const safePhotoUrlInput = sanitizeSafeUrl(photoUrl);
  const safeFirebasePhoto = sanitizeSafeUrl(firebaseUser?.photoURL);
  const activeAvatarSrc =
    localAvatarPreview ||
    safePhotoUrlInput ||
    safeFirebasePhoto ||
    null;

  const isAnyAdminActive = Boolean(serverAdminSession) || isFirebaseAdmin;

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const dataUrl = await resizeImageToAvatarDataUrl(file);
      setLocalAvatarPreview(dataUrl);
      if (firebaseUser) {
        saveLocalMemberAvatar(firebaseUser.uid, dataUrl);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Зураг хуулах боломжгүй байна.');
    }
  };

  const handleRemovePhoto = () => {
    setLocalAvatarPreview(null);
    setPhotoUrl('');
    if (firebaseUser) {
      saveLocalMemberAvatar(firebaseUser.uid, null);
    }
  };

  const handleGoogleAuth = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setConsoleGuideVisible(false);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign in failed';
      if (!message.includes('popup-closed-by-user')) {
        setErrorMsg(
          lang === 'mn'
            ? `Нэвтрэх явцад алдаа гарлаа: ${message}`
            : `Authentication error: ${message}`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAdminCredentialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const user = adminUsername.trim();
    const pass = adminPassword;

    if (!user || !pass) {
      setErrorMsg(
        lang === 'mn'
          ? 'Админ нэр болон нууц үгээ бүрэн оруулна уу.'
          : 'Please enter admin username and password.'
      );
      return;
    }

    const isSetup = adminStatus && !adminStatus.configured;
    if (isSetup) {
      if (pass.length < 8) {
        setErrorMsg(
          lang === 'mn'
            ? 'Админ нууц үг хамгийн багадаа 8 тэмдэгт урттай байх ёстой.'
            : 'Admin password must be at least 8 characters.'
        );
        return;
      }
      if (pass !== adminConfirmPassword) {
        setErrorMsg(
          lang === 'mn' ? 'Нууц үг таарахгүй байна.' : 'Passwords do not match.'
        );
        return;
      }
    }

    setLoading(true);
    try {
      const session = isSetup
        ? await setupFirstAdmin(user, pass)
        : await loginAdminWithCredentials(user, pass);
      onServerAdminLogin(session);
      setAdminStatus({ configured: true, source: 'local_setup' });
      setAdminPassword('');
      setAdminConfirmPassword('');
      setSuccessMsg(
        lang === 'mn'
          ? `${session.username} админ эрхээр амжилттай нэвтэрлээ.`
          : `Signed in as admin (${session.username}).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Админ нэвтрэлт амжилтгүй.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailPasswordAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setConsoleGuideVisible(false);

    const email = emailInput.trim();
    const pass = passwordInput;
    if (!email || pass.length < 6) {
      setErrorMsg(
        lang === 'mn'
          ? 'Имэйл болон 6+ тэмдэгттэй нууц үг оруулна уу.'
          : 'Enter a valid email and a password of at least 6 characters.'
      );
      return;
    }

    setLoading(true);
    try {
      if (authTab === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, email, pass);
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
        if (localAvatarPreview) {
          saveLocalMemberAvatar(cred.user.uid, localAvatarPreview);
        }
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // Ignore verification send throttling
        }
        setSuccessMsg(
          lang === 'mn'
            ? 'Бүртгэл үүслээ. Таны имэйл рүү баталгаажуулах холбоос илгээлээ.'
            : 'Account created! Check your inbox to verify your email.'
        );
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
      }
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code.includes('operation-not-allowed')) {
        setConsoleGuideVisible(true);
        setErrorMsg(
          lang === 'mn'
            ? 'Firebase Console дээр Email/Password нэвтрэлт хараахан идэвхжээгүй байна. Доорх заавраар идэвхжүүлэх эсвэл Google-ээр шууд орно уу.'
            : 'Email/Password sign-in is not yet enabled in Firebase Console. Enable it via the steps below or use Google Sign-In.'
        );
      } else if (code.includes('email-already-in-use')) {
        setErrorMsg(
          lang === 'mn'
            ? 'Энэ имэйл бүртгэлтэй байна. "Нэвтрэх" таб руу орж нууц үгээрээ нэвтэрнэ үү.'
            : 'This email is already registered. Switch to Sign In.'
        );
      } else if (code.includes('invalid-credential') || code.includes('wrong-password')) {
        setErrorMsg(
          lang === 'mn'
            ? 'Имэйл эсвэл нууц үг буруу байна.'
            : 'Invalid email or password.'
        );
      } else {
        const msg = err instanceof Error ? err.message : 'Auth error';
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCheckVerification = async () => {
    if (!firebaseUser) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      await firebaseUser.reload();
      if (auth.currentUser?.emailVerified) {
        setSuccessMsg(
          lang === 'mn'
            ? 'Имэйл амжилттай баталгаажлаа! Одоо бүртгэлээ хадгална уу.'
            : 'Email verified! You can now save your registration.'
        );
      } else {
        setErrorMsg(
          lang === 'mn'
            ? 'Таны имэйл хараахан баталгаажаагүй байна. Ирсэн мэйл (Spam) доторх холбоосыг дарна уу.'
            : 'Email not verified yet. Please click the verification link in your inbox.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    setLoading(true);
    try {
      await sendEmailVerification(firebaseUser);
      setSuccessMsg(
        lang === 'mn'
          ? 'Баталгаажуулах имэйл дахин илгээлээ.'
          : 'Verification email resent.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to send');
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(0, 10)
    );
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    if (!firebaseUser.emailVerified) {
      setErrorMsg(
        lang === 'mn'
          ? 'Аюулгүй байдлын үүднээс эхлээд имэйл хаягаа баталгаажуулна уу.'
          : 'Please verify your email address before saving your profile.'
      );
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg(
        lang === 'mn' ? 'Овог, нэрээ оруулна уу.' : 'Please enter your full name.'
      );
      return;
    }
    if (!memberProfile && !consentAccepted) {
      setErrorMsg(
        lang === 'mn'
          ? 'Нууцлалын бодлого болон үйлчилгээний нөхцөлийг зөвшөөрснөө баталгаажуулна уу.'
          : 'Please review and accept the Privacy Policy and Terms of Use.'
      );
      return;
    }

    const rawPhotoUrl = photoUrl.trim();
    const cleanedPhotoUrl = rawPhotoUrl ? sanitizeSafeUrl(rawPhotoUrl) : '';
    if (rawPhotoUrl && !rawPhotoUrl.startsWith('local:') && !cleanedPhotoUrl) {
      setErrorMsg(
        lang === 'mn'
          ? 'Зургийн холбоос зөвхөн http:// эсвэл https:// хаягтай байх ёстой.'
          : 'Avatar URL must use http:// or https://.'
      );
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      if (localAvatarPreview) {
        saveLocalMemberAvatar(firebaseUser.uid, localAvatarPreview);
      }
      const saved = await saveMemberRegistration({
        uid: firebaseUser.uid,
        email: firebaseUser.email ?? '',
        fullName: fullName.trim(),
        ageGroup,
        region,
        schoolOrOrg: schoolOrOrg.trim(),
        photoUrl: rawPhotoUrl.startsWith('local:') ? rawPhotoUrl : cleanedPhotoUrl || '',
        phone: ageGroup === 'under_18' ? '' : phone.trim(),
        bio: bio.trim(),
        interests,
        existingProfile: memberProfile,
      });
      onProfileSaved(saved);
      setIsEditingProfile(false);
      setSuccessMsg(
        lang === 'mn'
          ? 'Гишүүний бүртгэл амжилттай хадгалагдлаа.'
          : 'Member registration saved successfully.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'mn'
          ? 'Хадгалах үед алдаа гарлаа.'
          : 'Failed to save profile.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setErrorMsg(null);
      setSuccessMsg(null);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const ageLabel = (group: MemberAgeGroup) => {
    if (group === 'under_18') return lang === 'mn' ? '-18 нас · ЕБС' : 'Under 18 · High School';
    if (group === '26_35') return lang === 'mn' ? '26–35 нас' : 'Ages 26–35';
    return lang === 'mn' ? '18–25 нас · Оюутан/Залуу' : 'Ages 18–25';
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/75 backdrop-blur-[2px] p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-xl bg-white border border-[#E2DFD7] rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {roleCategory === 'admin' ? (
              <Shield className="w-4 h-4 text-[#D4943A]" />
            ) : firebaseUser ? (
              <UserCheck className="w-4 h-4 text-[#D4943A]" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-[#D4943A]" />
            )}
            <h2 id="auth-modal-title" className="text-sm sm:text-base font-bold">
              {roleCategory === 'admin'
                ? lang === 'mn'
                  ? 'NYV Админ Удирдлагын Нэвтрэлт'
                  : 'NYV Admin Access'
                : firebaseUser
                ? memberProfile && !isEditingProfile
                  ? lang === 'mn'
                    ? 'Миний NYV гишүүний булан'
                    : 'My NYV Member Portal'
                  : lang === 'mn'
                  ? 'Гишүүний бүртгэл & Зураг'
                  : 'Member Profile & Photo'
                : authTab === 'register'
                ? lang === 'mn'
                  ? 'Хэрэглэгч · Шинээр бүртгүүлэх'
                  : 'Member Registration'
                : lang === 'mn'
                ? 'Хэрэглэгч · Системд нэвтрэх'
                : 'Member Sign In'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mn' ? 'Хаах' : 'Close'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Strict 2-Category Role Switcher: Хэрэглэгч (User) vs Админ (Admin) */}
        <div className="px-4 sm:px-6 pt-3.5 pb-3 bg-[#F3F1EC] border-b border-[#E2DFD7]">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#64748B] mb-2">
            {lang === 'mn' ? 'БҮРТГЭЛИЙН АНГИЛАЛ СОНГОХ' : 'SELECT ACCOUNT CATEGORY'}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="auth-role-member"
              onClick={() => {
                setRoleCategory('member');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex items-center justify-center gap-2 min-h-[44px] py-2 px-3 text-xs font-bold rounded-xl border transition-colors ${
                roleCategory === 'member'
                  ? 'bg-[#B72429] text-white border-[#B72429] shadow-xs'
                  : 'bg-white text-[#0B132B] border-[#E2DFD7] hover:border-[#0B132B]'
              }`}
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'mn' ? 'Хэрэглэгч (Гишүүн)' : 'Member (User)'}</span>
            </button>
            <button
              type="button"
              data-testid="auth-role-admin"
              onClick={() => {
                setRoleCategory('admin');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex items-center justify-center gap-2 min-h-[44px] py-2 px-3 text-xs font-bold rounded-xl border transition-colors ${
                roleCategory === 'admin'
                  ? 'bg-[#0B132B] text-[#D4943A] border-[#0B132B] shadow-xs'
                  : 'bg-white text-[#0B132B] border-[#E2DFD7] hover:border-[#0B132B]'
              }`}
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'mn' ? 'Админ (Удирдлага)' : 'Admin (Staff)'}</span>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 bg-[#FAF9F6]">
          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-xs font-semibold text-[#B72429] space-y-2"
            >
              <div>{errorMsg}</div>
              {consoleGuideVisible && (
                <ol className="list-decimal list-inside text-[11px] font-normal text-[#0F172A] space-y-1 pt-1 border-t border-[#FECACA]">
                  <li>Firebase Console → Authentication → Sign-in method цэс рүү орно.</li>
                  <li>Email/Password үйлчилгээг сонгоод Enable болгоно.</li>
                  <li>Эсвэл доорх "Google хаягаар нэвтрэх" товчоор шууд орно уу.</li>
                </ol>
              )}
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-2 p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs font-semibold text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ================= ADMIN CATEGORY VIEW ================= */}
          {roleCategory === 'admin' ? (
            isAnyAdminActive ? (
              <div className="bg-white border border-[#E2DFD7] rounded-2xl p-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#0B132B] text-[#D4943A] flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#B72429]">
                      {lang === 'mn' ? 'ИДЭВХТЭЙ АДМИН ЭРХ' : 'ACTIVE ADMIN SESSION'}
                    </div>
                    <h3 className="text-base font-bold text-[#0B132B] truncate mt-0.5">
                      {serverAdminSession
                        ? serverAdminSession.username
                        : firebaseUser?.email || 'Admin'}
                    </h3>
                    <p className="text-xs text-[#475569] mt-1">
                      {lang === 'mn'
                        ? 'YouthHub, Decision Committee, Policy Tracker, Судалгаа, Тайлан болон Байгууллагын мэдээллийг нэмэх, засах, устгах бүрэн эрх нээлттэй.'
                        : 'Full add, edit, and delete permissions are enabled across all portal sections.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-[#E2DFD7]">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAdminConsole();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B72429] hover:bg-[#0B132B] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                  >
                    <span>
                      {lang === 'mn' ? 'Админ удирдлагын самбар нээх' : 'Open Admin Studio'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {serverAdminSession && (
                    <button
                      type="button"
                      onClick={() => {
                        onServerAdminLogout();
                        setSuccessMsg(
                          lang === 'mn' ? 'Админ эрхээс гарлаа.' : 'Signed out of admin session.'
                        );
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-white border border-[#E2DFD7] hover:border-[#B72429] text-xs font-bold text-[#0B132B] hover:text-[#B72429] rounded-xl transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Гарах' : 'Log Out'}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-[#0B132B] text-white rounded-2xl flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#D4943A] shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed text-white/85">
                    {adminStatus && !adminStatus.configured ? (
                      lang === 'mn' ? (
                        <>
                          <strong className="text-[#D4943A] block mb-0.5">
                            Анхны Админ бүртгэх (Нэг удаагийн тохиргоо)
                          </strong>
                          Өөрийн админ нэвтрэх нэр болон 8+ тэмдэгттэй нууц үг үүсгэнэ үү.
                          Үүсгэсний дараа зөвхөн энэ нэр, нууц үгээр админ удирдлага руу орно.
                        </>
                      ) : (
                        <>
                          <strong className="text-[#D4943A] block mb-0.5">
                            First-Run Admin Setup
                          </strong>
                          Create your admin username and password (8+ chars) to claim staff control.
                        </>
                      )
                    ) : lang === 'mn' ? (
                      <>
                        <strong className="text-[#D4943A] block mb-0.5">
                          Админ нэвтрэх хэсэг
                        </strong>
                        Админ нэвтрэх нэр (username) болон нууц үгээрээ нэвтэрч порталын агуулгыг удирдана уу.
                      </>
                    ) : (
                      <>
                        <strong className="text-[#D4943A] block mb-0.5">
                          Admin Authentication
                        </strong>
                        Sign in with your admin username and password to manage portal content.
                      </>
                    )}
                  </div>
                </div>

                {adminStatusLoading ? (
                  <div className="bg-white border border-[#E2DFD7] rounded-2xl p-6 text-center text-xs font-semibold text-[#475569]">
                    {lang === 'mn' ? 'Админ төлөв шалгаж байна...' : 'Checking admin status...'}
                  </div>
                ) : (
                  <form
                    onSubmit={handleAdminCredentialSubmit}
                    className="bg-white border border-[#E2DFD7] rounded-2xl p-5 space-y-3.5"
                  >
                    <div>
                      <label
                        htmlFor="nyv-admin-username"
                        className="block text-xs font-bold text-[#0B132B] mb-1"
                      >
                        {lang === 'mn' ? 'Админ нэвтрэх нэр (Username) *' : 'Admin Username *'}
                      </label>
                      <input
                        id="nyv-admin-username"
                        type="text"
                        required
                        autoComplete="username"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder={lang === 'mn' ? 'ж.нь: nyv_admin' : 'e.g. nyv_admin'}
                        className="w-full h-11 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nyv-admin-password"
                        className="block text-xs font-bold text-[#0B132B] mb-1"
                      >
                        {lang === 'mn' ? 'Админ нууц үг (Pass) *' : 'Admin Password *'}
                      </label>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="nyv-admin-password"
                          type={showAdminPassword ? 'text' : 'password'}
                          required
                          autoComplete={
                            adminStatus && !adminStatus.configured
                              ? 'new-password'
                              : 'current-password'
                          }
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder={
                            adminStatus && !adminStatus.configured
                              ? lang === 'mn'
                                ? 'Хамгийн багадаа 8 тэмдэгт'
                                : 'At least 8 characters'
                              : '••••••••'
                          }
                          className="w-full h-11 pl-9 pr-10 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowAdminPassword((p) => !p)}
                          aria-label={showAdminPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B132B]"
                        >
                          {showAdminPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {adminStatus && !adminStatus.configured && (
                      <div>
                        <label
                          htmlFor="nyv-admin-confirm"
                          className="block text-xs font-bold text-[#0B132B] mb-1"
                        >
                          {lang === 'mn' ? 'Нууц үг давтах *' : 'Confirm Password *'}
                        </label>
                        <input
                          id="nyv-admin-confirm"
                          type={showAdminPassword ? 'text' : 'password'}
                          required
                          value={adminConfirmPassword}
                          onChange={(e) => setAdminConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full h-11 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 bg-[#0B132B] hover:bg-[#B72429] disabled:opacity-60 text-[#D4943A] hover:text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                    >
                      {loading
                        ? lang === 'mn'
                          ? 'Шалгаж байна...'
                          : 'Verifying...'
                        : adminStatus && !adminStatus.configured
                        ? lang === 'mn'
                          ? 'Анхны Админ үүсгэж нэвтрэх'
                          : 'Create Admin & Sign In'
                        : lang === 'mn'
                        ? 'Админ эрхээр нэвтрэх'
                        : 'Sign In as Admin'}
                    </button>
                  </form>
                )}

                <div className="relative flex items-center py-0.5">
                  <div className="flex-grow border-t border-[#E2DFD7]" />
                  <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    {lang === 'mn' ? 'Эсвэл баталгаажсан Google хаягаар' : 'Or Verified Admin Google'}
                  </span>
                  <div className="flex-grow border-t border-[#E2DFD7]" />
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGoogleAuth}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E2DFD7] hover:border-[#0B132B] text-[#0B132B] text-xs font-bold rounded-xl transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-[#B72429]" />
                  <span>
                    {lang === 'mn'
                      ? 'Google Админ хаягаар нэвтрэх (setsenbno@gmail.com)'
                      : 'Sign in with Google Admin (setsenbno@gmail.com)'}
                  </span>
                </button>
              </div>
            )
          ) : !firebaseUser ? (
            /* ================= MEMBER (ХЭРЭГЛЭГЧ) LOGIN / REGISTER ================= */
            <div className="space-y-4">
              <div className="grid grid-cols-2 p-1 bg-white border border-[#E2DFD7] rounded-xl">
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-colors ${
                    authTab === 'login'
                      ? 'bg-[#0B132B] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{lang === 'mn' ? 'Нэвтрэх' : 'Sign In'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-colors ${
                    authTab === 'register'
                      ? 'bg-[#B72429] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{lang === 'mn' ? 'Бүртгүүлэх' : 'Register'}</span>
                </button>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleAuth}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#B72429] hover:bg-[#0B132B] disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
                <span>
                  {loading
                    ? lang === 'mn'
                      ? 'Холбогдож байна...'
                      : 'Connecting...'
                    : authTab === 'register'
                    ? lang === 'mn'
                      ? 'Google хаягаар шууд бүртгүүлэх'
                      : 'Register with Google'
                    : lang === 'mn'
                    ? 'Google хаягаар шууд нэвтрэх'
                    : 'Sign in with Google'}
                </span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-[#E2DFD7]" />
                <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  {lang === 'mn' ? 'Эсвэл имэйл & нууц үгээр' : 'Or with Email & Password'}
                </span>
                <div className="flex-grow border-t border-[#E2DFD7]" />
              </div>

              <form
                onSubmit={handleEmailPasswordAuth}
                className="bg-white border border-[#E2DFD7] rounded-xl p-4 space-y-3.5"
              >
                {authTab === 'register' && (
                  <div className="flex items-center gap-3.5 pb-3 border-b border-[#E2DFD7]">
                    <div className="w-12 h-12 rounded-xl bg-[#F3F1EC] border border-[#E2DFD7] overflow-hidden flex items-center justify-center shrink-0">
                      {localAvatarPreview ? (
                        <img
                          src={localAvatarPreview}
                          alt="Avatar preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Camera className="w-5 h-5 text-[#64748B]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#0F172A]">
                        {lang === 'mn' ? 'Профайл зураг (сонголттой)' : 'Profile Photo (optional)'}
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-1 text-[11px] font-bold text-[#B72429] hover:underline"
                      >
                        {lang === 'mn' ? '+ Зураг сонгох' : '+ Upload photo'}
                      </button>
                    </div>
                  </div>
                )}

                {authTab === 'register' && (
                  <div>
                    <label
                      htmlFor="nyv-auth-name"
                      className="block text-xs font-bold text-[#0F172A] mb-1"
                    >
                      {lang === 'mn' ? 'Овог, нэр' : 'Full Name'}
                    </label>
                    <input
                      id="nyv-auth-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'mn' ? 'Ж.нь: Б. Тэмүүлэн' : 'e.g. Temuulen B.'}
                      className="w-full h-11 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="nyv-auth-email"
                    className="block text-xs font-bold text-[#0F172A] mb-1"
                  >
                    {lang === 'mn' ? 'Имэйл хаяг *' : 'Email Address *'}
                  </label>
                  <input
                    id="nyv-auth-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nyv-auth-pass"
                    className="block text-xs font-bold text-[#0F172A] mb-1"
                  >
                    {lang === 'mn' ? 'Нууц үг (Pass) *' : 'Password *'}
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="nyv-auth-pass"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder={lang === 'mn' ? 'Хамгийн багадаа 6 тэмдэгт' : 'At least 6 characters'}
                      className="w-full h-11 pl-9 pr-10 text-sm bg-[#FAF9F6] border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-[#0B132B] hover:bg-[#B72429] disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
                >
                  {authTab === 'register'
                    ? lang === 'mn'
                      ? 'Имэйл ба нууц үгээр бүртгүүлэх'
                      : 'Create Account with Email'
                    : lang === 'mn'
                    ? 'Имэйл ба нууц үгээр нэвтрэх'
                    : 'Sign In with Email'}
                </button>
              </form>
            </div>
          ) : isEditingProfile || !memberProfile ? (
            /* Rich Member Profile Registration / Edit Form */
            <form onSubmit={handleSaveProfile} className="space-y-4">
              {!firebaseUser.emailVerified && (
                <div className="p-3.5 bg-[#FEF3C7] border border-[#F59E0B] rounded-xl text-xs text-[#78350F] space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <MailCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'mn'
                        ? 'Имэйл баталгаажуулалт шаардлагатай'
                        : 'Email verification required'}
                    </span>
                  </div>
                  <p>
                    {lang === 'mn'
                      ? `${firebaseUser.email} руу очсон холбоос дээр дараад доорх товчийг дарна уу.`
                      : `Open the verification link sent to ${firebaseUser.email}, then click check below.`}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCheckVerification}
                      className="px-3 py-1.5 bg-[#0B132B] text-white font-bold rounded-lg text-[11px]"
                    >
                      {lang === 'mn' ? 'Шалгах' : 'Check Verified'}
                    </button>
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="px-3 py-1.5 bg-white border border-[#D97706] text-[#78350F] font-bold rounded-lg text-[11px]"
                    >
                      {lang === 'mn' ? 'Дахин илгээх' : 'Resend Link'}
                    </button>
                  </div>
                </div>
              )}

              {/* Avatar Upload + URL Card */}
              <div className="bg-white border border-[#E2DFD7] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#0B132B] text-white overflow-hidden flex items-center justify-center shrink-0 text-xl font-bold">
                  {activeAvatarSrc ? (
                    <img
                      src={activeAvatarSrc}
                      alt={fullName || 'Member'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{(fullName || firebaseUser.email || 'N').charAt(0).toUpperCase()}</span>
                  )}
                </div>

                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Зураг оруулах' : 'Upload Photo'}</span>
                    </button>
                    {(localAvatarPreview || photoUrl) && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#E2DFD7] hover:border-[#B72429] text-xs font-semibold text-[#475569] hover:text-[#B72429] rounded-lg"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{lang === 'mn' ? 'Арилгах' : 'Remove'}</span>
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={photoUrl.startsWith('local:') ? '' : photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder={
                      lang === 'mn'
                        ? 'Эсвэл зургийн линк (https://...) хуулж болно'
                        : 'Or paste an image URL (https://...)'
                    }
                    className="w-full h-8 px-3 text-xs bg-[#FAF9F6] border border-[#E2DFD7] rounded-lg focus:outline-none focus:border-[#B72429]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="nyv-reg-fullname"
                    className="block text-xs font-bold text-[#0F172A] mb-1"
                  >
                    {lang === 'mn' ? 'Овог, нэр *' : 'Full Name *'}
                  </label>
                  <input
                    id="nyv-reg-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'mn' ? 'Ж.нь: Б. Тэмүүлэн' : 'e.g. Temuulen B.'}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                  />
                </div>

                {ageGroup !== 'under_18' ? (
                  <div>
                    <label
                      htmlFor="nyv-reg-phone"
                      className="block text-xs font-bold text-[#0F172A] mb-1"
                    >
                      {lang === 'mn' ? 'Утасны дугаар' : 'Phone Number'}
                    </label>
                    <input
                      id="nyv-reg-phone"
                      type="tel"
                      maxLength={32}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+976 9911-xxxx"
                      className="w-full h-11 px-3 text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                    />
                  </div>
                ) : (
                  <div className="p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-[11px] text-[#065F46] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-[#059669]" />
                    <span>
                      {lang === 'mn'
                        ? '-18 насны гишүүний утасны дугаар хадгалахгүй бөгөөд олон нийтийн саналд нэр нууцлагдана.'
                        : 'Under-18 protection: phone number is omitted and public comments are anonymized.'}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3 bg-[#F3F1EC] border border-[#E2DFD7] rounded-xl text-[11px] text-[#475569] leading-relaxed">
                <strong className="text-[#0B132B]">
                  {lang === 'mn'
                    ? 'Яагаад нас, бүс нутаг, сургуулийг асуудаг вэ? '
                    : 'Why we ask for age, region, and school: '}
                </strong>
                {lang === 'mn'
                  ? 'Эдгээр мэдээллийг зөвхөн хот, хөдөө болон насны бүлгийн ялгааг нэгтгэсэн (aggregated) графикаар гаргахад ашиглана. Таны нэрийг хэзээ ч нийтийн графикт харуулахгүй.'
                  : 'Used strictly to calculate aggregated regional and generational youth statistics. Individual names are never displayed publicly alongside data.'}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="nyv-reg-age"
                    className="block text-xs font-bold text-[#0F172A] mb-1"
                  >
                    {lang === 'mn' ? 'Насны бүлэг *' : 'Age Group *'}
                  </label>
                  <select
                    id="nyv-reg-age"
                    value={ageGroup}
                    onChange={(e) => {
                      const nextAge = e.target.value as MemberAgeGroup;
                      setAgeGroup(nextAge);
                      if (nextAge === 'under_18') setPhone('');
                    }}
                    className="w-full h-11 px-3 text-sm border border-[#E2DFD7] rounded-xl bg-white focus:outline-none focus:border-[#B72429]"
                  >
                    <option value="under_18">
                      {lang === 'mn' ? '-18 нас (ЕБС / Өсвөр үе)' : 'Under 18 (High School)'}
                    </option>
                    <option value="18_25">
                      {lang === 'mn' ? '18–25 нас (Оюутан / Залуу)' : '18–25 (Student / Youth)'}
                    </option>
                    <option value="26_35">
                      {lang === 'mn' ? '26–35 нас (Залуу мэргэжилтэн)' : '26–35 (Young Pro)'}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="nyv-reg-region"
                    className="block text-xs font-bold text-[#0F172A] mb-1"
                  >
                    {lang === 'mn' ? 'Аймаг / Хот *' : 'Province / City *'}
                  </label>
                  <select
                    id="nyv-reg-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#E2DFD7] rounded-xl bg-white focus:outline-none focus:border-[#B72429]"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="nyv-reg-school"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  {lang === 'mn' ? 'Сургууль / Байгууллага' : 'School / Organization'}
                </label>
                <input
                  id="nyv-reg-school"
                  type="text"
                  maxLength={140}
                  value={schoolOrOrg}
                  onChange={(e) => setSchoolOrOrg(e.target.value)}
                  placeholder={
                    lang === 'mn'
                      ? 'Ж.нь: МУИС / 1-р сургууль / Клуб'
                      : 'e.g. NUM / High School #1'
                  }
                  className="w-full h-11 px-3 text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                />
              </div>

              <div>
                <label
                  htmlFor="nyv-reg-bio"
                  className="block text-xs font-bold text-[#0F172A] mb-1"
                >
                  {lang === 'mn' ? 'Товч танилцуулга / Зорилго' : 'Short Bio & Goals'}
                </label>
                <textarea
                  id="nyv-reg-bio"
                  rows={2}
                  maxLength={240}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={
                    lang === 'mn'
                      ? 'Сонирхдог мэргэжил, сургууль эсвэл сайн дурын чиглэл...'
                      : 'Target university major or civic focus...'
                  }
                  className="w-full p-3 text-sm bg-white border border-[#E2DFD7] rounded-xl focus:outline-none focus:border-[#B72429]"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-[#0F172A] mb-2">
                  {lang === 'mn' ? 'Сонирхдог чиглэлүүд' : 'Interests'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((opt) => {
                    const selected = interests.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleInterest(opt.id)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                          selected
                            ? 'bg-[#B72429] text-white border-[#B72429]'
                            : 'bg-white text-[#475569] border-[#E2DFD7] hover:border-[#0B132B]'
                        }`}
                      >
                        {opt[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {!memberProfile && (
                <div className="p-3.5 bg-white border border-[#E2DFD7] rounded-xl">
                  <label className="flex items-start gap-2.5 text-xs text-[#0B132B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-0.5 accent-[#B72429] w-4 h-4 shrink-0"
                    />
                    <span className="leading-relaxed">
                      {lang === 'mn' ? (
                        <>
                          Миний мэдээллийг зөвхөн нэгтгэсэн судалгаанд ашиглахыг зөвшөөрч,{' '}
                          <button
                            type="button"
                            onClick={() => onOpenPolicyDoc?.('privacy')}
                            className="font-bold text-[#B72429] hover:underline"
                          >
                            Нууцлалын бодлого
                          </button>{' '}
                          болон{' '}
                          <button
                            type="button"
                            onClick={() => onOpenPolicyDoc?.('terms')}
                            className="font-bold text-[#B72429] hover:underline"
                          >
                            Үйлчилгээний нөхцөлтэй
                          </button>{' '}
                          танилцсан. *
                        </>
                      ) : (
                        <>
                          I agree to aggregated civic analytics usage and accept the{' '}
                          <button
                            type="button"
                            onClick={() => onOpenPolicyDoc?.('privacy')}
                            className="font-bold text-[#B72429] hover:underline"
                          >
                            Privacy Policy
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => onOpenPolicyDoc?.('terms')}
                            className="font-bold text-[#B72429] hover:underline"
                          >
                            Terms of Use
                          </button>
                          . *
                        </>
                      )}
                    </span>
                  </label>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2DFD7]">
                {memberProfile ? (
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    {lang === 'mn' ? 'Буцах' : 'Cancel'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#B72429]"
                  >
                    {lang === 'mn' ? 'Өөр хаягаар орох' : 'Switch account'}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-[#B72429] hover:bg-[#0B132B] disabled:opacity-60 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  {loading
                    ? lang === 'mn'
                      ? 'Хадгалж байна...'
                      : 'Saving...'
                    : memberProfile
                    ? lang === 'mn'
                      ? 'Мэдээлэл шинэчлэх'
                      : 'Save Changes'
                    : lang === 'mn'
                    ? 'Бүртгэл баталгаажуулах'
                    : 'Complete Registration'}
                </button>
              </div>
            </form>
          ) : (
            /* Signed-In Member Overview */
            <div className="space-y-5">
              <div className="p-4 bg-white border border-[#E2DFD7] rounded-xl flex items-start justify-between gap-3.5">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B132B] text-white overflow-hidden flex items-center justify-center shrink-0 text-lg font-bold">
                    {activeAvatarSrc ? (
                      <img
                        src={activeAvatarSrc}
                        alt={memberProfile.fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{memberProfile.fullName.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0F172A] truncate">
                      {memberProfile.fullName}
                    </div>
                    <div className="text-xs text-[#475569] mt-0.5">
                      {ageLabel(memberProfile.ageGroup)} · {memberProfile.region}
                    </div>
                    {memberProfile.schoolOrOrg && (
                      <div className="text-xs text-[#475569] mt-0.5 truncate">
                        {memberProfile.schoolOrOrg}
                      </div>
                    )}
                    {memberProfile.phone && (
                      <div className="text-xs font-mono text-[#64748B] mt-0.5">
                        {memberProfile.phone}
                      </div>
                    )}
                    {memberProfile.bio && (
                      <p className="text-xs text-[#0F172A] mt-2 leading-relaxed">
                        {memberProfile.bio}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(true)}
                  className="px-3 py-1.5 text-[11px] font-bold bg-[#FAF9F6] border border-[#E2DFD7] hover:border-[#0B132B] text-[#0F172A] rounded-lg shrink-0"
                >
                  {lang === 'mn' ? 'Засах' : 'Edit'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-white border border-[#E2DFD7] rounded-xl">
                  <div className="font-mono text-lg font-extrabold text-[#B72429] tabular-nums">
                    {savedUniversities.length}
                  </div>
                  <div className="text-[11px] font-semibold text-[#475569]">
                    {lang === 'mn' ? 'Хадгалсан сургууль' : 'Saved Unis'}
                  </div>
                </div>
                <div className="p-3 bg-white border border-[#E2DFD7] rounded-xl">
                  <div className="font-mono text-lg font-extrabold text-[#0F172A] tabular-nums">
                    {joinedHubCount}
                  </div>
                  <div className="text-[11px] font-semibold text-[#475569]">YouthHub</div>
                </div>
                <div className="p-3 bg-white border border-[#E2DFD7] rounded-xl">
                  <div className="font-mono text-lg font-extrabold text-[#0F172A] tabular-nums">
                    {policyActionCount}
                  </div>
                  <div className="text-[11px] font-semibold text-[#475569]">
                    {lang === 'mn' ? 'Хуулийн санал' : 'Policy Votes'}
                  </div>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
                  youthHubUnlocked
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FFFDF5] border-[#D4943A] text-[#0B132B]'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  <KeyRound className="w-4 h-4 shrink-0" />
                  <span>
                    {youthHubUnlocked
                      ? redeemedCouponCode
                        ? lang === 'mn'
                          ? `Youth Hub эрх идэвхтэй (${redeemedCouponCode})`
                          : `Youth Hub Active (${redeemedCouponCode})`
                        : lang === 'mn'
                        ? 'Youth Hub эрх идэвхтэй'
                        : 'Youth Hub Active'
                      : lang === 'mn'
                      ? 'Youth Hub эрх идэвхжээгүй (Купон шаардлагатай)'
                      : 'Youth Hub Locked (Coupon Required)'}
                  </span>
                </div>
                {onOpenYouthHub && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenYouthHub();
                      onClose();
                    }}
                    className="font-bold text-[#B72429] hover:underline"
                  >
                    {youthHubUnlocked
                      ? lang === 'mn'
                        ? 'Youth Hub нээх →'
                        : 'Open Youth Hub →'
                      : lang === 'mn'
                      ? 'Купон оруулах →'
                      : 'Enter Coupon →'}
                  </button>
                )}
              </div>

              <div className="bg-white border border-[#E2DFD7] rounded-xl p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] mb-2.5">
                  <BookmarkCheck className="w-4 h-4 text-[#B72429]" />
                  <span>
                    {lang === 'mn' ? 'Хадгалсан их сургуулиуд' : 'Saved Universities'}
                  </span>
                </div>
                {savedUniversities.length === 0 ? (
                  <p className="text-xs text-[#475569]">
                    {lang === 'mn'
                      ? 'YouthHub → University хэсгээс сонирхсон сургуулиа хадгална уу.'
                      : 'Bookmark universities inside YouthHub → University to track them here.'}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#E2DFD7] max-h-40 overflow-y-auto">
                    {savedUniversities.map((uni) => (
                      <li
                        key={uni.id}
                        className="py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="font-semibold text-[#0F172A] truncate">
                          {uni.name[lang]}
                        </span>
                        {onOpenUniversity && (
                          <button
                            type="button"
                            onClick={() => {
                              onOpenUniversity(uni);
                              onClose();
                            }}
                            className="font-bold text-[#B72429] hover:underline shrink-0"
                          >
                            {lang === 'mn' ? 'Үзэх' : 'Open'}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E2DFD7]">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#E2DFD7] hover:border-[#B72429] text-xs font-bold text-[#0F172A] hover:text-[#B72429] rounded-xl transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{lang === 'mn' ? 'Гарах' : 'Sign Out'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 bg-[#0B132B] hover:bg-[#B72429] text-white text-xs font-bold rounded-xl transition-colors"
                >
                  {lang === 'mn' ? 'Хаах' : 'Done'}
                </button>
              </div>
            </div>
          )}

          {/* Hidden File Input for Avatar Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
};
