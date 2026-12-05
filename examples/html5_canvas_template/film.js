import {
  applyCamera,
  drawAdultCelRig,
  drawChapterCard,
  drawChibiRig,
  drawCitationPill,
  drawDashedDisappearItem,
  drawDoorwayLightAndShadow,
  drawHeroTitleCard,
  drawPerspectiveStreet,
  drawRewGlitch,
  drawSpeechBubble,
  drawToDoScroll,
  drawWatermark,
  drawWoodenCrib,
  getMouthOpen,
  lerp,
  loadWordClock,
  prog,
  seededRand,
} from './lore_canvas_lib.js';

await Promise.all([...document.fonts].map((f) => f.load()));
await document.fonts.ready;
const WORDS = await loadWordClock('./data/words.json');

const cv = document.getElementById('stage');
const ctx = cv.getContext('2d');
const W = 1920, H = 1080;

function drawBattlefieldEnv(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E0806');
  g.addColorStop(0.65, '#7A200E');
  g.addColorStop(1, '#26110D');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Far jagged peaks (0.35x parallax)
  ctx.fillStyle = '#33120D';
  ctx.beginPath();
  ctx.moveTo(0, 740);
  for (let x = 0; x <= W; x += 220) ctx.lineTo(x, 420 + seededRand(x * 0.1) * 180);
  ctx.lineTo(W, 740);
  ctx.closePath();
  ctx.fill();

  // Ruined Gothic Pillars
  ctx.fillStyle = '#1E1514';
  ctx.strokeStyle = '#0D0909';
  ctx.lineWidth = 4;
  for (const px of [180, 1620]) {
    ctx.fillRect(px, 160, 110, 680);
    ctx.strokeRect(px, 160, 110, 680);
  }

  // Animated foreground flame tongues
  for (let i = 0; i < 18; i++) {
    const fx = i * 115;
    const fh = 110 + Math.sin(t * 7 + i) * 32;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,115,20,0.85)' : 'rgba(255,200,55,0.82)';
    ctx.beginPath();
    ctx.moveTo(fx - 40, 840);
    ctx.quadraticCurveTo(fx + Math.sin(t * 9 + i) * 18, 840 - fh, fx + 55, 840);
    ctx.fill();
  }

  // Ground plane
  ctx.fillStyle = '#171110';
  ctx.fillRect(0, 820, W, 260);
}

function drawCribScene(t, babyMood = 'angry', anger = false, sweat = false) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1729');
  g.addColorStop(1, '#1C2C4A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Bedroom wainscoting & floorboards
  ctx.fillStyle = '#2A2019';
  ctx.fillRect(0, 760, W, H - 760);
  ctx.strokeStyle = '#141418';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 760);
  ctx.lineTo(W, 760);
  ctx.stroke();

  // Moonlit window on left
  ctx.fillStyle = '#080E1B';
  ctx.fillRect(190, 140, 290, 330);
  ctx.strokeStyle = '#4A3628';
  ctx.lineWidth = 14;
  ctx.strokeRect(190, 140, 290, 330);
  ctx.fillStyle = '#F7E7B4';
  ctx.beginPath();
  ctx.arc(380, 240, 44, 0, Math.PI * 2);
  ctx.fill();

  // Warm lamp on nightstand
  ctx.fillStyle = '#4E3929';
  ctx.fillRect(1185, 680, 110, 100);
  ctx.fillStyle = 'rgba(255, 200, 110, 0.22)';
  ctx.beginPath();
  ctx.arc(1240, 620, 95, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFE49E';
  ctx.beginPath();
  ctx.moveTo(1218, 635);
  ctx.lineTo(1262, 635);
  ctx.lineTo(1250, 595);
  ctx.lineTo(1230, 595);
  ctx.closePath();
  ctx.fill();

  // Chibi baby sits with head clearly ABOVE crib rail (y=595, railY=650)
  drawChibiRig(ctx, {
    x: 960, y: 595, scale: 1.4, t, pose: 'crib', mood: babyMood,
    swaddled: true, angerVein: anger, sweat, speaking: t > 7.0 && t < 11.5,
  });
  drawWoodenCrib(ctx, 960, 650, 420);
}

window.renderFrame = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);

  if (t < 3.4) {
    ctx.save();
    applyCamera(ctx, W, H, t, 0, 3.4, { zoomFrom: 1.0, zoomTo: 1.06, panX: [0, -24] });
    drawBattlefieldEnv(t);
    drawAdultCelRig(ctx, {
      x: 1220, y: 495, scale: 1.45, t, pose: 'walk', weapon: 'claw',
      speaking: getMouthOpen(WORDS, t) > 0.15, rimColor: '#FF9E1B',
    });
    ctx.restore();
    drawHeroTitleCard(ctx, t, 0.6, 'THE HERO', "(that's you)");
    drawCitationPill(ctx, 'ACT 0 // PROLOGUE');
  } else if (t < 6.4) {
    drawBattlefieldEnv(t);
    drawToDoScroll(ctx, W, H, t, 3.4, "HERO'S TO-DO LIST", [
      { label: 'Survive the trials', sub: '(on Fenris)', showAt: 3.6, strikeAt: 4.3 },
      { label: 'Forge the weapon', sub: '(Trueclaw)', showAt: 4.7, strikeAt: 5.4 },
    ]);
  } else if (t < 7.6) {
    drawRewGlitch(ctx, W, H, t, 6.4, 7.6, [
      () => drawBattlefieldEnv(t),
      () => drawPerspectiveStreet(ctx, W, H, t),
    ]);
  } else if (t < 13.5) {
    ctx.save();
    const zoomOut = lerp(1.32, 1.0, prog(t, 10.2, 11.4));
    applyCamera(ctx, W, H, t, 7.6, 13.5, { zoomFrom: zoomOut, zoomTo: zoomOut });
    drawCribScene(t, t > 11.3 ? 'shocked' : 'angry', t > 8.6 && t < 11.0, t > 11.3);
    drawDoorwayLightAndShadow(ctx, W, H, t, 10.3, 11.2);
    ctx.restore();
    drawDashedDisappearItem(ctx, 1340, 300, 96, t, 8.6, (c, x, y, s, a) => {
      c.save();
      c.globalAlpha = a;
      c.fillStyle = '#D4A847';
      c.strokeStyle = '#141418';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(x, y, s * 0.4, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    });
    drawSpeechBubble(ctx, 'NO ARMOR!', 960, 405, t, 8.6);
  } else {
    drawChapterCard(ctx, W, H, t, 13.5, 16.0, 'CHAPTER I', 'The Beginning');
  }

  if (!(t >= 13.5)) drawWatermark(ctx, W, '@borninlore');
};

window.READY = true;
window.renderFrame(0);
