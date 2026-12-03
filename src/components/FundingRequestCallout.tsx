import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CreditCard, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FundingRequestCalloutProps {
  className?: string;
}

export function FundingRequestCallout({ className }: FundingRequestCalloutProps) {
  return (
    <section
      className={cn(
        'relative mt-16 rounded-2xl border border-[#D4AF37]/70 bg-[#FDFBF7] px-6 py-8 sm:px-10 sm:py-10',
        'shadow-[0_18px_60px_rgba(0,0,0,0.08)]',
        className ?? ''
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-[#F3E4B0]/80" />
      <div className="pointer-events-none absolute inset-x-6 top-4 h-px bg-gradient-to-r from-[#D4AF37]/70 via-transparent to-[#D4AF37]/70 sm:inset-x-10" />
      <motion.div
        className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-[#7A7A7A]">
            <CreditCard className="h-3.5 w-3.5 text-[#D4AF37]" />
            Focused validation envelope
          </div>
          <h2 className="font-['Bodoni_Moda',serif] text-2xl sm:text-3xl text-[#3E3E3E]">
            €300 and dedicated validation hours, not “free” legal time.
          </h2>
          <p className="font-['Lora',serif] text-sm leading-relaxed text-[#7A7A7A]">
            The €300 request funds structured Legal and Sales validation time over this ten‑NDA pilot. The
            apparent cycle‑time differences are directional only—they do not yet translate into net legal
            time saved, and should not be booked as efficiency gains.
          </p>
          <div className="grid gap-4 text-sm text-[#3E3E3E] sm:grid-cols-3">
            <div className="rounded-xl border border-[#E6E0DD] bg-white/70 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A7A7A]">Funding ask</p>
              <p className="mt-1 font-['Bodoni_Moda',serif] text-xl">€300</p>
              <p className="mt-0.5 text-xs text-[#7A7A7A]">Ring‑fenced review block</p>
            </div>
            <div className="rounded-xl border border-[#E6E0DD] bg-white/70 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A7A7A]">Who participates</p>
              <p className="mt-1 font-['Lora',serif] text-sm">1–2 Legal, 1 Sales lead</p>
              <p className="mt-0.5 text-xs text-[#7A7A7A]">Joint pattern‑reading</p>
            </div>
            <div className="rounded-xl border border-[#E6E0DD] bg-white/70 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-[#00796B]" />
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A7A7A]">Outcome</p>
              </div>
              <p className="mt-1 font-['Lora',serif] text-sm">Validation before scaling</p>
              <p className="mt-0.5 text-xs text-[#7A7A7A]">Guardrails, not hype</p>
            </div>
          </div>
        </div>
        <div className="relative w-full max-w-sm self-stretch rounded-2xl border border-[#F3D6C8]/90 bg-gradient-to-b from-white/90 to-[#FFF7F5] px-5 py-5 text-sm text-[#3E3E3E] lg:max-w-xs">
          <div className="absolute inset-y-4 right-4 w-px bg-gradient-to-b from-[#F3D6C8]/0 via-[#F3D6C8] to-[#F3D6C8]/0" />
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 text-[#B3261E] animate-pulse" />
            <div className="space-y-1.5">
              <p className="font-['Bodoni_Moda',serif] text-sm">
                Time deltas ≠ bankable savings.
              </p>
              <p className="font-['Lora',serif] text-xs leading-relaxed text-[#7A7A7A]">
                Recorded cycle‑time shifts and AI drafting shares are early signals only. Until Legal confirms
                quality, missed‑risk rates, and escalation patterns, this data should be treated as{' '}
                <span className="italic text-[#9A2F26]">“Not confirmed”</span> efficiency, not a budget line.
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-dashed border-[#E6BAB0] bg-white/70 px-3 py-2.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A2F26]">
              Governance guardrail
            </p>
            <p className="mt-1 font-['Lora',serif] text-xs leading-relaxed text-[#7A7A7A]">
              Any scaling decision should follow a short read‑out where Legal explicitly classifies time
              deltas as{' '}
              <span className="italic text-[#3E3E3E]">
                validated, partially validated, or not validated
              </span>
              .
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default FundingRequestCallout;