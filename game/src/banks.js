// Claim banks: four banks of three labelled targets each — PAN, CLAIM,
// SHAFT, VEIN. Hitting a target pays gold nuggets (the payout grows with
// every bank completed anywhere) and starlight; completing a bank pays a
// bonus, resets its targets, and raises every later payout.
import { NUGGET_PER_COMPLETION, NUGGET_TARGET_BASE, PTS, STAR_BANK, STAR_BANK_COMPLETE } from './config.js';
import { awardGold, awardPoints } from './scoring.js';
import { addStarlight } from './starlight.js';

export const BANKS = {
  pan: { label: 'PAN', targets: [{ x: 110, y: 620 }, { x: 110, y: 672 }, { x: 110, y: 724 }] },
  claim: { label: 'CLAIM', targets: [{ x: 745, y: 620 }, { x: 745, y: 672 }, { x: 745, y: 724 }] },
  shaft: { label: 'SHAFT', targets: [{ x: 300, y: 872 }, { x: 360, y: 872 }, { x: 420, y: 872 }] },
  vein: { label: 'VEIN', targets: [{ x: 480, y: 872 }, { x: 540, y: 872 }, { x: 600, y: 872 }] },
};

export function nuggetPayout(s) {
  const completed = Object.values(s.bankCompletions).reduce((a, b) => a + b, 0);
  const base = NUGGET_TARGET_BASE + completed * NUGGET_PER_COMPLETION;
  return s.starlight >= 50 ? base * 2 : base;
}

function hitTarget(s, bank, i) {
  if (s.banks[bank][i]) return;
  s.banks[bank][i] = true;
  const nuggets = nuggetPayout(s);
  awardGold(s, nuggets);
  addStarlight(s, STAR_BANK);
  awardPoints(s, PTS.bankTarget, `${BANKS[bank].label} TARGET`);
  s.events.push({ text: `${BANKS[bank].label} +${nuggets} GOLD`, t: 1.0 });
  if (s.banks[bank].every(Boolean)) {
    s.bankCompletions[bank] += 1;
    s.banks[bank] = [false, false, false];
    awardPoints(s, PTS.bankComplete, `${BANKS[bank].label} BANK`);
    addStarlight(s, STAR_BANK_COMPLETE);
    s.events.push({ text: `${BANKS[bank].label} BANK COMPLETE +25,000`, t: 1.4 });
    s.flash = 0.25;
  }
}

// A target is a small rectangle; the ball trips it when its centre comes close.
export function stepBanks(balls, s) {
  for (const b of balls) {
    if (b.rail) continue;
    for (const [bank, def] of Object.entries(BANKS)) {
      def.targets.forEach((t, i) => {
        if (s.banks[bank][i]) return;
        const dx = Math.abs(b.x - t.x);
        const dy = Math.abs(b.y - t.y);
        if (dx < 26 && dy < 26 && b.cool <= 0) {
          b.cool = 0.12;
          hitTarget(s, bank, i);
        }
      });
    }
  }
}
