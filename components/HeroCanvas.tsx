"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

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
    // Smooth cubic ease-in-out morphing between formations
    float t = clamp(uMorphProgress, 0.0, 1.0);
    float ease = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;

    vec3 pos = mix(aPosCurrent, aPosTarget, ease);

    // Organic curl-like sine breathing motion
    float phase = uTime * 0.65 + aRandom * 6.28318;
    vec3 breath = vec3(
      sin(pos.y * 1.4 + phase) * 0.055,
      cos(pos.z * 1.4 + phase * 1.1) * 0.055,
      sin(pos.x * 1.4 - phase * 0.9) * 0.055
    );
    pos += breath;

    // Real-time 3D mouse repulsion & tangential swirl
    float disp = 0.0;
    if (uMouseActive > 0.5) {
      vec3 toParticle = pos - uMouse;
      float dist = length(toParticle);
      float radius = 1.65;
      if (dist < radius && dist > 0.001) {
        float force = pow(1.0 - dist / radius, 2.0);
        vec3 dir = normalize(toParticle);
        vec3 swirl = cross(dir, vec3(0.0, 0.0, 1.0));
        pos += dir * force * 0.65 + swirl * force * 0.45;
        disp += force * 1.1;
      }
    }

    // Radial shockwave ripple on click
    if (uShockwave > 0.0 && uShockwave < 1.0) {
      float ringRadius = uShockwave * 4.5;
      float distFromOrigin = length(pos);
      float band = exp(-pow((distFromOrigin - ringRadius) * 2.4, 2.0));
      float wave = band * (1.0 - uShockwave);
      vec3 outDir = distFromOrigin > 0.001 ? normalize(pos) : vec3(0.0, 1.0, 0.0);
      pos += outDir * wave * 0.65;
      disp += wave * 1.35;
    }

    vDisplacement = clamp(disp + length(breath) * 2.2, 0.0, 1.0);
    vRandom = aRandom;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(13.0, 22.0, aRandom);
    gl_PointSize = (baseSize + disp * 14.0) * uPixelRatio * (1.0 / -mvPosition.z);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying float vDisplacement;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft radial halo + crisp hot core
    float halo = pow(1.0 - d * 2.0, 2.2);
    float core = smoothstep(0.18, 0.0, d);

    // Molten Amber (#F59E0B) -> Deep Crimson-Orange (#EA580C) -> Hot White Core
    vec3 amber = vec3(0.961, 0.620, 0.043);
    vec3 crimsonOrange = vec3(0.918, 0.345, 0.047);
    vec3 hotWhite = vec3(1.0, 0.96, 0.88);

    vec3 baseColor = mix(amber, crimsonOrange, clamp(vDisplacement * 0.85 + vRandom * 0.25, 0.0, 1.0));
    vec3 finalColor = mix(baseColor, hotWhite, core * (0.65 + vDisplacement * 0.35));

    float alpha = halo * (0.52 + vDisplacement * 0.45);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

/**
 * Generates 3 mathematical 3D particle formations of equal length.
 */
function buildFormations(count: number): [Float32Array, Float32Array, Float32Array] {
  const torusKnot = new Float32Array(count * 3);
  const sphere = new Float32Array(count * 3);
  const hyperGrid = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const gridSide = Math.ceil(Math.sqrt(count));

  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    const isAmbient = i > count * 0.86;

    // 1. Torus Knot (p=3, q=4)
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

    // 2. Fibonacci Sphere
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

    // 3. Twisted Hyperbolic Grid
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
 * Full-bleed Three.js GLSL particle morphing engine with mouse swirl and click shockwave.
 */
export function HeroCanvas({
  formationIndex,
  shockwaveSignal,
  mouseNorm,
  onCanvasClick,
}: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseRef = useRef(mouseNorm);
  mouseRef.current = mouseNorm;

  const targetFormationRef = useRef(formationIndex);
  const morphStateRef = useRef({
    currentIdx: 0,
    targetIdx: 0,
    progress: 1,
    shockwave: 0,
  });

  // Trigger morph when formationIndex prop changes
  useEffect(() => {
    targetFormationRef.current = formationIndex % FORMATIONS.length;
  }, [formationIndex]);

  // Trigger shockwave burst when shockwaveSignal increments
  useEffect(() => {
    if (shockwaveSignal > 0) {
      morphStateRef.current.shockwave = 0.001;
    }
  }, [shockwaveSignal]);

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
      // Gracefully skip if WebGL context cannot be created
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
    camera.position.z = 5.8;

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

    const uniforms = {
      uTime: { value: 0 },
      uMorphProgress: { value: 1 },
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector3(0, 0, 0) },
      uMouseActive: { value: 0 },
      uShockwave: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    const updatePositionOffset = () => {
      const isDesktop = window.innerWidth >= 768;
      points.position.x = isDesktop ? 1.6 : 0;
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

      // Handle formation morph transitions
      const state = morphStateRef.current;
      if (state.targetIdx !== targetFormationRef.current) {
        // Snap currentAttr to the previous target before starting new morph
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

      // Advance shockwave pulse
      if (state.shockwave > 0) {
        state.shockwave += delta * 1.15;
        if (state.shockwave >= 1) {
          state.shockwave = 0;
        }
        uniforms.uShockwave.value = state.shockwave;
      }

      // Slow ambient rotation of the 3D sculpture
      points.rotation.y += delta * 0.14;
      points.rotation.x = Math.sin(uniforms.uTime.value * 0.25) * 0.12;
      points.updateMatrixWorld();

      // Project normalized mouse coordinates into particle local space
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
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onClick={onCanvasClick}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full cursor-crosshair"
    />
  );
}
