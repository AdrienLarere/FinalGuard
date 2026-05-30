'use client';
/* FinalGuard — shared components. */

import React from 'react';
import { STATUS } from '@/lib/dataAudit';
import { useApp } from '@/lib/appState';

/* ---- Severity icon: redundant non-colour signal ---- */
export function SeverityIcon(props) {
  const tier = props.tier;
  const s = props.size || 11;
  const stroke = props.on ? '#fff' : '#16140f';
  const fill = props.on ? '#fff' : '#16140f';
  const common = { width: s, height: s, viewBox: '0 0 12 12', className: 'badge-ico', style: props.style };
  if (tier === 'verified') {
    return React.createElement('svg', common,
      React.createElement('path', { d: 'M2.5 6.3l2.2 2.2 4.8-5', stroke: stroke, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }));
  }
  if (tier === 'low') {
    return React.createElement('svg', common,
      React.createElement('rect', { x: 2, y: 5.4, width: 8, height: 1.4, rx: 0.7, fill: fill }));
  }
  if (tier === 'medium') {
    return React.createElement('svg', common, [
      React.createElement('rect', { key: 'b', x: 1.5, y: 1.5, width: 9, height: 9, rx: 1, fill: 'none', stroke: stroke, strokeWidth: 1.2 }),
      React.createElement('path', { key: 'h', d: 'M1.5 6H10.5V10.5H1.5Z', fill: fill, opacity: 0.55 })
    ]);
  }
  if (tier === 'high') {
    return React.createElement('svg', common,
      React.createElement('path', { d: 'M6 1.4L11 10.4H1Z', fill: fill }));
  }
  // critical
  return React.createElement('svg', common,
    React.createElement('rect', { x: 1.6, y: 1.6, width: 8.8, height: 8.8, rx: 1, fill: fill }));
}

/* ---- Status badge ---- */
export function StatusBadge(props) {
  let label = props.label, tier = props.tier;
  if (props.statusKey) {
    const s = STATUS[props.statusKey];
    if (s) { label = s.label; tier = s.tier; }
  }
  const cls = 'badge st-' + tier + (props.className ? ' ' + props.className : '');
  return React.createElement('span', { className: cls, title: label },
    React.createElement(SeverityIcon, { tier: tier, on: tier === 'critical' }),
    React.createElement('span', null, label)
  );
}

/* ---- Logo ---- */
export function LogoMark(props) {
  const sz = props.size || 26;
  return React.createElement('svg', { width: sz, height: sz, viewBox: '0 0 26 26', style: { display: 'block' } }, [
    React.createElement('rect', { key: 'b', x: 5.5, y: 4.5, width: 14, height: 18, rx: 1.5, fill: 'none', stroke: '#16140f', strokeWidth: 1.4 }),
    React.createElement('rect', { key: 'a', x: 2.5, y: 1.5, width: 14, height: 18, rx: 1.5, fill: '#fff', stroke: '#16140f', strokeWidth: 1.4 }),
    React.createElement('path', { key: 'c', d: 'M5.4 10.2l2.6 2.6 5.4-5.8', stroke: '#16140f', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' })
  ]);
}
export function Logo(props) {
  return React.createElement('div', { className: 'logo', onClick: props.onClick },
    React.createElement('span', { className: 'logo-mark' }, React.createElement(LogoMark, null)),
    React.createElement('span', { className: 'logo-word' }, 'Final', React.createElement('b', null, 'Guard'))
  );
}

/* ---- Top bar ---- */
export function TopBar(props) {
  const route = props.route || '';
  const go = props.nav;
  const items = props.items || [];
  return React.createElement('header', { className: 'topbar' }, [
    React.createElement(Logo, { key: 'logo', onClick: function () { go('landing'); } }),
    React.createElement('nav', { key: 'nav', className: 'topbar-nav' }, items.map(function (it) {
      return React.createElement('a', {
        key: it.route,
        className: 'navlink' + (route === it.route ? ' active' : ''),
        onClick: function () { go(it.route); }
      }, it.label);
    })),
    React.createElement('div', { key: 'right', className: 'row', style: { gap: 14 } }, props.right || (
      props.authed
        ? React.createElement(AuthedRight, { nav: go })
        : React.createElement(UnauthedRight, { nav: go })
    ))
  ]);
}

/* ---- Credits chip (mono, clickable to profile) ---- */
export function CreditsChip(props) {
  const { credits } = useApp();
  return React.createElement('button', {
    className: 'credits-chip', onClick: props.onClick, title: 'Available credits'
  }, [
    React.createElement('span', { key: 'd', className: 'credits-dot' }),
    React.createElement('span', { key: 't' }, '$' + credits)
  ]);
}

/* ---- User glyph: white person icon for the avatar ---- */
export function UserGlyph(props) {
  const sz = props.size || 16;
  return React.createElement('svg', {
    width: sz, height: sz, viewBox: '0 0 16 16',
    style: { display: 'block' }, 'aria-hidden': 'true'
  }, [
    React.createElement('circle', { key: 'h', cx: 8, cy: 6, r: 2.6, fill: '#fff' }),
    React.createElement('path', {
      key: 'b', d: 'M2.6 14c0-2.4 2.4-4 5.4-4s5.4 1.6 5.4 4',
      fill: 'none', stroke: '#fff', strokeWidth: 1.6, strokeLinecap: 'round'
    })
  ]);
}

/* ---- Default authed right-side group: New check + credits chip + avatar ---- */
function AuthedRight(props) {
  const go = props.nav;
  return React.createElement('div', { className: 'row', style: { gap: 12 } }, [
    React.createElement('button', { key: 'n', className: 'btn btn-primary btn-sm', onClick: function () { go('new'); } }, 'New check'),
    React.createElement(CreditsChip, { key: 'c', onClick: function () { go('profile'); } }),
    React.createElement('div', {
      key: 'a', className: 'avatar is-link', title: 'Adrien Larere',
      onClick: function () { go('profile'); }
    }, React.createElement(UserGlyph, null))
  ]);
}

/* ---- Default unauthed right-side group: Sign in + Run a check ---- */
function UnauthedRight(props) {
  const go = props.nav;
  return React.createElement('div', { className: 'row', style: { gap: 10 } }, [
    React.createElement('button', { key: 's', className: 'btn btn-ghost btn-sm', onClick: function () { go('login'); } }, 'Sign in'),
    React.createElement('button', { key: 'r', className: 'btn btn-primary btn-sm', onClick: function () { go('new'); } }, 'Run a check')
  ]);
}

/* ---- Stat (label + big number, mono) ---- */
export function Stat(props) {
  return React.createElement('div', { className: 'stack', style: { gap: 4 } }, [
    React.createElement('div', { key: 'n', className: 'mono tnum', style: { fontSize: props.big ? 40 : 28, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.02em' } }, props.value),
    React.createElement('div', { key: 'l', className: 'kicker', style: { letterSpacing: '0.1em' } }, props.label)
  ]);
}

/* ---- Page wrapper with entrance ---- */
export function Page(props) {
  return React.createElement('main', { className: 'fade-up', style: Object.assign({ position: 'relative', zIndex: 1 }, props.style) }, props.children);
}

/* ---- Arrow icon (reused across pages) ---- */
export function Arrow() {
  return React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 16 16', style: { display: 'block' } },
    React.createElement('path', { d: 'M3 8h9M8.5 4l4 4-4 4', stroke: 'currentColor', strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }));
}
