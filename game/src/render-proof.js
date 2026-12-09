// Proof screen: a rich document, not a number chase. The ledger lines sum
// exactly to the total, a short story tells how the score was won, and the
// five-row high-score table shows YOU chasing the house rival BLACKJACK.
import { stagedProof } from './bonus.js';
import { pill, rr, text } from './draw.js';
import { BRASS, CREAM } from './palette.js';

function fmt(n) {
  return n.toLocaleString('en-US');
}

export function drawProof(ctx, s) {
  const proof = stagedProof();
  ctx.save();
  ctx.fillStyle = '#141233';
  ctx.fillRect(0, 0, 900, 1400);
  // Parchment ledger card.
  rr(ctx, 70, 90, 760, 1180, 18);
  ctx.fillStyle = '#f7ead0';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = BRASS;
  ctx.stroke();
  text(ctx, 'STARDUST SALOON', 450, 150, 36, '#241505', 'center', 800);
  text(ctx, 'FINAL LEDGER — HOW THE SCORE WAS WON', 450, 196, 18, '#6b4d16', 'center', 700);
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 226);
  ctx.lineTo(780, 226);
  ctx.stroke();

  // The story of the game.
  proof.story.forEach((line, i) => {
    text(ctx, line, 450, 262 + i * 30, 17, '#3a2417', 'center', 500);
  });

  // Ledger lines, each with its exact value.
  let y = 430;
  text(ctx, 'LEDGER', 120, y, 16, '#6b4d16', 'left', 800);
  y += 34;
  for (const line of proof.lines) {
    text(ctx, line.label, 120, y, 20, '#241505', 'left', 600);
    text(ctx, fmt(line.value), 780, y, 20, '#241505', 'right', 700);
    y += 42;
  }
  ctx.strokeStyle = '#241505';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, y - 8);
  ctx.lineTo(780, y - 8);
  ctx.stroke();
  text(ctx, 'TOTAL', 120, y + 22, 24, '#241505', 'left', 800);
  text(ctx, fmt(proof.total), 780, y + 22, 28, '#241505', 'right', 800);

  // High-score table: YOU chasing BLACKJACK.
  y += 92;
  text(ctx, 'HIGH SCORES', 120, y, 16, '#6b4d16', 'left', 800);
  y += 34;
  proof.scores.forEach((row, i) => {
    const you = row.name === 'YOU';
    if (you) {
      pill(ctx, 450, y, 620, 36, '#ffe9b8', BRASS);
    }
    text(ctx, `${i + 1}.`, 120, y, 20, '#241505', 'left', 700);
    text(ctx, row.name, 170, y, 20, you ? '#8a2f16' : '#241505', 'left', you ? 800 : 600);
    text(ctx, fmt(row.score), 780, y, 20, '#241505', 'right', 700);
    y += 44;
  });
  text(ctx, '30,000 BEHIND BLACKJACK — ONE MORE SHOWDOWN.', 450, y + 30, 17, '#6b4d16', 'center', 700);
  ctx.restore();
}
