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
    <div className="min-h-[100dvh] bg-[#F9F7F6] text-[#3E3E3E]">
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 lg:px-8">
        <section className="relative mb-16 grid min-h-[90vh] gap-10 lg:grid-cols-[1.2fr,1fr]">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <DashboardHeader className="h-full" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative flex items-stretch"
          >
            <div className="relative flex w-full flex-col justify-between rounded-2xl border border-[#E6E0DD] bg-[#FFFFFF]/80 p-6 shadow-sm backdrop-blur">
              <SummaryStats metrics={metrics} className="mb-6" />
              <RiskHighlights records={filteredSorted} className="mt-auto" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/60 shadow-[0_18px_45px_rgba(15,23,42,0.18)]" />
            </div>
          </motion.div>
        </section>

        <motion.section
          className="mb-12 rounded-2xl border border-[#E6E0DD] bg-[#FFFFFF] px-4 py-6 sm:px-6"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <NDADataTable records={filteredSorted} className="w-full" />
        </motion.section>

        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <FundingRequestCallout className="w-full" />
        </motion.section>

        <footer className="mt-10 border-t border-[#E6E0DD] pt-6 text-xs text-[#7A7A7A]">
          <p className="mb-1">
            Pilot findings are directional only and contingent on case-by-case Legal validation of underlying NDAs.
          </p>
          <p>
            Do not generalize observed time savings or risk outcomes beyond this 10-NDA cohort without structured expansion and governance.
          </p>
        </footer>
      </main>

      <NdaDetailDrawer
        open={drawerOpen}
        onOpenChange={(open) => {
          setDrawerOpen(open);
          if (!open) setSelected(null);
        }}
        record={selected}
      />
    </div>
  );
}

export default Home;