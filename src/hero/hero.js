/**
 * Le Fiestus 2026 — Three.js Hero Scene
 * Claymorphism 3D environment with boombox, microphone, flowers, and anti-gravity effects
 */
import * as THREE from 'three';

// ═══ Clay Material Factory ═══
function clay(color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: opts.roughness ?? 0.35,
    metalness: opts.metalness ?? 0.0,
    clearcoat: opts.clearcoat ?? 0.8,
    clearcoatRoughness: opts.clearcoatRoughness ?? 0.2,
    reflectivity: 0.5,
    envMapIntensity: 0.4,
    ...opts,
  });
}

// ═══ 3D BOOMBOX ═══
function createBoombox() {
  const g = new THREE.Group();

  // Main body — rounded box via scaled sphere
  const bodyGeo = new THREE.BoxGeometry(3.0, 1.5, 1.2);
  const body = new THREE.Mesh(bodyGeo, clay('#14b8a6', { clearcoat: 1.0, roughness: 0.25 }));
  g.add(body);

  // Left side panel (pink)
  const sideGeo = new THREE.BoxGeometry(0.2, 1.5, 1.2);
  const sideMat = clay('#ff3c83', { clearcoat: 0.9 });
  const sL = new THREE.Mesh(sideGeo, sideMat);
  sL.position.x = -1.6;
  g.add(sL);
  const sR = new THREE.Mesh(sideGeo, sideMat);
  sR.position.x = 1.6;
  g.add(sR);

  // Handle (yellow arch)
  const handlePts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = (t - 0.5) * 2.0;
    const y = 0.75 + Math.sin(t * Math.PI) * 0.55;
    handlePts.push(new THREE.Vector3(x, y, 0));
  }
  const handleCurve = new THREE.CatmullRomCurve3(handlePts);
  const handleGeo = new THREE.TubeGeometry(handleCurve, 24, 0.07, 8, false);
  g.add(new THREE.Mesh(handleGeo, clay('#fbbf24', { clearcoat: 1.0 })));

  // Speaker LEFT
  addSpeaker(g, -0.85, 0.0, 0.62);
  // Speaker RIGHT
  addSpeaker(g, 0.85, 0.0, 0.62);

  // Cassette window (white rectangle)
  const cassGeo = new THREE.BoxGeometry(0.7, 0.4, 0.1);
  const cass = new THREE.Mesh(cassGeo, clay('#ffffff', { roughness: 0.5 }));
  cass.position.set(0, -0.1, 0.62);
  g.add(cass);

  // Cassette tape (pink inner)
  const tapeGeo = new THREE.BoxGeometry(0.5, 0.22, 0.05);
  const tape = new THREE.Mesh(tapeGeo, clay('#ff3c83', { roughness: 0.4 }));
  tape.position.set(0, -0.12, 0.68);
  g.add(tape);

  // Tape reels (2 small circles in cassette)
  for (let i = -1; i <= 1; i += 2) {
    const reelGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.06, 12);
    const reel = new THREE.Mesh(reelGeo, clay('#1a1035'));
    reel.rotation.x = Math.PI / 2;
    reel.position.set(i * 0.12, -0.12, 0.72);
    g.add(reel);
  }

  // Top buttons (3 pink/yellow)
  for (let i = 0; i < 3; i++) {
    const btnGeo = new THREE.BoxGeometry(0.15, 0.08, 0.1);
    const btn = new THREE.Mesh(btnGeo, clay(i === 1 ? '#fbbf24' : '#ff3c83'));
    btn.position.set(-0.2 + i * 0.2, 0.6, 0.35);
    g.add(btn);
  }

  // Big yellow button
  const bigBtnGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16);
  const bigBtn = new THREE.Mesh(bigBtnGeo, clay('#fbbf24', { clearcoat: 1.0 }));
  bigBtn.rotation.x = Math.PI / 2;
  bigBtn.position.set(0.5, 0.55, 0.62);
  g.add(bigBtn);

  // Volume knobs row
  for (let i = 0; i < 3; i++) {
    const knobGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12);
    const knob = new THREE.Mesh(knobGeo, clay('#fbbf24'));
    knob.rotation.x = Math.PI / 2;
    knob.position.set(-0.15 + i * 0.15, 0.25, 0.62);
    g.add(knob);
  }

  // Orange accent stripe
  const stripeGeo = new THREE.BoxGeometry(0.7, 0.05, 0.03);
  const stripe = new THREE.Mesh(stripeGeo, clay('#f97316'));
  stripe.position.set(0.55, 0.28, 0.62);
  g.add(stripe);

  // Bottom color bars
  for (let i = 0; i < 5; i++) {
    const barGeo = new THREE.BoxGeometry(0.1, 0.08, 0.03);
    const bar = new THREE.Mesh(barGeo, clay('#ff3c83'));
    bar.position.set(0.3 + i * 0.14, -0.55, 0.62);
    g.add(bar);
  }

  // Small eye/indicator (top right)
  const eyeGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.04, 12);
  const eye = new THREE.Mesh(eyeGeo, clay('#1a1035'));
  eye.rotation.x = Math.PI / 2;
  eye.position.set(1.1, 0.5, 0.62);
  g.add(eye);

  g.userData = { type: 'boombox', interactive: true };
  return g;
}

function addSpeaker(parent, x, y, z) {
  // Outer ring (yellow)
  const outerGeo = new THREE.TorusGeometry(0.35, 0.07, 12, 28);
  const outer = new THREE.Mesh(outerGeo, clay('#fbbf24', { clearcoat: 1.0 }));
  outer.position.set(x, y, z);
  parent.add(outer);

  // Inner ring
  const innerGeo = new THREE.TorusGeometry(0.2, 0.04, 10, 24);
  const inner = new THREE.Mesh(innerGeo, clay('#fbbf24'));
  inner.position.set(x, y, z + 0.03);
  parent.add(inner);

  // Center dome (black)
  const domeGeo = new THREE.SphereGeometry(0.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, clay('#1a1035', { roughness: 0.6, clearcoat: 0.3 }));
  dome.position.set(x, y, z + 0.03);
  parent.add(dome);

  // Cone background
  const coneGeo = new THREE.CircleGeometry(0.28, 28);
  const cone = new THREE.Mesh(coneGeo, clay('#1a1035', { roughness: 0.7, clearcoat: 0.2 }));
  cone.position.set(x, y, z - 0.01);
  parent.add(cone);
}

// ═══ 3D MICROPHONE ═══
function createMicrophone() {
  const g = new THREE.Group();

  // Mic head (silver/chrome mesh ball)
  const headGeo = new THREE.SphereGeometry(0.4, 24, 24);
  const head = new THREE.Mesh(headGeo, clay('#d4d4d8', {
    roughness: 0.15, metalness: 0.4, clearcoat: 1.0, clearcoatRoughness: 0.05,
  }));
  head.position.y = 1.3;
  g.add(head);

  // Wireframe mesh overlay on head
  const wireGeo = new THREE.SphereGeometry(0.42, 14, 10);
  const wire = new THREE.Mesh(wireGeo, new THREE.MeshBasicMaterial({
    color: 0x999999, wireframe: true, transparent: true, opacity: 0.25,
  }));
  wire.position.y = 1.3;
  g.add(wire);

  // Gold accent ring
  const ringGeo = new THREE.TorusGeometry(0.26, 0.04, 8, 24);
  const ring = new THREE.Mesh(ringGeo, clay('#fbbf24', { clearcoat: 1.0, metalness: 0.2 }));
  ring.position.y = 0.92;
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  // Body (pink cylinder)
  const bodyGeo = new THREE.CylinderGeometry(0.14, 0.16, 1.2, 16);
  const bodyMesh = new THREE.Mesh(bodyGeo, clay('#ff3c83', { clearcoat: 0.9 }));
  bodyMesh.position.y = 0.3;
  g.add(bodyMesh);

  // Grip ridges (magenta rings)
  for (let i = 0; i < 7; i++) {
    const ridgeGeo = new THREE.TorusGeometry(0.16, 0.018, 6, 16);
    const ridge = new THREE.Mesh(ridgeGeo, clay('#e040a0'));
    ridge.position.y = -0.05 + i * 0.1;
    ridge.rotation.x = Math.PI / 2;
    g.add(ridge);
  }

  // Bottom cap (gold)
  const capGeo = new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const cap = new THREE.Mesh(capGeo, clay('#fbbf24'));
  cap.position.y = -0.3;
  cap.rotation.x = Math.PI;
  g.add(cap);

  // ON indicator light
  const litGeo = new THREE.SphereGeometry(0.035, 8, 8);
  const lit = new THREE.Mesh(litGeo, new THREE.MeshBasicMaterial({ color: 0x00ff88 }));
  lit.position.set(0.17, 0.6, 0);
  g.add(lit);
  g.userData = { type: 'microphone', interactive: true, indicator: lit };

  return g;
}

// ═══ Flower generators ═══
function createStarburstFlower(r, petals, color) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 0.3, 16, 16), clay(color === '#f97316' ? '#ff6b6b' : '#fbbf24')));
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.08, r * 0.6, 4, 8), clay(color));
    p.position.set(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, 0);
    p.rotation.z = a - Math.PI / 2;
    g.add(p);
  }
  return g;
}

function createRoundFlower(r, color, cc) {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.45, 12, 12), clay(color));
    p.position.set(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35, 0);
    p.scale.z = 0.5;
    g.add(p);
  }
  const c = new THREE.Mesh(new THREE.SphereGeometry(r * 0.25, 12, 12), clay(cc || '#fbbf24'));
  c.position.z = r * 0.1;
  g.add(c);
  return g;
}

function createLeaf(h, color) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 12), clay(color));
  m.scale.set(0.3, h, 0.15);
  g.add(m);
  return g;
}

function createBlob(s, color) {
  const geo = new THREE.IcosahedronGeometry(s, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = 1 + 0.15 * Math.sin(x * 3) * Math.cos(y * 3) * Math.sin(z * 3);
    pos.setXYZ(i, x * n, y * n, z * n);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, clay(color, { clearcoat: 1.0 }));
}

// ═══ Stars ═══
function createStars(scene) {
  const stars = [];
  for (let i = 0; i < 25; i++) {
    const sz = 0.08 + Math.random() * 0.12;
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 + Math.random() * 0.5 });
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(sz * 3, sz), mat));
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(sz, sz * 3), mat));
    g.position.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, -2 - Math.random() * 3);
    g.userData = { baseY: g.position.y, speed: 0.3 + Math.random() * 0.7, phase: Math.random() * Math.PI * 2, rotSpd: 0.5 + Math.random() };
    scene.add(g);
    stars.push(g);
  }
  return stars;
}

// ═══ Sound wave rings for boombox interaction ═══
function makeSoundWaves(scene) {
  const waves = [];
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.RingGeometry(0.5 + i * 0.6, 0.56 + i * 0.6, 32);
    const mat = new THREE.MeshBasicMaterial({ color: 0xff3c83, transparent: true, opacity: 0, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(geo, mat);
    ring.visible = false;
    scene.add(ring);
    waves.push({ mesh: ring, delay: i * 0.15 });
  }
  return waves;
}

// ═══ MAIN INIT ═══
export function initHero() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  // Lighting
  scene.add(new THREE.AmbientLight(0xffeeff, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(5, 8, 10);
  scene.add(sun);

  const pinkLt = new THREE.PointLight(0xff6b9d, 0.6, 25);
  pinkLt.position.set(-3, 2, 5);
  scene.add(pinkLt);

  const blueLt = new THREE.PointLight(0x3b82f6, 0.5, 25);
  blueLt.position.set(3, -2, 5);
  scene.add(blueLt);

  const topLt = new THREE.PointLight(0x00d4ff, 0.3, 25);
  topLt.position.set(0, 6, 3);
  scene.add(topLt);

  // Environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envS = new THREE.Scene();
  envS.background = new THREE.Color(0x88ccff);
  scene.environment = pmrem.fromScene(envS).texture;

  // ─── Central blob ───
  const blob = createBlob(1.4, '#ff6b9d');
  blob.position.set(0, 0.3, -1.5);
  scene.add(blob);

  // ═════ BOOMBOX — positioned prominently right side ═════
  const boombox = createBoombox();
  boombox.position.set(3.2, -1.2, 2.5);
  boombox.rotation.set(0.1, -0.35, 0.06);
  boombox.scale.setScalar(0.65);
  scene.add(boombox);

  // Sound waves
  const soundWaves = makeSoundWaves(scene);

  // ═════ MICROPHONE — positioned prominently left side ═════
  const mic = createMicrophone();
  mic.position.set(-3.2, -0.5, 2.5);
  mic.rotation.set(0, 0.3, 0.1);
  mic.scale.setScalar(0.65);
  scene.add(mic);

  // ─── Flowers ───
  const floats = [];

  const addFloat = (mesh, baseY, amp, speed, phase) => {
    floats.push({ mesh, baseY, amp, speed, phase });
  };

  // Left flowers
  const fl1 = createStarburstFlower(0.7, 8, '#f97316');
  fl1.position.set(-5.0, -2.5, 0.5);
  fl1.rotation.z = 0.2;
  scene.add(fl1);
  addFloat(fl1, -2.5, 0.15, 0.8, 0);

  const fl2 = createRoundFlower(0.45, '#3b82f6', '#fbbf24');
  fl2.position.set(-3.8, -1.5, 1.0);
  scene.add(fl2);
  addFloat(fl2, -1.5, 0.2, 0.6, 1.2);

  // Right flowers
  const fl3 = createStarburstFlower(0.6, 6, '#f97316');
  fl3.position.set(5.0, -2.5, 0.5);
  fl3.rotation.z = -0.3;
  scene.add(fl3);
  addFloat(fl3, -2.5, 0.18, 0.7, 0.8);

  const fl4 = createRoundFlower(0.35, '#8b5cf6', '#ff6b9d');
  fl4.position.set(3.5, -3.0, 1.0);
  scene.add(fl4);
  addFloat(fl4, -3.0, 0.15, 0.5, 1.5);

  // Leaves
  const lf = (h, c, x, y, z, rz) => {
    const l = createLeaf(h, c);
    l.position.set(x, y, z);
    l.rotation.z = rz;
    scene.add(l);
    addFloat(l, y, 0.1, 0.45, Math.random() * 3);
  };
  lf(1.2, '#0d9488', -5.5, -3.3, 0.8, 0.3);
  lf(1.4, '#1e40af', 5.5, -3.0, 0.5, -0.4);
  lf(1.0, '#14b8a6', -4.8, -3.6, 1.0, 0.5);
  lf(1.2, '#0d9488', 6.0, -3.4, 0.8, -0.2);

  // Blobs
  const pb = createBlob(0.5, '#ffb3d1');
  pb.position.set(5.0, 1.5, -0.5);
  scene.add(pb);
  addFloat(pb, 1.5, 0.1, 0.3, 0.7);

  const tb = createBlob(0.35, '#14b8a6');
  tb.position.set(-4.5, 2.0, -1);
  scene.add(tb);
  addFloat(tb, 2, 0.08, 0.4, 2.2);

  // Float boombox + mic
  addFloat(boombox, -1.2, 0.1, 0.3, 0.5);
  addFloat(mic, -0.5, 0.12, 0.35, 1.0);

  const stars = createStars(scene);

  // ═══ INTERACTIVITY ═══
  const raycaster = new THREE.Raycaster();
  const mouseNDC = new THREE.Vector2(-9, -9);
  let mx = 0, my = 0, tmx = 0, tmy = 0;

  let soundWaveActive = false, soundWaveT = 0;
  let micGlowing = false, micGlowT = 0;

  const origBoomScale = boombox.scale.clone();
  const origMicScale = mic.scale.clone();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    tmx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    tmy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  });

  canvas.addEventListener('click', () => {
    raycaster.setFromCamera(mouseNDC, camera);
    const targets = [];
    boombox.traverse(c => { if (c.isMesh) targets.push(c); });
    mic.traverse(c => { if (c.isMesh) targets.push(c); });

    const hits = raycaster.intersectObjects(targets, false);
    if (hits.length > 0) {
      let p = hits[0].object;
      while (p.parent && !p.userData.interactive) p = p.parent;

      if (p.userData.type === 'boombox') {
        soundWaveActive = true;
        soundWaveT = 0;
        bounce(boombox, origBoomScale);
      } else if (p.userData.type === 'microphone') {
        micGlowing = true;
        micGlowT = 0;
        spin(mic);
      }
    }
  });

  function bounce(obj, orig) {
    const t0 = performance.now();
    (function tick() {
      const p = Math.min((performance.now() - t0) / 600, 1);
      const s = 1 + 0.25 * Math.sin(p * Math.PI * 3) * (1 - p);
      obj.scale.set(orig.x * s, orig.y * s, orig.z * s);
      if (p < 1) requestAnimationFrame(tick);
    })();
  }

  function spin(obj) {
    const t0 = performance.now();
    const ry0 = obj.rotation.y;
    (function tick() {
      const p = Math.min((performance.now() - t0) / 800, 1);
      obj.rotation.y = ry0 + (1 - Math.pow(1 - p, 3)) * Math.PI * 2;
      if (p < 1) requestAnimationFrame(tick);
      else obj.rotation.y = ry0;
    })();
  }

  // ═══ Animation Loop ═══
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;

    camera.position.x = mx * 0.4;
    camera.position.y = my * 0.2;
    camera.lookAt(0, 0, 0);

    // Central blob
    blob.rotation.y = t * 0.15;
    blob.rotation.x = Math.sin(t * 0.3) * 0.1;
    blob.position.y = 0.3 + Math.sin(t * 0.5) * 0.15;

    // Float elements
    for (const el of floats) {
      el.mesh.position.y = el.baseY + Math.sin(t * el.speed + el.phase) * el.amp;
      el.mesh.rotation.y += Math.sin(t * el.speed * 0.5 + el.phase) * 0.0015;
    }

    // Boombox subtle rotation
    boombox.rotation.z = 0.06 + Math.sin(t * 0.5) * 0.03;

    // Mic indicator blink
    if (mic.userData.indicator) {
      mic.userData.indicator.material.color.setHSL(0.36, 1, 0.5 + Math.sin(t * 3) * 0.3);
    }

    // Sound waves
    if (soundWaveActive) {
      soundWaveT += 0.018;
      let done = true;
      for (const w of soundWaves) {
        const lt = soundWaveT - w.delay;
        if (lt > 0 && lt < 1) {
          done = false;
          w.mesh.visible = true;
          w.mesh.scale.setScalar(1 + lt * 2.5);
          w.mesh.material.opacity = 0.5 * (1 - lt);
          w.mesh.position.set(boombox.position.x, boombox.position.y, boombox.position.z + 1);
        } else if (lt >= 1) {
          w.mesh.visible = false;
        }
      }
      if (done && soundWaveT > 1) soundWaveActive = false;
    }

    // Mic glow
    if (micGlowing) {
      micGlowT += 0.018;
      pinkLt.intensity = 0.6 + Math.sin(micGlowT * Math.PI * 4) * 1.0;
      if (micGlowT >= 1) { pinkLt.intensity = 0.6; micGlowing = false; }
    }

    // Hover cursor
    raycaster.setFromCamera(mouseNDC, camera);
    const checkMeshes = [];
    boombox.traverse(c => { if (c.isMesh) checkMeshes.push(c); });
    mic.traverse(c => { if (c.isMesh) checkMeshes.push(c); });
    canvas.style.cursor = raycaster.intersectObjects(checkMeshes, false).length > 0 ? 'pointer' : 'default';

    // Stars
    for (const s of stars) {
      const d = s.userData;
      s.position.y = d.baseY + Math.sin(t * d.speed + d.phase) * 0.1;
      s.rotation.z = t * d.rotSpd;
      s.scale.setScalar(0.8 + Math.sin(t * d.speed * 2 + d.phase) * 0.3);
    }

    // Slow zoom
    if (camera.position.z > 8.5) camera.position.z -= 0.0005;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  generateCSSStars();
}

function generateCSSStars() {
  const c = document.getElementById('hero-stars');
  if (!c) return;
  const shapes = ['✦', '✧', '✶', '⊹', '✴'];
  for (let i = 0; i < 20; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 80}%`;
    s.style.fontSize = `${10 + Math.random() * 18}px`;
    s.style.setProperty('--star-duration', `${2 + Math.random() * 4}s`);
    s.style.setProperty('--star-delay', `${Math.random() * 3}s`);
    c.appendChild(s);
  }
}
