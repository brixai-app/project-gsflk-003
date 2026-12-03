import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, FileText, Clock, Shield, AlertTriangle, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import mockData from '@/data/mockData';

export interface DashboardHeaderProps {
  className?: string;
}

const chipBase =
  'inline-flex items-center gap-2 rounded-full border border-[#E6E0DD] bg-white/70 px-4 py-1.5 text-xs font-medium tracking-tight text-[#3E3E3E] shadow-sm backdrop-blur-sm';

export function DashboardHeader({ className = '' }: DashboardHeaderProps) {
  const sampleSize = (mockData as any)?.length ?? 10;
  return (
    <section
      className={cn(
        'relative min-h-[90vh] w-full overflow-hidden bg-[#F9F7F6]',
        'border-b border-[#E6E0DD]',
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-multiply">
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=85"
          alt="Architectural lines evoking legal precision"
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#F9F7F6]/98 via-[#F9F7F6]/96 to-[#F9F7F6]/92" />
      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col px-6 py-16 lg:flex-row lg:py-24">
        <motion.div
          className="flex w-full flex-col justify-between lg:w-[48%]"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#E6E0DD] bg-white/70 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#7A7A7A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B71C1C]" />
              <span>Pilot validation draft — not for external distribution</span>
            </div>
            <div className="space-y-5">
              <h1
                className="font-['Bodoni_Moda'] text-4xl leading-[1.05] text-[#3E3E3E] sm:text-5xl lg:text-[3.25rem]"
                style={{ fontWeight: 600 }}
              >
                NDA Review Efficiency Insight
              </h1>
              <p
                className="max-w-xl font-['Playfair_Display'] text-[0.98rem] leading-relaxed text-[#55514F]"
                style={{ fontWeight: 400 }}
              >
                A close read of ten NDAs: time saved, risk surfaced, and where this
                pilot still needs human validation before anyone scales it.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <div className={chipBase}>
                <FileText className="h-3.5 w-3.5 text-[#00796B]" />
                <span className="uppercase tracking-[0.18em] text-[10px] text-[#7A7A7A]">
                  Cohort
                </span>
                <span className="text-xs font-semibold text-[#3E3E3E]">{sampleSize} NDAs</span>
              </div>
              <div className={chipBase}>
                <Clock className="h-3.5 w-3.5 text-[#00796B]" />
                <span className="uppercase tracking-[0.18em] text-[10px] text-[#7A7A7A]">
                  Signal
                </span>
                <span className="text-xs font-semibold text-[#3E3E3E]">Time saved, uneven</span>
              </div>
              <div className={chipBase}>
                <Shield className="h-3.5 w-3.5 text-[#B71C1C]" />
                <span className="uppercase tracking-[0.18em] text-[10px] text-[#7A7A7A]">
                  Caution
                </span>
                <span className="text-xs font-semibold text-[#3E3E3E]">Missed risks present</span>
              </div>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-6">
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#00796B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00695C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00796B]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F6]"
            >
              Explore pilot table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              className="text-xs font-medium text-[#7A7A7A] underline-offset-4 hover:text-[#3E3E3E] hover:underline"
            >
              Read validation notes
            </button>
          </div>
        </motion.div>
        <motion.div
          className="mt-12 flex w-full flex-col justify-between lg:mt-0 lg:w-[52%] lg:pl-12"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="grid h-full grid-cols-2 gap-4 lg:grid-cols-3">
            <motion.div
              className="col-span-2 flex flex-col justify-between rounded-[16px] border border-[#E6E0DD] bg-white/80 p-5 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4.5 w-4.5 text-[#00796B]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A7A7A]">
                    Pilot snapshot
                  </span>
                </div>
                <span className="rounded-full bg-[#F9F7F6] px-2 py-0.5 text-[10px] font-medium text-[#7A7A7A]">
                  Local-only data
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-6">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                    Median cycle
                  </div>
                  <div className="mt-1 font-['Bodoni_Moda'] text-3xl text-[#3E3E3E]">
                    42.3<span className="ml-1 text-base align-middle">hrs</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#7A7A7A]">
                    ~18% faster vs. control, with wide variance.
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="rounded-full border border-[#F0D7C3] bg-[#FFF9F3] px-2.5 py-1 text-[10px] font-medium text-[#8D5E2A]">
                    Early efficiency signal
                  </span>
                  <span className="rounded-full border border-[#F3C7C7] bg-[#FFF5F5] px-2.5 py-1 text-[10px] font-medium text-[#8C1D18]">
                    Validation not yet confirmed
                  </span>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="row-span-2 flex flex-col justify-between rounded-[16px] border border-[#E6E0DD] bg-white/80 p-4 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.18 }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A7A7A]">
                    Risk posture
                  </span>
                  <AlertTriangle className="h-4 w-4 text-[#B71C1C]" />
                </div>
                <div className="relative overflow-hidden rounded-[12px] border border-[#F3C7C7] bg-[#FFF5F5] px-3 py-2">
                  <div className="absolute inset-y-0 left-0 w-[3px] animate-pulse rounded-full bg-[#B71C1C]" />
                  <div className="pl-3 text-[11px] text-[#7A4B4B]">
                    Missed risk surfaced in{' '}
                    <span className="font-semibold text-[#8C1D18]">3 of 10</span> NDAs — escalation
                    rules need tightening before expansion.
                  </div>
                </div>
                <div className="space-y-1.5 text-[11px] text-[#7A7A7A]">
                  <div className="flex items-center justify-between">
                    <span>Escalated to counsel</span>
                    <span className="font-semibold text-[#3E3E3E]">40%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>AI-led drafting share</span>
                    <span className="font-semibold text-[#3E3E3E]">62%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Validation status</span>
                    <span className="italic text-[#9A9A9A]">Not confirmed</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 border-t border-dashed border-[#E6E0DD] pt-3">
                <p className="text-[11px] leading-relaxed text-[#7A7A7A]">
                  Treat this as a conversation starter for Legal and Sales — not a green light for
                  auto-approval workflows.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col justify-between rounded-[16px] border border-[#E6E0DD] bg-white/80 p-4 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.24 }}
            >
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A7A7A]">
                  Where to look first
                </div>
                <ul className="space-y-1.5 text-[11px] text-[#55514F]">
                  <li>• NDAs with business review &gt; 6 hours</li>
                  <li>• Any non-standard indemnity changes</li>
                  <li>• APAC / LATAM cohorts with missed risks</li>
                </ul>
              </div>
              <div className="mt-3 text-[10px] text-[#9A9A9A]">
                Filters and flags in the table below trace each of these threads.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default DashboardHeader;