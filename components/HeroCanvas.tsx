"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme, type ThemeMode } from "@/components/ThemeProvider";

export const FORMATIONS = [
  "TORUS_KNOT",
  "NEURAL_SPHERE",
  "HYPER_GRID",
] as const;

export type FormationName = (typeof FORMATIONS)[number];

interface HeroCanvasProps {
  formationIndex: number;
  shockwaveSignal: number;
  mouseNorm: { x: number; y: number; active: boolean };
  onCanvasClick?: () => void;
}

const PARTICLE_COUNT = 6500;

const THEME_PALETTES: Record<
  ThemeMode,
  {
    primary: string;
    secondary: string;
    core: string;
    isLight: number;
  }
> = {
  dark: {
    primary: "#F59E0B",
    secondary: "#EA580C",
    core: "#FFF7E6",
    isLight: 0,
  },
  light: {
    primary: "#FF3B00",
    secondary: "#09090B",
    core: "#09090B",
    isLight: 1,
  },
  blueprint: {
    primary: "#00F0FF",
    secondary: "#FFFFFF",
    core: "#E0F7FF",
    isLight: 0,
  },
};

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPosCurrent;
  attribute vec3 aPosTarget;
  attribute float aRandom;

  uniform float uTime;
  uniform float uMorphProgress;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uMouseActive;
  uniform float uShockwave;

  varying float vDisplacement;
  varying float vRandom;

  void main() {
    float t = clamp(uMorphProgress, 0.0, 1.0);
    float ease = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;

    vec3 pos = mix(aPosCurrent, aPosTarget, ease);

    float phase = uTime * 0.65 + aRandom * 6.28318;
    vec3 breath = vec3(
      sin(pos.y * 1.4 + phase) * 0.055,
      cos(pos.z * 1.4 + phase * 1.1) * 0.055,
      sin(pos.x * 1.4 - phase * 0.9) * 0.055
    );
    pos += breath;

    float disp = 0.0;
    if (uMouseActive > 0.5) {
      vec3 toParticle = pos - uMouse;
      float dist = length(toParticle);
      float radius = 1.75;
      if (dist < radius && dist > 0.001) {
        float force = pow(1.0 - dist / radius, 2.0);
        vec3 dir = normalize(toParticle);
        vec3 swirl = cross(dir, vec3(0.0, 0.0, 1.0));
        pos += dir * force * 0.68 + swirl * force * 0.48;
        disp += force * 1.15;
      }
    }

    if (uShockwave > 0.0 && uShockwave < 1.0) {
      float ringRadius = uShockwave * 4.5;
      float distFromOrigin = length(pos);
      float band = exp(-pow((distFromOrigin - ringRadius) * 2.4, 2.0));
      float wave = band * (1.0 - uShockwave);
      vec3 outDir = distFromOrigin > 0.001 ? normalize(pos) : vec3(0.0, 1.0, 0.0);
      pos += outDir * wave * 0.72;
      disp += wave * 1.4;
    }

    vDisplacement = clamp(disp + length(breath) * 2.2, 0.0, 1.0);
    vRandom = aRandom;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Bold, dense particle sizing
    float baseSize = mix(24.0, 38.0, aRandom);
    gl_PointSize = (baseSize + disp * 18.0) * uPixelRatio * (1.0 / -mvPosition.z);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uCoreColor;
  uniform float uIsLight;

  varying float vDisplacement;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float halo = pow(1.0 - d * 2.0, 1.85);
    float core = smoothstep(0.24, 0.0, d);

    vec3 baseColor = mix(uPrimaryColor, uSecondaryColor, clamp(vDisplacement * 0.8 + vRandom * 0.25, 0.0, 1.0));
    vec3 finalColor = mix(baseColor, uCoreColor, core * (0.7 + vDisplacement * 0.3));

    float alpha = halo * (uIsLight > 0.5 ? 0.82 : (0.78 + vDisplacement * 0.22));
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function buildFormations(count: number): [Float32Array, Float32Array, Float32Array] {
  const torusKnot = new Float32Array(count * 3);
  const sphere = new Float32Array(count * 3);
  const hyperGrid = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const gridSide = Math.ceil(Math.sqrt(count));

  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    const isAmbient = i > count * 0.86;

    if (isAmbient) {
      const angle = Math.random() * Math.PI * 2;
      const rad = 2.6 + Math.random() * 2.8;
      torusKnot[idx] = Math.cos(angle) * rad;
      torusKnot[idx + 1] = (Math.random() - 0.5) * 3.8;
      torusKnot[idx + 2] = Math.sin(angle) * rad - 0.8;
    } else {
      const u = (i / (count * 0.86)) * Math.PI * 2;
      const p = 3;
      const q = 4;
      const r = 1.25 + 0.48 * Math.cos(q * u);
      const jitter = (Math.random() - 0.5) * 0.26;
      const jitterY = (Math.random() - 0.5) * 0.26;
      const jitterZ = (Math.random() - 0.5) * 0.26;

      torusKnot[idx] = r * Math.cos(p * u) + jitter;
      torusKnot[idx + 1] = r * Math.sin(p * u) + jitterY;
      torusKnot[idx + 2] = 0.55 * Math.sin(q * u) + jitterZ;
    }

    if (isAmbient) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 2.2;
      sphere[idx] = r * Math.sin(phi) * Math.cos(theta);
      sphere[idx + 1] = r * Math.sin(phi) * Math.sin(theta);
      sphere[idx + 2] = r * Math.cos(phi);
    } else {
      const n = count * 0.86;
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellRadius = 1.72 + (i % 3 === 0 ? 0.14 : -0.06);

      sphere[idx] = Math.cos(theta) * radiusAtY * shellRadius;
      sphere[idx + 1] = y * shellRadius;
      sphere[idx + 2] = Math.sin(theta) * radiusAtY * shellRadius;
    }

    const gx = (i % gridSide) / gridSide - 0.5;
    const gz = Math.floor(i / gridSide) / gridSide - 0.5;
    const x = gx * 4.2;
    const z = gz * 4.2;
    const saddle = (x * x - z * z) * 0.24;
    const twist = 0.45 * Math.sin(x * 1.3) * Math.cos(z * 1.3);

    hyperGrid[idx] = x;
    hyperGrid[idx + 1] = saddle + twist;
    hyperGrid[idx + 2] = z * 0.85;
  }

  return [torusKnot, sphere, hyperGrid];
}

/**
 * Full-bleed Three.js GLSL particle morphing engine with nested rotating wireframe core
 * and automatic 3-theme color adaptation.
 */
export function HeroCanvas({
  formationIndex,
  shockwaveSignal,
  mouseNorm,
  onCanvasClick,
}: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  const mouseRef = useRef(mouseNorm);
  mouseRef.current = mouseNorm;

  const targetFormationRef = useRef(formationIndex);
  const morphStateRef = useRef({
    currentIdx: 0,
    targetIdx: 0,
    progress: 1,
    shockwave: 0,
  });

  useEffect(() => {
    targetFormationRef.current = formationIndex % FORMATIONS.length;
  }, [formationIndex]);

  useEffect(() => {
    if (shockwaveSignal > 0) {
      morphStateRef.current.shockwave = 0.001;
    }
  }, [shockwaveSignal]);

  // Live theme color sync without recreating WebGL context
  useEffect(() => {
    const palette = THEME_PALETTES[theme];
    const mat = materialRef.current;

    if (mat) {
      mat.uniforms.uPrimaryColor.value.set(palette.primary);
      mat.uniforms.uSecondaryColor.value.set(palette.secondary);
      mat.uniforms.uCoreColor.value.set(palette.core);
      mat.uniforms.uIsLight.value = palette.isLight;
      mat.blending =
        theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending;
      mat.needsUpdate = true;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.z = 5.6;

    const formations = buildFormations(PARTICLE_COUNT);
    const randoms = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      randoms[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    const currentAttr = new THREE.BufferAttribute(
      new Float32Array(formations[0]),
      3
    );
    const targetAttr = new THREE.BufferAttribute(
      new Float32Array(formations[0]),
      3
    );

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(formations[0]), 3)
    );
    geometry.setAttribute("aPosCurrent", currentAttr);
    geometry.setAttribute("aPosTarget", targetAttr);
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));

    const initialPalette = THEME_PALETTES[themeRef.current];
    const uniforms = {
      uTime: { value: 0 },
      uMorphProgress: { value: 1 },
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector3(0, 0, 0) },
      uMouseActive: { value: 0 },
      uShockwave: { value: 0 },
      uPrimaryColor: { value: new THREE.Color(initialPalette.primary) },
      uSecondaryColor: { value: new THREE.Color(initialPalette.secondary) },
      uCoreColor: { value: new THREE.Color(initialPalette.core) },
      uIsLight: { value: initialPalette.isLight },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending:
        themeRef.current === "light"
          ? THREE.NormalBlending
          : THREE.AdditiveBlending,
    });
    materialRef.current = material;

    const points = new THREE.Points(geometry, material);

    const updatePositionOffset = () => {
      const isDesktop = window.innerWidth >= 768;
      points.position.x = isDesktop ? 1.6 : 0;
      points.position.y = isDesktop ? 0 : -0.35;
      camera.position.z = isDesktop ? 5.6 : 6.8;
    };
    updatePositionOffset();
    scene.add(points);

    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    const targetPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const worldHit = new THREE.Vector3();
    const inverseMatrix = new THREE.Matrix4();

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      const nextRatio = Math.min(window.devicePixelRatio || 1, 2);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextRatio);
      renderer.setSize(width, height);
      uniforms.uPixelRatio.value = nextRatio;
      updatePositionOffset();
    };

    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value += delta;

      const state = morphStateRef.current;
      if (state.targetIdx !== targetFormationRef.current) {
        const prevArr = currentAttr.array as Float32Array;
        const targetArr = targetAttr.array as Float32Array;
        prevArr.set(targetArr);
        currentAttr.needsUpdate = true;

        state.currentIdx = state.targetIdx;
        state.targetIdx = targetFormationRef.current;
        targetArr.set(formations[state.targetIdx]);
        targetAttr.needsUpdate = true;

        state.progress = 0;
      }

      if (state.progress < 1) {
        state.progress = Math.min(1, state.progress + delta * 0.95);
        uniforms.uMorphProgress.value = state.progress;
      }

      if (state.shockwave > 0) {
        state.shockwave += delta * 1.15;
        if (state.shockwave >= 1) {
          state.shockwave = 0;
        }
        uniforms.uShockwave.value = state.shockwave;
      }

      // Rotate particle cloud
      points.rotation.y += delta * 0.14;
      points.rotation.x = Math.sin(uniforms.uTime.value * 0.25) * 0.12;
      points.updateMatrixWorld();

      const m = mouseRef.current;
      if (m.active) {
        pointerVec.set(m.x, m.y);
        raycaster.setFromCamera(pointerVec, camera);
        if (raycaster.ray.intersectPlane(targetPlane, worldHit)) {
          inverseMatrix.copy(points.matrixWorld).invert();
          worldHit.applyMatrix4(inverseMatrix);
          uniforms.uMouse.value.lerp(worldHit, 0.25);
          uniforms.uMouseActive.value = 1;
        }
      } else {
        uniforms.uMouseActive.value = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-cursor="MORPH"
      onClick={onCanvasClick}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full cursor-crosshair"
    />
  );
}
