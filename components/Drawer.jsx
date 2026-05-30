'use client';
/* FinalGuard — Issue / Sub-report drawer. Controlled: props.view = {type:'issue'|'agent', id} | null */

import React from 'react';
import { createPortal } from 'react-dom';
import { StatusBadge, SeverityIcon } from './shared';
import { STATUS, CLAIMS, claimById } from '@/lib/dataAudit';
import { AGENT_BY_CODE } from '@/lib/data';

const EVIDENCE_GAPS = [
  'Proof of service for two of the three pleaded notices of default.',
  'A loss calculation reconciling the £148,500 and £184,500 figures.',
  'Witness statement supporting the 11 instances of late delivery.'
];

function DrawerField(props) {
  return React.createElement('div', { className: 'stack', style: { gap: 6 } }, [
    React.createElement('div', { key: 'l', className: 'kicker', style: { letterSpacing: '0.1em' } }, props.label),
    React.createElement('div', { key: 'v', style: { fontSize: 14, lineHeight: 1.55, color: props.muted ? 'var(--ink-soft)' : 'var(--ink)' } }, props.children)
  ]);
}

function IssueView(props) {
  const c = claimById(props.id);
  if (!c) return null;
  const agent = AGENT_BY_CODE[c.agent];
  return React.createElement('div', { className: 'stack', style: { gap: 22 } }, [
    React.createElement('div', { key: 'hd', className: 'spread', style: { alignItems: 'flex-start' } }, [
      React.createElement('div', { key: 'l', className: 'stack', style: { gap: 8 } }, [
        React.createElement('span', { key: 'id', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, 'Issue ' + c.id),
        React.createElement('h3', { key: 'i', style: { fontSize: 21, maxWidth: 360 } }, c.issue)
      ]),
      React.createElement(StatusBadge, { key: 'b', statusKey: c.status })
    ]),
    React.createElement('div', { key: 'meta', className: 'row', style: { gap: 8, flexWrap: 'wrap' } }, [
      React.createElement('span', { key: 't', className: 'chip' }, c.type),
      React.createElement('span', { key: 'a', className: 'chip' }, agent ? agent.code + ' · ' + agent.name : c.agent),
      c.human ? React.createElement('span', { key: 'h', className: 'chip', style: { borderColor: 'var(--ink)', color: 'var(--ink)' } }, 'Human review required') : null
    ]),
    React.createElement('hr', { key: 'r1', className: 'rule' }),
    React.createElement(DrawerField, { key: 'orig', label: 'Claim, as it appears' },
      React.createElement('span', { style: { fontStyle: 'italic' } }, '“' + c.text + '”')),
    React.createElement(DrawerField, { key: 'why', label: 'Why it was flagged' }, c.why),
    React.createElement(DrawerField, { key: 'out', label: 'Agent output', muted: true }, c.output),
    React.createElement('div', { key: 'rev', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 } }, [
      React.createElement(DrawerField, { key: 's', label: 'Source reviewed', muted: true }, c.source),
      React.createElement(DrawerField, { key: 'e', label: 'Evidence reviewed', muted: true }, c.evidence)
    ]),
    React.createElement('hr', { key: 'r2', className: 'rule' }),
    c.fix && c.fix !== '—'
      ? React.createElement('div', { key: 'fix', className: 'glass', style: { background: 'rgba(22,20,15,0.04)', border: '1px solid var(--hair)', borderRadius: 4, padding: '16px 18px' } },
          React.createElement(DrawerField, { label: 'Suggested rewrite' }, c.fix))
      : React.createElement('div', { key: 'ok', className: 'row', style: { gap: 10, color: 'var(--ink-soft)', fontSize: 13.5 } },
          React.createElement(SeverityIcon, { tier: 'verified', size: 13 }), 'No change required — this claim checks out.')
  ]);
}

function AgentView(props) {
  const agent = AGENT_BY_CODE[props.id];
  if (!agent) return null;
  const claims = CLAIMS.filter(function (c) { return c.agent === props.id; });
  const isEvd = props.id === 'EVD';
  return React.createElement('div', { className: 'stack', style: { gap: 20 } }, [
    React.createElement('div', { key: 'hd', className: 'stack', style: { gap: 10 } }, [
      React.createElement('span', { key: 'c', className: 'mono', style: { fontSize: 12, color: 'var(--ink-faint)' } }, agent.code + ' · ' + agent.layer + ' agent'),
      React.createElement('h3', { key: 'n', style: { fontSize: 23 } }, agent.name),
      React.createElement('p', { key: 'b', style: { fontSize: 14.5, color: 'var(--ink-soft)', lineHeight: 1.5 } }, agent.blurb)
    ]),
    React.createElement('hr', { key: 'r', className: 'rule' }),
    React.createElement('div', { key: 'lab', className: 'kicker' }, isEvd ? 'Evidence still needed' : (claims.length + ' claim' + (claims.length === 1 ? '' : 's') + ' reviewed')),

    isEvd
      ? React.createElement('div', { key: 'gaps', className: 'stack', style: { gap: 10 } }, EVIDENCE_GAPS.map(function (g, i) {
          return React.createElement('div', { key: i, className: 'row', style: { gap: 10, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.5 } }, [
            React.createElement('span', { key: 'i', style: { marginTop: 3 } }, React.createElement(SeverityIcon, { tier: 'medium', size: 12 })),
            React.createElement('span', { key: 't' }, g)
          ]);
        }))
      : React.createElement('div', { key: 'list', className: 'stack', style: { gap: 8 } }, claims.map(function (c) {
          return React.createElement('button', {
            key: c.id,
            onClick: function () { props.onNavigate({ type: 'issue', id: c.id }); },
            style: { textAlign: 'left', border: '1px solid var(--hair)', background: 'var(--glass-strong)', borderRadius: 4, padding: '13px 15px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 9 }
          }, [
            React.createElement('div', { key: 'r', className: 'spread', style: { gap: 10 } }, [
              React.createElement('span', { key: 'id', className: 'mono', style: { fontSize: 11, color: 'var(--ink-faint)' } }, c.id),
              React.createElement(StatusBadge, { key: 'b', statusKey: c.status })
            ]),
            React.createElement('span', { key: 't', style: { fontSize: 13.5, lineHeight: 1.45 } }, '“' + c.text + '”')
          ]);
        }))
  ]);
}

export function Drawer(props) {
  const view = props.view;
  const open = !!view;

  React.useEffect(function () {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(e) { if (e.key === 'Escape') props.onClose(); }
    window.addEventListener('keydown', onKey);
    return function () {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, props.onClose]);

  if (!open) return null;
  if (typeof document === 'undefined') return null;

  const isAgent = view.type === 'agent';
  const tree = React.createElement(React.Fragment, null, [
    React.createElement('div', { key: 'scrim', className: 'drawer-scrim', onClick: props.onClose }),
    React.createElement('aside', { key: 'd', className: 'drawer' }, [
      React.createElement('div', { key: 'top', className: 'spread', style: { padding: '18px 26px', borderBottom: '1px solid var(--hair)', flex: 'none' } }, [
        React.createElement('span', { key: 'l', className: 'kicker' }, isAgent ? 'Sub-report' : 'Issue detail'),
        React.createElement('button', { key: 'x', className: 'btn btn-ghost btn-sm', onClick: props.onClose, style: { padding: '6px 11px' } }, 'Close  ✕')
      ]),
      React.createElement('div', { key: 'body', style: { padding: '26px', overflowY: 'auto', flex: 1, minHeight: 0 } },
        isAgent
          ? React.createElement(AgentView, { id: view.id, onNavigate: props.onNavigate })
          : React.createElement(IssueView, { id: view.id }))
    ])
  ]);
  return createPortal(tree, document.body);
}
