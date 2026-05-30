'use client';
/* FinalGuard — /#demo. Fixed-height slide deck.
   .demo-deck is the explicit scroll container (height = viewport − topbar).
   Each .demo-slide is exactly that same height, scroll-snap-aligned, and its
   content lives inside a single .demo-slide-card so nothing floats over the
   moving sheets background.
   Slides: intro · problem · receipts · stages · specialists · pricing · market · CTAs. */

import React from 'react';
import { Arrow } from '../shared';

/* ---------- Receipts: six most impactful cases ---------- */
const RECEIPTS = [
  {
    case: 'Mata v. Avianca',
    when: '22 June 2023',
    where: 'SDNY · Judge Castel',
    sanction: '$5,000',
    blurb: 'The original. Six fabricated ChatGPT cases in a brief against Avianca. Triggered the first wave of judicial AI-certification orders nationwide.',
    url: 'https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc.'
  },
  {
    case: 'Morgan & Morgan · Walmart hoverboard',
    when: 'Feb 2025',
    where: 'D. Wyo. · Judge Rankin',
    sanction: '$5,000 (3 lawyers)',
    blurb: 'A Top-50 US plaintiffs’ firm. 8 of 9 cited cases fabricated by the firm’s own internal AI tool. Firm-wide email warned 1,000+ lawyers.',
    url: 'https://news.bloomberglaw.com/litigation/morgan-morgan-lawyers-fined-for-hallucinated-ai-citations'
  },
  {
    case: 'Latham & Watkins · Anthropic copyright',
    when: 'May 2025',
    where: 'N.D. Cal. · Concord v Anthropic',
    sanction: 'no fine · admitted',
    blurb: 'Latham filed a Claude-generated citation in defense of Anthropic. The AI defendant’s own model hallucinated in the AI defendant’s own case.',
    url: 'https://fortune.com/2025/05/18/anthropic-claude-lawyer-mistake-citation-legal-filing-large-language-model-llm-latham-watkins/'
  },
  {
    case: 'Butler Snow · Alabama prison case',
    when: 'July 2025',
    where: 'N.D. Ala. · Judge Manasco',
    sanction: 'disqualified',
    blurb: 'Three lawyers disqualified, reprimanded, referred to the State Bar, ordered to disclose the sanctions order to every client. Further discipline in 2026.',
    url: 'https://www.abajournal.com/news/article/5-fabricated-cases-lead-federal-judge-to-kick-3-butler-snow-lawyers-off-case'
  },
  {
    case: 'UK High Court warning',
    when: '6 June 2025',
    where: 'E&W · Dame Victoria Sharp',
    sanction: 'regulatory warning',
    blurb: '18 non-existent cases in a Qatar National Bank dispute; 5 in a housing claim. President of the King’s Bench warned of contempt — even criminal — consequences.',
    url: 'https://www.damiencharlotin.com/hallucinations/'
  },
  {
    case: 'Kansas patent case · Lexos Media IP',
    when: '3 Feb 2026',
    where: 'D. Kansas · v. Overstock.com',
    sanction: '$12,000',
    blurb: 'Lawyers for patent holding company Lexos Media IP fined for filing documents with non-existent quotations and AI-generated case citations in litigation against Overstock.com.',
    url: 'https://www.damiencharlotin.com/hallucinations/'
  }
];

const SPECIALISTS = [
  { code: 'CIT', name: 'Citation Existence',          finds: 'Cases that do not exist. Resolves every cite against BAILII, Westlaw, ICLR.' },
  { code: 'SUP', name: 'Source Support',              finds: 'Real cases cited for propositions they don’t actually hold.' },
  { code: 'JUR', name: 'Jurisdiction',                finds: 'Wrong body of law for the forum.' },
  { code: 'LAW', name: 'Current Law',                 finds: 'Provisions repealed or superseded on the contract date.' },
  { code: 'CON', name: 'Internal Consistency',        finds: 'The document disagreeing with itself on a sum, date or party.' },
  { code: 'BRK', name: 'Link & Source Health',        finds: 'URLs that 404. Footnotes pointing nowhere.' },
  { code: 'SPG', name: 'Spelling, Grammar & Typos',   finds: 'Misspelled names, dates, sums — the precision bugs spellcheck misses.' },
  { code: 'CAL', name: 'Calculation Audit',           finds: 'Interest, totals, day-counts — recomputed from first principles.' },
  { code: 'PRC', name: 'Procedure & Deadline',        finds: 'CPR rules misstated. Overstated procedural consequences.' },
  { code: 'REM', name: 'Remedy Fit',                  finds: 'Remedies that don’t fit the cause of action.' }
];

/* ---------- helpers ---------- */
function SlideHead(props) {
  return React.createElement('div', { className: 'demo-card-head' }, [
    React.createElement('div', { key: 'k', className: 'kicker' }, props.kicker),
    React.createElement('h2', { key: 'h', className: 'demo-card-title' }, props.title),
    props.lead ? React.createElement('p', { key: 'l', className: 'demo-card-lead' }, props.lead) : null
  ]);
}

function Slide(props) {
  return React.createElement('section', { className: 'demo-slide', id: props.id },
    React.createElement('div', { className: 'demo-slide-card' }, props.children)
  );
}

function ReceiptCard(props) {
  const r = props.r;
  return React.createElement('a', {
    href: r.url, target: '_blank', rel: 'noreferrer',
    className: 'demo-receipt-card',
  }, [
    React.createElement('div', { key: 'top', className: 'spread', style: { gap: 8, marginBottom: 8, alignItems: 'flex-start' } }, [
      React.createElement('span', { key: 'd', className: 'mono faint', style: { fontSize: 10.5, letterSpacing: '0.04em' } }, r.when),
      React.createElement('span', { key: 's', className: 'mono', style: { fontSize: 10.5, fontWeight: 500, color: 'var(--ink)', textAlign: 'right', whiteSpace: 'nowrap' } }, r.sanction)
    ]),
    React.createElement('div', { key: 'n', style: { fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em', marginBottom: 4, lineHeight: 1.25 } }, r.case),
    React.createElement('div', { key: 'w', className: 'mono faint', style: { fontSize: 10, letterSpacing: '0.03em', marginBottom: 8 } }, r.where),
    React.createElement('p', { key: 'b', style: { fontSize: 12, lineHeight: 1.45, color: 'var(--ink-soft)', margin: 0 } }, r.blurb),
    React.createElement('div', { key: 'l', className: 'kicker', style: { marginTop: 10, color: 'var(--ink-faint)', fontSize: 9.5 } }, 'Source ↗')
  ]);
}

function StepCard(props) {
  return React.createElement('div', { className: 'demo-step-card' }, [
    React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, props.n),
    React.createElement('div', { key: 'h', style: { fontSize: 17, fontWeight: 500, marginTop: 10, letterSpacing: '-0.01em' } }, props.title),
    React.createElement('div', { key: 'b', style: { fontSize: 13, color: 'var(--ink-soft)', marginTop: 8, lineHeight: 1.5 } }, props.children)
  ]);
}

/* ---------- the page ---------- */
export function Demo(props) {
  const go = props.nav;

  return React.createElement('div', { className: 'demo-deck' }, [

    /* ============ 1 / 8 — Adrien intro ============ */
    React.createElement(Slide, { key: 's-intro', id: 'intro' }, [
      React.createElement('div', { key: 'k', className: 'kicker', style: { marginBottom: 18 } }, 'The pitch · 1 / 8'),
      React.createElement('h1', { key: 'h', style: { fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.02, marginBottom: 20, letterSpacing: '-0.02em' } }, 'Adrien Larere'),
      React.createElement('p', { key: 'b1', style: { fontSize: 20, lineHeight: 1.5, color: 'var(--ink-soft)', marginBottom: 22, maxWidth: 760 } },
        'LSE graduate · ex-PM with 10 years of experience · spent the last year building AI products · now a Forward Deployed Engineer at an AI company.'),
      React.createElement('p', { key: 'b2', className: 'faint', style: { fontSize: 14, lineHeight: 1.55, maxWidth: 760 } },
        'Scroll to walk through (1) why the problem is now a crisis, (2) how FinalGuard solves it, (3) why the pricing makes sense, and (4) how big the opportunity is.')
    ]),

    /* ============ 2 / 8 — The problem ============ */
    React.createElement(Slide, { key: 's-problem', id: 'problem' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'The problem · 2 / 8',
        title: 'AI hallucinations in legal filings are now a courtroom crisis.',
        lead: 'A legal document with one fake citation, one wrong section number, one made-up source URL can wreck a case, cost five-figure sanctions, and end careers. The next slide shows six real, documented, sanctioned incidents.'
      }),
      React.createElement('div', { key: 'scale', className: 'demo-stats-row' }, [
        React.createElement('div', { key: 'a', className: 'demo-stat' }, [
          React.createElement('div', { key: 'n', className: 'mono tnum demo-stat-n' }, '1,400+'),
          React.createElement('div', { key: 'l', className: 'demo-stat-l' }, [
            'Documented hallucination cases catalogued by ',
            React.createElement('a', { key: 'a', href: 'https://www.damiencharlotin.com/hallucinations/', target: '_blank', rel: 'noreferrer', style: { color: 'var(--ink)', textDecoration: 'underline' } }, 'Charlotin’s tracker'),
            ' as of late 2025.'
          ])
        ]),
        React.createElement('div', { key: 'b', className: 'demo-stat' }, [
          React.createElement('div', { key: 'n', className: 'mono tnum demo-stat-n' }, '2–3 / day'),
          React.createElement('div', { key: 'l', className: 'demo-stat-l' },
            'New AI-hallucination cases reach the bench every weekday. The rate climbed from "two per week" to "two or three per day" through 2025.')
        ]),
        React.createElement('div', { key: 'c', className: 'demo-stat' }, [
          React.createElement('div', { key: 'n', className: 'mono tnum demo-stat-n' }, '25+'),
          React.createElement('div', { key: 'l', className: 'demo-stat-l' },
            'Jurisdictions worldwide with at least one documented sanction. England & Wales, Scotland, Canada and Australia all on the board.')
        ])
      ])
    ]),

    /* ============ 3 / 8 — Receipts (6 most impactful) ============ */
    React.createElement(Slide, { key: 's-receipts', id: 'receipts' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'Receipts · 3 / 8',
        title: 'Six representative cases. The fines stay modest. The cost does not.',
        lead: 'Each card is a real sanction or judicial finding. Click any to open the source.'
      }),
      React.createElement('div', { key: 'g', className: 'demo-receipts-grid' },
        RECEIPTS.map(function (r) { return React.createElement(ReceiptCard, { key: r.case, r: r }); })
      )
    ]),

    /* ============ 4 / 8 — Product stages ============ */
    React.createElement(Slide, { key: 's-stages', id: 'stages' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'The solution · 4 / 8',
        title: 'Using FinalGuard, a document goes through four stages and one in-house editor.',
        lead: 'Each stage is designed so the AI can’t hallucinate the way a general LLM would. The specialists in stage 3 are each strictly scoped to one — and only one — class of mistake.'
      }),
      React.createElement('div', { key: 'g', className: 'demo-steps-grid' }, [
        React.createElement(StepCard, { key: '1', n: '01', title: 'Triage' },
          'A first AI reads the document and decides what it is — Particulars, Defence, Witness statement, Letter before action, Skeleton, Tribunal claim. The audit checklist is then specialised for that type.'),
        React.createElement(StepCard, { key: '2', n: '02', title: 'Route' },
          'A second AI breaks the document into individual claims — citations, factual assertions, quotes, calculations, procedural statements, requested remedies — and routes each to a specialist.'),
        React.createElement(StepCard, { key: '3', n: '03', title: 'Verify' },
          'Ten specialists, each tightly scoped. A citation specialist that only queries BAILII / Westlaw / ICLR cannot hallucinate — it can only return found or not-found.'),
        React.createElement(StepCard, { key: '4', n: '04', title: 'Compile + fix' },
          'A final editor AI bundles findings into one audit — on-page and as a PDF. The in-house editor lets you apply, pick or mark-reviewed each finding inline. No alt-tab.')
      ])
    ]),

    /* ============ 5 / 8 — The ten specialists ============ */
    React.createElement(Slide, { key: 's-specialists', id: 'specialists' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'The ten specialists · 5 / 8',
        title: 'Each catches exactly one failure mode.',
        lead: 'Narrow scope is the architectural trick. A specialist with one job and one knowledge source has nothing to invent.'
      }),
      React.createElement('div', { key: 'g', className: 'demo-specialists-grid' },
        SPECIALISTS.map(function (s) {
          return React.createElement('div', { key: s.code, className: 'demo-specialist-row' }, [
            React.createElement('span', { key: 'c', className: 'mono demo-specialist-code' }, s.code),
            React.createElement('div', { key: 'b', className: 'demo-specialist-body' }, [
              React.createElement('div', { key: 'n', className: 'demo-specialist-name' }, s.name),
              React.createElement('div', { key: 'f', className: 'demo-specialist-finds' }, s.finds)
            ])
          ]);
        })
      )
    ]),

    /* ============ 6 / 8 — Pricing ============ */
    React.createElement(Slide, { key: 's-pricing', id: 'pricing' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'Pricing & business model · 6 / 8',
        title: '$1 per page. $10 minimum.',
        lead: 'Running ten specialists across every page is expensive. The alternative is more expensive. Three reasons this works.'
      }),
      React.createElement('div', { key: 'g', className: 'demo-pricing-grid' }, [
        React.createElement('div', { key: 'a', className: 'demo-pricing-card' }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, '01'),
          React.createElement('div', { key: 'h', className: 'demo-pricing-h' }, 'Cheaper than the alternative.'),
          React.createElement('p', { key: 'p', className: 'demo-pricing-p' },
            'Senior associate review: £200–£400 / hour. A 50-page brief takes 4–8 hours to vet manually. That’s £800–£3,200. Our 50 pages: $50. Two orders of magnitude cheaper.')
        ]),
        React.createElement('div', { key: 'b', className: 'demo-pricing-card' }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, '02'),
          React.createElement('div', { key: 'h', className: 'demo-pricing-h' }, 'Willingness to pay is high.'),
          React.createElement('p', { key: 'p', className: 'demo-pricing-p' }, [
            'Sanctions on the previous slide run from $2.5K to $59.5K. Reputational damage is harder to price. ',
            React.createElement('a', { key: 'l', href: 'https://www.recurse.ml/', target: '_blank', rel: 'noreferrer', style: { color: 'var(--ink)', textDecoration: 'underline' } }, 'Recurse.ml'),
            ' sells AI code review at $25 / user / month on the same pitch.'
          ])
        ]),
        React.createElement('div', { key: 'c', className: 'demo-pricing-card' }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, '03'),
          React.createElement('div', { key: 'h', className: 'demo-pricing-h' }, 'Guest mode is the funnel.'),
          React.createElement('p', { key: 'p', className: 'demo-pricing-p' },
            'Lawyers sign in — credits, history, workspace. Litigants in person and small-firm solos pay as guests at +10%. Conversion happens on the second use.')
        ])
      ])
    ]),

    /* ============ 7 / 8 — Market opportunity ============ */
    React.createElement(Slide, { key: 's-market', id: 'market' }, [
      React.createElement(SlideHead, {
        key: 'h', kicker: 'Market opportunity · 7 / 8',
        title: 'Bottom-up: every US lawyer × every brief × our minimum.',
        lead: 'Forget aggregate "legal tech" forecasts. The market for FinalGuard is the literal number of legal documents written each year — and we charge per document.'
      }),
      React.createElement('div', { key: 'g', className: 'demo-market-grid' }, [
        React.createElement('div', { key: 'a', className: 'demo-market-card' }, [
          React.createElement('div', { key: 'k', className: 'kicker demo-market-k' }, 'Supply'),
          React.createElement('div', { key: 'n', className: 'mono tnum demo-market-n' }, '1.3M'),
          React.createElement('div', { key: 'l', className: 'demo-market-l' }, 'active US lawyers (ABA). The bench from which our customers come.')
        ]),
        React.createElement('div', { key: 'b', className: 'demo-market-card' }, [
          React.createElement('div', { key: 'k', className: 'kicker demo-market-k' }, 'Volume'),
          React.createElement('div', { key: 'n', className: 'mono tnum demo-market-n' }, '65M'),
          React.createElement('div', { key: 'l', className: 'demo-market-l' }, 'legal documents per year if each lawyer writes ~50 briefs, letters and motions. Conservative.')
        ]),
        React.createElement('div', { key: 'c', className: 'demo-market-card' }, [
          React.createElement('div', { key: 'k', className: 'kicker demo-market-k' }, 'TAM'),
          React.createElement('div', { key: 'n', className: 'mono tnum demo-market-n' }, '$650M'),
          React.createElement('div', { key: 'l', className: 'demo-market-l' }, 'annual US market at our $10 minimum per document. US lawyers only.')
        ]),
        React.createElement('div', { key: 'd', className: 'demo-market-card demo-market-card--hero' }, [
          React.createElement('div', { key: 'k', className: 'kicker demo-market-k' }, 'Our slice · 10%'),
          React.createElement('div', { key: 'n', className: 'mono tnum demo-market-n' }, '$65M ARR'),
          React.createElement('div', { key: 'l', className: 'demo-market-l demo-market-l--hero' }, 'at modest 10% market capture. A 9-figure venture outcome — before pro se litigants, UK, EU and corporate compliance.')
        ])
      ])
    ]),

    /* ============ 8 / 8 — CTAs ============ */
    React.createElement(Slide, { key: 's-cta', id: 'cta' }, [
      React.createElement('div', { key: 'k', className: 'kicker', style: { marginBottom: 16 } }, 'Try it · 8 / 8'),
      React.createElement('h2', { key: 'h', className: 'demo-card-title', style: { marginBottom: 16 } }, 'See FinalGuard run on a real document.'),
      React.createElement('p', { key: 'p', style: { fontSize: 17, color: 'var(--ink-soft)', lineHeight: 1.5, marginBottom: 28, maxWidth: 640 } },
        'Run a check on a draft of your own, or open the sample report to see exactly what FinalGuard catches in a real (synthetic) legal document.'),
      React.createElement('div', { key: 'b', className: 'row', style: { gap: 12, flexWrap: 'wrap' } }, [
        React.createElement('button', { key: 'r', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'Run a check', React.createElement(Arrow, null)),
        React.createElement('button', { key: 's', className: 'btn btn-ghost btn-lg', onClick: function () { go('samplereport'); } }, 'View sample report')
      ])
    ])
  ]);
}
