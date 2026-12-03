import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { NDARecord, NullableNumber } from '@/types';
import { cn } from '@/lib/utils';

export interface RiskHighlightsProps {
  records?: NDARecord[];
  className?: string;
}

type HighlightMetric = {
  label: string;
  value: string;
  helper: string;
};

function toPercent(value: NullableNumber, total: number): string {
  if (value == null || !Number.isFinite(value) || total <= 0) {
    return 'Not confirmed';
  }
  const pct = (Number(value) / total) * 100;
  if (!Number.isFinite(pct)) {
    return 'Not confirmed';
  }
  return `${pct.toFixed(1)}%`;
}

function buildMetrics(records: NDARecord[] = []): {
  escalated: HighlightMetric;
  aiFlagged: HighlightMetric;
  legalFindings: HighlightMetric;
  missedRisks: HighlightMetric;
} {
  const sampleSize = records?.length ?? 0;
  const escalatedCount =
    records?.filter((r) => r?.escalatedToCounsel === true)?.length ?? 0;
  const missedRiskCount =
    records?.filter((r) => r?.missedRiskFlag === true)?.length ?? 0;
  const aiHeavyCount =
    records?.filter(
      (r) =>
        (r?.aiDraftSharePercent ?? 0) >= 60 ||
        (r?.aiRedlineSharePercent ?? 0) >= 60,
    )?.length ?? 0;
  const legalFindingsCount =
    records?.filter(
      (r) =>
        (r?.indemnityModified === true ||
          r?.limitationOfLiabilityModified === true) &&
        r?.validationStatus !== 'confirmed',
    )?.length ?? 0;

  return {
    escalated: {
      label: 'Escalated NDAs',
      value:
        sampleSize > 0
          ? `${escalatedCount}/${sampleSize} • ${toPercent(
              escalatedCount,
              sampleSize,
            )}`
          : 'Not confirmed',
      helper: 'Signals where frontline playbooks broke and counsel stepped in.',
    },
    aiFlagged: {
      label: 'AI-heavy drafting',
      value:
        sampleSize > 0
          ? `${aiHeavyCount}/${sampleSize} • ${toPercent(
              aiHeavyCount,
              sampleSize,
            )}`
          : 'Not confirmed',
      helper: 'Contracts where AI touched most of the redlines or drafting.',
    },
    legalFindings: {
      label: 'Unvalidated legal changes',
      value:
        sampleSize > 0
          ? `${legalFindingsCount}/${sampleSize} • ${toPercent(
              legalFindingsCount,
              sampleSize,
            )}`
          : 'Not confirmed',
      helper: 'Material clauses shifted without a fully confirmed validation loop.',
    },
    missedRisks: {
      label: 'Missed high-risk issues',
      value:
        sampleSize > 0
          ? `${missedRiskCount}/${sampleSize} • ${toPercent(
              missedRiskCount,
              sampleSize,
            )}`
          : 'Not confirmed',
      helper:
        'Crimson signals where AI + frontline review quietly accepted legal exposure.',
    },
  };
}

const cardBase =
  'relative flex flex-col justify-between rounded-2xl border border-[#E6E0DD] bg-[#FFFFFF] px-5 py-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg';

const pulseVariants = {
  idle: { boxShadow: '0 0 0 0 rgba(153,27,27,0.35)' },
  pulse: {
    boxShadow: [
      '0 0 0 0 rgba(153,27,27,0.45)',
      '0 0 0 8px rgba(153,27,27,0)',
    ],
    transition: {
      duration: 1.6,
      repeat: Infinity,
      repeatType: 'loop',
      ease: 'easeOut',
    },
  },
};

export function RiskHighlights({
  records = [],
  className = '',
}: RiskHighlightsProps) {
  const { escalated, aiFlagged, legalFindings, missedRisks } =
    buildMetrics(records ?? []);

  const cards = [
    {
      id: 'escalated',
      tone: 'border-teal-700/40 bg-teal-50/40',
      label: escalated.label,
      value: escalated.value,
      helper: escalated.helper,
      icon: (
        <Activity className="h-4 w-4 text-teal-800" aria-hidden="true" />
      ),
    },
    {
      id: 'ai-flagged',
      tone: 'border-[#00796B]/40 bg-emerald-50/40',
      label: aiFlagged.label,
      value: aiFlagged.value,
      helper: aiFlagged.helper,
      icon: (
        <Info className="h-4 w-4 text-[#00796B]" aria-hidden="true" />
      ),
    },
    {
      id: 'legal-findings',
      tone: 'border-amber-700/40 bg-amber-50/50',
      label: legalFindings.label,
      value: legalFindings.value,
      helper: legalFindings.helper,
      icon: (
        <CheckCircle2
          className="h-4 w-4 text-amber-800"
          aria-hidden="true"
        />
      ),
    },
  ];

  return (
    <section
      className={cn(
        'mx-auto flex w-full max-w-6xl flex-col gap-5',
        className,
      )}
      aria-labelledby="risk-highlights-heading"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <motion.article
            key={card.id}
            className={cn(
              cardBase,
              'overflow-hidden border-l-4',
              card.tone,
            )}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  {card.icon}
                  <h3
                    id={`risk-card-${card.id}`}
                    className="font-['Bodoni_Moda'] text-sm font-semibold tracking-tight text-[#3E3E3E]"
                  >
                    {card.label}
                  </h3>
                </div>
                <p className="font-['Playfair_Display'] text-xs text-[#7A7A7A]">
                  {card.helper}
                </p>
              </div>
              <span className="ml-2 rounded-full bg-[#F9F7F6] px-3 py-1 text-xs font-medium text-[#3E3E3E]">
                {card.value ?? 'Not confirmed'}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
      <motion.article
        className={cn(
          cardBase,
          'border-l-4 border-[#7F1D1D] bg-[#FFF7F7]',
        )}
        aria-labelledby="risk-card-missed"
        variants={pulseVariants}
        initial="idle"
        animate="pulse"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className="h-4 w-4 text-[#B91C1C]"
                aria-hidden="true"
              />
              <h3 className="font-['Bodoni_Moda'] text-sm font-semibold tracking-tight text-[#3E3E3E]">
                {missedRisks.label}
              </h3>
            </div>
            <p className="font-['Playfair_Display'] text-xs text-[#7A7A7A]">
              {missedRisks.helper}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="rounded-full bg-[#FEE2E2] px-3 py-1 text-xs font-semibold text-[#7F1D1D]">
              {missedRisks.value ?? 'Not confirmed'}
            </span>
            <span className="text-[11px] italic text-[#9CA3AF]">
              {!records?.length
                ? 'Not confirmed'
                : 'Treat as caution tape, not a scaling mandate.'}
            </span>
          </div>
        </div>
      </motion.article>
    </section>
  );
}

export default RiskHighlights;