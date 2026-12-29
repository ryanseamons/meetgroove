import { CATEGORY_MAP } from '../data/deck';
import { resolveCard, type GrooveSessionState } from './shareState';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Generates a crisp 1200x675 shareable PNG snapshot of the user's
 * Top 5 Career Drivers, stacked words, and Needs Met elevation map.
 * 100% client-side, zero network dependencies.
 */
export function downloadNeedsMapPng(session: GrooveSessionState): void {
  const width = 1200;
  const height = 675;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep matte navy background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#0d253d');
  bg.addColorStop(0.55, '#081b2e');
  bg.addColorStop(1, '#0d1929');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient glow
  const glow = ctx.createRadialGradient(600, 120, 40, 600, 220, 560);
  glow.addColorStop(0, 'rgba(43, 108, 163, 0.24)');
  glow.addColorStop(1, 'rgba(8, 27, 46, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Header brand + title
  ctx.strokeStyle = '#f08d27';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(68, 54, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(56, 57);
  ctx.bezierCurveTo(62, 57, 63, 50, 68, 50);
  ctx.bezierCurveTo(73, 50, 74, 57, 80, 57);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('My Top 5 Career Drivers', 96, 61);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 13px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('meetgroove.com', width - 52, 58);

  // Top & Bottom Anchor Badges
  const drawAnchor = (label: string, cy: number, dotColor: string) => {
    const bw = 176;
    const bh = 34;
    const bx = (width - bw) / 2;
    const by = cy - bh / 2;
    ctx.fillStyle = '#faf8f4';
    roundRect(ctx, bx, by, bw, bh, 10);
    ctx.fill();
    ctx.strokeStyle = dotColor + '88';
    ctx.lineWidth = 1.5;
    roundRect(ctx, bx + 4, by + 4, bw - 8, bh - 8, 7);
    ctx.stroke();
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(bx + 26, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#112233';
    ctx.font = '700 14px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, bx + 38, cy + 5);
  };

  drawAnchor('Needs Met', 112, '#6CA13B');
  drawAnchor('Needs Not Met', 612, '#C94A3D');

  // Compute card positions across 5 columns
  const topY = 152;
  const botY = 432;
  const cardW = 148;
  const cardH = 148;
  const xs = [122, 326, 526, 726, 930];

  const points = session.topFive.map((stack, i) => {
    const cx = xs[i] + cardW / 2;
    const cy = topY + ((100 - stack.metScore) / 100) * (botY - topY) + cardH / 2;
    return { cx, cy };
  });

  // Living topographic elevation contour curves behind the cards
  const drawContour = (offset: number, stroke: string, lineWidth: number, dashed: boolean) => {
    if (points.length === 0) return;
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    if (dashed) ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(0, points[0].cy + offset);
    points.forEach((p, idx) => {
      if (idx === 0) {
        ctx.lineTo(p.cx, p.cy + offset);
      } else {
        const prev = points[idx - 1];
        const midX = (prev.cx + p.cx) / 2;
        ctx.bezierCurveTo(midX, prev.cy + offset, midX, p.cy + offset, p.cx, p.cy + offset);
      }
    });
    ctx.lineTo(width, points[points.length - 1].cy + offset);
    ctx.stroke();
    ctx.restore();
  };

  [-72, -38, 0, 40, 78].forEach((off, i) => {
    drawContour(
      off,
      off === 0 ? 'rgba(100, 217, 255, 0.42)' : 'rgba(155, 198, 232, 0.14)',
      off === 0 ? 2.4 : 1.1,
      i % 2 === 1,
    );
  });

  // Vertical lane hairlines + tactile cards + peeking stacks
  session.topFive.forEach((stack, i) => {
    const card = resolveCard(stack.topId, session.customCards);
    if (!card) return;
    const cat = CATEGORY_MAP[card.category];
    const x = xs[i];
    const y = topY + ((100 - stack.metScore) / 100) * (botY - topY);

    // Subtle vertical lane rail
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + cardW / 2, 136);
    ctx.lineTo(x + cardW / 2, 586);
    ctx.stroke();

    // Tucked subordinate cards peeking below
    stack.stackedIds.slice(0, 2).forEach((subId, sIdx) => {
      const sub = resolveCard(subId, session.customCards);
      if (!sub) return;
      const subCat = CATEGORY_MAP[sub.category];
      const sy = y + cardH - 14 + (sIdx + 1) * 24;
      ctx.fillStyle = '#f3efe7';
      roundRect(ctx, x + 8, sy - 20, cardW - 16, 30, 8);
      ctx.fill();
      ctx.strokeStyle = subCat.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = subCat.accent;
      ctx.font = '600 12px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(sub.word, x + cardW / 2, sy + 2, cardW - 28);
    });

    // Main Card Shadow + Paper Face
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#faf8f4';
    roundRect(ctx, x, y, cardW, cardH, 14);
    ctx.fill();
    ctx.restore();

    // Colored 1.5px hairline inset frame
    ctx.strokeStyle = cat.accent;
    ctx.lineWidth = 1.6;
    roundRect(ctx, x + 8, y + 8, cardW - 16, cardH - 16, 9);
    ctx.stroke();

    // Category dot
    ctx.fillStyle = cat.accent;
    ctx.beginPath();
    ctx.arc(x + 20, y + 20, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Centered bold word (wrapping cleanly on 2-word cards)
    ctx.fillStyle = cat.accent;
    ctx.font = '700 19px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    const words = card.word.split(' ');
    if (words.length > 1 && card.word.length > 12) {
      ctx.fillText(words[0], x + cardW / 2, y + cardH / 2 - 4, cardW - 28);
      ctx.fillText(words.slice(1).join(' '), x + cardW / 2, y + cardH / 2 + 20, cardW - 28);
    } else {
      ctx.fillText(card.word, x + cardW / 2, y + cardH / 2 + 7, cardW - 28);
    }
  });

  // Trigger download
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = 'my-top-5-career-drivers.png';
  a.click();
}
