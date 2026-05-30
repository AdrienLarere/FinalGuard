'use client';
/* FinalGuard — New Check / Upload  →  Analyzing  →  Ready  →  Paywall  →  Processing */

import React from 'react';
import { createPortal } from 'react-dom';
import { Page, Stat, Arrow, SeverityIcon, StatusBadge } from '../shared';
import { Drawer } from '../Drawer';
import { ROUTED, AGENT_BY_CODE, RUNS, costForPages, recheckCost } from '@/lib/data';
import { STATUS } from '@/lib/dataAudit';
import { useApp } from '@/lib/appState';
import { analyzeFile } from '@/lib/analyze';
import { activeReport } from '@/lib/activeReport';

const DOC_TYPES = ['Letter before action', 'Skeleton argument', 'Particulars of claim', 'Defence', 'Witness statement', 'Legal memo', 'Client advice note', 'Settlement letter', 'Contract review', 'Court filing', 'Other'];
const JURIS = ['England & Wales', 'Scotland', 'Northern Ireland', 'EU', 'United States', 'Other'];
const USES = ['Send to client', 'Send to opposing party', 'File with court', 'Internal review', 'Send to regulator', 'Send to tribunal', 'Other'];

/* ============================================================
   Cost / paywall modal
   ============================================================ */
function CardForm(props) {
  const [paying, setPaying] = React.useState(false);
  function submit(e) {
    e.preventDefault();
    setPaying(true);
    setTimeout(function () { props.onPaid(); }, 1100);
  }
  return React.createElement('form', { onSubmit: submit, className: 'stack', style: { gap: 14 } }, [
    React.createElement('div', { key: 'h', className: 'kicker' }, 'Pay with card'),
    React.createElement('div', { key: 'amt', className: 'modal-amount' }, '$' + props.cost),
    React.createElement('div', { key: 'cn', className: 'field' }, [
      React.createElement('label', { key: 'l' }, 'Card number'),
      React.createElement('input', { key: 'i', className: 'input', placeholder: '4242 4242 4242 4242', defaultValue: '4242 4242 4242 4242', required: true })
    ]),
    React.createElement('div', { key: 'row', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 } }, [
      React.createElement('div', { key: 'e', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'Expiry'),
        React.createElement('input', { key: 'i', className: 'input', placeholder: 'MM / YY', defaultValue: '12 / 28', required: true })
      ]),
      React.createElement('div', { key: 'c', className: 'field' }, [
        React.createElement('label', { key: 'l' }, 'CVC'),
        React.createElement('input', { key: 'i', className: 'input', placeholder: '123', defaultValue: '123', required: true })
      ])
    ]),
    React.createElement('div', { key: 'name', className: 'field' }, [
      React.createElement('label', { key: 'l' }, 'Cardholder'),
      React.createElement('input', { key: 'i', className: 'input', placeholder: 'A. Larere', defaultValue: 'Adrien Larere', required: true })
    ]),
    React.createElement('div', { key: 'act', className: 'row', style: { gap: 10, marginTop: 6 } }, [
      React.createElement('button', { key: 's', className: 'btn btn-primary', style: { flex: 1 }, type: 'submit', disabled: paying },
        paying
          ? [React.createElement('span', { key: 'sp', className: 'fg-spinner' }), React.createElement('span', { key: 't' }, 'Charging…')]
          : 'Pay $' + props.cost + ' and start analysis'),
      React.createElement('button', { key: 'b', className: 'btn btn-ghost', type: 'button', onClick: props.onBack, disabled: paying }, 'Back')
    ]),
    React.createElement('p', { key: 'note', className: 'faint', style: { fontSize: 11.5, marginTop: 4 } }, 'Payment is mocked for the prototype — no real card is charged.')
  ]);
}

function guestPrice(cost) { return Math.ceil(cost * 1.1); }

function LoginForm(props) {
  const { authed, login } = useApp();
  const { cost, credits, onSpend, onInsufficient, onBack } = props;

  function submit(e) {
    e.preventDefault();
    if (!authed) login();
    if (credits >= cost) onSpend();
    else onInsufficient();
  }

  return React.createElement('form', { onSubmit: submit, className: 'stack', style: { gap: 14 } }, [
    React.createElement('div', { key: 'h', className: 'kicker' }, 'Sign in'),
    React.createElement('h3', { key: 't', style: { fontSize: 22, marginTop: 2 } }, 'Welcome back'),
    React.createElement('p', { key: 'p', className: 'muted', style: { fontSize: 13.5, lineHeight: 1.5 } },
      'Sign in to pay from credits and skip the guest fee.'),
    React.createElement('div', { key: 'em', className: 'field' }, [
      React.createElement('label', { key: 'l' }, 'Work email'),
      React.createElement('input', { key: 'i', className: 'input', type: 'email', placeholder: 'you@firm.com', defaultValue: 'adrien.larere@artemis-legal.com', required: true })
    ]),
    React.createElement('div', { key: 'pw', className: 'field' }, [
      React.createElement('label', { key: 'l' }, 'Password'),
      React.createElement('input', { key: 'i', className: 'input', type: 'password', placeholder: '••••••••', defaultValue: '••••••••••', required: true })
    ]),
    React.createElement('div', { key: 'act', className: 'row', style: { gap: 10, marginTop: 6 } }, [
      React.createElement('button', { key: 's', className: 'btn btn-primary', style: { flex: 1 }, type: 'submit' }, 'Log in, Pay $' + cost + ', Start Analysis'),
      React.createElement('button', { key: 'b', className: 'btn btn-ghost', type: 'button', onClick: onBack }, 'Back')
    ])
  ]);
}

function DualChoice(props) {
  const { cost, gCost, onPickLogin, onPickGuest, onCancel } = props;
  return React.createElement('div', { className: 'stack', style: { gap: 20 } }, [
    React.createElement('div', { key: 'h', className: 'kicker' }, 'Confirm payment'),
    React.createElement('h3', { key: 't', style: { fontSize: 22, marginTop: 2 } }, 'Ready when you are'),
    React.createElement('div', { key: 'g', className: 'paywall-dual' }, [
      React.createElement('button', {
        key: 'login', className: 'paywall-card paywall-card--primary',
        onClick: onPickLogin
      }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Member rate · 10% off'),
        React.createElement('div', { key: 'a', className: 'modal-amount' }, '$' + cost),
        React.createElement('div', { key: 'l', className: 'muted', style: { fontSize: 13, lineHeight: 1.4, marginBottom: 16 } }, 'Pay from credits, save your history and rechecks for less later.'),
        React.createElement('span', { key: 'c', className: 'paywall-cta' }, 'Log in →')
      ]),
      React.createElement('button', {
        key: 'guest', className: 'paywall-card',
        onClick: onPickGuest
      }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Guest'),
        React.createElement('div', { key: 'a', className: 'modal-amount' }, '$' + gCost),
        React.createElement('div', { key: 'l', className: 'muted', style: { fontSize: 13, lineHeight: 1.4, marginBottom: 16 } }, 'One-off, no account, no history.'),
        React.createElement('span', { key: 'c', className: 'paywall-cta' }, 'Pay with card →')
      ])
    ]),
    React.createElement('button', { key: 'x', className: 'btn btn-ghost btn-sm', onClick: onCancel, style: { alignSelf: 'center', marginTop: 4 } }, 'Cancel')
  ]);
}

function PaywallModal(props) {
  const { authed, credits } = useApp();
  const { cost, label, onCancel, onPayWithCredits, onPaidWithCard, onAddCredits } = props;
  const gCost = guestPrice(cost);
  const [mode, setMode] = React.useState('default'); // default | card-authed | card-guest | login

  if (typeof document === 'undefined') return null;

  const enough = credits >= cost;
  let inner;
  let wide = false;

  if (mode === 'card-authed') {
    inner = React.createElement(CardForm, { cost: cost, onBack: function () { setMode('default'); }, onPaid: onPaidWithCard });
  } else if (mode === 'card-guest') {
    inner = React.createElement(CardForm, { cost: gCost, onBack: function () { setMode('default'); }, onPaid: onPaidWithCard });
  } else if (mode === 'login') {
    inner = React.createElement(LoginForm, {
      cost: cost, credits: credits,
      onSpend: onPayWithCredits,
      onInsufficient: function () { setMode('default'); },
      onBack: function () { setMode('default'); }
    });
  } else if (!authed) {
    // Default unauthed view = dual choice
    wide = true;
    inner = React.createElement(DualChoice, {
      cost: cost, gCost: gCost,
      onPickLogin: function () { setMode('login'); },
      onPickGuest: function () { setMode('card-guest'); },
      onCancel: onCancel
    });
  } else if (!enough) {
    inner = React.createElement('div', { className: 'stack', style: { gap: 16 } }, [
      React.createElement('div', { key: 'h', className: 'kicker' }, 'Not enough credits'),
      React.createElement('div', { key: 'amt', className: 'modal-amount' }, '$' + cost),
      React.createElement('p', { key: 'p', className: 'muted', style: { fontSize: 14, lineHeight: 1.5 } },
        label + ' costs $' + cost + ', but you only have $' + credits + ' in credits.'),
      React.createElement('div', { key: 'act', className: 'stack', style: { gap: 8, marginTop: 8 } }, [
        React.createElement('button', { key: 'a', className: 'btn btn-primary', onClick: onAddCredits }, 'Add credits'),
        React.createElement('button', { key: 'c', className: 'btn btn-ghost', onClick: function () { setMode('card-authed'); } }, 'Pay with card now')
      ]),
      React.createElement('button', { key: 'x', className: 'btn btn-ghost btn-sm', onClick: onCancel, style: { marginTop: 4, alignSelf: 'center' } }, 'Cancel')
    ]);
  } else {
    inner = React.createElement('div', { className: 'stack', style: { gap: 16 } }, [
      React.createElement('div', { key: 'h', className: 'kicker' }, 'Confirm'),
      React.createElement('h3', { key: 't', style: { fontSize: 22, marginTop: 2 } }, 'Spend $' + cost + ' credits?'),
      React.createElement('p', { key: 'p', className: 'muted', style: { fontSize: 13.5, lineHeight: 1.5 } },
        label + '. Balance after: $' + (credits - cost) + '.'),
      React.createElement('div', { key: 'act', className: 'row', style: { gap: 10, marginTop: 6 } }, [
        React.createElement('button', { key: 'y', className: 'btn btn-primary', style: { flex: 1 }, onClick: onPayWithCredits }, 'Yes — spend $' + cost),
        React.createElement('button', { key: 'n', className: 'btn btn-ghost', onClick: onCancel }, 'Cancel')
      ]),
      React.createElement('button', { key: 'c', className: 'btn btn-ghost btn-sm', onClick: function () { setMode('card-authed'); }, style: { marginTop: 2, alignSelf: 'center' } }, 'Pay with card instead')
    ]);
  }

  return createPortal(
    React.createElement('div', { className: 'modal-scrim', onClick: onCancel }, [
      React.createElement('div', {
        key: 'panel', className: 'modal-panel',
        style: wide ? { width: 'min(640px, 100%)' } : undefined,
        onClick: function (e) { e.stopPropagation(); }
      }, inner)
    ]),
    document.body
  );
}

/* ============================================================
   Upload + Ready form
   ============================================================ */
function fmtSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function UploadCard(props) {
  const {
    phase, file, fields, setFields,
    incomingRecheckRun, analysisRecheckRun, acceptRecheck, setAcceptRecheck,
    onPickFile, onRemove, onStart, cost, ctaLabel, ctaDisabled
  } = props;

  const [dragging, setDragging] = React.useState(false);
  const inputRef = React.useRef(null);

  function clickDropZone() {
    if (inputRef.current) inputRef.current.click();
  }

  function onFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (f) onPickFile(f);
    if (e.target) e.target.value = '';
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) onPickFile(f);
  }

  const matterEditable = phase === 'ready' || phase === 'paywall';

  return React.createElement('div', { className: 'glass-strong glass', style: { padding: '36px 40px', maxWidth: 900, margin: '0 auto' } }, [

    incomingRecheckRun ? React.createElement('div', {
      key: 'rec-banner', className: 'glass', style: { background: 'rgba(22,20,15,0.04)', border: '1px solid var(--hair)', padding: '14px 18px', marginBottom: 22, borderRadius: 4 }
    }, [
      React.createElement('div', { key: 'k', className: 'kicker' }, 'Recheck'),
      React.createElement('div', { key: 't', style: { fontSize: 14.5, marginTop: 6 } }, [
        'Comparing against ', React.createElement('b', { key: 'b' }, incomingRecheckRun.name), ' from ', incomingRecheckRun.date, '. Upload the new version of the file.'
      ])
    ]) : null,

    React.createElement('div', { key: 'k', className: 'kicker' }, incomingRecheckRun ? 'Recheck a document' : 'New check'),
    React.createElement('h1', { key: 'h', style: { fontSize: 34, marginTop: 12, marginBottom: 28 } },
      phase === 'analyzing' ? 'Analyzing your document…'
        : phase === 'ready' ? 'Ready for analysis'
        : 'Run a document through FinalGuard'),

    React.createElement('div', { key: 'doc', className: 'kicker', style: { marginBottom: 12 } }, 'Document'),

    /* Hidden file input — works for both click and label patterns */
    React.createElement('input', {
      key: 'inp', ref: inputRef, type: 'file',
      accept: '.pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain',
      style: { display: 'none' },
      onChange: onFileChange
    }),

    !file
      ? React.createElement('div', {
          key: 'drop',
          onClick: clickDropZone,
          onDragOver: function (e) { e.preventDefault(); setDragging(true); },
          onDragEnter: function (e) { e.preventDefault(); setDragging(true); },
          onDragLeave: function () { setDragging(false); },
          onDrop: onDrop,
          style: {
            border: '1.5px dashed ' + (dragging ? 'var(--ink)' : 'var(--hair)'),
            borderRadius: 5, padding: '36px 24px', textAlign: 'center', cursor: 'pointer',
            background: dragging ? 'rgba(22,20,15,0.04)' : 'var(--glass-strong)',
            transition: 'border-color .14s, background .14s'
          }
        }, [
          React.createElement('div', { key: 'i', style: { width: 38, height: 46, background: '#fff', border: '1px solid var(--hair)', borderRadius: 3, margin: '0 auto 14px', boxShadow: '0 6px 14px -8px rgba(22,20,15,0.4)' } }),
          React.createElement('div', { key: 't', style: { fontSize: 15, fontWeight: 500 } }, 'Drop a document here, or click to choose a file'),
          React.createElement('div', { key: 's', className: 'faint mono', style: { fontSize: 11.5, marginTop: 8 } }, 'PDF · DOCX · TXT')
        ])
      : React.createElement('div', {
          key: 'have',
          style: {
            border: '1.5px solid var(--hair)', borderRadius: 5, padding: '20px 22px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 16, background: 'var(--glass-strong)', flexWrap: 'wrap'
          }
        }, [
          React.createElement('div', { key: 'l', className: 'row', style: { gap: 14 } }, [
            React.createElement('span', { key: 'i', style: { width: 38, height: 46, background: '#fff', border: '1px solid var(--hair)', borderRadius: 3, flex: 'none', boxShadow: '0 6px 14px -8px rgba(22,20,15,0.4)' } }),
            React.createElement('div', { key: 't', className: 'stack', style: { gap: 3 } }, [
              React.createElement('span', { key: 'n', style: { fontWeight: 500, fontSize: 14.5 } }, file.name),
              React.createElement('span', { key: 's', className: 'faint mono', style: { fontSize: 12 } },
                (file.size ? fmtSize(file.size) + ' · ' : '') +
                (phase === 'analyzing'
                  ? 'Analyzing…'
                  : (fields.pages ? fields.pages + ' pages · ready' : 'ready')))
            ])
          ]),
          React.createElement('div', { key: 'r', className: 'row', style: { gap: 8 } }, [
            React.createElement('button', { key: 'a', className: 'btn btn-ghost btn-sm', onClick: clickDropZone, disabled: phase === 'analyzing' }, 'Replace'),
            React.createElement('button', { key: 'b', className: 'btn btn-ghost btn-sm', onClick: onRemove, disabled: phase === 'analyzing' }, 'Remove')
          ])
        ]),

    phase === 'analyzing' ? React.createElement('div', {
      key: 'spin', className: 'row', style: { gap: 10, marginTop: 16, color: 'var(--ink-soft)', fontSize: 13.5 }
    }, [
      React.createElement('span', { key: 's', className: 'fg-spinner' }),
      React.createElement('span', { key: 't' }, 'Reading the document — extracting matter details, counting pages.')
    ]) : null,

    matterEditable ? React.createElement(React.Fragment, { key: 'matter' }, [
      React.createElement('hr', { key: 'r1', className: 'rule', style: { margin: '28px 0' } }),

      React.createElement('div', { key: 'kicker', className: 'spread', style: { marginBottom: 16 } }, [
        React.createElement('span', { key: 'k', className: 'kicker' }, 'Matter details'),
        React.createElement('span', { key: 'h', className: 'faint', style: { fontSize: 12 } }, 'Auto-filled by FinalGuard — edit anything if it looks off.')
      ]),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 } }, [
        React.createElement('div', { key: 'name', className: 'field', style: { gridColumn: '1 / -1' } }, [
          React.createElement('label', { key: 'l' }, 'Document name'),
          React.createElement('input', { key: 'i', className: 'input', value: fields.name || '', onChange: function (e) { setFields(function (f) { return Object.assign({}, f, { name: e.target.value }); }); } })
        ]),
        React.createElement('div', { key: 'type', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Document type'),
          React.createElement('select', { key: 'i', className: 'select', value: fields.type || '', onChange: function (e) { setFields(function (f) { return Object.assign({}, f, { type: e.target.value }); }); } },
            DOC_TYPES.map(function (t) { return React.createElement('option', { key: t }, t); }))
        ]),
        React.createElement('div', { key: 'jur', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Jurisdiction'),
          React.createElement('select', { key: 'i', className: 'select', value: fields.jurisdiction || '', onChange: function (e) { setFields(function (f) { return Object.assign({}, f, { jurisdiction: e.target.value }); }); } },
            JURIS.map(function (t) { return React.createElement('option', { key: t }, t); }))
        ]),
        React.createElement('div', { key: 'area', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Legal area'),
          React.createElement('input', { key: 'i', className: 'input', value: fields.area || '', onChange: function (e) { setFields(function (f) { return Object.assign({}, f, { area: e.target.value }); }); } })
        ]),
        React.createElement('div', { key: 'use', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Intended use'),
          React.createElement('select', { key: 'i', className: 'select', value: fields.use || '', onChange: function (e) { setFields(function (f) { return Object.assign({}, f, { use: e.target.value }); }); } },
            USES.map(function (t) { return React.createElement('option', { key: t }, t); }))
        ])
      ]),

      /* Auto-detected recheck suggestion (only when not already in an incoming-recheck flow) */
      !incomingRecheckRun && analysisRecheckRun ? React.createElement('div', {
        key: 'suggest', className: 'glass', style: { background: 'rgba(22,20,15,0.04)', border: '1px solid var(--hair)', padding: '14px 18px', marginTop: 22, borderRadius: 4 }
      }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Looks like a revision'),
        React.createElement('div', { key: 't', style: { fontSize: 14, marginTop: 6, lineHeight: 1.5 } }, [
          'This appears to revise ', React.createElement('b', { key: 'b' }, analysisRecheckRun.name),
          ' from ', analysisRecheckRun.date,
          '. Recheck the changed pages only for $', String(recheckCost(analysisRecheckRun.changedPages || 0)),
          ' instead of $', String(costForPages(fields.pages || 0)), ' for a full re-run?'
        ]),
        React.createElement('div', { key: 'act', className: 'row', style: { gap: 8, marginTop: 12 } }, [
          React.createElement('button', {
            key: 'y',
            className: 'btn btn-sm ' + (acceptRecheck === true ? 'btn-primary' : 'btn-ghost'),
            onClick: function () { setAcceptRecheck(true); }
          }, 'Recheck — $' + recheckCost(analysisRecheckRun.changedPages || 0)),
          React.createElement('button', {
            key: 'n',
            className: 'btn btn-sm ' + (acceptRecheck === false ? 'btn-primary' : 'btn-ghost'),
            onClick: function () { setAcceptRecheck(false); }
          }, 'Run as new — $' + costForPages(fields.pages || 0))
        ])
      ]) : null
    ]) : null,

    React.createElement('div', { key: 'cta', className: 'spread', style: { marginTop: 30, gap: 16, flexWrap: 'wrap' } }, [
      React.createElement('p', { key: 'note', className: 'faint', style: { fontSize: 12.5, maxWidth: 360 } },
        'FinalGuard reports evidence and risk. It is the final check before filing — not legal advice.'),
      React.createElement('button', {
        key: 'b', className: 'btn btn-primary btn-lg',
        onClick: onStart, disabled: ctaDisabled
      }, ctaLabel, React.createElement(Arrow, null))
    ])
  ]);
}

/* ============================================================
   Processing screen (unchanged from previous version)
   ============================================================ */
const SCAN_END = 2600;
function buildSchedule() {
  const routed = ROUTED;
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
function Processing(props) {
  const go = props.nav;
  const sched = React.useRef(buildSchedule()).current;
  const start = React.useRef(typeof performance !== 'undefined' ? performance.now() : 0).current;
  const [now, setNow] = React.useState(0);
  const [drawer, setDrawer] = React.useState(null);
  const { CLAIMS, SUMMARY } = activeReport('report');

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

  /* Once the audit completes, give the user ~1.6s to register the "Audit complete"
     state, then auto-navigate to the full report. The "Open full report" button
     remains visible in case the user is still reading. */
  const autoNavRef = React.useRef(false);
  React.useEffect(function () {
    if (autoNavRef.current) return;
    if (now < sched.doneAt) return;
    autoNavRef.current = true;
    const id = setTimeout(function () { go('report'); }, 1600);
    return function () { clearTimeout(id); };
  }, [now, sched.doneAt, go]);

  const routed = ROUTED;
  const cardsVisible = now >= SCAN_END - 200;
  const doneCount = sched.finishes.filter(function (f) { return now >= f; }).length;
  const allAgentsDone = doneCount === routed.length;
  const editorActive = now >= sched.editorStart && now < sched.editorEnd;
  const editorDone = now >= sched.editorEnd;
  const guardActive = now >= sched.guardStart && now < sched.guardEnd;
  const guardDone = now >= sched.guardEnd;
  const finished = now >= sched.doneAt;

  const claims = CLAIMS;
  /* Keep reportSource pointed at the report demo while NewCheck is mounted, so
     any drawer opened from a finished agent card reads from the long doc. */
  const { setReportSource } = useApp();
  React.useEffect(function () { setReportSource('report'); }, [setReportSource]);
  const issuesSoFar = routed.reduce(function (acc, a, i) {
    if (now < sched.finishes[i]) return acc;
    return acc + claims.filter(function (c) { return c.agent === a.code && STATUS[c.status].tier !== 'verified'; }).length;
  }, 0);

  const stats = [
    { v: lerpCount(now, 400, SCAN_END, SUMMARY.sections), l: 'Sections' },
    { v: lerpCount(now, 900, SCAN_END + 600, SUMMARY.claimsChecked), l: 'Claims' },
    { v: lerpCount(now, 1100, SCAN_END + 600, SUMMARY.citationsFound), l: 'Citations' },
    { v: lerpCount(now, 1100, SCAN_END + 600, SUMMARY.sourcesFound), l: 'Sources' },
    { v: issuesSoFar, l: 'Issues' },
    { v: doneCount, l: 'Agents done' }
  ];

  return React.createElement('div', { className: 'fade-up', style: { maxWidth: 1080, margin: '0 auto' } }, [
    React.createElement(Drawer, {
      key: 'dr', view: drawer,
      onClose: function () { setDrawer(null); }, onNavigate: setDrawer,
      onOpenEditor: function () { setDrawer(null); go('editor'); }
    }),

    React.createElement('div', { key: 'top', className: 'glass-strong glass', style: { padding: '30px 36px 26px', marginBottom: 16 } }, [
      React.createElement('div', { key: 'row', className: 'spread', style: { alignItems: 'center', gap: 28, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', style: { maxWidth: 460 } }, [
          React.createElement('div', { key: 'k', className: 'kicker' }, finished ? 'Audit complete' : (allAgentsDone ? 'Compiling the audit' : 'Reading & sorting the document')),
          React.createElement('h1', { key: 'h', style: { fontSize: 30, marginTop: 12, lineHeight: 1.05 } }, props.docName || 'Draft Particulars of Claim'),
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
      React.createElement('div', { key: 'stats', style: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 24, paddingTop: 22, borderTop: '1px solid var(--hair)' } },
        stats.map(function (s) {
          return React.createElement('div', { key: s.l, className: 'stack', style: { gap: 5 } }, [
            React.createElement('span', { key: 'n', className: 'mono tnum', style: { fontSize: 26, fontWeight: 500, lineHeight: 1 } }, s.v),
            React.createElement('span', { key: 'l', className: 'kicker', style: { letterSpacing: '0.08em' } }, s.l)
          ]);
        }))
    ]),

    cardsVisible ? React.createElement('div', { key: 'agents', className: 'glass-strong glass', style: { padding: '24px 26px' } }, [
      React.createElement('div', { key: 'h', className: 'spread', style: { marginBottom: 16 } }, [
        React.createElement('span', { key: 'l', className: 'kicker' }, 'Specialist verifiers · routed for this document'),
        React.createElement('span', { key: 'r', className: 'mono faint', style: { fontSize: 12 } }, doneCount + ' / ' + routed.length + ' complete')
      ]),
      React.createElement('div', { key: 'g', className: 'agent-grid' }, routed.map(function (a, i) {
        const agent = AGENT_BY_CODE[a.code];
        const done = now >= sched.finishes[i];
        const findings = claims.filter(function (c) { return c.agent === a.code && STATUS[c.status].tier !== 'verified'; }).length;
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

    cardsVisible ? React.createElement('div', { key: 'compile', className: 'glass-strong glass', style: { padding: '22px 26px', marginTop: 16, display: 'grid', gap: 16 } }, [
      CompileStep({ key: 'e', label: 'Editor Agent', desc: 'Combines every specialist finding into one audit, grouped by severity.', active: editorActive, done: editorDone, locked: !allAgentsDone }),
      CompileStep({ key: 'g', label: 'Final Source & Link Review', desc: 'The guardrail — confirms our own report cites nothing fake or unsupported.', active: guardActive, done: guardDone, locked: !editorDone })
    ]) : null,

    finished ? React.createElement('div', { key: 'fin', className: 'glass-strong glass fade-up', style: { padding: '28px 32px', marginTop: 16 } },
      React.createElement('div', { className: 'spread', style: { gap: 20, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', className: 'row', style: { gap: 16 } }, [
          React.createElement('span', { key: 'i', style: { width: 42, height: 42, borderRadius: '50%', border: '1.5px solid var(--ink)', display: 'grid', placeItems: 'center', flex: 'none' } }, React.createElement(SeverityIcon, { tier: 'verified', size: 18 })),
          React.createElement('div', { key: 't', className: 'stack', style: { gap: 4 } }, [
            React.createElement('span', { key: 'a', style: { fontSize: 18, fontWeight: 500 } }, 'Report ready — review needed'),
            React.createElement('span', { key: 'b', className: 'muted', style: { fontSize: 13 } }, '84 claims checked · 9 high-risk findings · 5 need human review')
          ])
        ]),
        React.createElement('div', { key: 'r', className: 'row', style: { gap: 10 } }, [
          React.createElement('button', { key: 'p', className: 'btn btn-ghost', onClick: function () { go('pdf'); } }, 'Export PDF'),
          React.createElement('button', { key: 'o', className: 'btn btn-primary', onClick: function () { go('report'); } }, 'Open full report', React.createElement(Arrow, null))
        ])
      ])) : null
  ]);
}

/* ============================================================
   The NewCheck component itself
   ============================================================ */
export function NewCheck(props) {
  const { credits, spendCredits, recheckTarget, setRecheckTarget } = useApp();
  const incomingRecheckRun = recheckTarget ? RUNS.find(function (r) { return r.id === recheckTarget; }) : null;

  const [phase, setPhase] = React.useState('upload'); // upload | analyzing | ready | paywall | processing
  const [file, setFile] = React.useState(null); // { name, size }
  const [analysis, setAnalysis] = React.useState(null);
  const [fields, setFields] = React.useState({});
  const [acceptRecheck, setAcceptRecheck] = React.useState(null); // null | true | false (for auto-detected suggestion)

  function onPickFile(f) {
    setFile({ name: f.name, size: f.size });
    setPhase('analyzing');
    analyzeFile(f).then(function (a) {
      setAnalysis(a);
      setFields({
        name: a.name, type: a.type, jurisdiction: a.jurisdiction,
        area: a.area, use: a.use, pages: a.pages
      });
      // When entering with an explicit recheck target, auto-accept.
      if (incomingRecheckRun) setAcceptRecheck(true);
      else if (a.recheckOf) setAcceptRecheck(null); // show suggestion
      setPhase('ready');
    });
  }

  function onRemove() {
    setFile(null);
    setAnalysis(null);
    setFields({});
    setAcceptRecheck(null);
    setPhase('upload');
  }

  function clearIncomingRecheck() {
    setRecheckTarget(null);
    setAcceptRecheck(null);
  }

  /* Resolve which "recheck mode" is in effect, if any. */
  const analysisRecheckRun = (!incomingRecheckRun && analysis && analysis.recheckOf)
    ? RUNS.find(function (r) { return r.id === analysis.recheckOf; })
    : null;

  const effectiveRecheckRun = incomingRecheckRun
    ? incomingRecheckRun
    : (acceptRecheck === true && analysisRecheckRun ? analysisRecheckRun : null);

  const cost = phase === 'ready' || phase === 'paywall'
    ? (effectiveRecheckRun
        ? recheckCost(effectiveRecheckRun.changedPages || 0)
        : costForPages(fields.pages || 0))
    : 0;

  const ctaLabel = phase === 'upload'
    ? 'Upload a document first'
    : phase === 'analyzing'
      ? 'Analyzing…'
      : (effectiveRecheckRun
          ? 'Start recheck — $' + cost
          : 'Start analysis — $' + cost);

  const ctaDisabled = phase !== 'ready';

  function onStart() {
    setPhase('paywall');
  }

  function proceedToProcessing() {
    setRecheckTarget(null);
    setPhase('processing');
  }

  function onPayWithCredits() {
    spendCredits(cost);
    proceedToProcessing();
  }

  function onPaidWithCard() {
    proceedToProcessing();
  }

  function onAddCredits() {
    setPhase('ready');
    props.nav('profile');
  }

  function onCancel() {
    setPhase('ready');
  }

  if (phase === 'processing') {
    return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '40px 28px 90px' } },
      React.createElement(Processing, { nav: props.nav, docName: fields.name }));
  }

  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '40px 28px 90px' } }, [
    incomingRecheckRun ? React.createElement('div', {
      key: 'cancel', style: { maxWidth: 900, margin: '0 auto 14px', textAlign: 'right' }
    },
      React.createElement('button', {
        className: 'btn btn-ghost btn-sm', onClick: clearIncomingRecheck
      }, 'Cancel recheck — start fresh instead')
    ) : null,

    React.createElement(UploadCard, {
      key: 'card',
      phase: phase,
      file: file,
      fields: fields,
      setFields: setFields,
      incomingRecheckRun: incomingRecheckRun,
      analysisRecheckRun: analysisRecheckRun,
      acceptRecheck: acceptRecheck,
      setAcceptRecheck: setAcceptRecheck,
      onPickFile: onPickFile,
      onRemove: onRemove,
      onStart: onStart,
      cost: cost,
      ctaLabel: ctaLabel,
      ctaDisabled: ctaDisabled
    }),

    phase === 'paywall' ? React.createElement(PaywallModal, {
      key: 'modal',
      cost: cost,
      credits: credits,
      label: effectiveRecheckRun ? 'This recheck' : 'This analysis',
      onCancel: onCancel,
      onPayWithCredits: onPayWithCredits,
      onPaidWithCard: onPaidWithCard,
      onAddCredits: onAddCredits
    }) : null
  ]);
}
