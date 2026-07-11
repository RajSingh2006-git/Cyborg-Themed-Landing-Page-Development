/* ══════════════════════════════════════════════════════════
   NEXUS-7 3D EDITION — Three.js Scene Engine
   ══════════════════════════════════════════════════════════ */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass }     from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass }     from 'three/addons/postprocessing/OutputPass.js';

/* ════════════════════════════════════════════
   SCENE 1: HERO — Full 3D Cyborg Core
   ════════════════════════════════════════════ */
function initHeroScene() {
  const canvas = document.getElementById('hero-3d-canvas');
  if (!canvas) return;

  /* ── Renderer ── */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  /* ── Scene & Camera ── */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050709);
  scene.fog = new THREE.FogExp2(0x050709, 0.028);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 0, 9);

  /* ── Post-Processing: Bloom ── */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.6, 0.5, 0.08
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ── Lights ── */
  scene.add(new THREE.AmbientLight(0x050a14, 3));

  const cyanLight = new THREE.PointLight(0x00e5ff, 12, 20);
  scene.add(cyanLight);

  const redLight = new THREE.PointLight(0xff2d55, 8, 20);
  scene.add(redLight);

  const purpleLight = new THREE.PointLight(0xa855f7, 5, 15);
  purpleLight.position.set(0, 8, -6);
  scene.add(purpleLight);

  /* ── CENTRAL CYBORG ORB ── */
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Outer wireframe icosahedron — large, transparent, cyan
  const outerGeo = new THREE.IcosahedronGeometry(3.0, 5);
  const outerMat = new THREE.MeshPhongMaterial({
    color: 0x00e5ff, emissive: 0x003344,
    wireframe: true, transparent: true, opacity: 0.28
  });
  const outerOrb = new THREE.Mesh(outerGeo, outerMat);
  coreGroup.add(outerOrb);

  // Mid wireframe icosahedron — red, counter-rotating
  const midGeo = new THREE.IcosahedronGeometry(2.1, 2);
  const midMat = new THREE.MeshPhongMaterial({
    color: 0xff2d55, emissive: 0x220011,
    wireframe: true, transparent: true, opacity: 0.22
  });
  const midOrb = new THREE.Mesh(midGeo, midMat);
  coreGroup.add(midOrb);

  // Inner solid glow sphere
  const innerGeo = new THREE.SphereGeometry(1.1, 64, 64);
  const innerMat = new THREE.MeshPhongMaterial({
    color: 0x001833, emissive: 0x0099bb, emissiveIntensity: 1.8,
    transparent: true, opacity: 0.85
  });
  const innerSphere = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerSphere);

  // Bright central core — acts as a point light source visually
  const coreGeo = new THREE.SphereGeometry(0.28, 16, 16);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const corePoint = new THREE.Mesh(coreGeo, coreMat);
  coreGroup.add(corePoint);

  /* ── ORBITAL RINGS ── */
  function makeRing(r, tube, color, rx, ry, rz, markerColor, markerCount) {
    const geo  = new THREE.TorusGeometry(r, tube, 8, 160);
    const mat  = new THREE.MeshBasicMaterial({ color });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(rx, ry, rz);
    scene.add(mesh);

    // Marker nodes on ring
    for (let i = 0; i < markerCount; i++) {
      const a  = (i / markerCount) * Math.PI * 2;
      const mg = new THREE.SphereGeometry(0.07, 8, 8);
      const mm = new THREE.MeshBasicMaterial({ color: markerColor });
      const m  = new THREE.Mesh(mg, mm);
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      mesh.add(m);
    }
    return mesh;
  }

  const ring1 = makeRing(4.5, 0.045, 0x00e5ff, 0.3,  0.1, 0,    0x00e5ff, 14);
  const ring2 = makeRing(4.0, 0.040, 0xff2d55, 1.1,  0.4, 0.2,  0xff2d55, 10);
  const ring3 = makeRing(5.2, 0.030, 0xa855f7, 0.7,  1.0, 0.4,  0xa855f7, 8);
  const ring4 = makeRing(3.4, 0.025, 0x00e5ff, -0.4, 0.7, 1.2,  0x00e5ff, 6);

  /* ── FLOATING DEBRIS ── */
  const debris = [];
  const debrisColors  = [0x00e5ff, 0xff2d55, 0xa855f7, 0xffffff, 0x00ffaa];
  const debrisGeoFn   = [
    () => new THREE.BoxGeometry(1,1,1),
    () => new THREE.TetrahedronGeometry(1),
    () => new THREE.OctahedronGeometry(1),
    () => new THREE.IcosahedronGeometry(1, 0),
  ];

  for (let i = 0; i < 45; i++) {
    const s   = Math.random() * 0.14 + 0.04;
    const geo = debrisGeoFn[Math.floor(Math.random() * debrisGeoFn.length)]();
    geo.scale(s, s, s);
    const color = debrisColors[Math.floor(Math.random() * debrisColors.length)];
    const mat = new THREE.MeshBasicMaterial({ color, wireframe: Math.random() > 0.45 });
    const mesh = new THREE.Mesh(geo, mat);

    const phi   = Math.random() * Math.PI * 2;
    const theta = Math.acos(2 * Math.random() - 1);
    const r     = 5 + Math.random() * 5;
    mesh.position.set(
      r * Math.sin(theta) * Math.cos(phi),
      r * Math.sin(theta) * Math.sin(phi) * 0.7,
      r * Math.cos(theta) - 1
    );

    mesh.userData = {
      orbitAngle:  Math.random() * Math.PI * 2,
      orbitSpeed:  (Math.random() - 0.5) * 0.009,
      orbitRadius: 5 + Math.random() * 4,
      orbitTilt:   Math.random() * 0.5,
      rotVel: new THREE.Vector3(
        (Math.random() - .5) * 0.025,
        (Math.random() - .5) * 0.025,
        (Math.random() - .5) * 0.025
      )
    };
    scene.add(mesh);
    debris.push(mesh);
  }

  /* ── PARTICLE FIELD (8 000 pts) ── */
  const PART = 8000;
  const pPos = new Float32Array(PART * 3);
  const pCol = new Float32Array(PART * 3);
  const palette = [
    new THREE.Color(0x00e5ff),
    new THREE.Color(0x00e5ff),
    new THREE.Color(0xff2d55),
    new THREE.Color(0xa855f7),
    new THREE.Color(0xffffff),
  ];

  for (let i = 0; i < PART; i++) {
    const phi   = Math.random() * Math.PI * 2;
    const theta = Math.acos(2 * Math.random() - 1);
    const r     = 10 + Math.random() * 25;
    pPos[i*3]   = r * Math.sin(theta) * Math.cos(phi);
    pPos[i*3+1] = r * Math.sin(theta) * Math.sin(phi);
    pPos[i*3+2] = r * Math.cos(theta);
    const c = palette[Math.floor(Math.random() * palette.length)];
    pCol[i*3]   = c.r; pCol[i*3+1] = c.g; pCol[i*3+2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(pCol, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true });
  const particleSys = new THREE.Points(pGeo, pMat);
  scene.add(particleSys);

  /* ── GRID FLOOR ── */
  const grid = new THREE.GridHelper(40, 40, 0x00e5ff, 0x0d1520);
  grid.position.y = -7;
  grid.material.transparent = true;
  grid.material.opacity = 0.25;
  scene.add(grid);

  /* ── ENERGY LINES from center ── */
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.1 });
  for (let i = 0; i < 10; i++) {
    const a  = (i / 10) * Math.PI * 2;
    const el = Math.random() - 0.5;
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(Math.cos(a) * 7, el * 5, Math.sin(a) * 7)
    ];
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }

  /* ── MOUSE PARALLAX ── */
  let mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ── RESIZE ── */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  });

  /* ── ANIMATION LOOP ── */
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.005;

    // Core orb
    coreGroup.rotation.y += 0.004;
    coreGroup.rotation.x += 0.001;
    outerOrb.rotation.z  += 0.003;
    midOrb.rotation.y    -= 0.006;

    // Pulsing inner sphere & core
    const pulse = Math.sin(t * 2.5) * 0.1 + 1;
    innerSphere.scale.setScalar(pulse);
    corePoint.scale.setScalar(pulse * 2);

    // Rings
    ring1.rotation.z += 0.007;  ring1.rotation.x += 0.002;
    ring2.rotation.z -= 0.005;  ring2.rotation.y += 0.004;
    ring3.rotation.x += 0.006;  ring3.rotation.z += 0.002;
    ring4.rotation.y += 0.009;  ring4.rotation.x -= 0.003;

    // Debris orbit
    debris.forEach(d => {
      const ud = d.userData;
      ud.orbitAngle += ud.orbitSpeed;
      const a = ud.orbitAngle, r = ud.orbitRadius;
      d.position.set(
        Math.cos(a) * r,
        Math.sin(a) * r * 0.55 + Math.sin(t * 0.7 + a) * 0.5,
        Math.sin(a * 0.7) * r * 0.4 - 1.5
      );
      d.rotation.x += ud.rotVel.x;
      d.rotation.y += ud.rotVel.y;
      d.rotation.z += ud.rotVel.z;
    });

    // Particle drift
    particleSys.rotation.y += 0.0004;
    particleSys.rotation.x += 0.0001;

    // Orbiting lights
    const lt = t * 0.7;
    cyanLight.position.set(Math.cos(lt) * 7, Math.sin(lt * .6) * 4, Math.sin(lt) * 7);
    redLight.position.set(Math.cos(lt + Math.PI) * 7, Math.sin(lt * .6 + Math.PI) * 4, Math.sin(lt + Math.PI) * 7);

    // Mouse parallax — smooth lerp
    tx += (mx - tx) * 0.04;
    ty += (my - ty) * 0.04;
    camera.position.x = tx * 1.8;
    camera.position.y = -ty * 1.2;
    camera.lookAt(0, 0, 0);

    // Bloom pulse
    bloom.strength = 1.6 + Math.sin(t) * 0.25;

    composer.render();
  }
  animate();
}

/* ════════════════════════════════════════════
   SCENE 2: TECH — DNA Double Helix
   ════════════════════════════════════════════ */
function initTechScene() {
  const canvas = document.getElementById('tech-3d-canvas');
  if (!canvas) return;

  const W = canvas.parentElement.clientWidth;
  const H = canvas.parentElement.clientHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
  camera.position.set(0, 0, 12);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 2.2, 0.5, 0.08));
  composer.addPass(new OutputPass());

  scene.add(new THREE.AmbientLight(0x0a0a1a, 2));
  const l1 = new THREE.PointLight(0x00e5ff, 6, 20); scene.add(l1);
  const l2 = new THREE.PointLight(0xff2d55, 4, 20); scene.add(l2);

  const helixGroup = new THREE.Group();
  scene.add(helixGroup);

  const NODES = 90;
  const RADIUS = 2.0;
  const HEIGHT = 11;
  const cyanMat   = new THREE.MeshPhongMaterial({ color: 0x00e5ff, emissive: 0x004466 });
  const redMat    = new THREE.MeshPhongMaterial({ color: 0xff2d55, emissive: 0x330011 });
  const rungMat   = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 });
  const connMat1  = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.4 });
  const connMat2  = new THREE.LineBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.4 });

  const s1Positions = [];
  const s2Positions = [];

  for (let i = 0; i < NODES; i++) {
    const u     = i / (NODES - 1);
    const angle = u * Math.PI * 8; // 4 full turns
    const y     = (u - 0.5) * HEIGHT;

    // Strand 1 (cyan)
    const p1 = new THREE.Vector3(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS);
    const g1 = new THREE.SphereGeometry(0.09, 10, 10);
    const m1 = new THREE.Mesh(g1, cyanMat);
    m1.position.copy(p1);
    helixGroup.add(m1);
    s1Positions.push(p1);

    // Strand 2 (red)
    const p2 = new THREE.Vector3(Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS);
    const g2 = new THREE.SphereGeometry(0.09, 10, 10);
    const m2 = new THREE.Mesh(g2, redMat);
    m2.position.copy(p2);
    helixGroup.add(m2);
    s2Positions.push(p2);

    // Cross rungs every 5
    if (i % 5 === 0) {
      const rGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      helixGroup.add(new THREE.Line(rGeo, rungMat));
    }

    // Backbone connections
    if (i > 0) {
      const c1Geo = new THREE.BufferGeometry().setFromPoints([s1Positions[i-1], p1]);
      helixGroup.add(new THREE.Line(c1Geo, connMat1));
      const c2Geo = new THREE.BufferGeometry().setFromPoints([s2Positions[i-1], p2]);
      helixGroup.add(new THREE.Line(c2Geo, connMat2));
    }
  }

  // Floating data labels along the helix (small cubes)
  for (let i = 0; i < 8; i++) {
    const u     = i / 8;
    const angle = u * Math.PI * 8;
    const y     = (u - 0.5) * HEIGHT;
    const s     = 0.12 + Math.random() * 0.1;
    const cubeG = new THREE.BoxGeometry(s, s, s);
    const cubeM = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
    const cube  = new THREE.Mesh(cubeG, cubeM);
    cube.position.set(Math.cos(angle) * (RADIUS + 0.8), y, Math.sin(angle) * (RADIUS + 0.8));
    cube.userData.rotSpeed = Math.random() * 0.04;
    helixGroup.add(cube);
  }

  function animate() {
    requestAnimationFrame(animate);
    helixGroup.rotation.y += 0.007;

    // Animate data cubes
    helixGroup.children.forEach(c => {
      if (c.userData.rotSpeed) {
        c.rotation.x += c.userData.rotSpeed;
        c.rotation.z += c.userData.rotSpeed * 0.7;
      }
    });

    const t = Date.now() * 0.001;
    l1.position.set(Math.cos(t) * 8, Math.sin(t * .6) * 4, Math.sin(t) * 8);
    l2.position.set(Math.cos(t + Math.PI) * 8, Math.sin(t * .6 + Math.PI) * 4, Math.sin(t + Math.PI) * 8);
    composer.render();
  }
  animate();

  // Responsive
  const ro = new ResizeObserver(() => {
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    renderer.setSize(w, h);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(canvas.parentElement);
}

/* ════════════════════════════════════════════
   SCENE 3: SPECS — 3D Cyborg Orb
   ════════════════════════════════════════════ */
function initSpecsScene() {
  const canvas = document.getElementById('specs-3d-canvas');
  if (!canvas) return;

  const W = canvas.clientWidth  || 440;
  const H = canvas.clientHeight || 440;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
  camera.position.set(0, 0, 8);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 2.8, 0.5, 0.05));
  composer.addPass(new OutputPass());

  scene.add(new THREE.AmbientLight(0x050a14, 2));
  const cL = new THREE.PointLight(0x00e5ff, 8, 20); scene.add(cL);
  const rL = new THREE.PointLight(0xff2d55, 5, 20); scene.add(rL);
  const pL = new THREE.PointLight(0xa855f7, 3, 15); scene.add(pL);

  const group = new THREE.Group();
  scene.add(group);

  // Outer wireframe
  const og = new THREE.IcosahedronGeometry(2.5, 3);
  const om = new THREE.MeshPhongMaterial({ color: 0x00e5ff, emissive: 0x002233, wireframe: true, transparent: true, opacity: 0.4 });
  group.add(new THREE.Mesh(og, om));

  // Mid wireframe (red)
  const mg  = new THREE.OctahedronGeometry(1.8, 2);
  const mm  = new THREE.MeshPhongMaterial({ color: 0xff2d55, emissive: 0x110008, wireframe: true, transparent: true, opacity: 0.3 });
  group.add(new THREE.Mesh(mg, mm));

  // Inner glow sphere
  const ig  = new THREE.SphereGeometry(1.0, 32, 32);
  const im  = new THREE.MeshPhongMaterial({ color: 0x001122, emissive: 0x0099bb, emissiveIntensity: 2.0, transparent: true, opacity: 0.9 });
  group.add(new THREE.Mesh(ig, im));

  // Bright center
  const cg  = new THREE.SphereGeometry(0.22, 16, 16);
  const cm  = new THREE.MeshBasicMaterial({ color: 0xffffff });
  group.add(new THREE.Mesh(cg, cm));

  // 4 orbital rings
  const ringDefs = [
    { r: 3.4, tube: 0.04, color: 0x00e5ff, rx: 0.3,  ry: 0,    rz: 0    },
    { r: 3.0, tube: 0.035,color: 0xff2d55, rx: 1.1,  ry: 0.5,  rz: 0.2  },
    { r: 4.0, tube: 0.03, color: 0xa855f7, rx: 0.7,  ry: 1.0,  rz: 0.3  },
    { r: 2.6, tube: 0.025,color: 0x00e5ff, rx: -0.4, ry: 0.7,  rz: 1.2  },
  ];

  const rings = ringDefs.map(def => {
    const geo  = new THREE.TorusGeometry(def.r, def.tube, 8, 128);
    const mat  = new THREE.MeshBasicMaterial({ color: def.color });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(def.rx, def.ry, def.rz);
    scene.add(mesh);
    return mesh;
  });

  // Orbiting data cubes
  const cubeColors = [0x00e5ff, 0xff2d55, 0xa855f7];
  const cubes = [];
  for (let i = 0; i < 14; i++) {
    const s   = 0.07 + Math.random() * 0.1;
    const geo = Math.random() > 0.5 ? new THREE.BoxGeometry(s, s, s) : new THREE.OctahedronGeometry(s);
    const mat = new THREE.MeshBasicMaterial({ color: cubeColors[i % 3], wireframe: true });
    const m   = new THREE.Mesh(geo, mat);
    m.userData = {
      a: Math.random() * Math.PI * 2,
      speed: (Math.random() - .5) * .02,
      r: 3.2 + Math.random() * 1.5,
      tilt: Math.random() * .5,
    };
    scene.add(m);
    cubes.push(m);
  }

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.006;

    group.rotation.y += 0.008;
    group.rotation.x += 0.003;

    // Inner sphere pulse
    const p = Math.sin(t * 3) * 0.08 + 1;
    group.children[2].scale.setScalar(p);
    group.children[3].scale.setScalar(p * 1.8);

    // Ring rotations
    rings[0].rotation.z += 0.008; rings[0].rotation.x += 0.003;
    rings[1].rotation.z -= 0.006; rings[1].rotation.y += 0.005;
    rings[2].rotation.x += 0.007; rings[2].rotation.z += 0.003;
    rings[3].rotation.y += 0.01;  rings[3].rotation.x -= 0.004;

    // Cube orbits
    cubes.forEach(c => {
      c.userData.a += c.userData.speed;
      const a = c.userData.a, r = c.userData.r;
      c.position.set(Math.cos(a) * r, Math.sin(a + t * .3) * r * .55, Math.sin(a * .8) * r * .45);
      c.rotation.x += .01; c.rotation.y += .015;
    });

    // Orbiting lights
    cL.position.set(Math.cos(t * .8) * 6, Math.sin(t * .5) * 3, Math.sin(t * .8) * 6);
    rL.position.set(Math.cos(t * .8 + Math.PI) * 6, Math.sin(t * .5 + Math.PI) * 3, Math.sin(t * .8 + Math.PI) * 6);
    pL.position.set(0, Math.sin(t) * 4, Math.cos(t) * 4);

    composer.render();
  }
  animate();

  const ro = new ResizeObserver(() => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight || W;
    renderer.setSize(w, h);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(canvas);
}

/* ════════════════════════════════════════════
   BOOT ALL SCENES
   ════════════════════════════════════════════ */
initHeroScene();
initTechScene();
initSpecsScene();
