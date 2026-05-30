/* FinalGuard — the uploaded document, structured for the viewer.
   Paragraphs are arrays of parts: plain string, or { c: 'C-04', t: '...' } for a flagged claim span. */

const DOC = {
  title: 'Draft Particulars of Claim',
  court: 'In the High Court of Justice · Business and Property Courts · KBD',
  parties: 'ARTEMIS LOGISTICS LIMITED (Claimant) — and — NORTHWALL FREIGHT SERVICES LIMITED (Defendant)',
  meta: { type: 'Particulars of claim', jurisdiction: 'England & Wales', area: 'Commercial — carriage of goods', use: 'File with court' },
  sections: [
    {
      id: 'parties', title: '1 · The parties',
      paras: [
        ['The Claimant, ', { c: 'C-15', t: 'a company incorporated in England' }, ', carries on business as a logistics and supply-chain operator. The Defendant is a freight carrier engaged by the Claimant under a written carriage agreement.'],
        ['At all material times the Defendant held itself out as a specialist carrier of temperature-controlled consignments.']
      ]
    },
    {
      id: 'agreement', title: '2 · The agreement',
      paras: [
        ['By a written agreement, ', { c: 'C-13', t: 'the carriage contract was executed on 3 March 2024' }, ', the Defendant agreed to carry the Claimant’s consignments between named depots within a fixed delivery window.'],
        ['The agreement provided, at clause 7.2, that ', { c: 'C-11', t: '"time was of the essence in every respect"' }, ' and that the Defendant would indemnify the Claimant for loss arising from late delivery.']
      ]
    },
    {
      id: 'breach', title: '3 · Breach',
      paras: [
        ['In breach of the agreement, ', { c: 'C-14', t: 'late delivery occurred on 11 separate occasions' }, ' between April and December 2024.'],
        ['Prior to commencing proceedings, ', { c: 'C-03', t: 'the Claimant sent three notices of default to the Defendant' }, ', to which no adequate response was received.'],
        ['The Claimant will say that ', { c: 'C-08', t: 'because one delivery was late, every consignment was negligently handled' }, ' by the Defendant.']
      ]
    },
    {
      id: 'law', title: '4 · The law relied upon',
      paras: [
        ['It is well established that ', { c: 'C-02', t: 'Smith v Jones [2019] establishes strict liability for late delivery' }, ' on the part of a professional carrier.'],
        ['Further, ', { c: 'C-04', t: 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm)' }, ' is authority for the recovery of consequential loss in carriage cases.'],
        ['The Claimant relies on the carrier’s standard tariff: ', { c: 'C-10', t: 'see the carrier’s published tariff at northwall-freight.co.uk/tariff-2023' }, '.'],
        ['In the alternative, ', { c: 'C-05', t: 'applying the test in Donoghue, the carrier owed a delictual duty' }, ' of care to the Claimant.'],
        ['The Claimant’s losses fall to be assessed ', { c: 'C-06', t: 'under the Carriage of Goods Act provisions then in force' }, '.']
      ]
    },
    {
      id: 'loss', title: '5 · Loss and damage',
      paras: [
        ['By reason of the matters set out above the Claimant has suffered loss in ', { c: 'C-09', t: 'the sum of £148,500' }, ', being the value of spoiled and delayed consignments.'],
        ['The Claimant claims ', { c: 'C-09b', t: 'the total outstanding of £184,500' }, ' together with interest pursuant to statute.']
      ]
    },
    {
      id: 'remedy', title: '6 · Remedy sought',
      paras: [
        ['Accordingly ', { c: 'C-12', t: 'the Claimant seeks specific performance of the carriage contract' }, ', alternatively damages.'],
        ['The Claimant avers that ', { c: 'C-07', t: 'the Defendant has no defence to this claim' }, '.'],
        ['It is requested that ', { c: 'C-01', t: 'the Defendant must respond within 14 days of service' }, ' of these particulars.']
      ]
    }
  ]
};

// C-09b is the second half of the contradiction pair; point it at the same claim record.
window.FG_DOC = DOC;
