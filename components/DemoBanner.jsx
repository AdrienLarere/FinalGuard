'use client';
/* Diagonal "TEST DATA" marquee. Click-through, pinned to the viewport via a portal
   into document.body so no transformed ancestor can break position: fixed.
   Tunable via the CSS variables on .demo-banner in globals.css. */

import React from 'react';
import { createPortal } from 'react-dom';

export function DemoBanner(props) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(function () { setMounted(true); }, []);

  if (!mounted || typeof document === 'undefined') return null;

  const text = props.text || 'TEST DATA';
  const separator = props.separator || '   ·   ';
  const top = props.top || '50vh';
  const angle = props.angle || '-13deg';

  const phrase = text + separator;
  const repeated = phrase.repeat(30);
  const style = { top: top, transform: 'rotate(' + angle + ')' };

  return createPortal(
    React.createElement('div', { className: 'demo-banner', style: style, 'aria-hidden': 'true' },
      React.createElement('div', { className: 'demo-banner-track' }, repeated + repeated)
    ),
    document.body
  );
}
