'use client';
/* FinalGuard — editor left pane. Renders the editor state's sections as readable paragraphs.
   Each flagged span is a styled <span> with status-driven classes; clicking focuses the fix card. */

import React from 'react';
import { tierOf } from '@/lib/dataAudit';
import { useApp } from '@/lib/appState';
import { activeReport } from '@/lib/activeReport';

function Span(props) {
  const { part, isFocused, onClick, spanRef, claimById } = props;
  const claim = claimById(part.claimId);
  const tier = claim ? tierOf(claim.status) : 'low';
  const statusClass = 'ed-span ed-span--' + part.status + ' cl cl-' + tier
    + (isFocused ? ' is-focused' : '')
    + (part.removed ? ' ed-span--removed' : '');

  /* For applied fixes that changed the text, show a small marker. */
  const showDiff = part.status === 'applied' && !part.removed && part.currentText !== part.originalText;
  const display = part.removed ? '— removed —' : part.currentText;

  return React.createElement('span', {
    ref: spanRef, className: statusClass,
    onClick: function (e) { e.stopPropagation(); onClick(part.claimId); }
  }, [
    React.createElement('span', { key: 't' }, display),
    showDiff ? React.createElement('span', { key: 'd', className: 'ed-span-diff', title: 'Original: ' + part.originalText }, '↺') : null
  ]);
}

export function DocCanvas(props) {
  const { state, focusedId, onFocusClaim, focusRefMap } = props;
  const { reportSource } = useApp();
  const claimById = activeReport(reportSource).claimById;

  function renderTable(block, pi) {
    return React.createElement('div', { key: pi, className: 'doc-table-wrap ed-table-wrap' }, [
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

  return React.createElement('div', { className: 'ed-canvas' }, [
    React.createElement('div', { key: 'head', className: 'ed-doc-head' }, [
      React.createElement('div', { key: 'c', className: 'mono faint', style: { fontSize: 11.5, letterSpacing: '.04em' } }, state.court),
      React.createElement('div', { key: 'p', style: { fontSize: 13, fontWeight: 500, marginTop: 8, lineHeight: 1.5 } }, state.parties)
    ]),
    React.createElement('hr', { key: 'r', className: 'rule' }),
    state.sections.map(function (s) {
      return React.createElement('section', { key: s.id, className: 'ed-section' }, [
        React.createElement('h4', { key: 'h' }, s.title),
        s.paras.map(function (parts, pi) {
          if (parts && parts.kind === 'table') return renderTable(parts, pi);

          /* Compute paragraph-level tint by inspecting its spans. Focused takes
             precedence over applied; an applied paragraph still gets the orange
             wash when the user has clicked into it from the sidebar. */
          let paraFocused = false;
          let paraApplied = false;
          parts.forEach(function (part) {
            if (part.kind !== 'span') return;
            const m = focusedId === part.claimId
              || (focusedId === 'C-09' && part.claimId === 'C-09b')
              || (focusedId === 'C-09b' && part.claimId === 'C-09');
            if (m) paraFocused = true;
            if (part.status === 'applied') paraApplied = true;
          });
          let paraClass = 'ed-para';
          if (paraFocused) paraClass += ' is-focused';
          else if (paraApplied) paraClass += ' is-applied';

          return React.createElement('p', { key: pi, className: paraClass },
            parts.map(function (part, k) {
              if (part.kind === 'text') return React.createElement(React.Fragment, { key: k }, part.value);
              const isFocused = focusedId === part.claimId
                || (focusedId === 'C-09' && part.claimId === 'C-09b')
                || (focusedId === 'C-09b' && part.claimId === 'C-09');
              const ref = focusRefMap ? function (el) {
                if (el) focusRefMap[part.claimId] = el;
              } : null;
              return React.createElement(Span, {
                key: k, part: part, isFocused: isFocused, claimById: claimById,
                spanRef: ref, onClick: onFocusClaim
              });
            })
          );
        })
      ]);
    })
  ]);
}
