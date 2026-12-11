"use client";

import React, { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { ApertureScene } from "./ApertureScene";

interface WebGLErrorBoundaryProps {
  onError: () => void;
  children: React.ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<WebGLErrorBoundaryProps, WebGLErrorBoundaryState> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function subscribePointerFine(callback: () => void): () => void {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerFineSnapshot(): boolean {
  return window.matchMedia("(pointer: fine)").matches;
}

function subscribeVisibility(callback: () => void): () => void {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot(): boolean {
  return document.visibilityState === "visible";
}

function detectWebGLSupport(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      testCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export interface ApertureStageProps {
  desktopPosterSrc: string;
  desktopPosterAlt: string;
  mobilePosterSrc: string;
  mobilePosterAlt: string;
  scrollProgressRef: React.MutableRefObject<number>;
  invalidateSignal: number;
  bumpInvalidate: () => void;
  isInViewport: boolean;
  isDesktop: boolean;
  reducedMotion: boolean;
  skipLiveScene: boolean;
}

export function ApertureStage({
  desktopPosterSrc,
  desktopPosterAlt,
  mobilePosterSrc,
  mobilePosterAlt,
  scrollProgressRef,
  invalidateSignal,
  bumpInvalidate,
  isInViewport,
  isDesktop,
  reducedMotion,
  skipLiveScene,
}: ApertureStageProps) {
  const hydrated = useHydrated();
  const finePointer = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true
  );

  const [sceneReady, setSceneReady] = useState(false);
  const [webglLost, setWebglLost] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  const webglSupported = hydrated ? detectWebGLSupport() : false;

  // Narrow touch layouts (< 768px), reduced motion, already-scrolled visits, or WebGL loss use the crisp still
  const shouldRenderWebGL =
    hydrated &&
    isDesktop &&
    webglSupported &&
    !reducedMotion &&
    !webglLost &&
    !skipLiveScene;

  useEffect(() => {
    if (!shouldRenderWebGL || !finePointer) return;

    let rafId = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(bumpInvalidate);
    };

    const onPointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(bumpInvalidate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [shouldRenderWebGL, finePointer, bumpInvalidate]);

  const dpr: [number, number] = [1, 1.5];
  const posterSrc = isDesktop ? desktopPosterSrc : mobilePosterSrc;
  const posterAlt = isDesktop ? desktopPosterAlt : mobilePosterAlt;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#0b0e10",
        overflow: "hidden",
      }}
    >
      <Image
        src={posterSrc}
        alt={posterAlt}
        width={isDesktop ? 1600 : 1200}
        height={isDesktop ? 1000 : 900}
        priority
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: isDesktop ? "68% center" : "center center",
          opacity: shouldRenderWebGL && sceneReady && isInViewport ? 0 : 1,
          transition: reducedMotion ? "none" : "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      {shouldRenderWebGL && isInViewport && tabVisible && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: sceneReady ? 1 : 0,
            transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          aria-hidden="true"
        >
          <WebGLErrorBoundary onError={() => setWebglLost(true)}>
            <Canvas
              dpr={dpr}
              frameloop="demand"
              camera={{ fov: 38, near: 0.05, far: 40, position: [-1.08, 0.18, 4.85] }}
              gl={{
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                const handleContextLost = (e: Event) => {
                  e.preventDefault();
                  setWebglLost(true);
                };
                canvas.addEventListener("webglcontextlost", handleContextLost, false);
              }}
            >
              <ApertureScene
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
                finePointer={finePointer}
                isDesktop={isDesktop}
                invalidateSignal={invalidateSignal}
                onReady={() => setSceneReady(true)}
              />
            </Canvas>
          </WebGLErrorBoundary>
        </div>
      )}
    </div>
  );
}
