import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Shield, FileText, Clock, TrendingUp, Info } from 'lucide-react';
import { NDARecord, formatNullableBoolean, formatNullableDate, formatNullableNumber, formatNullableString } from '@/types';
import { cn } from '@/lib/utils';

export interface NdaDetailDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  record?: NDARecord | null;
}

const riskColorMap: Record<string, string> = {
  low: 'text-emerald-700 bg-emerald-50 border-emerald-100',
  medium: 'text-amber-700 bg-amber-50 border-amber-100',
  high: 'text-red-700 bg-red-50 border-red-100',
  critical: 'text-red-900 bg-red-100 border-red-200 animate-pulse',
};

const labelClass =
  'text-xs font-medium tracking-wide text-[rgba(122,122,122,0.9)] uppercase';
const valueClass = 'text-sm text-[#3E3E3E] font-[400]';
const mutedValueClass = 'text-sm italic text-[#9B9B9B]';

function renderNullable(value: string): JSX.Element {
  if (!value || value.trim().length === 0) {
    return <span className={mutedValueClass}>Not confirmed</span>;
  }
  return <span className={valueClass}>{value}</span>;
}

export function NdaDetailDrawer({
  open = false,
  onOpenChange = () => undefined,
  record = null,
}: NdaDetailDrawerProps) {
  const riskLevel = record?.riskLevel ?? null;
  const riskKey = riskLevel ?? 'medium';
  const riskBadgeClass = riskColorMap?.[riskKey] ?? riskColorMap.medium;
  const hasMissedRisk = record?.missedRiskFlag ?? false;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <AnimatePresence>
          {open ? (
            <>
              <Dialog.Overlay asChild>
                <motion.div
                  className="fixed inset-0 bg-black/20 backdrop-blur-[1px] z-40"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.aside
                  className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-xl bg-[#F9F7F6] shadow-2xl border-l border-[#E6E0DD] flex flex-col"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                >
                  <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#E6E0DD]/70 bg-white/80 backdrop-blur-sm">
                    <div className="space-y-1">
                      <Dialog.Title className="font-['Bodoni_Moda'] text-xl tracking-tight text-[#3E3E3E]">
                        {record?.ndaId ?? 'NDA detail'}
                      </Dialog.Title>
                      <Dialog.Description className="text-xs text-[#7A7A7A] font-['Lora']">
                        Full context for this NDA across time, risk, and validation.
                      </Dialog.Description>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E0DD] bg-white text-[#3E3E3E] hover:bg-[#F3EEEB] focus:outline-none focus:ring-2 focus:ring-[#00796B] focus:ring-offset-2 focus:ring-offset-[#F9F7F6] transition"
                        aria-label="Close details"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <div className="flex-1 overflow-y-auto px-6 pb-8 pt-4 space-y-6">
                    <section className="grid grid-cols-1 gap-4">
                      <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 flex items-start justify-between">
                        <div>
                          <p className={labelClass}>Counterparty</p>
                          <p className="mt-0.5 text-sm font-semibold text-[#3E3E3E]">
                            {record?.counterpartyName ?? 'Not provided'}
                          </p>
                          <p className="mt-0.5 text-xs text-[#7A7A7A]">
                            {formatNullableString(record?.counterpartyIndustry)}
                            {record?.counterpartyRegion
                              ? ` • ${record?.counterpartyRegion}`
                              : ''}
                          </p>
                        </div>
                        <div
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium',
                            riskBadgeClass
                          )}
                        >
                          <Shield className="h-3 w-3" />
                          <span>{riskLevel ? riskLevel.toUpperCase() : 'RISK N/A'}</span>
                        </div>
                      </div>

                      {hasMissedRisk ? (
                        <div className="rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 flex items-start gap-3">
                          <div className="mt-0.5 text-red-700">
                            <AlertTriangle className="h-4 w-4 animate-pulse" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-red-800 tracking-wide uppercase">
                              Missed risk signal
                            </p>
                            <p className="mt-1 text-xs text-red-900/90 font-['Lora'] leading-snug">
                              {formatNullableString(
                                record?.missedRiskDescription ?? 'Risk description not captured.'
                              )}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 flex items-center gap-3">
                          <Info className="h-4 w-4 text-[#7A7A7A]" />
                          <p className="text-xs text-[#7A7A7A] font-['Lora'] leading-snug">
                            No missed risk flagged for this matter in the pilot sample. Treat as{' '}
                            <span className="italic">not yet validated</span>, not as proof of safety.
                          </p>
                        </div>
                      )}
                    </section>

                    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 space-y-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-[#7A7A7A]" />
                          <p className="text-xs font-semibold text-[#3E3E3E] uppercase tracking-wide">
                            Timeline & Effort
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          <div>
                            <p className={labelClass}>Created</p>
                            {renderNullable(formatNullableDate(record?.createdDate))}
                          </div>
                          <div>
                            <p className={labelClass}>Signed</p>
                            {renderNullable(formatNullableDate(record?.signedDate))}
                          </div>
                          <div>
                            <p className={labelClass}>Cycle time (hrs)</p>
                            {renderNullable(
                              formatNullableNumber(record?.cycleTimeHours, 2)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Legal review (hrs)</p>
                            {renderNullable(
                              formatNullableNumber(record?.legalReviewHours, 2)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Business review (hrs)</p>
                            {renderNullable(
                              formatNullableNumber(record?.businessReviewHours, 2)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Owner</p>
                            {renderNullable(formatNullableString(record?.ownerFunction))}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 space-y-3">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-[#7A7A7A]" />
                          <p className="text-xs font-semibold text-[#3E3E3E] uppercase tracking-wide">
                            AI Contribution & Validation
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          <div>
                            <p className={labelClass}>AI draft share</p>
                            {renderNullable(
                              formatNullableNumber(record?.aiDraftSharePercent, 1) + '%'
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>AI redline share</p>
                            {renderNullable(
                              formatNullableNumber(record?.aiRedlineSharePercent, 1) + '%'
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Escalated to counsel</p>
                            {renderNullable(
                              formatNullableBoolean(record?.escalatedToCounsel)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Validation status</p>
                            {renderNullable(
                              formatNullableString(record?.validationStatus ?? null)
                            )}
                          </div>
                          <div className="col-span-2">
                            <p className={labelClass}>Escalation reason</p>
                            {renderNullable(
                              formatNullableString(record?.escalationReason ?? null)
                            )}
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 space-y-3">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-[#7A7A7A]" />
                          <p className="text-xs font-semibold text-[#3E3E3E] uppercase tracking-wide">
                            Clause posture
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          <div>
                            <p className={labelClass}>Indemnity modified</p>
                            {renderNullable(
                              formatNullableBoolean(record?.indemnityModified)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Liability cap modified</p>
                            {renderNullable(
                              formatNullableBoolean(
                                record?.limitationOfLiabilityModified
                              )
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Governing law</p>
                            {renderNullable(formatNullableString(record?.governingLaw))}
                          </div>
                          <div>
                            <p className={labelClass}>Auto-renewal</p>
                            {renderNullable(
                              formatNullableBoolean(record?.autoRenewalPresent)
                            )}
                          </div>
                          <div>
                            <p className={labelClass}>Mutual NDA</p>
                            {renderNullable(formatNullableBoolean(record?.mutualNda))}
                          </div>
                          <div>
                            <p className={labelClass}>Commercial levers touched</p>
                            {renderNullable(
                              formatNullableNumber(
                                record?.commercialLeversTouched ?? null,
                                0
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E6E0DD] bg-white px-4 py-3 space-y-3">
                        <div className="flex items-center gap-2">
                          <Info className="h-4 w-4 text-[#7A7A7A]" />
                          <p className="text-xs font-semibold text-[#3E3E3E] uppercase tracking-wide">
                            Commercial & data notes
                          </p>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <p className={labelClass}>Revenue band</p>
                            {renderNullable(formatNullableString(record?.revenueBand))}
                          </div>
                          <div>
                            <p className={labelClass}>Pilot cohort</p>
                            {renderNullable(formatNullableString(record?.pilotCohort))}
                          </div>
                          <div>
                            <p className={labelClass}>Data quality note</p>
                            {renderNullable(
                              formatNullableString(record?.dataQualityNote ?? null)
                            )}
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                </motion.aside>
              </Dialog.Content>
            </>
          ) : null}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default NdaDetailDrawer;