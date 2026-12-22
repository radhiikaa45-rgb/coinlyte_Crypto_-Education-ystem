import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Generates procedural brushed metallic Bitcoin face textures (albedo + bump)
 * with zero external image dependencies.
 */
function createBitcoinFaceTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;

  // Color albedo canvas
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  // Bump height canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const btx = bumpCanvas.getContext('2d')!;

  // Base metallic gradient
  const baseGrad = ctx.createRadialGradient(cx * 0.85, cy * 0.78, 40, cx, cy, size * 0.52);
  baseGrad.addColorStop(0, '#F5D380');
  baseGrad.addColorStop(0.45, '#CFA146');
  baseGrad.addColorStop(0.82, '#8F6B24');
  baseGrad.addColorStop(1, '#4C360E');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  btx.fillStyle = '#5a5a5a';
  btx.fillRect(0, 0, size, size);

  // Subtle concentric lathe brushed grain
  for (let r = 20; r < size * 0.5; r += 3) {
    const alpha = 0.025 + Math.sin(r * 0.37) * 0.015;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 6 === 0 ? `rgba(255,244,210,${alpha})` : `rgba(38,24,4,${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Dark obsidian recessed inner ring
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.39, 0, Math.PI * 2);
  ctx.lineWidth = 34;
  ctx.strokeStyle = '#0D1326';
  ctx.stroke();

  btx.beginPath();
  btx.arc(cx, cy, size * 0.39, 0, Math.PI * 2);
  btx.lineWidth = 34;
  btx.strokeStyle = '#202020';
  btx.stroke();

  // Concentric technical gold & electric-blue ring lines
  const drawRing = (radius: number, width: number, color: string, bump: string) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();

    btx.beginPath();
    btx.arc(cx, cy, radius, 0, Math.PI * 2);
    btx.lineWidth = width;
    btx.strokeStyle = bump;
    btx.stroke();
  };

  drawRing(size * 0.455, 6, '#F7DC94', '#e0e0e0');
  drawRing(size * 0.432, 2.5, '#3B82F6', '#a0a0a0');
  drawRing(size * 0.345, 5, '#E9C46A', '#dcdcdc');
  drawRing(size * 0.312, 2, 'rgba(224,242,254,0.85)', '#909090');

  // Degree / cryptographic tick marks around outer band
  const tickCount = 72;
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const rInner = isMajor ? size * 0.358 : size * 0.37;
    const rOuter = isMajor ? size * 0.422 : size * 0.408;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    ctx.strokeStyle = isMajor ? '#F7DC94' : 'rgba(96,165,250,0.75)';
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    btx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    btx.strokeStyle = isMajor ? '#d8d8d8' : '#9c9c9c';
    btx.lineWidth = isMajor ? 4 : 2;
    btx.stroke();
  }

  // Subtle radial circuit traces inside the center plate
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const r1 = size * 0.21;
    const r2 = size * 0.305;
    const x1 = cx + Math.cos(angle) * r1;
    const y1 = cy + Math.sin(angle) * r1;
    const x2 = cx + Math.cos(angle) * r2;
    const y2 = cy + Math.sin(angle) * r2;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = 'rgba(20, 26, 48, 0.52)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x1, y1, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#F7DC94';
    ctx.fill();

    btx.beginPath();
    btx.moveTo(x1, y1);
    btx.lineTo(x2, y2);
    btx.strokeStyle = '#303030';
    btx.lineWidth = 3;
    btx.stroke();
  }

  // Inner dark metallic medallion backing behind ₿ glyph
  const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, size * 0.265);
  coreGrad.addColorStop(0, '#1A2444');
  coreGrad.addColorStop(0.7, '#0B1020');
  coreGrad.addColorStop(1, '#070A14');
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.255, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#E5BE67';
  ctx.stroke();

  btx.beginPath();
  btx.arc(cx, cy, size * 0.255, 0, Math.PI * 2);
  btx.fillStyle = '#3c3c3c';
  btx.fill();

  // Crisp tilted Bitcoin ₿ symbol embossed in brushed gold
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);
  ctx.font = '700 370px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const glyphGrad = ctx.createLinearGradient(-120, -180, 120, 180);
  glyphGrad.addColorStop(0, '#FFF1C2');
  glyphGrad.addColorStop(0.45, '#E4B859');
  glyphGrad.addColorStop(1, '#9E7420');
  ctx.fillStyle = glyphGrad;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillText('₿', 0, 16);
  ctx.restore();

  btx.save();
  btx.translate(cx, cy);
  btx.rotate(-0.18);
  btx.font = '700 370px "Outfit", system-ui, sans-serif';
  btx.textAlign = 'center';
  btx.textBaseline = 'middle';
  btx.fillStyle = '#ffffff';
  btx.fillText('₿', 0, 16);
  btx.restore();

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * HeroScene3D — Real-time interactive Three.js WebGL centerpiece for COINLYTE.
 * Features a multi-part brushed-gold & obsidian Bitcoin astrolabe coin surrounded
 * by orbiting cryptographic blockchain cube nodes and optical data links.
 */
export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL (SwiftShader / llvmpipe / WARP) strictly for rendering cost
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070e);
    scene.fog = new THREE.FogExp2(0x05070e, 0.048);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 11.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    // Procedural studio reflection environment for crisp brushed metal & glass
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Lighting rig: warm tungsten key + electric blue fill + crisp cool-white rim
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1020, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 3.3);
    keyLight.position.set(6, 5.5, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimBlue = new THREE.DirectionalLight(0x3b82f6, 3.0);
    rimBlue.position.set(-7, 2.5, -5);
    scene.add(rimBlue);

    const rimIce = new THREE.PointLight(0xe0f2fe, 22, 24, 1.5);
    rimIce.position.set(5.5, -4, -3.5);
    scene.add(rimIce);

    const accentBlue = new THREE.PointLight(0x60a5fa, 18, 22, 1.5);
    accentBlue.position.set(-3.5, 4.5, 3);
    scene.add(accentBlue);

    // Track disposable resources cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Root hero assembly shifted right on desktop so left-column copy breathes cleanly
    const heroAnchor = new THREE.Group();
    const isDesktop = width >= 1024;
    heroAnchor.position.set(isDesktop ? 2.55 : 0, isDesktop ? 0.1 : -0.45, 0);
    heroAnchor.scale.setScalar(isDesktop ? 1.0 : 0.72);
    scene.add(heroAnchor);

    // --- 1. Multi-Part Bitcoin Astrolabe Coin ---
    const coinGroup = new THREE.Group();
    heroAnchor.add(coinGroup);

    const { map: faceMap, bumpMap: faceBump } = createBitcoinFaceTextures(maxAnisotropy);
    textures.push(faceMap, faceBump);

    // Brushed titanium coin rim body
    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x26314c,
        metalness: 0.94,
        roughness: 0.24,
      })
    );

    const goldRimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xdcb257,
        metalness: 0.95,
        roughness: 0.2,
      })
    );

    const faceMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: faceMap,
        bumpMap: faceBump,
        bumpScale: 0.045,
        metalness: 0.88,
        roughness: 0.28,
      })
    );

    const coinCoreGeo = trackGeo(new THREE.CylinderGeometry(1.88, 1.88, 0.34, 64));
    coinCoreGeo.rotateX(Math.PI / 2);
    const coinCore = new THREE.Mesh(coinCoreGeo, titaniumMat);
    coinGroup.add(coinCore);

    // Raised gold beveled rim collars (front & back)
    const bezelGeo = trackGeo(new THREE.TorusGeometry(1.86, 0.085, 20, 72));
    const frontBezel = new THREE.Mesh(bezelGeo, goldRimMat);
    frontBezel.position.z = 0.15;
    coinGroup.add(frontBezel);

    const backBezel = new THREE.Mesh(bezelGeo, goldRimMat);
    backBezel.position.z = -0.15;
    coinGroup.add(backBezel);

    // Embossed medallion faces
    const faceGeo = trackGeo(new THREE.CircleGeometry(1.81, 64));
    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = 0.175;
    coinGroup.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -0.175;
    coinGroup.add(backFace);

    // 60 milled coin edge notches via InstancedMesh
    const toothCount = 60;
    const toothGeo = trackGeo(new THREE.BoxGeometry(0.055, 0.08, 0.31));
    const toothMesh = new THREE.InstancedMesh(toothGeo, goldRimMat, toothCount);
    const tempMatrix = new THREE.Matrix4();
    const tempQuat = new THREE.Quaternion();
    const tempPos = new THREE.Vector3();
    const tempScale = new THREE.Vector3(1, 1, 1);
    const zAxis = new THREE.Vector3(0, 0, 1);

    for (let i = 0; i < toothCount; i++) {
      const theta = (i / toothCount) * Math.PI * 2;
      tempPos.set(Math.cos(theta) * 1.9, Math.sin(theta) * 1.9, 0);
      tempQuat.setFromAxisAngle(zAxis, theta);
      tempMatrix.compose(tempPos, tempQuat, tempScale);
      toothMesh.setMatrixAt(i, tempMatrix);
    }
    toothMesh.instanceMatrix.needsUpdate = true;
    toothMesh.computeBoundingSphere();
    coinGroup.add(toothMesh);

    // Sapphire optical halo collar around coin
    const haloRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.72,
      })
    );
    const innerGlowRingGeo = trackGeo(new THREE.TorusGeometry(2.08, 0.016, 12, 96));
    const innerGlowRing = new THREE.Mesh(innerGlowRingGeo, haloRingMat);
    coinGroup.add(innerGlowRing);

    // --- 2. Outer Concentric Astrolabe Gimbal Rings ---
    const ringOuterGroup = new THREE.Group();
    const ringMidGroup = new THREE.Group();
    heroAnchor.add(ringOuterGroup);
    heroAnchor.add(ringMidGroup);

    const anodizedMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x151d33,
        metalness: 0.9,
        roughness: 0.32,
      })
    );
    const iceLineMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.88,
      })
    );
    const blueLineMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.9,
      })
    );

    const midRingGeo = trackGeo(new THREE.TorusGeometry(2.68, 0.048, 16, 108));
    const midRing = new THREE.Mesh(midRingGeo, anodizedMat);
    const midAccentGeo = trackGeo(new THREE.TorusGeometry(2.74, 0.014, 10, 108));
    const midAccent = new THREE.Mesh(midAccentGeo, blueLineMat);
    ringMidGroup.add(midRing, midAccent);
    ringMidGroup.rotation.set(0.45, 0.3, 0);

    const outerRingGeo = trackGeo(new THREE.TorusGeometry(3.35, 0.036, 16, 120));
    const outerRing = new THREE.Mesh(outerRingGeo, anodizedMat);
    const outerAccentGeo = trackGeo(new THREE.TorusGeometry(3.41, 0.012, 10, 120));
    const outerAccent = new THREE.Mesh(outerAccentGeo, iceLineMat);
    ringOuterGroup.add(outerRing, outerAccent);
    ringOuterGroup.rotation.set(-0.62, 0.52, 0.18);

    // --- 3. Orbiting Blockchain Cube Nodes & Optical Links ---
    const nodeCount = 10;
    const nodeGroup = new THREE.Group();
    heroAnchor.add(nodeGroup);

    const blockGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2563eb,
        metalness: 0.25,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 0.82,
      })
    );
    const blockObsidianMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x161f38,
        metalness: 0.82,
        roughness: 0.26,
      })
    );
    const blockEdgeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.55,
      })
    );

    const nodeGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.38, 0.38));
    const nodeWireGeo = trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.44, 0.44, 0.44)));

    interface NodeOrbit {
      mesh: THREE.Group;
      radius: number;
      speed: number;
      phase: number;
      tiltY: number;
      bobAmp: number;
      pos: THREE.Vector3;
    }

    const orbits: NodeOrbit[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const sub = new THREE.Group();
      const core = new THREE.Mesh(nodeGeo, i % 2 === 0 ? blockGlassMat : blockObsidianMat);
      const wire = new THREE.LineSegments(nodeWireGeo, blockEdgeMat);
      sub.add(core, wire);
      nodeGroup.add(sub);

      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 3.15 + (i % 3) * 0.72;
      orbits.push({
        mesh: sub,
        radius,
        speed: (0.14 + (i % 4) * 0.045) * (i % 2 === 0 ? 1 : -1),
        phase: angle,
        tiltY: ((i % 5) - 2) * 0.58,
        bobAmp: 0.22 + (i % 3) * 0.14,
        pos: new THREE.Vector3(),
      });
    }

    // Dynamic line segments linking neighboring blockchain nodes
    const linkPairs: [number, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      linkPairs.push([i, (i + 1) % nodeCount]);
      if (i % 2 === 0) linkPairs.push([i, (i + 3) % nodeCount]);
    }
    const linkPositions = new Float32Array(linkPairs.length * 6);
    const linkGeo = trackGeo(new THREE.BufferGeometry());
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
    const linkMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.28,
      })
    );
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    nodeGroup.add(linkLines);

    // --- 4. Ambient Cosmic Particle Constellation ---
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const blueCol = new THREE.Color(0x60a5fa);
    const deepBlueCol = new THREE.Color(0x3b82f6);
    const whiteCol = new THREE.Color(0xffffff);

    for (let i = 0; i < starCount; i++) {
      const r = 4.5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 3;

      const pick = i % 3 === 0 ? blueCol : i % 3 === 1 ? deepBlueCol : whiteCol;
      starColors[i * 3] = pick.r;
      starColors[i * 3 + 1] = pick.g;
      starColors[i * 3 + 2] = pick.b;
    }

    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax targets (module-safe damped variables)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      const desktopNow = width >= 1024;
      heroAnchor.position.set(desktopNow ? 2.55 : 0, desktopNow ? 0.1 : -0.45, 0);
      heroAnchor.scale.setScalar(desktopNow ? 1.0 : 0.72);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation loop with software-WebGL afterDraw pacing
    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const updateScene = (dt: number) => {
      const motionScale = prefersReducedMotion ? 0 : 1;
      elapsed += dt * motionScale;

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.5, dt);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.5, dt);

      // Gentle luxury orbital motion + pointer tilt
      coinGroup.rotation.y = Math.sin(elapsed * 0.42) * 0.45 + pointerCurrent.x * 0.38;
      coinGroup.rotation.x = Math.cos(elapsed * 0.28) * 0.14 + pointerCurrent.y * 0.22;
      coinGroup.position.y = Math.sin(elapsed * 0.9) * 0.14;

      ringMidGroup.rotation.x = 0.45 + elapsed * 0.18;
      ringMidGroup.rotation.y = 0.3 + elapsed * 0.26;

      ringOuterGroup.rotation.x = -0.62 + elapsed * 0.11;
      ringOuterGroup.rotation.z = 0.18 - elapsed * 0.16;

      // Update orbiting blockchain nodes & dynamic optical lines
      const attr = linkGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < orbits.length; i++) {
        const o = orbits[i];
        const a = o.phase + elapsed * o.speed;
        o.pos.set(
          Math.cos(a) * o.radius,
          o.tiltY + Math.sin(elapsed * 0.8 + i) * o.bobAmp,
          Math.sin(a) * (o.radius * 0.56)
        );
        o.mesh.position.copy(o.pos);
        o.mesh.rotation.x = elapsed * 0.35 + i;
        o.mesh.rotation.y = elapsed * 0.48 + i * 0.6;
      }

      for (let p = 0; p < linkPairs.length; p++) {
        const [aIdx, bIdx] = linkPairs[p];
        const pA = orbits[aIdx].pos;
        const pB = orbits[bIdx].pos;
        const base = p * 6;
        linkPositions[base] = pA.x;
        linkPositions[base + 1] = pA.y;
        linkPositions[base + 2] = pA.z;
        linkPositions[base + 3] = pB.x;
        linkPositions[base + 4] = pB.y;
        linkPositions[base + 5] = pB.z;
      }
      attr.needsUpdate = true;

      stars.rotation.y = elapsed * 0.02 + pointerCurrent.x * 0.04;
      stars.rotation.x = pointerCurrent.y * 0.025;
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      updateScene(dt);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return; // Render one crisp frame when reduced motion is requested
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    // Initial render frame
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
