/* FinalGuard — in-house editor state machine.
   Pure JS, no React. State is plain JSON so it survives JSON.stringify for persistence and undo. */

import { CLAIM_BY_ID } from './dataAudit';
import { CLAIM_BY_ID_REPORT } from './dataReport';

function lookupClaim(state, id) {
  const src = state && state.source;
  if (src === 'report') return CLAIM_BY_ID_REPORT[id];
  return CLAIM_BY_ID[id];
}

/* ---------- helpers ---------- */

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function deepClone(o) {
  return JSON.parse(JSON.stringify(o));
}

function matchesClaim(span, claimId) {
  // C-09 and C-09b share the same finding (the contradiction pair).
  if (span.claimId === claimId) return true;
  if (claimId === 'C-09' && span.claimId === 'C-09b') return true;
  if (claimId === 'C-09b' && span.claimId === 'C-09') return true;
  return false;
}

function mapSpans(sections, claimId, fn) {
  return sections.map(function (s) {
    return {
      id: s.id,
      title: s.title,
      paras: s.paras.map(function (parts) {
        if (parts && parts.kind === 'table') return parts;
        return parts.map(function (part) {
          if (part.kind === 'span' && matchesClaim(part, claimId)) return fn(part);
          return part;
        });
      })
    };
  });
}

function mapAllParts(sections, fn) {
  return sections.map(function (s) {
    return {
      id: s.id,
      title: s.title,
      paras: s.paras.map(function (parts) {
        if (parts && parts.kind === 'table') return parts;
        return parts.map(fn);
      })
    };
  });
}

/* ---------- init ---------- */

export function createEditorState(doc, claims, source) {
  const fixes = {};
  claims.forEach(function (c) {
    if (c.fixAction) {
      fixes[c.id] = { claimId: c.id, status: 'pending', payload: null };
    }
  });

  const sections = doc.sections.map(function (s) {
    return {
      id: s.id,
      title: s.title,
      paras: s.paras.map(function (parts) {
        if (parts && parts.kind === 'table') return parts;
        return parts.map(function (part) {
          if (typeof part === 'string') return { kind: 'text', value: part };
          return {
            kind: 'span',
            claimId: part.c,
            originalText: part.t,
            currentText: part.t,
            status: 'pending',
            removed: false
          };
        });
      })
    };
  });

  return {
    title: doc.title,
    court: doc.court,
    parties: doc.parties,
    meta: doc.meta,
    source: source || 'sample',
    sections: sections,
    fixes: fixes,
    history: []
  };
}

/* ---------- mutations ---------- */

function pushHistory(state) {
  // Capture state minus history to keep memory bounded.
  return state.history.concat([deepClone({
    sections: state.sections,
    fixes: state.fixes
  })]);
}

export function applyFix(state, claimId, payload) {
  const claim = lookupClaim(state, claimId);
  if (!claim || !claim.fixAction) return state;
  const action = claim.fixAction;
  const history = pushHistory(state);

  let sections = state.sections;

  if (action.kind === 'find-replace') {
    const flags = action.caseSensitive ? 'g' : 'gi';
    const re = new RegExp(escapeRegex(action.find), flags);
    sections = mapAllParts(sections, function (part) {
      if (part.kind === 'text') return { kind: 'text', value: part.value.replace(re, action.replace) };
      if (part.kind === 'span') {
        const isThis = matchesClaim(part, claimId);
        return Object.assign({}, part, {
          currentText: part.currentText.replace(re, action.replace),
          status: isThis ? 'applied' : part.status
        });
      }
      return part;
    });
  } else if (action.kind === 'replace-span') {
    sections = mapSpans(sections, claimId, function (span) {
      return Object.assign({}, span, { currentText: action.replacement, removed: false, status: 'applied' });
    });
  } else if (action.kind === 'remove-or-replace') {
    if (payload && payload.choice === 'remove') {
      sections = mapSpans(sections, claimId, function (span) {
        return Object.assign({}, span, { currentText: '', removed: true, status: 'applied' });
      });
    } else if (payload && payload.choice === 'replace' && payload.text) {
      sections = mapSpans(sections, claimId, function (span) {
        return Object.assign({}, span, { currentText: payload.text, removed: false, status: 'applied' });
      });
    } else {
      return state; // invalid payload, no-op
    }
  } else if (action.kind === 'input-required') {
    if (!payload || !payload.text) return state;
    sections = mapSpans(sections, claimId, function (span) {
      return Object.assign({}, span, { currentText: payload.text, removed: false, status: 'applied' });
    });
  } else if (action.kind === 'pick-from') {
    if (!payload || !payload.value) return state;
    const targets = action.targets || [claimId];
    sections = state.sections;
    targets.forEach(function (t) {
      sections = mapSpans(sections, t, function (span) {
        return Object.assign({}, span, { currentText: payload.value, removed: false, status: 'applied' });
      });
    });
  } else if (action.kind === 'advisory-only') {
    /* No text change; status flips to 'reviewed' below. */
  } else {
    return state;
  }

  const nextStatus = action.kind === 'advisory-only' ? 'reviewed' : 'applied';
  const fixes = Object.assign({}, state.fixes, {
    [claimId]: { claimId: claimId, status: nextStatus, payload: payload || null }
  });

  return Object.assign({}, state, { sections: sections, fixes: fixes, history: history });
}

export function skipFix(state, claimId) {
  if (!state.fixes[claimId]) return state;
  const history = pushHistory(state);
  const sections = mapSpans(state.sections, claimId, function (span) {
    return Object.assign({}, span, { status: 'skipped' });
  });
  const fixes = Object.assign({}, state.fixes, {
    [claimId]: Object.assign({}, state.fixes[claimId], { status: 'skipped' })
  });
  return Object.assign({}, state, { sections: sections, fixes: fixes, history: history });
}

export function reopenFix(state, claimId) {
  /* Move a skipped or applied fix back to pending. For applied fixes we also
     restore the span's original text via a partial reset. */
  const claim = lookupClaim(state, claimId);
  if (!claim) return state;
  const history = pushHistory(state);
  const sections = mapSpans(state.sections, claimId, function (span) {
    return Object.assign({}, span, {
      currentText: span.originalText, removed: false, status: 'pending'
    });
  });
  const fixes = Object.assign({}, state.fixes, {
    [claimId]: { claimId: claimId, status: 'pending', payload: null }
  });
  return Object.assign({}, state, { sections: sections, fixes: fixes, history: history });
}

export function applyAllAuto(state, claims) {
  let s = state;
  let appliedCount = 0;
  claims.forEach(function (c) {
    if (c.fixAction && c.fixAction.risk === 'auto') {
      const f = s.fixes[c.id];
      if (f && f.status === 'pending') {
        const before = s;
        s = applyFix(s, c.id);
        if (s !== before) appliedCount++;
      }
    }
  });
  return { state: s, count: appliedCount };
}

export function undo(state) {
  if (!state.history.length) return state;
  const prev = state.history[state.history.length - 1];
  return Object.assign({}, state, {
    sections: prev.sections,
    fixes: prev.fixes,
    history: state.history.slice(0, -1)
  });
}

export function resetAll(state, doc, claims) {
  /* Rebuild from scratch, preserving the active source. */
  return createEditorState(doc, claims, state && state.source);
}

/* ---------- queries ---------- */

export function countByStatus(state) {
  let pending = 0, applied = 0, skipped = 0, reviewed = 0, advisory = 0;
  Object.values(state.fixes).forEach(function (f) {
    if (f.status === 'pending') pending++;
    else if (f.status === 'applied') applied++;
    else if (f.status === 'skipped') skipped++;
    else if (f.status === 'reviewed') reviewed++;
    const claim = lookupClaim(state, f.claimId);
    if (claim && claim.fixAction && claim.fixAction.risk === 'advisory') advisory++;
  });
  return { pending: pending, applied: applied, skipped: skipped, reviewed: reviewed, advisory: advisory };
}

/* ---------- persistence ---------- */

export function saveState(state, runId) {
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem('fg.editor.' + runId, JSON.stringify(state)); }
  catch (e) { /* ignore quota / disabled storage */ }
}

export function loadState(runId) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('fg.editor.' + runId);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

export function clearSaved(runId) {
  if (typeof window === 'undefined') return;
  try { window.localStorage.removeItem('fg.editor.' + runId); } catch (e) {}
}
