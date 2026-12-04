import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ArrowUpRight, ArrowDownRight, Filter, ChevronDown, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { NDARecord, SortState, SortKey, SortDir, formatNullableDate, formatNullableNumber, formatNullablePercent, formatNullableString, formatNullableBoolean } from '@/types';
import { mockData } from '@/data/mockData';
import NdaDetailDrawer from './NdaDetailDrawer';

export interface NDADataTableProps {
  records?: NDARecord[];
  className?: string;
}

const sortIcon: Record<SortDir, React.ReactNode> = {
  asc: <ArrowUpRight className="h-3 w-3" />,
  desc: <ArrowDownRight className="h-3 w-3" />,
};

type FilterFlags = {
  escalatedOnly: boolean;
  missedRisksOnly: boolean;
  aiTouchedOnly: boolean;
};

function sortRecords(items: NDARecord[], sort: SortState | null): NDARecord[] {
  if (!sort) return items;
  const { key, dir } = sort;
  return [...items].sort((a, b) => {
    const va = (a as any)?.[key];
    const vb = (b as any)?.[key];
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    if (va < vb) return dir === 'asc' ? -1 : 1;
    if (va > vb) return dir === 'asc' ? 1 : -1;
    return 0;
  });
}

export function NDADataTable({ records = mockData ?? [], className = '' }: NDADataTableProps) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [flags, setFlags] = useState<FilterFlags>({
    escalatedOnly: false,
    missedRisksOnly: false,
    aiTouchedOnly: false,
  });
  const [selected, setSelected] = useState<NDARecord | null>(null);

  const filtered = useMemo(() => {
    let items = records ?? [];
    if (flags.escalatedOnly) items = items.filter(r => r?.escalatedToCounsel ?? false);
    if (flags.missedRisksOnly) items = items.filter(r => r?.missedRiskFlag ?? false);
    if (flags.aiTouchedOnly) {
      items = items.filter(
        r =>
          (r?.aiDraftSharePercent ?? 0) > 0 ||
          (r?.aiRedlineSharePercent ?? 0) > 0
      );
    }
    return sortRecords(items, sort);
  }, [records, flags, sort]);

  const handleSort = (key: SortKey) => {
    setSort(prev => {
      let next: SortState;
      if (!prev || prev.key !== key) next = { key, dir: 'asc' };
      else next = { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      toast.info(`Sorted by ${key}`, { description: next.dir === 'asc' ? 'Ascending order' : 'Descending order' });
      return next;
    });
  };

  const toggleFlag = (flag: keyof FilterFlags) => {
    setFlags(prev => {
      const next = { ...prev, [flag]: !prev[flag] };
      const label =
        flag === 'escalatedOnly'
          ? 'Escalated only'
          : flag === 'missedRisksOnly'
          ? 'Missed risks only'
          : 'AI-touched only';
      toast.message(next[flag] ? `Filter on: ${label}` : `Filter off: ${label}`);
      if (flag === 'missedRisksOnly' && next[flag]) {
        toast.warning('Missed risk review', {
          description: 'Critical: validate missed risk flags with counsel before scaling.',
          icon: <AlertTriangle className="h-4 w-4 text-red-700" />,
        });
      }
      return next;
    });
  };

  const badgeForRisk = (level: NDARecord['riskLevel']) => {
    const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium';
    if (level === 'critical')
      return `${base} bg-red-50 text-red-800 border border-red-200`;
    if (level === 'high')
      return `${base} bg-amber-50 text-amber-800 border border-amber-200`;
    if (level === 'medium')
      return `${base} bg-emerald-50 text-emerald-800 border border-emerald-200`;
    if (level === 'low')
      return `${base} bg-slate-50 text-slate-700 border border-slate-200`;
    return `${base} bg-slate-50 text-slate-500 border border-slate-200`;
  };

  const flagLabel = (f: FilterFlags) => {
    const parts: string[] = [];
    if (f.escalatedOnly) parts.push('Escalated');
    if (f.missedRisksOnly) parts.push('Missed risks');
    if (f.aiTouchedOnly) parts.push('AI-touched');
    return parts.length ? parts.join(' · ') : 'All records';
  };

  return (
    <>
      <section className={cn('mt-2 flex-1 rounded-2xl border border-[#E6E0DD] bg-[#FFFFFF]/80 backdrop-blur-sm shadow-sm', className ?? '')}>
        <div className="flex items-center justify-between border-b border-[#E6E0DD] px-3 py-2.5">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-[\'Bodoni Moda\',serif] text-lg font-semibold tracking-tight text-[#3E3E3E]">
              Pilot NDA review ledger
            </h2>
            <p className="text-xs text-[#7A7A7A]">
              Click any row for a right-rail dossier. Filters bias toward risk learning, not throughput vanity.
            </p>
          </div>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E0DD] bg-[#F9F7F6] px-3 py-1.5 text-xs font-medium text-[#3E3E3E] shadow-sm hover:bg-white"
              >
                <Filter className="h-3 w-3" />
                <span>{flagLabel(flags)}</span>
                <ChevronDown className="h-3 w-3 text-[#7A7A7A]" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content
              align="end"
              sideOffset={8}
              className="z-20 min-w-[220px] rounded-xl border border-[#E6E0DD] bg-white p-1.5 text-xs shadow-lg"
            >
              <DropdownMenu.CheckboxItem
                checked={flags.escalatedOnly}
                onCheckedChange={() => toggleFlag('escalatedOnly')}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 outline-none data-[highlighted]:bg-[#F9F7F6]"
              >
                <span className="h-2 w-2 rounded-full bg-amber-600" />
                Escalated to counsel
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem
                checked={flags.missedRisksOnly}
                onCheckedChange={() => toggleFlag('missedRisksOnly')}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 outline-none data-[highlighted]:bg-[#F9F7F6]"
              >
                <span className="h-2 w-2 rounded-full bg-red-700 animate-pulse" />
                Missed risk flags
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem
                checked={flags.aiTouchedOnly}
                onCheckedChange={() => toggleFlag('aiTouchedOnly')}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 outline-none data-[highlighted]:bg-[#F9F7F6]"
              >
                <span className="h-2 w-2 rounded-full bg-teal-700" />
                AI-touched drafting/redlines
              </DropdownMenu.CheckboxItem>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </div>
        <div className="h-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
          >
            <div className="max-h-[420px] overflow-y-auto">
              <table className="min-w-full border-t border-[#E6E0DD] text-xs">
                <thead className="bg-[#F9F7F6] text-[11px] uppercase tracking-wide text-[#7A7A7A]">
                  <tr>
                    {[
                      { key: 'ndaId', label: 'NDA' },
                      { key: 'counterpartyName', label: 'Counterparty' },
                      { key: 'cycleTimeHours', label: 'Cycle (h)' },
                      { key: 'legalReviewHours', label: 'Legal (h)' },
                      { key: 'aiDraftSharePercent', label: 'AI Draft' },
                      { key: 'aiRedlineSharePercent', label: 'AI Redline' },
                      { key: 'riskLevel', label: 'Risk' },
                      { key: 'missedRiskFlag', label: 'Missed' },
                      { key: 'escalatedToCounsel', label: 'Esc.' },
                    ].map(col => (
                      <th
                        key={col.key}
                        className="sticky top-0 z-10 select-none border-b border-[#E6E0DD] bg-[#F9F7F6]/95 px-3 py-2 text-left backdrop-blur"
                      >
                        <button
                          type="button"
                          onClick={() => handleSort(col.key as SortKey)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A7A7A] hover:text-[#3E3E3E]"
                        >
                          <span>{col.label}</span>
                          {sort?.key === col.key && sortIcon[sort?.dir]}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E0DD]/70 bg-white">
                  {filtered?.map(row => {
                    const missed = row?.missedRiskFlag ?? false;
                    return (
                      <tr
                        key={row?.id ?? row?.ndaId}
                        onClick={() => setSelected(row ?? null)}
                        className={cn(
                          'cursor-pointer transition-colors hover:bg-[#F9F7F6]',
                          missed ? 'relative before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:bg-red-700 before:animate-pulse' : ''
                        )}
                      >
                        <td className="whitespace-nowrap px-3 py-2 font-medium text-[#3E3E3E]">
                          {formatNullableString(row?.ndaId)}
                        </td>
                        <td className="max-w-[180px] truncate px-3 py-2 text-[#3E3E3E]">
                          {formatNullableString(row?.counterpartyName)}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-[#3E3E3E]">
                          {formatNullableNumber(row?.cycleTimeHours, 1)}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-[#3E3E3E]">
                          {formatNullableNumber(row?.legalReviewHours, 1)}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-[#3E3E3E]">
                          {formatNullablePercent(row?.aiDraftSharePercent, 0)}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-[#3E3E3E]">
                          {formatNullablePercent(row?.aiRedlineSharePercent, 0)}
                        </td>
                        <td className="px-3 py-2">
                          <span className={badgeForRisk(row?.riskLevel ?? null)}>
                            {formatNullableString(row?.riskLevel)}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-center">
                          <span
                            className={cn(
                              'inline-flex h-4 w-4 items-center justify-center rounded-full border text-[10px]',
                              missed
                                ? 'border-red-700 bg-red-50 text-red-700'
                                : 'border-[#E6E0DD] text-[#7A7A7A]'
                            )}
                          >
                            {missed ? '!' : '–'}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-center text-[#3E3E3E]">
                          {formatNullableBoolean(row?.escalatedToCounsel)}
                        </td>
                      </tr>
                    );
                  })}
                  {filtered?.length === 0 && (
                    <tr>
                      <td
                        colSpan={9}
                        className="px-3 py-8 text-center text-xs text-[#7A7A7A] italic"
                      >
                        No NDAs match this lens. Loosen filters to see where the pilot is actually fragile.
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot className="bg-[#F9F7F6]/80 text-[11px] text-[#7A7A7A]">
                  <tr>
                    <td colSpan={9} className="px-3 py-2 text-right">
                      {filtered?.length ?? 0} of {records?.length ?? 0} NDAs in view ·
                      Latest signed:{' '}
                      {formatNullableDate(
                        filtered
                          ?.map(r => r?.signedDate ?? null)
                          .filter(Boolean)
                          .sort((a, b) => (b?.getTime?.() ?? 0) - (a?.getTime?.() ?? 0))[0] ?? null
                      )}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
      <NdaDetailDrawer
        record={selected ?? null}
        open={Boolean(selected)}
        onOpenChange={open => {
          if (!open) setSelected(null);
        }}
      />
    </>
  );
}

export default NDADataTable;