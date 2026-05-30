'use client';
/* FinalGuard — editor left pane. Renders the editor state's sections as readable paragraphs.
   Each flagged span is a styled <span> with status-driven classes; clicking focuses the fix card. */

import React from 'react';
import { tierOf, claimById } from '@/lib/dataAudit';

function Span(props) {
  const { part, isFocused, onClick, spanRef } = props;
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
          return React.createElement('p', { key: pi, className: 'ed-para' },
            parts.map(function (part, k) {
              if (part.kind === 'text') return React.createElement(React.Fragment, { key: k }, part.value);
              const isFocused = focusedId === part.claimId
                || (focusedId === 'C-09' && part.claimId === 'C-09b')
                || (focusedId === 'C-09b' && part.claimId === 'C-09');
              const ref = focusRefMap ? function (el) {
                if (el) focusRefMap[part.claimId] = el;
              } : null;
              return React.createElement(Span, {
                key: k, part: part, isFocused: isFocused,
                spanRef: ref, onClick: onFocusClaim
              });
            })
          );
        })
      ]);
    })
  ]);
}
