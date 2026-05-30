'use client';
/* FinalGuard — Landing */

import React from 'react';
import { Page, SeverityIcon, Arrow } from '../shared';

const FG_STEPS = [
  { n: '01', k: 'Upload', d: 'Drop in a draft document and any supporting evidence. PDF, DOCX or pasted text.' },
  { n: '02', k: 'Extract', d: 'Every legal, factual, procedural and citation claim is pulled out and mapped.' },
  { n: '03', k: 'Verify', d: 'Each claim is routed to the specialist that knows the one way it can be wrong.' },
  { n: '04', k: 'Export', d: 'A single audit — on-page and as a PDF — with every sub-report attached.' }
];

const FG_FAILURES = [
  { t: 'Fake citation', d: 'A case or statute that does not exist.' },
  { t: 'Source doesn’t support the claim', d: 'A real source cited for something it doesn’t actually say.' },
  { t: 'Wrong jurisdiction', d: 'The wrong body of law applied to the matter.' },
  { t: 'Outdated law', d: 'A provision overturned, repealed or superseded.' },
  { t: 'Internal contradiction', d: 'The document disagrees with itself on a date, sum or party.' },
  { t: 'Broken source', d: 'A link or reference that no longer resolves.' },
  { t: 'Spelling, grammar & typos', d: 'Typos on names, sums and dates — the precision bugs spellcheck won’t catch.' },
  { t: 'Calculation error', d: 'Sums that don’t reconcile, interest computed wrong, dates that don’t line up.' },
  { t: 'Procedural overclaim', d: 'A deadline or step stated more strongly than the rules allow.' },
  { t: 'Remedy mismatch', d: 'A remedy that does not fit the route or the facts.' }
];

export function Landing(props) {
  const go = props.nav;
  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '64px 28px 110px' } }, [

    React.createElement('section', { key: 'hero', className: 'glass', style: { padding: '72px 64px', overflow: 'hidden', position: 'relative' } },
      React.createElement('div', { style: { maxWidth: 760 } }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Legal-document verification'),
        React.createElement('h1', { key: 'h', style: { fontSize: 'clamp(40px, 6.2vw, 78px)', marginTop: 22, lineHeight: 0.98 } },
          'The final check', React.createElement('br', null), 'before you file.'),
        React.createElement('p', { key: 'p', className: 'measure', style: { fontSize: 20, color: 'var(--ink-soft)', marginTop: 26, lineHeight: 1.45 } },
          'FinalGuard breaks a document into individual claims, routes each to the right specialist verifier, and returns one clear audit of what is supported, unsupported, risky or outdated. It reports evidence and risk — never that a document is "safe".'),
        React.createElement('div', { key: 'cta', className: 'row', style: { gap: 12, marginTop: 38, flexWrap: 'wrap' } }, [
          React.createElement('button', { key: 'r', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'Run a check', React.createElement(Arrow, null)),
          React.createElement('button', { key: 's', className: 'btn btn-ghost btn-lg', onClick: function () { go('samplereport'); } }, 'View sample report')
        ])
      ])
    ),

    React.createElement('section', { key: 'steps', style: { marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 } },
      FG_STEPS.map(function (s, i) {
        return React.createElement('div', { key: s.k, className: 'glass-strong glass', style: { padding: '26px 24px', position: 'relative' } }, [
          React.createElement('div', { key: 'n', className: 'mono', style: { fontSize: 13, color: 'var(--ink-faint)' } }, s.n),
          React.createElement('div', { key: 'k', style: { fontSize: 21, fontWeight: 500, marginTop: 14, letterSpacing: '-0.02em' } }, s.k),
          React.createElement('p', { key: 'd', style: { fontSize: 13.5, color: 'var(--ink-soft)', marginTop: 10, lineHeight: 1.5 } }, s.d),
          i < 3 ? React.createElement('span', { key: 'ar', style: { position: 'absolute', right: -16, top: '50%', zIndex: 2, color: 'var(--ink-faint)' } }, '→') : null
        ]);
      })
    ),

    React.createElement('section', { key: 'fail', style: { marginTop: 64 } }, [
      React.createElement('div', { key: 'head', className: 'spread', style: { alignItems: 'flex-end', marginBottom: 22 } }, [
        React.createElement('div', { key: 'l' }, [
          React.createElement('div', { key: 'k', className: 'kicker' }, 'What it catches'),
          React.createElement('h2', { key: 'h', style: { fontSize: 34, marginTop: 12 } }, 'Ten ways a filing goes wrong.')
        ]),
        React.createElement('div', { key: 'r', className: 'muted', style: { fontSize: 13.5, maxWidth: 280, textAlign: 'right' } }, 'Each is checked by the specialist that understands that one failure.')
      ]),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 } },
        FG_FAILURES.map(function (f) {
          return React.createElement('div', { key: f.t, className: 'glass-strong glass', style: { padding: '20px 20px' } }, [
            React.createElement('div', { key: 'top', className: 'row', style: { gap: 10 } }, [
              React.createElement('span', { key: 'i', style: { display: 'inline-flex', width: 22, height: 22, border: '1px solid var(--hair)', borderRadius: 4, alignItems: 'center', justifyContent: 'center', flex: 'none' } },
                React.createElement(SeverityIcon, { tier: 'medium', size: 11 })),
              React.createElement('div', { key: 't', style: { fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em' } }, f.t)
            ]),
            React.createElement('p', { key: 'd', style: { fontSize: 13, color: 'var(--ink-soft)', marginTop: 11, lineHeight: 1.5 } }, f.d)
          ]);
        })
      )
    ]),

    React.createElement('section', { key: 'close', className: 'glass', style: { marginTop: 36, padding: '40px 44px' } },
      React.createElement('div', { className: 'spread', style: { gap: 28, flexWrap: 'wrap' } }, [
        React.createElement('p', { key: 't', style: { fontSize: 22, maxWidth: 640, lineHeight: 1.35, letterSpacing: '-0.01em' } },
          'FinalGuard is the last check before you file — not a replacement for a lawyer’s judgement.'),
        React.createElement('button', { key: 'b', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'Run a check', React.createElement(Arrow, null))
      ])
    )
  ]);
}
