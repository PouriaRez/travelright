import * as THREE from 'three';

export type EarthOrbitPalette = {
  ocean: string;
  land: string;
  landShadow: string;
  atmosphere: string;
  orbit: string;
  fuselage: string;
  wing: string;
  accent: string;
};

export const LIGHT_PALETTE: EarthOrbitPalette = {
  ocean: '#d7e7f6',
  land: '#8eacc8',
  landShadow: '#7b9bb8',
  atmosphere: '#7c3aed',
  orbit: '#7c3aed',
  fuselage: '#3f3f46',
  wing: '#6d28d9',
  accent: '#a78bfa',
};

export const DARK_PALETTE: EarthOrbitPalette = {
  ocean: '#1b2a3c',
  land: '#4a6178',
  landShadow: '#3a4e62',
  atmosphere: '#c4b5fd',
  orbit: '#c4b5fd',
  fuselage: '#e4e4e7',
  wing: '#a78bfa',
  accent: '#ddd6fe',
};

const EARTH_RADIUS = 1;
const ORBIT_RADIUS = 1.58;
const EARTH_SPIN_SECONDS = 45;
const PLANE_ORBIT_SECONDS = 16;
const STILL_EARTH_Y = 2.35;
const STILL_PLANE_ANGLE = 1.15;

type LonLat = readonly [number, number];

const CONTINENTS: LonLat[][] = [
  // North America
  [
    [-168, 66],
    [-166, 54],
    [-153, 58],
    [-140, 60],
    [-130, 54],
    [-125, 49],
    [-124, 40],
    [-120, 34],
    [-117, 32],
    [-110, 24],
    [-97, 16],
    [-87, 13],
    [-81, 8],
    [-80, 9],
    [-81, 25],
    [-80, 32],
    [-76, 35],
    [-74, 40],
    [-70, 42],
    [-67, 45],
    [-60, 47],
    [-56, 52],
    [-64, 60],
    [-78, 62],
    [-80, 73],
    [-90, 74],
    [-100, 73],
    [-120, 74],
    [-140, 70],
    [-156, 71],
    [-168, 66],
  ],
  // Greenland
  [
    [-73, 78],
    [-68, 76],
    [-60, 75],
    [-50, 70],
    [-43, 60],
    [-50, 61],
    [-55, 65],
    [-68, 70],
    [-73, 76],
    [-73, 78],
  ],
  // South America
  [
    [-81, 8],
    [-77, 7],
    [-75, 10],
    [-72, 12],
    [-62, 10],
    [-60, 8],
    [-50, 0],
    [-35, -5],
    [-35, -8],
    [-39, -15],
    [-40, -22],
    [-48, -28],
    [-52, -33],
    [-58, -38],
    [-65, -45],
    [-68, -52],
    [-75, -52],
    [-74, -45],
    [-73, -40],
    [-72, -30],
    [-71, -18],
    [-76, -14],
    [-79, -6],
    [-80, -2],
    [-81, 8],
  ],
  // Africa
  [
    [-17, 21],
    [-16, 15],
    [-17, 12],
    [-13, 8],
    [-8, 5],
    [-5, 5],
    [5, 4],
    [9, 4],
    [10, 2],
    [9, -1],
    [12, -6],
    [13, -12],
    [12, -17],
    [14, -22],
    [18, -34],
    [20, -35],
    [26, -34],
    [32, -29],
    [33, -26],
    [35, -20],
    [40, -15],
    [43, -12],
    [48, -16],
    [50, -12],
    [43, -2],
    [41, 2],
    [43, 11],
    [51, 12],
    [43, 12],
    [39, 15],
    [32, 31],
    [25, 32],
    [20, 32],
    [10, 33],
    [10, 37],
    [3, 37],
    [-2, 35],
    [-6, 35],
    [-9, 31],
    [-13, 27],
    [-17, 21],
  ],
  // Europe
  [
    [-10, 36],
    [-9, 39],
    [-9, 43],
    [-8, 44],
    [-2, 43],
    [3, 42],
    [3, 40],
    [-5, 36],
    [0, 38],
    [3, 42],
    [8, 44],
    [10, 44],
    [14, 41],
    [18, 40],
    [20, 39],
    [24, 38],
    [26, 41],
    [28, 41],
    [29, 41],
    [28, 45],
    [30, 46],
    [28, 48],
    [24, 49],
    [22, 55],
    [21, 56],
    [24, 60],
    [22, 63],
    [25, 65],
    [28, 71],
    [25, 71],
    [20, 70],
    [16, 69],
    [12, 66],
    [10, 64],
    [5, 62],
    [5, 59],
    [8, 58],
    [10, 54],
    [8, 54],
    [4, 52],
    [2, 51],
    [-2, 51],
    [-5, 50],
    [-5, 52],
    [-3, 53],
    [-5, 55],
    [-6, 56],
    [-5, 58],
    [-3, 59],
    [-10, 36],
  ],
  // Asia
  [
    [28, 41],
    [32, 36],
    [36, 36],
    [36, 32],
    [35, 28],
    [43, 13],
    [48, 14],
    [52, 17],
    [57, 23],
    [59, 25],
    [62, 25],
    [67, 24],
    [70, 21],
    [73, 16],
    [77, 8],
    [80, 10],
    [80, 15],
    [87, 21],
    [90, 22],
    [92, 21],
    [94, 16],
    [98, 8],
    [100, 6],
    [102, 2],
    [104, 1],
    [109, 14],
    [109, 20],
    [107, 21],
    [109, 13],
    [105, 10],
    [109, 11],
    [109, 16],
    [108, 21],
    [117, 23],
    [120, 22],
    [122, 30],
    [122, 37],
    [126, 35],
    [128, 35],
    [129, 37],
    [128, 42],
    [131, 43],
    [135, 45],
    [140, 48],
    [142, 47],
    [142, 53],
    [143, 59],
    [156, 61],
    [163, 66],
    [170, 66],
    [180, 65],
    [180, 70],
    [160, 70],
    [140, 73],
    [110, 76],
    [90, 75],
    [70, 73],
    [60, 70],
    [50, 70],
    [44, 66],
    [40, 66],
    [32, 70],
    [28, 71],
    [28, 60],
    [30, 60],
    [28, 56],
    [24, 55],
    [28, 48],
    [30, 46],
    [28, 41],
  ],
  // Australia
  [
    [113, -22],
    [114, -28],
    [115, -34],
    [118, -35],
    [123, -34],
    [129, -32],
    [135, -34],
    [137, -35],
    [140, -38],
    [147, -38],
    [150, -37],
    [153, -28],
    [153, -25],
    [146, -19],
    [145, -15],
    [142, -11],
    [136, -12],
    [132, -12],
    [129, -14],
    [125, -14],
    [122, -18],
    [114, -20],
    [113, -22],
  ],
  // Antarctica band
  [
    [-180, -72],
    [-180, -90],
    [180, -90],
    [180, -72],
    [150, -70],
    [120, -66],
    [90, -68],
    [60, -70],
    [30, -69],
    [0, -70],
    [-30, -72],
    [-60, -68],
    [-90, -72],
    [-120, -74],
    [-150, -75],
    [-180, -72],
  ],
];

function lonLatToXY(
  lon: number,
  lat: number,
  width: number,
  height: number,
): [number, number] {
  return [((lon + 180) / 360) * width, ((90 - lat) / 180) * height];
}

function drawContinents(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  fill: string,
) {
  ctx.fillStyle = fill;
  for (const continent of CONTINENTS) {
    ctx.beginPath();
    continent.forEach(([lon, lat], index) => {
      const [x, y] = lonLatToXY(lon, lat, width, height);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
  }
}

export function createEarthTexture(palette: EarthOrbitPalette): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not create Earth texture canvas');
  }

  ctx.fillStyle = palette.ocean;
  ctx.fillRect(0, 0, width, height);
  drawContinents(ctx, width, height, palette.landShadow);
  ctx.save();
  ctx.translate(-2, -2);
  drawContinents(ctx, width, height, palette.land);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createAtmosphereMaterial(color: string) {
  return new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(color) },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.4);
        gl_FragColor = vec4(glowColor, 1.0) * intensity;
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

function createPlaneMesh(palette: EarthOrbitPalette) {
  const plane = new THREE.Group();

  const fuselageMat = new THREE.MeshStandardMaterial({
    color: palette.fuselage,
    roughness: 0.45,
    metalness: 0.15,
  });
  const wingMat = new THREE.MeshStandardMaterial({
    color: palette.wing,
    roughness: 0.4,
    metalness: 0.1,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: palette.accent,
    roughness: 0.35,
    metalness: 0.2,
  });

  const fuselage = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.038, 0.2, 6, 12),
    fuselageMat,
  );
  fuselage.rotation.z = Math.PI / 2;
  plane.add(fuselage);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.08, 12), fuselageMat);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = 0.17;
  plane.add(nose);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.01, 0.34), wingMat);
  wing.position.set(0.01, 0, 0);
  plane.add(wing);

  const tailWing = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.008, 0.13),
    wingMat,
  );
  tailWing.position.set(-0.12, 0.012, 0);
  plane.add(tailWing);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.065, 0.01), accentMat);
  fin.position.set(-0.12, 0.04, 0);
  plane.add(fin);

  plane.userData.materials = { fuselageMat, wingMat, accentMat };
  return plane;
}

function orientPlane(plane: THREE.Group, angle: number) {
  const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
  const position = plane.position.clone();
  const target = position.clone().add(tangent);
  plane.up.set(0, 1, 0);
  plane.lookAt(target);
  plane.rotateY(Math.PI / 2);
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}

export type EarthOrbitHandle = {
  setPalette: (palette: EarthOrbitPalette) => void;
  setReducedMotion: (reduced: boolean) => void;
  setActive: (active: boolean) => void;
  resize: () => void;
  dispose: () => void;
};

export function mountEarthOrbit(
  container: HTMLElement,
  initialPalette: EarthOrbitPalette,
  reducedMotion: boolean,
): EarthOrbitHandle {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 20);
  camera.position.set(0, 0.18, 4.15);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.tabIndex = -1;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.pointerEvents = 'none';
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 1.15);
  const key = new THREE.DirectionalLight(0xffffff, 0.7);
  key.position.set(2.4, 1.6, 3.2);
  const fill = new THREE.DirectionalLight(0xffffff, 0.28);
  fill.position.set(-2.2, -0.4, 1.4);
  scene.add(ambient, key, fill);

  const earthTilt = new THREE.Group();
  earthTilt.rotation.z = THREE.MathUtils.degToRad(23.5);
  scene.add(earthTilt);

  let earthTexture = createEarthTexture(initialPalette);
  const earthMaterial = new THREE.MeshStandardMaterial({
    map: earthTexture,
    roughness: 0.78,
    metalness: 0.04,
  });
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS, 64, 64),
    earthMaterial,
  );
  earthTilt.add(earth);

  const atmosphereMaterial = createAtmosphereMaterial(initialPalette.atmosphere);
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS * 1.16, 48, 48),
    atmosphereMaterial,
  );
  scene.add(atmosphere);

  const orbitGroup = new THREE.Group();
  orbitGroup.rotation.x = 0.42;
  orbitGroup.rotation.z = 0.18;
  scene.add(orbitGroup);

  const orbitMaterial = new THREE.LineBasicMaterial({
    color: initialPalette.orbit,
    transparent: true,
    opacity: 0.34,
  });
  const orbitPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 128; i += 1) {
    const t = (i / 128) * Math.PI * 2;
    orbitPoints.push(
      new THREE.Vector3(Math.cos(t) * ORBIT_RADIUS, 0, Math.sin(t) * ORBIT_RADIUS),
    );
  }
  const orbitLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(orbitPoints),
    orbitMaterial,
  );
  orbitGroup.add(orbitLine);

  const plane = createPlaneMesh(initialPalette);
  orbitGroup.add(plane);

  let palette = initialPalette;
  let motionReduced = reducedMotion;
  let active = true;
  let earthAngle = reducedMotion ? STILL_EARTH_Y : 2.35;
  let planeAngle = reducedMotion ? STILL_PLANE_ANGLE : 0.35;
  let frameId = 0;
  let lastTime = 0;
  const worldPos = new THREE.Vector3();

  const placePlane = (angle: number) => {
    plane.position.set(
      Math.cos(angle) * ORBIT_RADIUS,
      0,
      Math.sin(angle) * ORBIT_RADIUS,
    );
    orientPlane(plane, angle);
    plane.getWorldPosition(worldPos);
    const depth = THREE.MathUtils.clamp((worldPos.z + ORBIT_RADIUS) / (ORBIT_RADIUS * 2), 0, 1);
    const scale = 0.9 + depth * 0.28;
    plane.scale.setScalar(scale);
  };

  const applyStillPose = () => {
    earthAngle = STILL_EARTH_Y;
    planeAngle = STILL_PLANE_ANGLE;
    earth.rotation.y = earthAngle;
    placePlane(planeAngle);
  };

  const renderFrame = () => {
    earth.rotation.y = earthAngle;
    placePlane(planeAngle);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderFrame();
  };

  const stopLoop = () => {
    if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!motionReduced) {
      earthAngle += ((Math.PI * 2) / EARTH_SPIN_SECONDS) * dt;
      planeAngle += ((Math.PI * 2) / PLANE_ORBIT_SECONDS) * dt;
    }
    renderFrame();
  };

  const startLoop = () => {
    if (frameId || motionReduced || !active) return;
    lastTime = performance.now();
    frameId = requestAnimationFrame(tick);
  };

  const syncPlayback = () => {
    if (motionReduced) {
      stopLoop();
      applyStillPose();
      renderFrame();
      return;
    }
    if (active) startLoop();
    else {
      stopLoop();
      renderFrame();
    }
  };

  const setPalette = (next: EarthOrbitPalette) => {
    palette = next;
    earthTexture.dispose();
    earthTexture = createEarthTexture(palette);
    earthMaterial.map = earthTexture;
    earthMaterial.needsUpdate = true;
    atmosphereMaterial.uniforms.glowColor.value.set(palette.atmosphere);
    orbitMaterial.color.set(palette.orbit);
    const materials = plane.userData.materials as {
      fuselageMat: THREE.MeshStandardMaterial;
      wingMat: THREE.MeshStandardMaterial;
      accentMat: THREE.MeshStandardMaterial;
    };
    materials.fuselageMat.color.set(palette.fuselage);
    materials.wingMat.color.set(palette.wing);
    materials.accentMat.color.set(palette.accent);
    renderFrame();
  };

  resize();
  if (motionReduced) applyStillPose();
  else {
    earth.rotation.y = earthAngle;
    placePlane(planeAngle);
  }
  renderFrame();
  syncPlayback();

  return {
    setPalette,
    setReducedMotion: (reduced: boolean) => {
      motionReduced = reduced;
      syncPlayback();
    },
    setActive: (nextActive: boolean) => {
      active = nextActive;
      syncPlayback();
    },
    resize,
    dispose: () => {
      stopLoop();
      earthTexture.dispose();
      earthMaterial.dispose();
      earth.geometry.dispose();
      atmosphere.geometry.dispose();
      atmosphereMaterial.dispose();
      orbitLine.geometry.dispose();
      orbitMaterial.dispose();
      plane.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          const material = child.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
