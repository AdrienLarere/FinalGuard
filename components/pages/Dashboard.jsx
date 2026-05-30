'use client';
/* FinalGuard — Dashboard / history */

import React from 'react';
import { Page, StatusBadge, Stat, Arrow } from '../shared';
import { RUNS, recheckCost } from '@/lib/data';
import { useApp } from '@/lib/appState';

export function Dashboard(props) {
  const go = props.nav;
  const runs = RUNS;
  const { setRecheckTarget } = useApp();

  const totalChecks = runs.length;
  const totalHigh = runs.reduce(function (a, r) { return a + r.highRisk; }, 0);
  const needAttention = runs.filter(function (r) { return r.statusTier === 'high' || r.statusTier === 'critical'; }).length;

  function openRun(r) {
    if (r.statusTier === 'low') return;
    go('results');
  }

  function startRecheck(r) {
    setRecheckTarget(r.id);
    go('new');
  }

  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '40px 28px 90px' } }, [

    React.createElement('div', { key: 'head', className: 'spread', style: { marginBottom: 26, flexWrap: 'wrap', gap: 18 } }, [
      React.createElement('div', { key: 'l' }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Workspace · Artemis Legal'),
        React.createElement('h1', { key: 'h', style: { fontSize: 38, marginTop: 12 } }, 'Document checks')
      ]),
      React.createElement('button', { key: 'b', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'New check', React.createElement(Arrow, null))
    ]),

    React.createElement('div', { key: 'stats', className: 'glass-strong glass', style: { padding: '24px 32px', display: 'flex', gap: 56, marginBottom: 18, flexWrap: 'wrap' } }, [
      React.createElement(Stat, { key: 's1', value: totalChecks, label: 'Checks run' }),
      React.createElement(Stat, { key: 's2', value: needAttention, label: 'Need attention' }),
      React.createElement(Stat, { key: 's3', value: totalHigh, label: 'High-risk findings' })
    ]),

    React.createElement('div', { key: 'table', className: 'glass-solid glass', style: { padding: '6px 0', overflow: 'hidden' } }, [
      React.createElement('div', { key: 'h', className: 'dash-row dash-head' }, [
        React.createElement('span', { key: 1 }, 'Document'),
        React.createElement('span', { key: 2 }, 'Uploaded by'),
        React.createElement('span', { key: 3 }, 'Date'),
        React.createElement('span', { key: 4 }, 'Status'),
        React.createElement('span', { key: 5, style: { textAlign: 'right' } }, 'Claims'),
        React.createElement('span', { key: 6, style: { textAlign: 'right' } }, 'High-risk'),
        React.createElement('span', { key: 7, style: { textAlign: 'right' } }, '')
      ]),
      runs.map(function (r) {
        const processing = r.statusTier === 'low';
        return React.createElement('div', {
          key: r.id,
          className: 'dash-row dash-body' + (processing ? ' is-processing' : ''),
          onClick: function () { openRun(r); }
        }, [
          React.createElement('span', { key: 1, className: 'stack', style: { gap: 3 } }, [
            React.createElement('span', { key: 'n', style: { fontWeight: 500, fontSize: 14.5 } }, r.name),
            React.createElement('span', { key: 't', className: 'faint', style: { fontSize: 12 } }, r.type)
          ]),
          React.createElement('span', { key: 2, className: 'muted', style: { fontSize: 13.5 } }, r.uploadedBy),
          React.createElement('span', { key: 3, className: 'muted mono', style: { fontSize: 12.5 } }, r.date),
          React.createElement('span', { key: 4 },
            processing
              ? React.createElement('span', { className: 'badge st-low' }, React.createElement('span', { className: 'fg-pulse-dot' }), 'Processing')
              : React.createElement(StatusBadge, { label: r.status, tier: r.statusTier })),
          React.createElement('span', { key: 5, className: 'mono tnum', style: { textAlign: 'right', fontSize: 13.5 } }, processing ? '—' : r.claims),
          React.createElement('span', { key: 6, className: 'mono tnum', style: { textAlign: 'right', fontSize: 13.5, fontWeight: r.highRisk > 0 ? 600 : 400 } }, processing ? '—' : r.highRisk),
          React.createElement('span', { key: 7, style: { textAlign: 'right' } },
            processing ? null : React.createElement('div', { className: 'row', style: { gap: 6, justifyContent: 'flex-end' } }, [
              React.createElement('button', {
                key: 'rc', className: 'btn btn-ghost btn-sm',
                title: 'From $' + recheckCost(r.changedPages || 0),
                onClick: function (e) { e.stopPropagation(); startRecheck(r); }
              }, 'Recheck'),
              React.createElement('button', {
                key: 'pdf', className: 'btn btn-ghost btn-sm',
                onClick: function (e) { e.stopPropagation(); go('pdf'); }
              }, 'PDF')
            ]))
        ]);
      })
    ]),

    React.createElement('p', { key: 'foot', className: 'faint', style: { fontSize: 12.5, marginTop: 16, textAlign: 'center' } },
      'Each row opens its full audit. FinalGuard reports evidence and risk — it does not certify a document as legally safe.')
  ]);
}
