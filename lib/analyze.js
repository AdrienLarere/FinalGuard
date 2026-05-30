/* FinalGuard — document analysis stub.
   Swap this with a real call (e.g. extract metadata + page count via a server route)
   when wiring real APIs. Shape of the returned object is the contract the UI relies on. */

import { RUNS } from './data';

const RECHECK_KEYWORDS = {
  'run-particulars': ['particular'],
  'run-lba': ['lba', 'letter before', 'before action'],
  'run-skeleton': ['skeleton'],
  'run-witness': ['witness', 'bello'],
  'run-settle': ['settle']
};

function looksLikeRevision(name) {
  return /\bv[2-9]\b|\brev\b|revision|recheck|update|final|_v\d/i.test(name);
}

function detectRecheckCandidate(filename) {
  if (!filename) return null;
  if (!looksLikeRevision(filename)) return null;
  const lower = filename.toLowerCase();
  for (const id of Object.keys(RECHECK_KEYWORDS)) {
    if (RECHECK_KEYWORDS[id].some(function (kw) { return lower.includes(kw); })) return id;
  }
  return null;
}

/* Returns: { name, type, jurisdiction, area, use, pages, recheckOf }
   `recheckOf` is the RUN id this file is likely a revision of, or null. */
export function analyzeFile(file) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      const rawName = file && file.name ? file.name : 'Untitled document';
      const stem = rawName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      const recheckOf = detectRecheckCandidate(rawName);

      // If we detected a recheck candidate, lean the metadata toward that run's shape.
      const run = recheckOf ? RUNS.find(function (r) { return r.id === recheckOf; }) : null;

      resolve({
        name: prettifyName(stem) || 'Draft Particulars of Claim',
        type: run ? run.type : 'Particulars of claim',
        jurisdiction: 'England & Wales',
        area: run && run.id === 'run-skeleton' ? 'Commercial — appeal' : 'Commercial — carriage of goods',
        use: run ? mapUse(run.type) : 'File with court',
        pages: run ? run.pages : 14,
        recheckOf: recheckOf
      });
    }, 1500);
  });
}

function prettifyName(s) {
  if (!s) return '';
  return s
    .replace(/\bv\d+\b/i, '')
    .replace(/\brev(?:ision)?\b/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
    .join(' ');
}

function mapUse(type) {
  switch (type) {
    case 'Letter before action': return 'Send to opposing party';
    case 'Witness statement': return 'File with court';
    case 'Settlement letter': return 'Send to opposing party';
    case 'Skeleton argument': return 'File with court';
    default: return 'File with court';
  }
}
