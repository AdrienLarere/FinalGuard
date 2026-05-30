/* FinalGuard — findings for the sample DOC (Whitmore v Doyle & Sons,
   a litigant-in-person Letter Before Action). The big authed brief at
   #report has its own CLAIMS in lib/dataReport.js. */

export const TIER_ORDER = { verified: 0, low: 1, medium: 2, high: 3, critical: 4 };

export const SUMMARY = {
  overall: 'Review needed', overallTier: 'high',
  claimsChecked: 38,
  verified: 19,
  partial: 4,
  unsupported: 6,
  citationRisks: 1,
  brokenLinks: 1,
  humanReview: 4,
  sections: 8,
  citationsFound: 4,
  sourcesFound: 6
};

/* Risk categories — mirror the ten failure modes on the landing.
   `agent` is the specialist code; clicking a card opens that agent's sub-report. */
export const CATEGORIES = [
  { key: 'cit', agent: 'CIT', label: 'Fake citation', count: 1, tier: 'critical' },
  { key: 'sup', agent: 'SUP', label: 'Source doesn’t support claim', count: 3, tier: 'high' },
  { key: 'jur', agent: 'JUR', label: 'Wrong jurisdiction', count: 1, tier: 'critical' },
  { key: 'law', agent: 'LAW', label: 'Outdated law', count: 1, tier: 'high' },
  { key: 'con', agent: 'CON', label: 'Internal contradiction', count: 1, tier: 'critical' },
  { key: 'brk', agent: 'BRK', label: 'Broken source', count: 1, tier: 'high' },
  { key: 'spg', agent: 'SPG', label: 'Spelling, grammar & typos', count: 1, tier: 'low' },
  { key: 'cal', agent: 'CAL', label: 'Calculation error', count: 1, tier: 'medium' },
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
  jurisdiction:{label: 'Wrong jurisdiction',tier:'critical' },
  outdated:   { label: 'Outdated law',    tier: 'high' },
  remedy:     { label: 'Remedy mismatch', tier: 'high' },
  fallacy:    { label: 'Fallacious',      tier: 'high' },
  certainty:  { label: 'Unsafe certainty',tier: 'high' },
  failed:     { label: 'Failed',          tier: 'high' },
  fake:       { label: 'Fake citation',   tier: 'critical' },
  contradicted:{label: 'Contradicted',    tier: 'critical' },
  broken:     { label: 'Broken source',   tier: 'high' }
};

export const CLAIMS = [
  /* ---------- CIT: fake citation ---------- */
  {
    id: 'C-04', text: 'Patel v. HomeFix Direct Ltd [2022] EWHC 4488 (TCC)', type: 'Citation',
    status: 'fake', agent: 'CIT',
    issue: 'No such case — citation does not exist',
    source: 'Not found (BAILII, Westlaw, ICLR)',
    fix: 'Remove the citation or replace with a real authority on consumer building defects.',
    why: 'The neutral citation [2022] EWHC 4488 (TCC) resolves to no judgment. TCC numbering for 2022 does not reach 4488. No reporter lists a Patel v HomeFix Direct.',
    output: 'Searched BAILII, Westlaw UK and the ICLR catalogue for "Patel v HomeFix" and for the neutral cite. Zero matches. High confidence the authority is invented (a classic AI hallucination — plausible name, plausible court, no actual case).',
    reviewed: 'BAILII · Westlaw UK · ICLR',
    evidence: '—', human: true,
    fixAction: {
      risk: 'assisted', kind: 'remove-or-replace',
      removeLabel: 'Remove the citation',
      inputLabel: 'Replace with a real authority',
      placeholder: 'e.g. you can rely on the Consumer Rights Act 2015 alone — no case-law cite is required',
      explain: 'You don’t need a case cite at all to make this point. The CRA section is enough. If you do want one, paste a real authority you’ve actually read.'
    }
  },

  /* ---------- SUP: real provision, wrong characterisation ---------- */
  {
    id: 'C-02', text: 'Section 49 of the Consumer Rights Act 2015 imposes strict liability for poor workmanship', type: 'Legal proposition',
    status: 'failed', agent: 'SUP',
    issue: 'The provision exists but does not say what you say it says',
    source: 'CRA 2015, s.49',
    fix: 'Rephrase: s.49 implies a term that the trader will perform the service with reasonable care and skill.',
    why: 'Section 49 of the Consumer Rights Act 2015 implies a term into every consumer services contract that the trader will perform the service with reasonable care and skill. That is a *negligence* standard, not strict liability. Calling it strict liability overstates the test — a defendant can win on s.49 by proving they took reasonable care, even if the result was imperfect.',
    output: 'Pulled s.49 of the CRA 2015 and compared to the pleaded characterisation. The section is a reasonable-care-and-skill standard. The "strict liability" framing is wrong on the law.',
    reviewed: 'Consumer Rights Act 2015 s.49',
    evidence: '—', human: true,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'Section 49 of the Consumer Rights Act 2015 requires services to be performed with reasonable care and skill',
      explain: 'Drops the strict-liability overclaim. Still anchors the legal hook on s.49 CRA.'
    }
  },

  /* ---------- JUR: Scots-law forum in an English claim ---------- */
  {
    id: 'C-05', text: 'I will be applying for a winding-up order in the Sheriff Court', type: 'Jurisdiction',
    status: 'jurisdiction', agent: 'JUR',
    issue: 'Scottish forum used in an English consumer dispute',
    source: 'Matter jurisdiction: England & Wales',
    fix: 'Drop the threat entirely — wrong court and the wrong remedy.',
    why: 'You are in Reading. The builder is in Reading. The contract is governed by English consumer law. The Sheriff Court is a Scottish court and has no jurisdiction over either of you. Separately, "winding-up" is an insolvency remedy against a *company* — Marcus Doyle is a sole trader, so winding-up would be the wrong remedy even in Scotland.',
    output: 'Compared the threatened forum and remedy against the matter jurisdiction (E&W) and the defendant type (sole trader, not a limited company). Mismatch on both axes.',
    reviewed: 'Matter metadata · defendant entity type',
    evidence: '—', human: true,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'I will issue a claim against you in the County Court Money Claims Centre',
      explain: 'Correct forum (E&W County Court) and correct remedy (a money claim, not winding-up).'
    }
  },

  /* ---------- LAW: outdated statute ---------- */
  {
    id: 'C-06', text: 'under the Supply of Goods and Services Act 1982', type: 'Current law',
    status: 'outdated', agent: 'LAW',
    issue: 'Largely repealed for consumer contracts since the Consumer Rights Act 2015',
    source: 'CRA 2015 commencement order (October 2015)',
    fix: 'Drop the SGSA 1982 reference and rely on the CRA 2015 only.',
    why: 'The Supply of Goods and Services Act 1982 was extensively amended by the Consumer Rights Act 2015 and no longer applies to consumer-to-trader contracts entered after 1 October 2015. Your contract is from March 2024. Citing the 1982 Act looks like you are reading old advice. The CRA 2015 alone covers your point.',
    output: 'Traced the SGSA 1982 status. The consumer provisions were stripped out by the CRA 2015 commencement order. The 1982 Act now applies only to B2B contracts. Citing it here is wrong on the law and tactically bad.',
    reviewed: 'CRA 2015 · SGSA 1982 status table',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'under the Consumer Rights Act 2015',
      explain: 'CRA 2015 already covers the reasonable-care-and-skill obligation at s.49. The SGSA reference is redundant and outdated.'
    }
  },

  /* ---------- CON: total amount disagrees with itself ---------- */
  {
    id: 'C-09', text: 'Total claim: £8,750 … the £9,250 owed', type: 'Internal consistency',
    status: 'contradicted', agent: 'CON',
    issue: 'The letter states two different totals for the same debt',
    source: '§3.2 vs §8.1',
    fix: 'Reconcile the figures; confirm which total is being claimed and amend both occurrences.',
    why: 'Paragraph 3.2 states the total claim as £8,750 (matching the Whitford Kitchens quotation total in §3.1). Paragraph 8.1 then demands "the £9,250 owed". Both cannot be right; the £500 difference will be the first thing a defence solicitor points to.',
    output: 'Extracted all monetary amounts and cross-referenced by basis. The §3 table totals to £8,750. The §8 demand is £9,250. Difference £500 unexplained.',
    reviewed: '§3.1 table, §3.2, §8.1',
    evidence: 'Whitford Kitchens quotation (Exhibit 1)', human: true,
    fixAction: {
      risk: 'assisted', kind: 'pick-from',
      targets: ['C-09', 'C-09b'],
      options: [
        { value: 'Total claim: £8,750', label: 'Use £8,750 (matches the Whitford table)' },
        { value: 'the total outstanding of £9,250', label: 'Use £9,250 (matches the §8 demand)' }
      ],
      allowCustom: true,
      customLabel: 'Or enter the correct total',
      customPlaceholder: 'e.g. Total claim: £8,750'
    }
  },

  /* ---------- BRK: dead URL ---------- */
  {
    id: 'C-10', text: 'at citizensadvice.org.uk/consumer-rights-2024', type: 'Source link',
    status: 'broken', agent: 'BRK',
    issue: 'URL does not resolve',
    source: 'citizensadvice.org.uk/consumer-rights-2024 — 404',
    fix: 'Drop the link, or replace with the live Citizens Advice page you actually used.',
    why: 'The referenced page returns 404. Citizens Advice does not publish a "consumer-rights-2024" URL — their consumer guidance lives at citizensadvice.org.uk/consumer/. A defendant who clicks your link and sees a 404 will read this entire letter with less trust.',
    output: 'Resolved the URL (404) and checked the Wayback Machine (no snapshot). The factual support the link was meant to provide is now unsourced.',
    reviewed: 'HTTP HEAD · Internet Archive',
    evidence: '—', human: false,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Replace with a working URL (or remove the reference)',
      placeholder: 'e.g. at citizensadvice.org.uk/consumer/somebody-isnt-doing-what-they-agreed/',
      explain: 'No archived copy exists. Either paste the live page you actually relied on, or drop the parenthetical and rely on the CRA section alone.'
    }
  },

  /* ---------- SPG: name misspelling ---------- */
  {
    id: 'C-16', text: 'DOYLE & SONS CONSTRUTION', type: 'Spelling',
    status: 'minor', agent: 'SPG',
    issue: 'Misspelling in the recipient’s trading name',
    source: 'Doyle’s own quote (Exhibit B) and his Yell.com listing both spell it "Construction"',
    fix: 'Correct "Constrution" to "Construction".',
    why: 'A missing letter in the recipient’s trading name on the very first page of a letter before action gives the defendant a free shot at refusing to accept service. Small thing, but the kind of thing a defence solicitor enjoys.',
    output: 'Cross-checked the trading name against the trader’s quote and his public business listing. Both have "Construction". The letter is missing the second "c".',
    reviewed: 'Trader’s quote · Yell.com listing',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'find-replace',
      find: 'CONSTRUTION', replace: 'CONSTRUCTION', scope: 'all', caseSensitive: false,
      explain: 'Find-and-replace across the whole document.'
    }
  },

  /* ---------- CAL: interest math wrong ---------- */
  {
    id: 'C-17', text: 'interest at 8% on £8,750 from 1 May 2024 to 30 May 2026 = £1,470', type: 'Calculation',
    status: 'review', agent: 'CAL',
    issue: 'Interest calculation overstates entitlement',
    source: 'Period: 759 days · principal: £8,750 · rate: 8% p.a.',
    fix: 'Recalculate: £8,750 × 8% × (759/365) = £1,455. The pleaded £1,470 is £15 over.',
    why: 'Recomputed the pre-judgment interest figure. The period from 1 May 2024 to 30 May 2026 is 759 days. At 8% per annum on a £8,750 principal, the correct figure is £1,455 — a £15 overstatement. Small in absolute terms but the kind of imprecision a judge will spot and dock you for.',
    output: 'Recomputed independently. £8,750 × 0.08 × (759/365) = £1,455.45. The pleaded total is £15 too high.',
    reviewed: 'Interest period calculation',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'interest at 8% on £8,750 from 1 May 2024 to 30 May 2026 = £1,455',
      explain: '£8,750 × 8% × (759/365) = £1,455'
    }
  },

  /* ---------- PRC: misstated procedural deadline ---------- */
  {
    id: 'C-01', text: 'Under the Civil Procedure Rules you have 14 days to issue a defence', type: 'Procedure',
    status: 'unsupported', agent: 'PRC',
    issue: 'Misstates the procedural position',
    source: 'CPR Part 15 · Practice Direction on Pre-Action Conduct',
    fix: 'Rephrase as a *pre-action* response deadline, not a defence clock.',
    why: 'This is a letter before action, not a claim form. There is no defence clock yet — defence deadlines under CPR 15.4 only start once a claim is served. The Pre-Action Conduct PD suggests a reasonable response time of 14 days for a low-value claim and 30 days for a higher-value one. As pleaded, you are quoting the wrong rule and overstating the consequence of non-reply.',
    output: 'Compared the pleaded period against CPR 15.4 and the PD on Pre-Action Conduct. The flat 14-day "issue a defence" framing is wrong for a pre-action letter. The correct position is a reasonable response window.',
    reviewed: 'CPR Part 15 · PD on Pre-Action Conduct',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'Under the Practice Direction on Pre-Action Conduct you have 14 days from receipt to respond substantively to this letter',
      explain: 'Anchors on the right rule (the PD on Pre-Action Conduct) and the right concept (substantive response, not "defence").'
    }
  },

  /* ---------- REM: specific performance, building works ---------- */
  {
    id: 'C-12', text: 'I am also seeking specific performance — namely, that you complete the kitchen properly', type: 'Remedy',
    status: 'remedy', agent: 'REM',
    issue: 'Specific performance is almost never ordered against a builder',
    source: 'Equitable remedy of specific performance · building contracts',
    fix: 'Plead damages (cost of remedial works). Reserve specific performance only if you can show damages are inadequate.',
    why: 'Specific performance of a building contract is famously refused by the courts. The reasons are: (1) damages are usually an adequate remedy (you can pay another builder), (2) the court won’t supervise the works, and (3) the relationship has broken down. Asking for specific performance here lets the defendant strike it out and look reasonable. Just claim the £8,750 to put it right.',
    output: 'Matched the remedy to the cause of action and facts. Specific performance against a builder is the classic example of an equitable remedy a court will not grant. Damages are the expected route.',
    reviewed: 'Pleaded facts · remedy sought',
    evidence: '—', human: true,
    fixAction: {
      risk: 'advisory', kind: 'advisory-only',
      suggestions: [
        'Drop the specific-performance ask. Claim the £8,750 cost of putting the work right (damages) instead.',
        'If you genuinely want him back to finish the splashback, frame it as your *preferred* outcome to settlement — not as a remedy you’re asking the court for.',
        'Don’t ask for both at once — looks like you can’t decide what you want and lets him pick the one easier to deny.'
      ],
      explain: 'Remedy choice is strategic. We won’t auto-edit your prayer for relief — review and decide.'
    }
  },

  /* ---------- Verified anchors ---------- */
  {
    id: 'C-13', text: 'the kitchen was installed between 14 March and 28 April 2024', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Confirmed against the dated invoice and your photo timestamps',
    source: 'Invoice (Exhibit B), photo metadata',
    fix: '—',
    why: 'The dates on Doyle’s own invoice and the EXIF metadata on the install-day photos you supplied both line up with this window.',
    output: 'Matched the pleaded dates to the trader’s invoice and to the photo metadata. Consistent. No action required.',
    reviewed: 'Invoice (Exhibit B) · photo EXIF',
    evidence: 'Invoice dated 28 Apr 2024', human: false,
    fixAction: null
  },
  {
    id: 'C-15', text: 'I paid you £6,500 by bank transfer on 14 March 2024', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Confirmed against the bank transfer slip',
    source: 'Monzo statement screenshot (Exhibit C)',
    fix: '—',
    why: 'The bank statement screenshot you provided shows a £6,500 outbound transfer to "M DOYLE" on 14 Mar 2024 with the reference "kitchen labour". Matches the pleading.',
    output: 'Matched the pleaded payment to the bank statement. Consistent. No action required.',
    reviewed: 'Bank statement (Exhibit C)',
    evidence: 'Monzo outbound 14 Mar 2024', human: false,
    fixAction: null
  },

  /* ---------- Bonus drafting flag (not a planted error, just a courteous catch) ---------- */
  {
    id: 'C-18', text: 'WITHOUT PREJUDICE SAVE AS TO COSTS', type: 'Drafting',
    status: 'review', agent: 'PRC',
    issue: 'Marking is probably wrong for this letter',
    source: 'Privilege convention for pre-action correspondence',
    fix: 'Drop the marking; this letter should be open correspondence.',
    why: '"Without prejudice save as to costs" is reserved for genuine settlement offers (Calderbank letters). A letter before action that sets out your case and demands money is *open* correspondence — you actively want the court to see it later, because it shows the defendant was on notice. Marking it WPSATC could even backfire by making the court think it was a settlement attempt.',
    output: 'Compared the marking against the substance of the letter. The body of this letter is plainly an open demand, not a settlement offer. The marking is the wrong tool for the job.',
    reviewed: 'Without-prejudice rule · Calderbank convention',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'OPEN LETTER',
      explain: 'Open correspondence is what you want here — it can be shown to the court if he ignores you.'
    }
  }
];

export const CLAIM_BY_ID = CLAIMS.reduce((acc, c) => { acc[c.id] = c; return acc; }, {});

/* Page numbers where each claim sits in the printed letter (~2 pages total). */
export const CLAIM_PAGE = {
  'C-01': 2, 'C-02': 2, 'C-04': 2, 'C-05': 2, 'C-06': 2,
  'C-09': 1, 'C-09b': 2, 'C-10': 2, 'C-12': 2,
  'C-13': 1, 'C-15': 1, 'C-16': 1, 'C-17': 2, 'C-18': 1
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
