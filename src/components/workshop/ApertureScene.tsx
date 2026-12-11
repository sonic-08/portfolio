"use client";

import { useEffect, useMemo, useRef } from "react";
import { MeshPortalMaterial } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface ApertureSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  finePointer: boolean;
  isDesktop: boolean;
  invalidateSignal: number;
  onReady?: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Outer graphite ceramic housing with a clean rectangular aperture cutout.
 */
function createInstrumentShellGeometry(
  outerW: number,
  outerH: number,
  holeW: number,
  holeH: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = outerW / 2;
  const hh = outerH / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const iw = holeW / 2;
  const ih = holeH / 2;
  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih);
  hole.lineTo(-iw, ih);
  hole.lineTo(iw, ih);
  hole.lineTo(iw, -ih);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.036,
    bevelSize: 0.036,
    bevelSegments: 2,
    steps: 1,
  });
  geo.center();
  return geo;
}

/**
 * Thin machined titanium front frame around the rectangular aperture.
 */
function createTitaniumBezelGeometry(
  outerW: number,
  outerH: number,
  holeW: number,
  holeH: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = outerW / 2;
  const hh = outerH / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const iw = holeW / 2;
  const ih = holeH / 2;
  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih);
  hole.lineTo(-iw, ih);
  hole.lineTo(iw, ih);
  hole.lineTo(iw, -ih);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 1,
    steps: 1,
  });
  geo.center();
  return geo;
}

function createDiagonalShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = "rgba(18, 25, 20, 0.14)";
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.lineTo(512, 120);
  ctx.lineTo(512, 512);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function ApertureScene({
  scrollProgressRef,
  pointerRef,
  finePointer,
  isDesktop,
  invalidateSignal,
  onReady,
}: ApertureSceneProps) {
  const { camera, size, invalidate } = useThree();

  const instrumentRef = useRef<THREE.Group>(null);
  const shutterRef = useRef<THREE.Mesh>(null);
  const portalRef = useRef<{ blend: number } | null>(null);
  const lookTargetRef = useRef(new THREE.Vector3(-1.05, 0, 0));
  const smoothedParallaxRef = useRef({ x: 0, y: 0 });
  const readySignaledRef = useRef(false);

  const resources = useMemo(() => {
    const shellGeo = createInstrumentShellGeometry(2.26, 1.54, 1.24, 0.74, 0.72);
    const bezelGeo = createTitaniumBezelGeometry(1.42, 0.9, 1.24, 0.74, 0.05);
    const shellEdges = new THREE.EdgesGeometry(shellGeo, 28);
    const shadowTex = createDiagonalShadowTexture();

    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: "#1c2225",
      roughness: 0.34,
      metalness: 0.14,
      clearcoat: 0.55,
      clearcoatRoughness: 0.24,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: "#a6b1ae",
      roughness: 0.28,
      metalness: 0.86,
    });

    const shutterMat = new THREE.MeshStandardMaterial({
      color: "#5f6b68",
      roughness: 0.32,
      metalness: 0.84,
    });

    const edgeLineMat = new THREE.LineBasicMaterial({
      color: "#aab6b0",
      transparent: true,
      opacity: 0.26,
    });

    const ivoryWallMat = new THREE.MeshStandardMaterial({
      color: "#f2f0e7",
      roughness: 0.88,
      metalness: 0.02,
    });

    const ivoryAltMat = new THREE.MeshStandardMaterial({
      color: "#e6e3d6",
      roughness: 0.84,
      metalness: 0.04,
    });

    const motifDarkMat = new THREE.MeshStandardMaterial({
      color: "#121914",
      roughness: 0.4,
      metalness: 0.25,
    });

    const motifAccentMat = new THREE.MeshStandardMaterial({
      color: "#b9ff69",
      emissive: "#b9ff69",
      emissiveIntensity: 1.15,
      roughness: 0.25,
    });

    const seamMat = new THREE.MeshStandardMaterial({
      color: "#345a24",
      emissive: "#b9ff69",
      emissiveIntensity: 0.45,
    });

    return {
      shellGeo,
      bezelGeo,
      shellEdges,
      shadowTex,
      ceramicMat,
      titaniumMat,
      shutterMat,
      edgeLineMat,
      ivoryWallMat,
      ivoryAltMat,
      motifDarkMat,
      motifAccentMat,
      seamMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.shellGeo.dispose();
      resources.bezelGeo.dispose();
      resources.shellEdges.dispose();
      resources.shadowTex?.dispose();
      resources.ceramicMat.dispose();
      resources.titaniumMat.dispose();
      resources.shutterMat.dispose();
      resources.edgeLineMat.dispose();
      resources.ivoryWallMat.dispose();
      resources.ivoryAltMat.dispose();
      resources.motifDarkMat.dispose();
      resources.motifAccentMat.dispose();
      resources.seamMat.dispose();
    };
  }, [resources]);

  // Trigger demand re-render whenever scroll/pointer/resize signal bumps
  useEffect(() => {
    invalidate();
  }, [invalidateSignal, invalidate]);

  useFrame((_, delta) => {
    if (!readySignaledRef.current) {
      readySignaledRef.current = true;
      onReady?.();
    }

    const dt = Math.min(delta, 0.05);
    const p = clamp01(scrollProgressRef.current);

    // Storyboard phases: 0-15% hold, 15-43% shutter open + parallax, 43-74% advance, 74-92% portal blend, 92-100% paper handoff
    const sShutter = smoothstep(0.15, 0.43, p);
    const sAdvance = smoothstep(0.43, 0.74, p);
    const sBlend = smoothstep(0.74, 0.92, p);
    const sSettle = smoothstep(0.0, 0.72, p);

    // Pointer drift (1-2 deg = ~0.032 rad), converging and stopping demand loop
    const maxDrift = 0.03 * (1 - smoothstep(0.15, 0.6, p));
    const targetPx = finePointer ? pointerRef.current.x * maxDrift : 0;
    const targetPy = finePointer ? pointerRef.current.y * maxDrift * 0.75 : 0;
    const dampFactor = 1 - Math.exp(-8 * dt);
    smoothedParallaxRef.current.x = lerp(smoothedParallaxRef.current.x, targetPx, dampFactor);
    smoothedParallaxRef.current.y = lerp(smoothedParallaxRef.current.y, targetPy, dampFactor);

    const errX = Math.abs(targetPx - smoothedParallaxRef.current.x);
    const errY = Math.abs(targetPy - smoothedParallaxRef.current.y);
    if (errX > 0.00015 || errY > 0.00015) {
      invalidate();
    }

    // Instrument pose: slight 3/4 angle at rest -> straight-on as camera advances
    if (instrumentRef.current) {
      instrumentRef.current.rotation.y = lerp(-0.28, 0, sSettle);
      instrumentRef.current.rotation.x = lerp(0.08, 0, sSettle);
    }

    // Slim titanium shutter slides aside and retracts cleanly into the right bezel pocket
    if (shutterRef.current) {
      shutterRef.current.position.x = lerp(0.21, 0.56, sShutter);
      shutterRef.current.scale.x = lerp(1, 0.14, sShutter);
    }

    // MeshPortalMaterial blend (0 inside frame -> 1 full interior at 74-92%)
    if (portalRef.current) {
      portalRef.current.blend = sBlend;
    }

    // Camera choreography: adapted for desktop vs tablet landscape
    const aspect = size.width / Math.max(1, size.height);
    const cam0X = !isDesktop ? 0 : aspect < 1.35 ? -0.72 : -1.08;
    const cam0Z = !isDesktop ? 4.4 : aspect < 1.35 ? 6.95 : 4.85;
    const look0X = !isDesktop ? 0 : aspect < 1.35 ? -0.62 : -1.04;

    const camX = lerp(lerp(cam0X, -0.12, sShutter), 0.0, sAdvance) + smoothedParallaxRef.current.x * 3.4;
    const camY = lerp(lerp(0.24, 0.02, sShutter), 0.0, sAdvance) - smoothedParallaxRef.current.y * 2.2;
    const camZ = lerp(lerp(lerp(cam0Z, 3.2, sShutter), 1.05, sAdvance), -8.35, sBlend);

    const lookX = lerp(lerp(look0X, -0.06, sShutter), 0.0, sAdvance);
    const lookY = lerp(lerp(-0.18, -0.04, sShutter), 0.0, sAdvance);
    const lookZ = lerp(lerp(0.0, -4.5, sAdvance), -11.5, sBlend);

    camera.position.set(camX, camY, camZ);
    lookTargetRef.current.set(lookX, lookY, lookZ);
    camera.lookAt(lookTargetRef.current);
  });

  return (
    <>
      <color attach="background" args={["#0b0e10"]} />

      {/* Lab Studio Lighting: soft warm-white key, cool titanium rim */}
      <ambientLight intensity={0.42} color="#e5e9e7" />
      <directionalLight position={[-3.2, 3.8, 4.2]} intensity={2.2} color="#fff9ef" />
      <directionalLight position={[4.0, 1.8, -1.8]} intensity={1.3} color="#b7d2d9" />
      <directionalLight position={[0.5, -2.5, 2.5]} intensity={0.6} color="#a6b1ae" />

      {/* Suspended Optical Instrument */}
      <group ref={instrumentRef} position={[0, 0, 0]}>
        {/* Graphite ceramic shell */}
        <mesh geometry={resources.shellGeo} material={resources.ceramicMat} />
        <lineSegments geometry={resources.shellEdges} material={resources.edgeLineMat} />

        {/* Machined titanium aperture bezel */}
        <mesh
          geometry={resources.bezelGeo}
          material={resources.titaniumMat}
          position={[0, 0, 0.375]}
        />

        {/* Three small calibration marks beside the opening */}
        {[0.14, 0, -0.14].map((yPos, idx) => (
          <mesh key={idx} position={[0.78, yPos, 0.39]} material={idx === 1 ? resources.motifAccentMat : resources.titaniumMat}>
            <boxGeometry args={[idx === 1 ? 0.09 : 0.055, 0.014, 0.015]} />
          </mesh>
        ))}

        {/* Slim sliding titanium shutter */}
        <mesh
          ref={shutterRef}
          position={[0.21, 0, 0.36]}
          material={resources.shutterMat}
        >
          <boxGeometry args={[0.82, 0.73, 0.02]} />
        </mesh>

        {/* Pale fluorescent green aperture rim */}
        <mesh position={[-0.615, 0, 0.35]}>
          <boxGeometry args={[0.018, 0.74, 0.03]} />
          <meshStandardMaterial color="#b9ff69" emissive="#b9ff69" emissiveIntensity={1.6} toneMapped={false} />
        </mesh>

        {/* Portal Aperture Face — Coordinate origin matches aperture plane */}
        <mesh position={[0, 0, 0.33]}>
          <planeGeometry args={[1.24, 0.74]} />
          <MeshPortalMaterial
            ref={portalRef as React.RefObject<never>}
            resolution={512}
            blur={0}
            blend={0}
          >
            {/* Huge Ivory Architectural Room inside the small instrument */}
            <color attach="background" args={["#f2f0e7"]} />
            <ambientLight intensity={0.85} color="#f5f8ee" />
            <directionalLight position={[-3.5, 6.0, 4.0]} intensity={1.4} color="#fffdf7" />
            <pointLight position={[0, 3.2, -4.5]} intensity={1.6} color="#e5f7d4" distance={16} />

            {/* Room walls, ceiling & deep floor several stories below */}
            <mesh position={[0, -3.6, -6.0]} rotation={[-Math.PI / 2, 0, 0]} material={resources.ivoryAltMat}>
              <planeGeometry args={[28, 22]} />
            </mesh>
            {/* Floor architectural joints visible from above */}
            {[-2.5, -5.0, -7.5, -10.0].map((fz, i) => (
              <mesh key={i} position={[0, -3.58, fz]} rotation={[-Math.PI / 2, 0, 0]} material={resources.seamMat}>
                <planeGeometry args={[20, 0.035]} />
              </mesh>
            ))}
            <mesh position={[0, 5.8, -6.0]} rotation={[Math.PI / 2, 0, 0]} material={resources.ivoryWallMat}>
              <planeGeometry args={[28, 22]} />
            </mesh>
            <mesh position={[-8.0, -0.3, -6.0]} rotation={[0, Math.PI / 2, 0]} material={resources.ivoryAltMat}>
              <planeGeometry args={[22, 16]} />
            </mesh>
            <mesh position={[8.0, -0.3, -6.0]} rotation={[0, -Math.PI / 2, 0]} material={resources.ivoryAltMat}>
              <planeGeometry args={[22, 16]} />
            </mesh>

            {/* Far ivory wall with diagonal shadow & single horizontal seam */}
            <mesh position={[0, 0.0, -11.5]} material={resources.ivoryWallMat}>
              <planeGeometry args={[32, 22]} />
            </mesh>
            {resources.shadowTex && (
              <mesh position={[0, 0.0, -11.45]}>
                <planeGeometry args={[24, 16]} />
                <meshBasicMaterial map={resources.shadowTex} transparent depthWrite={false} />
              </mesh>
            )}
            <mesh position={[0, 0.0, -11.4]} material={resources.seamMat}>
              <boxGeometry args={[28, 0.025, 0.02]} />
            </mesh>

            {/* Motif 1: AskSRM — stack of thin sheets with a single aligned passage */}
            <group position={[-0.78, 0.14, -2.5]} rotation={[0.08, 0.35, -0.05]}>
              {[-0.14, -0.07, 0, 0.07, 0.14].map((zOff, i) => (
                <mesh key={i} position={[0, 0, zOff]} material={i === 2 ? resources.motifAccentMat : resources.ivoryAltMat}>
                  <boxGeometry args={[0.52, 0.72, 0.018]} />
                </mesh>
              ))}
              <mesh position={[0, 0.08, 0]} material={resources.motifDarkMat}>
                <boxGeometry args={[0.14, 0.14, 0.36]} />
              </mesh>
            </group>

            {/* Motif 2: MoleGenesis — restrained ball-and-stick over measurement plane */}
            <group position={[0.18, -0.26, -5.1]} rotation={[0.14, -0.28, 0.05]}>
              <mesh position={[0, -0.34, 0]} rotation={[-Math.PI / 2, 0, 0]} material={resources.ivoryAltMat}>
                <planeGeometry args={[1.15, 0.85]} />
              </mesh>
              <mesh position={[-0.22, 0.02, 0]} material={resources.motifDarkMat}>
                <sphereGeometry args={[0.11, 20, 20]} />
              </mesh>
              <mesh position={[0.18, 0.24, 0.12]} material={resources.motifAccentMat}>
                <sphereGeometry args={[0.13, 20, 20]} />
              </mesh>
              <mesh position={[0.26, -0.08, -0.1]} material={resources.motifDarkMat}>
                <sphereGeometry args={[0.095, 20, 20]} />
              </mesh>
              <mesh position={[-0.02, 0.13, 0.06]} rotation={[0.28, 0, -0.95]} material={resources.titaniumMat}>
                <cylinderGeometry args={[0.022, 0.022, 0.48, 12]} />
              </mesh>
              <mesh position={[0.22, 0.08, 0.01]} rotation={[0.55, 0, 0.24]} material={resources.titaniumMat}>
                <cylinderGeometry args={[0.02, 0.02, 0.38, 12]} />
              </mesh>
            </group>

            {/* Motif 3: DevFlow — two offset strips meeting at a verification line */}
            <group position={[0.92, 0.12, -7.6]} rotation={[-0.05, -0.2, 0]}>
              <mesh position={[-0.26, 0.18, 0]} material={resources.motifDarkMat}>
                <boxGeometry args={[0.78, 0.16, 0.06]} />
              </mesh>
              <mesh position={[0.26, -0.18, 0.1]} material={resources.titaniumMat}>
                <boxGeometry args={[0.78, 0.16, 0.06]} />
              </mesh>
              <mesh position={[0, 0, 0.05]} material={resources.motifAccentMat}>
                <boxGeometry args={[0.025, 0.92, 0.04]} />
              </mesh>
            </group>
          </MeshPortalMaterial>
        </mesh>
      </group>
    </>
  );
}
