import * as THREE from 'three';

function makeRng(seedInit = 4219) {
  let seed = seedInit >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function createExtrudedRingGeo(innerR, outerR, thickness, segments = 72) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: segments,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createChamferTowerGeo(chamfer = 0.14) {
  const h = 0.5;
  const c = Math.min(chamfer, 0.22);
  const shape = new THREE.Shape();
  shape.moveTo(-h + c, -h);
  shape.lineTo(h - c, -h);
  shape.lineTo(h, -h + c);
  shape.lineTo(h, h - c);
  shape.lineTo(h - c, h);
  shape.lineTo(-h + c, h);
  shape.lineTo(-h, h - c);
  shape.lineTo(-h, -h + c);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1,
    bevelEnabled: false,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.5, 0);
  geo.computeVertexNormals();
  return geo;
}

function createBollardPostGeo() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.16, 0.0),
    new THREE.Vector2(0.16, 0.09),
    new THREE.Vector2(0.105, 0.10),
    new THREE.Vector2(0.09, 0.72),
    new THREE.Vector2(0.052, 0.72),
    new THREE.Vector2(0.052, 0.86),
    new THREE.Vector2(0.128, 0.87),
    new THREE.Vector2(0.128, 0.96),
    new THREE.Vector2(0.088, 1.0),
    new THREE.Vector2(0.0, 1.0),
  ];
  const geo = new THREE.LatheGeometry(pts, 12);
  geo.translate(0, -0.04, 0);
  return geo;
}

function createLampPoleGeo() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.16, 0.28),
    new THREE.Vector2(0.12, 0.34),
    new THREE.Vector2(0.095, 2.2),
    new THREE.Vector2(0.068, 4.66),
    new THREE.Vector2(0.095, 4.70),
    new THREE.Vector2(0.095, 4.76),
    new THREE.Vector2(0.0, 4.78),
  ];
  const geo = new THREE.LatheGeometry(pts, 10);
  geo.translate(0, -0.04, 0);
  return geo;
}

function buildInstancedMesh(scene, geo, mat, matrices, { castShadow = false, receiveShadow = false } = {}) {
  const im = new THREE.InstancedMesh(geo, mat, matrices.length);
  for (let i = 0; i < matrices.length; i++) {
    im.setMatrixAt(i, matrices[i]);
  }
  im.instanceMatrix.needsUpdate = true;
  im.castShadow = castShadow;
  im.receiveShadow = receiveShadow;
  scene.add(im);
  return im;
}

export function buildEnvironment({
  scene,
  mats,
  bMaps: _bMaps,
  createGridTexture,
  projectList,
  HUB = { x: 0, z: 14 },
  maxAniso = 4,
}) {
  const rand = makeRng(4219);
  const wingToWorld = (rotY, lx, ly, lz) => {
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    return [HUB.x + lx * c + lz * s, ly, HUB.z - lx * s + lz * c];
  };

  /* Fallback-safe architectural materials referencing shared palette entries */
  const podiumMat = mats.podiumMat;
  const concreteMat = mats.concreteMat || podiumMat;
  const trimMat = mats.trimMat || concreteMat;
  const stoneMat = mats.stoneMat || concreteMat;
  const charcoalMat = mats.charcoalMat || podiumMat;
  const steelMat = mats.steelMat || trimMat;
  const glassMat = mats.glassMat;
  const bollardLampMat = mats.bollardLampMat || new THREE.MeshBasicMaterial({ color: 0xffe0ad });
  const warmGlowMat = mats.warmGlowMat || bollardLampMat;
  const bronzeMat =
    mats.bronzeMat ||
    new THREE.MeshStandardMaterial({ color: 0x8f744f, roughness: 0.34, metalness: 0.78 });
  const darkGraniteMat =
    mats.darkGraniteMat ||
    new THREE.MeshStandardMaterial({ color: 0x1d222a, roughness: 0.56, metalness: 0.22 });
  const beaconMat =
    mats.beaconMat || new THREE.MeshBasicMaterial({ color: 0xc83838, fog: false });

  /* ---------- Wide Ground Disc with Early Radial Fog Horizon Fade ---------- */
  const gridTex = {
    night: createGridTexture('rgba(217,184,120,0.18)', 'rgba(126,146,176,0.075)', '#090e16'),
    day: createGridTexture('rgba(26,77,124,0.15)', 'rgba(108,124,144,0.12)', '#dfe5ec'),
    wire: createGridTexture('rgba(88,196,246,0.36)', 'rgba(38,98,158,0.18)', '#06182c'),
  };
  Object.values(gridTex).forEach((tex) => {
    if (!tex) return;
    tex.repeat.set(84, 84);
    tex.anisotropy = maxAniso;
  });

  const floorMat = new THREE.MeshStandardMaterial({
    map: gridTex.night,
    color: 0xffffff,
    roughness: 0.80,
    metalness: 0.06,
  });
  floorMat.customProgramCacheKey = () => 'design6-floor-radial-fade-v1';
  floorMat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <fog_fragment>',
      `#include <fog_fragment>
      #ifdef USE_FOG
        float radialHorizonFade = smoothstep(480.0, 700.0, length(vViewPosition));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, radialHorizonFade);
      #endif`
    );
  };
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1100, 72), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  /* ---------- Grounded Stepped Architectural Arrival Hub (HUB = { x: 0, z: 14 }) ---------- */
  const hubGroup = new THREE.Group();
  hubGroup.position.set(HUB.x, 0, HUB.z);

  /* Three grounded stepped circular terraces: y = -0.06 .. 0.22, outer R = 14.5 */
  const outerApron = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 14.8, 0.14, 72), stoneMat);
  outerApron.position.y = 0.01; // bottom -0.06, top +0.08
  outerApron.receiveShadow = true;

  const midTerrace = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 12.05, 0.21, 72), darkGraniteMat);
  midTerrace.position.y = 0.045; // bottom -0.06, top +0.15
  midTerrace.receiveShadow = true;

  const innerPlaza = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 9.0, 0.14, 72), podiumMat);
  innerPlaza.position.y = 0.15; // bottom +0.08, top +0.22
  innerPlaza.receiveShadow = true;

  hubGroup.add(outerApron, midTerrace, innerPlaza);

  /* Subtle hairline outer architectural compass edge (disposing temp geometry) */
  const tempRimGeo = new THREE.CylinderGeometry(14.52, 14.52, 0.02, 72);
  const rimEdges = new THREE.EdgesGeometry(tempRimGeo, 25);
  tempRimGeo.dispose();
  const rimLineMat = new THREE.LineBasicMaterial({
    color: 0x8f744f,
    transparent: true,
    opacity: 0.28,
  });
  const rimOutline = new THREE.LineSegments(rimEdges, rimLineMat);
  rimOutline.position.y = 0.082;
  hubGroup.add(rimOutline);

  /* Concentric brushed-bronze inlaid compass rings (solid extruded, zero floating gaps) */
  const outerBronzeRing = new THREE.Mesh(createExtrudedRingGeo(11.54, 11.72, 0.024, 72), bronzeMat);
  outerBronzeRing.position.y = 0.138; // top 0.162, inlaid cleanly into midTerrace (0.15)
  outerBronzeRing.receiveShadow = true;

  const plazaBronzeRing = new THREE.Mesh(createExtrudedRingGeo(8.46, 8.64, 0.026, 72), bronzeMat);
  plazaBronzeRing.position.y = 0.208; // top 0.234, inlaid cleanly into innerPlaza (0.22)
  plazaBronzeRing.receiveShadow = true;

  const midCompassRing = new THREE.Mesh(createExtrudedRingGeo(5.15, 5.29, 0.022, 64), bronzeMat);
  midCompassRing.position.y = 0.208; // top 0.230
  midCompassRing.receiveShadow = true;

  const innerMedallionRing = new THREE.Mesh(createExtrudedRingGeo(2.85, 3.01, 0.022, 56), bronzeMat);
  innerMedallionRing.position.y = 0.208; // top 0.230
  innerMedallionRing.receiveShadow = true;

  /* Recessed central architectural medallion plinth (ground-flush) */
  const medallionDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.82, 0.08, 48), darkGraniteMat);
  medallionDisc.position.y = 0.19; // embedded bottom 0.15, top 0.23
  medallionDisc.receiveShadow = true;

  const medallionInlay = new THREE.Mesh(createExtrudedRingGeo(0.92, 1.02, 0.02, 40), bronzeMat);
  medallionInlay.position.y = 0.218; // top 0.238

  const crossBarA = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.022, 0.055), bronzeMat);
  crossBarA.position.y = 0.226;
  const crossBarB = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.022, 2.65), bronzeMat);
  crossBarB.position.y = 0.226;

  hubGroup.add(
    outerBronzeRing,
    plazaBronzeRing,
    midCompassRing,
    innerMedallionRing,
    medallionDisc,
    medallionInlay,
    crossBarA,
    crossBarB
  );

  /* Instanced radial azimuth bronze ticks, outer divider seams, and perimeter pins */
  const _m = new THREE.Matrix4();
  const _p = new THREE.Vector3();
  const _q = new THREE.Quaternion();
  const _s = new THREE.Vector3(1, 1, 1);
  const _up = new THREE.Vector3(0, 1, 0);

  const innerTickMatrices = [];
  const outerTickMatrices = [];
  const outerSeamMatrices = [];
  const pinMatrices = [];
  const stepLightMatrices = [];

  for (let i = 0; i < projectList.length; i++) {
    const p = projectList[i];
    if (!p || !Number.isFinite(p.angleDeg)) continue;
    const rad = THREE.MathUtils.degToRad(p.angleDeg);
    _q.setFromAxisAngle(_up, rad);

    // Primary inner radial bronze tick (r = 5.45 .. 8.35)
    _p.set(-Math.sin(rad) * 6.9, 0.223, -Math.cos(rad) * 6.9);
    _s.set(0.15, 0.024, 2.9);
    _m.compose(_p, _q, _s);
    innerTickMatrices.push(_m.clone());

    // Middle terrace radial continuation bar (r = 9.15 .. 11.45)
    _p.set(-Math.sin(rad) * 10.3, 0.154, -Math.cos(rad) * 10.3);
    _s.set(0.11, 0.022, 2.3);
    _m.compose(_p, _q, _s);
    outerTickMatrices.push(_m.clone());

    // Outer apron stone divider seam (r = 12.15 .. 14.35)
    _p.set(-Math.sin(rad) * 13.25, 0.082, -Math.cos(rad) * 13.25);
    _s.set(0.08, 0.02, 2.2);
    _m.compose(_p, _q, _s);
    outerSeamMatrices.push(_m.clone());

    // Ground-flush perimeter bronze index pin
    _p.set(-Math.sin(rad) * 11.12, 0.154, -Math.cos(rad) * 11.12);
    _s.set(0.22, 0.028, 0.22);
    _m.compose(_p, _q, _s);
    pinMatrices.push(_m.clone());

    // Low-glare warm recessed step marker on alternate mid-terrace flanks (south arc framing)
    if (i % 2 === 0) {
      const mRad = rad + Math.PI;
      _q.setFromAxisAngle(_up, mRad);
      _p.set(-Math.sin(mRad) * 11.90, 0.095, -Math.cos(mRad) * 11.90);
      _s.set(0.46, 0.036, 0.08);
      _m.compose(_p, _q, _s);
      stepLightMatrices.push(_m.clone());
    }
  }

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  if (innerTickMatrices.length) {
    const innerTicks = buildInstancedMesh(hubGroup, unitBoxGeo, bronzeMat, innerTickMatrices);
    const outerTicks = buildInstancedMesh(hubGroup, unitBoxGeo, bronzeMat, outerTickMatrices);
    const outerSeams = buildInstancedMesh(hubGroup, unitBoxGeo, trimMat, outerSeamMatrices);
    const pinGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 16);
    buildInstancedMesh(hubGroup, pinGeo, bronzeMat, pinMatrices);
    innerTicks.receiveShadow = true;
    outerTicks.receiveShadow = true;
    outerSeams.receiveShadow = true;
  }
  if (stepLightMatrices.length) {
    buildInstancedMesh(hubGroup, unitBoxGeo, warmGlowMat, stepLightMatrices);
  }

  scene.add(hubGroup);

  /* ---------- Radiating Stone Boulevard Causeways, Bollards & Outer-Skirt Streetlamps ---------- */
  const spineMatrices = [];
  const curbMatrices = [];
  const curbCapMatrices = [];
  const bollardPostMatrices = [];
  const bollardLampMatrices = [];
  const lampPoleMatrices = [];
  const lampArmMatrices = [];
  const lampHeadMatrices = [];
  const lampDiffuserMatrices = [];

  /* Open boulevard median curb segments placed strictly between Zone 1-5 footprints */
  const curbSegments = [
    { zStart: -31.5, zEnd: -46.5, lx: 4.2 },
    { zStart: -62.0, zEnd: -80.0, lx: 6.4 },
    { zStart: -112.0, zEnd: -130.0, lx: 6.4 },
    { zStart: -146.0, zEnd: -162.0, lx: 6.4 },
    { zStart: -204.0, zEnd: -219.0, lx: 6.4 },
  ];

  /* Shielded architectural path bollard stations seated firmly on the median strips */
  const bollardStations = [
    { z: -36.0, lx: 4.2 },
    { z: -43.5, lx: 4.2 },
    { z: -65.0, lx: 6.4 },
    { z: -76.5, lx: 6.4 },
    { z: -115.0, lx: 6.4 },
    { z: -126.5, lx: 6.4 },
    { z: -149.0, lx: 6.4 },
    { z: -159.0, lx: 6.4 },
    { z: -206.5, lx: 6.4 },
    { z: -216.5, lx: 6.4 },
  ];

  /* Slender low-profile street-lamp standards placed strictly inside neighbor bisectors & clear of camera cones */
  const lampStations = [
    { z: -74.0, lx: 9.6 },
    { z: -120.0, lx: 13.5 },
    { z: -160.0, lx: 15.8 },
    { z: -208.0, lx: 13.8 },
  ];

  for (let i = 0; i < projectList.length; i++) {
    const p = projectList[i];
    if (!p || !Number.isFinite(p.angleDeg)) continue;
    const rotY = THREE.MathUtils.degToRad(p.angleDeg);
    _q.setFromAxisAngle(_up, rotY);

    /* Flush central basalt stone causeway bed (z = -14.5..-232, stays below ribbon core y=0.16 and all slabs) */
    const spineLen = 217.5;
    const spineMidZ = -14.5 - spineLen / 2;
    const [sx, , sz] = wingToWorld(rotY, 0, 0, spineMidZ);
    _p.set(sx, -0.004, sz); // bottom -0.04, top +0.032
    _s.set(3.6, 0.072, spineLen);
    _m.compose(_p, _q, _s);
    spineMatrices.push(_m.clone());

    /* Flanking low-profile concrete/basalt median curbs + slender bronze edge caps */
    for (let sIdx = 0; sIdx < curbSegments.length; sIdx++) {
      const seg = curbSegments[sIdx];
      const len = Math.abs(seg.zEnd - seg.zStart);
      const midZ = (seg.zStart + seg.zEnd) * 0.5;
      for (const side of [-1, 1]) {
        const [cx, , cz] = wingToWorld(rotY, side * seg.lx, 0, midZ);
        _p.set(cx, 0.04, cz); // bottom -0.04, top +0.12
        _s.set(0.84, 0.16, len);
        _m.compose(_p, _q, _s);
        curbMatrices.push(_m.clone());

        _p.set(cx, 0.128, cz); // recessed cap inlaid +0.114..+0.142
        _s.set(0.18, 0.028, len - 0.18);
        _m.compose(_p, _q, _s);
        curbCapMatrices.push(_m.clone());
      }
    }

    /* Recessed louver path bollards (2 InstancedMeshes: shaft+hood and warm inner louver) */
    for (let bIdx = 0; bIdx < bollardStations.length; bIdx++) {
      const st = bollardStations[bIdx];
      for (const side of [-1, 1]) {
        const [bx, , bz] = wingToWorld(rotY, side * st.lx, 0, st.z);
        _p.set(bx, 0, bz); // post geometry already spans y = -0.04 .. +0.96
        _s.set(1, 1, 1);
        _m.compose(_p, _q, _s);
        bollardPostMatrices.push(_m.clone());

        _p.set(bx, 0.75, bz); // warm diffuser tucked safely inside hood overhang
        _s.set(1, 1, 1);
        _m.compose(_p, _q, _s);
        bollardLampMatrices.push(_m.clone());
      }
    }

    /* Outer-skirt slender architectural street-lamp standards (arm directed inward) */
    for (let lIdx = 0; lIdx < lampStations.length; lIdx++) {
      const st = lampStations[lIdx];
      for (const side of [-1, 1]) {
        const [lx, , lz] = wingToWorld(rotY, side * st.lx, 0, st.z);
        const inwardDir = -side; // points toward boulevard centerline
        _p.set(lx, 0, lz); // pole geo spans y = -0.04 .. +4.74
        _s.set(1, 1, 1);
        _m.compose(_p, _q, _s);
        lampPoleMatrices.push(_m.clone());

        const [ax, , az] = wingToWorld(rotY, side * st.lx + inwardDir * 0.56, 0, st.z);
        _p.set(ax, 4.62, az);
        _s.set(1.12, 0.068, 0.085);
        _m.compose(_p, _q, _s);
        lampArmMatrices.push(_m.clone());

        const [hx, , hz] = wingToWorld(rotY, side * st.lx + inwardDir * 1.12, 0, st.z);
        _p.set(hx, 4.59, hz);
        _s.set(0.56, 0.072, 0.24);
        _m.compose(_p, _q, _s);
        lampHeadMatrices.push(_m.clone());

        _p.set(hx, 4.548, hz);
        _s.set(0.42, 0.022, 0.16);
        _m.compose(_p, _q, _s);
        lampDiffuserMatrices.push(_m.clone());
      }
    }
  }

  if (spineMatrices.length) {
    buildInstancedMesh(scene, unitBoxGeo, darkGraniteMat, spineMatrices, {
      receiveShadow: true,
    });
  }
  if (curbMatrices.length) {
    buildInstancedMesh(scene, unitBoxGeo, concreteMat, curbMatrices, {
      castShadow: false,
      receiveShadow: true,
    });
    buildInstancedMesh(scene, unitBoxGeo, bronzeMat, curbCapMatrices);
  }
  if (bollardPostMatrices.length) {
    const bollardPostGeo = createBollardPostGeo();
    const bollardLampGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.092, 10);
    buildInstancedMesh(scene, bollardPostGeo, charcoalMat, bollardPostMatrices, {
      castShadow: false,
      receiveShadow: true,
    });
    buildInstancedMesh(scene, bollardLampGeo, bollardLampMat, bollardLampMatrices);
  }
  if (lampPoleMatrices.length) {
    const lampPoleGeo = createLampPoleGeo();
    buildInstancedMesh(scene, lampPoleGeo, steelMat, lampPoleMatrices, {
      castShadow: false,
      receiveShadow: true,
    });
    buildInstancedMesh(scene, unitBoxGeo, steelMat, lampArmMatrices);
    buildInstancedMesh(scene, unitBoxGeo, charcoalMat, lampHeadMatrices);
    buildInstancedMesh(scene, unitBoxGeo, bollardLampMat, lampDiffuserMatrices);
  }

  /* ---------- Multi-Tier Pushed-Out Architectural Cairo Skyline (R = 340..570) ---------- */
  /* Height ceiling computed from Stop 4 (r_cam ~181m, camY ~7.6m) keeping central vista <= 8.3°
     so MIDNIGHT moon (~11.5..12.8°) and DAWN sun (~11.5°) ALWAYS shine cleanly above skyline! */
  const buckets = {
    boxGlass: [],
    octGlass: [],
    chamferGlass: [],
    podium: [],
    trim: [],
    spire: [],
    crown: [],
    beacon: [],
  };
  const _sq = new THREE.Quaternion();
  const _ss = new THREE.Vector3();
  const _sp = new THREE.Vector3();
  const _sm = new THREE.Matrix4();

  function pushInst(bucket, wx, wy, wz, sx, sy, sz, rotY, colorHex = null) {
    _sp.set(wx, wy, wz);
    _sq.setFromAxisAngle(_up, rotY);
    _ss.set(sx, sy, sz);
    _sm.compose(_sp, _sq, _ss);
    bucket.push(colorHex === null ? _sm.clone() : { m: _sm.clone(), colorHex });
  }

  function addInstancedSkyscraper({ x, z, w, d, h, type, crownHex, rotY, spireCap = 0 }) {
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    const loc = (lx, ly, lz) => [x + lx * c + lz * s, ly, z - lx * s + lz * c];

    const podH = Math.min(4.8, h * 0.14);
    pushInst(buckets.podium, ...loc(0, podH / 2 - 0.04, 0), w + 1.5, podH + 0.08, d + 1.5, rotY);
    pushInst(buckets.trim, ...loc(0, podH + 0.18, 0), w + 1.8, 0.36, d + 1.8, rotY);
    let topY = podH + 0.36;
    let spireX = 0;

    if (type === 'octagonal') {
      const r = Math.min(w, d) * 0.48;
      const sH = h * 0.68;
      pushInst(buckets.octGlass, ...loc(0, topY + sH / 2, 0), r * 2, sH, r * 2, rotY);
      const midTrimY = topY + sH;
      pushInst(buckets.trim, ...loc(0, midTrimY + 0.2, 0), r * 1.92, 0.4, r * 1.92, rotY);
      const uH = h * 0.14;
      pushInst(buckets.octGlass, ...loc(0, midTrimY + 0.4 + uH / 2, 0), r * 1.48, uH, r * 1.48, rotY);
      topY = midTrimY + 0.4 + uH;
      pushInst(buckets.crown, ...loc(0, topY + 0.26, 0), r * 1.52, 0.52, r * 1.52, rotY, crownHex);
      topY += 0.52;
    } else if (type === 'tapered') {
      const t1H = h * 0.62;
      pushInst(buckets.chamferGlass, ...loc(0, topY + t1H / 2, 0), w, t1H, d, rotY);
      topY += t1H;
      pushInst(buckets.trim, ...loc(0, topY + 0.2, 0), w * 0.94, 0.4, d * 0.94, rotY);
      topY += 0.4;
      const t2H = h * 0.22;
      pushInst(buckets.chamferGlass, ...loc(0, topY + t2H / 2, 0), w * 0.72, t2H, d * 0.72, rotY);
      topY += t2H;
      pushInst(buckets.crown, ...loc(0, topY + 0.28, 0), w * 0.74, 0.56, d * 0.74, rotY, crownHex);
      topY += 0.56;
    } else if (type === 'fins') {
      const sH = h * 0.80;
      pushInst(buckets.boxGlass, ...loc(0, topY + sH / 2, 0), w, sH, d, rotY);
      const finCount = 4;
      for (let i = 0; i < finCount; i++) {
        const fx = -w / 2 + 0.6 + (i / (finCount - 1)) * (w - 1.2);
        pushInst(buckets.trim, ...loc(fx, topY + sH / 2 + 0.5, 0), 0.34, sH + 1.0, d + 0.75, rotY);
      }
      topY += sH;
      pushInst(buckets.trim, ...loc(0, topY + 0.32, 0), w * 0.92, 0.64, d * 0.92, rotY);
      topY += 0.64;
      pushInst(buckets.crown, ...loc(0, topY + 0.22, 0), w * 0.86, 0.44, d * 0.86, rotY, crownHex);
      topY += 0.44;
    } else if (type === 'twins') {
      const tW = w * 0.42;
      const h1 = h * 0.84;
      const h2 = h * 0.72;
      const off = w * 0.27;
      pushInst(buckets.chamferGlass, ...loc(-off, topY + h1 / 2, 0), tW, h1, d * 0.88, rotY);
      pushInst(buckets.chamferGlass, ...loc(off, topY + h2 / 2, 0), tW, h2, d * 0.88, rotY);
      // Mid-level structural skybridge connecting twin towers
      pushInst(buckets.trim, ...loc(0, topY + h2 * 0.66, 0), off * 2.0, 2.0, d * 0.44, rotY);
      pushInst(buckets.crown, ...loc(-off, topY + h1 + 0.24, 0), tW + 0.22, 0.48, d * 0.92, rotY, crownHex);
      pushInst(buckets.crown, ...loc(off, topY + h2 + 0.22, 0), tW + 0.22, 0.44, d * 0.92, rotY, crownHex);
      topY += h1 + 0.48;
      spireX = -off;
    } else if (type === 'hero') {
      const tiers = [
        [w, h * 0.32, d],
        [w * 0.80, h * 0.26, d * 0.80],
        [w * 0.60, h * 0.22, d * 0.60],
        [w * 0.40, h * 0.14, d * 0.40],
      ];
      for (let tierIdx = 0; tierIdx < tiers.length; tierIdx++) {
        const [tw, th, td] = tiers[tierIdx];
        const bucket = tierIdx === 3 ? buckets.trim : tierIdx % 2 === 0 ? buckets.boxGlass : buckets.chamferGlass;
        pushInst(bucket, ...loc(0, topY + th / 2, 0), tw, th, td, rotY);
        if (tierIdx % 2 === 0) {
          pushInst(buckets.trim, ...loc(0, topY + th + 0.18, 0), tw + 0.44, 0.36, td + 0.44, rotY);
          topY += th + 0.36;
        } else {
          pushInst(buckets.crown, ...loc(0, topY + th + 0.24, 0), tw + 0.44, 0.48, td + 0.44, rotY, crownHex);
          topY += th + 0.48;
        }
      }
    } else {
      const t1H = h * 0.54;
      pushInst(buckets.boxGlass, ...loc(0, topY + t1H / 2, 0), w, t1H, d, rotY);
      topY += t1H;
      const t2H = h * 0.24;
      pushInst(buckets.chamferGlass, ...loc(0, topY + t2H / 2, 0), w * 0.78, t2H, d * 0.78, rotY);
      topY += t2H;
      const t3H = h * 0.12;
      pushInst(buckets.trim, ...loc(0, topY + t3H / 2, 0), w * 0.56, t3H, d * 0.56, rotY);
      topY += t3H;
      pushInst(buckets.crown, ...loc(0, topY + 0.2, 0), w * 0.58, 0.40, d * 0.58, rotY, crownHex);
      topY += 0.40;
    }

    if (spireCap >= 3.5 && topY < spireCap - 2.0) {
      const desiredSpire = Math.min(spireCap - topY - 0.5, 4.5 + h * 0.18);
      if (desiredSpire >= 3.0) {
        pushInst(buckets.spire, ...loc(spireX, topY + desiredSpire / 2, 0), 0.34, desiredSpire, 0.34, rotY);
        pushInst(buckets.beacon, ...loc(spireX, topY + desiredSpire + 0.24, 0), 0.85, 0.85, 0.85, rotY);
      }
    }
  }

  /* Restrained dark architectural anodized fascia/crown palette (zero neon glow) */
  const skylineCrownPalette = [0x7e6b4f, 0x3b4958, 0x627386, 0x4b4640];
  const skylineTypes = ['setback', 'fins', 'octagonal', 'tapered', 'twins', 'hero'];
  const tanMaxCentralEl = Math.tan(THREE.MathUtils.degToRad(8.1));

  function maxSkySafeHeight(deg, r) {
    // Keep wide sky window (-88..+88) safely below 8.1° from Stop 4 so moon & dawn sun shine cleanly
    const ad = Math.abs(deg);
    if (ad > 96) return 96;
    if (ad > 88) {
      const blend = (ad - 88) / 8;
      const centralCap = 7.6 + Math.max(120, r - 188) * tanMaxCentralEl;
      return THREE.MathUtils.lerp(centralCap, 92, blend);
    }
    return 7.6 + Math.max(120, r - 188) * tanMaxCentralEl;
  }

  /* Tier 1: Inner Low-Rise Urban Fabric Streetwall (R = 344..386, -112°..+112°) */
  for (let i = 0, deg = -112; deg <= 112; deg += 4.6, i++) {
    const rad = THREE.MathUtils.degToRad(deg);
    const r = 344 + ((i * 19) % 42);
    const cap = maxSkySafeHeight(deg, r);
    const wingLift = Math.abs(deg) > 90 ? 1.55 : 1.0;
    const rawH = (15 + ((i * 17 + 7) % 14)) * wingLift;
    const h = Math.min(rawH, cap - 1.5);
    const w = 11 + ((i * 7) % 5);
    const d = 10 + ((i * 5) % 5);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addInstancedSkyscraper({
      x: wx,
      z: wz,
      w,
      d,
      h,
      type: skylineTypes[i % 4],
      crownHex: skylineCrownPalette[i % skylineCrownPalette.length],
      rotY: rad,
      spireCap: 0,
    });
  }

  /* Tier 2: Main Architectural Skyline Crest (R = 408..468, -114°..+114°) */
  for (let i = 0, deg = -114; deg <= 114; deg += 5.4, i++) {
    const rad = THREE.MathUtils.degToRad(deg);
    const r = 408 + ((i * 23) % 60);
    const cap = maxSkySafeHeight(deg, r);
    const wingLift = Math.abs(deg) > 90 ? 1.65 : 1.0;
    const rawH = (24 + ((i * 29 + 11) % 18)) * wingLift;
    const h = Math.min(rawH, cap - 5.5);
    const w = 13 + ((i * 3) % 5);
    const d = 12 + ((i * 5) % 5);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addInstancedSkyscraper({
      x: wx,
      z: wz,
      w,
      d,
      h,
      type: skylineTypes[(i * 2 + 1) % skylineTypes.length],
      crownHex: skylineCrownPalette[(i + 1) % skylineCrownPalette.length],
      rotY: rad,
      spireCap: h >= 28 ? cap : 0,
    });
  }

  /* Tier 3: Far Horizon Mega-Tower Ring (R = 488..568, -108°..+108°) */
  for (let i = 0, deg = -108; deg <= 108; deg += 7.6, i++) {
    const rad = THREE.MathUtils.degToRad(deg);
    const r = 488 + ((i * 31) % 80);
    const cap = maxSkySafeHeight(deg, r);
    const wingLift = Math.abs(deg) > 90 ? 1.6 : 1.0;
    const rawH = (34 + ((i * 37 + 13) % 24)) * wingLift;
    const h = Math.min(rawH, cap - 6.8);
    const w = 15 + ((i * 4) % 6);
    const d = 15 + ((i * 3) % 5);
    const type = i % 3 === 0 ? 'hero' : i % 3 === 1 ? 'tapered' : 'twins';
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addInstancedSkyscraper({
      x: wx,
      z: wz,
      w,
      d,
      h,
      type,
      crownHex: skylineCrownPalette[(i + 2) % skylineCrownPalette.length],
      rotY: rad,
      spireCap: cap,
    });
  }

  /* Sparse Low Back-Hemisphere Context Ring (keeps drag-orbit horizon grounded) */
  for (let i = 0, deg = 122; deg <= 238; deg += 12, i++) {
    const rad = THREE.MathUtils.degToRad(deg);
    const r = 440 + ((i * 27) % 90);
    const h = 16 + ((i * 13) % 16);
    const w = 13 + ((i * 5) % 6);
    const d = 12 + ((i * 3) % 5);
    const [wx, , wz] = wingToWorld(rad, 0, 0, -r);
    addInstancedSkyscraper({
      x: wx,
      z: wz,
      w,
      d,
      h,
      type: i % 2 === 0 ? 'setback' : 'octagonal',
      crownHex: skylineCrownPalette[i % skylineCrownPalette.length],
      rotY: rad,
      spireCap: 0,
    });
  }

  const unitOctGeo = new THREE.CylinderGeometry(0.44, 0.5, 1, 8);
  const unitChamferGeo = createChamferTowerGeo(0.14);
  const unitSpireGeo = new THREE.CylinderGeometry(0.18, 0.85, 1, 8);
  const unitBeaconGeo = new THREE.SphereGeometry(0.36, 8, 6);

  buildInstancedMesh(scene, unitBoxGeo, glassMat, buckets.boxGlass);
  buildInstancedMesh(scene, unitOctGeo, glassMat, buckets.octGlass);
  buildInstancedMesh(scene, unitChamferGeo, glassMat, buckets.chamferGlass);
  buildInstancedMesh(scene, unitBoxGeo, podiumMat, buckets.podium);
  buildInstancedMesh(scene, unitBoxGeo, trimMat, buckets.trim);
  buildInstancedMesh(scene, unitSpireGeo, trimMat, buckets.spire);

  /* Architectural satin-anodized crown accent bands (supports Wire mode color toggle) */
  const skylineCrownMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.44,
    metalness: 0.62,
    emissive: new THREE.Color(0x161c24),
    emissiveIntensity: 0.22,
  });
  const skylineCrownInst = new THREE.InstancedMesh(unitBoxGeo, skylineCrownMat, buckets.crown.length);
  const crownColors = new Array(buckets.crown.length);
  const _crownCol = new THREE.Color();
  for (let i = 0; i < buckets.crown.length; i++) {
    const item = buckets.crown[i];
    skylineCrownInst.setMatrixAt(i, item.m);
    crownColors[i] = item.colorHex;
    _crownCol.setHex(item.colorHex);
    skylineCrownInst.setColorAt(i, _crownCol);
  }
  skylineCrownInst.instanceMatrix.needsUpdate = true;
  if (skylineCrownInst.instanceColor) skylineCrownInst.instanceColor.needsUpdate = true;
  scene.add(skylineCrownInst);

  const skylineBeaconsInst = buildInstancedMesh(scene, unitBeaconGeo, beaconMat, buckets.beacon);

  /* ---------- Refined Sparse Architectural Dust / Atmosphere Motes ---------- */
  const moteCount = 110;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const deg = -72 + rand() * 144;
    const rad = THREE.MathUtils.degToRad(deg);
    const dist = 20 + rand() * 218;
    const lx = (rand() - 0.5) * 26;
    const [wx, , wz] = wingToWorld(rad, lx, 0, -dist);
    motePos[i * 3] = wx;
    motePos[i * 3 + 1] = 2.0 + rand() * 38.0;
    motePos[i * 3 + 2] = wz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xd9b878,
    size: 0.19,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  return {
    floorMat,
    skylineCrownMat,
    skylineCrownInst,
    skylineBeaconsInst,
    crownColors,
    motes,
    moteMat,
    boulevardCount: bollardPostMatrices.length,
    gridTex,
  };
}
