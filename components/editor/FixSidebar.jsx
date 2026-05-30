'use client';
/* FinalGuard — editor right pane. Filter, summary stats, and the list of FixCards. */

import React from 'react';
import { FixCard } from './FixCard';
import { TIER_ORDER, tierOf } from '@/lib/dataAudit';
import { useApp } from '@/lib/appState';
import { activeReport } from '@/lib/activeReport';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'applied', label: 'Applied' },
  { key: 'skipped', label: 'Skipped' },
  { key: 'advisory', label: 'Advisory' }
];

export function FixSidebar(props) {
  const { state, focusedId, onFocusClaim, onApply, onSkip, onReopen, fixRefMap } = props;
  const { reportSource } = useApp();
  const { CLAIM_BY_ID, CATEGORIES } = activeReport(reportSource);
  const [filter, setFilter] = React.useState('all');
  const [category, setCategory] = React.useState('all');

  const fixIds = Object.keys(state.fixes);
  const counts = fixIds.reduce(function (acc, id) {
    const f = state.fixes[id];
    acc[f.status] = (acc[f.status] || 0) + 1;
    return acc;
  }, { pending: 0, applied: 0, skipped: 0, reviewed: 0 });

  const sorted = fixIds
    .map(function (id) { return { claim: CLAIM_BY_ID[id], fix: state.fixes[id] }; })
    .filter(function (entry) { return entry.claim; })
    .sort(function (a, b) {
      return TIER_ORDER[tierOf(b.claim.status)] - TIER_ORDER[tierOf(a.claim.status)];
    });

  const filtered = sorted.filter(function (e) {
    let statusMatch;
    if (filter === 'all') statusMatch = true;
    else if (filter === 'advisory') statusMatch = e.claim.fixAction && e.claim.fixAction.risk === 'advisory';
    else statusMatch = e.fix.status === filter;
    const categoryMatch = category === 'all' || e.claim.agent === category;
    return statusMatch && categoryMatch;
  });

  return React.createElement('aside', { className: 'ed-sidebar' }, [
    React.createElement('div', { key: 'head', className: 'ed-sidebar-head' }, [
      React.createElement('div', { key: 'row', className: 'spread', style: { gap: 14, alignItems: 'center', flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Findings'),
        React.createElement('div', { key: 's', className: 'ed-counts' }, [
          React.createElement('span', { key: 'p' }, [
            React.createElement('b', { key: 'b', className: 'mono' }, counts.pending),
            ' pending'
          ]),
          React.createElement('span', { key: 'a' }, [
            React.createElement('b', { key: 'b', className: 'mono' }, counts.applied),
            ' applied'
          ]),
          React.createElement('span', { key: 'r' }, [
            React.createElement('b', { key: 'b', className: 'mono' }, counts.reviewed),
            ' reviewed'
          ]),
          React.createElement('span', { key: 's' }, [
            React.createElement('b', { key: 'b', className: 'mono' }, counts.skipped),
            ' skipped'
          ])
        ])
      ])
    ]),
    React.createElement('div', { key: 'filt', className: 'ed-filter' }, FILTERS.map(function (f) {
      return React.createElement('button', {
        key: f.key,
        className: 'ed-filter-chip' + (filter === f.key ? ' is-on' : ''),
        onClick: function () { setFilter(f.key); }
      }, f.label);
    })),
    React.createElement('div', { key: 'catf', className: 'ed-filter-cat' }, [
      React.createElement('span', { key: 'l', className: 'kicker' }, 'Category'),
      React.createElement('select', {
        key: 's', className: 'select ed-select',
        value: category, onChange: function (e) { setCategory(e.target.value); }
      }, [
        React.createElement('option', { key: 'all', value: 'all' }, 'All categories'),
        ...CATEGORIES.map(function (cat) {
          return React.createElement('option', { key: cat.agent, value: cat.agent }, cat.label);
        })
      ])
    ]),
    React.createElement('div', { key: 'list', className: 'ed-fix-list' },
      filtered.length === 0
        ? React.createElement('p', { className: 'muted', style: { fontSize: 13, padding: '20px 4px' } }, 'No findings in this view.')
        : filtered.map(function (e) {
            const focusedMatch = focusedId === e.claim.id
              || (focusedId === 'C-09b' && e.claim.id === 'C-09')
              || (focusedId === 'C-09' && e.claim.id === 'C-09b');
            return React.createElement(FixCard, {
              key: e.claim.id,
              claim: e.claim, fix: e.fix,
              isFocused: focusedMatch,
              cardRef: fixRefMap ? function (el) { if (el) fixRefMap[e.claim.id] = el; } : null,
              onFocus: onFocusClaim,
              onApply: function (payload) { onApply(e.claim.id, payload); },
              onSkip: function () { onSkip(e.claim.id); },
              onReopen: function () { onReopen(e.claim.id); }
            });
          })
    )
  ]);
}
