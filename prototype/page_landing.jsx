/* global React, Page, StatusBadge, SeverityIcon */
/* FinalGuard — Landing */

const FG_STEPS = [
  { n: '01', k: 'Upload', d: 'Drop in a draft document and any supporting evidence. PDF, DOCX or pasted text.' },
  { n: '02', k: 'Extract', d: 'Every legal, factual, procedural and citation claim is pulled out and mapped.' },
  { n: '03', k: 'Verify', d: 'Each claim is routed to the specialist that knows the one way it can be wrong.' },
  { n: '04', k: 'Export', d: 'A single audit — on-page and as a PDF — with every sub-report attached.' }
];

const FG_FAILURES = [
  { t: 'Fake citation', tier: 'critical', d: 'A case or statute that does not exist.' },
  { t: 'Real case, wrong proposition', tier: 'high', d: 'A genuine authority cited for something it never held.' },
  { t: 'Quote out of context', tier: 'medium', d: 'Accurate words, meaning changed by omission.' },
  { t: 'Wrong jurisdiction', tier: 'high', d: 'The wrong body of law applied to the matter.' },
  { t: 'Outdated law', tier: 'high', d: 'A provision overturned, repealed or superseded.' },
  { t: 'Unsupported fact', tier: 'medium', d: 'An assertion the uploaded evidence does not back.' },
  { t: 'Procedural overclaim', tier: 'high', d: 'A deadline or step stated more strongly than the rules allow.' },
  { t: 'Remedy mismatch', tier: 'high', d: 'A remedy that does not fit the route or the facts.' },
  { t: 'Fallacious argument', tier: 'high', d: 'Circular reasoning, false cause, an unsupported leap.' },
  { t: 'Broken source', tier: 'critical', d: 'A link or reference that no longer resolves.' },
  { t: 'Unsafe certainty', tier: 'medium', d: '"No defence", "guaranteed" — confidence the case cannot carry.' },
  { t: 'Internal contradiction', tier: 'critical', d: 'The document disagrees with itself on a date, sum or party.' }
];

function Landing(props) {
  const go = props.nav;
  return React.createElement(Page, { style: { maxWidth: 1180, margin: '0 auto', padding: '64px 28px 110px' } }, [

    // Hero (lighter glass)
    React.createElement('section', { key: 'hero', className: 'glass', style: { padding: '72px 64px', overflow: 'hidden', position: 'relative' } },
      React.createElement('div', { style: { maxWidth: 760 } }, [
        React.createElement('div', { key: 'k', className: 'kicker' }, 'Legal-document verification'),
        React.createElement('h1', { key: 'h', style: { fontSize: 'clamp(40px, 6.2vw, 78px)', marginTop: 22, lineHeight: 0.98 } },
          'The final check', React.createElement('br', null), 'before you file.'),
        React.createElement('p', { key: 'p', className: 'measure', style: { fontSize: 20, color: 'var(--ink-soft)', marginTop: 26, lineHeight: 1.45 } },
          'FinalGuard breaks a document into individual claims, routes each to the right specialist verifier, and returns one clear audit of what is supported, unsupported, risky or outdated. It reports evidence and risk — never that a document is "safe".'),
        React.createElement('div', { key: 'cta', className: 'row', style: { gap: 12, marginTop: 38, flexWrap: 'wrap' } }, [
          React.createElement('button', { key: 'r', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'Run a check', React.createElement(Arrow, null)),
          React.createElement('button', { key: 's', className: 'btn btn-ghost btn-lg', onClick: function () { go('results'); } }, 'View sample report')
        ])
      ])
    ),

    // Steps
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

    // Failure modes
    React.createElement('section', { key: 'fail', style: { marginTop: 64 } }, [
      React.createElement('div', { key: 'head', className: 'spread', style: { alignItems: 'flex-end', marginBottom: 22 } }, [
        React.createElement('div', { key: 'l' }, [
          React.createElement('div', { key: 'k', className: 'kicker' }, 'What it catches'),
          React.createElement('h2', { key: 'h', style: { fontSize: 34, marginTop: 12 } }, 'Twelve ways a filing goes wrong.')
        ]),
        React.createElement('div', { key: 'r', className: 'muted', style: { fontSize: 13.5, maxWidth: 280, textAlign: 'right' } }, 'Each is checked by the specialist that understands that one failure.')
      ]),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 } },
        FG_FAILURES.map(function (f) {
          return React.createElement('div', { key: f.t, className: 'glass-strong glass', style: { padding: '20px 20px' } }, [
            React.createElement('div', { key: 'top', className: 'row', style: { gap: 10 } }, [
              React.createElement('span', { key: 'i', style: { display: 'inline-flex', width: 22, height: 22, border: '1px solid var(--hair)', borderRadius: 4, alignItems: 'center', justifyContent: 'center', flex: 'none' } },
                React.createElement(SeverityIcon, { tier: f.tier, size: 11 })),
              React.createElement('div', { key: 't', style: { fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em' } }, f.t)
            ]),
            React.createElement('p', { key: 'd', style: { fontSize: 13, color: 'var(--ink-soft)', marginTop: 11, lineHeight: 1.5 } }, f.d)
          ]);
        })
      )
    ]),

    // Closing line
    React.createElement('section', { key: 'close', className: 'glass', style: { marginTop: 36, padding: '40px 44px' } },
      React.createElement('div', { className: 'spread', style: { gap: 28, flexWrap: 'wrap' } }, [
        React.createElement('p', { key: 't', style: { fontSize: 22, maxWidth: 640, lineHeight: 1.35, letterSpacing: '-0.01em' } },
          'FinalGuard is the last check before you file — not a replacement for a lawyer’s judgement.'),
        React.createElement('button', { key: 'b', className: 'btn btn-primary btn-lg', onClick: function () { go('new'); } }, 'Run a check', React.createElement(Arrow, null))
      ])
    )
  ]);
}

function Arrow() {
  return React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 16 16', style: { display: 'block' } },
    React.createElement('path', { d: 'M3 8h9M8.5 4l4 4-4 4', stroke: 'currentColor', strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }));
}

window.Landing = Landing;
window.Arrow = Arrow;
