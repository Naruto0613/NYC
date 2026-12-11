import type { User as FirebaseUser } from 'firebase/auth';
import type { RegionFilterKey } from '../types/portal';
import {
  createEmptyLiveTallies,
  type LiveTalliesState,
} from '../utils/portalLogic';
import type { MemberAgeGroup } from './userService';

const CLIENT_ACTIONS_PREFIX = 'nyv_client_actions_v2_';

export interface ClientActionState {
  voiceVotedOptionId: string | null;
  pulseVotedMap: Record<string, string>;
  completedSurveyIds: string[];
  supportedBillIds: string[];
  concernedBillIds: string[];
}

export function createEmptyClientActions(): ClientActionState {
  return {
    voiceVotedOptionId: null,
    pulseVotedMap: {},
    completedSurveyIds: [],
    supportedBillIds: [],
    concernedBillIds: [],
  };
}

export function loadClientActions(uid?: string | null): ClientActionState {
  if (!uid) {
    return createEmptyClientActions();
  }
  try {
    const raw = window.localStorage.getItem(`${CLIENT_ACTIONS_PREFIX}${uid}`);
    if (!raw) {
      return createEmptyClientActions();
    }
    const parsed = JSON.parse(raw) as Partial<ClientActionState>;
    return {
      voiceVotedOptionId:
        typeof parsed.voiceVotedOptionId === 'string'
          ? parsed.voiceVotedOptionId
          : null,
      pulseVotedMap:
        parsed.pulseVotedMap && typeof parsed.pulseVotedMap === 'object'
          ? parsed.pulseVotedMap
          : {},
      completedSurveyIds: Array.isArray(parsed.completedSurveyIds)
        ? parsed.completedSurveyIds
        : [],
      supportedBillIds: Array.isArray(parsed.supportedBillIds)
        ? parsed.supportedBillIds
        : [],
      concernedBillIds: Array.isArray(parsed.concernedBillIds)
        ? parsed.concernedBillIds
        : [],
    };
  } catch {
    return createEmptyClientActions();
  }
}

export function saveClientActions(uid: string | null | undefined, next: ClientActionState): void {
  if (!uid) return;
  try {
    window.localStorage.setItem(`${CLIENT_ACTIONS_PREFIX}${uid}`, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function mapProvinceToRegion(
  province?: string | null
): Exclude<RegionFilterKey, 'all'> {
  const p = (province ?? '').toLowerCase();
  if (/дархан|сэлэнгэ|төв|дорноговь|дундговь|өмнөговь|говийн/.test(p)) {
    return 'central';
  }
  if (/орхон|эрдэнэт|архангай|өвөрхангай|булган|хөвсгөл|баянхонгор/.test(p)) {
    return 'khangai';
  }
  if (/баян-өлгий|увс|ховд|завхан|говь-алтай/.test(p)) {
    return 'western';
  }
  if (/дорнод|хэнтий|сүхбаатар/.test(p)) {
    return 'eastern';
  }
  return 'ulaanbaatar';
}

export function mapMemberAgeToChartBucket(
  ageGroup?: MemberAgeGroup | null
): '15–19' | '20–24' | '25–29' | '30–34' {
  if (ageGroup === 'under_18') return '15–19';
  if (ageGroup === '26_35') return '25–29';
  return '20–24';
}

export async function fetchLiveTallies(): Promise<LiveTalliesState> {
  try {
    const res = await fetch('/api/live-tallies');
    if (!res.ok) return createEmptyLiveTallies();
    const data = (await res.json()) as { tallies?: LiveTalliesState };
    return data.tallies ?? createEmptyLiveTallies();
  } catch {
    return createEmptyLiveTallies();
  }
}

export async function fetchUserRecordedActions(
  user: FirebaseUser | null
): Promise<ClientActionState> {
  if (!user) return createEmptyClientActions();
  try {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/live-tallies/my-actions', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    if (!res.ok) {
      return loadClientActions(user.uid);
    }
    const data = (await res.json()) as {
      actions?: {
        voiceChoice?: string;
        pulseVotes?: Record<string, string>;
        completedSurveys?: string[];
        supportedBills?: string[];
        concernedBills?: string[];
      };
    };
    const next: ClientActionState = {
      voiceVotedOptionId:
        typeof data.actions?.voiceChoice === 'string' ? data.actions.voiceChoice : null,
      pulseVotedMap:
        data.actions?.pulseVotes && typeof data.actions.pulseVotes === 'object'
          ? data.actions.pulseVotes
          : {},
      completedSurveyIds: Array.isArray(data.actions?.completedSurveys)
        ? data.actions.completedSurveys
        : [],
      supportedBillIds: Array.isArray(data.actions?.supportedBills)
        ? data.actions.supportedBills
        : [],
      concernedBillIds: Array.isArray(data.actions?.concernedBills)
        ? data.actions.concernedBills
        : [],
    };
    saveClientActions(user.uid, next);
    return next;
  } catch {
    return loadClientActions(user.uid);
  }
}

export type LiveTallyRecordInput = {
  kind: 'voice' | 'pulse' | 'survey' | 'policy_support' | 'policy_concern';
  targetId: string;
  optionId?: string;
  delta?: 1 | -1;
  region?: Exclude<RegionFilterKey, 'all'>;
  ageGroup?: '15–19' | '20–24' | '25–29' | '30–34';
};

export interface LiveTallyRecordResult {
  tallies: LiveTalliesState | null;
  error?: string;
  code?: string;
  status?: number;
}

export async function recordLiveTally(
  input: LiveTallyRecordInput,
  user: FirebaseUser | null
): Promise<LiveTallyRecordResult> {
  if (!user) {
    return {
      tallies: null,
      error: 'Санал өгөхийн тулд эхлээд бүртгэлээрээ нэвтэрнэ үү.',
      code: 'AUTH_REQUIRED',
      status: 401,
    };
  }
  try {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/live-tallies/record', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(input),
    });
    const data = (await res.json()) as {
      tallies?: LiveTalliesState;
      error?: string;
      code?: string;
    };
    if (!res.ok) {
      return {
        tallies: null,
        error: data.error || 'Санал бүртгэхэд алдаа гарлаа.',
        code: data.code,
        status: res.status,
      };
    }
    return {
      tallies: data.tallies ?? null,
      status: res.status,
    };
  } catch {
    return {
      tallies: null,
      error: 'Сүлжээний алдаа гарлаа. Дахин оролдоно уу.',
    };
  }
}
