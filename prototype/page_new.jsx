/* global React, Page, Drawer, Stat, Arrow, SeverityIcon, StatusBadge */
/* FinalGuard — New Check / Upload  →  transforms in place into Processing */

const DOC_TYPES = ['Letter before action', 'Skeleton argument', 'Particulars of claim', 'Defence', 'Witness statement', 'Legal memo', 'Client advice note', 'Settlement letter', 'Contract review', 'Court filing', 'Other'];
const JURIS = ['England & Wales', 'Scotland', 'Northern Ireland', 'EU', 'United States', 'Other'];
const USES = ['Send to client', 'Send to opposing party', 'File with court', 'Internal review', 'Send to regulator', 'Send to tribunal', 'Other'];

/* ---------- timeline ---------- */
const SCAN_END = 2600;
function buildSchedule() {
  const routed = window.FG_ROUTED;
  let finishes = [];
  routed.forEach(function (a, i) {
    finishes.push(SCAN_END + 1100 + i * 430 + (a.dur % 700));
  });
  const lastAgent = Math.max.apply(null, finishes);
  const editorStart = lastAgent + 400, editorEnd = editorStart + 1700;
  const guardStart = editorEnd + 350, guardEnd = guardStart + 1700;
  return { finishes: finishes, lastAgent: lastAgent, editorStart: editorStart, editorEnd: editorEnd, guardStart: guardStart, guardEnd: guardEnd, doneAt: guardEnd };
}
function lerpCount(now, start, end, target) {
  if (now <= start) return 0;
  if (now >= end) return target;
  return Math.round(target * (now - start) / (end - start));
}

/* ---------- the upload form ---------- */
function UploadForm(props) {
  return React.createElement('div', { className: 'glass-strong glass', style: { padding: '36px 40px', maxWidth: 900, margin: '0 auto' } }, [
    React.createElement('div', { key: 'k', className: 'kicker' }, 'New check'),
    React.createElement('h1', { key: 'h', style: { fontSize: 34, marginTop: 12, marginBottom: 28 } }, 'Run a document through FinalGuard'),

    // Document
    React.createElement('div', { key: 'doc', className: 'kicker', style: { marginBottom: 12 } }, 'Document'),
    React.createElement('div', { key: 'drop', style: { border: '1.5px dashed var(--hair)', borderRadius: 5, padding: '26px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, background: 'rgba(255,255,255,0.4)', flexWrap: 'wrap' } }, [
      React.createElement('div', { key: 'l', className: 'row', style: { gap: 14 } }, [
        React.createElement('span', { key: 'i', style: { width: 38, height: 46, background: '#fff', border: '1px solid var(--hair)', borderRadius: 3, display: 'block', flex: 'none', boxShadow: '0 6px 14px -8px rgba(22,20,15,0.4)' } }),
        React.createElement('div', { key: 't', className: 'stack', style: { gap: 3 } }, [
          React.createElement('span', { key: 'n', style: { fontWeight: 500, fontSize: 14.5 } }, 'Draft-Particulars-v4.pdf'),
          React.createElement('span', { key: 's', className: 'faint mono', style: { fontSize: 12 } }, 'PDF · 214 KB · ready')
        ])
      ]),
      React.createElement('div', { key: 'r', className: 'row', style: { gap: 8 } }, [
        React.createElement('button', { key: 'a', className: 'btn btn-ghost btn-sm' }, 'Replace file'),
        React.createElement('button', { key: 'b', className: 'btn btn-ghost btn-sm' }, 'Paste text instead')
      ])
    ]),
    React.createElement('div', { key: 'ev', className: 'row', style: { gap: 10, marginTop: 12 } }, [
      React.createElement('span', { key: 'i', style: { width: 26, height: 26, border: '1px solid var(--hair)', borderRadius: 4, display: 'grid', placeItems: 'center', fontSize: 16, color: 'var(--ink-faint)' } }, '+'),
      React.createElement('span', { key: 't', className: 'muted', style: { fontSize: 13 } }, 'Supporting evidence  ·  '),
      React.createElement('span', { key: 'f', className: 'mono faint', style: { fontSize: 12 } }, 'Evidence-bundle.zip (4 files)')
    ]),

    React.createElement('hr', { key: 'r1', className: 'rule', style: { margin: '28px 0' } }),

    // Matter details
    React.createElement('div', { key: 'k2', className: 'kicker', style: { marginBottom: 16 } }, 'Matter details'),
    React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 } }, [
      React.createElement('div', { key: 'name', className: 'field', style: { gridColumn: '1 / -1' } }, [
        React.createElement('label', { key: 'l' }, 'Document name'),
        React.createElement('input', { key: 'i', className: 'input', defaultValue: 'Draft Particulars of Claim' })
      ]),
      React.createElement('div', { key: 'type', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'Document type'),
        React.createElement('select', { key: 'i', className: 'select', defaultValue: 'Particulars of claim' }, DOC_TYPES.map(function (t) { return React.createElement('option', { key: t }, t); }))
      ]),
      React.createElement('div', { key: 'jur', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'Jurisdiction'),
        React.createElement('select', { key: 'i', className: 'select', defaultValue: 'England & Wales' }, JURIS.map(function (t) { return React.createElement('option', { key: t }, t); }))
      ]),
      React.createElement('div', { key: 'area', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'Legal area'),
        React.createElement('input', { key: 'i', className: 'input', defaultValue: 'Commercial — carriage of goods' })
      ]),
      React.createElement('div', { key: 'use', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'Intended use'),
        React.createElement('select', { key: 'i', className: 'select', defaultValue: 'File with court' }, USES.map(function (t) { return React.createElement('option', { key: t }, t); }))
      ])
    ]),

    React.createElement('div', { key: 'cta', className: 'spread', style: { marginTop: 30, gap: 16, flexWrap: 'wrap' } }, [
      React.createElement('p', { key: 'note', className: 'faint', style: { fontSize: 12.5, maxWidth: 360 } }, 'FinalGuard reports evidence and risk. It is the final check before filing — not legal advice.'),
      React.createElement('button', { key: 'b', className: 'btn btn-primary btn-lg', onClick: props.onRun }, 'Run FinalGuard', React.createElement(Arrow, null))
    ])
  ]);
}

/* ---------- processing ---------- */
function Processing(props) {
  const go = props.nav;
  const sched = React.useRef(buildSchedule()).current;
  const start = React.useRef(performance.now()).current;
  const [now, setNow] = React.useState(0);
  const [drawer, setDrawer] = React.useState(null);

  React.useEffect(function () {
    let raf;
    function tick() {
      const t = performance.now() - start;
      setNow(t);
      if (t < sched.doneAt + 200) raf = requestAnimationFrame(tick);
      else setNow(sched.doneAt + 300);
    }
    raf = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(raf); };
  }, []);

  const routed = window.FG_ROUTED;
  const cardsVisible = now >= SCAN_END - 200;
  const doneCount = sched.finishes.filter(function (f) { return now >= f; }).length;
  const allAgentsDone = doneCount === routed.length;
  const editorActive = now >= sched.editorStart && now < sched.editorEnd;
  const editorDone = now >= sched.editorEnd;
  const guardActive = now >= sched.guardStart && now < sched.guardEnd;
  const guardDone = now >= sched.guardEnd;
  const finished = now >= sched.doneAt;

  // live stats
  const claims = window.FG_CLAIMS;
  const issuesSoFar = routed.reduce(function (acc, a, i) {
    if (now < sched.finishes[i]) return acc;
    const n = claims.filter(function (c) { return c.agent === a.code && window.FG_STATUS[c.status].tier !== 'verified'; }).length;
    return acc + (a.code === 'EVD' ? a.findings : n);
  }, 0);

  const stats = [
    { v: lerpCount(now, 400, SCAN_END, window.FG_SUMMARY.sections), l: 'Sections' },
    { v: lerpCount(now, 900, SCAN_END + 600, window.FG_SUMMARY.claimsChecked), l: 'Claims' },
    { v: lerpCount(now, 1100, SCAN_END + 600, window.FG_SUMMARY.citationsFound), l: 'Citations' },
    { v: lerpCount(now, 1100, SCAN_END + 600, window.FG_SUMMARY.sourcesFound), l: 'Sources' },
    { v: issuesSoFar, l: 'Issues' },
    { v: doneCount, l: 'Agents done' }
  ];

  return React.createElement('div', { className: 'fade-up', style: { maxWidth: 1080, margin: '0 auto' } }, [
    React.createElement(Drawer, { key: 'dr', view: drawer, onClose: function () { setDrawer(null); }, onNavigate: setDrawer }),

    // scanner + headline
    React.createElement('div', { key: 'top', className: 'glass-strong glass', style: { padding: '30px 36px 26px', marginBottom: 16 } }, [
      React.createElement('div', { key: 'row', className: 'spread', style: { alignItems: 'center', gap: 28, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', style: { maxWidth: 460 } }, [
          React.createElement('div', { key: 'k', className: 'kicker' }, finished ? 'Audit complete' : (allAgentsDone ? 'Compiling the audit' : 'Reading & sorting the document')),
          React.createElement('h1', { key: 'h', style: { fontSize: 30, marginTop: 12, lineHeight: 1.05 } }, 'Draft Particulars of Claim'),
          React.createElement('p', { key: 'p', className: 'muted', style: { fontSize: 13.5, marginTop: 10 } }, finished ? 'Every claim has been checked and our own report has passed the final source-and-link review.' : 'Each relevant specialist is checking the one way its claims can be wrong. Finished agents open as you wait.')
        ]),
        React.createElement('div', { key: 'sc', className: 'scanner-stage' },
          React.createElement('div', { className: 'scanner' }, [
            !finished ? React.createElement('div', { key: 'p', className: 'scanner-paper' }, [
              React.createElement('div', { key: 1, className: 'ln m' }), React.createElement('div', { key: 2, className: 'ln l' }),
              React.createElement('div', { key: 3, className: 'ln s' }), React.createElement('div', { key: 4, className: 'ln m' }),
              React.createElement('div', { key: 5, className: 'ln l' }), React.createElement('div', { key: 6, className: 'ln s' })
            ]) : null,
            React.createElement('div', { key: 'b', className: 'scan-beam' }),
            React.createElement('div', { key: 's', className: 'scanner-slot' })
          ]))
      ]),
      // live stats strip
      React.createElement('div', { key: 'stats', style: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 24, paddingTop: 22, borderTop: '1px solid var(--hair)' } },
        stats.map(function (s) {
          return React.createElement('div', { key: s.l, className: 'stack', style: { gap: 5 } }, [
            React.createElement('span', { key: 'n', className: 'mono tnum', style: { fontSize: 26, fontWeight: 500, lineHeight: 1 } }, s.v),
            React.createElement('span', { key: 'l', className: 'kicker', style: { letterSpacing: '0.08em' } }, s.l)
          ]);
        }))
    ]),

    // agent grid
    cardsVisible ? React.createElement('div', { key: 'agents', className: 'glass-strong glass', style: { padding: '24px 26px' } }, [
      React.createElement('div', { key: 'h', className: 'spread', style: { marginBottom: 16 } }, [
        React.createElement('span', { key: 'l', className: 'kicker' }, 'Specialist verifiers · routed for this document'),
        React.createElement('span', { key: 'r', className: 'mono faint', style: { fontSize: 12 } }, doneCount + ' / ' + routed.length + ' complete')
      ]),
      React.createElement('div', { key: 'g', className: 'agent-grid' }, routed.map(function (a, i) {
        const agent = window.FG_AGENT_BY_CODE[a.code];
        const done = now >= sched.finishes[i];
        const findings = a.code === 'EVD' ? a.findings : claims.filter(function (c) { return c.agent === a.code && window.FG_STATUS[c.status].tier !== 'verified'; }).length;
        return React.createElement('div', {
          key: a.code,
          className: 'agent-card ' + (done ? 'done' : 'working') + ' fade-up',
          style: { animationDelay: (i * 45) + 'ms' },
          onClick: function () { if (done) setDrawer({ type: 'agent', id: a.code }); }
        }, [
          React.createElement('div', { key: 'c', className: 'agent-code' }, a.code),
          React.createElement('div', { key: 'n', className: 'agent-name agent-card-breathe' }, agent.name),
          React.createElement('div', { key: 'b', className: 'agent-blurb' }, agent.blurb),
          React.createElement('div', { key: 'f', className: 'agent-foot' },
            done
              ? (findings > 0
                  ? React.createElement('span', { className: 'mono', style: { fontSize: 12, fontWeight: 500 } }, findings + ' finding' + (findings === 1 ? '' : 's'))
                  : React.createElement(StatusBadge, { tier: 'verified', label: 'Clear' }))
              : React.createElement('span', { className: 'mono faint', style: { fontSize: 11.5 } }, 'Working…'),
            done ? React.createElement('span', { className: 'faint', style: { fontSize: 16, lineHeight: 1 } }, '→') : null
          )
        ]);
      }))
    ]) : null,

    // compile + guardrail
    cardsVisible ? React.createElement('div', { key: 'compile', className: 'glass-strong glass', style: { padding: '22px 26px', marginTop: 16, display: 'grid', gap: 16 } }, [
      CompileStep({ key: 'e', label: 'Editor Agent', desc: 'Combines every specialist finding into one audit, grouped by severity.', active: editorActive, done: editorDone, locked: !allAgentsDone }),
      CompileStep({ key: 'g', label: 'Final Source & Link Review', desc: 'The guardrail — confirms our own report cites nothing fake or unsupported.', active: guardActive, done: guardDone, locked: !editorDone })
    ]) : null,

    // completion
    finished ? React.createElement('div', { key: 'fin', className: 'glass-strong glass fade-up', style: { padding: '28px 32px', marginTop: 16 } },
      React.createElement('div', { className: 'spread', style: { gap: 20, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', className: 'row', style: { gap: 16 } }, [
          React.createElement('span', { key: 'i', style: { width: 42, height: 42, borderRadius: '50%', border: '1.5px solid var(--ink)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(SeverityIcon, { tier: 'verified', size: 18 })),
          React.createElement('div', { key: 't', className: 'stack', style: { gap: 4 } }, [
            React.createElement('span', { key: 'a', style: { fontSize: 18, fontWeight: 500 } }, 'Report ready — review needed'),
            React.createElement('span', { key: 'b', className: 'muted', style: { fontSize: 13 } }, '84 claims checked · 9 high-risk findings · 6 need human review')
          ])
        ]),
        React.createElement('div', { key: 'r', className: 'row', style: { gap: 10 } }, [
          React.createElement('button', { key: 'p', className: 'btn btn-ghost', onClick: function () { go('pdf'); } }, 'Export PDF'),
          React.createElement('button', { key: 'o', className: 'btn btn-primary', onClick: function () { go('results'); } }, 'Open full report', React.createElement(Arrow, null))
        ])
      ])) : null
  ]);
}

function CompileStep(p) {
  const state = p.done ? 'done' : (p.active ? 'active' : (p.locked ? 'locked' : 'queued'));
  return React.createElement('div', { key: p.key, className: 'row', style: { gap: 16, opacity: state === 'locked' ? 0.4 : 1, transition: 'opacity .3s' } }, [
    React.createElement('span', { key: 'i', style: { width: 30, height: 30, borderRadius: '50%', border: '1.5px solid var(--ink)', background: p.done ? 'var(--ink)' : 'transparent', display: 'grid', placeItems: 'center', flex: 'none' } },
      p.done ? React.createElement(SeverityIcon, { tier: 'verified', size: 14, on: true }) : (p.active ? React.createElement('span', { className: 'fg-pulse-dot' }) : null)),
    React.createElement('div', { key: 't', className: 'stack', style: { gap: 3, flex: 1 } }, [
      React.createElement('span', { key: 'l', style: { fontSize: 15, fontWeight: 500 } }, p.label),
      React.createElement('span', { key: 'd', className: 'muted', style: { fontSize: 13 } }, p.desc)
    ]),
    React.createElement('span', { key: 's', className: 'mono faint', style: { fontSize: 11.5 } }, p.done ? 'Done' : (p.active ? 'Running…' : (p.locked ? 'Waiting' : 'Queued')))
  ]);
}

function NewCheck(props) {
  const [phase, setPhase] = React.useState('form');
  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '40px 28px 90px' } },
    phase === 'form'
      ? React.createElement(UploadForm, { onRun: function () { setPhase('processing'); } })
      : React.createElement(Processing, { nav: props.nav }));
}

window.NewCheck = NewCheck;
