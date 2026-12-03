export type NullableDisplay<T> = T | null | undefined;

export type NullableString = NullableDisplay<string>;
export type NullableNumber = NullableDisplay<number>;
export type NullableBoolean = NullableDisplay<boolean>;
export type NullableDate = NullableDisplay<Date>;

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type CounterpartyRegion = 'NA' | 'EMEA' | 'APAC' | 'LATAM' | 'Other';

export interface NDARecord {
  id: string;
  ndaId: string;
  counterpartyName: string;
  counterpartyIndustry: NullableString;
  counterpartyRegion: NullableDisplay<CounterpartyRegion>;
  ownerFunction: 'Legal' | 'Sales' | 'RevOps' | 'Other';
  createdDate: NullableDate;
  signedDate: NullableDate;
  cycleTimeHours: NullableNumber;
  legalReviewHours: NullableNumber;
  businessReviewHours: NullableNumber;
  aiDraftSharePercent: NullableNumber;
  aiRedlineSharePercent: NullableNumber;
  escalatedToCounsel: NullableBoolean;
  escalationReason: NullableString;
  riskLevel: NullableDisplay<RiskLevel>;
  missedRiskFlag: NullableBoolean;
  missedRiskDescription: NullableString;
  dataQualityNote: NullableString;
  commercialLeversTouched: NullableNumber;
  indemnityModified: NullableBoolean;
  limitationOfLiabilityModified: NullableBoolean;
  governingLaw: NullableString;
  autoRenewalPresent: NullableBoolean;
  mutualNda: NullableBoolean;
  revenueBand: NullableString;
  pilotCohort: 'pilot' | 'control';
  validationStatus: 'confirmed' | 'pending' | 'disputed';
}

export type SortKey =
  | 'ndaId'
  | 'counterpartyName'
  | 'createdDate'
  | 'signedDate'
  | 'cycleTimeHours'
  | 'legalReviewHours'
  | 'businessReviewHours'
  | 'aiDraftSharePercent'
  | 'aiRedlineSharePercent'
  | 'riskLevel'
  | 'missedRiskFlag'
  | 'escalatedToCounsel';

export type SortDir = 'asc' | 'desc';

export interface SortState {
  key: SortKey;
  dir: SortDir;
}

export interface FilterState {
  searchQuery: string;
  pilotCohort: 'all' | 'pilot' | 'control';
  riskLevels: RiskLevel[];
  regions: CounterpartyRegion[];
  ownerFunctions: Array<NDARecord['ownerFunction']>;
  escalatedOnly: boolean;
  missedRisksOnly: boolean;
  validationStatus: Array<NDARecord['validationStatus']>;
  minCycleTimeHours: NullableNumber;
  maxCycleTimeHours: NullableNumber;
}

export interface MetricSummary {
  avgCycleTimeHours: NullableNumber;
  avgLegalReviewHours: NullableNumber;
  avgBusinessReviewHours: NullableNumber;
  avgAiDraftSharePercent: NullableNumber;
  avgAiRedlineSharePercent: NullableNumber;
  escalationRatePercent: NullableNumber;
  missedRiskRatePercent: NullableNumber;
  sampleSize: number;
}

export type CsvParseErrorCode =
  | 'MISSING_FIELD'
  | 'INVALID_NUMBER'
  | 'INVALID_DATE'
  | 'INVALID_BOOLEAN'
  | 'INVALID_ENUM'
  | 'ROW_INCOMPLETE';

export interface CsvParseIssue {
  rowIndex: number;
  columnName: string;
  code: CsvParseErrorCode;
  message: string;
}

export function formatNullableNumber(value: NullableNumber, decimals: number = 2): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not confirmed';
  }
  const factor = 10 ** decimals;
  const rounded = Math.round((value ?? 0) * factor) / factor;
  return rounded.toFixed(decimals);
}

export function formatNullablePercent(value: NullableNumber, decimals: number = 1): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not confirmed';
  }
  const factor = 10 ** decimals;
  const rounded = Math.round((value ?? 0) * factor) / factor;
  return `${rounded.toFixed(decimals)}%`;
}

export function formatNullableString(value: NullableString): string {
  if (value === null || value === undefined || value.trim() === '') {
    return 'Not confirmed';
  }
  return value;
}

export function formatNullableBoolean(value: NullableBoolean): string {
  if (value === null || value === undefined) {
    return 'Not confirmed';
  }
  return value ? 'Yes' : 'No';
}

export function formatNullableDate(value: NullableDate): string {
  if (!value) {
    return 'Not confirmed';
  }
  try {
    return value.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  } catch {
    return 'Not confirmed';
  }
}

export type { NDARecord as DefaultNDARecord };
export default {};