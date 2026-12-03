export const ndaCsv = `id,ndaId,counterpartyName,counterpartyIndustry,counterpartyRegion,ownerFunction,createdDate,signedDate,cycleTimeHours,legalReviewHours,businessReviewHours,aiDraftSharePercent,aiRedlineSharePercent,escalatedToCounsel,escalationReason,riskLevel,missedRiskFlag,missedRiskDescription,dataQualityNote,commercialLeversTouched,indemnityModified,limitationOfLiabilityModified,governingLaw,autoRenewalPresent,mutualNda,revenueBand,pilotCohort,validationStatus
1,NDA-001,Northbridge Capital,Financial Services,NA,Legal,2024-01-03,2024-01-10,42,6.5,2.5,68,54,true,Cap on liability carve‑out,high,false,,Cycle time self‑reported from email headers,3,true,true,New York,true,true,>$1M,pilot,confirmed
2,NDA-002,Helios Biotech,Life Sciences,EMEA,Sales,2024-01-05,2024-01-18,72,4.1,5.7,74,61,false,,medium,true,Uncapped regulatory audit rights,AI redlines accepted without second review,4,false,true,England,false,true,$250k–$1M,pilot,pending
3,NDA-003,Orion Logistics,Transportation,NA,Legal,2024-01-07,2024-01-09,30,5.2,1.3,59,47,true,Unusual data sharing to subcontractors,high,false,,Cycle time excludes weekend due to counterparty closure,2,true,false,Delaware,true,true,<$250k,control,confirmed
4,NDA-004,Lumina Retail,Consumer,APAC,Sales,2024-01-10,2024-01-24,96,3.8,7.2,81,69,true,Expansion to reseller channel,critical,true,Broad residuals + silent on ML training,Escalation email missing in source bundle,5,true,true,Singapore,false,false,>$1M,pilot,disputed
5,NDA-005,Vertex Cloud,Technology,NA,RevOps,2024-01-12,2024-01-17,54,4.9,3.4,63,58,false,,medium,false,,Some timestamps rounded to nearest hour,3,false,false,California,true,true,$250k–$1M,pilot,confirmed
6,NDA-006,Mariner Foods,Manufacturing,LATAM,Sales,2024-01-14,2024-01-26,84,3.5,6.6,77,64,true,Non‑standard exclusivity window,high,true,Side letter narrowed non‑solicit after signature,Escalation outcome not logged in CLM,4,true,false,New York,false,false,<$250k,control,pending
7,NDA-007,Atlas Health,Healthcare,EMEA,Legal,2024-01-16,2024-01-22,60,6.1,2.2,51,39,false,,low,false,,Counterparty legal hours not available,2,false,false,Germany,true,true,>$1M,pilot,confirmed
8,NDA-008,Silverline Studios,Media & Entertainment,NA,Sales,2024-01-18,2024-01-29,90,3.2,7.8,79,72,true,Publicity carve‑outs for launch,medium,false,,AI share on redlines approximated from commit history,3,false,true,California,true,false,$250k–$1M,pilot,pending
9,NDA-009,Kyoto Robotics,Industrial,APAC,Other,2024-01-19,2024-01-25,66,4.4,4.1,57,52,false,,medium,true,Export controls left to master agreement,Source PDF missing counsel sign‑off page,1,false,false,Japan,true,true,<$250k,control,disputed
10,NDA-010,Horizon Ventures,Financial Services,Other,RevOps,2024-01-20,2024-02-02,108,5.7,8.9,83,77,true,Fund structure disclosure sensitivity,critical,true,Side‑letter waterfall not mirrored in NDA,Redline timestamps partially lost in migration,6,true,true,Ontario,false,true,>$1M,pilot,pending
`;

export const legalFindingLabels: Record<
  string,
  { label: string; note: string }
> = {
  missedRiskFlag: {
    label: 'Missed risk (post‑signature)',
    note: 'Flags risks identified only after execution; treat all as hypotheses until re‑reviewed.',
  },
  escalatedToCounsel: {
    label: 'Escalated to senior counsel',
    note: 'Represents qualitative override moments; volume alone is not a quality proxy.',
  },
  validationStatus: {
    label: 'Validation status',
    note: '“Confirmed” rows have dual Legal + Sales sign‑off; others require targeted sampling.',
  },
};

const mockData = {
  ndaCsv,
  legalFindingLabels,
};

export { mockData };
export default mockData;