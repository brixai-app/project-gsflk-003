import { ndaCsv as embeddedCsv } from '@/data/mockData';
import type {
  NDARecord,
  MetricSummary,
  CsvParseIssue,
  RiskLevel,
  CounterpartyRegion,
} from '@/types';

const BOOLEAN_TRUE = new Set(['yes', 'y', 'true', '1']);
const BOOLEAN_FALSE = new Set(['no', 'n', 'false', '0']);

const riskLevels: RiskLevel[] = ['low', 'medium', 'high', 'critical'];
const regions: CounterpartyRegion[] = ['NA', 'EMEA', 'APAC', 'LATAM', 'Other'];
const ownerFunctions = ['Legal', 'Sales', 'RevOps', 'Other'] as const;
const pilotCohorts = ['pilot', 'control'] as const;
const validationStatuses = ['confirmed', 'pending', 'disputed'] as const;

function toBool(raw: string | undefined): boolean | null {
  const v = raw?.trim().toLowerCase() ?? '';
  if (!v) return null;
  if (BOOLEAN_TRUE.has(v)) return true;
  if (BOOLEAN_FALSE.has(v)) return false;
  return null;
}

function toNumber(raw: string | undefined): number | null {
  const v = raw?.trim() ?? '';
  if (!v || v === '0' || v.toLowerCase() === 'n/a') return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function toDate(raw: string | undefined): Date | null {
  const v = raw?.trim() ?? '';
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

function normalizeEnum<T extends string>(
  raw: string | undefined,
  allowed: readonly T[],
): T | null {
  const v = raw?.trim();
  if (!v) return null;
  const match = allowed.find((x) => x.toLowerCase() === v.toLowerCase());
  return match ?? null;
}

function parseHeader(line: string): string[] {
  return line
    .split(',')
    .map((h) => h.trim().replace(/^"|"$/g, ''));
}

function parseRow(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i] ?? '';
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result.map((v) => v.trim().replace(/^"|"$/g, ''));
}

function round2(value: number | null | undefined): number | null {
  if (value == null || Number.isNaN(value)) return null;
  return Math.round(value * 100) / 100;
}

export function parseNdaCsv(
  csv: string | null | undefined = embeddedCsv,
): { records: NDARecord[]; issues: CsvParseIssue[] } {
  const raw = csv ?? '';
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length <= 1) {
    return { records: [], issues: [] };
  }

  const header = parseHeader(lines[0] ?? '');
  const colIndex: Record<string, number> = {};
  header.forEach((name, idx) => {
    colIndex[name] = idx;
  });

  const issues: CsvParseIssue[] = [];
  const records: NDARecord[] = [];

  const get = (cols: string[], name: string): string | undefined =>
    cols[colIndex[name] ?? -1];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseRow(lines[i] ?? '');
    if (cols.length === 0) continue;

    const ndaId = get(cols, 'ndaId') ?? '';
    const counterpartyName = get(cols, 'counterpartyName') ?? '';
    if (!ndaId || !counterpartyName) {
      issues.push({
        rowIndex: i,
        columnName: !ndaId ? 'ndaId' : 'counterpartyName',
        code: 'MISSING_FIELD',
        message: 'Required field missing',
      });
    }

    const cycleTimeHours = toNumber(get(cols, 'cycleTimeHours'));
    if ((get(cols, 'cycleTimeHours') ?? '').trim() && cycleTimeHours == null) {
      issues.push({
        rowIndex: i,
        columnName: 'cycleTimeHours',
        code: 'INVALID_NUMBER',
        message: 'Invalid cycle time hours',
      });
    }

    const legalReviewHours = toNumber(get(cols, 'legalReviewHours'));
    if ((get(cols, 'legalReviewHours') ?? '').trim() && legalReviewHours == null) {
      issues.push({
        rowIndex: i,
        columnName: 'legalReviewHours',
        code: 'INVALID_NUMBER',
        message: 'Invalid legal review hours',
      });
    }

    const businessReviewHours = toNumber(get(cols, 'businessReviewHours'));
    if ((get(cols, 'businessReviewHours') ?? '').trim() && businessReviewHours == null) {
      issues.push({
        rowIndex: i,
        columnName: 'businessReviewHours',
        code: 'INVALID_NUMBER',
        message: 'Invalid business review hours',
      });
    }

    const aiDraftSharePercent = toNumber(get(cols, 'aiDraftSharePercent'));
    const aiRedlineSharePercent = toNumber(get(cols, 'aiRedlineSharePercent'));

    const createdDate = toDate(get(cols, 'createdDate'));
    if ((get(cols, 'createdDate') ?? '').trim() && createdDate == null) {
      issues.push({
        rowIndex: i,
        columnName: 'createdDate',
        code: 'INVALID_DATE',
        message: 'Invalid created date',
      });
    }

    const signedDate = toDate(get(cols, 'signedDate'));
    if ((get(cols, 'signedDate') ?? '').trim() && signedDate == null) {
      issues.push({
        rowIndex: i,
        columnName: 'signedDate',
        code: 'INVALID_DATE',
        message: 'Invalid signed date',
      });
    }

    const escalatedToCounsel = toBool(get(cols, 'escalatedToCounsel'));
    const missedRiskFlag = toBool(get(cols, 'missedRiskFlag'));
    const indemnityModified = toBool(get(cols, 'indemnityModified'));
    const limitationOfLiabilityModified = toBool(
      get(cols, 'limitationOfLiabilityModified'),
    );
    const autoRenewalPresent = toBool(get(cols, 'autoRenewalPresent'));
    const mutualNda = toBool(get(cols, 'mutualNda'));

    const riskLevel = normalizeEnum(get(cols, 'riskLevel'), riskLevels);
    const counterpartyRegion = normalizeEnum(
      get(cols, 'counterpartyRegion'),
      regions,
    );
    const ownerFunction = normalizeEnum(
      get(cols, 'ownerFunction'),
      ownerFunctions,
    ) ?? 'Other';
    const pilotCohort =
      normalizeEnum(get(cols, 'pilotCohort'), pilotCohorts) ?? 'pilot';
    const validationStatus =
      normalizeEnum(get(cols, 'validationStatus'), validationStatuses) ??
      'pending';

    const record: NDARecord = {
      id: `${ndaId || `row-${i}`}`,
      ndaId,
      counterpartyName,
      counterpartyIndustry: get(cols, 'counterpartyIndustry') || null,
      counterpartyRegion,
      ownerFunction,
      createdDate,
      signedDate,
      cycleTimeHours,
      legalReviewHours,
      businessReviewHours,
      aiDraftSharePercent,
      aiRedlineSharePercent,
      escalatedToCounsel,
      escalationReason: get(cols, 'escalationReason') || null,
      riskLevel,
      missedRiskFlag,
      missedRiskDescription: get(cols, 'missedRiskDescription') || null,
      dataQualityNote: get(cols, 'dataQualityNote') || null,
      commercialLeversTouched: toNumber(get(cols, 'commercialLeversTouched')),
      indemnityModified,
      limitationOfLiabilityModified,
      governingLaw: get(cols, 'governingLaw') || null,
      autoRenewalPresent,
      mutualNda,
      revenueBand: get(cols, 'revenueBand') || null,
      pilotCohort,
      validationStatus,
    };

    records.push(record);
  }

  return { records, issues };
}

export function computeMetrics(records: NDARecord[] = []): MetricSummary {
  const sampleSize = records?.length ?? 0;
  if (!sampleSize) {
    return {
      avgCycleTimeHours: null,
      avgLegalReviewHours: null,
      avgBusinessReviewHours: null,
      avgAiDraftSharePercent: null,
      avgAiRedlineSharePercent: null,
      escalationRatePercent: null,
      missedRiskRatePercent: null,
      sampleSize: 0,
    };
  }

  let cycleSum = 0;
  let cycleCount = 0;
  let legalSum = 0;
  let legalCount = 0;
  let bizSum = 0;
  let bizCount = 0;
  let draftSum = 0;
  let draftCount = 0;
  let redlineSum = 0;
  let redlineCount = 0;
  let escalationCount = 0;
  let missedCount = 0;

  records.forEach((r) => {
    const cycle = r?.cycleTimeHours ?? null;
    if (cycle != null) {
      cycleSum += cycle;
      cycleCount += 1;
    }
    const legal = r?.legalReviewHours ?? null;
    if (legal != null) {
      legalSum += legal;
      legalCount += 1;
    }
    const biz = r?.businessReviewHours ?? null;
    if (biz != null) {
      bizSum += biz;
      bizCount += 1;
    }
    const draft = r?.aiDraftSharePercent ?? null;
    if (draft != null) {
      draftSum += draft;
      draftCount += 1;
    }
    const red = r?.aiRedlineSharePercent ?? null;
    if (red != null) {
      redlineSum += red;
      redlineCount += 1;
    }
    if (r?.escalatedToCounsel === true) escalationCount += 1;
    if (r?.missedRiskFlag === true) missedCount += 1;
  });

  const avgCycleTimeHours =
    cycleCount > 0 ? round2(cycleSum / cycleCount) : null;
  const avgLegalReviewHours =
    legalCount > 0 ? round2(legalSum / legalCount) : null;
  const avgBusinessReviewHours =
    bizCount > 0 ? round2(bizSum / bizCount) : null;
  const avgAiDraftSharePercent =
    draftCount > 0 ? round2(draftSum / draftCount) : null;
  const avgAiRedlineSharePercent =
    redlineCount > 0 ? round2(redlineSum / redlineCount) : null;
  const escalationRatePercent =
    sampleSize > 0 ? round2((escalationCount / sampleSize) * 100) : null;
  const missedRiskRatePercent =
    sampleSize > 0 ? round2((missedCount / sampleSize) * 100) : null;

  return {
    avgCycleTimeHours,
    avgLegalReviewHours,
    avgBusinessReviewHours,
    avgAiDraftSharePercent,
    avgAiRedlineSharePercent,
    escalationRatePercent,
    missedRiskRatePercent,
    sampleSize,
  };
}

const ndaCsvUtil = {
  parseNdaCsv,
  computeMetrics,
};

export default ndaCsvUtil;