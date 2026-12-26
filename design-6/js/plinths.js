import * as THREE from 'three';

/* Museum-grade grounded architectural exhibition plinths, portals & stelae.
 * Zero floating panels, zero neon tethers, zero glowing floor rings, zero corner brackets. */

function regShadow(helpers, obj) {
  if (helpers && typeof helpers.registerShadow === 'function' && obj) {
    helpers.registerShadow(obj);
  }
  return obj;
}

function resolveMats(mats = {}, lineMats = {}) {
  const basalt = mats.darkGraniteMat || mats.charcoalMat || mats.podiumMat;
  const stone = mats.stoneMat || mats.concreteMat || mats.podiumMat;
  const concrete = mats.concreteMat || mats.stoneMat || mats.podiumMat;
  const bronze = mats.bronzeMat || mats.monolithFrameMat || mats.trimMat || mats.steelMat;
  const frame = mats.monolithFrameMat || mats.bronzeMat || mats.charcoalMat || bronze;
  const steel = mats.steelMat || mats.trimMat || bronze;
  const warmGlow = mats.warmGlowMat || mats.worklightMat || mats.bollardLampMat || bronze;
  const accent = lineMats?.accentMat || bronze;
  return { basalt, stone, concrete, bronze, frame, steel, warmGlow, accent };
}

/* Twin stepped honed-basalt threshold plinths + anodized dark-bronze portal uprights + slender lintel */
export function createEntryPortal({ wing, lz = -28, mats = {}, lineMats = {}, helpers } = {}) {
  const m = resolveMats(mats, lineMats);
  const portal = new THREE.Group();
  portal.position.set(0, 0, lz);

  const lowerPlinthGeo = new THREE.BoxGeometry(0.92, 0.30, 0.92);
  const upperPlinthGeo = new THREE.BoxGeometry(0.62, 0.28, 0.62);
  const collarGeo = new THREE.BoxGeometry(0.50, 0.06, 0.50);
  const uprightGeo = new THREE.BoxGeometry(0.22, 3.50, 0.22);

  [-3.6, 3.6].forEach((px) => {
    /* Embedded -0.08..0.22 */
    const lowerPlinth = regShadow(helpers, new THREE.Mesh(lowerPlinthGeo, m.basalt));
    lowerPlinth.position.set(px, 0.07, 0);

    /* Seated into lower plinth: 0.18..0.46 */
    const upperPlinth = regShadow(helpers, new THREE.Mesh(upperPlinthGeo, m.basalt));
    upperPlinth.position.set(px, 0.32, 0);

    /* Bronze reveal collar: 0.44..0.50 */
    const collar = regShadow(helpers, new THREE.Mesh(collarGeo, m.bronze));
    collar.position.set(px, 0.47, 0);

    /* Upright rises continuously from inside upper plinth cap: 0.42..3.92 */
    const upright = regShadow(helpers, new THREE.Mesh(uprightGeo, m.bronze));
    upright.position.set(px, 2.17, 0);

    portal.add(lowerPlinth, upperPlinth, collar, upright);
  });

  /* Slender architectural lintel seated cleanly onto upright tops: 3.88..4.02 */
  const lintel = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(7.60, 0.14, 0.24), m.bronze));
  lintel.position.set(0, 3.95, 0);

  /* Crisp weather cap overhang: 4.01..4.05 */
  const weatherCap = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(7.72, 0.04, 0.30), m.basalt));
  weatherCap.position.set(0, 4.03, 0);

  /* Restrained 0.03 bottom accent datum inlay between uprights */
  const datumInlay = new THREE.Mesh(new THREE.BoxGeometry(6.98, 0.03, 0.08), m.accent);
  datumInlay.position.set(0, 3.875, 0);

  portal.add(lintel, weatherCap, datumInlay);
  if (wing) wing.add(portal);
  return portal;
}

/* Zone 1 Day 1 stepped honed-basalt & concrete foundation benchmark pad with 4 brass-capped corner monuments */
export function createDatumBase({ wing, lz = -54, mats = {}, helpers } = {}) {
  const m = resolveMats(mats);
  const datum = new THREE.Group();
  datum.position.set(0, 0, lz);

  /* Outer honed-basalt apron: -0.08..0.12 */
  const outerApron = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.20, 10.0), m.basalt));
  outerApron.position.y = 0.02;

  /* Inner concrete foundation benchmark pad: 0.08..0.28 */
  const innerPad = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.20, 7.4), m.concrete));
  innerPad.position.y = 0.18;

  datum.add(outerApron, innerPad);

  /* Flush inlaid brushed-bronze datum perimeter rules seated at pad top (0.276..0.292) */
  const ruleH = new THREE.BoxGeometry(6.88, 0.016, 0.06);
  const ruleV = new THREE.BoxGeometry(0.06, 0.016, 6.76);
  [-3.41, 3.41].forEach((offset) => {
    const rZ = new THREE.Mesh(ruleH, m.bronze);
    rZ.position.set(0, 0.284, offset);
    const rX = new THREE.Mesh(ruleV, m.bronze);
    rX.position.set(offset, 0.284, 0);
    datum.add(rZ, rX);
  });

  /* 4 solid brass-capped survey corner monuments seated into apron (0.06..1.105) */
  const monBaseGeo = new THREE.BoxGeometry(0.62, 0.56, 0.62);
  const monCollarGeo = new THREE.BoxGeometry(0.50, 0.05, 0.50);
  const monShaftGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
  const monCapGeo = new THREE.BoxGeometry(0.46, 0.05, 0.46);
  const monPinGeo = new THREE.CylinderGeometry(0.065, 0.085, 0.045, 16);

  [[-4.35, -4.35], [4.35, -4.35], [-4.35, 4.35], [4.35, 4.35]].forEach(([px, pz]) => {
    const monBase = regShadow(helpers, new THREE.Mesh(monBaseGeo, m.stone));
    monBase.position.set(px, 0.34, pz);

    const monCollar = regShadow(helpers, new THREE.Mesh(monCollarGeo, m.bronze));
    monCollar.position.set(px, 0.625, pz);

    const monShaft = regShadow(helpers, new THREE.Mesh(monShaftGeo, m.basalt));
    monShaft.position.set(px, 0.84, pz);

    const monCap = regShadow(helpers, new THREE.Mesh(monCapGeo, m.bronze));
    monCap.position.set(px, 1.055, pz);

    const monPin = regShadow(helpers, new THREE.Mesh(monPinGeo, m.warmGlow));
    monPin.position.set(px, 1.0825, pz);

    datum.add(monBase, monCollar, monShaft, monCap, monPin);
  });

  if (wing) wing.add(datum);
  return datum;
}

/* Grounded architectural stage lectern plinth with continuous bronze stanchions and zero air gap */
export function createGroundedStagePlinth({
  wing,
  id,
  tex,
  lx = 0,
  lz = -96,
  w = 5.6,
  h = 3.2,
  tiltX = 0,
  floorY = 0,
  mats = {},
  lineMats = {},
  helpers,
  monolithEntries = [],
  interactiveMeshes = [],
} = {}) {
  const m = resolveMats(mats, lineMats);
  const group = new THREE.Group();
  group.position.set(lx, 0, lz);

  /* Stepped honed-basalt base embedded -0.08 below floorY: (floorY - 0.08)..(floorY + 0.36) */
  const baseW = w * 0.80;
  const base = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(baseW, 0.44, 1.18), m.basalt));
  base.position.y = floorY + 0.14;

  /* Recessed dark-bronze shadow reveal collar: (floorY + 0.34)..(floorY + 0.42) */
  const collar = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.08, 0.96), m.bronze));
  collar.position.y = floorY + 0.38;

  /* Subtle warm linear architectural uplight bar tucked cleanly into collar top face */
  const uplight = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.022, 0.055), m.warmGlow);
  uplight.position.set(0, floorY + 0.424, 0.39);

  group.add(base, collar, uplight);

  const bezelW = w + 0.24;
  const bezelH = h + 0.24;
  const bezelD = 0.22;
  const frameBottom = floorY + 1.18;

  /* Twin solid rectangular dark-bronze stanchions rising from inside base (floorY + 0.22)
   * directly into bezel bottom mortise (frameBottom + 0.16) — zero gap & zero poke-through for |tiltX| <= 0.25 */
  const stanchionBottom = floorY + 0.22;
  const stanchionTop = frameBottom + 0.16;
  const stanchionH = stanchionTop - stanchionBottom;
  const stanchionGeo = new THREE.BoxGeometry(0.18, stanchionH, 0.14);
  const flangeGeo = new THREE.BoxGeometry(0.28, 0.04, 0.24);
  const saddleGeo = new THREE.BoxGeometry(0.26, 0.14, 0.24);

  const displayPivot = new THREE.Group();
  displayPivot.position.set(0, frameBottom, 0);
  displayPivot.rotation.x = tiltX;

  [-w * 0.28, w * 0.28].forEach((sx) => {
    const stanchion = regShadow(helpers, new THREE.Mesh(stanchionGeo, m.bronze));
    stanchion.position.set(sx, stanchionBottom + stanchionH * 0.5, -0.01);

    const flange = regShadow(helpers, new THREE.Mesh(flangeGeo, m.bronze));
    flange.position.set(sx, floorY + 0.43, -0.01);

    /* Pivoting mortise saddle wraps the tilted joint strictly below the front plate (top y=0.06 < plate y=0.08) */
    const saddle = regShadow(helpers, new THREE.Mesh(saddleGeo, m.bronze));
    saddle.position.set(sx, -0.01, -0.01);

    /* Rear structural stiffener rib behind panel backing */
    const rib = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(0.12, bezelH * 0.68, 0.045), m.bronze));
    rib.position.set(sx, bezelH * 0.34, -bezelD * 0.5 - 0.04);

    group.add(stanchion, flange);
    displayPivot.add(saddle, rib);
  });

  /* Thin mitered dark-bronze lightbox bezel seated -0.04 into pivot joint */
  const bezel = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(bezelW, bezelH, bezelD), m.frame));
  bezel.position.set(0, bezelH * 0.5 - 0.04, 0);
  bezel.userData.projectId = id;

  /* Brushed rear backing plate */
  const backing = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.04), m.bronze));
  backing.position.set(0, bezelH * 0.5 - 0.04, -bezelD * 0.5 - 0.015);

  /* Machined bottom sill lip */
  const bottomLip = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, 0.05, 0.26), m.bronze));
  bottomLip.position.set(0, -0.02, 0);

  /* Matte front Swiss monograph exhibition plate */
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  face.position.set(0, bezelH * 0.5 - 0.04, bezelD * 0.5 + 0.008);
  face.userData.projectId = id;

  /* Ultra-subtle hairline chamfer accent trim along top edge (0.025 tall, no corner brackets) */
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(bezelW, 0.025, bezelD + 0.02), m.accent);
  topTrim.position.set(0, bezelH - 0.04 + 0.0125, 0);

  displayPivot.add(bezel, backing, bottomLip, face, topTrim);
  group.add(displayPivot);
  if (wing) wing.add(group);

  const entry = { id, root: displayPivot, hovered: false };
  monolithEntries.push(entry);
  face.userData.entry = entry;
  bezel.userData.entry = entry;
  interactiveMeshes.push(face, bezel);
  return { group, entry, displayPivot };
}

/* Monumental grounded exhibition photo monolith framed between twin concrete wing piers */
export function createGroundedPhotoMonolith({
  wing,
  id,
  primaryTex,
  secondaryTex = null,
  lx = 0,
  lz = -138,
  mats = {},
  lineMats = {},
  helpers,
  monolithEntries = [],
  interactiveMeshes = [],
  altOverlayMats = null,
} = {}) {
  const m = resolveMats(mats, lineMats);
  const group = new THREE.Group();
  group.position.set(lx, 0, lz);

  /* Stepped basalt gallery platform: -0.08..0.26 */
  const platform = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.34, 3.2), m.basalt));
  platform.position.y = 0.09;

  /* Solid horizontal concrete exhibition plinth: 0.22..2.10 */
  const plinth = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(9.8, 1.88, 1.16), m.concrete));
  plinth.position.y = 1.16;

  /* Brushed-bronze reveal sill cap: 2.10..2.22 */
  const sillCap = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(9.96, 0.12, 1.24), m.bronze));
  sillCap.position.y = 2.16;

  /* Subtle front accent datum line flush along sill lip */
  const sillDatum = new THREE.Mesh(new THREE.BoxGeometry(8.72, 0.025, 0.025), m.accent);
  sillDatum.position.set(0, 2.16, 0.625);

  /* Restrained warm linear grazing uplight tucked on top of sill cap */
  const sillUplight = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.018, 0.05), m.warmGlow);
  sillUplight.position.set(0, 2.226, 0.34);

  group.add(platform, plinth, sillCap, sillDatum, sillUplight);

  /* Twin flanking monumental concrete wing piers (0.68 x 7.52 x 1.24 at x = ±4.92, y = 0.22..7.74) */
  const pierGeo = new THREE.BoxGeometry(0.68, 7.52, 1.24);
  const pierCapGeo = new THREE.BoxGeometry(0.74, 0.09, 1.30);
  const tieClipGeo = new THREE.BoxGeometry(0.32, 0.14, 0.18);

  [-4.92, 4.92].forEach((px) => {
    const pier = regShadow(helpers, new THREE.Mesh(pierGeo, m.concrete));
    pier.position.set(px, 3.98, 0);

    const pierCap = regShadow(helpers, new THREE.Mesh(pierCapGeo, m.bronze));
    pierCap.position.set(px, 7.765, 0);

    group.add(pier, pierCap);
  });

  /* Solid bronze tie-clips bridging bezel (±4.36) cleanly to pier inner faces (±4.58) */
  [-4.47, 4.47].forEach((tx) => {
    [3.60, 6.08].forEach((ty) => {
      const clip = regShadow(helpers, new THREE.Mesh(tieClipGeo, m.bronze));
      clip.position.set(tx, ty, 0);
      group.add(clip);
    });
  });

  /* Display pivot anchored at sill top (y = 2.22) so hover breathing never lifts off sill */
  const displayPivot = new THREE.Group();
  displayPivot.position.set(0, 2.22, 0);

  const imgW = 8.4;
  const imgH = 4.9;
  const bezelW = 8.72;
  const bezelH = 5.22;
  const bezelD = 0.30;
  /* World center y = 4.78 => bottom 2.17 embedded 0.05 inside sill cap 2.22 */
  const localCenterY = 4.78 - 2.22;

  const bezel = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(bezelW, bezelH, bezelD), m.frame));
  bezel.position.set(0, localCenterY, 0);
  bezel.userData.projectId = id;

  const backing = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(imgW + 0.18, imgH + 0.18, 0.045), m.bronze));
  backing.position.set(0, localCenterY, -bezelD * 0.5 - 0.015);

  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(bezelW, 0.03, bezelD + 0.02), m.accent);
  topTrim.position.set(0, localCenterY + bezelH * 0.5 + 0.015, 0);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(imgW, imgH),
    new THREE.MeshBasicMaterial({ map: primaryTex })
  );
  face.position.set(0, localCenterY, bezelD * 0.5 + 0.008);
  face.userData.projectId = id;

  displayPivot.add(bezel, backing, topTrim, face);

  if (secondaryTex) {
    const altMat = new THREE.MeshBasicMaterial({
      map: secondaryTex,
      transparent: true,
      opacity: 0,
    });
    const altFace = new THREE.Mesh(new THREE.PlaneGeometry(imgW, imgH), altMat);
    altFace.position.set(0, localCenterY, bezelD * 0.5 + 0.018);
    displayPivot.add(altFace);
    if (altOverlayMats) altOverlayMats[id] = altMat;
  }

  group.add(displayPivot);
  if (wing) wing.add(group);

  const entry = { id, root: displayPivot, hovered: false };
  monolithEntries.push(entry);
  face.userData.entry = entry;
  bezel.userData.entry = entry;
  interactiveMeshes.push(face, bezel);
  return { group, entry, displayPivot };
}

/* Grounded 50/50 architectural diptych monument with center bronze spine and flanking honed-stone stelae */
export function createGroundedCompareMonument({
  wing,
  id,
  beforeTex,
  afterTex,
  lz = -226,
  mats = {},
  lineMats = {},
  helpers,
  monolithEntries = [],
  interactiveMeshes = [],
} = {}) {
  const m = resolveMats(mats, lineMats);
  const group = new THREE.Group();
  group.position.set(0, 0, lz);

  /* Grounded stepped basalt exhibition terrace: -0.08..0.28 */
  const terrace = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.36, 4.6), m.basalt));
  terrace.position.y = 0.10;

  /* Continuous concrete gallery plinth: 0.24..1.84 (width 12.0 leaves crisp reveal past stelae) */
  const plinth = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(12.0, 1.60, 1.32), m.concrete));
  plinth.position.y = 1.04;

  /* Brushed-bronze sill cap: 1.84..1.96 */
  const sillCap = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.12, 1.40), m.bronze));
  sillCap.position.y = 1.90;

  /* Subtle warm grazing uplight tucked cleanly along sill cap front face */
  const sillUplight = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.018, 0.05), m.warmGlow);
  sillUplight.position.set(0, 1.966, 0.42);

  /* Solid brushed-bronze architectural center spine: 1.80..5.86 */
  const spine = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.06, 0.44), m.bronze));
  spine.position.set(0, 3.83, 0);

  const spineDatum = new THREE.Mesh(new THREE.BoxGeometry(0.03, 3.92, 0.02), m.accent);
  spineDatum.position.set(0, 3.83, 0.226);

  group.add(terrace, plinth, sillCap, sillUplight, spine, spineDatum);

  /* Twin honed-stone end stelae (0.58 x 4.4 x 1.05 at x = ±5.62, y = 0.22..4.62)
   * Inner face at ±5.33 leaves clean 0.12m reveal clear of outer bezels (±5.21) even during hover scale */
  const steleGeo = new THREE.BoxGeometry(0.58, 4.40, 1.05);
  const steleCapGeo = new THREE.BoxGeometry(0.64, 0.08, 1.12);
  const tieClipGeo = new THREE.BoxGeometry(0.20, 0.14, 0.16);

  [-5.62, 5.62].forEach((sx) => {
    const stele = regShadow(helpers, new THREE.Mesh(steleGeo, m.stone));
    stele.position.set(sx, 2.42, 0);

    const steleCap = regShadow(helpers, new THREE.Mesh(steleCapGeo, m.bronze));
    steleCap.position.set(sx, 4.64, 0);

    group.add(stele, steleCap);
  });

  [-5.27, 5.27].forEach((tx) => {
    [2.95, 4.10].forEach((ty) => {
      const clip = regShadow(helpers, new THREE.Mesh(tieClipGeo, m.bronze));
      clip.position.set(tx, ty, 0);
      group.add(clip);
    });
  });

  /* Display pivot anchored at sill top (y = 1.96) */
  const displayPivot = new THREE.Group();
  displayPivot.position.set(0, 1.96, 0);

  const plateW = 5.0;
  const plateH = 3.55;
  const bezelW = 5.14;
  const bezelH = 3.69;
  const bezelD = 0.28;
  /* World center y = 3.74 => bezel bottom 1.895 embedded 0.065 inside sill cap 1.96 */
  const localCenterY = 3.74 - 1.96;

  function buildPlateWing(xPos, tex) {
    const bezel = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(bezelW, bezelH, bezelD), m.frame));
    bezel.position.set(xPos, localCenterY, 0);
    bezel.userData.projectId = id;

    const backing = regShadow(helpers, new THREE.Mesh(new THREE.BoxGeometry(plateW + 0.08, plateH + 0.08, 0.04), m.bronze));
    backing.position.set(xPos, localCenterY, -bezelD * 0.5 - 0.015);

    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(bezelW, 0.028, bezelD + 0.02), m.accent);
    topTrim.position.set(xPos, localCenterY + bezelH * 0.5 + 0.014, 0);

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(plateW, plateH),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    plane.position.set(xPos, localCenterY, bezelD * 0.5 + 0.008);
    plane.userData.projectId = id;

    displayPivot.add(bezel, backing, topTrim, plane);
    return { bezel, plane };
  }

  const left = buildPlateWing(-2.64, beforeTex);
  const right = buildPlateWing(2.64, afterTex);

  group.add(displayPivot);
  if (wing) wing.add(group);

  const entry = { id, root: displayPivot, hovered: false };
  monolithEntries.push(entry);
  [left.plane, left.bezel, right.plane, right.bezel].forEach((mesh) => {
    mesh.userData.entry = entry;
    interactiveMeshes.push(mesh);
  });
  return { group, entry, displayPivot };
}
