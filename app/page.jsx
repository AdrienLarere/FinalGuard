'use client';

import React from 'react';
import { TopBar } from '@/components/shared';
import { LivingBackground } from '@/components/LivingBackground';
import { AppProvider, useApp } from '@/lib/appState';
import { Landing } from '@/components/pages/Landing';
import { Auth } from '@/components/pages/Auth';
import { Dashboard } from '@/components/pages/Dashboard';
import { NewCheck } from '@/components/pages/NewCheck';
import { Results } from '@/components/pages/Results';
import { PdfExport } from '@/components/pages/PdfExport';
import { Profile } from '@/components/pages/Profile';
import { Editor } from '@/components/pages/Editor';
import { Demo } from '@/components/pages/Demo';

const NAV_PUBLIC = [
  { route: 'demo', label: 'Demo' },
  { route: 'samplereport', label: 'Sample report' },
  { route: 'calm', label: 'Take a break' }
];
const NAV_AUTHED = [
  { route: 'demo', label: 'Demo' },
  { route: 'dashboard', label: 'Dashboard' },
  { route: 'calm', label: 'Take a break' }
];

function readRoute() {
  if (typeof window === 'undefined') return 'landing';
  return (window.location.hash || '').replace('#', '') || 'landing';
}

export default function Page() {
  return React.createElement(AppProvider, null, React.createElement(App, null));
}

function App() {
  const { authed, login } = useApp();
  const [route, setRoute] = React.useState('landing');
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(function () {
    setMounted(true);
    setRoute(readRoute());
    function onHash() { setRoute(readRoute()); }
    window.addEventListener('hashchange', onHash);
    return function () { window.removeEventListener('hashchange', onHash); };
  }, []);

  function nav(r) {
    setRoute(r);
    if (typeof window !== 'undefined') {
      window.location.hash = r;
      window.scrollTo(0, 0);
    }
  }

  const needsAuth = (route === 'dashboard' || route === 'profile' || route === 'editor');
  const effectiveRoute = (needsAuth && !authed) ? 'login' : route;

  let body;
  if (effectiveRoute === 'landing') body = React.createElement(Landing, { nav: nav });
  else if (effectiveRoute === 'demo') body = React.createElement(Demo, { nav: nav });
  else if (effectiveRoute === 'login') body = React.createElement(Auth, { nav: nav, onAuth: login });
  else if (effectiveRoute === 'dashboard') body = React.createElement(Dashboard, { nav: nav });
  else if (effectiveRoute === 'new') body = React.createElement(NewCheck, { nav: nav });
  else if (effectiveRoute === 'samplereport') body = React.createElement(Results, { nav: nav, source: 'sample' });
  else if (effectiveRoute === 'report') body = React.createElement(Results, { nav: nav, source: 'report' });
  else if (effectiveRoute === 'pdf') body = React.createElement(PdfExport, { nav: nav });
  else if (effectiveRoute === 'profile') body = React.createElement(Profile, { nav: nav });
  else if (effectiveRoute === 'editor') body = React.createElement(Editor, { nav: nav });
  else if (effectiveRoute === 'calm') body = React.createElement('div', {
    style: {
      position: 'fixed', inset: 0,
      display: 'grid', placeItems: 'center',
      pointerEvents: 'none', zIndex: 1, padding: '80px 24px 180px'
    }
  }, React.createElement('img', {
    src: '/just-breathe-loop.svg', alt: '',
    style: { width: 'min(620px, 70vw)', height: 'auto', display: 'block' }
  }));
  else body = React.createElement(Landing, { nav: nav });

  const showChrome = effectiveRoute !== 'login';
  const navItems = authed ? NAV_AUTHED : NAV_PUBLIC;

  return React.createElement('div', { className: 'fg-app' }, [
    mounted ? React.createElement(LivingBackground, { key: 'bg' }) : null,
    showChrome ? React.createElement(TopBar, {
      key: 'top', route: effectiveRoute, nav: nav, items: navItems, authed: authed
    }) : null,
    React.createElement('div', { key: 'page' }, body)
  ]);
}
