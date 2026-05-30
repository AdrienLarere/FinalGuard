/* FinalGuard — scripted demo data. No colour anywhere; severity is a tier name. */

// Severity tiers map to the monochrome status language.
// 'verified' | 'low' | 'medium' | 'high' | 'critical'

const AGENTS = [
  // Extraction & structuring
  { code: 'DSA', name: 'Document Structure', layer: 'Extraction', blurb: 'Splits the document into sections — background, argument, authorities, remedies, exhibits.' },
  { code: 'CEA', name: 'Claim Extraction', layer: 'Extraction', blurb: 'Pulls out atomic claims: legal, factual, procedural, evidential, citation, remedy.' },
  { code: 'DET', name: 'Deterministic Layer', layer: 'Extraction', blurb: 'Rule-based catch for citations, statutes, URLs, dates, money, quotes and risk words.' },
  { code: 'COV', name: 'Coverage Checker', layer: 'Extraction', blurb: 'Re-reads every sentence to confirm no meaningful claim was missed.' },
  { code: 'ROU', name: 'Claim Router', layer: 'Extraction', blurb: 'Builds the claim map and dispatches each claim to the right specialists.' },
  // Specialists
  { code: 'CIT', name: 'Citation Existence', layer: 'Specialist', blurb: 'Do the cited cases, statutes, rules and URLs actually exist?' },
  { code: 'PRO', name: 'Proposition Support', layer: 'Specialist', blurb: 'Does the real source actually support the proposition it is cited for?' },
  { code: 'QUO', name: 'Quote Accuracy', layer: 'Specialist', blurb: 'Are quotations accurate and read in context?' },
  { code: 'JUR', name: 'Jurisdiction', layer: 'Specialist', blurb: 'Is the right law applied for the stated jurisdiction?' },
  { code: 'LAW', name: 'Current Law', layer: 'Specialist', blurb: 'Is the cited law still current — not overturned, repealed or superseded?' },
  { code: 'FAC', name: 'Factual Support', layer: 'Specialist', blurb: 'Are factual assertions backed by the uploaded evidence?' },
  { code: 'PRC', name: 'Procedure & Deadline', layer: 'Specialist', blurb: 'Are deadlines, notice periods, forms and forums correct?' },
  { code: 'REM', name: 'Remedy', layer: 'Specialist', blurb: 'Does the requested remedy match the legal route and the facts?' },
  { code: 'CER', name: 'Certainty & Tone', layer: 'Specialist', blurb: 'Is there unsafe overconfidence the document cannot support?' },
  { code: 'LOG', name: 'Logic & Fallacy', layer: 'Specialist', blurb: 'Does the reasoning hold — no circularity, false cause, unsupported leaps?' },
  { code: 'CON', name: 'Internal Consistency', layer: 'Specialist', blurb: 'Does the document contradict itself on dates, amounts or parties?' },
  { code: 'EVD', name: 'Evidence Completeness', layer: 'Specialist', blurb: 'What evidence is missing to support the pleaded case?' },
  { code: 'ADV', name: 'Adversarial Review', layer: 'Specialist', blurb: 'Reads as opposing counsel would and surfaces the weakest points.' },
  // Compilation & guardrail
  { code: 'EDT', name: 'Editor', layer: 'Compile', blurb: 'Combines all findings into one audit, groups by severity, never declares the document safe.' },
  { code: 'GRD', name: 'Final Source & Link Review', layer: 'Guardrail', blurb: 'The last guardrail — verifies our own report introduces nothing unsupported or fake.' }
];
const AGENT_BY_CODE = {};
AGENTS.forEach(function (a) { AGENT_BY_CODE[a.code] = a; });

// Agents the router engaged for THIS document (with scripted run durations, ms).
const ROUTED = [
  { code: 'CIT', dur: 5200, findings: 2 },
  { code: 'PRO', dur: 6400, findings: 1 },
  { code: 'JUR', dur: 4200, findings: 1 },
  { code: 'LAW', dur: 5800, findings: 1 },
  { code: 'FAC', dur: 4800, findings: 2 },
  { code: 'PRC', dur: 3600, findings: 1 },
  { code: 'REM', dur: 5000, findings: 1 },
  { code: 'CER', dur: 3000, findings: 1 },
  { code: 'LOG', dur: 4400, findings: 1 },
  { code: 'CON', dur: 3800, findings: 1 },
  { code: 'QUO', dur: 4600, findings: 1 },
  { code: 'EVD', dur: 5400, findings: 2 }
];

// Dashboard / history rows. Each links into a Results page.
const RUNS = [
  {
    id: 'run-particulars',
    name: 'Draft Particulars of Claim',
    type: 'Particulars of claim',
    uploadedBy: 'R. Adeyemi',
    date: '30 May 2026',
    status: 'Review needed', statusTier: 'high',
    claims: 84, highRisk: 9,
    live: true
  },
  {
    id: 'run-lba',
    name: 'Letter Before Action',
    type: 'Letter before action',
    uploadedBy: 'T. Okafor',
    date: '30 May 2026',
    status: 'Passed with warnings', statusTier: 'medium',
    claims: 31, highRisk: 2,
    live: false
  },
  {
    id: 'run-skeleton',
    name: 'Skeleton Argument',
    type: 'Skeleton argument',
    uploadedBy: 'M. Lindqvist',
    date: '29 May 2026',
    status: 'Failed checks', statusTier: 'critical',
    claims: 112, highRisk: 14,
    live: false
  },
  {
    id: 'run-witness',
    name: 'Witness Statement — J. Bello',
    type: 'Witness statement',
    uploadedBy: 'R. Adeyemi',
    date: '28 May 2026',
    status: 'Verified', statusTier: 'verified',
    claims: 46, highRisk: 0,
    live: false
  },
  {
    id: 'run-settle',
    name: 'Settlement Letter (rev. 2)',
    type: 'Settlement letter',
    uploadedBy: 'T. Okafor',
    date: '27 May 2026',
    status: 'Processing', statusTier: 'low',
    claims: 0, highRisk: 0,
    live: false
  }
];

window.FG_AGENTS = AGENTS;
window.FG_AGENT_BY_CODE = AGENT_BY_CODE;
window.FG_ROUTED = ROUTED;
window.FG_RUNS = RUNS;
