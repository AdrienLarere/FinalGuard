'use client';
/* FinalGuard — Results / Audit */

import React from 'react';
import { Page, StatusBadge, SeverityIcon } from '../shared';
import { Drawer } from '../Drawer';
import { DemoBanner } from '../DemoBanner';
import { TIER_ORDER, tierOf } from '@/lib/dataAudit';
import { ROUTED, AGENT_BY_CODE } from '@/lib/data';
import { useApp } from '@/lib/appState';
import { activeReport } from '@/lib/activeReport';

function Legend() {
  const items = [
    { tier: 'verified', l: 'Verified' },
    { tier: 'low', l: 'Minor' },
    { tier: 'medium', l: 'Needs review' },
    { tier: 'high', l: 'High risk' },
    { tier: 'critical', l: 'Critical' }
  ];
  return React.createElement('div', { className: 'row', style: { gap: 16, flexWrap: 'wrap' } }, items.map(function (it) {
    return React.createElement('span', { key: it.tier, className: 'row', style: { gap: 7, fontSize: 12, color: 'var(--ink-soft)' } }, [
      React.createElement('span', { key: 's', className: 'cl cl-' + it.tier, style: { width: 22, height: 14, borderRadius: 2, display: 'inline-block', cursor: 'default' } }),
      React.createElement('span', { key: 'l' }, it.l)
    ]);
  }));
}

function DocViewer(props) {
  const doc = props.doc;
  const claimById = props.claimById;
  function renderPart(part, k) {
    if (typeof part === 'string') return part;
    const c = claimById(part.c);
    const tier = c ? tierOf(c.status) : 'low';
    return React.createElement('span', {
      key: k,
      className: 'cl cl-' + tier,
      onClick: function () { props.onOpen({ type: 'issue', id: part.c }); }
    }, part.t);
  }
  function renderBlock(block, i) {
    if (block && block.kind === 'table') {
      return React.createElement('div', { key: i, className: 'doc-table-wrap' }, [
        block.caption ? React.createElement('div', { key: 'c', className: 'kicker', style: { marginBottom: 8 } }, block.caption) : null,
        React.createElement('table', { key: 't', className: 'doc-table' }, [
          React.createElement('thead', { key: 'h' }, React.createElement('tr', null,
            block.cols.map(function (col, ci) { return React.createElement('th', { key: ci }, col); }))),
          React.createElement('tbody', { key: 'b' }, block.rows.map(function (row, ri) {
            return React.createElement('tr', { key: ri }, row.map(function (cell, ci) {
              return React.createElement('td', { key: ci }, cell);
            }));
          }))
        ])
      ]);
    }
    return React.createElement('p', { key: i }, block.map(function (part, k) { return renderPart(part, k); }));
  }
  return React.createElement('div', { className: 'doc-view' }, [
    React.createElement('div', { key: 'hd', style: { marginBottom: 18 } }, [
      React.createElement('div', { key: 'c', className: 'mono faint', style: { fontSize: 11.5, letterSpacing: '.04em' } }, doc.court),
      doc.claimNo ? React.createElement('div', { key: 'n', className: 'mono faint', style: { fontSize: 11.5, letterSpacing: '.04em', marginTop: 4 } }, doc.claimNo) : null,
      React.createElement('div', { key: 'p', style: { fontSize: 13, fontWeight: 500, marginTop: 8, lineHeight: 1.5 } }, doc.parties)
    ]),
    React.createElement('hr', { key: 'r', className: 'rule', style: { marginBottom: 4 } }),
    doc.sections.map(function (s) {
      return React.createElement('div', { key: s.id }, [
        React.createElement('h4', { key: 'h' }, s.title),
        s.paras.map(function (p, i) { return renderBlock(p, i); })
      ]);
    })
  ]);
}

function AuditTable(props) {
  const claims = props.claims.slice().sort(function (a, b) {
    return TIER_ORDER[tierOf(b.status)] - TIER_ORDER[tierOf(a.status)];
  });
  return React.createElement('div', null, [
    React.createElement('div', { key: 'h', className: 'audit-row audit-head' }, [
      React.createElement('span', { key: 1 }, 'Claim'),
      React.createElement('span', { key: 2, className: 'hide-sm' }, 'Type'),
      React.createElement('span', { key: 3 }, 'Status'),
      React.createElement('span', { key: 4, className: 'hide-sm' }, 'Agent'),
      React.createElement('span', { key: 5, className: 'hide-sm' }, 'Issue · suggested fix')
    ]),
    claims.map(function (c) {
      const agent = AGENT_BY_CODE[c.agent];
      return React.createElement('div', { key: c.id, className: 'audit-row audit-body', onClick: function () { props.onOpen({ type: 'issue', id: c.id }); } }, [
        React.createElement('span', { key: 1, className: 'stack', style: { gap: 4 } }, [
          React.createElement('span', { key: 'id', className: 'mono faint', style: { fontSize: 11 } }, c.id),
          React.createElement('span', { key: 't', style: { fontSize: 13.5, lineHeight: 1.4 } }, '“' + c.text + '”')
        ]),
        React.createElement('span', { key: 2, className: 'hide-sm muted', style: { fontSize: 13 } }, c.type),
        React.createElement('span', { key: 3 }, React.createElement(StatusBadge, { statusKey: c.status })),
        React.createElement('span', { key: 4, className: 'hide-sm mono', style: { fontSize: 11.5, color: 'var(--ink-soft)' } }, agent ? agent.code : c.agent),
        React.createElement('span', { key: 5, className: 'hide-sm', style: { fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.45 } },
          c.issue + (c.fix && c.fix !== '—' ? ' — ' + c.fix : ''))
      ]);
    })
  ]);
}

function ExportBtn(props) {
  return React.createElement('button', { className: 'btn btn-ghost btn-sm', onClick: props.onClick }, props.children);
}

export function Results(props) {
  const go = props.nav;
  const { authed, reportSource, setReportSource } = useApp();
  const incomingSource = props.source || 'sample';
  React.useEffect(function () {
    if (reportSource !== incomingSource) setReportSource(incomingSource);
  }, [incomingSource, reportSource, setReportSource]);
  const data = activeReport(incomingSource);
  const DOC = data.DOC;
  const CLAIMS = data.CLAIMS;
  const S = data.SUMMARY;
  const CATEGORIES = data.CATEGORIES;
  const claimById = data.claimById;
  const [view, setView] = React.useState('table');
  const [drawer, setDrawer] = React.useState(null);
  const [savedNote, setSavedNote] = React.useState('');

  function note(t) { setSavedNote(t); setTimeout(function () { setSavedNote(''); }, 1800); }

  const summaryStats = [
    { v: S.claimsChecked, l: 'Claims checked' },
    { v: S.verified, l: 'Verified' },
    { v: S.partial, l: 'Partially supported' },
    { v: S.unsupported, l: 'Unsupported' },
    { v: S.citationRisks, l: 'Risky citations' },
    { v: S.brokenLinks, l: 'Broken links' },
    { v: S.humanReview, l: 'Human review' }
  ];

  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '32px 28px 90px' } }, [
    incomingSource === 'sample' ? React.createElement(DemoBanner, { key: 'demo', text: 'TEST DATA' }) : null,
    React.createElement(Drawer, {
      key: 'dr', view: drawer,
      onClose: function () { setDrawer(null); }, onNavigate: setDrawer,
      onOpenEditor: function () { setDrawer(null); go('editor'); }
    }),

    savedNote ? React.createElement('div', { key: 'note', className: 'glass', style: { position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 70, padding: '12px 20px', fontSize: 13.5 } }, savedNote) : null,

    React.createElement('div', { key: 'head', className: 'spread', style: { alignItems: 'flex-start', flexWrap: 'wrap', gap: 18, marginBottom: 18 } }, [
      React.createElement('div', { key: 'l' }, [
        React.createElement('div', { key: 'b', className: 'row', style: { gap: 12 } }, [
          React.createElement('span', { key: 'crumb', className: 'kicker', style: { cursor: 'pointer' }, onClick: function () { go('dashboard'); } }, '← Dashboard'),
        ]),
        React.createElement('h1', { key: 'h', style: { fontSize: 36, marginTop: 14 } }, DOC.title),
        React.createElement('div', { key: 'm', className: 'row', style: { gap: 8, marginTop: 12, flexWrap: 'wrap' } }, [
          React.createElement('span', { key: 's', className: 'chip' }, DOC.meta.type),
          React.createElement('span', { key: 'j', className: 'chip' }, DOC.meta.jurisdiction),
          React.createElement('span', { key: 'u', className: 'chip' }, DOC.meta.use)
        ])
      ]),
      React.createElement('div', { key: 'r', className: 'stack', style: { gap: 12, alignItems: 'flex-end' } }, [
        React.createElement(StatusBadge, { key: 'ov', label: 'Review needed', tier: 'high' }),
        React.createElement('div', { key: 'ex', className: 'row', style: { gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' } }, [
          authed ? React.createElement('button', { key: 'ed', className: 'btn btn-primary btn-sm', onClick: function () { go('editor'); } }, 'Open in editor') : null,
          React.createElement('button', { key: 'p', className: 'btn btn-ghost btn-sm', onClick: function () { go('pdf'); } }, 'Export PDF report'),
          React.createElement(ExportBtn, { key: 'c', onClick: function () { note('Report summary copied to clipboard.'); } }, 'Copy summary'),
          React.createElement(ExportBtn, { key: 's', onClick: function () { note('Saved to workspace.'); } }, 'Save')
        ])
      ])
    ]),

    React.createElement('div', { key: 'sum', className: 'glass-solid glass', style: { padding: '24px 30px', marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 14 } },
      summaryStats.map(function (s) {
        return React.createElement('div', { key: s.l, className: 'stack', style: { gap: 6 } }, [
          React.createElement('span', { key: 'n', className: 'mono tnum', style: { fontSize: 30, fontWeight: 500, lineHeight: 1 } }, s.v),
          React.createElement('span', { key: 'l', className: 'kicker', style: { letterSpacing: '0.06em' } }, s.l)
        ]);
      })),

    React.createElement('div', { key: 'cats', style: { marginBottom: 16 } }, [
      React.createElement('div', { key: 'k', className: 'kicker', style: { marginBottom: 12 } }, 'Risk categories'),
      React.createElement('div', { key: 'g', className: 'cat-grid' }, CATEGORIES.map(function (cat) {
        return React.createElement('button', {
          key: cat.key, className: 'cat-card',
          onClick: function () { setDrawer({ type: 'agent', id: cat.agent }); }
        }, [
          React.createElement('div', { key: 't', className: 'spread' }, [
            React.createElement('span', { key: 'c', className: 'cat-count tnum' }, cat.count),
            React.createElement('span', { key: 'i', style: { display: 'inline-flex', width: 24, height: 24, border: '1px solid var(--hair)', borderRadius: 4, alignItems: 'center', justifyContent: 'center' } }, React.createElement(SeverityIcon, { tier: 'medium', size: 12 }))
          ]),
          React.createElement('span', { key: 'l', className: 'cat-label' }, cat.label)
        ]);
      }))
    ]),

    React.createElement('div', { key: 'main', className: 'glass-solid glass', style: { padding: '22px 26px' } }, [
      React.createElement('div', { key: 'bar', className: 'spread', style: { marginBottom: 18, flexWrap: 'wrap', gap: 14 } }, [
        React.createElement('div', { key: 'seg', className: 'seg' }, [
          React.createElement('button', { key: 't', className: view === 'table' ? 'on' : '', onClick: function () { setView('table'); } }, 'Claim audit table'),
          React.createElement('button', { key: 'd', className: view === 'document' ? 'on' : '', onClick: function () { setView('document'); } }, 'Document viewer')
        ]),
        view === 'document' ? React.createElement(Legend, { key: 'leg' }) : React.createElement('span', { key: 'h', className: 'faint', style: { fontSize: 12.5 } }, 'Sorted by severity · click any row for the full sub-report')
      ]),
      React.createElement('hr', { key: 'r', className: 'rule', style: { marginBottom: view === 'document' ? 22 : 0 } }),
      view === 'document'
        ? React.createElement('div', { key: 'dv', style: { maxWidth: 760 } }, React.createElement(DocViewer, { doc: DOC, claimById: claimById, onOpen: setDrawer }))
        : React.createElement(AuditTable, { key: 'at', claims: CLAIMS, onOpen: setDrawer })
    ]),

    React.createElement('div', { key: 'subs', className: 'glass-strong glass', style: { padding: '22px 26px', marginTop: 16 } }, [
      React.createElement('div', { key: 'k', className: 'spread', style: { marginBottom: 14 } }, [
        React.createElement('span', { key: 'l', className: 'kicker' }, 'Every sub-report'),
        React.createElement('span', { key: 'r', className: 'faint', style: { fontSize: 12.5 } }, 'Open any specialist’s standalone findings')
      ]),
      React.createElement('div', { key: 'chips', className: 'row', style: { gap: 8, flexWrap: 'wrap' } }, ROUTED.map(function (a) {
        const agent = AGENT_BY_CODE[a.code];
        return React.createElement('button', {
          key: a.code,
          className: 'chip',
          style: { cursor: 'pointer', padding: '7px 12px', fontSize: 12 },
          onClick: function () { setDrawer({ type: 'agent', id: a.code }); }
        }, React.createElement('b', { style: { fontWeight: 600 } }, agent.code), agent.name);
      }))
    ]),

    React.createElement('p', { key: 'disc', className: 'faint', style: { fontSize: 12, marginTop: 18, textAlign: 'center', maxWidth: 620, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.5 } },
      'FinalGuard reports support, evidence and risk. It does not certify a document as legally safe or guaranteed correct — it is the final check before you file.')
  ]);
}
