import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, Gauge, Clock, Percent } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { MetricSummary } from '@/types';

export interface SummaryStatsProps {
  metrics?: MetricSummary;
  className?: string;
}

interface StatCardProps {
  label: string;
  value: string;
  suffix?: string;
  tone?: 'primary' | 'support' | 'risk' | 'validation';
  caption?: string;
}

const cardToneClasses: Record<
  NonNullable<StatCardProps['tone']>,
  string
> = {
  primary:
    'border-[#E6E0DD] bg-white/90 shadow-sm shadow-[#E6E0DD]/50',
  support:
    'border-[#E6E0DD] bg-[#F9F7F6]/80',
  risk:
    'border-[#F4C7C3] bg-[#FFF7F6]',
  validation:
    'border-[#E5D9B6] bg-[#FFFDF5]',
};

function formatValue(value: number | null | undefined, decimals = 2): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not confirmed';
  }
  return value.toFixed(decimals);
}

function formatPercent(value: number | null | undefined, decimals = 1): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not confirmed';
  }
  return `${value.toFixed(decimals)}%`;
}

function StatCard({
  label,
  value,
  suffix = '',
  tone = 'support',
  caption = '',
}: StatCardProps) {
  const isUnconfirmed = value === 'Not confirmed';
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className={cn(
        'relative flex flex-col justify-between rounded-[16px] border px-4 py-4 sm:px-5 sm:py-5',
        'text-[#3E3E3E] overflow-hidden',
        cardToneClasses[tone]
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs sm:text-[13px] font-medium tracking-tight text-[#7A7A7A]">
          {label}
        </p>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <p
          className={cn(
            'font-[\'Bodoni Moda\',sans-serif] text-2xl sm:text-3xl leading-none',
            isUnconfirmed ? 'italic text-[#7A7A7A]' : 'text-[#3E3E3E]'
          )}
        >
          {value}
        </p>
        {!isUnconfirmed && suffix && (
          <span className="text-xs sm:text-sm text-[#7A7A7A]">{suffix}</span>
        )}
      </div>
      {caption && (
        <p className="mt-2 text-[11px] sm:text-xs leading-snug text-[#7A7A7A]">
          {caption}
        </p>
      )}
    </motion.div>
  );
}

export function SummaryStats({
  metrics,
  className = '',
}: SummaryStatsProps) {
  const m = metrics ?? {
    avgCycleTimeHours: null,
    avgLegalReviewHours: null,
    avgBusinessReviewHours: null,
    avgAiDraftSharePercent: null,
    avgAiRedlineSharePercent: null,
    escalationRatePercent: null,
    missedRiskRatePercent: null,
    sampleSize: 0,
  };

  useEffect(() => {
    toast.success('Metrics updated for pilot cohort', {
      position: 'top-right',
      duration: 2600,
    });
  }, []);

  const hasValidationGaps =
    m.missedRiskRatePercent === null ||
    m.escalationRatePercent === null ||
    m.sampleSize < 10;

  return (
    <section
      className={cn(
        'w-full rounded-[16px] border border-[#E6E0DD] bg-[#F9F7F6]/70 px-2.5 py-3 sm:px-3 sm:py-3.5',
        'backdrop-blur-sm',
        className
      )}
    >
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-[\'Bodoni Moda\',sans-serif] text-xl sm:text-2xl text-[#3E3E3E] tracking-tight">
            Pilot efficiency signals
          </h2>
          <p className="mt-0.5 text-[11px] sm:text-xs text-[#7A7A7A]">
            Ten NDAs, single sales motion. All metrics are directional only — not yet scale-safe.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#7A7A7A]">
          <Gauge className="h-3.5 w-3.5 text-[#00796B]" />
          <span className="italic">
            Projections tagged “pilot-only” until Legal validation is complete.
          </span>
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.08, duration: 0.45 },
          },
        }}
        className="grid gap-4 sm:grid-cols-6"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="Cycle time (draft to signature)"
            value={formatValue(m?.avgCycleTimeHours ?? null, 1)}
            suffix="hrs"
            tone="primary"
            caption="Blended across pilot and control. Early signals only; not yet seasonally adjusted."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="Hands-on Legal review"
            value={formatValue(m?.avgLegalReviewHours ?? null, 1)}
            suffix="hrs"
            caption="Target is to compress low-risk NDAs while keeping counsel time intact where risk is ambiguous."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="Business-side review"
            value={formatValue(m?.avgBusinessReviewHours ?? null, 1)}
            suffix="hrs"
            caption="Sales and RevOps touch time. Higher than expected here often masks unclear escalation playbooks."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="AI in first draft"
            value={formatPercent(m?.avgAiDraftSharePercent ?? null, 1)}
            tone="support"
            caption="Share of initial text authored by the assistant. Speed without Legal-led guardrails is not a win."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="AI in redlines"
            value={formatPercent(m?.avgAiRedlineSharePercent ?? null, 1)}
            tone="support"
            caption="Higher redline automation increases variance in risk posture unless templates are fully validated."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-3 lg:col-span-2"
        >
          <StatCard
            label="Escalations to counsel"
            value={formatPercent(m?.escalationRatePercent ?? null, 1)}
            tone="validation"
            caption="Healthy pilots keep this high for ambiguous risk, then bring it down only after pattern validation."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-4"
        >
          <StatCard
            label="Missed material risk in pilot"
            value={formatPercent(m?.missedRiskRatePercent ?? null, 1)}
            tone="risk"
            caption="Any non-zero rate here is a stop signal for scale. Crimson indicators in the table trace specific misses."
          />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="sm:col-span-2 flex flex-col justify-between rounded-[16px] border border-dashed border-[#E6E0DD] bg-white/60 px-4 py-3 sm:px-4 sm:py-4"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 text-[#B3261E]" />
            <div>
              <p className="text-xs font-medium text-[#3E3E3E]">
                Validation before velocity
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#7A7A7A]">
                These KPIs are pilot-only. Scaling automation before Legal signs off on risk templates introduces
                asymmetric downside.
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#7A7A7A]">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>
                Sample: <span className="font-medium text-[#3E3E3E]">{m?.sampleSize ?? 0}</span> NDAs
              </span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <Percent className="h-3 w-3" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {hasValidationGaps && (
        <div className="mt-4 flex items-start gap-2 border-t border-dashed border-[#E6E0DD] pt-3">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 text-[#B3261E]" />
          <p className="text-[11px] leading-snug text-[#7A7A7A] italic">
            One or more metrics are marked as “Not confirmed”. Treat them as prompts for further Legal sampling,
            not as inputs to board-level scaling decisions.
          </p>
        </div>
      )}
    </section>
  );
}

export default SummaryStats;