'use client';
/* FinalGuard — single fix card. Renders the chrome + the action variant for one claim. */

import React from 'react';
import { StatusBadge, SeverityIcon } from '../shared';
import { tierOf } from '@/lib/dataAudit';
import { AGENT_BY_CODE } from '@/lib/data';

function ActionAuto(props) {
  const { onApply, onSkip, explain } = props;
  return React.createElement('div', { className: 'stack', style: { gap: 10 } }, [
    explain ? React.createElement('p', { key: 'e', className: 'faint', style: { fontSize: 12.5, lineHeight: 1.5 } }, explain) : null,
    React.createElement('div', { key: 'a', className: 'row', style: { gap: 8 } }, [
      React.createElement('button', { key: 'go', className: 'btn btn-primary btn-sm', style: { flex: 1 }, onClick: onApply }, 'Apply'),
      React.createElement('button', { key: 'sk', className: 'btn btn-ghost btn-sm', onClick: onSkip }, 'Skip')
    ])
  ]);
}

function ActionPick(props) {
  const { options, allowCustom, customLabel, customPlaceholder, onApply, onSkip } = props;
  const [picked, setPicked] = React.useState(null);
  const [custom, setCustom] = React.useState('');

  const value = picked === '__custom__' ? custom : picked;
  const valid = value && value.trim().length > 0;

  function commit() { if (valid) onApply({ value: value }); }

  return React.createElement('div', { className: 'stack', style: { gap: 10 } }, [
    React.createElement('div', { key: 'opts', className: 'stack', style: { gap: 6 } }, options.map(function (opt, i) {
      const sel = picked === opt.value;
      return React.createElement('label', {
        key: i,
        className: 'fix-radio' + (sel ? ' is-on' : ''),
        onClick: function () { setPicked(opt.value); }
      }, [
        React.createElement('span', { key: 'd', className: 'fix-radio-dot' }),
        React.createElement('span', { key: 't', className: 'fix-radio-label' }, opt.label)
      ]);
    })),
    allowCustom ? React.createElement('label', {
      key: 'cust',
      className: 'fix-radio' + (picked === '__custom__' ? ' is-on' : ''),
      onClick: function () { setPicked('__custom__'); }
    }, [
      React.createElement('span', { key: 'd', className: 'fix-radio-dot' }),
      React.createElement('span', { key: 't', className: 'fix-radio-label' }, customLabel || 'Or enter a custom value')
    ]) : null,
    picked === '__custom__' ? React.createElement('input', {
      key: 'ci', className: 'input', placeholder: customPlaceholder,
      value: custom, onChange: function (e) { setCustom(e.target.value); }
    }) : null,
    React.createElement('div', { key: 'act', className: 'row', style: { gap: 8 } }, [
      React.createElement('button', { key: 'go', className: 'btn btn-primary btn-sm', style: { flex: 1 }, disabled: !valid, onClick: commit }, 'Apply'),
      React.createElement('button', { key: 'sk', className: 'btn btn-ghost btn-sm', onClick: onSkip }, 'Skip')
    ])
  ]);
}

function ActionInput(props) {
  const { inputLabel, placeholder, confirmNote, explain, onApply, onSkip } = props;
  const [text, setText] = React.useState('');
  const [ack, setAck] = React.useState(false);
  const valid = text.trim().length > 0 && (!confirmNote || ack);

  return React.createElement('div', { className: 'stack', style: { gap: 10 } }, [
    explain ? React.createElement('p', { key: 'e', className: 'faint', style: { fontSize: 12.5, lineHeight: 1.5 } }, explain) : null,
    React.createElement('div', { key: 'f', className: 'field' }, [
      React.createElement('label', { key: 'l' }, inputLabel || 'Replacement'),
      React.createElement('input', { key: 'i', className: 'input', placeholder: placeholder, value: text, onChange: function (e) { setText(e.target.value); } })
    ]),
    confirmNote ? React.createElement('label', {
      key: 'ack',
      className: 'fix-confirm' + (ack ? ' is-on' : ''),
      onClick: function () { setAck(!ack); }
    }, [
      React.createElement('span', { key: 'd', className: 'fix-confirm-box' }, ack ? '✓' : ''),
      React.createElement('span', { key: 't' }, confirmNote)
    ]) : null,
    React.createElement('div', { key: 'act', className: 'row', style: { gap: 8 } }, [
      React.createElement('button', { key: 'go', className: 'btn btn-primary btn-sm', style: { flex: 1 }, disabled: !valid, onClick: function () { onApply({ text: text.trim() }); } }, 'Apply'),
      React.createElement('button', { key: 'sk', className: 'btn btn-ghost btn-sm', onClick: onSkip }, 'Skip')
    ])
  ]);
}

function ActionRemoveOrReplace(props) {
  const { inputLabel, placeholder, removeLabel, explain, onApply, onSkip } = props;
  const [mode, setMode] = React.useState(null); // 'remove' | 'replace'
  const [text, setText] = React.useState('');

  const valid = mode === 'remove' || (mode === 'replace' && text.trim().length > 0);

  function commit() {
    if (mode === 'remove') onApply({ choice: 'remove' });
    else if (mode === 'replace') onApply({ choice: 'replace', text: text.trim() });
  }

  return React.createElement('div', { className: 'stack', style: { gap: 10 } }, [
    explain ? React.createElement('p', { key: 'e', className: 'faint', style: { fontSize: 12.5, lineHeight: 1.5 } }, explain) : null,
    React.createElement('div', { key: 'opts', className: 'stack', style: { gap: 6 } }, [
      React.createElement('label', {
        key: 'rm', className: 'fix-radio' + (mode === 'remove' ? ' is-on' : ''),
        onClick: function () { setMode('remove'); }
      }, [
        React.createElement('span', { key: 'd', className: 'fix-radio-dot' }),
        React.createElement('span', { key: 't', className: 'fix-radio-label' }, removeLabel || 'Remove from document')
      ]),
      React.createElement('label', {
        key: 'rp', className: 'fix-radio' + (mode === 'replace' ? ' is-on' : ''),
        onClick: function () { setMode('replace'); }
      }, [
        React.createElement('span', { key: 'd', className: 'fix-radio-dot' }),
        React.createElement('span', { key: 't', className: 'fix-radio-label' }, inputLabel || 'Replace with')
      ])
    ]),
    mode === 'replace' ? React.createElement('input', {
      key: 'i', className: 'input', placeholder: placeholder,
      value: text, onChange: function (e) { setText(e.target.value); }
    }) : null,
    React.createElement('div', { key: 'act', className: 'row', style: { gap: 8 } }, [
      React.createElement('button', { key: 'go', className: 'btn btn-primary btn-sm', style: { flex: 1 }, disabled: !valid, onClick: commit }, 'Apply'),
      React.createElement('button', { key: 'sk', className: 'btn btn-ghost btn-sm', onClick: onSkip }, 'Skip')
    ])
  ]);
}

function ActionAdvisory(props) {
  const { suggestions, explain, onReview } = props;
  return React.createElement('div', { className: 'stack', style: { gap: 10 } }, [
    explain ? React.createElement('p', { key: 'e', className: 'faint', style: { fontSize: 12.5, lineHeight: 1.5 } }, explain) : null,
    React.createElement('ul', { key: 's', className: 'fix-advice' }, (suggestions || []).map(function (t, i) {
      return React.createElement('li', { key: i }, t);
    })),
    React.createElement('button', { key: 'go', className: 'btn btn-ghost btn-sm', onClick: onReview }, 'Mark as reviewed')
  ]);
}

/* ---------- the outer card ---------- */

function StatusPill(props) {
  const { status } = props;
  const map = {
    pending: { label: 'Pending', cls: 'fix-pill-pending' },
    applied: { label: 'Applied', cls: 'fix-pill-applied' },
    skipped: { label: 'Skipped', cls: 'fix-pill-skipped' },
    reviewed: { label: 'Reviewed', cls: 'fix-pill-reviewed' }
  };
  const m = map[status] || map.pending;
  return React.createElement('span', { className: 'fix-pill ' + m.cls }, m.label);
}

export function FixCard(props) {
  const { claim, fix, isFocused, onFocus, onApply, onSkip, onReopen, cardRef } = props;
  const action = claim.fixAction;
  if (!action) return null;
  const agent = AGENT_BY_CODE[claim.agent];
  const tier = tierOf(claim.status);
  const settled = fix.status !== 'pending';

  let body;
  if (settled) {
    body = React.createElement('div', { className: 'row', style: { gap: 10 } }, [
      React.createElement('button', { key: 'r', className: 'btn btn-ghost btn-sm', onClick: onReopen }, 'Reopen'),
      React.createElement('span', { key: 't', className: 'faint', style: { fontSize: 12 } },
        fix.status === 'applied' ? 'Fix applied to the document.' :
        fix.status === 'reviewed' ? 'Marked as reviewed.' : 'Skipped.')
    ]);
  } else if (action.kind === 'find-replace' || action.kind === 'replace-span') {
    body = React.createElement(ActionAuto, {
      explain: action.explain,
      onApply: function () { onApply(null); },
      onSkip: onSkip
    });
  } else if (action.kind === 'pick-from') {
    body = React.createElement(ActionPick, Object.assign({}, action, { onApply: onApply, onSkip: onSkip }));
  } else if (action.kind === 'input-required') {
    body = React.createElement(ActionInput, Object.assign({}, action, { onApply: onApply, onSkip: onSkip }));
  } else if (action.kind === 'remove-or-replace') {
    body = React.createElement(ActionRemoveOrReplace, Object.assign({}, action, { onApply: onApply, onSkip: onSkip }));
  } else if (action.kind === 'advisory-only') {
    body = React.createElement(ActionAdvisory, Object.assign({}, action, { onReview: function () { onApply(null); } }));
  }

  return React.createElement('div', {
    ref: cardRef,
    className: 'fix-card' + (isFocused ? ' is-focused' : '') + ' fix-card--' + fix.status,
    onClick: function (e) {
      /* Only focus when the user clicks on chrome, not on an Apply / Skip /
         Reopen button or any form control. Otherwise the bubble re-focuses
         the claim immediately after Editor.onApply just cleared focusedId. */
      if (e.target.closest('button, input, label, select, textarea, a')) return;
      onFocus(claim.id);
    }
  }, [
    React.createElement('div', { key: 'h', className: 'spread', style: { gap: 10, alignItems: 'flex-start' } }, [
      React.createElement('div', { key: 'l', className: 'stack', style: { gap: 4 } }, [
        React.createElement('span', { key: 'id', className: 'mono', style: { fontSize: 11, color: 'var(--ink-faint)' } },
          claim.id + ' · ' + (agent ? agent.code : claim.agent)),
        React.createElement('div', { key: 't', style: { fontSize: 13.5, fontWeight: 500, lineHeight: 1.35 } }, claim.issue)
      ]),
      React.createElement(StatusPill, { key: 's', status: fix.status })
    ]),
    React.createElement('div', { key: 'risk', className: 'row', style: { gap: 6, marginTop: 8 } }, [
      React.createElement('span', { key: 'i', style: { display: 'inline-flex', width: 18, height: 18, alignItems: 'center', justifyContent: 'center' } },
        React.createElement(SeverityIcon, { tier: tier, size: 10 })),
      React.createElement('span', { key: 'r', className: 'mono faint', style: { fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase' } },
        action.risk + ' · ' + action.kind.replace(/-/g, ' '))
    ]),
    React.createElement('div', { key: 'b', style: { marginTop: 14 } }, body)
  ]);
}
