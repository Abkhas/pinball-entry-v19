// HIGH NOON SHOWDOWN: the wizard above the tour. It unlocks when the tour is
// complete and every bank has been completed at least once, and it starts the
// moment the ball rides the water tower while the wizard is lit. Thirty timed
// seconds, three tower hits pay the 500,000 jackpot, then the showdown ends
// and the tour resets for the next climb.
import { WIZARD_SECONDS } from './config.js';

export function tryStartWizard(s) {
  if (!s.wizardLit || s.wizard) return false;
  s.wizard = true;
  s.wizardTimer = WIZARD_SECONDS;
  s.wizardHits = 0;
  s.events.push({ text: 'HIGH NOON SHOWDOWN — 30 SECONDS', t: 1.8 });
  s.flash = 0.4;
  return true;
}

export function stepWizard(s, dt) {
  if (!s.wizard) return;
  s.wizardTimer -= dt;
  if (s.wizardTimer <= 0) {
    s.wizard = false;
    s.wizardLit = false;
    s.wizardTimer = 0;
    s.tour = [false, false, false, false, false];
    s.events.push({ text: 'SHOWDOWN OVER — THE TOUR RESETS', t: 1.4 });
  }
}
