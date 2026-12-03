import * as THREE from 'three';
import { ZONES, BIBO_SKINS, GLITCH_TIPS } from './data.js';

// Helper: Buat tekstur papan sirkuit (PCB) untuk lantai pulau
function createCircuitFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Latar biru-toska futuristik yang cerah & ramah mata
  const grad = ctx.createRadialGradient(512, 512, 60, 512, 512, 512);
  grad.addColorStop(0, '#164e63');
  grad.addColorStop(0.55, '#0f2f4a');
  grad.addColorStop(1, '#0b1e36');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Grid halus
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 2;
  const step = 64;
  for (let i = 0; i <= 1024; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Jalur sirkuit bercahaya dari tengah ke tiap zona
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 6;
  const paths = [
    [[512, 512], [350, 350], [220, 270]],
    [[512, 512], [674, 350], [804, 270]],
    [[512, 512], [350, 674], [220, 754]],
    [[512, 512], [674, 674], [804, 754]],
    [[512, 512], [512, 130]]
  ];
  paths.forEach(pts => {
    ctx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    // Solder nodes
    pts.forEach(([x, y]) => {
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Ornamen jejak PCB dekoratif
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.28)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 42; i++) {
    const x = (i * 97) % 900 + 60;
    const y = (i * 173) % 900 + 60;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 40, y);
    ctx.lineTo(x + 60, y + 20);
    ctx.stroke();
    ctx.fillStyle = 'rgba(52, 211, 153, 0.5)';
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lingkaran plaza pusat
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(512, 512, 110, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 512, 135, 0, Math.PI * 2);
  ctx.setLineDash([16, 12]);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper: Buat tekstur sprite teks/label mengambang 3D
function createLabelSprite(title, subtitle, accentColor = '#38bdf8', completed = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 160);
  // Pill background
  ctx.fillStyle = 'rgba(10, 22, 44, 0.86)';
  ctx.strokeStyle = completed ? '#34d399' : accentColor;
  ctx.lineWidth = 6;
  roundRect(ctx, 14, 16, 484, 128, 28);
  ctx.fill();
  ctx.stroke();

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 70);

  // Subtitle / status
  ctx.fillStyle = completed ? '#6ee7b7' : '#bae6fd';
  ctx.font = 'bold 22px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(completed ? '✅ MISI SELESAI — KLIK UNTUK ULANG/MATERI' : subtitle, 256, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(7.4, 2.3, 1);
  return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Helper: Sprite simbol informatika melayang (0, 1, </>, HTTPS, dll)
function createFloatingCodeSprite(text, color = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.font = 'bold 46px "Consolas", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.fillText(text, 80, 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.72, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.1, 1.25, 1);
  return sprite;
}

export class CyberWorld3D {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1b33);
    this.scene.fog = new THREE.FogExp2(0x0d213f, 0.0115);

    this.camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      260
    );

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    container.appendChild(this.renderer.domElement);

    this.clock = new THREE.Clock();
    this.elapsed = 0;

    // Status input & kontrol
    this.keys = {};
    this.virtualMove = { x: 0, z: 0 };
    this.controlsPaused = false;
    this.cameraYaw = 0;
    this.cameraPitch = 0.42;
    this.cameraDist = 11.5;
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this.autoWalkTarget = null;

    // Status karakter Bibo
    this.playerPos = new THREE.Vector3(0, 0, 7.5);
    this.playerVelY = 0;
    this.playerYaw = Math.PI;
    this.isGrounded = true;
    this.currentSkin = BIBO_SKINS[0];
    this.faceMode = 'normal';
    this.faceTimer = 0;
    this.blinkTimer = 2.5;

    // Koleksi objek animasi
    this.stations = [];
    this.orbs = [];
    this.glitchBots = [];
    this.wifiRings = [];
    this.serverLeds = [];
    this.floatingSymbols = [];
    this.monumentParts = [];
    this.trailParticles = [];
    this.nearbyZone = null;
    this.glitchCooldown = 0;

    // Raycaster untuk klik langsung ke stasiun 3D
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.setupLights();
    this.buildSkyAndStars();
    this.buildIsland();
    this.buildCentralMonument();
    this.buildInformaticsOrnaments();
    this.buildStations();
    this.buildCollectibleOrbs();
    this.buildGlitchBots();
    this.buildBiboCharacter();

    this.bindEvents();
    this.animate();
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.95);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 1.35);
    dir.position.set(22, 36, 20);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 2048;
    dir.shadow.mapSize.height = 2048;
    dir.shadow.camera.near = 5;
    dir.shadow.camera.far = 95;
    const d = 34;
    dir.shadow.camera.left = -d;
    dir.shadow.camera.right = d;
    dir.shadow.camera.top = d;
    dir.shadow.camera.bottom = -d;
    dir.shadow.bias = -0.0005;
    this.scene.add(dir);

    const cyanFill = new THREE.PointLight(0x38bdf8, 1.6, 45);
    cyanFill.position.set(0, 7, 0);
    this.scene.add(cyanFill);

    const pinkRim = new THREE.PointLight(0xf472b6, 0.85, 50);
    pinkRim.position.set(-20, 12, 18);
    this.scene.add(pinkRim);
  }

  buildSkyAndStars() {
    // Bintang & partikel data di angkasa
    const starCount = 420;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [new THREE.Color(0x38bdf8), new THREE.Color(0xa78bfa), new THREE.Color(0x34d399), new THREE.Color(0xfef08a)];

    for (let i = 0; i < starCount; i++) {
      const r = 55 + Math.random() * 95;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.55;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = 8 + r * Math.cos(phi) * 0.7;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({ size: 0.65, vertexColors: true, transparent: true, opacity: 0.85 });
    this.starField = new THREE.Points(starGeo, starMat);
    this.scene.add(this.starField);

    // Cincin orbit digital raksasa di langit
    const skyRingGeo = new THREE.TorusGeometry(46, 0.14, 12, 96);
    const skyRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 });
    this.skyRing = new THREE.Mesh(skyRingGeo, skyRingMat);
    this.skyRing.rotation.x = Math.PI / 2.25;
    this.skyRing.position.y = 14;
    this.scene.add(this.skyRing);

    // Pulau-pulau mini dekoratif melayang di kejauhan
    const miniCoords = [
      [-46, 4, -36, 4.5],
      [48, 7, -32, 3.8],
      [-44, -2, 34, 4.0],
      [45, 5, 36, 5.2]
    ];
    miniCoords.forEach(([x, y, z, s]) => {
      const g = new THREE.Group();
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(s, s * 0.82, 1.2, 6),
        new THREE.MeshStandardMaterial({ color: 0x0f3b57, roughness: 0.5, metalness: 0.3 })
      );
      const bottom = new THREE.Mesh(
        new THREE.ConeGeometry(s * 0.82, s * 1.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
      );
      bottom.rotation.x = Math.PI;
      bottom.position.y = -s * 0.7 - 0.6;
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(s * 0.32),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.8 })
      );
      crystal.position.y = 1.6;
      g.add(top, bottom, crystal);
      g.position.set(x, y, z);
      this.scene.add(g);
    });
  }

  buildIsland() {
    const islandGroup = new THREE.Group();

    // Lantai utama pulau dengan tekstur papan sirkuit
    const floorTex = createCircuitFloorTexture();
    const topGeo = new THREE.CylinderGeometry(30.5, 29.2, 1.8, 32);
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x0e2a47, roughness: 0.45, metalness: 0.5 });
    const topMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.25 });
    const islandTop = new THREE.Mesh(topGeo, [sideMat, topMat, sideMat]);
    islandTop.position.y = -0.9;
    islandTop.receiveShadow = true;
    islandGroup.add(islandTop);

    // Lis neon melingkari tepi pulau
    const rimGeo = new THREE.TorusGeometry(30.4, 0.24, 12, 64);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.02;
    islandGroup.add(rim);

    // Bagian bawah pulau melayang (batu kristal teknologi)
    const underGeo = new THREE.ConeGeometry(28.5, 16, 12);
    const underMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.75,
      metalness: 0.3,
      flatShading: true
    });
    const under = new THREE.Mesh(underGeo, underMat);
    under.rotation.x = Math.PI;
    under.position.y = -9.8;
    islandGroup.add(under);

    // Inti energi bawah pulau
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(3.2),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.2 })
    );
    core.position.y = -18.5;
    islandGroup.add(core);
    this.monumentParts.push({ mesh: core, speed: 0.9, bob: 0.4, baseY: -18.5 });

    // Pagar pilar cahaya rendah di sekeliling pulau agar aman & estetik
    const pillarCount = 16;
    for (let i = 0; i < pillarCount; i++) {
      const angle = (i / pillarCount) * Math.PI * 2;
      const px = Math.cos(angle) * 29.5;
      const pz = Math.sin(angle) * 29.5;
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.24, 1.35, 8),
        new THREE.MeshStandardMaterial({ color: 0x1e3a5f, metalness: 0.6, roughness: 0.3 })
      );
      post.position.set(px, 0.65, pz);
      post.castShadow = true;
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x22d3ee, emissiveIntensity: 1.0 })
      );
      cap.position.set(px, 1.35, pz);
      islandGroup.add(post, cap);
    }

    this.scene.add(islandGroup);
  }

  buildCentralMonument() {
    // Monumen Perisai Siber di pusat plaza (0, 0, 0)
    const group = new THREE.Group();

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 0.65, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.3 })
    );
    base.position.y = 0.32;
    base.receiveShadow = true;
    base.castShadow = true;
    group.add(base);

    const holoRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.08, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
    );
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.y = 0.72;
    group.add(holoRing);

    // Perisai 3D hologram di tengah
    const shieldGroup = new THREE.Group();
    const shieldBody = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.45, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.75,
        metalness: 0.4,
        roughness: 0.15,
        transparent: true,
        opacity: 0.9
      })
    );
    shieldBody.scale.set(1.0, 1.25, 0.42);
    shieldGroup.add(shieldBody);

    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.06, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 1.0 })
    );
    orbitRing1.rotation.x = 0.55;
    shieldGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.05, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.9 })
    );
    orbitRing2.rotation.y = 0.8;
    orbitRing2.rotation.x = -0.5;
    shieldGroup.add(orbitRing2);

    shieldGroup.position.y = 3.2;
    group.add(shieldGroup);
    this.monumentParts.push({ mesh: shieldGroup, speed: 0.65, bob: 0.28, baseY: 3.2 });

    // Label kecil plaza
    const plazaLabel = createLabelSprite('🛡️ PULAU CYBERBYTE', 'Jelajahi 4 Zona Materi + 1 Portal Ujian!', '#38bdf8', false);
    plazaLabel.position.set(0, 6.2, 0);
    plazaLabel.scale.set(6.4, 1.95, 1);
    group.add(plazaLabel);

    this.scene.add(group);
  }

  buildInformaticsOrnaments() {
    // 1. Menara Rak Server dengan LED berkedip
    const serverPositions = [
      [-23, -2], [23, -2], [-9, -24], [9, -24]
    ];
    serverPositions.forEach(([x, z], idx) => {
      const rack = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 4.2, 1.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 })
      );
      body.position.y = 2.1;
      body.castShadow = true;
      rack.add(body);

      // Slot server & LED berkedip
      for (let row = 0; row < 5; row++) {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(1.45, 0.38, 0.08),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
        );
        bar.position.set(0, 0.75 + row * 0.7, 0.7);
        rack.add(bar);

        const ledColor = row % 2 === 0 ? 0x34d399 : 0x38bdf8;
        const ledMat = new THREE.MeshStandardMaterial({
          color: ledColor,
          emissive: ledColor,
          emissiveIntensity: 1.2
        });
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.1), ledMat);
        led.position.set(-0.48 + (row % 3) * 0.28, 0.75 + row * 0.7, 0.73);
        rack.add(led);
        this.serverLeds.push({ mat: ledMat, phase: idx * 1.4 + row * 0.9 });
      }

      rack.position.set(x, 0, z);
      rack.lookAt(0, 0, 0);
      this.scene.add(rack);
    });

    // 2. Menara Pemancar Wi-Fi dengan gelombang animasi
    const wifiPositions = [[-23, 6], [23, 6]];
    wifiPositions.forEach(([x, z], idx) => {
      const tower = new THREE.Group();
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.42, 5.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.25 })
      );
      pole.position.y = 2.6;
      pole.castShadow = true;
      tower.add(pole);

      const emitter = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.4 })
      );
      emitter.position.y = 5.4;
      tower.add(emitter);

      // 3 cincin sinyal Wi-Fi yang mengembang
      for (let r = 0; r < 3; r++) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0.7,
          side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 24), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 5.4;
        tower.add(ring);
        this.wifiRings.push({ mesh: ring, mat: ringMat, phase: idx * 0.5 + r * 0.33 });
      }

      tower.position.set(x, 0, z);
      this.scene.add(tower);
    });

    // 3. Monumen Chip CPU / Mikroprosesor
    const cpuPositions = [[-8, 22], [8, 22], [-22, -19], [22, -19]];
    cpuPositions.forEach(([x, z]) => {
      const cpu = new THREE.Group();
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.32, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.4, metalness: 0.3 })
      );
      board.position.y = 0.16;
      board.receiveShadow = true;
      cpu.add(board);

      const die = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.5, 1.25),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.2 })
      );
      die.position.y = 0.45;
      die.castShadow = true;
      cpu.add(die);

      const coreGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.12, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.3 })
      );
      coreGlow.position.y = 0.72;
      cpu.add(coreGlow);

      // Pin emas di sekeliling chip
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 });
      for (let p = -2; p <= 2; p++) {
        const pinA = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.35), pinMat);
        pinA.position.set(p * 0.35, 0.2, 1.15);
        const pinB = pinA.clone();
        pinB.position.z = -1.15;
        cpu.add(pinA, pinB);
      }

      cpu.position.set(x, 0, z);
      this.scene.add(cpu);
    });

    // 4. Pohon Digital Low-Poly (Cyber Trees)
    const treeCoords = [
      [-11, -5], [11, -5], [-10, 6], [10, 6],
      [-24, -10], [24, -10], [-22, 19], [22, 19],
      [-13, 21], [13, 21], [-15, -23], [15, -23]
    ];
    treeCoords.forEach(([x, z], i) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.34, 1.9, 6),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
      );
      trunk.position.y = 0.95;
      trunk.castShadow = true;
      tree.add(trunk);

      const leafColor = i % 3 === 0 ? 0x34d399 : (i % 3 === 1 ? 0x38bdf8 : 0xa78bfa);
      const leafMat = new THREE.MeshStandardMaterial({
        color: leafColor,
        emissive: leafColor,
        emissiveIntensity: 0.22,
        flatShading: true,
        roughness: 0.35
      });

      const foliage1 = new THREE.Mesh(new THREE.ConeGeometry(1.35, 2.2, 6), leafMat);
      foliage1.position.y = 2.6;
      foliage1.castShadow = true;
      const foliage2 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.7, 6), leafMat);
      foliage2.position.y = 3.85;
      foliage2.castShadow = true;
      tree.add(foliage1, foliage2);

      tree.position.set(x, 0, z);
      this.scene.add(tree);
    });

    // 5. Simbol Kode & Biner Melayang di Udara
    const symbols = ['01', '10', '</>', 'HTTPS', '2FA', '{ }', 'CIA', '0110', 'SHA', '🛡️'];
    symbols.forEach((sym, i) => {
      const angle = (i / symbols.length) * Math.PI * 2;
      const radius = 12 + (i % 3) * 6.5;
      const colors = ['#38bdf8', '#34d399', '#a78bfa', '#fbbf24'];
      const sp = createFloatingCodeSprite(sym, colors[i % colors.length]);
      const baseY = 5.5 + (i % 3) * 1.8;
      sp.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      this.scene.add(sp);
      this.floatingSymbols.push({ sprite: sp, baseY, phase: i * 0.8 });
    });
  }

  buildStations() {
    ZONES.forEach((zone, index) => {
      const group = new THREE.Group();
      group.position.set(zone.position.x, 0, zone.position.z);

      // Platform zona bercahaya
      const padRadius = zone.isFinalBoss ? 4.4 : 3.6;
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(padRadius, padRadius + 0.4, 0.42, 24),
        new THREE.MeshStandardMaterial({ color: 0x16243d, metalness: 0.5, roughness: 0.35 })
      );
      pad.position.y = 0.21;
      pad.receiveShadow = true;
      pad.castShadow = true;
      pad.userData = { zoneId: zone.id };
      group.add(pad);

      // Cincin bercahaya
      const ringMat = new THREE.MeshStandardMaterial({
        color: zone.colorHex,
        emissive: zone.colorHex,
        emissiveIntensity: 1.15,
        roughness: 0.2
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(padRadius - 0.15, 0.11, 12, 48), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.45;
      group.add(ring);

      // Patung 3D unik per zona
      const sculpture = this.createZoneSculpture(zone, index);
      sculpture.position.y = zone.isFinalBoss ? 3.2 : 2.5;
      sculpture.traverse(obj => {
        if (obj.isMesh) obj.userData = { zoneId: zone.id };
      });
      group.add(sculpture);

      // Label melayang 3D
      const label = createLabelSprite(
        `${zone.icon} ${zone.shortName}`,
        zone.isFinalBoss ? 'Klik / Tekan [E] untuk Ujian Akhir!' : 'Klik / Tekan [E] — Belajar & Kuis',
        zone.color,
        false
      );
      label.position.set(0, zone.isFinalBoss ? 6.8 : 5.4, 0);
      group.add(label);

      // Lampu titik per zona
      const ptLight = new THREE.PointLight(zone.colorHex, 1.3, 14);
      ptLight.position.set(0, 3.2, 0);
      group.add(ptLight);

      this.scene.add(group);
      this.stations.push({
        zone,
        group,
        ring,
        ringMat,
        sculpture,
        label,
        padRadius,
        completed: false
      });
    });
  }

  createZoneSculpture(zone, index) {
    const g = new THREE.Group();
    const glowMat = new THREE.MeshStandardMaterial({
      color: zone.colorHex,
      emissive: zone.colorHex,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.4
    });

    if (index === 0) {
      // Zona 1: Bola Dunia Jaringan Digital & Node Orbit
      const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), glowMat);
      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.22, 1),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true, transparent: true, opacity: 0.55 })
      );
      g.add(globe, wire);
      for (let i = 0; i < 4; i++) {
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.9 })
        );
        const a = (i / 4) * Math.PI * 2;
        node.position.set(Math.cos(a) * 1.85, Math.sin(a) * 0.7, Math.sin(a) * 1.85);
        g.add(node);
      }
    } else if (index === 1) {
      // Zona 2: Neraca Etika Digital & Kubus HKI
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.25, 2.0, 12), glowMat);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.16), glowMat);
      beam.position.y = 0.85;
      const panL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.4, 0.18, 12),
        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xeab308, emissiveIntensity: 0.6 })
      );
      panL.position.set(-1.15, 0.25, 0);
      const panR = panL.clone();
      panR.position.x = 1.15;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9 })
      );
      gem.position.y = 1.45;
      g.add(pillar, beam, panL, panR, gem);
    } else if (index === 2) {
      // Zona 3: Virus Siber Terkurung dalam Sangkar Firewall
      const virusCore = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.82),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.85, roughness: 0.25 })
      );
      g.add(virusCore);
      // Duri virus
      const spikeDirs = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
      spikeDirs.forEach(([dx, dy, dz]) => {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 6), glowMat);
        spike.position.set(dx * 0.95, dy * 0.95, dz * 0.95);
        spike.lookAt(dx * 2, dy * 2, dz * 2);
        spike.rotateX(Math.PI / 2);
        g.add(spike);
      });
      // Sangkar Firewall transparan
      const cage = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 2.4, 2.4),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.7 })
      );
      g.add(cage);
    } else if (index === 3) {
      // Zona 4: Gembok Kriptografi 3D Raksasa
      const lockBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 1.35, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.2 })
      );
      lockBody.position.y = -0.35;
      const shackle = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.16, 12, 24, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xeab308, emissiveIntensity: 0.7, metalness: 0.8, roughness: 0.2 })
      );
      shackle.position.y = 0.35;
      const keyhole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.72, 12),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      keyhole.rotation.x = Math.PI / 2;
      keyhole.position.y = -0.3;
      g.add(lockBody, shackle, keyhole);
    } else {
      // Zona 5: Portal Stargate Ujian Akhir
      const outer = new THREE.Mesh(
        new THREE.TorusGeometry(2.2, 0.22, 14, 48),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.85, metalness: 0.7, roughness: 0.2 })
      );
      const inner = new THREE.Mesh(
        new THREE.TorusGeometry(1.65, 0.12, 12, 40),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.2 })
      );
      const vortex = new THREE.Mesh(
        new THREE.CircleGeometry(1.55, 32),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
      );
      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.55),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.4 })
      );
      g.add(outer, inner, vortex, star);
    }
    return g;
  }

  buildCollectibleOrbs() {
    // 20 Data Orbs di sepanjang jalur untuk dieksplorasi siswa
    const orbCoords = [
      [-5, -4], [-9, -7], [-12, -10],
      [5, -4], [9, -7], [12, -10],
      [-5, 4], [-9, 7], [-12, 10],
      [5, 4], [9, 7], [12, 10],
      [0, -8], [0, -13], [0, -17],
      [-6, 0], [6, 0], [0, 14],
      [-17, 0], [17, 0]
    ];

    orbCoords.forEach(([x, z], idx) => {
      const group = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x22d3ee,
          emissiveIntensity: 1.1,
          roughness: 0.15,
          metalness: 0.3
        })
      );
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.05, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.8 })
      );
      halo.rotation.x = Math.PI / 2;
      group.add(core, halo);
      group.position.set(x, 1.15, z);
      this.scene.add(group);
      this.orbs.push({ group, core, halo, collected: false, phase: idx * 0.6 });
    });
  }

  buildGlitchBots() {
    // 3 Mini Glitch-Bot lucu yang patroli santai & memberi tips jika disentuh
    const patrolCenters = [
      { cx: -8, cz: 0, r: 3.5, speed: 0.9 },
      { cx: 8, cz: 0, r: 3.5, speed: -0.85 },
      { cx: 0, cz: 15, r: 4.0, speed: 0.75 }
    ];

    patrolCenters.forEach((p, idx) => {
      const bot = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x7e22ce, emissiveIntensity: 0.45, roughness: 0.3 })
      );
      body.castShadow = true;
      bot.add(body);

      // Mata lucu galak-imut
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), eyeMat);
      eyeL.position.set(-0.2, 0.12, 0.55);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.2;
      bot.add(eyeL, eyeR);

      // Tanduk antena kecil
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.7 });
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 6), hornMat);
      hornL.position.set(-0.32, 0.62, 0);
      hornL.rotation.z = 0.35;
      const hornR = hornL.clone();
      hornR.position.x = 0.32;
      hornR.rotation.z = -0.35;
      bot.add(hornL, hornR);

      bot.position.set(p.cx, 1.1, p.cz);
      this.scene.add(bot);
      this.glitchBots.push({ mesh: bot, ...p, angle: idx * 2.1, tipIdx: idx });
    });
  }

  // Membuat tekstur wajah ekspresif Bibo secara dinamis!
  drawBiboFace(mode = 'normal') {
    const ctx = this.faceCtx;
    const w = 256, h = 144;
    ctx.fillStyle = '#09152b';
    ctx.fillRect(0, 0, w, h);

    // Garis scan halus
    ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
    for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 2);

    const eyeColor = mode === 'wrong' ? '#fb7185' : (mode === 'happy' ? '#34d399' : '#38bdf8');
    ctx.strokeStyle = eyeColor;
    ctx.fillStyle = eyeColor;
    ctx.shadowColor = eyeColor;
    ctx.shadowBlur = 14;
    ctx.lineCap = 'round';
    ctx.lineWidth = 10;

    if (mode === 'blink') {
      // Mata berkedip imut
      ctx.beginPath();
      ctx.moveTo(56, 72); ctx.lineTo(100, 72);
      ctx.moveTo(156, 72); ctx.lineTo(200, 72);
      ctx.stroke();
    } else if (mode === 'happy') {
      // Mata senyum ^ ^ + pipi merona!
      ctx.beginPath();
      ctx.arc(78, 78, 22, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(178, 78, 22, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      // Mulut senyum lebar
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(128, 86, 20, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      // Pipi blush pink
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
      ctx.beginPath(); ctx.ellipse(48, 96, 14, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(208, 96, 14, 8, 0, 0, Math.PI * 2); ctx.fill();
    } else if (mode === 'wrong') {
      // Ekspresi pusing lucu > <
      ctx.beginPath();
      ctx.moveTo(62, 56); ctx.lineTo(96, 72); ctx.lineTo(62, 88);
      ctx.moveTo(194, 56); ctx.lineTo(160, 72); ctx.lineTo(194, 88);
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(128, 108, 14, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      // Mata bulat besar imut dengan kilau!
      ctx.beginPath(); ctx.ellipse(78, 68, 20, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(178, 68, 20, 26, 0, 0, Math.PI * 2); ctx.fill();
      // Kilau mata putih
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(85, 58, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(185, 58, 7, 0, Math.PI * 2); ctx.fill();
      // Pipi manis
      ctx.fillStyle = 'rgba(244, 114, 182, 0.35)';
      ctx.beginPath(); ctx.ellipse(46, 94, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(210, 94, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      // Senyum mungil
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(128, 86, 13, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }

    if (this.faceTexture) {
      this.faceTexture.needsUpdate = true;
    }
  }

  buildBiboCharacter() {
    this.bibo = new THREE.Group();
    this.biboBodyGroup = new THREE.Group();
    this.bibo.add(this.biboBodyGroup);

    // Material utama yang bisa ganti warna skin
    this.skinPrimaryMat = new THREE.MeshStandardMaterial({
      color: this.currentSkin.primary,
      roughness: 0.25,
      metalness: 0.25
    });
    this.skinAccentMat = new THREE.MeshStandardMaterial({
      color: this.currentSkin.accent,
      emissive: this.currentSkin.accent,
      emissiveIntensity: 0.5,
      roughness: 0.2
    });
    const whiteGlossMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.2,
      metalness: 0.15
    });

    // Badan bulat chibi imut
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.42, 12, 20), whiteGlossMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    this.biboBodyGroup.add(torso);

    // Sabuk/lencana dada
    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.08, 10, 24), this.skinPrimaryMat);
    chestRing.rotation.x = Math.PI / 2;
    chestRing.position.y = 0.88;
    this.biboBodyGroup.add(chestRing);

    const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.15), this.skinAccentMat);
    chestGem.position.set(0, 1.06, 0.5);
    this.biboBodyGroup.add(chestGem);

    // Kepala chibi besar & imut!
    this.biboHead = new THREE.Group();
    this.biboHead.position.y = 1.98;
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.76, 24, 24), whiteGlossMat);
    helmet.scale.set(1.08, 0.94, 0.96);
    helmet.castShadow = true;
    this.biboHead.add(helmet);

    // Earphones / telinga headphone lucu
    const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 16), this.skinPrimaryMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.82, 0.02, 0);
    const earR = earL.clone();
    earR.position.x = 0.82;
    this.biboHead.add(earL, earR);

    // Layar visor ekspresif (CanvasTexture)
    this.faceCanvas = document.createElement('canvas');
    this.faceCanvas.width = 256;
    this.faceCanvas.height = 144;
    this.faceCtx = this.faceCanvas.getContext('2d');
    this.faceTexture = new THREE.CanvasTexture(this.faceCanvas);
    this.faceTexture.colorSpace = THREE.SRGBColorSpace;
    this.drawBiboFace('normal');

    const visor = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 0.6),
      new THREE.MeshBasicMaterial({ map: this.faceTexture })
    );
    visor.position.set(0, 0.02, 0.72);
    this.biboHead.add(visor);

    // Bingkai visor
    const visorFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.68, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.6 })
    );
    visorFrame.position.set(0, 0.02, 0.65);
    this.biboHead.add(visorFrame);

    // Antena lentur lucu dengan bola bercahaya
    const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.45, 8), this.skinPrimaryMat);
    antStem.position.set(0, 0.88, 0);
    this.biboAntennaOrb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), this.skinAccentMat);
    this.biboAntennaOrb.position.set(0, 1.14, 0);
    this.biboHead.add(antStem, this.biboAntennaOrb);
    this.biboBodyGroup.add(this.biboHead);

    // Tangan mengambang lucu (kiri & kanan)
    this.armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.22, 8, 12), this.skinPrimaryMat);
    this.armL.position.set(-0.74, 1.05, 0.06);
    this.armL.rotation.z = 0.25;
    this.armL.castShadow = true;

    this.armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.22, 8, 12), this.skinPrimaryMat);
    this.armR.position.set(0.74, 1.05, 0.06);
    this.armR.rotation.z = -0.25;
    this.armR.castShadow = true;
    this.biboBodyGroup.add(this.armL, this.armR);

    // Kaki mungil lucu
    this.footL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), this.skinPrimaryMat);
    this.footL.scale.set(1, 0.72, 1.3);
    this.footL.position.set(-0.24, 0.34, 0.06);
    this.footL.castShadow = true;

    this.footR = this.footL.clone();
    this.footR.position.x = 0.24;
    this.biboBodyGroup.add(this.footL, this.footR);

    // Tas jetpack mini di punggung
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.26), this.skinPrimaryMat);
    backpack.position.set(0, 1.05, -0.52);
    backpack.castShadow = true;
    this.biboBodyGroup.add(backpack);

    // Cincin hover bercahaya di bawah Bibo
    this.hoverRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.62, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    this.hoverRing.rotation.x = Math.PI / 2;
    this.hoverRing.position.y = 0.05;
    this.bibo.add(this.hoverRing);

    this.bibo.position.copy(this.playerPos);
    this.scene.add(this.bibo);
  }

  setSkin(skinId) {
    const found = BIBO_SKINS.find(s => s.id === skinId) || BIBO_SKINS[0];
    this.currentSkin = found;
    this.skinPrimaryMat.color.setHex(found.primary);
    this.skinAccentMat.color.setHex(found.accent);
    this.skinAccentMat.emissive.setHex(found.accent);
    this.hoverRing.material.color.setHex(found.primary);
  }

  setExpression(mode, duration = 2.0) {
    this.faceMode = mode;
    this.faceTimer = duration;
    this.drawBiboFace(mode);
    if (mode === 'happy' && this.isGrounded) {
      this.triggerJump(true);
    }
  }

  markZoneCompleted(zoneId) {
    const st = this.stations.find(s => s.zone.id === zoneId);
    if (!st || st.completed) return;
    st.completed = true;
    st.ringMat.color.setHex(0x34d399);
    st.ringMat.emissive.setHex(0x10b981);
    st.group.remove(st.label);
    const newLabel = createLabelSprite(
      `${st.zone.icon} ${st.zone.shortName}`,
      '✅ MISI SELESAI',
      '#34d399',
      true
    );
    newLabel.position.set(0, st.zone.isFinalBoss ? 6.8 : 5.4, 0);
    st.group.add(newLabel);
    st.label = newLabel;
  }

  teleportToZone(zoneId) {
    const st = this.stations.find(s => s.zone.id === zoneId);
    if (!st) return;
    const zPos = st.zone.position;
    // Tempatkan Bibo tepat di depan platform zona
    const dirToCenter = new THREE.Vector2(-zPos.x, -zPos.z).normalize();
    if (dirToCenter.lengthSq() < 0.01) dirToCenter.set(0, 1);
    this.playerPos.set(zPos.x + dirToCenter.x * 4.5, 0, zPos.z + dirToCenter.y * 4.5);
    this.autoWalkTarget = null;
    this.playerYaw = Math.atan2(zPos.x - this.playerPos.x, zPos.z - this.playerPos.z);
    this.triggerJump(true);
  }

  setPaused(paused) {
    this.controlsPaused = paused;
    if (paused) {
      this.keys = {};
      this.virtualMove = { x: 0, z: 0 };
      this.autoWalkTarget = null;
    }
  }

  setVirtualMove(x, z) {
    this.virtualMove.x = x;
    this.virtualMove.z = z;
    if (Math.abs(x) > 0.05 || Math.abs(z) > 0.05) {
      this.autoWalkTarget = null;
    }
  }

  triggerJump(silent = false) {
    if (this.isGrounded) {
      this.playerVelY = 9.2;
      this.isGrounded = false;
      if (!silent && this.callbacks.onJump) this.callbacks.onJump();
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = Math.max(this.container.clientHeight, 1);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    window.addEventListener('keydown', e => {
      if (this.controlsPaused) return;
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const code = e.code;
      this.keys[code] = true;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
        this.autoWalkTarget = null;
      }
      if (code === 'Space') {
        e.preventDefault();
        this.triggerJump();
      }
      if ((code === 'KeyE' || code === 'Enter') && this.nearbyZone) {
        if (this.callbacks.onInteractZone) this.callbacks.onInteractZone(this.nearbyZone);
      }
    });

    window.addEventListener('keyup', e => {
      this.keys[e.code] = false;
    });

    const dom = this.renderer.domElement;
    let dragDistance = 0;

    dom.addEventListener('pointerdown', e => {
      this.isDragging = true;
      dragDistance = 0;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointermove', e => {
      if (!this.isDragging || this.controlsPaused) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      dragDistance += Math.abs(dx) + Math.abs(dy);
      this.cameraYaw -= dx * 0.0065;
      this.cameraPitch = THREE.MathUtils.clamp(this.cameraPitch + dy * 0.0045, 0.16, 1.05);
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointerup', e => {
      if (!this.isDragging) return;
      this.isDragging = false;
      // Klik (bukan drag) -> cek apakah mengklik stasiun 3D
      if (dragDistance < 8 && !this.controlsPaused) {
        const rect = dom.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.scene.children, true);
        for (const h of hits) {
          if (h.object.userData && h.object.userData.zoneId) {
            const zId = h.object.userData.zoneId;
            const st = this.stations.find(s => s.zone.id === zId);
            if (st) {
              const dist = Math.hypot(
                this.playerPos.x - st.zone.position.x,
                this.playerPos.z - st.zone.position.z
              );
              if (dist < st.padRadius + 4.5) {
                if (this.callbacks.onInteractZone) this.callbacks.onInteractZone(st.zone);
              } else {
                this.autoWalkTarget = { x: st.zone.position.x, z: st.zone.position.z, zone: st.zone };
              }
            }
            break;
          }
        }
      }
    });

    dom.addEventListener('wheel', e => {
      if (this.controlsPaused) return;
      this.cameraDist = THREE.MathUtils.clamp(this.cameraDist + e.deltaY * 0.01, 7.5, 22);
    }, { passive: true });
  }

  getPlayerState() {
    return {
      x: this.playerPos.x,
      z: this.playerPos.z,
      yaw: this.playerYaw
    };
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;

    // 1. Update pergerakan Bibo
    let moveX = this.virtualMove.x;
    let moveZ = this.virtualMove.z;

    if (!this.controlsPaused) {
      if (this.keys['KeyW'] || this.keys['ArrowUp']) moveZ -= 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) moveZ += 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;
    }

    let isMoving = false;
    const speed = 10.5;

    if (Math.abs(moveX) > 0.05 || Math.abs(moveZ) > 0.05) {
      const len = Math.hypot(moveX, moveZ);
      moveX /= len;
      moveZ /= len;

      // Relatif terhadap rotasi kamera (yaw)
      const sin = Math.sin(this.cameraYaw);
      const cos = Math.cos(this.cameraYaw);
      const worldX = moveX * cos + moveZ * sin;
      const worldZ = -moveX * sin + moveZ * cos;

      this.playerPos.x += worldX * speed * dt;
      this.playerPos.z += worldZ * speed * dt;
      const targetYaw = Math.atan2(worldX, worldZ);
      this.playerYaw = this.lerpAngle(this.playerYaw, targetYaw, dt * 11);
      isMoving = true;
    } else if (this.autoWalkTarget && !this.controlsPaused) {
      const dx = this.autoWalkTarget.x - this.playerPos.x;
      const dz = this.autoWalkTarget.z - this.playerPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 4.5) {
        const targetZone = this.autoWalkTarget.zone;
        this.autoWalkTarget = null;
        if (this.callbacks.onInteractZone) this.callbacks.onInteractZone(targetZone);
      } else {
        const nx = dx / dist;
        const nz = dz / dist;
        this.playerPos.x += nx * speed * dt;
        this.playerPos.z += nz * speed * dt;
        this.playerYaw = this.lerpAngle(this.playerYaw, Math.atan2(nx, nz), dt * 10);
        isMoving = true;
      }
    }

    // Batasi Bibo agar tetap di atas pulau melingkar (radius 27.8)
    const radialDist = Math.hypot(this.playerPos.x, this.playerPos.z);
    if (radialDist > 27.8) {
      this.playerPos.x = (this.playerPos.x / radialDist) * 27.8;
      this.playerPos.z = (this.playerPos.z / radialDist) * 27.8;
    }

    // Hindari menembus monumen pusat (radius 3.4)
    if (radialDist < 3.5 && radialDist > 0.01) {
      this.playerPos.x = (this.playerPos.x / radialDist) * 3.5;
      this.playerPos.z = (this.playerPos.z / radialDist) * 3.5;
    }

    // Fisika lompatan
    if (!this.isGrounded) {
      this.playerPos.y += this.playerVelY * dt;
      this.playerVelY -= 24 * dt;
      if (this.playerPos.y <= 0) {
        this.playerPos.y = 0;
        this.playerVelY = 0;
        this.isGrounded = true;
      }
    }

    // Animasi imut Bibo (waddle berjalan, bounce idle, antena goyang)
    this.bibo.position.copy(this.playerPos);
    this.bibo.rotation.y = this.playerYaw;

    const walkWave = isMoving ? Math.sin(this.elapsed * 14) : Math.sin(this.elapsed * 3.5);
    this.biboBodyGroup.position.y = isMoving
      ? Math.abs(Math.sin(this.elapsed * 14)) * 0.16
      : Math.sin(this.elapsed * 3.2) * 0.07;
    this.biboBodyGroup.rotation.z = isMoving ? walkWave * 0.07 : 0;
    this.biboHead.rotation.z = Math.sin(this.elapsed * 2.4) * 0.04;
    this.armL.rotation.x = isMoving ? walkWave * 0.55 : Math.sin(this.elapsed * 2.5) * 0.12;
    this.armR.rotation.x = isMoving ? -walkWave * 0.55 : -Math.sin(this.elapsed * 2.5) * 0.12;
    this.footL.position.z = isMoving ? walkWave * 0.22 : 0.06;
    this.footR.position.z = isMoving ? -walkWave * 0.22 : 0.06;
    this.hoverRing.scale.setScalar(1 + Math.sin(this.elapsed * 6) * 0.08);

    // Ekspresi kedip mata otomatis Bibo
    if (this.faceTimer > 0) {
      this.faceTimer -= dt;
      if (this.faceTimer <= 0) {
        this.faceMode = 'normal';
        this.drawBiboFace('normal');
      }
    } else {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.drawBiboFace('blink');
        setTimeout(() => {
          if (this.faceMode === 'normal') this.drawBiboFace('normal');
        }, 140);
        this.blinkTimer = 2.6 + Math.random() * 2.8;
      }
    }

    // 2. Animasi Ornamen Informatika
    this.monumentParts.forEach(p => {
      p.mesh.rotation.y += p.speed * dt;
      p.mesh.position.y = p.baseY + Math.sin(this.elapsed * 2.2) * p.bob;
    });

    this.starField.rotation.y += 0.012 * dt;
    this.skyRing.rotation.z += 0.04 * dt;

    // LED Server berkedip
    this.serverLeds.forEach(l => {
      const pulse = 0.4 + 0.9 * Math.abs(Math.sin(this.elapsed * 3.2 + l.phase));
      l.mat.emissiveIntensity = pulse;
    });

    // Gelombang Wi-Fi mengembang
    this.wifiRings.forEach(r => {
      const t = (this.elapsed * 0.55 + r.phase) % 1;
      const s = 0.5 + t * 3.8;
      r.mesh.scale.set(s, s, 1);
      r.mesh.position.y = 5.4 + t * 2.2;
      r.mat.opacity = (1 - t) * 0.72;
    });

    // Simbol kode melayang
    this.floatingSymbols.forEach(fs => {
      fs.sprite.position.y = fs.baseY + Math.sin(this.elapsed * 1.6 + fs.phase) * 0.55;
    });

    // 3. Animasi Stasiun & Deteksi Jarak Interaksi
    let closestZone = null;
    let closestDist = Infinity;

    this.stations.forEach((st, i) => {
      st.sculpture.rotation.y += 0.65 * dt;
      st.sculpture.position.y = (st.zone.isFinalBoss ? 3.2 : 2.5) + Math.sin(this.elapsed * 2 + i) * 0.22;
      const dist = Math.hypot(
        this.playerPos.x - st.zone.position.x,
        this.playerPos.z - st.zone.position.z
      );
      const isNear = dist < st.padRadius + 2.4;
      st.ring.scale.setScalar(isNear ? 1.07 + Math.sin(this.elapsed * 8) * 0.03 : 1.0);
      if (isNear && dist < closestDist) {
        closestDist = dist;
        closestZone = st.zone;
      }
    });

    if (closestZone?.id !== this.nearbyZone?.id) {
      this.nearbyZone = closestZone;
      if (this.callbacks.onNearbyZoneChange) {
        this.callbacks.onNearbyZoneChange(closestZone);
      }
    }

    // 4. Data Orbs (koleksi)
    this.orbs.forEach(orb => {
      if (orb.collected) return;
      orb.core.rotation.y += 2.2 * dt;
      orb.halo.rotation.z += 1.6 * dt;
      orb.group.position.y = 1.1 + Math.sin(this.elapsed * 3.2 + orb.phase) * 0.22;

      const d = Math.hypot(
        this.playerPos.x - orb.group.position.x,
        this.playerPos.z - orb.group.position.z
      );
      if (d < 1.45) {
        orb.collected = true;
        orb.group.visible = false;
        this.setExpression('happy', 1.0);
        if (this.callbacks.onCollectOrb) this.callbacks.onCollectOrb();
      }
    });

    // 5. Patroli Glitch Bots
    if (this.glitchCooldown > 0) this.glitchCooldown -= dt;
    this.glitchBots.forEach(bot => {
      bot.angle += bot.speed * dt;
      bot.mesh.position.x = bot.cx + Math.cos(bot.angle) * bot.r;
      bot.mesh.position.z = bot.cz + Math.sin(bot.angle) * bot.r;
      bot.mesh.position.y = 1.05 + Math.abs(Math.sin(this.elapsed * 5 + bot.angle)) * 0.35;
      bot.mesh.rotation.y = -bot.angle;

      const d = Math.hypot(
        this.playerPos.x - bot.mesh.position.x,
        this.playerPos.z - bot.mesh.position.z
      );
      if (d < 1.45 && this.glitchCooldown <= 0) {
        this.glitchCooldown = 4.0;
        const tip = GLITCH_TIPS[Math.floor(Math.random() * GLITCH_TIPS.length)];
        if (this.callbacks.onGlitchTip) this.callbacks.onGlitchTip(tip);
      }
    });

    // 6. Kamera Third-Person Smooth Follow
    const camOffsetX = Math.sin(this.cameraYaw) * Math.cos(this.cameraPitch) * this.cameraDist;
    const camOffsetY = Math.sin(this.cameraPitch) * this.cameraDist + 2.2;
    const camOffsetZ = Math.cos(this.cameraYaw) * Math.cos(this.cameraPitch) * this.cameraDist;

    const desiredCamPos = new THREE.Vector3(
      this.playerPos.x + camOffsetX,
      this.playerPos.y + camOffsetY,
      this.playerPos.z + camOffsetZ
    );
    this.camera.position.lerp(desiredCamPos, Math.min(1, dt * 7.5));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.55, this.playerPos.z);

    if (this.callbacks.onFrame) {
      this.callbacks.onFrame(this.playerPos, this.stations);
    }

    this.renderer.render(this.scene, this.camera);
  }

  lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * Math.min(1, t);
  }
}
