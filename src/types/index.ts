export type PageId =
  | 'home'
  | 'about'
  | 'how-it-works'
  | 'demo'
  | 'components'
  | 'future-scope'
  | 'team';

export type LanguageCode = 'en' | 'hi' | 'mr';

export interface LocalizedSpotContent {
  name: string;
  shortDescription: string;
  directionsToNext: string;
  narrationText: string;
}

export interface SpotRecord {
  tagId: string;
  order: number;
  area: string;
  image: string;
  imageAlt: string;
  nextSpotId: string;
  sampleNotice: string;
  locales: Record<LanguageCode, LocalizedSpotContent>;
}

export interface ScanSuccessResult {
  valid: true;
  normalizedTagId: string;
  spot: SpotRecord;
  nextSpot: SpotRecord | null;
  timestamp: string;
}

export interface ScanErrorResult {
  valid: false;
  normalizedTagId: string;
  reason: 'EMPTY_INPUT' | 'UNKNOWN_TAG';
  message: string;
  timestamp: string;
}

export type ScanResult = ScanSuccessResult | ScanErrorResult;

export interface BudgetComponentItem {
  id: string;
  name: string;
  role: string;
  lowInr: number;
  highInr: number;
  notes: string;
}

export interface FutureScopeItem {
  id: string;
  title: string;
  summary: string;
  benefit: string;
  status: 'Planned';
}

export interface TeamMember {
  name: string;
  focus: string;
}

export interface LiteratureSurveyEntry {
  number: string;
  title: string;
  authorsAndYear: string;
  summary: string;
}

export interface ReferenceCitation {
  number: string;
  citation: string;
  doi?: string;
}

export interface MethodologyStep {
  number: string;
  title: string;
  detail: string;
}

export interface ProgressReviewSection {
  id: 'review-1' | 'review-2';
  label: string;
  schedule: string;
  date?: string;
  status: string;
  summary: string;
  items: string[];
  inProgress?: string[];
}
