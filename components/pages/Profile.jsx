'use client';
/* FinalGuard — Profile / account. Credits, top-ups (fake), logout. */

import React from 'react';
import { Page, Stat, UserGlyph } from '../shared';
import { useApp } from '@/lib/appState';

const TOPUP_PRESETS = [25, 100, 250, 1000];

export function Profile(props) {
  const go = props.nav;
  const { credits, addCredits, logout } = useApp();
  const [custom, setCustom] = React.useState('');
  const [busy, setBusy] = React.useState(null); // amount being purchased
  const [toast, setToast] = React.useState('');

  function notify(t) { setToast(t); setTimeout(function () { setToast(''); }, 1800); }

  function purchase(amount) {
    if (!amount || amount <= 0) return;
    setBusy(amount);
    // Fake payment latency.
    setTimeout(function () {
      addCredits(amount);
      setBusy(null);
      setCustom('');
      notify('Added $' + amount + ' in credits.');
    }, 900);
  }

  function onLogout() {
    logout();
    go('landing');
  }

  return React.createElement(Page, { style: { maxWidth: 820, margin: '0 auto', padding: '40px 28px 90px' } }, [
    toast ? React.createElement('div', {
      key: 'toast', className: 'glass',
      style: { position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 70, padding: '12px 20px', fontSize: 13.5 }
    }, toast) : null,

    React.createElement('div', { key: 'crumb', className: 'kicker', style: { cursor: 'pointer', marginBottom: 18 }, onClick: function () { go('dashboard'); } }, '← Dashboard'),
    React.createElement('h1', { key: 'h', style: { fontSize: 36, marginBottom: 28 } }, 'Account'),

    /* Identity */
    React.createElement('section', { key: 'who', className: 'glass-strong glass', style: { padding: '24px 28px', marginBottom: 18 } }, [
      React.createElement('div', { key: 'k', className: 'kicker', style: { marginBottom: 14 } }, 'Signed in as'),
      React.createElement('div', { key: 'row', className: 'spread', style: { gap: 18, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', className: 'row', style: { gap: 16 } }, [
          React.createElement('div', { key: 'a', className: 'avatar', title: 'Adrien Larere' }, React.createElement(UserGlyph, null)),
          React.createElement('div', { key: 't', className: 'stack', style: { gap: 4 } }, [
            React.createElement('span', { key: 'n', style: { fontSize: 16, fontWeight: 500 } }, 'Adrien Larere'),
            React.createElement('span', { key: 'e', className: 'muted', style: { fontSize: 13 } }, 'adrien.larere@artemis-legal.com'),
            React.createElement('span', { key: 'w', className: 'faint', style: { fontSize: 12 } }, 'Workspace · Artemis Legal')
          ])
        ]),
        React.createElement('button', { key: 'o', className: 'btn btn-ghost btn-sm', onClick: onLogout }, 'Log out')
      ])
    ]),

    /* Credits */
    React.createElement('section', { key: 'credits', className: 'glass-strong glass', style: { padding: '24px 28px', marginBottom: 18 } }, [
      React.createElement('div', { key: 'k', className: 'kicker', style: { marginBottom: 14 } }, 'Credits'),
      React.createElement('div', { key: 'bal', className: 'spread', style: { alignItems: 'flex-end', marginBottom: 22, gap: 18, flexWrap: 'wrap' } }, [
        React.createElement('div', { key: 'l', className: 'stack', style: { gap: 4 } }, [
          React.createElement('span', { key: 'n', className: 'mono tnum', style: { fontSize: 48, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.02em' } }, '$' + credits),
          React.createElement('span', { key: 'l', className: 'kicker' }, 'Available balance')
        ]),
        React.createElement('span', { key: 'r', className: 'muted', style: { fontSize: 13, maxWidth: 320, textAlign: 'right' } }, 'Credits are $1 each. Each check costs $1 per page, with a 10-page minimum. Rechecks only bill changed pages.')
      ]),
      React.createElement('div', { key: 'kp', className: 'kicker', style: { marginBottom: 10 } }, 'Add credits'),
      React.createElement('div', { key: 'pre', className: 'row', style: { gap: 10, flexWrap: 'wrap', marginBottom: 14 } },
        TOPUP_PRESETS.map(function (amt) {
          const isBusy = busy === amt;
          return React.createElement('button', {
            key: amt,
            className: 'btn btn-ghost btn-sm',
            disabled: !!busy,
            onClick: function () { purchase(amt); }
          }, isBusy
            ? [React.createElement('span', { key: 's', className: 'fg-spinner' }), React.createElement('span', { key: 't' }, 'Adding…')]
            : '+ $' + amt);
        })
      ),
      React.createElement('div', { key: 'cf', className: 'row', style: { gap: 10, flexWrap: 'wrap' } }, [
        React.createElement('input', {
          key: 'i', className: 'input', style: { maxWidth: 200 },
          type: 'number', min: 1, placeholder: 'Custom amount',
          value: custom, onChange: function (e) { setCustom(e.target.value); }
        }),
        React.createElement('button', {
          key: 'b', className: 'btn btn-primary btn-sm', disabled: !!busy || !custom,
          onClick: function () { purchase(parseInt(custom, 10) || 0); }
        }, busy && busy !== TOPUP_PRESETS.find(function (p) { return p === busy; })
          ? [React.createElement('span', { key: 's', className: 'fg-spinner' }), React.createElement('span', { key: 't' }, 'Adding…')]
          : 'Add credits')
      ]),
      React.createElement('p', { key: 'note', className: 'faint', style: { fontSize: 12, marginTop: 16 } },
        'Payment is mocked for the prototype — no real card is charged.')
    ])
  ]);
}
