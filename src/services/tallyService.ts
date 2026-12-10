import type { RegionFilterKey } from '../types/portal';
import {
  createEmptyLiveTallies,
  type LiveTalliesState,
} from '../utils/portalLogic';
import type { MemberAgeGroup } from './userService';

const CLIENT_ACTIONS_STORAGE_KEY = 'nyv_client_actions_v1';

export interface ClientActionState {
  voiceVotedOptionId: string | null;
  pulseVotedMap: Record<string, string>;
  completedSurveyIds: string[];
  supportedBillIds: string[];
  concernedBillIds: string[];
}

export function loadClientActions(): ClientActionState {
  try {
    const raw = window.localStorage.getItem(CLIENT_ACTIONS_STORAGE_KEY);
    if (!raw) {
      return {
        voiceVotedOptionId: null,
        pulseVotedMap: {},
        completedSurveyIds: [],
        supportedBillIds: [],
        concernedBillIds: [],
      };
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
    return {
      voiceVotedOptionId: null,
      pulseVotedMap: {},
      completedSurveyIds: [],
      supportedBillIds: [],
      concernedBillIds: [],
    };
  }
}

export function saveClientActions(next: ClientActionState): void {
  try {
    window.localStorage.setItem(CLIENT_ACTIONS_STORAGE_KEY, JSON.stringify(next));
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

export type LiveTallyRecordInput = {
  kind: 'voice' | 'pulse' | 'survey' | 'policy_support' | 'policy_concern';
  targetId: string;
  optionId?: string;
  delta?: 1 | -1;
  region?: Exclude<RegionFilterKey, 'all'>;
  ageGroup?: '15–19' | '20–24' | '25–29' | '30–34';
};

export async function recordLiveTally(
  input: LiveTallyRecordInput
): Promise<LiveTalliesState | null> {
  try {
    const res = await fetch('/api/live-tallies/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { tallies?: LiveTalliesState };
    return data.tallies ?? null;
  } catch {
    return null;
  }
}
