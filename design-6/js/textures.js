import * as THREE from 'three';

/* ---------- Deterministic PRNG & Font Redraw Queue ---------- */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const canvasRedraws = [];
let fontHookInstalled = false;

function registerRedraw(fn) {
  canvasRedraws.push(fn);
  if (!fontHookInstalled && typeof document !== 'undefined' && document.fonts?.ready) {
    fontHookInstalled = true;
    document.fonts.ready.then(() => {
      canvasRedraws.forEach((redraw) => redraw());
    });
  }
}

/* ---------- Shared Canvas Helpers ---------- */
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, {
  srgb = true,
  wrap = false,
  aniso = 1,
  repeatX = 1,
  repeatY = 1,
} = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (wrap && (repeatX !== 1 || repeatY !== 1)) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = Math.max(1, aniso || 1);
  tex.needsUpdate = true;
  return tex;
}

function parseHex(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shadeHex(hex, delta) {
  const [r, g, b] = parseHex(hex);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v + delta)));
  return `rgb(${clamp(r)},${clamp(g)},${clamp(b)})`;
}

function addMicroGrain(ctx, w, h, seed, intensity = 8, alpha = 0.08, mono = true) {
  const tile = makeCanvas(128, 128);
  const tctx = tile.getContext('2d');
  const img = tctx.createImageData(128, 128);
  const data = img.data;
  const rand = mulberry32(seed);
  for (let i = 0; i < data.length; i += 4) {
    const base = 128;
    const n = (rand() - 0.5) * 2 * intensity;
    if (mono) {
      const v = Math.max(0, Math.min(255, base + n));
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
    } else {
      data[i] = Math.max(0, Math.min(255, base + n));
      data[i + 1] = Math.max(0, Math.min(255, base + n * 0.96 + (rand() - 0.5) * 4));
      data[i + 2] = Math.max(0, Math.min(255, base + n * 0.9 + (rand() - 0.5) * 5));
    }
    data[i + 3] = Math.round(alpha * 255);
  }
  tctx.putImageData(img, 0, 0);
  const pat = ctx.createPattern(tile, 'repeat');
  if (pat) {
    ctx.save();
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

let cachedPaperGrain = null;
function applyPlatePaperGrain(ctx, w, h) {
  if (!cachedPaperGrain) {
    cachedPaperGrain = makeCanvas(160, 160);
    const gctx = cachedPaperGrain.getContext('2d');
    const img = gctx.createImageData(160, 160);
    const d = img.data;
    const rand = mulberry32(90421);
    for (let i = 0; i < d.length; i += 4) {
      const v = rand() > 0.5 ? 238 : 16;
      d[i] = v;
      d[i + 1] = v + (v > 100 ? 0 : 2);
      d[i + 2] = v + (v > 100 ? 2 : 5);
      d[i + 3] = Math.round((0.018 + rand() * 0.022) * 255);
    }
    gctx.putImageData(img, 0, 0);
  }
  const pat = ctx.createPattern(cachedPaperGrain, 'repeat');
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawTrackedText(ctx, text, x, y, tracking = 0) {
  if (!tracking) {
    ctx.fillText(text, x, y);
    return;
  }
  const chars = Array.from(String(text));
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
  let cursor = x;
  if (ctx.textAlign === 'center') cursor = x - total / 2;
  else if (ctx.textAlign === 'right') cursor = x - total;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cursor, y);
    cursor += widths[i] + tracking;
  });
  ctx.textAlign = prevAlign;
}

function measureTrackedText(ctx, text, tracking = 0) {
  if (!tracking) return ctx.measureText(text).width;
  const chars = Array.from(String(text));
  return chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0)
    + tracking * Math.max(0, chars.length - 1);
}

function fitTrackedText(ctx, text, maxWidth, tracking = 0) {
  const str = String(text ?? '');
  if (measureTrackedText(ctx, str, tracking) <= maxWidth) return str;
  let lo = 0;
  let hi = str.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measureTrackedText(ctx, `${str.slice(0, mid)}…`, tracking) <= maxWidth) lo = mid;
    else hi = mid - 1;
  }
  return lo > 0 ? `${str.slice(0, lo).trimEnd()}…` : '…';
}

function drawCrosshair(ctx, x, y, arm = 9, color = 'rgba(244,246,249,0.28)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - arm, y + 0.5);
  ctx.lineTo(x + arm, y + 0.5);
  ctx.moveTo(x + 0.5, y - arm);
  ctx.lineTo(x + 0.5, y + arm);
  ctx.stroke();
  ctx.restore();
}

function drawBrushedMetal(ctx, w, h, seed, alpha = 0.06, vertical = false) {
  const rand = mulberry32(seed);
  ctx.save();
  const count = vertical ? w : h;
  for (let i = 0; i < count; i += 2) {
    const light = rand() > 0.5;
    const a = (0.2 + rand() * 0.8) * alpha;
    ctx.fillStyle = light ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.15})`;
    if (vertical) ctx.fillRect(i, 0, 1 + (rand() > 0.7 ? 1 : 0), h);
    else ctx.fillRect(0, i, w, 1 + (rand() > 0.7 ? 1 : 0));
  }
  ctx.restore();
}

/* ---------- 1. Measure-Safe Typography ---------- */
export function fitText(ctx, text, maxWidth) {
  const str = String(text ?? '');
  if (ctx.measureText(str).width <= maxWidth) return str;
  let lo = 0;
  let hi = str.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (ctx.measureText(`${str.slice(0, mid)}…`).width <= maxWidth) lo = mid;
    else hi = mid - 1;
  }
  return lo > 0 ? `${str.slice(0, lo).trimEnd()}…` : '…';
}

/* ---------- 2. Gaussian Glow ---------- */
export function createGaussianGlowTexture(rgbStops) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  rgbStops.forEach(([stop, color]) => g.addColorStop(stop, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return finalizeTexture(c, { srgb: true, wrap: false });
}

/* ---------- 3. Procedural Lunar Surface ---------- */
export function createMoonTexture() {
  const S = 1024;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rand = mulberry32(196907);

  /* Highland regolith radial base with subtle limb darkening */
  const base = ctx.createRadialGradient(S * 0.44, S * 0.39, S * 0.05, S * 0.5, S * 0.5, S * 0.56);
  base.addColorStop(0.0, '#eff2f6');
  base.addColorStop(0.38, '#dce2ea');
  base.addColorStop(0.72, '#c5ceda');
  base.addColorStop(1.0, '#9aa5b5');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);

  /* Broad mottled highland albedo variations */
  for (let i = 0; i < 48; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const r = 45 + rand() * 140;
    const g = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
    const bright = rand() > 0.45;
    g.addColorStop(0, bright ? 'rgba(248,250,253,0.12)' : 'rgba(124,134,150,0.11)');
    g.addColorStop(1, 'rgba(124,134,150,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Recognizable near-side lunar maria clusters */
  const maria = [
    [0.29, 0.37, 0.16, 0.19, 0.34, -0.3], // Oceanus Procellarum
    [0.37, 0.28, 0.12, 0.10, 0.32, 0.15], // Mare Imbrium
    [0.54, 0.29, 0.095, 0.085, 0.30, 0.1], // Mare Serenitatis
    [0.64, 0.43, 0.11, 0.095, 0.33, -0.25], // Mare Tranquillitatis
    [0.77, 0.36, 0.062, 0.055, 0.31, 0.1], // Mare Crisium
    [0.72, 0.56, 0.078, 0.072, 0.27, 0.35], // Mare Fecunditatis
    [0.44, 0.58, 0.092, 0.076, 0.26, -0.15], // Mare Nubium
    [0.31, 0.61, 0.072, 0.062, 0.24, 0.2], // Mare Humorum
    [0.56, 0.48, 0.068, 0.060, 0.22, 0.0], // Mare Vaporum / Sinus
    [0.48, 0.17, 0.11, 0.045, 0.20, 0.05], // Mare Frigoris
  ];
  maria.forEach(([mx, my, rx, ry, a, rot]) => {
    ctx.save();
    ctx.translate(mx * S, my * S);
    ctx.rotate(rot);
    ctx.scale(1, ry / rx);
    const rad = rx * S;
    const g = ctx.createRadialGradient(0, 0, rad * 0.1, 0, 0, rad);
    g.addColorStop(0.0, `rgba(74,84,102,${a})`);
    g.addColorStop(0.55, `rgba(88,99,118,${a * 0.72})`);
    g.addColorStop(0.84, `rgba(104,116,134,${a * 0.28})`);
    g.addColorStop(1.0, 'rgba(104,116,134,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    /* Organic secondary dark lobes inside each basin */
    for (let k = 0; k < 5; k++) {
      const lx = (mx + (rand() - 0.5) * rx * 1.1) * S;
      const ly = (my + (rand() - 0.5) * ry * 1.1) * S;
      const lr = (rx * (0.28 + rand() * 0.34)) * S;
      const lg = ctx.createRadialGradient(lx, ly, lr * 0.1, lx, ly, lr);
      lg.addColorStop(0, `rgba(68,78,96,${a * 0.45})`);
      lg.addColorStop(1, 'rgba(68,78,96,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  /* Subtle bright ejecta ray systems (Tycho & Copernicus hints) */
  [
    [0.44, 0.77, 13, 0.22, 0.15],
    [0.37, 0.46, 9, 0.14, 0.12],
    [0.24, 0.44, 7, 0.10, 0.10],
  ].forEach(([rx, ry, rays, maxLen, alpha]) => {
    const cx = rx * S;
    const cy = ry * S;
    ctx.save();
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2 + (rand() - 0.5) * 0.4;
      const len = maxLen * S * (0.45 + rand() * 0.65);
      const rg = ctx.createLinearGradient(cx, cy, cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      rg.addColorStop(0, `rgba(248,250,255,${alpha})`);
      rg.addColorStop(1, 'rgba(248,250,255,0)');
      ctx.strokeStyle = rg;
      ctx.lineWidth = 1.5 + rand() * 3.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.stroke();
    }
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 18);
    core.addColorStop(0, 'rgba(252,253,255,0.52)');
    core.addColorStop(1, 'rgba(252,253,255,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  /* Multi-scale craters with sunlit upper-left rim & shadowed inner bowl */
  for (let i = 0; i < 190; i++) {
    const isMajor = i < 24;
    const r = isMajor ? 11 + rand() * 24 : 2.5 + rand() * 10;
    const cx = r + rand() * (S - r * 2);
    const cy = r + rand() * (S - r * 2);

    const floor = ctx.createRadialGradient(cx + r * 0.16, cy + r * 0.18, r * 0.08, cx, cy, r);
    floor.addColorStop(0, `rgba(82,92,108,${isMajor ? 0.24 : 0.16})`);
    floor.addColorStop(0.76, `rgba(116,126,142,${isMajor ? 0.18 : 0.12})`);
    floor.addColorStop(1, 'rgba(116,126,142,0)');
    ctx.fillStyle = floor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    /* Bright rim on sunlit side */
    ctx.strokeStyle = `rgba(250,252,255,${isMajor ? 0.34 : 0.22})`;
    ctx.lineWidth = isMajor ? 2.0 : 1.0;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.96, Math.PI * 0.85, Math.PI * 1.9);
    ctx.stroke();

    /* Dark rim inside shadow edge */
    ctx.strokeStyle = `rgba(68,78,94,${isMajor ? 0.28 : 0.18})`;
    ctx.lineWidth = isMajor ? 1.8 : 0.9;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.92, Math.PI * 0.05, Math.PI * 0.85);
    ctx.stroke();

    /* Central peak hint on largest craters */
    if (isMajor && r > 22) {
      ctx.fillStyle = 'rgba(242,246,252,0.28)';
      ctx.beginPath();
      ctx.arc(cx - 1.5, cy - 1.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* Fine regolith mineral grain */
  addMicroGrain(ctx, S, S, 77312, 22, 0.12, true);

  return finalizeTexture(c, { srgb: true, wrap: false });
}

/* ---------- 4. Architectural Curtain-Wall Building Maps ---------- */
export function createBuildingMaps() {
  const W = 512;
  const H = 1024;
  const dayC = makeCanvas(W, H);
  const nightC = makeCanvas(W, H);
  const emitC = makeCanvas(W, H);
  const roughC = makeCanvas(W, H);
  const bumpC = makeCanvas(W, H);

  const dCtx = dayC.getContext('2d');
  const nCtx = nightC.getContext('2d');
  const eCtx = emitC.getContext('2d');
  const rCtx = roughC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  /* Base daytime architectural low-iron sky-reflecting glass */
  const dGrad = dCtx.createLinearGradient(0, 0, 0, H);
  dGrad.addColorStop(0.0, '#6c8dab');
  dGrad.addColorStop(0.32, '#5a7a99');
  dGrad.addColorStop(0.68, '#7793ad');
  dGrad.addColorStop(1.0, '#96adc2');
  dCtx.fillStyle = dGrad;
  dCtx.fillRect(0, 0, W, H);

  /* Soft atmospheric cloud reflection sweep on day glass */
  dCtx.save();
  for (let i = 0; i < 6; i++) {
    const ry = 80 + i * 165;
    const rg = dCtx.createLinearGradient(0, ry - 48, W, ry + 70);
    rg.addColorStop(0, 'rgba(215,228,242,0)');
    rg.addColorStop(0.42, 'rgba(220,232,246,0.14)');
    rg.addColorStop(0.62, 'rgba(232,238,244,0.08)');
    rg.addColorStop(1, 'rgba(215,228,242,0)');
    dCtx.fillStyle = rg;
    dCtx.fillRect(0, ry - 48, W, 118);
  }
  dCtx.restore();

  /* Base night glazing */
  const nGrad = nCtx.createLinearGradient(0, 0, 0, H);
  nGrad.addColorStop(0.0, '#141f2d');
  nGrad.addColorStop(0.55, '#101824');
  nGrad.addColorStop(1.0, '#0b111a');
  nCtx.fillStyle = nGrad;
  nCtx.fillRect(0, 0, W, H);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, W, H);

  /* Default low roughness for glass, recessed mid-low bump */
  rCtx.fillStyle = '#2c2c2c';
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 0, W, H);

  const floorH = 32;
  const colW = 32;
  const rows = H / floorH;
  const cols = W / colW;
  const rand = mulberry32(42198);

  for (let row = 0; row < rows; row++) {
    const y = row * floorH;
    const isMech = row === 10 || row === 21;
    const isLobby = row >= rows - 2;

    if (isMech) {
      /* Recessed anodized acoustic louver floor */
      dCtx.fillStyle = '#535d6b';
      dCtx.fillRect(0, y, W, floorH);
      nCtx.fillStyle = '#11161f';
      nCtx.fillRect(0, y, W, floorH);
      rCtx.fillStyle = '#cfcfcf';
      rCtx.fillRect(0, y, W, floorH);
      bCtx.fillStyle = '#888888';
      bCtx.fillRect(0, y, W, floorH);
      for (let ly = y + 3; ly < y + floorH - 2; ly += 4) {
        dCtx.fillStyle = 'rgba(22,28,36,0.42)';
        dCtx.fillRect(0, ly, W, 1.5);
        nCtx.fillStyle = 'rgba(4,6,10,0.65)';
        nCtx.fillRect(0, ly, W, 1.5);
        bCtx.fillStyle = '#424242';
        bCtx.fillRect(0, ly, W, 1.5);
      }
      continue;
    }

    /* Floor occupancy band tendency (realistic clustered office floors) */
    const floorOcc = isLobby ? 0.85 : (rand() > 0.35 ? 0.14 + rand() * 0.28 : 0.04 + rand() * 0.1);
    const floorTint = rand() > 0.22 ? 'warm' : 'neutral';

    for (let col = 0; col < cols; col++) {
      const x = col * colW;
      const seed = rand();
      const px = x + 2;
      const py = y + 8;
      const pw = colW - 4;
      const ph = floorH - 10;

      /* Subtle per-pane glass tint variance (never cartoon checkerboard) */
      const shift = (seed - 0.5) * 14;
      const dPaneGrad = dCtx.createLinearGradient(px, py, px + pw, py + ph);
      dPaneGrad.addColorStop(0, `rgb(${Math.round(104 + shift)},${Math.round(134 + shift)},${Math.round(162 + shift)})`);
      dPaneGrad.addColorStop(0.55, `rgb(${Math.round(80 + shift)},${Math.round(108 + shift)},${Math.round(138 + shift)})`);
      dPaneGrad.addColorStop(1, `rgb(${Math.round(122 + shift)},${Math.round(148 + shift)},${Math.round(172 + shift)})`);
      dCtx.fillStyle = dPaneGrad;
      dCtx.fillRect(px, py, pw, ph);

      /* Subtle day vertical sky specular streak */
      dCtx.fillStyle = `rgba(232,242,252,${0.06 + (seed * 0.09)})`;
      dCtx.fillRect(px + 2, py, Math.max(4, Math.round(pw * 0.28)), ph);

      /* Subtle night reflection variation even when dark */
      nCtx.fillStyle = `rgba(${Math.round(28 + seed * 14)},${Math.round(42 + seed * 16)},${Math.round(58 + seed * 18)},0.48)`;
      nCtx.fillRect(px, py, pw, ph);

      if (isLobby) {
        if (seed > 0.14) {
          const lyTop = y + 3;
          const lh = floorH - 4;
          const lg = eCtx.createLinearGradient(0, lyTop, 0, lyTop + lh);
          lg.addColorStop(0, 'rgba(246,214,162,0.52)');
          lg.addColorStop(0.55, 'rgba(220,178,120,0.34)');
          lg.addColorStop(1, 'rgba(130,98,64,0.12)');
          eCtx.fillStyle = lg;
          eCtx.fillRect(px, lyTop, pw, lh);
          nCtx.fillStyle = lg;
          nCtx.fillRect(px, lyTop, pw, lh);
          dCtx.fillStyle = 'rgba(218,228,236,0.38)';
          dCtx.fillRect(px, lyTop, pw, lh);
        }
        continue;
      }

      /* Realistic architectural lit office bays with ceiling-down falloff & blinds */
      if (seed < floorOcc) {
        const strength = 0.22 + rand() * 0.34;
        const warm = floorTint === 'warm' || rand() > 0.3;
        const cr = warm ? 245 : 210;
        const cg = warm ? (196 + Math.round(rand() * 24)) : 220;
        const cb = warm ? (132 + Math.round(rand() * 28)) : 230;

        const ig = eCtx.createLinearGradient(0, py, 0, py + ph);
        ig.addColorStop(0.0, `rgba(${cr},${cg},${cb},${(strength * 1.15).toFixed(3)})`);
        ig.addColorStop(0.45, `rgba(${cr},${cg},${cb},${(strength * 0.78).toFixed(3)})`);
        ig.addColorStop(1.0, `rgba(${Math.round(cr * 0.58)},${Math.round(cg * 0.54)},${Math.round(cb * 0.48)},${(strength * 0.3).toFixed(3)})`);
        eCtx.fillStyle = ig;
        eCtx.fillRect(px + 1, py + 1, pw - 2, ph - 2);
        nCtx.fillStyle = ig;
        nCtx.fillRect(px + 1, py + 1, pw - 2, ph - 2);

        /* Faint recessed ceiling fixture band */
        eCtx.fillStyle = `rgba(255,244,224,${(strength * 0.65).toFixed(3)})`;
        eCtx.fillRect(px + 4, py + 2, pw - 8, 2);

        /* Occasional venetian blind / interior column occlusion */
        const blind = rand();
        if (blind > 0.52) {
          const dropH = Math.round(ph * (0.28 + rand() * 0.36));
          eCtx.fillStyle = 'rgba(10,14,20,0.46)';
          eCtx.fillRect(px + 1, py + 1, pw - 2, dropH);
          nCtx.fillStyle = 'rgba(10,14,20,0.34)';
          nCtx.fillRect(px + 1, py + 1, pw - 2, dropH);
        }
        if (rand() > 0.6) {
          const cxOff = px + 4 + Math.round(rand() * (pw - 12));
          eCtx.fillStyle = 'rgba(8,12,18,0.42)';
          eCtx.fillRect(cxOff, py + 1, 3, ph - 2);
        }
      }
    }

    /* Recessed horizontal architectural spandrel & slab edge cap */
    const spandrelH = 8;
    dCtx.fillStyle = '#c8ced6';
    dCtx.fillRect(0, y, W, spandrelH);
    dCtx.fillStyle = '#8b95a3';
    dCtx.fillRect(0, y + 6, W, 2);
    dCtx.fillStyle = '#edf1f5';
    dCtx.fillRect(0, y, W, 1);

    nCtx.fillStyle = '#1f2733';
    nCtx.fillRect(0, y, W, spandrelH);
    nCtx.fillStyle = '#0c1118';
    nCtx.fillRect(0, y + 6, W, 2);

    rCtx.fillStyle = '#bdbdbd';
    rCtx.fillRect(0, y, W, spandrelH);
    bCtx.fillStyle = '#dcdcdc';
    bCtx.fillRect(0, y, W, spandrelH - 1);
    bCtx.fillStyle = '#1e1e1e';
    bCtx.fillRect(0, y + spandrelH - 1, W, 1);
  }

  /* Crisp vertical anodized aluminum curtain-wall mullions */
  for (let x = 0; x < W; x += colW) {
    dCtx.fillStyle = '#c6cdd6';
    dCtx.fillRect(x, 0, 2, H);
    dCtx.fillStyle = 'rgba(40,52,68,0.28)';
    dCtx.fillRect(x + 2, 0, 1, H);

    nCtx.fillStyle = '#0d131c';
    nCtx.fillRect(x, 0, 2, H);
    nCtx.fillStyle = '#2b3442';
    nCtx.fillRect(x + 1, 0, 1, H);

    rCtx.fillStyle = '#8a8a8a';
    rCtx.fillRect(x, 0, 2, H);

    bCtx.fillStyle = '#bdbdbd';
    bCtx.fillRect(x, 0, 2, H);
  }

  addMicroGrain(dCtx, W, H, 10293, 6, 0.04, true);

  const dayMap = finalizeTexture(dayC, { srgb: true, wrap: true });
  const nightMap = finalizeTexture(nightC, { srgb: true, wrap: true });
  const emissiveMap = finalizeTexture(emitC, { srgb: true, wrap: true });
  const roughMap = finalizeTexture(roughC, { srgb: false, wrap: true });
  const bumpMap = finalizeTexture(bumpC, { srgb: false, wrap: true });

  return { dayMap, nightMap, emissiveMap, roughMap, bumpMap };
}

/* ---------- 5. Refined Drafting-Sheet Ground Grid ---------- */
export function createGridTexture(majorHex, minorHex, bgHex) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, S, S);

  /* Subtle drafting paper / honed slate tactile grain */
  addMicroGrain(ctx, S, S, 55821, 14, 0.05, true);

  /* Fine minor drafting subdivisions */
  ctx.strokeStyle = minorHex;
  ctx.lineWidth = 1;
  for (let i = 64; i < S; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i + 0.5, 0);
    ctx.lineTo(i + 0.5, S);
    ctx.moveTo(0, i + 0.5);
    ctx.lineTo(S, i + 0.5);
    ctx.stroke();
  }

  /* Quiet quarter-sheet mid rule */
  ctx.save();
  ctx.strokeStyle = majorHex;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(256.5, 0);
  ctx.lineTo(256.5, S);
  ctx.moveTo(0, 256.5);
  ctx.lineTo(S, 256.5);
  ctx.stroke();
  ctx.restore();

  /* Crisp major border centered cleanly for seamless repeat */
  ctx.strokeStyle = majorHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, S, S);

  /* Subtle corner registration ticks */
  ctx.save();
  ctx.strokeStyle = majorHex;
  ctx.lineWidth = 2;
  const tick = 12;
  ctx.beginPath();
  ctx.moveTo(0, tick); ctx.lineTo(0, 0); ctx.lineTo(tick, 0);
  ctx.moveTo(S - tick, 0); ctx.lineTo(S, 0); ctx.lineTo(S, tick);
  ctx.moveTo(0, S - tick); ctx.lineTo(0, S); ctx.lineTo(tick, S);
  ctx.moveTo(S - tick, S); ctx.lineTo(S, S); ctx.lineTo(S, S - tick);
  ctx.stroke();
  ctx.restore();

  return finalizeTexture(c, { srgb: true, wrap: true, repeatX: 74, repeatY: 74 });
}

/* ---------- 6. Crisp Architectural Rooftop Helipad ---------- */
export function createHelipadTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;

  /* Honed dark architectural concrete deck */
  ctx.fillStyle = '#252a32';
  ctx.fillRect(0, 0, S, S);
  addMicroGrain(ctx, S, S, 33109, 24, 0.14, true);

  /* Expansion joints */
  ctx.strokeStyle = 'rgba(14,17,22,0.55)';
  ctx.lineWidth = 2;
  for (let i = 128; i < S; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0); ctx.lineTo(i, S);
    ctx.moveTo(0, i); ctx.lineTo(S, i);
    ctx.stroke();
  }

  /* Subtle inner landing zone shade */
  const padGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 224);
  padGrad.addColorStop(0, 'rgba(64,72,84,0.34)');
  padGrad.addColorStop(1, 'rgba(20,24,30,0.22)');
  ctx.fillStyle = padGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.fill();

  /* Outer dashed safety ring */
  ctx.save();
  ctx.strokeStyle = 'rgba(220,224,230,0.32)';
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 12]);
  ctx.beginPath();
  ctx.arc(cx, cy, 214, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  /* Crisp champagne-ivory aiming circle (no neon purple) */
  ctx.strokeStyle = '#d4c39e';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, 178, 0, Math.PI * 2);
  ctx.stroke();

  /* Thin dark inner contrast ring */
  ctx.strokeStyle = 'rgba(18,22,28,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 169, 0, Math.PI * 2);
  ctx.stroke();

  /* 12 perimeter flush inset lighting ticks */
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const lx = cx + Math.cos(a) * 204;
    const ly = cy + Math.sin(a) * 204;
    const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, 12);
    glow.addColorStop(0, 'rgba(255,244,218,0.9)');
    glow.addColorStop(0.4, 'rgba(228,214,180,0.35)');
    glow.addColorStop(1, 'rgba(228,214,180,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8f4e8';
    ctx.beginPath();
    ctx.arc(lx, ly, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Cardinal orientation ticks */
  ctx.strokeStyle = 'rgba(244,246,249,0.55)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 144, cy + Math.sin(a) * 144);
    ctx.lineTo(cx + Math.cos(a) * 164, cy + Math.sin(a) * 164);
    ctx.stroke();
  }

  /* Architectural painted H */
  ctx.fillStyle = '#f1f3f6';
  ctx.fillRect(cx - 72, cy - 102, 30, 204);
  ctx.fillRect(cx + 42, cy - 102, 30, 204);
  ctx.fillRect(cx - 46, cy - 15, 92, 30);

  /* Quiet load stencil */
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(232,236,242,0.62)';
  drawTrackedText(ctx, 'TLOF  3.5T', cx, cy + 136, 2);

  return finalizeTexture(c, { srgb: true, wrap: false });
}

/* ---------- 7. Cached Procedural Architectural PBR Map Suite ---------- */
let cachedArchMaps = null;
let cachedArchAniso = 0;

function buildPiazzaTileMaps(aniso) {
  const S = 512;
  const colC = makeCanvas(S, S);
  const bumpC = makeCanvas(S, S);
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(58001);

  /* Grout mortar base */
  ctx.fillStyle = '#20242a';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#222222';
  bCtx.fillRect(0, 0, S, S);

  /* Palette inspired directly by Bureau 58 photo */
  const palette = [
    { hex: '#2d3138', w: 0.22 }, // honed basalt
    { hex: '#454b54', w: 0.24 }, // dark slate
    { hex: '#68717d', w: 0.14 }, // mid granite
    { hex: '#8e959e', w: 0.20 }, // silver-grey granite
    { hex: '#c8c4ba', w: 0.20 }, // warm cream limestone
  ];
  const pickStone = () => {
    let r = rand();
    for (let i = 0; i < palette.length; i++) {
      r -= palette[i].w;
      if (r <= 0) return palette[i].hex;
    }
    return palette[palette.length - 1].hex;
  };

  const rows = 8;
  const cols = 4;
  const rh = S / rows;
  const cw = S / cols;
  const grout = 2;

  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const baseHex = pickStone();
      const toneShift = (rand() - 0.5) * 14;
      ctx.fillStyle = shadeHex(baseHex, toneShift);
      ctx.fillRect(x + grout / 2, y + grout / 2, cw - grout, rh - grout);

      /* Subtle directional honed polish gradient per slab */
      const g = ctx.createLinearGradient(x, y, x + cw, y + rh);
      g.addColorStop(0, 'rgba(255,255,255,0.06)');
      g.addColorStop(0.5, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.07)');
      ctx.fillStyle = g;
      ctx.fillRect(x + grout / 2, y + grout / 2, cw - grout, rh - grout);

      /* Faint mineral speckle */
      for (let s = 0; s < 14; s++) {
        const sx = x + grout + rand() * (cw - grout * 2);
        const sy = y + grout + rand() * (rh - grout * 2);
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.09)';
        ctx.fillRect(sx, sy, 1 + rand() * 2, 1 + rand() * 1.5);
      }

      /* Bump height slightly varied per tile for realistic specular break-up */
      const bv = Math.round(188 + (rand() - 0.5) * 32);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + grout / 2, y + grout / 2, cw - grout, rh - grout);
      /* Subtle top-left bevel */
      bCtx.fillStyle = 'rgba(255,255,255,0.18)';
      bCtx.fillRect(x + grout / 2, y + grout / 2, cw - grout, 1);
    }
  }

  addMicroGrain(ctx, S, S, 58002, 14, 0.08, false);
  addMicroGrain(bCtx, S, S, 58003, 18, 0.14, true);

  return {
    piazzaTileMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    piazzaTileBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

function buildBureau58FacadeMaps(aniso) {
  const W = 1024;
  const H = 512;
  const colC = makeCanvas(W, H);
  const roughC = makeCanvas(W, H);
  const bumpC = makeCanvas(W, H);
  const ctx = colC.getContext('2d');
  const rCtx = roughC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(58101);

  /* Dark shadow-joint reveal base */
  ctx.fillStyle = '#252b34';
  ctx.fillRect(0, 0, W, H);
  rCtx.fillStyle = '#b4b4b4';
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, W, H);

  /* Two stacked barcode stories matching bureau-58-alshams.jpg */
  const stories = [
    { y: 0, spandrelH: 38, winH: 218 },
    { y: 256, spandrelH: 38, winH: 218 },
  ];

  stories.forEach((st, sIdx) => {
    /* Charcoal anodized horizontal spandrel fascia band */
    const sg = ctx.createLinearGradient(0, st.y, 0, st.y + st.spandrelH);
    sg.addColorStop(0, '#5a6069');
    sg.addColorStop(0.5, '#4b515a');
    sg.addColorStop(1, '#3c424a');
    ctx.fillStyle = sg;
    ctx.fillRect(0, st.y, W, st.spandrelH);
    rCtx.fillStyle = '#a8a8a8';
    rCtx.fillRect(0, st.y, W, st.spandrelH);
    bCtx.fillStyle = '#ececec';
    bCtx.fillRect(0, st.y, W, st.spandrelH - 2);

    /* Subtle horizontal fascia joint ticks */
    for (let jx = 0; jx < W; jx += 128) {
      ctx.fillStyle = 'rgba(20,24,30,0.65)';
      ctx.fillRect(jx, st.y, 2, st.spandrelH);
      bCtx.fillStyle = '#505050';
      bCtx.fillRect(jx, st.y, 2, st.spandrelH);
    }

    const wy = st.y + st.spandrelH;
    const wh = st.winH;

    /* Staggered barcode strip pattern summing exactly to W=1024 */
    const pattern = sIdx === 0
      ? [56, 44, 24, 34, 72, 28, 38, 48, 26, 62, 34, 22, 46, 78, 30, 38, 24, 52, 40, 26, 64, 38, 34, 66]
      : [42, 68, 28, 46, 26, 56, 36, 24, 64, 32, 48, 72, 26, 40, 58, 30, 24, 74, 36, 46, 28, 42, 34, 62];
    const sum = pattern.reduce((a, b) => a + b, 0);
    const scale = W / sum;

    let x = 0;
    pattern.forEach((rawW, idx) => {
      const pw = idx === pattern.length - 1 ? W - x : Math.round(rawW * scale);
      const isGlass = idx % 2 === 1;
      const gap = 2;

      if (isGlass) {
        /* Tall dark-charcoal reflective window with subtle sky gradient */
        const gg = ctx.createLinearGradient(x, wy, x + pw, wy + wh);
        gg.addColorStop(0.0, '#223145');
        gg.addColorStop(0.32, '#141b24');
        gg.addColorStop(0.75, '#192330');
        gg.addColorStop(1.0, '#0f151d');
        ctx.fillStyle = gg;
        ctx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);

        /* Soft vertical diagonal reflection sheen */
        const rg = ctx.createLinearGradient(x, wy, x + pw, wy + wh * 0.5);
        rg.addColorStop(0, 'rgba(195,214,234,0.14)');
        rg.addColorStop(0.55, 'rgba(195,214,234,0.03)');
        rg.addColorStop(1, 'rgba(195,214,234,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);

        /* Delicate interior horizontal blind/transom cue */
        const transomY = wy + Math.round(wh * (0.28 + (rand() * 0.08)));
        ctx.fillStyle = 'rgba(20,26,34,0.68)';
        ctx.fillRect(x + gap / 2, transomY, Math.max(2, pw - gap), 3);

        /* Slender vertical mullion rib for wider glass bays */
        if (pw > 40) {
          ctx.fillStyle = '#333b46';
          ctx.fillRect(x + Math.round(pw / 2), wy + 1, 2, wh - 2);
          bCtx.fillStyle = '#929292';
          bCtx.fillRect(x + Math.round(pw / 2), wy + 1, 2, wh - 2);
        }

        rCtx.fillStyle = '#242424';
        rCtx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);
        bCtx.fillStyle = '#343434';
        bCtx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);
      } else {
        /* Satin-silver aluminum composite cladding strip */
        const base = rand() > 0.45 ? '#d2d7de' : '#bcc2ca';
        const pg = ctx.createLinearGradient(x, wy, x + pw, wy + wh);
        pg.addColorStop(0, shadeHex(base, 10));
        pg.addColorStop(0.5, shadeHex(base, 0));
        pg.addColorStop(1, shadeHex(base, -10));
        ctx.fillStyle = pg;
        ctx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);

        /* Subtle mid horizontal panel seam */
        const midY = wy + Math.round(wh * 0.52);
        ctx.fillStyle = 'rgba(42,48,58,0.45)';
        ctx.fillRect(x + gap / 2, midY, Math.max(2, pw - gap), 1.5);

        rCtx.fillStyle = rand() > 0.5 ? '#727272' : '#858585';
        rCtx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);
        bCtx.fillStyle = '#dcdcdc';
        bCtx.fillRect(x + gap / 2, wy + 1, Math.max(2, pw - gap), wh - 2);
        bCtx.fillStyle = '#383838';
        bCtx.fillRect(x + gap / 2, midY, Math.max(2, pw - gap), 1.5);
      }

      x += pw;
    });

    /* Subtle dark recess drip lip below spandrel */
    ctx.fillStyle = 'rgba(10,14,19,0.55)';
    ctx.fillRect(0, wy, W, 3);
  });

  addMicroGrain(ctx, W, H, 58102, 7, 0.04, true);

  return {
    bureau58FacadeMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    bureau58FacadeRough: finalizeTexture(roughC, { srgb: false, wrap: true, aniso }),
    bureau58FacadeBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

function buildBureau58CoreMaps(aniso) {
  const S = 512;
  const colC = makeCanvas(S, S);
  const bumpC = makeCanvas(S, S);
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(58201);

  /* Dry-joint reveal backing */
  ctx.fillStyle = '#4c5158';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#242424';
  bCtx.fillRect(0, 0, S, S);

  const tones = ['#cfd3d8', '#c0c5cc', '#aeb2b6', '#94989e', '#d9dbda', '#a6a5a2'];
  const rows = 4;
  const rh = S / rows;
  const joint = 2.5;

  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    /* Varying vertical panel widths matching the tall patchwork entrance tower */
    const rawCols = r % 2 === 0
      ? [64, 96, 48, 80, 64, 96, 64]
      : [80, 56, 88, 64, 56, 92, 76];
    let x = 0;
    rawCols.forEach((cw, ci) => {
      const w = ci === rawCols.length - 1 ? S - x : cw;
      const hex = tones[Math.floor(rand() * tones.length)];
      const pg = ctx.createLinearGradient(x, y, x + w, y + rh);
      pg.addColorStop(0, shadeHex(hex, 8));
      pg.addColorStop(1, shadeHex(hex, -8));
      ctx.fillStyle = pg;
      ctx.fillRect(x + joint / 2, y + joint / 2, w - joint, rh - joint);

      /* Highlight bevel edge */
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(x + joint / 2, y + joint / 2, w - joint, 1);

      const bv = Math.round(206 + (rand() - 0.5) * 26);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + joint / 2, y + joint / 2, w - joint, rh - joint);
      x += w;
    });
  }

  drawBrushedMetal(ctx, S, S, 58202, 0.035, true);
  addMicroGrain(ctx, S, S, 58203, 8, 0.05, true);

  return {
    bureau58CoreMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    bureau58CoreBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

function buildBureau58PlaqueMap(aniso) {
  const W = 1024;
  const H = 384;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso });

  const draw = () => {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#2a241e');
    bg.addColorStop(0.5, '#1b1815');
    bg.addColorStop(1, '#26201a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawBrushedMetal(ctx, W, H, 58301, 0.06, false);

    /* Delicate recessed champagne-bronze perimeter rule */
    ctx.strokeStyle = 'rgba(218,200,170,0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 94px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#ece5d8';
    drawTrackedText(ctx, 'BUREAU 58', W / 2, H * 0.44, 14);

    /* Quiet architectural divider rule */
    ctx.fillStyle = 'rgba(218,200,170,0.62)';
    ctx.fillRect(W / 2 - 140, H * 0.65, 280, 2);

    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillStyle = '#b9ad97';
    drawTrackedText(ctx, 'AL SHAMS  ·  NEW CAIRO', W / 2, H * 0.76, 5);
    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

function buildLimestonePanelMaps(aniso) {
  const S = 512;
  const colC = makeCanvas(S, S);
  const bumpC = makeCanvas(S, S);
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(17501);

  /* Recessed joint shadow base */
  ctx.fillStyle = '#7e786e';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#222222';
  bCtx.fillRect(0, 0, S, S);

  const rows = 8;
  const cols = 4;
  const rh = S / rows;
  const cw = S / cols;
  const joint = 2.5;
  const limestone = ['#ece8df', '#e5e0d5', '#e9e4da', '#ded9ce', '#f0ece4'];

  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const hex = limestone[Math.floor(rand() * limestone.length)];
      const delta = (rand() - 0.5) * 9;
      ctx.fillStyle = shadeHex(hex, delta);
      ctx.fillRect(x + joint / 2, y + joint / 2, cw - joint, rh - joint);

      /* Subtle warm/cool mineral drift per stone slab */
      const lg = ctx.createLinearGradient(x, y, x + cw, y + rh);
      lg.addColorStop(0, 'rgba(255,253,248,0.16)');
      lg.addColorStop(1, 'rgba(130,120,104,0.09)');
      ctx.fillStyle = lg;
      ctx.fillRect(x + joint / 2, y + joint / 2, cw - joint, rh - joint);

      /* Faint porous limestone specks */
      for (let p = 0; p < 10; p++) {
        const px = x + joint + rand() * (cw - joint * 2);
        const py = y + joint + rand() * (rh - joint * 2);
        ctx.fillStyle = 'rgba(110,102,88,0.14)';
        ctx.fillRect(px, py, 1 + rand() * 2.5, 1);
      }

      const bv = Math.round(212 + (rand() - 0.5) * 18);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + joint / 2, y + joint / 2, cw - joint, rh - joint);
    }
  }

  addMicroGrain(ctx, S, S, 17502, 12, 0.08, false);
  addMicroGrain(bCtx, S, S, 17503, 16, 0.12, true);

  return {
    limestonePanelMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    limestonePanelBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

function buildStripedGraniteMaps(aniso) {
  const S = 512;
  const colC = makeCanvas(S, S);
  const bumpC = makeCanvas(S, S);
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(17511);

  ctx.fillStyle = '#24282e';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#242424';
  bCtx.fillRect(0, 0, S, S);

  const bands = 8;
  const bh = S / bands;
  const cols = 4;
  const cw = S / cols;
  const joint = 2;

  for (let b = 0; b < bands; b++) {
    const y = b * bh;
    const isLight = b % 2 === 0;
    const baseHex = isLight ? '#b4b9bf' : '#464c56';
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      ctx.fillStyle = shadeHex(baseHex, (rand() - 0.5) * 10);
      ctx.fillRect(x + joint / 2, y + joint / 2, cw - joint, bh - joint);

      /* Crystalline granite quartz/mica fleck */
      for (let s = 0; s < 36; s++) {
        const sx = x + joint + rand() * (cw - joint * 2);
        const sy = y + joint + rand() * (bh - joint * 2);
        ctx.fillStyle = rand() > 0.45 ? 'rgba(255,255,255,0.12)' : 'rgba(10,12,16,0.18)';
        ctx.fillRect(sx, sy, 1 + rand() * 1.5, 1 + rand() * 1.5);
      }

      const bv = Math.round(198 + (rand() - 0.5) * 20);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + joint / 2, y + joint / 2, cw - joint, bh - joint);
    }
  }

  addMicroGrain(ctx, S, S, 17512, 16, 0.1, true);
  addMicroGrain(bCtx, S, S, 17513, 18, 0.12, true);

  return {
    stripedGraniteMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    stripedGraniteBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

function buildBureau175SignMap(aniso) {
  const W = 1024;
  const H = 512;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso });

  const draw = () => {
    const rand = mulberry32(17521);
    /* Polished black absolute granite base with soft diagonal sheen */
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#191c20');
    bg.addColorStop(0.45, '#101216');
    bg.addColorStop(0.58, '#1a1e24');
    bg.addColorStop(1.0, '#0d0f13');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(220,224,232,0.06)' : 'rgba(90,98,110,0.08)';
      ctx.fillRect(rand() * W, rand() * H, 1 + rand() * 1.5, 1 + rand() * 1.5);
    }

    ctx.strokeStyle = 'rgba(218,210,194,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    /* Stacked monumental typography matching bureau-175-alshams.jpg */
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 92px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#ddd6c7';
    drawTrackedText(ctx, 'Bureau', 112, 204, 4);

    ctx.font = '600 218px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#ebe4d6';
    drawTrackedText(ctx, '175', 102, 396, 6);

    /* Delicate right vertical datum tick */
    ctx.fillStyle = 'rgba(218,210,194,0.42)';
    ctx.fillRect(W - 96, 128, 2, 268);
    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

function buildMaestroSignMap(aniso) {
  const W = 1024;
  const H = 384;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso });

  const draw = () => {
    /* Crisp architectural matte off-white aluminum fascia plate (matches mastro-mall.webp) */
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#f4f5f7');
    bg.addColorStop(1, '#e6e9ee');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    drawBrushedMetal(ctx, W, H, 60011, 0.025, false);

    ctx.strokeStyle = 'rgba(24,32,44,0.16)';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 132px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#182230';
    drawTrackedText(ctx, 'MAESTRO', W / 2, H * 0.48, 18);

    ctx.fillStyle = '#336699';
    ctx.fillRect(W / 2 - 110, H * 0.72, 220, 4);
    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

function buildCompassPlazaMap(aniso) {
  const S = 1024;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;

  /* Warm travertine marble plaza base (inspired by stoda-ilcazar.jpg) */
  ctx.fillStyle = '#d4cbb8';
  ctx.fillRect(0, 0, S, S);
  addMicroGrain(ctx, S, S, 72101, 18, 0.09, false);

  /* Concentric marble rings */
  const drawRing = (r, stroke, lw) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  };

  ctx.fillStyle = '#c8beaa';
  ctx.beginPath();
  ctx.arc(cx, cy, 488, 0, Math.PI * 2);
  ctx.fill();

  /* Alternating honed rings */
  drawRing(484, '#3d424a', 18);
  drawRing(452, '#e2dacb', 42);
  drawRing(412, '#9a8d79', 16);
  drawRing(380, '#dfd6c6', 36);
  drawRing(344, '#3c424b', 14);
  drawRing(302, '#c8beaa', 70);
  drawRing(256, '#484f59', 22);
  drawRing(226, '#e6dfd0', 34);
  drawRing(198, '#8a7e6b', 8);

  /* Radial stone joint lines */
  ctx.strokeStyle = 'rgba(60,64,70,0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    const inner = i % 4 === 0 ? 196 : 268;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * 484, cy + Math.sin(a) * 484);
    ctx.stroke();
  }

  /* 8 main inlaid dark slate radial walkways */
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = '#474e58';
    ctx.fillRect(268, -11, 212, 22);
    ctx.fillStyle = '#dfd8ca';
    ctx.fillRect(268, -3, 212, 6);
    ctx.restore();
  }

  /* Inner travertine medallion backing */
  ctx.fillStyle = '#e7e0d2';
  ctx.beginPath();
  ctx.arc(cx, cy, 194, 0, Math.PI * 2);
  ctx.fill();

  /* Crisp faceted 8-point compass rose star */
  const drawPoint = (angle, len, halfW, lightCol, darkCol) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    /* Lit half */
    ctx.fillStyle = lightCol;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, -halfW);
    ctx.closePath();
    ctx.fill();
    /* Shadowed half */
    ctx.fillStyle = darkCol;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, halfW);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  /* Diagonal secondary points first */
  for (let i = 0; i < 4; i++) {
    drawPoint((i * Math.PI) / 2 + Math.PI / 4, 154, 24, '#b8a991', '#6d6253');
  }
  /* Cardinal primary points on top */
  for (let i = 0; i < 4; i++) {
    drawPoint((i * Math.PI) / 2, 194, 30, '#e8e2d6', '#333942');
  }

  /* Central honed-bronze boss ring */
  ctx.fillStyle = '#333942';
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c5b089';
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTexture(c, { srgb: true, wrap: false, aniso });
}

function buildRubbleStoneMaps(aniso) {
  const S = 512;
  const colC = makeCanvas(S, S);
  const bumpC = makeCanvas(S, S);
  const ctx = colC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rand = mulberry32(84201);

  /* Deep desert mortar crevices */
  ctx.fillStyle = '#4c4032';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#1d1d1d';
  bCtx.fillRect(0, 0, S, S);

  const stonePalette = ['#c8b594', '#b9a27e', '#a38c6a', '#d4c3a3', '#947e60', '#b2956e', '#c0ab87'];
  const courses = 10;
  const avgH = S / courses;

  for (let row = 0; row < courses; row++) {
    const baseY = row * avgH;
    const rawWidths = [];
    let rawSum = 0;
    while (rawSum < S) {
      const w = 44 + rand() * 68;
      rawWidths.push(w);
      rawSum += w;
    }
    const wScale = S / rawSum;
    const rowOffset = (row % 2) * (S * 0.19) + (rand() - 0.5) * 28;
    let cursorX = rowOffset;
    const rowBlocks = [];
    rawWidths.forEach((rw) => {
      const slotW = rw * wScale;
      const gap = 3 + rand() * 3.5;
      const bw = Math.max(22, slotW - gap);
      const bh = avgH * (0.74 + rand() * 0.20);
      const by = baseY + (avgH - bh) * 0.5 + (rand() - 0.5) * 3;
      const x = cursorX + gap * 0.5;
      const hex = stonePalette[Math.floor(rand() * stonePalette.length)];
      const shade = (rand() - 0.5) * 18;
      const bv = Math.round(168 + rand() * 72);

      /* Organic slightly faceted fieldstone polygon */
      const pts = [
        [x + 3 + rand() * 4, by + 2 + rand() * 3],
        [x + bw * 0.5 + (rand() - 0.5) * 7, by + (rand() - 0.5) * 3.5],
        [x + bw - 3 - rand() * 4, by + 2 + rand() * 3],
        [x + bw - 2 + (rand() - 0.5) * 3.5, by + bh * 0.5 + (rand() - 0.5) * 4],
        [x + bw - 4 - rand() * 4, by + bh - 2 - rand() * 3],
        [x + bw * 0.5 + (rand() - 0.5) * 7, by + bh + (rand() - 0.5) * 3.5],
        [x + 3 + rand() * 4, by + bh - 2 - rand() * 3],
        [x + 2 + (rand() - 0.5) * 3.5, by + bh * 0.5 + (rand() - 0.5) * 4],
      ];
      rowBlocks.push({ pts, hex, shade, bv, x, by, bw, bh });
      cursorX += slotW;
    });

    /* Draw each block wrapped seamlessly across tile edges */
    rowBlocks.forEach((blk) => {
      for (const dx of [-S, 0, S]) {
        for (const dy of [-S, 0, S]) {
          if (blk.x + dx > S || blk.x + blk.bw + dx < 0) continue;
          if (blk.by + dy > S || blk.by + blk.bh + dy < 0) continue;

          const trace = (targetCtx) => {
            targetCtx.beginPath();
            blk.pts.forEach(([px, py], i) => {
              if (i === 0) targetCtx.moveTo(px + dx, py + dy);
              else targetCtx.lineTo(px + dx, py + dy);
            });
            targetCtx.closePath();
          };

          ctx.save();
          trace(ctx);
          ctx.fillStyle = shadeHex(blk.hex, blk.shade);
          ctx.fill();
          const sg = ctx.createLinearGradient(blk.x + dx, blk.by + dy, blk.x + dx, blk.by + blk.bh + dy);
          sg.addColorStop(0, 'rgba(255,248,232,0.16)');
          sg.addColorStop(1, 'rgba(54,42,28,0.22)');
          ctx.fillStyle = sg;
          ctx.fill();
          ctx.strokeStyle = 'rgba(56,44,30,0.42)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          bCtx.save();
          trace(bCtx);
          bCtx.fillStyle = `rgb(${blk.bv},${blk.bv},${blk.bv})`;
          bCtx.fill();
          bCtx.strokeStyle = '#3a3a3a';
          bCtx.lineWidth = 2;
          bCtx.stroke();
          bCtx.restore();
        }
      }
    });
  }

  addMicroGrain(ctx, S, S, 84202, 22, 0.14, false);
  addMicroGrain(bCtx, S, S, 84203, 28, 0.18, true);

  return {
    rubbleStoneMap: finalizeTexture(colC, { srgb: true, wrap: true, aniso }),
    rubbleStoneBump: finalizeTexture(bumpC, { srgb: false, wrap: true, aniso }),
  };
}

export function createArchitecturalMaps(maxAniso = 4) {
  const aniso = Math.max(1, maxAniso || 1);
  if (cachedArchMaps) {
    if (aniso > cachedArchAniso) {
      Object.values(cachedArchMaps).forEach((tex) => { tex.anisotropy = aniso; });
      cachedArchAniso = aniso;
    }
    return cachedArchMaps;
  }

  cachedArchMaps = {
    ...buildPiazzaTileMaps(aniso),
    ...buildBureau58FacadeMaps(aniso),
    ...buildBureau58CoreMaps(aniso),
    bureau58PlaqueMap: buildBureau58PlaqueMap(aniso),
    ...buildLimestonePanelMaps(aniso),
    ...buildStripedGraniteMaps(aniso),
    bureau175SignMap: buildBureau175SignMap(aniso),
    maestroSignMap: buildMaestroSignMap(aniso),
    compassPlazaMap: buildCompassPlazaMap(aniso),
    ...buildRubbleStoneMaps(aniso),
  };
  cachedArchAniso = aniso;
  return cachedArchMaps;
}

/* ---------- 8. Swiss Architectural Monograph Exhibition Plates ---------- */
export function createSignpostTexture(num, label, colorCss, maxAniso = 4) {
  const W = 512;
  const H = 136;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso: maxAniso });

  const draw = () => {
    const accent = colorCss || '#D9B878';
    ctx.fillStyle = '#101318';
    ctx.fillRect(0, 0, W, H);
    applyPlatePaperGrain(ctx, W, H);

    /* Crisp 1px perimeter hairline border */
    ctx.strokeStyle = 'rgba(244,246,249,0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(4.5, 4.5, W - 9, H - 9);

    /* Quiet 2px accent rule along bottom edge */
    ctx.fillStyle = accent;
    ctx.fillRect(0, H - 3, W, 3);

    /* Mono line index */
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 28px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    drawTrackedText(ctx, String(num ?? '00'), 54, H / 2 - 1, 2);

    /* Slender vertical divider rule */
    ctx.fillStyle = 'rgba(244,246,249,0.20)';
    ctx.fillRect(104, 30, 1, H - 62);

    /* Crisp Sora project name */
    ctx.textAlign = 'left';
    ctx.font = '600 30px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F2F4F7';
    ctx.fillText(fitText(ctx, String(label ?? ''), W - 152), 128, H / 2);

    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

export function createStagePanelTexture({
  eyebrow = '',
  title = '',
  subtitle = '',
  metrics = [],
  colorCss = '#D9B878',
  plateCode = '',
  maxAniso = 4,
} = {}) {
  const W = 1024;
  const H = 580;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso: maxAniso });

  const draw = () => {
    const accent = colorCss || '#D9B878';
    const mx = 60;
    const contentW = W - mx * 2;

    /* Deep matte architectural slate */
    ctx.fillStyle = '#101317';
    ctx.fillRect(0, 0, W, H);
    applyPlatePaperGrain(ctx, W, H);

    /* Crisp 1px perimeter hairline rule */
    ctx.strokeStyle = 'rgba(244,246,249,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(20.5, 20.5, W - 41, H - 41);

    /* Restrained 3px accent top bar */
    ctx.fillStyle = accent;
    ctx.fillRect(20, 20, W - 40, 3);

    /* Header row: uppercase mono eyebrow + right-aligned plateCode */
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    const eyeStr = fitTrackedText(ctx, String(eyebrow).toUpperCase(), contentW - 220, 2.5);
    drawTrackedText(ctx, eyeStr, mx, 86, 2.5);

    if (plateCode) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#7E8896';
      drawTrackedText(ctx, String(plateCode).toUpperCase(), W - mx, 86, 2.2);
    }

    /* Hairline header rule */
    ctx.fillStyle = 'rgba(244,246,249,0.12)';
    ctx.fillRect(mx, 108, contentW, 1);

    /* Generous Sora title */
    ctx.textAlign = 'left';
    ctx.font = '600 48px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F4F6F9';
    ctx.fillText(fitText(ctx, String(title), contentW), mx, 184);

    /* Calm muted subtitle */
    ctx.font = '400 24px "Onest", "Segoe UI", sans-serif';
    ctx.fillStyle = '#A6B0BD';
    ctx.fillText(fitText(ctx, String(subtitle), contentW), mx, 232);

    /* Clean 2x2 tabular specification ledger with delicate rules only */
    const ledgerTop = 304;
    const rowH = 104;
    const colMid = W / 2;

    ctx.fillStyle = 'rgba(244,246,249,0.14)';
    ctx.fillRect(mx, ledgerTop, contentW, 1);
    ctx.fillStyle = 'rgba(244,246,249,0.10)';
    ctx.fillRect(mx, ledgerTop + rowH, contentW, 1);
    ctx.fillRect(mx, ledgerTop + rowH * 2, contentW, 1);
    ctx.fillRect(colMid, ledgerTop, 1, rowH * 2);

    const safeMetrics = Array.isArray(metrics) ? metrics.slice(0, 4) : [];
    safeMetrics.forEach((m, i) => {
      if (!m) return;
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cellX = col === 0 ? mx : colMid + 36;
      const cellMaxW = contentW / 2 - 48;
      const cellY = ledgerTop + row * rowH;

      ctx.font = '400 14px "JetBrains Mono", monospace';
      ctx.fillStyle = '#7E8896';
      const lbl = fitTrackedText(ctx, String(m.label ?? '').toUpperCase(), cellMaxW, 2);
      drawTrackedText(ctx, lbl, cellX, cellY + 36, 2);

      ctx.font = '500 25px "JetBrains Mono", monospace';
      ctx.fillStyle = '#EEF1F5';
      ctx.fillText(fitText(ctx, String(m.value ?? ''), cellMaxW), cellX, cellY + 74);
    });

    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

export function createArchivePlateTexture(badge = '', title = '', sub = '', colorCss = '#D9B878', maxAniso = 4) {
  const W = 1024;
  const H = 680;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso: maxAniso });

  const draw = () => {
    const accent = colorCss || '#D9B878';
    const pad = 28;
    const mx = 68;
    const contentW = W - mx * 2;

    /* Matte architectural slate monograph ground */
    ctx.fillStyle = '#101317';
    ctx.fillRect(0, 0, W, H);
    applyPlatePaperGrain(ctx, W, H);

    /* Crisp 1px perimeter hairline rule */
    ctx.strokeStyle = 'rgba(244,246,249,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 0.5, pad + 0.5, W - pad * 2 - 1, H - pad * 2 - 1);

    /* Restrained 3px accent top bar */
    ctx.fillStyle = accent;
    ctx.fillRect(pad, pad, W - pad * 2, 3);

    /* Subtle corner registration crosshairs (quiet drafting marks, no neon brackets) */
    drawCrosshair(ctx, 56, 56, 8);
    drawCrosshair(ctx, W - 56, 56, 8);
    drawCrosshair(ctx, 56, H - 56, 8);
    drawCrosshair(ctx, W - 56, H - 56, 8);

    /* Header row */
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    drawTrackedText(ctx, fitTrackedText(ctx, String(badge).toUpperCase(), contentW - 260, 2.4), mx, 108, 2.4);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#7E8896';
    drawTrackedText(ctx, 'MONOGRAPH PLATE', W - mx, 108, 2.0);

    ctx.fillStyle = 'rgba(244,246,249,0.12)';
    ctx.fillRect(mx, 130, contentW, 1);

    /* Minimal architectural drafting aperture mark centered cleanly */
    const ax = W / 2 - 130;
    const ay = 196;
    const aw = 260;
    const ah = 166;
    ctx.strokeStyle = 'rgba(244,246,249,0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(ax + 0.5, ay + 0.5, aw, ah);

    ctx.save();
    ctx.strokeStyle = 'rgba(244,246,249,0.12)';
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(ax - 32, ay + ah / 2 + 0.5);
    ctx.lineTo(ax + aw + 32, ay + ah / 2 + 0.5);
    ctx.moveTo(W / 2 + 0.5, ay - 26);
    ctx.lineTo(W / 2 + 0.5, ay + ah + 26);
    ctx.stroke();
    ctx.restore();

    /* Subtle datum horizon bar inside aperture */
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(W / 2 - 28, ay + ah / 2 - 1, 56, 2);
    ctx.globalAlpha = 1;

    /* Corner tick accents on aperture */
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    const t = 12;
    ctx.beginPath();
    ctx.moveTo(ax, ay + t); ctx.lineTo(ax, ay); ctx.lineTo(ax + t, ay);
    ctx.moveTo(ax + aw - t, ay); ctx.lineTo(ax + aw, ay); ctx.lineTo(ax + aw, ay + t);
    ctx.moveTo(ax, ay + ah - t); ctx.lineTo(ax, ay + ah); ctx.lineTo(ax + t, ay + ah);
    ctx.moveTo(ax + aw - t, ay + ah); ctx.lineTo(ax + aw, ay + ah); ctx.lineTo(ax + aw, ay + ah - t);
    ctx.stroke();
    ctx.globalAlpha = 1;

    /* Typography block */
    ctx.textAlign = 'center';
    ctx.font = '600 44px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F4F6F9';
    ctx.fillText(fitText(ctx, String(title), contentW), W / 2, 466);

    ctx.font = '400 22px "Onest", "Segoe UI", sans-serif';
    ctx.fillStyle = '#9BA5B2';
    ctx.fillText(fitText(ctx, String(sub), contentW), W / 2, 514);

    /* Bottom archival hairline rule */
    ctx.fillStyle = 'rgba(244,246,249,0.10)';
    ctx.fillRect(mx, H - 96, contentW, 1);

    ctx.font = '400 13px "JetBrains Mono", monospace';
    ctx.fillStyle = '#6E7886';
    drawTrackedText(ctx, 'ENG. HAZEM MAHMOUD  ·  ARCHITECTURAL ARCHIVE', W / 2, H - 64, 2.2);

    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}

/* ---------- 9. Safe Photo-Load Fallback Plate ---------- */
export function createTextureFallbackPlate(label = 'Image Unavailable', colorCss = '#D9B878', maxAniso = 4) {
  const W = 1024;
  const H = 680;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const tex = finalizeTexture(c, { srgb: true, wrap: false, aniso: maxAniso });

  const draw = () => {
    const accent = colorCss || '#D9B878';
    ctx.fillStyle = '#101317';
    ctx.fillRect(0, 0, W, H);
    applyPlatePaperGrain(ctx, W, H);

    ctx.strokeStyle = 'rgba(244,246,249,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(28.5, 28.5, W - 57, H - 57);
    ctx.fillStyle = accent;
    ctx.fillRect(28, 28, W - 56, 3);

    drawCrosshair(ctx, 56, 56, 8);
    drawCrosshair(ctx, W - 56, 56, 8);
    drawCrosshair(ctx, 56, H - 56, 8);
    drawCrosshair(ctx, W - 56, H - 56, 8);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = '#7E8896';
    drawTrackedText(ctx, 'MEDIA UNAVAILABLE', W / 2, H / 2 - 48, 2.8);

    ctx.fillStyle = accent;
    ctx.fillRect(W / 2 - 44, H / 2 - 18, 88, 2);

    ctx.font = '600 34px "Sora", "Segoe UI", sans-serif';
    ctx.fillStyle = '#EDF0F4';
    ctx.fillText(fitText(ctx, String(label), W - 160), W / 2, H / 2 + 30);

    tex.needsUpdate = true;
  };

  draw();
  registerRedraw(draw);
  return tex;
}
