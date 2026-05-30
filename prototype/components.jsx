/* global React */
/* FinalGuard — shared components. Exported to window for cross-file use. */

const TIER_ORDER = { verified: 0, low: 1, medium: 2, high: 3, critical: 4 };

function tierOf(statusKey) {
  const s = window.FG_STATUS && window.FG_STATUS[statusKey];
  return s ? s.tier : (statusKey || 'low');
}
function claimById(id) {
  if (!id) return null;
  if (id === 'C-09b') id = 'C-09';
  return (window.FG_CLAIM_BY_ID || {})[id] || null;
}

/* ---- Severity icon: redundant non-colour signal ---- */
function SeverityIcon(props) {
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
function StatusBadge(props) {
  // either statusKey (looks up label+tier) or explicit label+tier
  let label = props.label, tier = props.tier;
  if (props.statusKey) {
    const s = window.FG_STATUS[props.statusKey];
    if (s) { label = s.label; tier = s.tier; }
  }
  const cls = 'badge st-' + tier + (props.className ? ' ' + props.className : '');
  return React.createElement('span', { className: cls, title: label },
    React.createElement(SeverityIcon, { tier: tier, on: tier === 'critical' }),
    React.createElement('span', null, label)
  );
}

/* ---- Logo ---- */
function LogoMark(props) {
  const sz = props.size || 26;
  // A stack of sheets with a check — abstract "checked paper". Simple shapes only.
  return React.createElement('svg', { width: sz, height: sz, viewBox: '0 0 26 26', style: { display: 'block' } }, [
    React.createElement('rect', { key: 'b', x: 5.5, y: 4.5, width: 14, height: 18, rx: 1.5, fill: 'none', stroke: '#16140f', strokeWidth: 1.4 }),
    React.createElement('rect', { key: 'a', x: 2.5, y: 1.5, width: 14, height: 18, rx: 1.5, fill: '#fff', stroke: '#16140f', strokeWidth: 1.4 }),
    React.createElement('path', { key: 'c', d: 'M5.4 10.2l2.6 2.6 5.4-5.8', stroke: '#16140f', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' })
  ]);
}
function Logo(props) {
  return React.createElement('div', { className: 'logo', onClick: props.onClick },
    React.createElement('span', { className: 'logo-mark' }, React.createElement(LogoMark, null)),
    React.createElement('span', { className: 'logo-word' }, 'Final', React.createElement('b', null, 'Guard'))
  );
}

/* ---- Top bar ---- */
function TopBar(props) {
  const route = props.route || '';
  const go = props.nav;
  const items = props.items || [];
  return React.createElement('header', { className: 'topbar' }, [
    React.createElement(Logo, { key: 'logo', onClick: function () { go(props.authed ? 'dashboard' : 'landing'); } }),
    React.createElement('nav', { key: 'nav', className: 'topbar-nav' }, items.map(function (it) {
      return React.createElement('a', {
        key: it.route,
        className: 'navlink' + (route === it.route ? ' active' : ''),
        onClick: function () { go(it.route); }
      }, it.label);
    })),
    React.createElement('div', { key: 'right', className: 'row', style: { gap: 14 } }, props.right || (
      props.authed
        ? React.createElement('div', { className: 'avatar', title: 'Rashida Adeyemi' }, 'RA')
        : React.createElement('a', { className: 'btn btn-ghost btn-sm', onClick: function () { go('login'); } }, 'Sign in')
    ))
  ]);
}

/* ---- Stat (label + big number, mono) ---- */
function Stat(props) {
  return React.createElement('div', { className: 'stack', style: { gap: 4 } }, [
    React.createElement('div', { key: 'n', className: 'mono tnum', style: { fontSize: props.big ? 40 : 28, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.02em' } }, props.value),
    React.createElement('div', { key: 'l', className: 'kicker', style: { letterSpacing: '0.1em' } }, props.label)
  ]);
}

/* ---- Page wrapper with entrance ---- */
function Page(props) {
  return React.createElement('main', { className: 'fade-up', style: Object.assign({ position: 'relative', zIndex: 1 }, props.style) }, props.children);
}

Object.assign(window, {
  TIER_ORDER: TIER_ORDER, tierOf: tierOf, claimById: claimById,
  SeverityIcon: SeverityIcon, StatusBadge: StatusBadge,
  Logo: Logo, LogoMark: LogoMark, TopBar: TopBar, Stat: Stat, Page: Page
});
