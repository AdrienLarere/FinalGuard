/* global React, Page, StatusBadge, SeverityIcon, claimById, tierOf */
/* FinalGuard — Exported PDF (rendered as an on-screen document preview, printable) */

function PdfMeta(props) {
  return React.createElement('div', { className: 'row', style: { gap: 0, flexWrap: 'wrap' } }, props.items.map(function (it, i) {
    return React.createElement('div', { key: i, style: { paddingRight: 28, marginRight: 28, borderRight: i < props.items.length - 1 ? '1px solid #ddd' : 'none', marginBottom: 8 } }, [
      React.createElement('div', { key: 'l', className: 'kicker', style: { letterSpacing: '0.08em', color: '#999' } }, it.l),
      React.createElement('div', { key: 'v', style: { fontSize: 14, marginTop: 5, fontWeight: 500 } }, it.v)
    ]);
  }));
}

function PdfExport(props) {
  const go = props.nav;
  const S = window.FG_SUMMARY;
  const claims = window.FG_CLAIMS.slice().sort(function (a, b) {
    return window.TIER_ORDER[tierOf(b.status)] - window.TIER_ORDER[tierOf(a.status)];
  });
  const highRisk = claims.filter(function (c) { return window.TIER_ORDER[tierOf(c.status)] >= 3; });
  const brokenSources = claims.filter(function (c) { return tierOf(c.status) === 'critical' && (c.type === 'Citation'); });
  const humanItems = claims.filter(function (c) { return c.human; });
  const rewrites = claims.filter(function (c) { return c.fix && c.fix !== '—'; });

  return React.createElement(Page, { style: { maxWidth: 1120, margin: '0 auto', padding: '24px 28px 90px' } }, [

    // toolbar (screen only)
    React.createElement('div', { key: 'bar', className: 'glass-strong glass print-hide', style: { padding: '14px 20px', marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 } }, [
      React.createElement('div', { key: 'l', className: 'row', style: { gap: 14 } }, [
        React.createElement('span', { key: 'c', className: 'kicker', style: { cursor: 'pointer' }, onClick: function () { go('results'); } }, '← Back to report'),
        React.createElement('span', { key: 't', className: 'muted', style: { fontSize: 13 } }, 'Exported PDF preview')
      ]),
      React.createElement('div', { key: 'r', className: 'row', style: { gap: 8 } }, [
        React.createElement('button', { key: 'p', className: 'btn btn-primary btn-sm', onClick: function () { window.print(); } }, 'Print / Save PDF'),
        React.createElement('button', { key: 'd', className: 'btn btn-ghost btn-sm', onClick: function () { window.print(); } }, 'Download')
      ])
    ]),

    // the paper
    React.createElement('div', { key: 'paper', className: 'pdf-paper' }, [

      // letterhead
      React.createElement('div', { key: 'head', className: 'pdf-head' }, [
        React.createElement('div', { key: 'l', className: 'row', style: { gap: 10 } }, [
          React.createElement('span', { key: 'm', style: { width: 28, height: 28 } }, React.createElement(window.LogoMark, { size: 28 })),
          React.createElement('span', { key: 'w', style: { fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' } }, 'FinalGuard')
        ]),
        React.createElement('div', { key: 'r', className: 'mono', style: { fontSize: 11, color: '#999', textAlign: 'right' } }, ['Verification audit', React.createElement('br', { key: 'b' }), 'Ref FG-2026-0530-PC'])
      ]),

      React.createElement('div', { key: 'title', style: { marginTop: 32 } }, [
        React.createElement('div', { key: 'k', className: 'kicker', style: { color: '#999' } }, 'Document verification audit'),
        React.createElement('h1', { key: 'h', style: { fontSize: 32, marginTop: 12 } }, 'Draft Particulars of Claim'),
      ]),

      React.createElement('div', { key: 'meta', style: { marginTop: 24, paddingTop: 22, borderTop: '2px solid #16140f' } },
        React.createElement(PdfMeta, { items: [
          { l: 'Document type', v: 'Particulars of claim' },
          { l: 'Jurisdiction', v: 'England & Wales' },
          { l: 'Intended use', v: 'File with court' },
          { l: 'Uploaded by', v: 'R. Adeyemi' },
          { l: 'Date', v: '30 May 2026' }
        ] })),

      // overall + exec summary
      React.createElement('div', { key: 'overall', className: 'pdf-section', style: { marginTop: 30 } }, [
        React.createElement('div', { key: 'st', className: 'row', style: { gap: 14, marginBottom: 16 } }, [
          React.createElement('span', { key: 'l', className: 'pdf-h' }, 'Overall status'),
          React.createElement(StatusBadge, { key: 'b', label: 'Review needed', tier: 'high' })
        ]),
        React.createElement('p', { key: 'p', style: { fontSize: 14.5, lineHeight: 1.6, color: '#333', maxWidth: 720 } },
          'FinalGuard checked 84 claims across 7 sections. 51 are verified or evidence-backed. 9 carry high or critical risk, including one citation that does not exist, a real authority cited for a proposition it does not support, an internal contradiction in the sum claimed, and two sources that no longer resolve. This report sets out each finding with a suggested remedy. It reports evidence and risk only and does not certify the document as legally safe.')
      ]),

      // stat grid
      React.createElement('div', { key: 'stats', className: 'pdf-stats' }, [
        ['84', 'Claims checked'], ['51', 'Verified'], ['12', 'Partial'], ['9', 'Unsupported'], ['3', 'Risky citations'], ['2', 'Broken links'], ['6', 'Human review']
      ].map(function (s, i) {
        return React.createElement('div', { key: i, className: 'pdf-stat' }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 24, fontWeight: 500 } }, s[0]),
          React.createElement('div', { key: 'l', style: { fontSize: 10.5, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 } }, s[1])
        ]);
      })),

      // high-risk findings
      PdfBlock('1 · High-risk findings', highRisk.map(function (c, i) {
        return React.createElement('div', { key: c.id, className: 'pdf-finding' }, [
          React.createElement('div', { key: 'h', className: 'spread', style: { alignItems: 'flex-start', gap: 14 } }, [
            React.createElement('div', { key: 'l', style: { flex: 1 } }, [
              React.createElement('span', { key: 'id', className: 'mono', style: { fontSize: 11, color: '#999' } }, c.id + ' · ' + c.type),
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

      // full audit table
      PdfBlock('2 · Claim-by-claim audit', [
        React.createElement('div', { key: 'tbl', className: 'pdf-table' }, [
          React.createElement('div', { key: 'h', className: 'pdf-trow pdf-thead' }, [
            React.createElement('span', { key: 1 }, 'Claim'), React.createElement('span', { key: 2 }, 'Type'), React.createElement('span', { key: 3 }, 'Status'), React.createElement('span', { key: 4 }, 'Agent')
          ]),
          claims.map(function (c) {
            return React.createElement('div', { key: c.id, className: 'pdf-trow' }, [
              React.createElement('span', { key: 1, style: { fontSize: 12 } }, '“' + c.text + '”'),
              React.createElement('span', { key: 2, style: { fontSize: 12, color: '#555' } }, c.type),
              React.createElement('span', { key: 3 }, React.createElement(StatusBadge, { statusKey: c.status })),
              React.createElement('span', { key: 4, className: 'mono', style: { fontSize: 11, color: '#555' } }, c.agent)
            ]);
          })
        ])
      ]),

      // broken links / missing sources
      PdfBlock('3 · Broken links & missing sources', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list' }, [
          React.createElement('li', { key: 1 }, 'northwall-freight.co.uk/tariff-2023 — returns 404, no archived copy (C-10).'),
          React.createElement('li', { key: 2 }, 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm) — citation does not exist in any reporter (C-04).')
        ])
      ]),

      // missing evidence
      PdfBlock('4 · Missing-evidence checklist', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list pdf-check' }, [
          'Proof of service for two of the three pleaded notices of default.',
          'A loss calculation reconciling the £148,500 and £184,500 figures.',
          'Witness statement supporting the 11 instances of late delivery.'
        ].map(function (t, i) { return React.createElement('li', { key: i }, t); }))
      ]),

      // suggested rewrites
      PdfBlock('5 · Suggested rewrites', rewrites.map(function (c) {
        return React.createElement('div', { key: c.id, className: 'pdf-finding' }, [
          React.createElement('div', { key: 'id', className: 'mono', style: { fontSize: 11, color: '#999' } }, c.id),
          React.createElement('div', { key: 'o', style: { fontSize: 13, marginTop: 4, color: '#777', textDecoration: 'line-through' } }, '“' + c.text + '”'),
          React.createElement('div', { key: 'n', style: { fontSize: 13, marginTop: 6, lineHeight: 1.5 } }, c.fix)
        ]);
      })),

      // human review
      PdfBlock('6 · Human-review checklist', [
        React.createElement('ul', { key: 'ul', className: 'pdf-list pdf-check' }, humanItems.map(function (c) {
          return React.createElement('li', { key: c.id }, c.id + ' — ' + c.issue + '.');
        }))
      ]),

      // run log
      PdfBlock('7 · Agent run log', [
        React.createElement('div', { key: 'log', className: 'pdf-log' }, window.FG_ROUTED.map(function (a) {
          const agent = window.FG_AGENT_BY_CODE[a.code];
          return React.createElement('div', { key: a.code, className: 'pdf-log-row' }, [
            React.createElement('span', { key: 'c', className: 'mono', style: { color: '#999' } }, agent.code),
            React.createElement('span', { key: 'n' }, agent.name),
            React.createElement('span', { key: 'd', className: 'mono', style: { color: '#999' } }, (a.dur / 1000).toFixed(1) + 's'),
            React.createElement('span', { key: 's', className: 'mono', style: { color: '#999', textAlign: 'right' } }, 'OK')
          ]);
        }).concat([
          React.createElement('div', { key: 'edt', className: 'pdf-log-row' }, [React.createElement('span', { key: 1, className: 'mono', style: { color: '#999' } }, 'EDT'), React.createElement('span', { key: 2 }, 'Editor'), React.createElement('span', { key: 3, className: 'mono', style: { color: '#999' } }, '1.7s'), React.createElement('span', { key: 4, className: 'mono', style: { color: '#999', textAlign: 'right' } }, 'OK')]),
          React.createElement('div', { key: 'grd', className: 'pdf-log-row' }, [React.createElement('span', { key: 1, className: 'mono', style: { color: '#999' } }, 'GRD'), React.createElement('span', { key: 2 }, 'Final Source & Link Review'), React.createElement('span', { key: 3, className: 'mono', style: { color: '#999' } }, '1.7s'), React.createElement('span', { key: 4, className: 'mono', style: { color: '#999', textAlign: 'right' } }, 'PASS')])
        ]))
      ]),

      React.createElement('div', { key: 'foot', className: 'pdf-foot' },
        'FinalGuard reports support, evidence and risk. It does not certify a document as legally safe or guaranteed correct, and is not a substitute for a lawyer’s judgement. · Generated 30 May 2026 · Ref FG-2026-0530-PC')
    ])
  ]);
}

function PdfBlock(title, children) {
  return React.createElement('div', { key: title, className: 'pdf-section' }, [
    React.createElement('h2', { key: 'h', className: 'pdf-h' }, title),
    React.createElement('div', { key: 'b', style: { marginTop: 14 } }, children)
  ]);
}

window.PdfExport = PdfExport;
