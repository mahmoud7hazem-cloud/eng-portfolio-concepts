import * as THREE from 'three';

/* ============================================================================
 * Corporate Landmark Builders — Zone 2 (Structure) & Zone 4 (Finished)
 * Projects: 'arqa' (I Business Park), 'bureau175' (LEED Gold HQ), 'maestro' (Maestro Mall)
 * Grounding rule: all ground bases embed to y = -0.08..-0.06; stacked elements overlap 0.02..0.06.
 * ============================================================================ */

function makeFallbackSign(text, bg, fg, accent, w = 512, h = 224) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = accent;
  g.lineWidth = 4;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = text.length > 8 ? '600 66px Georgia, serif' : '700 84px sans-serif';
  g.fillText(text, w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function cloneTiledTex(tex, rx, ry) {
  if (!tex || typeof tex.clone !== 'function') return null;
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

function makeMappedMat(map, bump, bumpScale, repeatX, repeatY, opts = {}) {
  const clonedMap = cloneTiledTex(map, repeatX, repeatY);
  const clonedBump = bump ? cloneTiledTex(bump, repeatX, repeatY) : null;
  const mat = new THREE.MeshStandardMaterial({
    color: clonedMap ? 0xffffff : (opts.fallbackColor ?? 0xd8d5ce),
    map: clonedMap || null,
    bumpMap: clonedBump || null,
    bumpScale: clonedBump ? bumpScale : 0,
    roughness: opts.roughness ?? 0.68,
    metalness: opts.metalness ?? 0.08,
    side: opts.side ?? THREE.FrontSide,
  });
  mat.userData.wireSwitchable = true;
  return mat;
}

function markShadow(obj, registerShadow) {
  if (registerShadow) {
    registerShadow(obj);
  } else {
    obj.castShadow = true;
    obj.receiveShadow = true;
  }
  return obj;
}

function addMesh(parent, geo, mat, x, y, z, registerShadow, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  markShadow(m, registerShadow);
  parent.add(m);
  return m;
}

function addEdgeLines(parent, tempGeo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const edges = new THREE.EdgesGeometry(tempGeo);
  tempGeo.dispose();
  const lines = new THREE.LineSegments(edges, mat);
  lines.position.set(x, y, z);
  if (rx || ry || rz) lines.rotation.set(rx, ry, rz);
  parent.add(lines);
  return lines;
}

function createRoundedRectPath(w, d, r, clockwise = false) {
  const hw = w / 2;
  const hd = d / 2;
  const cr = Math.min(r, hw * 0.95, hd * 0.95);
  const p = clockwise ? new THREE.Path() : new THREE.Shape();
  if (!clockwise) {
    p.moveTo(-hw + cr, -hd);
    p.lineTo(hw - cr, -hd);
    p.quadraticCurveTo(hw, -hd, hw, -hd + cr);
    p.lineTo(hw, hd - cr);
    p.quadraticCurveTo(hw, hd, hw - cr, hd);
    p.lineTo(-hw + cr, hd);
    p.quadraticCurveTo(-hw, hd, -hw, hd - cr);
    p.lineTo(-hw, -hd + cr);
    p.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);
  } else {
    p.moveTo(-hw + cr, -hd);
    p.quadraticCurveTo(-hw, -hd, -hw, -hd + cr);
    p.lineTo(-hw, hd - cr);
    p.quadraticCurveTo(-hw, hd, -hw + cr, hd);
    p.lineTo(hw - cr, hd);
    p.quadraticCurveTo(hw, hd, hw, hd - cr);
    p.lineTo(hw, -hd + cr);
    p.quadraticCurveTo(hw, -hd, hw - cr, -hd);
    p.lineTo(-hw + cr, -hd);
  }
  return p;
}

function createRoundedSlabGeo(w, d, h, r, curveSegments = 10) {
  const shape = createRoundedRectPath(w, d, r, false);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createCourtyardRingSlabGeo(outerW, outerD, outerR, holeW, holeD, holeR, holeOffsetY, h, curveSegments = 10) {
  const outer = createRoundedRectPath(outerW, outerD, outerR, false);
  const hw = holeW / 2;
  const hd = holeD / 2;
  const cr = Math.min(holeR, hw * 0.95, hd * 0.95);
  const hole = new THREE.Path();
  const y0 = holeOffsetY - hd;
  const y1 = holeOffsetY + hd;
  hole.moveTo(-hw + cr, y0);
  hole.quadraticCurveTo(-hw, y0, -hw, y0 + cr);
  hole.lineTo(-hw, y1 - cr);
  hole.quadraticCurveTo(-hw, y1, -hw + cr, y1);
  hole.lineTo(hw - cr, y1);
  hole.quadraticCurveTo(hw, y1, hw, y1 - cr);
  hole.lineTo(hw, y0 + cr);
  hole.quadraticCurveTo(hw, y0, hw - cr, y0);
  hole.lineTo(-hw + cr, y0);
  outer.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(outer, { depth: h, bevelEnabled: false, curveSegments });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function addParasol(parent, x, yBase, z, radius, height, poleMat, canopyMat, baseMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(x, yBase, z);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.14, 12), baseMat);
  foot.position.y = 0.04;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, height, 8), poleMat);
  pole.position.y = height / 2 + 0.02;
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(radius, radius * 0.28, 8), canopyMat);
  canopy.position.y = height - 0.02;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), poleMat);
  finial.position.y = height + radius * 0.14;
  g.add(foot, pole, canopy, finial);
  [foot, pole, canopy].forEach((m) => markShadow(m, registerShadow));
  parent.add(g);
  return g;
}

function addBench(parent, x, yBase, z, rotY, timberMat, legMat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(x, yBase, z);
  g.rotation.y = rotY;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 0.48), timberMat);
  seat.position.y = 0.44;
  const legGeo = new THREE.BoxGeometry(0.08, 0.48, 0.44);
  const l1 = new THREE.Mesh(legGeo, legMat);
  l1.position.set(-0.66, 0.21, 0);
  const l2 = new THREE.Mesh(legGeo, legMat);
  l2.position.set(0.66, 0.21, 0);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.06, 0.08), legMat);
  rail.position.y = 0.24;
  g.add(seat, l1, l2, rail);
  [seat, l1, l2].forEach((m) => markShadow(m, registerShadow));
  parent.add(g);
  return g;
}

function addShrubCluster(parent, x, yBase, z, scale, mat, registerShadow) {
  const g = new THREE.Group();
  g.position.set(x, yBase, z);
  const specs = [
    [0, 0.34, 0, 0.56],
    [0.42, 0.26, 0.18, 0.40],
    [-0.38, 0.28, -0.14, 0.42],
  ];
  specs.forEach(([sx, sy, sz, sr]) => {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(sr * scale, 1), mat);
    bush.position.set(sx * scale, sy * scale, sz * scale);
    bush.scale.set(1.12, 0.72, 1.04);
    markShadow(bush, registerShadow);
    g.add(bush);
  });
  parent.add(g);
}

/* Safe wrapper for locally created architectural materials */
function getCorpMats(ctx) {
  const m = ctx.mats || {};
  const fallbackWhite = m.whiteCladMat || new THREE.MeshStandardMaterial({ color: 0xe6e4de, roughness: 0.62 });
  const fallbackCharcoal = m.charcoalMat || new THREE.MeshStandardMaterial({ color: 0x2d333c, roughness: 0.72 });
  const fallbackBronze = m.bronzeMat || new THREE.MeshStandardMaterial({ color: 0x4f4338, roughness: 0.46, metalness: 0.48 });
  const fallbackGranite = m.darkGraniteMat || new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.28, metalness: 0.22 });
  const fallbackGlow = m.warmGlowMat || new THREE.MeshStandardMaterial({ color: 0xffdfad, emissive: 0xffc67a, emissiveIntensity: 0.55, roughness: 0.35 });
  const sapphireGlass = new THREE.MeshStandardMaterial({
    color: 0x1b4c7a,
    emissive: 0x0b2238,
    emissiveIntensity: 0.16,
    roughness: 0.14,
    metalness: 0.78,
  });
  sapphireGlass.userData.wireSwitchable = true;
  const canopyFabric = new THREE.MeshStandardMaterial({ color: 0xf0ece2, roughness: 0.86, metalness: 0.02 });
  canopyFabric.userData.wireSwitchable = true;
  const facetBright = new THREE.MeshStandardMaterial({ color: 0x4e86ad, roughness: 0.18, metalness: 0.76 });
  facetBright.userData.wireSwitchable = true;
  const facetDark = new THREE.MeshStandardMaterial({ color: 0x1f4968, roughness: 0.22, metalness: 0.72 });
  facetDark.userData.wireSwitchable = true;
  const railingGlass = new THREE.MeshStandardMaterial({
    color: 0x8bb6d4,
    roughness: 0.14,
    metalness: 0.35,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  return {
    podiumMat: m.podiumMat || fallbackCharcoal,
    trimMat: m.trimMat || fallbackWhite,
    stoneMat: m.stoneMat || fallbackWhite,
    concreteMat: m.concreteMat || fallbackWhite,
    whiteCladMat: fallbackWhite,
    charcoalMat: fallbackCharcoal,
    steelMat: m.steelMat || fallbackWhite,
    bronzeMat: fallbackBronze,
    darkGraniteMat: fallbackGranite,
    warmGlowMat: fallbackGlow,
    sandMat: m.sandMat || fallbackWhite,
    timberMat: m.timberMat || fallbackBronze,
    solarMat: m.solarMat || sapphireGlass,
    glassMat: m.glassMat || sapphireGlass,
    villaGlassMat: m.villaGlassMat || sapphireGlass,
    waterMat: m.waterMat || sapphireGlass,
    parkMat: m.parkMat || fallbackCharcoal,
    foliageMat: m.foliageMat || fallbackCharcoal,
    worklightMat: m.worklightMat || fallbackGlow,
    sapphireGlass,
    canopyFabric,
    facetBright,
    facetDark,
    railingGlass,
  };
}

function buildSolarArrayRack(parent, x, ySlab, z, cols, rows, colPitch, rowPitch, mats, registerShadow) {
  const plinthGeo = new THREE.BoxGeometry(0.28, 0.16, 0.28);
  const rearLegGeo = new THREE.BoxGeometry(0.06, 0.78, 0.06);
  const frontLegGeo = new THREE.BoxGeometry(0.06, 0.28, 0.06);
  const railGeo = new THREE.BoxGeometry(colPitch * 0.88, 0.055, 1.56);
  const bezelGeo = new THREE.BoxGeometry(colPitch * 0.9, 0.065, 1.52);
  const cellGeo = new THREE.BoxGeometry(colPitch * 0.84, 0.03, 1.42);
  const tilt = 0.34;
  const g = new THREE.Group();
  g.position.set(x, ySlab, z);

  for (let r = 0; r < rows; r++) {
    const rz = (r - (rows - 1) / 2) * rowPitch;
    for (let c = 0; c < cols; c++) {
      const cx = (c - (cols - 1) / 2) * colPitch;
      const cell = new THREE.Group();
      cell.position.set(cx, 0, rz);

      /* Ballast plinths embedded 0.04m into roof slab */
      [-colPitch * 0.32, colPitch * 0.32].forEach((lx) => {
        const pRear = new THREE.Mesh(plinthGeo, mats.concreteMat);
        pRear.position.set(lx, 0.04, -0.56);
        const pFront = new THREE.Mesh(plinthGeo, mats.concreteMat);
        pFront.position.set(lx, 0.04, 0.56);
        const rearLeg = new THREE.Mesh(rearLegGeo, mats.steelMat);
        rearLeg.position.set(lx, 0.44, -0.56);
        const frontLeg = new THREE.Mesh(frontLegGeo, mats.steelMat);
        frontLeg.position.set(lx, 0.20, 0.56);
        cell.add(pRear, pFront, rearLeg, frontLeg);
        [pRear, pFront, rearLeg, frontLeg].forEach((m) => markShadow(m, registerShadow));
      });

      const panelGroup = new THREE.Group();
      panelGroup.position.set(0, 0.56, 0);
      panelGroup.rotation.x = tilt;
      const rail = new THREE.Mesh(railGeo, mats.steelMat);
      rail.position.y = -0.055;
      const bezel = new THREE.Mesh(bezelGeo, mats.trimMat);
      const pv = new THREE.Mesh(cellGeo, mats.solarMat);
      pv.position.y = 0.025;
      panelGroup.add(rail, bezel, pv);
      [bezel, pv].forEach((m) => markShadow(m, registerShadow));
      cell.add(panelGroup);
      g.add(cell);
    }
  }
  parent.add(g);
}

/* ============================================================================
 * ZONE 2 (z = -96): STRUCTURAL STAGES
 * ============================================================================ */

function buildArqaZone2(wing, ctx) {
  const mats = getCorpMats(ctx);
  const { accentMat, edgeMat, softEdgeMat } = ctx.lineMats;
  const { registerShadow, addStructuralFrame, addTowerCrane } = ctx.helpers;

  /* Grounded concrete podium foundation mat (y = -0.08..0.24) */
  addMesh(wing, createRoundedSlabGeo(33.6, 22.8, 0.32, 2.8, 10), mats.concreteMat, 0, -0.08, -96.4, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(33.7, 0.34, 22.9), softEdgeMat, 0, 0.08, -96.4);

  /* Excavated sunken lagoon outline curb inside front podium */
  addMesh(wing, createRoundedSlabGeo(12.2, 7.6, 0.14, 1.4, 8), mats.darkGraniteMat, 0, 0.14, -90.2, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(12.4, 0.22, 7.8), edgeMat, 0, 0.21, -90.2);

  /* 3-Tower Structural Frames (West 6F, Center 6F Diagrid Core, East 5F Diagrid) */
  addStructuralFrame(wing, {
    x: -10.8, z: -97.0, w: 5.6, d: 5.8, colsX: 3, colsZ: 3, floors: 6, floorH: 2.5, coreExtra: 2.8,
    accentMat, edgeMat,
  });
  addStructuralFrame(wing, {
    x: 0, z: -98.8, w: 6.4, d: 5.2, colsX: 3, colsZ: 3, floors: 6, floorH: 2.5, coreExtra: 3.4,
    diagrid: true, accentMat, edgeMat,
  });
  addStructuralFrame(wing, {
    x: 10.8, z: -97.0, w: 5.6, d: 5.8, colsX: 3, colsZ: 3, floors: 5, floorH: 2.5, coreExtra: 2.8,
    diagrid: true, accentMat, edgeMat,
  });

  /* Grounded steel shoring towers rising from East 5F roof slab (y = 12.92) to carry sky-bridge falsework */
  [8.8, 12.8].forEach((sx) => {
    const shoring = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.7, 0.32), mats.steelMat);
    shoring.position.set(sx, 14.15, -97.0);
    markShadow(shoring, registerShadow);
    wing.add(shoring);
  });

  /* Steel sky-bridge falsework truss bearing squarely on tower tops (x = -11.2..+11.2, y = 14.8..16.8) */
  const fwBeamTop = addMesh(wing, new THREE.BoxGeometry(24.4, 0.34, 3.0), mats.steelMat, 0, 16.65, -97.4, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(24.4, 0.34, 3.0), mats.steelMat, 0, 14.95, -97.4, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(24.6, 2.0, 3.2), edgeMat, 0, 15.8, -97.4);
  for (let fx = -10.8; fx <= 10.8; fx += 3.6) {
    addMesh(wing, new THREE.BoxGeometry(0.22, 1.72, 0.22), mats.steelMat, fx, 15.8, -96.05, registerShadow);
    addMesh(wing, new THREE.BoxGeometry(0.22, 1.72, 0.22), mats.steelMat, fx, 15.8, -98.75, registerShadow);
  }
  fwBeamTop.userData.role = 'arqa-falsework';

  /* Slewing tower crane seated on an embedded concrete crane footing pad */
  addMesh(wing, new THREE.BoxGeometry(3.4, 0.32, 3.4), mats.podiumMat, -15.4, 0.08, -92.0, registerShadow);
  const craneRef = addTowerCrane(wing, {
    x: -15.4, z: -92.0, height: 22.5, jibLen: 14.5, rotY: -0.18, accentMat, edgeMat: softEdgeMat,
  });
  return craneRef && craneRef.group ? { craneTops: [craneRef] } : { craneTops: [] };
}

function buildBureau175Zone2(wing, ctx) {
  const mats = getCorpMats(ctx);
  const { accentMat, edgeMat, softEdgeMat } = ctx.lineMats;
  const { registerShadow, createSolidArcGeo, addCurvedStructuralArc, addStructuralFrame } = ctx.helpers;

  /* Grounded foundation mat (y = -0.08..0.24) */
  addMesh(wing, new THREE.BoxGeometry(30.8, 0.32, 23.2), mats.concreteMat, 0, 0.08, -96.4, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(30.9, 0.34, 23.3), softEdgeMat, 0, 0.08, -96.4);

  /* Left wing: curved limestone structural arc + core piers */
  addCurvedStructuralArc(wing, {
    x: -8.0, z: -98.2, radius: 6.4, arcStart: -Math.PI * 0.36, arcLen: Math.PI * 0.78,
    floors: 5, floorH: 2.55, radialCols: 6, accentMat, edgeMat,
  });
  /* Right wing: cylindrical column-grid frame */
  addStructuralFrame(wing, {
    x: 8.0, z: -96.8, w: 6.0, d: 7.8, colsX: 3, colsZ: 3, floors: 5, floorH: 2.55,
    coreExtra: 2.2, roundCols: true, accentMat, edgeMat,
  });

  /* Grounded steel sky-beam falsework bearing solidly on both wing slabs (arc spans x = -3.7..+7.3) */
  const beamGeo = createSolidArcGeo(15.8, 17.4, 1.25, -0.34, 0.68, 22);
  addMesh(wing, beamGeo, mats.steelMat, 1.8, 12.6, -112.0, registerShadow);
  addEdgeLines(wing, createSolidArcGeo(15.7, 17.5, 1.4, -0.34, 0.68, 18), edgeMat, 1.8, 12.52, -112.0);

  /* Vertical steel falsework anchor piers descending into both wing top slabs */
  [-3.7, 7.3].forEach((px) => {
    addMesh(wing, new THREE.BoxGeometry(0.46, 1.45, 0.46), mats.steelMat, px, 12.75, -96.35, registerShadow);
  });
  return null;
}

function buildMaestroZone2(wing, ctx) {
  const mats = getCorpMats(ctx);
  const { accentMat, edgeMat, softEdgeMat } = ctx.lineMats;
  const { registerShadow, addStructuralFrame, addVTrussBridge } = ctx.helpers;

  /* Grounded foundation mat (y = -0.08..0.24) */
  addMesh(wing, createRoundedSlabGeo(33.2, 23.0, 0.32, 2.2, 8), mats.concreteMat, 0, -0.08, -96.0, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(33.3, 0.34, 23.1), softEdgeMat, 0, 0.08, -96.0);

  /* Twin 5-floor structural frames with round columns (top slab y = 0.42 + 12.5 = 12.92m) */
  addStructuralFrame(wing, {
    x: -8.6, z: -96.0, w: 6.4, d: 10.4, colsX: 3, colsZ: 4, floors: 5, floorH: 2.5,
    coreExtra: 2.0, roundCols: true, accentMat, edgeMat,
  });
  addStructuralFrame(wing, {
    x: 8.6, z: -96.0, w: 6.4, d: 10.4, colsX: 3, colsZ: 4, floors: 5, floorH: 2.5,
    coreExtra: 2.0, roundCols: true, accentMat, edgeMat,
  });

  /* Elevated white steel V-truss skybridge (center y = 13.7, h = 2.6 => bottom = 12.4m >= 12.2m headroom) */
  addVTrussBridge(wing, {
    y: 13.7, z: -96.0, span: 16.4, h: 2.6, depth: 3.0, mat: mats.whiteCladMat, accentMat,
  });
  /* Steel bearing gussets tying truss bottom chords cleanly onto both 5th-floor frames */
  [-5.8, 5.8].forEach((gx) => {
    addMesh(wing, new THREE.BoxGeometry(0.9, 0.65, 2.8), mats.steelMat, gx, 12.55, -96.0, registerShadow);
  });
  return null;
}

/* ============================================================================
 * ZONE 4 (z = -182): PHOTO-FAITHFUL COMPLETED LANDMARKS
 * ============================================================================ */

function buildArqaZone4(wing, ctx) {
  const mats = getCorpMats(ctx);
  const { accentMat, edgeMat } = ctx.lineMats;
  const { registerShadow, createSolidArcGeo, addPalmTree, addTree } = ctx.helpers;

  /* Uniform 0.56 scale centered at (0, 0, -182) so Stop 3 frames lagoon + all 3 towers + sky-bridge crown below top tabs */
  const arqaGroup = new THREE.Group();
  arqaGroup.position.set(0, 0, -182);
  arqaGroup.scale.setScalar(0.56);
  wing.add(arqaGroup);

  /* 1. Grounded Plaza Apron & Sunken Azure Lagoon (y = -0.11*0.72 = -0.079m solid ground embed) */
  addMesh(arqaGroup, createRoundedSlabGeo(36.8, 28.4, 0.25, 3.6, 12), mats.podiumMat, 0, -0.11, 3.0, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(14.8, 10.2, 0.16, 2.1, 10), mats.darkGraniteMat, 0, 0.02, 8.0, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(13.6, 9.0, 0.16, 1.8, 10), mats.waterMat, 0, 0.08, 8.0, registerShadow);

  /* Two warm-timber island decks anchored solidly on submerged dark structural piers */
  const islands = [
    { x: -1.8, z: 6.6, w: 6.4, d: 2.4, rotY: 0.14, parasolX: -2.4 },
    { x: 2.2, z: 9.8, w: 5.0, d: 2.1, rotY: -0.08, parasolX: 3.1 },
  ];
  islands.forEach((isl) => {
    const ig = new THREE.Group();
    ig.position.set(isl.x, 0, isl.z);
    ig.rotation.y = isl.rotY;
    const deck = new THREE.Mesh(createRoundedSlabGeo(isl.w, isl.d, 0.18, isl.d * 0.48, 10), mats.timberMat);
    deck.position.y = 0.34;
    markShadow(deck, registerShadow);
    ig.add(deck);
    /* Submerged piers descending from deck underside straight into lagoon floor */
    const pxOff = isl.w * 0.32;
    const pzOff = isl.d * 0.28;
    [[-pxOff, -pzOff], [pxOff, -pzOff], [-pxOff, pzOff], [pxOff, pzOff]].forEach(([px, pz]) => {
      addMesh(ig, new THREE.CylinderGeometry(0.18, 0.22, 0.42, 10), mats.darkGraniteMat, px, 0.18, pz, registerShadow);
    });
    arqaGroup.add(ig);
    /* Grounded resort parasol on each timber island deck */
    addParasol(arqaGroup, isl.parasolX, 0.50, isl.z, 1.05, 1.9, mats.steelMat, mats.canopyFabric, mats.darkGraniteMat, registerShadow);
  });

  /* 2. Sculpted 2-Level Organic Rounded-Corner White Terraced Podium Wrapping Lagoon */
  /* Note: rotateX(-PI/2) maps shape +Y to local -Z, so holeOffsetY = -5.0 centers the courtyard hole at local z = +8.0 */
  const arcadeGlassGeo = createCourtyardRingSlabGeo(33.2, 24.4, 3.0, 18.0, 12.2, 2.6, -5.0, 3.56, 10);
  addMesh(arqaGroup, arcadeGlassGeo, mats.sapphireGlass, 0, 0.10, 3.0, registerShadow);

  /* Ground retail perimeter columns seated squarely under the solid podium ribbon edges */
  const colGeo = new THREE.CylinderGeometry(0.22, 0.24, 3.70, 10);
  const innerCols = [
    [-8.8, 14.8], [-4.4, 14.8], [0, 14.8], [4.4, 14.8], [8.8, 14.8],
    [-9.2, 8.0], [9.2, 8.0], [-9.0, 1.6], [-3.0, 1.6], [3.0, 1.6], [9.0, 1.6],
  ];
  innerCols.forEach(([cx, cz]) => addMesh(arqaGroup, colGeo, mats.whiteCladMat, cx, 1.92, cz, registerShadow));

  /* Level 1 continuous organic white terrace slab with pierced lagoon courtyard hole (y = 3.64..4.16) */
  const level1Geo = createCourtyardRingSlabGeo(35.2, 26.6, 3.4, 16.8, 11.2, 2.4, -5.0, 0.52, 12);
  addMesh(arqaGroup, level1Geo, mats.whiteCladMat, 0, 3.64, 3.0, registerShadow);
  /* Crisp dark coping rim + low glass balustrade on Level 1 courtyard lip */
  const cop1Geo = createCourtyardRingSlabGeo(17.1, 11.5, 2.5, 16.7, 11.1, 2.35, 0, 0.42, 10);
  addMesh(arqaGroup, cop1Geo, mats.railingGlass, 0, 4.14, 8.0, null);
  const copOuterRim = createCourtyardRingSlabGeo(35.3, 26.7, 3.45, 34.8, 26.2, 3.2, 0, 0.22, 12);
  addMesh(arqaGroup, copOuterRim, mats.charcoalMat, 0, 4.14, 3.0, registerShadow);

  /* Level 2 stepped rear/side podium wing with proud continuous sapphire ribbon window (y = 4.08..7.46) */
  addMesh(arqaGroup, createRoundedSlabGeo(34.6, 13.4, 0.42, 2.6, 10), mats.whiteCladMat, 0, 4.08, -3.6, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(34.1, 12.9, 2.68, 2.4, 10), mats.sapphireGlass, 0, 4.48, -3.6, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(34.8, 13.6, 0.38, 2.65, 10), mats.whiteCladMat, 0, 7.08, -3.6, registerShadow);
  [-12.0, -7.2, -2.4, 2.4, 7.2, 12.0].forEach((px) => {
    addMesh(arqaGroup, new THREE.BoxGeometry(0.36, 2.72, 0.36), mats.whiteCladMat, px, 5.80, 2.86, registerShadow);
  });

  /* Dark-bronze podium lounge pavilion on west terrace (y = 4.14..6.95) */
  addMesh(arqaGroup, new THREE.BoxGeometry(5.8, 2.75, 4.0), mats.bronzeMat, -12.0, 5.50, 10.8, registerShadow);
  addMesh(arqaGroup, new THREE.BoxGeometry(4.8, 2.0, 4.12), mats.sapphireGlass, -12.0, 5.20, 10.8, registerShadow);
  addMesh(arqaGroup, new THREE.BoxGeometry(6.2, 0.24, 4.4), mats.darkGraniteMat, -12.0, 6.96, 10.8, registerShadow);
  addMesh(arqaGroup, new THREE.BoxGeometry(4.6, 0.14, 0.14), mats.warmGlowMat, -12.0, 6.26, 12.82, null);

  /* Terrace parasols flanking the podium decks */
  [[-12.8, 5.8], [-11.0, 5.6], [11.8, 10.8], [13.8, 8.6]].forEach(([px, pz]) => {
    addParasol(arqaGroup, px, 4.14, pz, 0.92, 1.75, mats.steelMat, mats.canopyFabric, mats.darkGraniteMat, registerShadow);
  });

  /* Living-roof turf ribbons wrapping outer podium perimeter */
  addMesh(arqaGroup, createRoundedSlabGeo(3.6, 13.8, 0.26, 1.4, 8), mats.parkMat, 14.4, 4.08, 7.2, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(10.8, 2.4, 0.24, 1.0, 8), mats.parkMat, 11.4, 4.08, 14.0, registerShadow);
  addMesh(arqaGroup, createRoundedSlabGeo(3.2, 8.2, 0.24, 1.2, 8), mats.parkMat, -14.8, 4.08, 4.8, registerShadow);

  /* 3. Twin Outer Vertical-Fin Towers (all embedded solidly down into podium to y = -0.11) */
  const buildFinTower = (tx, tz, rotY, shaftTopY, hasPergola) => {
    const tg = new THREE.Group();
    tg.position.set(tx, 0, tz);
    tg.rotation.y = rotY;
    const h = shaftTopY + 0.11;
    const w = 7.6;
    const d = 8.4;

    /* Solid glass core shaft */
    addMesh(tg, new THREE.BoxGeometry(w, h, d), mats.sapphireGlass, 0, h / 2 - 0.11, 0, registerShadow);

    /* Crisp white horizontal spandrel floor bands (instanced) */
    const bandCount = Math.floor((shaftTopY - 7.6) / 2.6);
    const bandGeo = new THREE.BoxGeometry(w + 0.16, 0.20, d + 0.16);
    const bands = new THREE.InstancedMesh(bandGeo, mats.whiteCladMat, bandCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < bandCount; i++) {
      dummy.position.set(0, 8.8 + i * 2.6, 0);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      bands.setMatrixAt(i, dummy.matrix);
    }
    bands.instanceMatrix.needsUpdate = true;
    markShadow(bands, registerShadow);
    tg.add(bands);

    /* Dense vertical white architectural fins wrapping front/back & sides (instanced) */
    const finGeo = new THREE.BoxGeometry(0.18, shaftTopY - 4.0, 0.34);
    const finPositions = [];
    for (let fx = -3.35; fx <= 3.35; fx += 0.95) {
      finPositions.push([fx, d / 2 + 0.12, 0], [fx, -d / 2 - 0.12, 0]);
    }
    for (let fz = -3.5; fz <= 3.5; fz += 1.0) {
      finPositions.push([w / 2 + 0.12, fz, Math.PI / 2], [-w / 2 - 0.12, fz, Math.PI / 2]);
    }
    const fins = new THREE.InstancedMesh(finGeo, mats.whiteCladMat, finPositions.length);
    finPositions.forEach(([fx, fz, ry], idx) => {
      dummy.position.set(fx, 4.0 + (shaftTopY - 4.0) / 2, fz);
      dummy.rotation.set(0, ry, 0);
      dummy.updateMatrix();
      fins.setMatrixAt(idx, dummy.matrix);
    });
    fins.instanceMatrix.needsUpdate = true;
    markShadow(fins, registerShadow);
    tg.add(fins);

    /* Rooftop lush turf sky-park, perimeter parapet & timber pergola lounge */
    addMesh(tg, new THREE.BoxGeometry(w + 0.24, 0.38, d + 0.24), mats.whiteCladMat, 0, shaftTopY + 0.14, 0, registerShadow);
    addMesh(tg, new THREE.BoxGeometry(w - 0.6, 0.22, d - 0.6), mats.parkMat, 0, shaftTopY + 0.38, 0, registerShadow);
    addEdgeLines(tg, new THREE.BoxGeometry(w + 0.28, 0.85, d + 0.28), edgeMat, 0, shaftTopY + 0.72, 0);

    if (hasPergola) {
      /* Warm timber pergola lounge + parasol placed clearly forward-outer of sky-bridge arc (r > 35.0) */
      addMesh(tg, new THREE.BoxGeometry(2.8, 0.16, 2.8), mats.timberMat, 2.05, shaftTopY + 0.50, 2.45, registerShadow);
      [[1.0, 1.4], [3.1, 1.4], [1.0, 3.5], [3.1, 3.5]].forEach(([px, pz]) => {
        addMesh(tg, new THREE.BoxGeometry(0.14, 2.15, 0.14), mats.bronzeMat, px, shaftTopY + 1.56, pz, registerShadow);
      });
      for (let bz = 1.4; bz <= 3.55; bz += 0.52) {
        addMesh(tg, new THREE.BoxGeometry(2.5, 0.12, 0.14), mats.timberMat, 2.05, shaftTopY + 2.66, bz, registerShadow);
      }
      addParasol(tg, -0.6, shaftTopY + 0.48, 2.8, 0.90, 1.85, mats.steelMat, mats.canopyFabric, mats.darkGraniteMat, registerShadow);
    } else {
      /* Slim aviation mast on West Tower clear of sky-bridge arc, reusing shared beaconMat */
      addMesh(tg, new THREE.CylinderGeometry(0.08, 0.14, 2.2, 8), mats.steelMat, -2.4, shaftTopY + 1.4, 2.6, registerShadow);
      const beaconMat = ctx.mats?.beaconMat || new THREE.MeshBasicMaterial({ color: 0xff4a4a });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 8), beaconMat);
      b.position.set(-2.4, shaftTopY + 2.58, 2.6);
      tg.add(b);
    }
    arqaGroup.add(tg);
  };

  /* Left tower reaches y = 39.6; Right tower reaches y = 37.8 (featuring hero rooftop sky-park!) */
  buildFinTower(-13.4, -2.8, 0.18, 39.6, false);
  buildFinTower(13.4, -2.8, -0.18, 37.8, true);

  /* 4. Taller Center 3D Faceted Diamond-Diagrid Tower (y = -0.11..42.2) */
  const cW = 10.2;
  const cD = 7.4;
  const cTop = 42.2;
  addMesh(arqaGroup, new THREE.BoxGeometry(cW, cTop + 0.11, cD), mats.sapphireGlass, 0, (cTop - 0.11) / 2, -3.4, registerShadow);
  addMesh(arqaGroup, new THREE.BoxGeometry(cW + 0.24, 0.36, cD + 0.24), mats.whiteCladMat, 0, cTop + 0.14, -3.4, registerShadow);
  addMesh(arqaGroup, new THREE.BoxGeometry(cW - 0.5, 0.18, cD - 0.5), mats.parkMat, 0, cTop + 0.36, -3.4, registerShadow);

  /* 3D Faceted triangular diamond relief panels across front (+Z) & rear (-Z) facades via InstancedMesh */
  const diamondGeo = new THREE.ConeGeometry(0.92, 0.38, 4);
  diamondGeo.rotateX(Math.PI / 2);
  const rows = 10;
  const cols = 5;
  const cellH = (cTop - 7.6) / rows;
  const cellW = (cW - 0.8) / cols;
  const totalFacets = rows * cols * 2;
  const brightFacets = new THREE.InstancedMesh(diamondGeo, mats.facetBright, totalFacets / 2);
  const darkFacets = new THREE.InstancedMesh(diamondGeo, mats.facetDark, totalFacets / 2);
  const dummy = new THREE.Object3D();
  let bi = 0;
  let di = 0;
  for (let face = 0; face < 2; face++) {
    const zPos = face === 0 ? -3.4 + cD / 2 + 0.02 : -3.4 - cD / 2 - 0.02;
    const rotY = face === 0 ? 0 : Math.PI;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = -((cols - 1) * cellW) / 2 + c * cellW;
        const cy = 8.4 + r * cellH + cellH * 0.45;
        dummy.position.set(cx, cy, zPos);
        dummy.rotation.set(0, rotY, Math.PI / 4);
        dummy.scale.set(cellW * 0.68, cellH * 0.68, 0.9);
        dummy.updateMatrix();
        if ((r + c + face) % 2 === 0) brightFacets.setMatrixAt(bi++, dummy.matrix);
        else darkFacets.setMatrixAt(di++, dummy.matrix);
      }
    }
  }
  brightFacets.instanceMatrix.needsUpdate = true;
  darkFacets.instanceMatrix.needsUpdate = true;
  markShadow(brightFacets, registerShadow);
  markShadow(darkFacets, registerShadow);
  arqaGroup.add(brightFacets, darkFacets);

  /* Crisp diagonal aluminum diagrid ribs on center tower front face */
  const dgPts = [];
  const fz = -3.4 + cD / 2 + 0.16;
  for (let r = 0; r < rows; r++) {
    const y0 = 7.6 + r * cellH;
    const y1 = y0 + cellH;
    const ym = (y0 + y1) / 2;
    for (let c = 0; c < cols; c++) {
      const x0 = -cW / 2 + 0.4 + c * cellW;
      const x1 = x0 + cellW;
      const xm = (x0 + x1) / 2;
      dgPts.push(x0, y0, fz, xm, ym, fz, xm, ym, fz, x1, y0, fz);
      dgPts.push(x0, y1, fz, xm, ym, fz, xm, ym, fz, x1, y1, fz);
    }
  }
  const dgGeo = new THREE.BufferGeometry();
  dgGeo.setAttribute('position', new THREE.Float32BufferAttribute(dgPts, 3));
  arqaGroup.add(new THREE.LineSegments(dgGeo, edgeMat));

  /* 5. Sweeping Curved Continuous Glass Sky-Bridge Crown (createSolidArcGeo) joining ALL 3 towers */
  const sbCenterZ = -34.0;
  const sbBottomY = 36.2;
  const sbHeight = 6.2;
  const sbGeo = createSolidArcGeo(30.0, 34.8, sbHeight, -0.44, 0.88, 32);
  addMesh(arqaGroup, sbGeo, mats.sapphireGlass, 0, sbBottomY, sbCenterZ, registerShadow);
  /* Crisp white/gold sky-bridge top crown & bottom soffit bearing cleanly into all 3 towers */
  addMesh(arqaGroup, createSolidArcGeo(29.85, 35.0, 0.36, -0.445, 0.89, 32), accentMat, 0, sbBottomY + sbHeight - 0.04, sbCenterZ, registerShadow);
  addMesh(arqaGroup, createSolidArcGeo(29.85, 35.0, 0.42, -0.445, 0.89, 32), mats.whiteCladMat, 0, sbBottomY - 0.22, sbCenterZ, registerShadow);

  /* Vertical aluminum glass mullions along outer curve of sky-bridge (instanced) */
  const mullionCount = 29;
  const mulGeo = new THREE.BoxGeometry(0.14, sbHeight + 0.1, 0.24);
  const mullions = new THREE.InstancedMesh(mulGeo, mats.whiteCladMat, mullionCount);
  for (let i = 0; i < mullionCount; i++) {
    const a = -0.42 + (i / (mullionCount - 1)) * 0.84;
    dummy.position.set(Math.sin(a) * 34.88, sbBottomY + sbHeight / 2, sbCenterZ + Math.cos(a) * 34.88);
    dummy.rotation.set(0, a, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    mullions.setMatrixAt(i, dummy.matrix);
  }
  mullions.instanceMatrix.needsUpdate = true;
  markShadow(mullions, registerShadow);
  arqaGroup.add(mullions);

  /* Landscape palms & trees anchored cleanly in raised podium planters (never floating on water) */
  addPalmTree(arqaGroup, -15.4, 10.0, 0.92, 4.14);
  addPalmTree(arqaGroup, 15.2, 12.6, 0.94, 4.14);
  addPalmTree(arqaGroup, -10.8, 14.2, 0.82, 0.14);
  addPalmTree(arqaGroup, 10.6, 14.2, 0.82, 0.14);
  addTree(arqaGroup, 14.5, 3.6, 0.82, 4.28);
  addTree(arqaGroup, -14.8, 2.6, 0.78, 4.28);
  return null;
}

function buildBureau175Zone4(wing, ctx) {
  const mats = getCorpMats(ctx);
  const maps = ctx.archMaps || {};
  const { accentMat, edgeMat } = ctx.lineMats;
  const { registerShadow, createSolidArcGeo, addPalmTree } = ctx.helpers;

  const limestoneMat = makeMappedMat(maps.limestonePanelMap, maps.limestonePanelBump, 0.045, 2.2, 1.8, {
    fallbackColor: 0xebe8e0, roughness: 0.62, metalness: 0.04,
  });
  /* ExtrudeGeometry emits world-meter UVs, so use smaller repeat for crisp ashlar course scale */
  const limestoneExtrudeMat = makeMappedMat(maps.limestonePanelMap, maps.limestonePanelBump, 0.045, 0.22, 0.22, {
    fallbackColor: 0xebe8e0, roughness: 0.62, metalness: 0.04,
  });
  const graniteCourtMat = makeMappedMat(maps.stripedGraniteMap, maps.stripedGraniteBump, 0.03, 2.5, 4.0, {
    fallbackColor: 0x5c636d, roughness: 0.36, metalness: 0.16,
  });
  const b175SignTex = maps.bureau175SignMap || makeFallbackSign('Bureau 175', '#15181e', '#dfd3bc', '#3c4048', 512, 320);
  const b175SignMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: b175SignTex, roughness: 0.24, metalness: 0.26,
  });

  /* 1. Grounded Striped Honed-Granite Courtyard (y = -0.08..0.24) */
  addMesh(wing, new THREE.BoxGeometry(32.0, 0.32, 26.2), graniteCourtMat, 0, 0.08, -179.4, registerShadow);
  /* Dark mirror reflecting water strip along inner courtyard */
  addMesh(wing, new THREE.BoxGeometry(4.2, 0.08, 12.6), mats.darkGraniteMat, 0.8, 0.23, -180.4, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(3.7, 0.08, 12.1), mats.sapphireGlass, 0.8, 0.25, -180.4, null);

  /* Curved raised granite planter wall framing right courtyard */
  addMesh(wing, createSolidArcGeo(4.8, 5.8, 0.56, -Math.PI * 0.1, Math.PI * 0.62, 18), mats.podiumMat, 8.8, 0.20, -174.6, registerShadow);
  addMesh(wing, createSolidArcGeo(4.95, 5.65, 0.42, -Math.PI * 0.08, Math.PI * 0.58, 18), mats.parkMat, 8.8, 0.30, -174.6, registerShadow);
  addShrubCluster(wing, 12.0, 0.62, -171.2, 0.72, mats.foliageMat, registerShadow);
  addShrubCluster(wing, 13.6, 0.62, -173.4, 0.66, mats.foliageMat, registerShadow);

  /* 2. Left Wing — Hero Ashlar Limestone HQ Wing (x = -14.2..-1.6, z = -189.2..-176.2) */
  /* Double-height recessed sapphire-blue lobby glass behind 5 monumental columns */
  addMesh(wing, new THREE.BoxGeometry(11.6, 4.35, 11.4), mats.sapphireGlass, -7.8, 2.34, -183.4, registerShadow);
  /* Warm floating timber staircase silhouette visible behind double-height lobby glass */
  for (let s = 0; s < 6; s++) {
    addMesh(wing, new THREE.BoxGeometry(1.4, 0.12, 0.42), mats.timberMat, -9.2 + s * 0.36, 0.9 + s * 0.42, -178.5, null);
  }
  addMesh(wing, new THREE.BoxGeometry(9.8, 0.12, 0.16), mats.warmGlowMat, -7.8, 4.18, -177.9, null);

  /* 5 monumental white cylindrical columns seated cleanly into granite plaza at y = 0.18 */
  [-13.4, -10.6, -7.8, -5.0, -2.2].forEach((cx) => {
    addMesh(wing, new THREE.CylinderGeometry(0.42, 0.45, 4.40, 16), mats.whiteCladMat, cx, 2.34, -176.8, registerShadow);
  });

  /* 1st-floor ashlar limestone fascia + continuous blue ribbon window */
  addMesh(wing, new THREE.BoxGeometry(13.0, 1.35, 13.2), limestoneMat, -7.8, 5.08, -182.8, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(13.16, 1.15, 12.6), mats.sapphireGlass, -7.8, 6.26, -182.8, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(13.26, 0.86, 13.3), limestoneMat, -7.8, 7.22, -182.8, registerShadow);

  /* Main upper body clad in ashlar white limestone (y = 7.6..15.2) */
  addMesh(wing, new THREE.BoxGeometry(12.6, 7.6, 13.0), limestoneMat, -7.8, 11.4, -182.8, registerShadow);

  /* Left-front corner stacked cantilevered balcony slabs pierced by continuous cylindrical corner column */
  addMesh(wing, new THREE.CylinderGeometry(0.36, 0.38, 9.2, 16), mats.whiteCladMat, -13.6, 10.6, -176.6, registerShadow);
  [7.85, 10.45, 13.05].forEach((by) => {
    const balc = createRoundedSlabGeo(3.6, 3.0, 0.40, 0.8, 8);
    addMesh(wing, balc, limestoneExtrudeMat, -13.4, by, -176.8, registerShadow);
    addMesh(wing, new THREE.BoxGeometry(3.1, 0.72, 0.08), mats.railingGlass, -13.4, by + 0.74, -175.42, null);
  });

  /* 3 vertically stacked punched square stairwell windows adjacent to curved curtain wall */
  [8.6, 11.1, 13.6].forEach((wy) => {
    addMesh(wing, new THREE.BoxGeometry(1.12, 1.12, 0.24), mats.darkGraniteMat, -9.2, wy, -176.30, registerShadow);
    addMesh(wing, new THREE.BoxGeometry(0.92, 0.92, 0.16), mats.sapphireGlass, -9.2, wy, -176.22, null);
  });

  /* Towering curved sapphire-blue curtain-wall bay with projecting horizontal limestone spandrels */
  const bayGeo = createSolidArcGeo(4.8, 7.4, 7.45, -0.34, 0.68, 22);
  addMesh(wing, bayGeo, mats.sapphireGlass, -4.4, 7.1, -182.4, registerShadow);
  [9.2, 11.75, 14.3].forEach((sy) => {
    addMesh(wing, createSolidArcGeo(4.7, 7.62, 0.42, -0.35, 0.70, 22), limestoneExtrudeMat, -4.4, sy, -182.4, registerShadow);
  });

  /* Side elevation brise-soleil louvered white limestone projection frame */
  addMesh(wing, new THREE.BoxGeometry(0.85, 6.2, 5.4), limestoneMat, -14.35, 11.2, -183.4, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(0.45, 5.4, 4.6), mats.sapphireGlass, -14.62, 11.2, -183.4, null);
  for (let ly = 8.9; ly <= 13.6; ly += 0.92) {
    addMesh(wing, new THREE.BoxGeometry(0.65, 0.12, 4.8), mats.whiteCladMat, -14.78, ly, -183.4, registerShadow);
  }

  /* Recessed penthouse glass ribbon + overhanging ashlar roof cornice */
  addMesh(wing, new THREE.BoxGeometry(11.8, 1.15, 12.2), mats.sapphireGlass, -7.8, 15.65, -182.8, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(13.2, 1.10, 13.4), limestoneMat, -7.8, 16.52, -182.8, registerShadow);
  addEdgeLines(wing, new THREE.BoxGeometry(13.28, 1.14, 13.48), edgeMat, -7.8, 16.52, -182.8);

  /* 3. Right Curved Sail / Prow Wing with REAL Pierced Upper-Corner Sky-Aperture Cutout */
  /* Tall front-facing limestone sail/prow wall (extruded shape WITH pierced square cutout hole!) */
  const prowShape = new THREE.Shape();
  prowShape.moveTo(0, 0);
  prowShape.lineTo(4.6, 0);
  prowShape.lineTo(4.6, 17.85);
  prowShape.lineTo(0, 16.25);
  prowShape.closePath();
  const aperture = new THREE.Path();
  aperture.moveTo(2.75, 14.35);
  aperture.lineTo(2.75, 15.55);
  aperture.lineTo(3.95, 15.55);
  aperture.lineTo(3.95, 14.35);
  aperture.closePath();
  prowShape.holes.push(aperture);
  const prowGeo = new THREE.ExtrudeGeometry(prowShape, { depth: 0.92, bevelEnabled: false });
  addMesh(wing, prowGeo, limestoneExtrudeMat, 3.6, 0.16, -177.2, registerShadow, 0, -0.32, 0);

  /* Right curved office sail curving cleanly back-right from the prow wall */
  const rInnerGeo = createSolidArcGeo(4.4, 8.2, 15.9, 0.04, 1.56, 28);
  addMesh(wing, rInnerGeo, limestoneExtrudeMat, 4.6, 0.16, -184.6, registerShadow);
  /* Curved glass ribbon bands wrapping the sweeping outer sail facade */
  [2.1, 5.2, 8.0, 10.8, 13.6].forEach((gy) => {
    const bandH = gy < 4.0 ? 2.55 : 1.72;
    addMesh(wing, createSolidArcGeo(8.12, 8.38, bandH, 0.14, 1.38, 24), mats.sapphireGlass, 4.6, gy, -184.6, registerShadow);
  });
  /* Deep recessed dark-glass vertical atrium slot on inner courtyard face */
  addMesh(wing, new THREE.BoxGeometry(0.45, 9.2, 3.4), mats.sapphireGlass, 4.25, 8.6, -180.6, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(0.32, 9.4, 0.32), limestoneMat, 4.18, 8.6, -178.9, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(0.32, 9.4, 0.32), limestoneMat, 4.18, 8.6, -182.3, registerShadow);

  /* 4. Sweeping Curved White-Limestone Sky-Beam solidly uniting Left Wing & Right Prow (clears sky-aperture!) */
  const beamGeo = createSolidArcGeo(19.6, 21.1, 1.48, -0.22, 0.40, 24);
  addMesh(wing, beamGeo, limestoneExtrudeMat, 1.3, 13.9, -196.2, registerShadow);
  addMesh(wing, createSolidArcGeo(19.55, 21.16, 0.18, -0.22, 0.40, 24), accentMat, 1.3, 15.38, -196.2, registerShadow);

  /* 5. Boulevard Entrance Sequence (z = -167.2, max height <= 2.55m — clear Stop 3 sightline!) */
  addMesh(wing, new THREE.BoxGeometry(18.6, 0.38, 0.46), mats.podiumMat, 2.2, 0.33, -167.2, registerShadow);

  /* Twin polished black-granite monument plinths with "Bureau 175" signage */
  [-4.8, 8.2].forEach((mx) => {
    addMesh(wing, new THREE.BoxGeometry(2.65, 1.98, 0.56), mats.darkGraniteMat, mx, 1.13, -167.2, registerShadow);
    const signFrame = addMesh(wing, new THREE.BoxGeometry(2.26, 1.42, 0.06), mats.steelMat, mx, 1.24, -166.90, registerShadow);
    signFrame.name = 'b175-sign-frame';
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(2.14, 1.32), b175SignMat);
    plate.position.set(mx, 1.24, -166.86);
    wing.add(plate);
  });

  /* White geometric-lattice security fence between granite piers (InstancedMesh) */
  const pierXs = [-1.6, 1.6, 4.8];
  pierXs.forEach((px) => addMesh(wing, new THREE.BoxGeometry(0.42, 1.88, 0.42), mats.podiumMat, px, 1.08, -167.2, registerShadow));

  const latticeBars = [];
  const sections = [[-3.3, -1.8], [-1.4, 1.4], [1.8, 4.6], [5.0, 6.8]];
  sections.forEach(([x0, x1]) => {
    const segW = x1 - x0;
    const cx = (x0 + x1) / 2;
    /* Horizontal bars */
    [0.64, 1.00, 1.36, 1.72].forEach((hy) => latticeBars.push([cx, hy, -167.2, segW, 0.055, 0.055]));
    /* Asymmetric geometric vertical bars */
    const count = 4;
    for (let i = 0; i <= count; i++) {
      const vx = x0 + (i / count) * segW;
      latticeBars.push([vx, 1.18, -167.2, 0.055, 1.12, 0.055]);
    }
  });
  const barMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mats.whiteCladMat, latticeBars.length);
  const dummy = new THREE.Object3D();
  latticeBars.forEach(([bx, by, bz, sx, sy, sz], i) => {
    dummy.position.set(bx, by, bz);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    barMesh.setMatrixAt(i, dummy.matrix);
  });
  barMesh.instanceMatrix.needsUpdate = true;
  markShadow(barMesh, registerShadow);
  wing.add(barMesh);

  /* Twin guardhouses + security barrier arm */
  [-13.4, 12.8].forEach((gx) => {
    addMesh(wing, new THREE.BoxGeometry(2.35, 2.38, 2.2), limestoneMat, gx, 1.34, -167.4, registerShadow);
    addMesh(wing, new THREE.BoxGeometry(2.65, 0.24, 2.55), mats.whiteCladMat, gx, 2.58, -167.4, registerShadow);
    addMesh(wing, new THREE.BoxGeometry(1.75, 0.92, 2.26), mats.sapphireGlass, gx, 1.56, -167.4, null);
  });
  /* Security gate pedestal + lowered striped barrier arm across left driveway opening */
  addMesh(wing, new THREE.BoxGeometry(0.32, 0.98, 0.32), mats.charcoalMat, -11.6, 0.68, -167.2, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(3.8, 0.09, 0.09), mats.whiteCladMat, -9.6, 1.02, -167.2, registerShadow);

  /* Multi-trunk palms anchored behind/beside boulevard fence (compact scale, zero sightline block) */
  addPalmTree(wing, -6.2, -169.4, 0.95, 0.22);
  addPalmTree(wing, -0.2, -169.2, 1.04, 0.22);
  addPalmTree(wing, 0.4, -169.6, 0.82, 0.22);
  addPalmTree(wing, 6.2, -169.4, 0.92, 0.22);
  return null;
}

function buildMaestroZone4(wing, ctx) {
  const mats = getCorpMats(ctx);
  const maps = ctx.archMaps || {};
  const { accentMat } = ctx.lineMats;
  const { registerShadow, addVTrussBridge, addPalmTree } = ctx.helpers;

  const maestroTex = maps.maestroSignMap || makeFallbackSign('MAESTRO', '#f4f4f1', '#1a2029', '#1a2029', 512, 200);
  const maestroSignMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: maestroTex, roughness: 0.32, metalness: 0.12,
  });

  /* 1. Grounded Stone Forecourt (y = -0.08..0.24) */
  addMesh(wing, createRoundedSlabGeo(36.0, 29.0, 0.32, 2.8, 10), mats.stoneMat, 0, -0.08, -181.2, registerShadow);
  /* Subtle paved promenade border stripes */
  addMesh(wing, new THREE.BoxGeometry(31.6, 0.06, 0.42), mats.podiumMat, 0, 0.23, -169.0, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(0.42, 0.06, 22.0), mats.podiumMat, 0, 0.23, -180.0, registerShadow);

  /* 2. Twin Rounded-Corner Undulating White Ribbon Wings (G+5) */
  const wingsX = [-10.8, 10.8];
  const floorH = 2.25;
  const groundTop = 3.62;
  const roofY = groundTop + 5 * floorH; // 14.87m

  wingsX.forEach((mx, wi) => {
    const wg = new THREE.Group();
    wg.position.set(mx, 0, -182.2);

    /* Recessed dark ground retail arcade core (y = 0.20..3.62) */
    addMesh(wg, createRoundedSlabGeo(8.8, 17.6, 3.44, 1.8, 10), mats.charcoalMat, 0, 0.18, 0, registerShadow);
    addMesh(wg, createRoundedSlabGeo(9.05, 17.85, 2.65, 1.85, 10), mats.sapphireGlass, 0, 0.42, 0, registerShadow);
    /* Warm interior retail soffit glow line */
    addMesh(wg, new THREE.BoxGeometry(6.8, 0.10, 0.12), mats.warmGlowMat, 0, 3.24, 8.95, null);

    /* Square arcade colonnade columns seated cleanly on stone forecourt */
    const colGeo = new THREE.BoxGeometry(0.42, 3.48, 0.42);
    [-4.9, 4.9].forEach((cx) => {
      for (let cz = -8.4; cz <= 8.4; cz += 4.2) {
        addMesh(wg, colGeo, mats.whiteCladMat, cx, 1.92, cz, registerShadow);
      }
    });
    [-2.2, 2.2].forEach((cx) => {
      addMesh(wg, colGeo, mats.whiteCladMat, cx, 1.92, 9.2, registerShadow);
      addMesh(wg, colGeo, mats.whiteCladMat, cx, 1.92, -9.2, registerShadow);
    });

    /* 5 typical upper floors with undulating rounded-corner white ribbons + dark curtain glazing */
    for (let fl = 0; fl < 5; fl++) {
      const fy = groundTop + fl * floorH;
      const wave = Math.sin(fl * 1.15 + wi * 1.6) * 0.26;
      const rw = 10.6 + wave * 0.4;
      const rd = 19.4 + wave;

      /* Dark recessed glass band */
      addMesh(wg, createRoundedSlabGeo(rw - 0.72, rd - 0.72, floorH - 0.18, 2.15, 10), mats.sapphireGlass, 0, fy + 0.08, 0, registerShadow);
      /* Gleaming white ribbon floorplate */
      addMesh(wg, createRoundedSlabGeo(rw, rd, 0.44, 2.5, 10), mats.whiteCladMat, 0, fy - 0.06, 0, registerShadow);
      /* Low slim glass balcony balustrade lip on front terrace */
      addMesh(wg, new THREE.BoxGeometry(rw * 0.56, 0.62, 0.08), mats.railingGlass, 0, fy + 0.64, rd / 2 - 0.12, null);
    }

    /* Final roof slab + crisp white perimeter parapet */
    addMesh(wg, createRoundedSlabGeo(11.0, 19.8, 0.42, 2.6, 10), mats.whiteCladMat, 0, roofY - 0.08, 0, registerShadow);
    addMesh(wg, createCourtyardRingSlabGeo(11.0, 19.8, 2.6, 10.2, 19.0, 2.2, 0, 0.42, 10), mats.whiteCladMat, 0, roofY + 0.30, 0, registerShadow);
    /* Lush rooftop planter strip along front edge */
    addMesh(wg, createRoundedSlabGeo(7.6, 1.2, 0.32, 0.5, 8), mats.parkMat, 0, roofY + 0.28, 8.2, registerShadow);
    wing.add(wg);
  });

  /* 3. Exposed White Steel V-Truss Skybridge rigidly framed into BOTH wings (bottom >= 12.1m >= 9.2m) */
  addVTrussBridge(wing, {
    y: 13.48, z: -179.4, span: 12.8, h: 2.6, depth: 3.8, mat: mats.whiteCladMat, accentMat,
  });
  /* Glazed panoramic skybridge corridor recessed inside the white V-truss */
  addMesh(wing, new THREE.BoxGeometry(11.8, 2.08, 2.86), mats.sapphireGlass, 0, 13.46, -179.4, registerShadow);
  addMesh(wing, new THREE.BoxGeometry(12.2, 0.12, 2.6), mats.warmGlowMat, 0, 12.48, -179.4, null);
  /* Continuous roof canopy capping the bridge flush with upper wings */
  addMesh(wing, new THREE.BoxGeometry(13.2, 0.34, 4.2), mats.whiteCladMat, 0, 14.98, -179.4, registerShadow);

  /* 4. Upper-Left Circular White Rooftop Canopy Disc supported cleanly on 4 slender steel columns */
  const discX = -10.8;
  const discZ = -178.4;
  const discTopY = 17.52;
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.0, 0.26, 36), mats.whiteCladMat);
  disc.position.set(discX, discTopY, discZ);
  disc.scale.set(1.12, 1, 0.94);
  markShadow(disc, registerShadow);
  wing.add(disc);
  const discRim = new THREE.Mesh(new THREE.CylinderGeometry(4.25, 4.25, 0.08, 36), mats.trimMat);
  discRim.position.set(discX, discTopY - 0.10, discZ);
  discRim.scale.set(1.12, 1, 0.94);
  wing.add(discRim);

  /* 4 slender steel columns descending solidly into circular flange baseplates anchored on roof slab */
  [[-2.2, -1.6], [2.2, -1.6], [-2.2, 1.6], [2.2, 1.6]].forEach(([ox, oz]) => {
    addMesh(wing, new THREE.CylinderGeometry(0.24, 0.28, 0.14, 12), mats.charcoalMat, discX + ox, roofY + 0.34, discZ + oz, registerShadow);
    const colH = discTopY - (roofY + 0.26);
    addMesh(wing, new THREE.CylinderGeometry(0.11, 0.13, colH, 10), mats.steelMat, discX + ox, roofY + 0.30 + colH / 2, discZ + oz, registerShadow);
  });

  /* 5. Angled Rooftop Solar Arrays Mounted on Real Steel Tilt Racks (zero floating!) */
  buildSolarArrayRack(wing, 10.8, roofY + 0.28, -182.0, 4, 3, 2.1, 3.2, mats, registerShadow);
  buildSolarArrayRack(wing, -10.8, roofY + 0.28, -186.8, 3, 2, 2.2, 3.0, mats, registerShadow);
  buildSolarArrayRack(wing, 0, 15.10, -179.4, 3, 1, 2.6, 2.4, mats, registerShadow);

  /* 6. Crisp "MAESTRO" Architectural Facade Sign Plate seated flush into Right Wing fl=3 fascia (-172.62) */
  addMesh(wing, new THREE.BoxGeometry(4.48, 1.78, 0.28), mats.darkGraniteMat, 9.5, 10.54, -172.60, registerShadow);
  /* 4 bronze structural mounting brackets anchored solidly into the wing core */
  [[7.6, 9.85], [11.4, 9.85], [7.6, 11.23], [11.4, 11.23]].forEach(([bx, by]) => {
    addMesh(wing, new THREE.BoxGeometry(0.14, 0.14, 0.62), mats.bronzeMat, bx, by, -172.88, registerShadow);
  });
  const signPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.24, 1.56), maestroSignMat);
  signPlane.position.set(9.5, 10.54, -172.44);
  wing.add(signPlane);

  /* 7. Forecourt Cafe Terrace Decks, Grounded Parasols, Benches & Palms (clear of z = -154..-148) */
  [-10.6, 10.6].forEach((tx) => {
    addMesh(wing, createRoundedSlabGeo(8.2, 3.8, 0.12, 0.6, 8), mats.timberMat, tx, 0.20, -169.8, registerShadow);
    [-2.4, 0, 2.4].forEach((ox) => {
      addParasol(wing, tx + ox, 0.30, -169.8, 1.05, 1.95, mats.steelMat, mats.canopyFabric, mats.darkGraniteMat, registerShadow);
      addMesh(wing, new THREE.CylinderGeometry(0.42, 0.42, 0.08, 12), mats.whiteCladMat, tx + ox, 0.94, -169.8, registerShadow);
      addMesh(wing, new THREE.CylinderGeometry(0.08, 0.16, 0.64, 8), mats.charcoalMat, tx + ox, 0.62, -169.8, registerShadow);
    });
  });
  addBench(wing, -2.6, 0.22, -171.2, 0, mats.timberMat, mats.charcoalMat, registerShadow);
  addBench(wing, 2.6, 0.22, -171.2, 0, mats.timberMat, mats.charcoalMat, registerShadow);
  addShrubCluster(wing, -15.4, 0.24, -170.6, 0.85, mats.foliageMat, registerShadow);
  addShrubCluster(wing, 15.4, 0.24, -170.6, 0.85, mats.foliageMat, registerShadow);

  addPalmTree(wing, -5.0, -171.2, 0.92, 0.22);
  addPalmTree(wing, 5.0, -171.2, 0.88, 0.22);
  return null;
}

/* ============================================================================
 * EXPORTS
 * ============================================================================ */

export function buildCorporateZone2(id, wing, ctx) {
  if (id === 'arqa') return buildArqaZone2(wing, ctx);
  if (id === 'bureau175') return buildBureau175Zone2(wing, ctx);
  if (id === 'maestro') return buildMaestroZone2(wing, ctx);
  return null;
}

export function buildCorporateZone4(id, wing, ctx) {
  if (id === 'arqa') return buildArqaZone4(wing, ctx);
  if (id === 'bureau175') return buildBureau175Zone4(wing, ctx);
  if (id === 'maestro') return buildMaestroZone4(wing, ctx);
  return null;
}
