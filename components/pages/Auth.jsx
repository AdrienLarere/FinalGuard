'use client';
/* FinalGuard — Login / Sign-up */

import React from 'react';
import { Page, Logo } from '../shared';

export function Auth(props) {
  const go = props.nav;
  const [mode, setMode] = React.useState('signin');
  const isUp = mode === 'signup';

  function submit(e) {
    e.preventDefault();
    props.onAuth && props.onAuth();
    go('dashboard');
  }

  function goBack() {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      go('demo');
    }
  }

  return React.createElement(Page, { style: { minHeight: 'calc(100vh - 0px)', display: 'grid', placeItems: 'center', padding: '48px 24px' } },
    React.createElement('div', { className: 'glass-strong glass', style: { width: 'min(460px, 96vw)', padding: '40px 38px', position: 'relative' } }, [

      React.createElement('button', {
        key: 'back', className: 'kicker',
        onClick: goBack, type: 'button',
        style: { position: 'absolute', top: 20, left: 20, background: 'transparent', border: 0, padding: '6px 10px', cursor: 'pointer', color: 'var(--ink-faint)' }
      }, '← Back'),

      React.createElement('div', { key: 'lg', style: { display: 'flex', justifyContent: 'center', marginBottom: 26 } }, React.createElement(Logo, { onClick: function () { go('landing'); } })),

      React.createElement('div', { key: 'kk', className: 'kicker', style: { textAlign: 'center' } }, isUp ? 'Create your workspace' : 'Welcome back'),
      React.createElement('h1', { key: 'h', style: { fontSize: 27, textAlign: 'center', marginTop: 10, marginBottom: 26 } }, isUp ? 'Set up FinalGuard' : 'Sign in to FinalGuard'),

      React.createElement('div', { key: 'sso', className: 'stack', style: { gap: 10, marginBottom: 18 } }, [
        React.createElement('button', { key: 'g', className: 'btn btn-ghost', style: { width: '100%' }, onClick: submit }, 'Continue with Google'),
        React.createElement('button', { key: 's', className: 'btn btn-ghost', style: { width: '100%' }, onClick: submit }, 'Continue with SSO')
      ]),

      React.createElement('div', { key: 'or', className: 'row', style: { gap: 12, margin: '4px 0 18px' } }, [
        React.createElement('div', { key: 'l', className: 'rule', style: { flex: 1 } }),
        React.createElement('span', { key: 't', className: 'kicker' }, 'or'),
        React.createElement('div', { key: 'r', className: 'rule', style: { flex: 1 } })
      ]),

      React.createElement('form', { key: 'form', className: 'stack', style: { gap: 14 }, onSubmit: submit }, [
        isUp ? React.createElement('div', { key: 'firm', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Firm name'),
          React.createElement('input', { key: 'i', className: 'input', placeholder: 'Adeyemi & Partners LLP', defaultValue: '' })
        ]) : null,
        React.createElement('div', { key: 'email', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Work email'),
          React.createElement('input', { key: 'i', className: 'input', type: 'email', placeholder: 'you@firm.com', defaultValue: 'adrien.larere@artemis-legal.com' })
        ]),
        React.createElement('div', { key: 'pw', className: 'field' }, [
          React.createElement('div', { key: 'l', className: 'spread' }, [
            React.createElement('label', { key: 'a', style: { margin: 0 } }, 'Password'),
            !isUp ? React.createElement('a', { key: 'b', className: 'faint', style: { fontSize: 12, cursor: 'pointer' } }, 'Forgot?') : null
          ]),
          React.createElement('input', { key: 'i', className: 'input', type: 'password', placeholder: '••••••••', defaultValue: '••••••••••' })
        ]),
        isUp ? React.createElement('div', { key: 'role', className: 'field' }, [
          React.createElement('label', { key: 'l' }, 'Your role'),
          React.createElement('select', { key: 'i', className: 'select', defaultValue: 'Lawyer' }, ['Lawyer', 'Paralegal', 'Compliance', 'Operations'].map(function (r) { return React.createElement('option', { key: r }, r); }))
        ]) : null,
        React.createElement('button', { key: 'sub', className: 'btn btn-primary', style: { width: '100%', marginTop: 4 }, type: 'submit' }, isUp ? 'Create workspace' : 'Sign in')
      ]),

      React.createElement('div', { key: 'switch', style: { textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--ink-soft)' } }, [
        isUp ? 'Already have a workspace? ' : 'New to FinalGuard? ',
        React.createElement('a', { key: 'a', style: { fontWeight: 500, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }, onClick: function () { setMode(isUp ? 'signin' : 'signup'); } }, isUp ? 'Sign in' : 'Create a workspace')
      ])
    ])
  );
}
