import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { parseNdaCsv, computeMetrics } from '@/utils/ndaCsv';
import { ndaCsv } from '@/data/mockData';
import { NDARecord, SortState, SortKey, SortDir, FilterState } from '@/types';
import DashboardHeader from '@/components/DashboardHeader';
import SummaryStats from '@/components/SummaryStats';
import RiskHighlights from '@/components/RiskHighlights';
import NDADataTable from '@/components/NDADataTable';
import NdaDetailDrawer from '@/components/NdaDetailDrawer';
import FundingRequestCallout from '@/components/FundingRequestCallout';

export function Home() {
  const [records, setRecords] = useState<NDARecord[]>([]);
  const [issuesCount, setIssuesCount] = useState(0);
  const [sort, setSort] = useState<SortState>({ key: 'createdDate', dir: 'desc' });
  const [selected, setSelected] = useState<NDARecord | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    pilotCohort: 'all',
    riskLevels: [],
    regions: [],
    ownerFunctions: [],
    escalatedOnly: false,
    missedRisksOnly: false,
    validationStatus: [],
    minCycleTimeHours: null,
    maxCycleTimeHours: null,
  });

  useEffect(() => {
    const { records: parsed, issues } = parseNdaCsv(ndaCsv ?? '');
    setRecords(parsed ?? []);
    setIssuesCount(issues?.length ?? 0);
    toast.success('Pilot data loaded', { description: `${parsed?.length ?? 0} NDAs parsed with ${issues?.length ?? 0} data quality notes.` });
    if ((issues?.length ?? 0) > 0) {
      toast.warning('Validation required', { description: 'Some rows have quality issues. Treat efficiency claims as provisional.' });
    }
  }, []);

  const handleSortChange = (key: SortKey) => {
    setSort((prev) => {
      const dir: SortDir = prev?.key === key && prev?.dir === 'asc' ? 'desc' : 'asc';
      toast('Sort updated', { description: `Ordering by ${key} (${dir}).` });
      return { key, dir };
    });
  };

  const handleRowClick = (record: NDARecord) => {
    setSelected(record ?? null);
    setDrawerOpen(true);
  };

  const handleFiltersChange = (next: Partial<FilterState>) => {
    setFilters((prev) => {
      const updated = { ...prev, ...next };
      toast('Filters applied', { description: 'Table and aggregates updated for the current slice.' });
      return updated;
    });
  };

  const filteredSorted = useMemo(() => {
    let data = [...(records ?? [])];
    const f = filters;
    if ((f.searchQuery ?? '').trim()) {
      const q = (f.searchQuery ?? '').toLowerCase();
      data = data.filter((r) =>
        (r?.ndaId ?? '').toLowerCase().includes(q) ||
        (r?.counterpartyName ?? '').toLowerCase().includes(q) ||
        (r?.escalationReason ?? '').toLowerCase().includes(q)
      );
    }
    if (f.pilotCohort !== 'all') {
      data = data.filter((r) => r?.pilotCohort === f.pilotCohort);
    }
    if ((f.riskLevels ?? []).length > 0) {
      data = data.filter((r) => (f.riskLevels ?? []).includes(r?.riskLevel ?? 'low'));
    }
    if ((f.regions ?? []).length > 0) {
      data = data.filter((r) => (f.regions ?? []).includes(r?.counterpartyRegion ?? 'Other'));
    }
    if ((f.ownerFunctions ?? []).length > 0) {
      data = data.filter((r) => (f.ownerFunctions ?? []).includes(r?.ownerFunction ?? 'Other'));
    }
    if (f.escalatedOnly) {
      data = data.filter((r) => r?.escalatedToCounsel ?? false);
    }
    if (f.missedRisksOnly) {
      data = data.filter((r) => r?.missedRiskFlag ?? false);
    }
    if ((f.validationStatus ?? []).length > 0) {
      data = data.filter((r) => (f.validationStatus ?? []).includes(r?.validationStatus ?? 'pending'));
    }
    if (typeof f.minCycleTimeHours === 'number') {
      data = data.filter((r) => (r?.cycleTimeHours ?? Infinity) >= (f.minCycleTimeHours ?? 0));
    }
    if (typeof f.maxCycleTimeHours === 'number') {
      data = data.filter((r) => (r?.cycleTimeHours ?? 0) <= (f.maxCycleTimeHours ?? Number.MAX_SAFE_INTEGER));
    }
    data.sort((a, b) => {
      const key = sort.key;
      const dir = sort.dir === 'asc' ? 1 : -1;
      const av = a?.[key];
      const bv = b?.[key];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av instanceof Date && bv instanceof Date) return (av.getTime() - bv.getTime()) * dir;
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
    return data;
  }, [records, filters, sort]);

  const metrics = useMemo(() => computeMetrics(filteredSorted ?? []), [filteredSorted]);

  return (
    <div className="flex min-h-[100dvh] bg-[#F9F7F6] text-[#3E3E3E]">
      <main className="mx-auto flex h-[calc(100dvh-24px)] max-w-6xl flex-col px-2 pb-3 pt-2 lg:px-4">
        <section className="relative mb-4 rounded-2xl border border-[#D0D7E2] bg-[#F3F5F9] px-4 py-4 shadow-sm sm:px-5 sm:py-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <header className="space-y-2">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#64748B] uppercase">
                Internal pilot read-out — do not publish
              </p>
              <h1 className="font-['Bodoni_Moda'] text-xl leading-snug text-[#0F172A] sm:text-2xl" style={{ fontWeight: 600 }}>
                10-NDA test records 171 minutes of gross time difference; pilot needed to verify net savings and risks.
              </h1>
              <p className="max-w-3xl font-['Lora'] text-xs leading-relaxed text-[#475569]">
                Early NDA comparison only. Time spent on escalation, validation, and corrections is not separately recorded,
                so the 171.4 minutes is a gross difference, not confirmed net lawyer time saved.
              </p>
            </header>

            <div className="grid gap-3 md:grid-cols-4">
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="col-span-2 rounded-2xl border border-[#CBD5E1] bg-white px-4 py-3 text-[#0F172A] shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
                  NDAs tested
                </p>
                <p className="mt-2 font-['Bodoni_Moda'] text-3xl leading-none">10</p>
                <p className="mt-1 text-[11px] font-['Lora'] text-[#64748B]">
                  Single controlled test set. No conclusions should be generalized beyond this cohort.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="col-span-2 rounded-2xl border border-[#1D4ED8]/30 bg-[#EFF6FF] px-4 py-3 text-[#0F172A] shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1D4ED8]">
                  Gross time difference
                </p>
                <div className="mt-2 flex items-baseline gap-3">
                  <p className="font-['Bodoni_Moda'] text-3xl leading-none">171.4</p>
                  <div className="space-y-1 text-[11px] font-['Lora'] text-[#1E293B]">
                    <p className="leading-snug">minutes (2.86 hours)</p>
                    <p className="leading-snug text-[#64748B]">
                      Not net savings: extra time for escalation, validation, and corrections is not tracked separately.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="rounded-2xl border border-[#CBD5E1] bg-white px-4 py-3 text-[#0F172A] shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
                  Escalated NDAs
                </p>
                <p className="mt-2 font-['Bodoni_Moda'] text-3xl leading-none">5</p>
                <p className="mt-1 text-xs font-['Lora'] text-[#64748B]">
                  These matters likely required additional lawyer review time that is not broken out in this test.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="rounded-2xl border border-[#F97316]/30 bg-[#FFF7ED] px-4 py-3 text-[#7C2D12] shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C05621]">
                  Recorded missed-risk findings
                </p>
                <p className="mt-2 font-['Bodoni_Moda'] text-3xl leading-none">2</p>
                <p className="mt-1 text-xs font-['Lora'] text-[#9A3412]">
                  Legal must validate these and sample further before treating any time differences as safe to bank.
                </p>
              </motion.div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[3fr,2fr]">
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                  Legal validation requirement
                </p>
                <p className="mt-2 font-['Lora'] text-sm leading-relaxed text-[#475569]">
                  Legal must validate the underlying NDAs, escalations, and missed-risk examples in more detail before
                  any claim about net lawyer time savings or safety is made.
                </p>
              </div>
              <div className="rounded-2xl border border-[#1D4ED8]/30 bg-[#E0ECFF] px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
                  Request
                </p>
                <p className="mt-2 font-['Lora'] text-sm leading-relaxed text-[#1E293B]">
                  Please approve <span className="font-semibold">€300</span> and a small amount of
                  Legal and Sales time to run a controlled pilot, validate risks, and return with a short net-savings
                  and risk recommendation.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <NdaDetailDrawer
        open={false}
        onOpenChange={() => undefined}
        record={null}
      />
    </div>
  );
}

export default Home;