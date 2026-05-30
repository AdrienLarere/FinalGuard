/* FinalGuard — sample DOC for #samplereport.

   A self-represented homeowner's Letter Before Action against a sole-trader
   builder, written by the homeowner herself with AI help. Pre-action protocol
   under the Practice Direction on Pre-Action Conduct.

   Paragraphs are arrays of parts (string or { c, t }) or a { kind:'table' }
   block — same shape as lib/dataReport.js, so DocViewer renders both. */

export const DOC = {
  title: 'Letter Before Action — Whitmore v Doyle & Sons',
  court: 'Pre-action protocol letter · Practice Direction on Pre-Action Conduct',
  parties: 'From: Sarah Whitmore, 24 Linden Crescent, Reading RG1 5JU — To: Marcus Doyle t/a Doyle & Sons Construction',
  meta: { type: 'Letter before action', jurisdiction: 'England & Wales', area: 'Consumer — building services', use: 'Send to opposing party' },

  sections: [

    /* ---------- Header block ---------- */
    {
      id: 'header', title: 'Address block & reference',
      paras: [
        ['From: Sarah Whitmore, 24 Linden Crescent, Reading RG1 5JU · sarah.whitmore.consumer@gmail.com · 07700 900 412.'],
        ['To: Marcus Doyle, trading as ', { c: 'C-16', t: 'DOYLE & SONS CONSTRUTION' }, ', 11 Oxford Road, Reading RG1 7LJ. Copy: Tradesman Direct Insurance (the builder’s insurer), claims@tradesmandirect.co.uk.'],
        ['Date: 30 May 2026. Marked: ', { c: 'C-18', t: 'WITHOUT PREJUDICE SAVE AS TO COSTS' }, '.'],
        ['Re: Defective kitchen installation at 24 Linden Crescent, Reading. Letter before action under the Practice Direction on Pre-Action Conduct.']
      ]
    },

    /* ---------- 1. Background ---------- */
    {
      id: 'background', title: '1 · Background',
      paras: [
        ['1.1 I engaged you, on personal recommendation, to remove my existing kitchen and install a new one in my home at the above address. We agreed the work verbally on 8 March 2024 and you sent a written quote dated 11 March 2024 in the sum of £6,500 for labour and £2,250 for materials (total £8,750). I accepted the quote by reply email on 12 March 2024.'],

        ['1.2 ', { c: 'C-15', t: 'I paid you £6,500 by bank transfer on 14 March 2024' }, ', representing the full labour figure as you requested. I paid the materials cost of £2,250 directly to the supplier on 15 March 2024. You were therefore in funds for the entire project from the outset.'],

        ['1.3 ', { c: 'C-13', t: 'the kitchen was installed between 14 March and 28 April 2024' }, '. I was at home for most of the works and observed both the demolition and the installation. There is no dispute about the dates or about the fact that you performed the works personally rather than subcontracting.']
      ]
    },

    /* ---------- 2. What went wrong ---------- */
    {
      id: 'snags', title: '2 · What went wrong',
      paras: [
        ['2.1 Within four weeks of completion, the following defects became apparent: (a) the sink unit leaked at the trap, causing damage to the cabinet beneath and warping of the laminate floor; (b) the worktop is visibly uneven across the run between the hob and the sink, with a measured drop of approximately 6mm over 1.4m; (c) the agreed glass splashback was never installed — you fitted a painted MDF panel instead and did not credit the difference in cost; (d) two of the soft-close hinges on the wall units failed within six weeks and required replacement at my own cost (£72).'],

        ['2.2 I notified you of (a) and (b) by email on 17 May 2024 and again on 3 June 2024. You did not respond to either email. I notified you of (c) and (d) by text message on 11 July 2024. You replied with a single line: "all snags within tolerance" and did not attend.']
      ]
    },

    /* ---------- 3. Amount claimed ---------- */
    {
      id: 'claimed', title: '3 · Amount claimed',
      paras: [
        ['3.1 I have obtained two independent quotes for the remedial works necessary to put the kitchen into the condition I paid for. The lower of the two, from Whitford Kitchens Ltd (Exhibit 1), itemises the work as follows:'],

        {
          kind: 'table',
          caption: 'Remedial works — Whitford Kitchens Ltd quotation',
          cols: ['Item', 'Amount'],
          rows: [
            ['Sink unit replacement and re-plumbing of trap', '£1,180'],
            ['Worktop removal, re-levelling and refit (run between hob and sink)', '£2,640'],
            ['Glass splashback (agreed but not supplied)', '£790'],
            ['Replacement of failed hinges (already incurred)', '£72'],
            ['Floor laminate replacement (sink leak damage)', '£3,180'],
            ['Disposal, plumbing make-good and incidentals', '£888'],
            ['Total', '£8,750']
          ]
        },

        ['3.2 ', { c: 'C-09', t: 'Total claim: £8,750' }, '. This represents the cost of putting matters right and is supported by the itemised quotation at Exhibit 1. I have not claimed for the inconvenience, the time I have taken off work, or for the meals my family was unable to prepare during the period the kitchen was unusable.']
      ]
    },

    /* ---------- 4. Legal basis ---------- */
    {
      id: 'law', title: '4 · Legal basis',
      paras: [
        ['4.1 You agreed to supply the kitchen installation services in the course of a business. I am a consumer. The contract is therefore governed by the Consumer Rights Act 2015.'],

        ['4.2 ', { c: 'C-02', t: 'Section 49 of the Consumer Rights Act 2015 imposes strict liability for poor workmanship' }, '. The defects described at paragraph 2 plainly fall within that section. I am accordingly entitled to a price reduction, or to require you to perform the service again, at my election.'],

        ['4.3 In any event, your obligations are also governed ', { c: 'C-06', t: 'under the Supply of Goods and Services Act 1982' }, ', section 13 of which requires services to be carried out with reasonable care and skill. The unevenness of the worktop and the failure to install the agreed splashback are both breaches of that implied term.'],

        ['4.4 As to authority, the proposition that a tradesman is liable for snagging defects of this kind is established in ', { c: 'C-04', t: 'Patel v. HomeFix Direct Ltd [2022] EWHC 4488 (TCC)' }, '. The further factual context for consumer claims of this nature is set out in the published guide ', { c: 'C-10', t: 'at citizensadvice.org.uk/consumer-rights-2024' }, ', which I rely upon.']
      ]
    },

    /* ---------- 5. Procedural position ---------- */
    {
      id: 'procedure', title: '5 · Procedural position',
      paras: [
        ['5.1 This letter is a letter before claim within the meaning of the Practice Direction on Pre-Action Conduct. ', { c: 'C-01', t: 'Under the Civil Procedure Rules you have 14 days to issue a defence' }, ' from receipt of this letter, failing which I will issue a claim form in the County Court Money Claims Centre without further notice.'],

        ['5.2 In the event that you fail to engage with this letter, ', { c: 'C-05', t: 'I will be applying for a winding-up order in the Sheriff Court' }, ' to recover the sums due.']
      ]
    },

    /* ---------- 6. Remedy sought ---------- */
    {
      id: 'remedy', title: '6 · Remedy sought',
      paras: [
        ['6.1 I require, within the 14-day period, payment of the sum claimed at paragraph 3.2 by bank transfer to the account on the original invoice.'],

        ['6.2 Further, ', { c: 'C-12', t: 'I am also seeking specific performance — namely, that you complete the kitchen properly' }, ' by attending to install the agreed glass splashback and to re-level the worktop. I would prefer this outcome to the alternative of paying Whitford Kitchens to redo the work, but the choice is mine and I reserve all options.']
      ]
    },

    /* ---------- 7. Interest ---------- */
    {
      id: 'interest', title: '7 · Interest',
      paras: [
        ['7.1 ', { c: 'C-17', t: 'I am entitled to interest at 8% on £8,750 from 1 May 2024 to 30 May 2026 = £1,470' }, '. I will include interest in the claim form on the same basis.']
      ]
    },

    /* ---------- 8. Closing ---------- */
    {
      id: 'closing', title: '8 · Deadline and sign-off',
      paras: [
        ['8.1 If I do not receive ', { c: 'C-09b', t: 'the £9,250 owed' }, ' within 14 days of the date at the top of this letter, I will issue proceedings without further reference to you. Court fees and reasonable costs will be added.'],

        ['8.2 I am happy to discuss settlement on reasonable terms. You can contact me on the details above. Please do not call before 7pm on weekdays.'],

        ['Yours faithfully, Sarah Whitmore.']
      ]
    }
  ]
};
