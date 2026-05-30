/* FinalGuard — the audited document + claim-by-claim findings. */

export const TIER_ORDER = { verified: 0, low: 1, medium: 2, high: 3, critical: 4 };

export const SUMMARY = {
  overall: 'Review needed', overallTier: 'high',
  claimsChecked: 84,
  verified: 51,
  partial: 12,
  unsupported: 9,
  citationRisks: 1,
  brokenLinks: 1,
  humanReview: 5,
  sections: 7,
  citationsFound: 19,
  sourcesFound: 23
};

/* Risk categories — mirror the ten failure modes on the landing. */
export const CATEGORIES = [
  { key: 'cit', label: 'Fake citation', count: 1, tier: 'critical' },
  { key: 'sup', label: 'Source doesn’t support claim', count: 4, tier: 'high' },
  { key: 'jur', label: 'Wrong jurisdiction', count: 1, tier: 'high' },
  { key: 'law', label: 'Outdated law', count: 1, tier: 'high' },
  { key: 'con', label: 'Internal contradiction', count: 1, tier: 'critical' },
  { key: 'brk', label: 'Broken source', count: 1, tier: 'critical' },
  { key: 'spg', label: 'Spelling, grammar & typos', count: 1, tier: 'low' },
  { key: 'cal', label: 'Calculation error', count: 1, tier: 'high' },
  { key: 'prc', label: 'Procedural overclaim', count: 1, tier: 'high' },
  { key: 'rem', label: 'Remedy mismatch', count: 1, tier: 'high' }
];

export const STATUS = {
  verified:   { label: 'Verified',        tier: 'verified' },
  evidence:   { label: 'Evidence-backed', tier: 'verified' },
  source:     { label: 'Source-backed',   tier: 'verified' },
  minor:      { label: 'Minor',           tier: 'low' },
  review:     { label: 'Needs review',    tier: 'medium' },
  evmissing:  { label: 'Evidence missing',tier: 'medium' },
  quote:      { label: 'Quote unclear',   tier: 'medium' },
  unsupported:{ label: 'Unsupported',     tier: 'high' },
  jurisdiction:{label: 'Wrong jurisdiction',tier:'high' },
  outdated:   { label: 'Outdated law',    tier: 'high' },
  remedy:     { label: 'Remedy mismatch', tier: 'high' },
  fallacy:    { label: 'Fallacious',      tier: 'high' },
  certainty:  { label: 'Unsafe certainty',tier: 'high' },
  failed:     { label: 'Failed',          tier: 'critical' },
  fake:       { label: 'Fake citation',   tier: 'critical' },
  contradicted:{label: 'Contradicted',    tier: 'critical' },
  broken:     { label: 'Broken source',   tier: 'critical' }
};

export const CLAIMS = [
  {
    id: 'C-04', text: 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm)', type: 'Citation',
    status: 'fake', agent: 'CIT',
    issue: 'No such case — citation does not exist',
    source: 'Not found (BAILII, Westlaw, ICLR)',
    fix: 'Remove the citation or replace with a real supporting authority before filing.',
    why: 'The neutral citation [2021] EWHC 4412 (Comm) resolves to no judgment. EWHC (Comm) numbering for 2021 does not reach 4412. No matching party names appear in any reporter.',
    output: 'Searched BAILII, Westlaw UK and the ICLR catalogue for "Marchetti" and for the neutral citation. Zero matches in either dimension. High confidence the authority is invented.',
    reviewed: 'BAILII · Westlaw UK · ICLR',
    evidence: '—', human: true
  },
  {
    id: 'C-02', text: 'Smith v Jones [2019] establishes strict liability for late delivery', type: 'Legal proposition',
    status: 'failed', agent: 'SUP',
    issue: 'Real case, but it does not support this proposition',
    source: 'Smith v Jones [2019] EWCA Civ 88 (exists)',
    fix: 'Replace the authority, or soften to "is consistent with" and cite a case on point.',
    why: 'The cited case exists but concerns a limitation-period point. It makes no finding on strict liability for late delivery; the ratio is unrelated to the proposition.',
    output: 'Retrieved the judgment. Holding turns on s.14A Limitation Act and the date of knowledge. No passage supports strict liability for delivery timing. The pleaded use is unsupported.',
    reviewed: 'Smith v Jones [2019] EWCA Civ 88, paras 31–47',
    evidence: '—', human: true
  },
  {
    id: 'C-09', text: 'the sum of £148,500 … the total outstanding of £184,500', type: 'Internal consistency',
    status: 'contradicted', agent: 'CON',
    issue: 'The document states two different totals for the same debt',
    source: 'Para 12 vs Para 19 of the document',
    fix: 'Reconcile the figures; confirm which total is pleaded and amend throughout.',
    why: 'Paragraph 12 pleads £148,500 as the sum due. Paragraph 19 and the prayer plead £184,500. Both cannot be correct; the discrepancy is £36,000.',
    output: 'Extracted all monetary amounts and cross-referenced by party and basis. Two mutually exclusive totals for the principal debt. Flagged as a contradiction the court will notice.',
    reviewed: 'Document paras 12, 19, prayer for relief',
    evidence: 'Invoice bundle (tab 3)', human: true
  },
  {
    id: 'C-10', text: 'see the carrier’s published tariff at northwall-freight.co.uk/tariff-2023', type: 'Citation',
    status: 'broken', agent: 'BRK',
    issue: 'Cited URL does not resolve',
    source: 'northwall-freight.co.uk/tariff-2023 — 404',
    fix: 'Replace with a stable source or exhibit the tariff as a document.',
    why: 'The referenced page returns 404. No archived copy is available. A live reference that cannot be opened is a filing risk.',
    output: 'Resolved the URL and checked the Wayback Machine. Page is gone and not archived. The factual assertion it supports is now unsourced.',
    reviewed: 'HTTP HEAD · Internet Archive',
    evidence: '—', human: false
  },
  {
    id: 'C-01', text: 'the Defendant must respond within 14 days of service', type: 'Procedure',
    status: 'unsupported', agent: 'PRC',
    issue: 'Deadline asserted as a rule but not proven',
    source: 'CPR 15.4 (14/28 days depending on acknowledgment)',
    fix: 'Rephrase as a requested deadline, or cite the rule that fixes it and the trigger date.',
    why: 'CPR sets the period for filing a defence by reference to acknowledgment of service, not a flat 14 days from service. As pleaded the deadline overstates the position.',
    output: 'Compared the pleaded period against CPR 15.4. The flat 14-day figure is not supported without an acknowledgment of service step. Risk of an overstated procedural claim.',
    reviewed: 'CPR Part 15',
    evidence: '—', human: false
  },
  {
    id: 'C-05', text: 'applying the test in Donoghue, the carrier owed a delictual duty', type: 'Jurisdiction',
    status: 'jurisdiction', agent: 'JUR',
    issue: 'Scots-law framing used in an England & Wales claim',
    source: 'Matter jurisdiction: England & Wales',
    fix: 'Re-frame in the law of negligence for E&W; remove "delictual".',
    why: 'The claim is pleaded for England & Wales but uses Scots delict terminology. The duty analysis should be framed under English negligence principles.',
    output: 'Checked the stated jurisdiction against the cited framework. Terminology and route belong to Scots law. Mismatch with the matter jurisdiction.',
    reviewed: 'Matter metadata · pleaded framework',
    evidence: '—', human: false
  },
  {
    id: 'C-06', text: 'under the Carriage of Goods Act provisions then in force', type: 'Current law',
    status: 'outdated', agent: 'LAW',
    issue: 'Relies on a provision since superseded',
    source: 'Superseding instrument in force from 2021',
    fix: 'Cite the current provision and confirm transitional application to the contract date.',
    why: 'The provision relied upon was replaced for contracts formed after the 2021 commencement date. The contract here post-dates it, so the earlier provision may not apply.',
    output: 'Traced the provision’s status. Superseded with transitional cut-off in 2021. Contract executed 2024 — current instrument should govern.',
    reviewed: 'Statute status table',
    evidence: 'Contract (tab 1)', human: true
  },
  {
    id: 'C-12', text: 'the Claimant seeks specific performance of the carriage contract', type: 'Remedy',
    status: 'remedy', agent: 'REM',
    issue: 'Remedy does not fit the facts pleaded',
    source: 'Damages is the ordinary route for this breach',
    fix: 'Plead damages as the primary remedy; reserve specific performance only if adequacy is arguable.',
    why: 'Specific performance is exceptional where damages are adequate. For a completed carriage breach with a quantifiable loss, damages is the expected remedy.',
    output: 'Matched the remedy to the cause of action and facts. Specific performance is hard to sustain where the loss is monetary and quantified. Likely to be challenged.',
    reviewed: 'Pleaded facts · prayer for relief',
    evidence: '—', human: false
  },
  {
    id: 'C-03', text: 'the Claimant sent three notices of default to the Defendant', type: 'Fact',
    status: 'evmissing', agent: 'SUP',
    issue: 'Only one of the three notices is in evidence',
    source: 'Evidence bundle — one notice (11 Apr 2024)',
    fix: 'Exhibit the remaining notices, or amend to the number that can be proved.',
    why: 'The pleading asserts three notices; the uploaded bundle contains one. The other two are not evidenced and may be challenged.',
    output: 'Cross-checked the asserted count against the bundle. One notice located. Two unaccounted for. Factual assertion partially unsupported.',
    reviewed: 'Evidence bundle (tab 4)',
    evidence: 'Notice of default, 11 Apr 2024', human: false
  },
  {
    id: 'C-11', text: '"time was of the essence in every respect"', type: 'Quote',
    status: 'quote', agent: 'SUP',
    issue: 'Quote omits a qualifying clause from the contract',
    source: 'Contract clause 7.2',
    fix: 'Quote the full clause or note the qualification.',
    why: 'Clause 7.2 makes time of the essence only for the delivery window, not "in every respect". The truncation changes the meaning.',
    output: 'Located the source clause and compared verbatim. The omitted words narrow the obligation. Quote is accurate but out of context.',
    reviewed: 'Contract clause 7.2 (tab 1)',
    evidence: 'Contract (tab 1)', human: false
  },
  {
    id: 'C-13', text: 'the carriage contract was executed on 3 March 2024', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Confirmed against the executed contract',
    source: 'Contract, signature page',
    fix: '—',
    why: 'The execution date matches the signature page of the uploaded contract.',
    output: 'Matched the pleaded date to the exhibited contract. Consistent. No action required.',
    reviewed: 'Contract (tab 1)',
    evidence: 'Executed contract, p.14', human: false
  },
  {
    id: 'C-14', text: 'late delivery occurred on 11 separate occasions', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Supported by the delivery log',
    source: 'Delivery log (tab 2)',
    fix: '—',
    why: 'The delivery log records 11 deliveries outside the contractual window, consistent with the pleading.',
    output: 'Counted entries in the delivery log against the contractual window. 11 instances confirmed.',
    reviewed: 'Delivery log (tab 2)',
    evidence: 'Delivery log, rows 4–58', human: false
  },
  {
    id: 'C-15', text: 'the Claimant is a company incorporated in England', type: 'Fact',
    status: 'minor', agent: 'SUP',
    issue: 'Add the company number for precision',
    source: 'Companies House',
    fix: 'Include the registered company number.',
    why: 'Standard practice to plead the registered number. Minor drafting improvement only.',
    output: 'Confirmed incorporation; suggest adding the registration number for the statement of case.',
    reviewed: 'Companies House',
    evidence: '—', human: false
  },
  {
    id: 'C-16', text: 'NORTHWALL FRIEGHT SERVICES LIMITED', type: 'Spelling',
    status: 'minor', agent: 'SPG',
    issue: 'Misspelling in the Defendant’s registered name',
    source: 'Companies House register: "Northwall Freight Services Limited"',
    fix: 'Correct "Frieght" to "Freight" throughout the document.',
    why: 'The Defendant’s registered name at Companies House is "Northwall Freight Services Limited". The pleading transposes "ie" to "ei" in the title and at three further occurrences. A misspelled party name in a court filing is grounds for objection and risks the order being unenforceable against the correct entity.',
    output: 'Cross-checked the party name against Companies House. Four occurrences of "Frieght" detected; correct spelling is "Freight".',
    reviewed: 'Companies House register',
    evidence: '—', human: false
  },
  {
    id: 'C-17', text: 'interest at 8% per annum on £148,500 from 1 April 2024 to 30 May 2026, amounting to £25,710', type: 'Calculation',
    status: 'failed', agent: 'CAL',
    issue: 'Interest calculation overstates entitlement',
    source: 'Period: 789 days · principal: £148,500 · rate: 8% p.a.',
    fix: 'Recalculate: £148,500 × 8% × (789/365) = £25,673. The pleaded £25,710 is £37 over.',
    why: 'Reran the pre-judgment interest figure pleaded under s.35A Senior Courts Act 1981. The period from 1 April 2024 to 30 May 2026 is 789 days. At 8% per annum on a £148,500 principal, the correct figure is £25,673 — a £37 overstatement. Small in absolute terms, but a court will spot the arithmetic.',
    output: 'Recomputed the interest figure independently. The pleaded total is £37 too high. Suggest amending the schedule before service.',
    reviewed: 'Statement of case · damages schedule',
    evidence: '—', human: true
  }
];

export const CLAIM_BY_ID = CLAIMS.reduce((acc, c) => { acc[c.id] = c; return acc; }, {});

export function tierOf(statusKey) {
  const s = STATUS[statusKey];
  return s ? s.tier : (statusKey || 'low');
}

export function claimById(id) {
  if (!id) return null;
  if (id === 'C-09b') id = 'C-09';
  return CLAIM_BY_ID[id] || null;
}
