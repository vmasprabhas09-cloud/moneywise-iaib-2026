import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { EntryType, MoneyWiseScene3DProps } from '../../types/moneywise';

export interface SceneBuilderCallbacks {
  onHoverChange?: (hovering: boolean) => void;
  onVaultClick?: () => void;
}

export interface MoneyWiseSceneController {
  updateState: (props: MoneyWiseScene3DProps) => void;
  triggerImpulse: (type: EntryType) => void;
  triggerSpin: () => void;
  resetView: () => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

interface CoinSlot {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotZ: number;
  phase: number;
}

const TOTAL_COINS = 16;

// Deterministic stacked cluster coordinates inside the glass jar (radius < 0.70, base y = 0.22)
const COIN_SLOTS: CoinSlot[] = [
  // Layer 0 (5 coins)
  { x: 0.0, y: 0.23, z: 0.0, rotX: 0.02, rotZ: -0.02, phase: 0.0 },
  { x: -0.34, y: 0.23, z: 0.22, rotX: -0.03, rotZ: 0.04, phase: 0.4 },
  { x: 0.35, y: 0.23, z: 0.20, rotX: 0.04, rotZ: 0.02, phase: 0.8 },
  { x: -0.28, y: 0.23, z: -0.30, rotX: -0.02, rotZ: -0.03, phase: 1.2 },
  { x: 0.30, y: 0.23, z: -0.28, rotX: 0.03, rotZ: -0.04, phase: 1.6 },
  // Layer 1 (4 coins)
  { x: -0.18, y: 0.31, z: 0.14, rotX: 0.06, rotZ: -0.05, phase: 2.0 },
  { x: 0.20, y: 0.31, z: 0.10, rotX: -0.05, rotZ: 0.06, phase: 2.4 },
  { x: -0.14, y: 0.31, z: -0.20, rotX: 0.04, rotZ: 0.05, phase: 2.8 },
  { x: 0.18, y: 0.31, z: -0.18, rotX: -0.06, rotZ: -0.04, phase: 3.2 },
  // Layer 2 (4 coins)
  { x: 0.02, y: 0.40, z: 0.02, rotX: -0.04, rotZ: 0.05, phase: 3.6 },
  { x: -0.26, y: 0.42, z: -0.04, rotX: 0.09, rotZ: -0.08, phase: 4.0 },
  { x: 0.26, y: 0.42, z: -0.02, rotX: -0.08, rotZ: 0.07, phase: 4.4 },
  { x: 0.0, y: 0.43, z: 0.26, rotX: 0.10, rotZ: 0.03, phase: 4.8 },
  // Layer 3 (3 top celebratory coins)
  { x: -0.14, y: 0.52, z: -0.10, rotX: -0.07, rotZ: -0.08, phase: 5.2 },
  { x: 0.16, y: 0.53, z: 0.08, rotX: 0.08, rotZ: 0.09, phase: 5.6 },
  { x: 0.0, y: 0.62, z: 0.0, rotX: 0.02, rotZ: -0.02, phase: 6.0 },
];

const BUDGET_COLORS: Record<MoneyWiseScene3DProps['budgetStatus'], number> = {
  unset: 0x3b5bff, // Cobalt Blue when no budget cap set yet
  'on-track': 0xb8f26b, // Electric Mint
  caution: 0xffd84d, // Sunny Gold
  over: 0xff6b4a, // Coral Pop
};

const DEFAULT_CAMERA_POS = new THREE.Vector3(3.6, 3.05, 5.1);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.78, 0);

function computeVisibleCoinCount(progressPercent: number): number {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(progressPercent) ? progressPercent : 0));
  if (clamped <= 0) {
    return 0;
  }
  return Math.min(TOTAL_COINS, Math.max(1, Math.round((clamped / 100) * TOTAL_COINS)));
}

export function buildMoneyWiseScene(
  canvas: HTMLCanvasElement,
  callbacks: SceneBuilderCallbacks = {}
): MoneyWiseSceneController {
  // May throw if WebGL is unavailable; caller handles cleanly without console.error
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();

  const initialWidth = Math.max(canvas.clientWidth || 320, 1);
  const initialHeight = Math.max(canvas.clientHeight || 280, 1);
  renderer.setSize(initialWidth, initialHeight, false);

  const camera = new THREE.PerspectiveCamera(38, initialWidth / initialHeight, 0.1, 40);
  camera.position.copy(DEFAULT_CAMERA_POS);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(DEFAULT_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 4.0;
  controls.maxDistance = 9.2;
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.update();

  // Warm editorial studio lighting
  const ambientLight = new THREE.AmbientLight(0xfff9ee, 0.85);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xfffdf7, 0xe5dac4, 0.7);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff6e5, 1.45);
  keyLight.position.set(4.5, 7.2, 5.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1.5;
  keyLight.shadow.camera.far = 18;
  keyLight.shadow.camera.left = -4;
  keyLight.shadow.camera.right = 4;
  keyLight.shadow.camera.top = 4;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xc7d7ff, 0.65);
  rimLight.position.set(-4.5, 4.0, -3.5);
  scene.add(rimLight);

  // Desk plinth & editorial mat
  const deskGroup = new THREE.Group();
  scene.add(deskGroup);

  const deskBaseMat = new THREE.MeshStandardMaterial({
    color: 0xf1e8d7,
    roughness: 0.82,
    metalness: 0.04,
  });
  const deskBase = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.24, 4.2), deskBaseMat);
  deskBase.position.set(0, -0.12, 0);
  deskBase.receiveShadow = true;
  deskGroup.add(deskBase);

  const matOutlineMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.7,
    metalness: 0.05,
  });
  const matOutline = new THREE.Mesh(new THREE.BoxGeometry(5.32, 0.036, 3.36), matOutlineMat);
  matOutline.position.set(0, 0.018, 0);
  matOutline.receiveShadow = true;
  deskGroup.add(matOutline);

  const matSurfaceMat = new THREE.MeshStandardMaterial({
    color: 0xfbf8f1,
    roughness: 0.88,
    metalness: 0.02,
  });
  const matSurface = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.045, 3.24), matSurfaceMat);
  matSurface.position.set(0, 0.024, 0);
  matSurface.receiveShadow = true;
  deskGroup.add(matSurface);

  // Editorial Student Props: Notebook (left-back)
  const notebookGroup = new THREE.Group();
  notebookGroup.position.set(-1.68, 0.046, -0.45);
  notebookGroup.rotation.y = 0.22;
  deskGroup.add(notebookGroup);

  const pagesMat = new THREE.MeshStandardMaterial({ color: 0xfdfbf6, roughness: 0.9 });
  const pagesMesh = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.13, 1.42), pagesMat);
  pagesMesh.position.set(0.02, 0.085, 0);
  pagesMesh.castShadow = true;
  pagesMesh.receiveShadow = true;
  notebookGroup.add(pagesMesh);

  const coverMat = new THREE.MeshStandardMaterial({
    color: 0xffd84d,
    roughness: 0.55,
    metalness: 0.05,
  });
  const topCover = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.036, 1.48), coverMat);
  topCover.position.set(0, 0.165, 0);
  topCover.castShadow = true;
  topCover.receiveShadow = true;
  notebookGroup.add(topCover);

  const bottomCover = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.036, 1.48), coverMat);
  bottomCover.position.set(0, 0.018, 0);
  bottomCover.receiveShadow = true;
  notebookGroup.add(bottomCover);

  const spineMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.65 });
  const spineMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.185, 1.49), spineMat);
  spineMesh.position.set(-0.54, 0.092, 0);
  spineMesh.castShadow = true;
  notebookGroup.add(spineMesh);

  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xff6b4a, roughness: 0.6 });
  const ribbonMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.34), ribbonMat);
  ribbonMesh.position.set(0.18, 0.186, 0.68);
  notebookGroup.add(ribbonMesh);

  // Editorial Student Props: Stylized Cobalt Pencil
  const pencilGroup = new THREE.Group();
  pencilGroup.position.set(-1.38, 0.102, 0.88);
  pencilGroup.rotation.y = -0.36;
  deskGroup.add(pencilGroup);

  const pencilBodyMat = new THREE.MeshStandardMaterial({
    color: 0x3b5bff,
    roughness: 0.45,
    metalness: 0.1,
  });
  const pencilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.24, 6), pencilBodyMat);
  pencilBody.rotation.z = Math.PI / 2;
  pencilBody.castShadow = true;
  pencilGroup.add(pencilBody);

  const ferruleMat = new THREE.MeshStandardMaterial({
    color: 0xe5e7eb,
    roughness: 0.3,
    metalness: 0.75,
  });
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.12, 16), ferruleMat);
  ferrule.rotation.z = Math.PI / 2;
  ferrule.position.x = -0.68;
  pencilGroup.add(ferrule);

  const eraserMat = new THREE.MeshStandardMaterial({ color: 0xff6b4a, roughness: 0.7 });
  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.11, 16), eraserMat);
  eraser.rotation.z = Math.PI / 2;
  eraser.position.x = -0.79;
  pencilGroup.add(eraser);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0xf3d5b5, roughness: 0.75 });
  const woodTip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), woodMat);
  woodTip.rotation.z = -Math.PI / 2;
  woodTip.position.x = 0.71;
  woodTip.castShadow = true;
  pencilGroup.add(woodTip);

  const graphiteMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
  const graphiteTip = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.065, 6), graphiteMat);
  graphiteTip.rotation.z = -Math.PI / 2;
  graphiteTip.position.x = 0.80;
  pencilGroup.add(graphiteTip);

  // Editorial Student Props: Electric Mint Sticky Note Stack (right-back)
  const stickyGroup = new THREE.Group();
  stickyGroup.position.set(1.74, 0.046, -0.52);
  stickyGroup.rotation.y = -0.18;
  deskGroup.add(stickyGroup);

  const stickyMat = new THREE.MeshStandardMaterial({ color: 0xb8f26b, roughness: 0.75 });
  const stickyPad = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.085, 0.76), stickyMat);
  stickyPad.position.y = 0.042;
  stickyPad.castShadow = true;
  stickyPad.receiveShadow = true;
  stickyGroup.add(stickyPad);

  const stickyAccent = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.014, 0.06), spineMat);
  stickyAccent.position.set(-0.04, 0.088, -0.12);
  stickyGroup.add(stickyAccent);

  // Savings Jar / Vault (Interactive Centerpiece)
  const vaultGroup = new THREE.Group();
  vaultGroup.position.set(0.18, 0.046, 0.06);
  scene.add(vaultGroup);

  const interactiveMeshes: THREE.Object3D[] = [];

  // Jar dark-ink & brass pedestal
  const jarBaseMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.45,
    metalness: 0.25,
  });
  const jarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.98, 0.14, 40), jarBaseMat);
  jarBase.position.y = 0.07;
  jarBase.castShadow = true;
  jarBase.receiveShadow = true;
  vaultGroup.add(jarBase);
  interactiveMeshes.push(jarBase);

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.3,
    metalness: 0.7,
    emissive: 0x78350f,
    emissiveIntensity: 0.08,
  });
  const innerPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.87, 0.05, 40), brassMat);
  innerPedestal.position.y = 0.155;
  innerPedestal.receiveShadow = true;
  vaultGroup.add(innerPedestal);

  // Glass Jar cylinder
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f4ff,
    roughness: 0.12,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  const glassBody = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 1.56, 40, 1, true), glassMat);
  glassBody.position.y = 0.96;
  vaultGroup.add(glassBody);
  interactiveMeshes.push(glassBody);

  // Top rim
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.835, 0.048, 16, 44), jarBaseMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.74;
  topRim.castShadow = true;
  vaultGroup.add(topRim);

  // Lid with piggy coin slot
  const lidGroup = new THREE.Group();
  lidGroup.position.y = 1.81;
  vaultGroup.add(lidGroup);

  const lidMat = new THREE.MeshStandardMaterial({
    color: 0xffd84d,
    roughness: 0.34,
    metalness: 0.55,
    emissive: 0xd97706,
    emissiveIntensity: 0.1,
  });
  const lidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.78, 0.14, 36), lidMat);
  lidMesh.castShadow = true;
  lidGroup.add(lidMesh);
  interactiveMeshes.push(lidMesh);

  const coinSlot = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.032, 0.08), jarBaseMat);
  coinSlot.position.y = 0.075;
  lidGroup.add(coinSlot);

  // Celebratory Golden Crown & Lid Glow (shown when progressPercent >= 100)
  const crownGroup = new THREE.Group();
  crownGroup.position.y = 1.98;
  crownGroup.visible = false;
  vaultGroup.add(crownGroup);

  const crownMat = new THREE.MeshStandardMaterial({
    color: 0xffd84d,
    roughness: 0.22,
    metalness: 0.8,
    emissive: 0xfbbf24,
    emissiveIntensity: 0.45,
  });
  const crownBand = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 12, 32), crownMat);
  crownBand.rotation.x = Math.PI / 2;
  crownGroup.add(crownBand);

  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 4), crownMat);
    spike.position.set(Math.cos(angle) * 0.36, 0.1, Math.sin(angle) * 0.36);
    crownGroup.add(spike);
  }

  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xffd84d,
    transparent: true,
    opacity: 0.55,
  });
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.032, 12, 40), haloMat);
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.y = -0.05;
  crownGroup.add(haloRing);

  // Pool of 16 gleaming golden coins inside the jar
  const coinsGroup = new THREE.Group();
  vaultGroup.add(coinsGroup);

  const coinGeometry = new THREE.CylinderGeometry(0.23, 0.23, 0.064, 24);
  const coinMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd84d,
    roughness: 0.24,
    metalness: 0.78,
    emissive: 0xd97706,
    emissiveIntensity: 0.14,
  });

  const coinMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < TOTAL_COINS; i += 1) {
    const slot = COIN_SLOTS[i];
    const coin = new THREE.Mesh(coinGeometry, coinMaterial);
    coin.position.set(slot.x, slot.y, slot.z);
    coin.rotation.set(slot.rotX, 0, slot.rotZ);
    coin.castShadow = true;
    coin.receiveShadow = true;
    coin.visible = false;
    coinsGroup.add(coin);
    coinMeshes.push(coin);
    interactiveMeshes.push(coin);
  }

  // Floating Budget Status Ring around jar base
  const statusRingMat = new THREE.MeshStandardMaterial({
    color: BUDGET_COLORS['on-track'],
    roughness: 0.35,
    metalness: 0.25,
    emissive: BUDGET_COLORS['on-track'],
    emissiveIntensity: 0.35,
  });
  const statusRing = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.052, 16, 48), statusRingMat);
  statusRing.rotation.x = Math.PI / 2;
  statusRing.position.y = 0.24;
  vaultGroup.add(statusRing);

  // Impulse Ripple Ring (expands outward on transaction impulse)
  const rippleMat = new THREE.MeshBasicMaterial({
    color: 0xffd84d,
    transparent: true,
    opacity: 0,
  });
  const rippleRing = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.036, 12, 48), rippleMat);
  rippleRing.rotation.x = Math.PI / 2;
  rippleRing.position.y = 0.14;
  rippleRing.visible = false;
  vaultGroup.add(rippleRing);

  // Animation & interaction state
  let currentProgress = 0;
  let visibleCoins = 0;
  let targetStatusColor = new THREE.Color(BUDGET_COLORS['on-track']);
  let isHovering = false;
  let bounceVelocity = 0;
  let bounceOffset = 0;
  let spinVelocity = 0;
  let coinDropBoost = 0;
  let rippleProgress = -1; // -1 = inactive, 0..1 = expanding
  let elapsed = 0;
  let rafId = 0;
  let lastTime = performance.now();
  let disposed = false;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-99, -99);
  let pointerDownPos: { x: number; y: number } | null = null;

  function setHoverState(next: boolean): void {
    if (isHovering === next) return;
    isHovering = next;
    canvas.style.cursor = next ? 'pointer' : 'grab';
    callbacks.onHoverChange?.(next);
  }

  function updatePointerCoords(event: PointerEvent): void {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function checkHover(): boolean {
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    return hits.length > 0;
  }

  function handlePointerMove(event: PointerEvent): void {
    updatePointerCoords(event);
    setHoverState(checkHover());
  }

  function handlePointerLeave(): void {
    pointer.set(-99, -99);
    pointerDownPos = null;
    setHoverState(false);
  }

  function handlePointerDown(event: PointerEvent): void {
    pointerDownPos = { x: event.clientX, y: event.clientY };
  }

  function triggerBounceAndSpin(spinBoost: number, bounceBoost: number): void {
    bounceVelocity = Math.max(bounceVelocity, bounceBoost);
    spinVelocity = Math.max(spinVelocity, spinBoost);
  }

  function handlePointerUp(event: PointerEvent): void {
    if (!pointerDownPos) return;
    const dx = event.clientX - pointerDownPos.x;
    const dy = event.clientY - pointerDownPos.y;
    pointerDownPos = null;
    if (Math.hypot(dx, dy) > 6) {
      return; // User dragged to orbit
    }
    updatePointerCoords(event);
    if (checkHover()) {
      triggerBounceAndSpin(5.2, 2.4);
      callbacks.onVaultClick?.();
    }
  }

  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerleave', handlePointerLeave);
  canvas.addEventListener('pointerdown', handlePointerDown);
  canvas.addEventListener('pointerup', handlePointerUp);

  function updateState(props: MoneyWiseScene3DProps): void {
    const safeProgress = Math.max(0, Math.min(100, Number.isFinite(props.progressPercent) ? props.progressPercent : 0));
    currentProgress = safeProgress;
    visibleCoins = computeVisibleCoinCount(safeProgress);

    for (let i = 0; i < TOTAL_COINS; i += 1) {
      coinMeshes[i].visible = i < visibleCoins;
    }

    crownGroup.visible = safeProgress >= 100;
    targetStatusColor.setHex(BUDGET_COLORS[props.budgetStatus] ?? BUDGET_COLORS.unset);
  }

  function triggerImpulse(type: EntryType): void {
    if (type === 'in') {
      coinDropBoost = 1.0;
      triggerBounceAndSpin(4.4, 2.6);
      rippleMat.color.setHex(0xffd84d);
      rippleProgress = 0;
      rippleRing.visible = true;
    } else {
      bounceVelocity = Math.max(bounceVelocity, 1.4);
      rippleMat.color.setHex(0xff6b4a);
      rippleProgress = 0;
      rippleRing.visible = true;
    }
  }

  function triggerSpin(): void {
    coinDropBoost = 0.85;
    triggerBounceAndSpin(7.2, 2.8);
  }

  function resetView(): void {
    camera.position.copy(DEFAULT_CAMERA_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
    vaultGroup.rotation.y = 0;
    spinVelocity = 0;
  }

  function resize(width: number, height: number): void {
    if (disposed) return;
    const safeW = Math.max(Math.floor(width), 1);
    const safeH = Math.max(Math.floor(height), 1);
    camera.aspect = safeW / safeH;
    camera.updateProjectionMatrix();
    renderer.setSize(safeW, safeH, false);
  }

  function animate(now: number): void {
    if (disposed) return;
    rafId = window.requestAnimationFrame(animate);

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    // Smooth status ring color transition + gentle float
    statusRingMat.color.lerp(targetStatusColor, Math.min(1, dt * 6));
    statusRingMat.emissive.lerp(targetStatusColor, Math.min(1, dt * 6));
    statusRing.position.y = 0.24 + Math.sin(elapsed * 2.2) * 0.032;

    // Hover glow highlight on lid & coins
    const targetCoinEmissive = isHovering ? 0.34 : currentProgress >= 100 ? 0.26 : 0.14;
    coinMaterial.emissiveIntensity += (targetCoinEmissive - coinMaterial.emissiveIntensity) * Math.min(1, dt * 8);

    const targetLidEmissive = isHovering ? 0.32 : currentProgress >= 100 ? 0.28 : 0.1;
    lidMat.emissiveIntensity += (targetLidEmissive - lidMat.emissiveIntensity) * Math.min(1, dt * 8);

    const targetGlassOpacity = isHovering ? 0.36 : 0.28;
    glassMat.opacity += (targetGlassOpacity - glassMat.opacity) * Math.min(1, dt * 8);

    // Tactile bounce spring & spin decay
    if (bounceVelocity !== 0 || bounceOffset !== 0) {
      bounceOffset += bounceVelocity * dt;
      bounceVelocity -= 18.0 * dt;
      if (bounceOffset <= 0) {
        bounceOffset = 0;
        bounceVelocity = 0;
      }
    }
    vaultGroup.position.y = 0.046 + bounceOffset;

    if (spinVelocity > 0.01) {
      vaultGroup.rotation.y += spinVelocity * dt;
      spinVelocity *= Math.exp(-3.4 * dt);
    } else {
      spinVelocity = 0;
      // Gentle idle sway
      vaultGroup.rotation.y += Math.sin(elapsed * 0.5) * 0.0008;
    }

    // Coin drop & subtle shimmer animation
    if (coinDropBoost > 0.005) {
      coinDropBoost *= Math.exp(-4.2 * dt);
    } else {
      coinDropBoost = 0;
    }
    for (let i = 0; i < visibleCoins; i += 1) {
      const slot = COIN_SLOTS[i];
      const dropLift = coinDropBoost * (0.12 + (i % 4) * 0.06) * Math.abs(Math.sin(elapsed * 10 + slot.phase));
      const idleFloat = Math.sin(elapsed * 2.0 + slot.phase) * 0.005;
      coinMeshes[i].position.y = slot.y + dropLift + idleFloat;
      coinMeshes[i].rotation.y = elapsed * 0.4 + slot.phase;
    }

    // Celebratory crown gentle hover & spin
    if (crownGroup.visible) {
      crownGroup.rotation.y = elapsed * 0.9;
      crownGroup.position.y = 2.0 + Math.sin(elapsed * 2.8) * 0.04;
      haloMat.opacity = 0.4 + Math.sin(elapsed * 3.6) * 0.2;
    }

    // Impulse ripple ring expansion
    if (rippleProgress >= 0) {
      rippleProgress += dt * 1.35;
      if (rippleProgress >= 1) {
        rippleProgress = -1;
        rippleRing.visible = false;
        rippleRing.scale.setScalar(1);
        rippleMat.opacity = 0;
      } else {
        const scale = 1 + rippleProgress * 0.95;
        rippleRing.scale.setScalar(scale);
        rippleMat.opacity = (1 - rippleProgress) * 0.85;
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  rafId = window.requestAnimationFrame(animate);

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    window.cancelAnimationFrame(rafId);

    canvas.removeEventListener('pointermove', handlePointerMove);
    canvas.removeEventListener('pointerleave', handlePointerLeave);
    canvas.removeEventListener('pointerdown', handlePointerDown);
    canvas.removeEventListener('pointerup', handlePointerUp);

    controls.dispose();

    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();

    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        geometries.add(obj.geometry);
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => materials.add(m));
        } else {
          materials.add(obj.material);
        }
      }
    });

    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());

    renderer.dispose();
  }

  return {
    updateState,
    triggerImpulse,
    triggerSpin,
    resetView,
    resize,
    dispose,
  };
}
