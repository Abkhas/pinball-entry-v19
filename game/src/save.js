// High scores: kept in memory, and in localStorage when the browser allows
// it. The staged proof screen uses the fixed table from config.js; this file
// is the live game's own record.
import { PROOF_SCORES } from './config.js';

const KEY = 'stardust-saloon-scores-v1';

export function loadScores() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Storage may be unavailable in a sandbox; fall back to the table.
  }
  return PROOF_SCORES.map((r) => ({ ...r }));
}

export function recordScore(score) {
  const rows = loadScores();
  rows.push({ name: 'YOU', score });
  rows.sort((a, b) => b.score - a.score);
  const top = rows.slice(0, 5);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(top));
  } catch {
    // Best effort only.
  }
  return top;
}
