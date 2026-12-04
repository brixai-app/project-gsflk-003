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
        'relative h-[32vh] w-full overflow-hidden bg-[#F3F5F9]',
        'border-b border-[#D0D7E2]',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F3C68] via-[#194873] to-[#1E4C86] opacity-90" />
      <div className="absolute inset-4 rounded-[22px] border border-white/16 bg-gradient-to-br from-white/16 via-white/4 to-white/0" />
      <div className="relative mx-auto flex h-full max-w-6xl flex-col px-4 py-4 lg:flex-row lg:py-6">
        <motion.div
          className="flex w-full flex-col justify-between lg:w-[48%]"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#E3EBF7] uppercase">
                Executive NDA pilot dashboard
              </p>
              <h1
                className="font-['Bodoni_Moda'] text-3xl leading-[1.05] text-white sm:text-4xl lg:text-[2.75rem]"
                style={{ fontWeight: 600 }}
              >
                Approve focused NDA pilot
              </h1>
              <p
                className="max-w-xl font-['Lora'] text-[0.85rem] leading-relaxed text-[#DCE6F5]"
                style={{ fontWeight: 400 }}
              >
                Clear view of sample size, key risk signals, and the specific pilot request that requires your approval.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <div className={chipBase + ' border-white/30 bg-white/10 text-[#E3EBF7]'}>
                <FileText className="h-3.5 w-3.5 text-[#E3EBF7]" />
                <span className="text-[11px] font-medium">{sampleSize} NDAs in pilot scope</span>
              </div>
              <div className={chipBase + ' border-white/30 bg-white/10 text-[#E3EBF7]'}>
                <Clock className="h-3.5 w-3.5 text-[#E3EBF7]" />
                <span className="text-[11px] font-medium">Time & risk side‑by‑side</span>
              </div>
              <div className={chipBase + ' border-white/30 bg-white/10 text-[#E3EBF7]'}>
                <Shield className="h-3.5 w-3.5 text-[#E3EBF7]" />
                <span className="text-[11px] font-medium">Legal‑first framing</span>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="mt-4 flex w-full flex-col justify-between lg:mt-0 lg:w-[52%] lg:pl-6"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="grid h-full grid-cols-2 gap-3 lg:grid-cols-3">
            <motion.div
              className="col-span-2 flex flex-col justify-between rounded-[16px] border border-[#D0D7E2] bg-[#F9FBFF]/90 p-4 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4.5 w-4.5 text-[#0B5ED7]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5D7A]">
                    Pilot request
                  </span>
                </div>
                <span className="rounded-full bg-[#0B5ED7]/10 px-2 py-0.5 text-[10px] font-medium text-[#E3ECFF]">
                  Approval needed
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] font-medium text-[#C5D3EA]">Total time saved</div>
                  <div className="mt-1 font-['Bodoni_Moda'] text-2xl text-white">
                    TBD
                  </div>
                  <div className="mt-1 text-[11px] text-[#C5D3EA]">
                    Net of escalated NDAs.
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-[#C5D3EA]">NDAs needing escalation</div>
                  <div className="mt-1 font-['Bodoni_Moda'] text-2xl text-white">
                    TBD
                  </div>
                  <div className="mt-1 text-[11px] text-[#C5D3EA]">
                    Require extra lawyer time.
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="row-span-2 flex flex-col justify-between rounded-[16px] border border-[#D0D7E2] bg-white/95 p-3 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.18 }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5D7A]">
                    Risk check
                  </span>
                  <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
                </div>
                <div className="rounded-[12px] border border-[#E5EDF7] bg-[#F4F7FC] px-3 py-2">
                  <div className="text-[11px] text-[#475569]">
                    Escalated NDAs add lawyer hours. The pilot will track these to calculate
                    <span className="font-semibold"> net time saved</span>, not just raw speed.
                  </div>
                </div>
                <div className="space-y-1.5 text-[11px] text-[#5F6F86]">
                  <div className="flex items-center justify-between">
                    <span>Better risk scoring</span>
                    <span className="font-semibold text-[#0F172A]">Pilot goal</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Escalation rules</span>
                    <span className="font-semibold text-[#0F172A]">Review & refine</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Outcome</span>
                    <span className="italic text-[#0F172A]">Safe automation or stop</span>
                  </div>
                </div>
              </div>
              <div className="mt-2 border-t border-dashed border-[#E0E7F1] pt-2">
                <p className="text-[11px] leading-relaxed text-[#6B7280]">
                  We are asking to run this pilot to measure <span className="font-semibold">net time savings</span>
                  ️ and to assess NDA risk more accurately before any broader rollout.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col justify-between rounded-[16px] border border-[#D0D7E2] bg-white/90 p-3 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.24 }}
            >
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5D7A]">
                  Pilot focus
                </div>
                <ul className="space-y-1.5 text-[11px] text-[#4B5563]">
                  <li>• Total time saved per NDA</li>
                  <li>• Extra lawyer time for escalations</li>
                  <li>• Clearer NDA risk tiers</li>
                </ul>
              </div>
              <div className="mt-3 text-[10px] text-[#6B7280]">
                Simple view, blue and grey palette, grounded in measurable outcomes.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default DashboardHeader;