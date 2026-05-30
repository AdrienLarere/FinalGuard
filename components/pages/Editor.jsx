'use client';
/* FinalGuard — Editor page. Two-column: doc canvas + fix sidebar. Toolbar above. */

import React from 'react';
import { Arrow } from '../shared';
import { DocCanvas } from '../editor/DocCanvas';
import { FixSidebar } from '../editor/FixSidebar';
import { DOC } from '@/lib/dataDoc';
import { CLAIMS } from '@/lib/dataAudit';
import {
  createEditorState, applyFix, skipFix, reopenFix, applyAllAuto,
  undo, resetAll, saveState, loadState
} from '@/lib/editor';
import { toMarkdown, download } from '@/lib/exporters';
import { useApp } from '@/lib/appState';

const RUN_ID = 'sample';

export function Editor(props) {
  const go = props.nav;
  const { editorTarget, setEditorTarget } = useApp();

  const [state, setState] = React.useState(function () { return createEditorState(DOC, CLAIMS); });
  const [hydrated, setHydrated] = React.useState(false);
  const [focusedId, setFocusedId] = React.useState(null);
  const [toast, setToast] = React.useState('');
  const focusRefs = React.useRef({}).current;
  const fixRefs = React.useRef({}).current;

  /* Hydrate from localStorage after mount (avoids SSR mismatch). */
  React.useEffect(function () {
    const saved = loadState(RUN_ID);
    if (saved) setState(saved);
    setHydrated(true);
  }, []);

  /* Persist on every change (after first hydration). */
  React.useEffect(function () {
    if (hydrated) saveState(state, RUN_ID);
  }, [state, hydrated]);

  /* Consume incoming focus target. */
  React.useEffect(function () {
    if (editorTarget && editorTarget.focusClaimId) {
      setFocusedId(editorTarget.focusClaimId);
      setTimeout(function () {
        const el = focusRefs[editorTarget.focusClaimId];
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      setEditorTarget(null);
    }
  }, [editorTarget]);

  /* Scroll both panes when focusedId changes (sidebar click, span click, or deep-link). */
  React.useEffect(function () {
    if (!focusedId) return;
    const spanEl = focusRefs[focusedId];
    if (spanEl && spanEl.scrollIntoView) spanEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    /* Fix cards key by C-09 (no card exists for C-09b). */
    const fixKey = focusedId === 'C-09b' ? 'C-09' : focusedId;
    const fixEl = fixRefs[fixKey];
    if (fixEl && fixEl.scrollIntoView) fixEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [focusedId]);

  function notify(t) { setToast(t); setTimeout(function () { setToast(''); }, 1800); }

  function onApply(claimId, payload) {
    setState(function (s) { return applyFix(s, claimId, payload); });
  }
  function onSkip(claimId) {
    setState(function (s) { return skipFix(s, claimId); });
  }
  function onReopen(claimId) {
    setState(function (s) { return reopenFix(s, claimId); });
  }
  function onApplyAllAuto() {
    setState(function (s) {
      const r = applyAllAuto(s, CLAIMS);
      notify('Applied ' + r.count + ' auto-fix' + (r.count === 1 ? '' : 'es') + '.');
      return r.state;
    });
  }
  function onUndo() {
    setState(function (s) { return undo(s); });
  }
  function onResetAll() {
    setState(createEditorState(DOC, CLAIMS));
    notify('Reset to original.');
  }
  function onExport() {
    const md = toMarkdown(state);
    download((state.title || 'document').replace(/\s+/g, '-') + '.md', md, 'text/markdown;charset=utf-8');
    notify('Exported as Markdown.');
  }

  return React.createElement('div', { className: 'ed-page' }, [
    toast ? React.createElement('div', {
      key: 'toast', className: 'glass',
      style: { position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 70, padding: '12px 20px', fontSize: 13.5 }
    }, toast) : null,

    React.createElement('div', { key: 'tb', className: 'ed-toolbar glass-strong glass' }, [
      React.createElement('div', { key: 'l', className: 'row', style: { gap: 14 } }, [
        React.createElement('button', { key: 'b', className: 'btn btn-ghost btn-sm', onClick: function () { go('results'); } }, '← Back to report'),
        React.createElement('div', { key: 'n', className: 'stack', style: { gap: 2 } }, [
          React.createElement('span', { key: 'k', className: 'kicker' }, 'Editor'),
          React.createElement('span', { key: 't', style: { fontSize: 14, fontWeight: 500 } }, state.title)
        ])
      ]),
      React.createElement('div', { key: 'r', className: 'row', style: { gap: 8 } }, [
        React.createElement('button', { key: 'au', className: 'btn btn-primary btn-sm', onClick: onApplyAllAuto }, 'Apply all auto-fixes'),
        React.createElement('button', { key: 'un', className: 'btn btn-ghost btn-sm', onClick: onUndo, disabled: state.history.length === 0 }, 'Undo'),
        React.createElement('button', { key: 'rs', className: 'btn btn-ghost btn-sm', onClick: onResetAll }, 'Reset'),
        React.createElement('button', { key: 'ex', className: 'btn btn-ghost btn-sm', onClick: onExport }, 'Export ↓')
      ])
    ]),

    React.createElement('div', { key: 'grid', className: 'ed-grid' }, [
      React.createElement(DocCanvas, {
        key: 'dc',
        state: state, focusedId: focusedId,
        onFocusClaim: setFocusedId, focusRefMap: focusRefs
      }),
      React.createElement(FixSidebar, {
        key: 'fs',
        state: state, focusedId: focusedId,
        onFocusClaim: setFocusedId,
        onApply: onApply, onSkip: onSkip, onReopen: onReopen,
        fixRefMap: fixRefs
      })
    ])
  ]);
}
