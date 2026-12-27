import spotsData from '../data/spots.json';
import type {
  BudgetComponentItem,
  LanguageCode,
  LocalizedSpotContent,
  ScanResult,
  SpotRecord,
} from '../types';

export const SPOTS: SpotRecord[] = spotsData as SpotRecord[];

export const LANGUAGE_LABELS: Record<LanguageCode, { label: string; native: string; speechLang: string }> = {
  en: { label: 'English', native: 'English', speechLang: 'en-IN' },
  hi: { label: 'Hindi', native: 'हिन्दी', speechLang: 'hi-IN' },
  mr: { label: 'Marathi', native: 'मराठी', speechLang: 'mr-IN' },
};

export const VIBRATION_PATTERN_MS = [160, 80, 160];

/**
 * Single entry point for tag scan matching.
 * Connect real ESP32 serial, WebSocket, or HTTP input directly to this function later.
 */
export function handleTagScan(tagId: string, registry: SpotRecord[] = SPOTS): ScanResult {
  const normalizedTagId = tagId.trim().toUpperCase();
  const timestamp = new Date().toISOString();

  if (!normalizedTagId) {
    return {
      valid: false,
      normalizedTagId: '',
      reason: 'EMPTY_INPUT',
      message: 'Please enter a tag ID before scanning (for example VG-PN-001).',
      timestamp,
    };
  }

  const matchedSpot = registry.find((spot) => spot.tagId.toUpperCase() === normalizedTagId);

  if (!matchedSpot) {
    return {
      valid: false,
      normalizedTagId,
      reason: 'UNKNOWN_TAG',
      message: `Unrecognized RFID tag "${normalizedTagId}". Try one of the sample Pune tags listed below (VG-PN-001 to VG-PN-005).`,
      timestamp,
    };
  }

  const nextSpot = getNextSpot(matchedSpot, registry);

  return {
    valid: true,
    normalizedTagId,
    spot: matchedSpot,
    nextSpot,
    timestamp,
  };
}

export function getLocalizedSpot(spot: SpotRecord, language: LanguageCode): LocalizedSpotContent {
  return spot.locales[language] ?? spot.locales.en;
}

export function getNextSpot(spot: SpotRecord, registry: SpotRecord[] = SPOTS): SpotRecord | null {
  if (!spot.nextSpotId) return null;
  return registry.find((item) => item.tagId.toUpperCase() === spot.nextSpotId.toUpperCase()) ?? null;
}

export function getSpeechLangCode(language: LanguageCode): string {
  return LANGUAGE_LABELS[language].speechLang;
}

export function calculateBudgetRange(items: BudgetComponentItem[]): {
  lowTotal: number;
  highTotal: number;
} {
  return items.reduce(
    (acc, item) => ({
      lowTotal: acc.lowTotal + item.lowInr,
      highTotal: acc.highTotal + item.highInr,
    }),
    { lowTotal: 0, highTotal: 0 },
  );
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function triggerHapticFeedback(pattern: number[] = VIBRATION_PATTERN_MS): boolean {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      return navigator.vibrate(pattern);
    } catch {
      return false;
    }
  }
  return false;
}

export function findPreferredVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: string,
): { voice: SpeechSynthesisVoice | null; exactMatch: boolean } {
  if (!voices.length) {
    return { voice: null, exactMatch: false };
  }

  const normalizedTarget = targetLang.toLowerCase();
  const baseLang = normalizedTarget.split('-')[0];

  const exact = voices.find((v) => v.lang.toLowerCase() === normalizedTarget);
  if (exact) return { voice: exact, exactMatch: true };

  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(baseLang));
  if (prefix) return { voice: prefix, exactMatch: true };

  return { voice: null, exactMatch: false };
}
