'use client';
/* FinalGuard — Exported PDF (rendered as an on-screen document preview, printable) */

import React from 'react';
import { Page, StatusBadge, LogoMark } from '../shared';
import { TIER_ORDER, tierOf } from '@/lib/dataAudit';
import { useApp } from '@/lib/appState';
import { activeReport } from '@/lib/activeReport';

function PdfMeta(props) {
  return React.createElement('div', { className: 'row', style: { gap: 0, flexWrap: 'wrap' } }, props.items.map(function (it, i) {
    return React.createElement('div', { key: i, style: { paddingRight: 28, marginRight: 28, borderRight: i < props.items.length - 1 ? '1px solid #ddd' : 'none', marginBottom: 8 } }, [
      React.createElement('div', { key: 'l', className: 'kicker', style: { letterSpacing: '0.08em', color: '#999' } }, it.l),
      React.createElement('div', { key: 'v', style: { fontSize: 14, marginTop: 5, fontWeight: 500 } }, it.v)
    ]);
  }));
}

function PdfBlock(title, children) {
  return React.createElement('div', { key: title, className: 'pdf-section' }, [
    React.createElement('h2', { key: 'h', className: 'pdf-h' }, title),
    React.createElement('div', { key: 'b', style: { marginTop: 14 } }, children)
  ]);
}

export function PdfExport(props) {
  const go = props.nav;
  const { reportSource } = useApp();
  const { CLAIMS, SUMMARY, DOC, refOf } = activeReport(reportSource);
  const backRoute = reportSource === 'report' ? 'report' : 'samplereport';
  const claims = CLAIMS.slice().sort(function (a, b) {
    return TIER_ORDER[tierOf(b.status)] - TIER_ORDER[tierOf(a.status)];
  });
  const highRisk = claims.filter(function (c) { return TIER_ORDER[tierOf(c.status)] >= 3; });
  const humanItems = claims.filter(function (c) { return c.human; });
  const rewrites = claims.filter(function (c) { return c.fix && c.fix !== '—'; });

  return React.createElement(Page, { style: { maxWidth: 1120, margin: '0 auto', padding: '24px 28px 90px' } }, [

    React.createElement('div', { key: 'bar', className: 'glass-strong glass print-hide', style: { padding: '14px 20px', marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 } }, [
      React.createElement('div', { key: 'l', className: 'row', style: { gap: 14 } }, [
        React.createElement('span', { key: 'c', className: 'kicker', style: { cursor: 'pointer' }, onClick: function () { go(backRoute); } }, '← Back to report'),
        React.createElement('span', { key: 't', className: 'muted', style: { fontSize: 13 } }, 'Exported PDF preview')
      ]),
      React.createElement('div', { key: 'r', className: 'row', style: { gap: 8 } }, [
        React.createElement('button', { key: 'p', className: 'btn btn-primary btn-sm', onClick: function () { window.print(); } }, 'Print / Save PDF'),
        React.createElement('button', { key: 'd', className: 'btn btn-ghost btn-sm', onClick: function () { window.print(); } }, 'Download')
      ])
    ]),

    React.createElement('div', { key: 'paper', className: 'pdf-paper' }, [

      React.createElement('div', { key: 'head', className: 'pdf-head' }, [
        React.createElement('div', { key: 'l', className: 'row', style: { gap: 10 } }, [
          React.createElement('span', { key: 'm', style: { width: 28, height: 28 } }, React.createElement(LogoMark, { size: 28 })),
          React.createElement('span', { key: 'w', style: { fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' } }, 'FinalGuard')
        ]),
        React.createElement('div', { key: 'r', className: 'mono', style: { fontSize: 11, color: '#999', textAlign: 'right' } }, ['Verification audit', React.createElement('br', { key: 'b' }), 'Ref FG-2026-0530-PC'])
      ]),

      React.createElement('div', { key: 'title', style: { marginTop: 32 } }, [
        React.createElement('div', { key: 'k', className: 'kicker', style: { color: '#999' } }, 'Document verification audit'),
        React.createElement('h1', { key: 'h', style: { fontSize: 32, marginTop: 12 } }, DOC.title),
      ]),

      React.createElement('div', { key: 'meta', style: { marginTop: 24, paddingTop: 22, borderTop: '2px solid #16140f' } },
        React.createElement(PdfMeta, { items: [
          { l: 'Document type', v: DOC.meta.type },
          { l: 'Jurisdiction', v: DOC.meta.jurisdiction },
          { l: 'Intended use', v: DOC.meta.use },
          { l: 'Uploaded by', v: 'A. Larere' },
          { l: 'Date', v: '30 May 2026' }
        ] })),

      React.createElement('div', { key: 'overall', className: 'pdf-section', style: { marginTop: 30 } }, [
        React.createElement('div', { key: 'st', className: 'row', style: { gap: 14, marginBottom: 16 } }, [
          React.createElement('span', { key: 'l', className: 'pdf-h' }, 'Overall status'),
          React.createElement(StatusBadge, { key: 'b', label: 'Review needed', tier: 'high' })
        ]),
        React.createElement('p', { key: 'p', style: { fontSize: 14.5, lineHeight: 1.6, color: '#333', maxWidth: 720 } },
          'FinalGuard checked ' + SUMMARY.claimsChecked + ' claims across ' + SUMMARY.sections + ' sections. ' + SUMMARY.verified + ' are verified or evidence-backed. ' + (SUMMARY.unsupported + SUMMARY.partial) + ' carry high or critical risk, including findings on citations, internal consistency, jurisdiction framing, calculation accuracy and broken sources. This report sets out each finding with a suggested remedy. It reports evidence and risk only and does not certify the document as legally safe.')
      ]),

      React.createElement('div', { key: 'stats', className: 'pdf-stats' }, [
        [SUMMARY.claimsChecked, 'Claims checked'],
        [SUMMARY.verified, 'Verified'],
        [SUMMARY.partial, 'Partial'],
        [SUMMARY.unsupported, 'Unsupported'],
        [SUMMARY.citationRisks, 'Risky citations'],
        [SUMMARY.brokenLinks, 'Broken links'],
        [SUMMARY.humanReview, 'Human review']
      ].map(function (s, i) {
        return React.createElement('div', { key: i, className: 'pdf-stat' }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 24, fontWeight: 500 } }, s[0]),
          React.createElement('div', { key: 'l', style: { fontSize: 10.5, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 } }, s[1])
        ]);
      })),

      PdfBlock('1 · High-risk findings', highRisk.map(function (c) {
        return React.createElement('div', { key: c.id, className: 'pdf-finding' }, [
          React.createElement('div', { key: 'h', className: 'spread', style: { alignItems: 'flex-start', gap: 14 } }, [
            React.createElement('div', { key: 'l', style: { flex: 1 } }, [
              React.createElement('span', { key: 'id', className: 'mono', style: { fontSize: 11, color: '#999' } }, refOf(c.id) + ' · ' + c.type),
              React.createElement('div', { key: 't', style: { fontSize: 14, fontWeight: 500, marginTop: 4, lineHeight: 1.4 } }, '“' + c.text + '”')
            ]),
            React.createElement(StatusBadge, { key: 'b', statusKey: c.status })
          ]),
          React.createElement('div', { key: 'd', style: { fontSize: 13, color: '#444', marginTop: 8, lineHeight: 1.5 } }, [
            React.createElement('b', { key: 'i' }, 'Issue. '), c.issue, '. ',
            c.fix && c.fix !== '—' ? React.createElement('span', { key: 'f' }, React.createElement('b', null, 'Fix. '), c.fix) : null
          ])
        ]);
      })),

      PdfBlock('2 · Claim-by-claim audit', [
        React.createElement('div', { key: 'tbl', className: 'pdf-table' }, [
          React.createElement('div', { key: 'h', className: 'pdf-trow pdf-thead' }, [
            React.createElement('span', { key: 1 }, 'Claim'), React.createElement('span', { key: 2 }, 'Type'), React.createElement('span', { key: 3 }, 'Status'), React.createElement('span', { key: 4 }, 'Reference')
          ]),
          claims.map(function (c) {
            return React.createElement('div', { key: c.id, className: 'pdf-trow' }, [
              React.createElement('span', { key: 1, style: { fontSize: 12 } }, '“' + c.text + '”'),
              React.createElement('span', { key: 2, style: { fontSize: 12, color: '#555' } }, c.type),
              React.createElement('span', { key: 3 }, React.createElement(StatusBadge, { statusKey: c.status })),
              React.createElement('span', { key: 4, className: 'mono', style: { fontSize: 11, color: '#555' } }, refOf(c.id))
            ]);
          })
        ])
      ]),

      PdfBlock('3 · Broken links & missing sources', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list' }, [
          React.createElement('li', { key: 1 }, 'northwall-freight.co.uk/tariff-2023 — returns 404, no archived copy (' + refOf('C-10') + ').'),
          React.createElement('li', { key: 2 }, 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm) — citation does not exist in any reporter (' + refOf('C-04') + ').')
        ])
      ]),

      PdfBlock('4 · Missing-evidence checklist', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list pdf-check' }, [
          'Proof of service for two of the three pleaded notices of default.',
          'A loss calculation reconciling the £148,500 and £184,500 figures.',
          'Witness statement supporting the 11 instances of late delivery.'
        ].map(function (t, i) { return React.createElement('li', { key: i }, t); }))
      ]),

      PdfBlock('5 · Suggested rewrites', rewrites.map(function (c) {
        return React.createElement('div', { key: c.id, className: 'pdf-finding' }, [
          React.createElement('div', { key: 'id', className: 'mono', style: { fontSize: 11, color: '#999' } }, refOf(c.id)),
          React.createElement('div', { key: 'o', style: { fontSize: 13, marginTop: 4, color: '#777', textDecoration: 'line-through' } }, '“' + c.text + '”'),
          React.createElement('div', { key: 'n', style: { fontSize: 13, marginTop: 6, lineHeight: 1.5 } }, c.fix)
        ]);
      })),

      PdfBlock('6 · Human-review checklist', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list pdf-check' }, humanItems.map(function (c) {
          return React.createElement('li', { key: c.id }, refOf(c.id) + ' — ' + c.issue + '.');
        }))
      ]),

      React.createElement('div', { key: 'foot', className: 'pdf-foot' },
        'FinalGuard reports support, evidence and risk. It does not certify a document as legally safe or guaranteed correct, and is not a substitute for a lawyer’s judgement. · Generated 30 May 2026 · Ref FG-2026-0530-PC')
    ])
  ]);
}
