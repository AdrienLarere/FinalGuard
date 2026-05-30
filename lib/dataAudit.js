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

/* Risk categories — mirror the ten failure modes on the landing.
   `agent` is the specialist code; clicking a card opens that agent's sub-report. */
export const CATEGORIES = [
  { key: 'cit', agent: 'CIT', label: 'Fake citation', count: 1, tier: 'critical' },
  { key: 'sup', agent: 'SUP', label: 'Source doesn’t support claim', count: 4, tier: 'high' },
  { key: 'jur', agent: 'JUR', label: 'Wrong jurisdiction', count: 1, tier: 'high' },
  { key: 'law', agent: 'LAW', label: 'Outdated law', count: 1, tier: 'high' },
  { key: 'con', agent: 'CON', label: 'Internal contradiction', count: 1, tier: 'critical' },
  { key: 'brk', agent: 'BRK', label: 'Broken source', count: 1, tier: 'critical' },
  { key: 'spg', agent: 'SPG', label: 'Spelling, grammar & typos', count: 1, tier: 'low' },
  { key: 'cal', agent: 'CAL', label: 'Calculation error', count: 1, tier: 'high' },
  { key: 'prc', agent: 'PRC', label: 'Procedural overclaim', count: 1, tier: 'high' },
  { key: 'rem', agent: 'REM', label: 'Remedy mismatch', count: 1, tier: 'high' }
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
    evidence: '—', human: true,
    fixAction: {
      risk: 'assisted', kind: 'remove-or-replace',
      removeLabel: 'Remove the citation',
      inputLabel: 'Replace with a real authority',
      placeholder: 'e.g. Photo Production Ltd v Securicor Transport Ltd [1980] AC 827',
      explain: 'We cannot invent an authority — choose to remove the cite or paste a real one you intended.'
    }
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
    evidence: '—', human: true,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Replace authority with a case on point',
      placeholder: 'e.g. The Achilleas [2008] UKHL 48 — remoteness of loss in carriage',
      explain: 'Smith v Jones exists but its ratio is on s.14A Limitation Act. Cite an authority that actually supports strict liability for late delivery.'
    }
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
    evidence: 'Invoice bundle (tab 3)', human: true,
    fixAction: {
      risk: 'assisted', kind: 'pick-from',
      targets: ['C-09', 'C-09b'],
      options: [
        { value: 'the sum of £148,500', label: 'Use £148,500 (para 12)' },
        { value: 'the total outstanding of £184,500', label: 'Use £184,500 (para 19 / prayer)' }
      ],
      allowCustom: true,
      customLabel: 'Or enter the correct total',
      customPlaceholder: 'e.g. the sum of £162,000'
    }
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Replace with a stable URL or exhibit reference',
      placeholder: 'e.g. see the carrier’s tariff exhibited at Exhibit "C"',
      explain: 'No archived copy exists. Either paste a working URL or refer to the tariff as an exhibit you will bundle.'
    }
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'the Defendant must acknowledge service within 14 days and file a Defence within 28 days of service (or 14 days where no acknowledgment is filed), pursuant to CPR 15.4'
    }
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'applying the test in Donoghue v Stevenson, the carrier owed a duty of care'
    }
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
    evidence: 'Contract (tab 1)', human: true,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Cite the current provision',
      placeholder: 'e.g. under section 2 of the Carriage of Goods by Sea Act 2021',
      confirmNote: 'Confirm transitional application — the contract was executed 3 March 2024 (post-commencement).',
      explain: 'The earlier Act was superseded with a 2021 cut-off. Plead the current instrument and confirm it governs the contract.'
    }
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'advisory', kind: 'advisory-only',
      suggestions: [
        'Plead damages as the primary remedy; the loss is monetary and quantifiable.',
        'Reserve specific performance only if you can argue damages are inadequate (rare in carriage).',
        'Consider whether declaratory relief about the validity of the carriage terms adds anything.'
      ],
      explain: 'Remedy choice is strategic. We won’t auto-edit the prayer for relief — review and decide.'
    }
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
    evidence: 'Notice of default, 11 Apr 2024', human: false,
    fixAction: {
      risk: 'assisted', kind: 'pick-from',
      options: [
        { value: 'the Claimant sent one notice of default to the Defendant', label: 'Amend to one notice (only one is in evidence)' },
        { value: 'the Claimant sent three notices of default to the Defendant (Exhibits B1–B3)', label: 'Plead all three with the missing exhibits' }
      ],
      allowCustom: false
    }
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
    evidence: 'Contract (tab 1)', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: '"time was of the essence in relation to the delivery window"'
    }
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
    evidence: 'Executed contract, p.14', human: false,
    fixAction: null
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
    evidence: 'Delivery log, rows 4–58', human: false,
    fixAction: null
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'a company incorporated in England (registered number 09823561)'
    }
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
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'find-replace',
      find: 'FRIEGHT', replace: 'FREIGHT', scope: 'all', caseSensitive: false,
      explain: 'Find-and-replace across the whole document.'
    }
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
    evidence: '—', human: true,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'interest at 8% per annum on £148,500 from 1 April 2024 to 30 May 2026, amounting to £25,673',
      explain: '£148,500 × 8% × (789/365) = £25,673'
    }
  }
];

export const CLAIM_BY_ID = CLAIMS.reduce((acc, c) => { acc[c.id] = c; return acc; }, {});

/* Page number where each claim is most naturally located in the underlying document.
   Derived from the section a claim's span sits in (Particulars of Claim, ~1 page per section). */
export const CLAIM_PAGE = {
  'C-01': 6, 'C-02': 4, 'C-03': 3, 'C-04': 4, 'C-05': 4, 'C-06': 4,
  'C-09': 5, 'C-09b': 5, 'C-10': 4, 'C-11': 2, 'C-12': 6, 'C-13': 2,
  'C-14': 3, 'C-15': 1, 'C-16': 1, 'C-17': 5
};

export function refOf(claimId) {
  const p = CLAIM_PAGE[claimId];
  return p ? 'Page ' + p + ' · ' + claimId : claimId;
}

export function tierOf(statusKey) {
  const s = STATUS[statusKey];
  return s ? s.tier : (statusKey || 'low');
}

export function claimById(id) {
  if (!id) return null;
  if (id === 'C-09b') id = 'C-09';
  return CLAIM_BY_ID[id] || null;
}
