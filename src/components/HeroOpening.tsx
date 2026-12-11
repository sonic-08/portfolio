"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ApertureStage } from "@/components/workshop/ApertureStage";
import { portfolioContent } from "@/content/portfolio";

function subscribeMedia(query: string, callback: () => void): () => void {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function HeroOpening() {
  const { home } = portfolioContent;

  const sectionRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const paperVeilRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const isDesktop = useSyncExternalStore(
    (cb) => subscribeMedia("(min-width: 768px)", cb),
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true
  );

  const reducedMotion = useSyncExternalStore(
    (cb) => subscribeMedia("(prefers-reduced-motion: reduce)", cb),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const [isInViewport, setIsInViewport] = useState(true);
  const [invalidateSignal, setInvalidateSignal] = useState(0);
  const [skipLiveScene, setSkipLiveScene] = useState(false);
  const checkedInitialScrollRef = useRef(false);

  const bumpInvalidate = useCallback(() => {
    setInvalidateSignal((n) => n + 1);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // If visitor already landed scrolled beyond the opening, keep the still for that visit
    if (!checkedInitialScrollRef.current) {
      checkedInitialScrollRef.current = true;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        requestAnimationFrame(() => setSkipLiveScene(true));
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const applyScrollFrame = () => {
      const el = sectionRef.current;
      if (!el || !isDesktop || reducedMotion || skipLiveScene) {
        scrollProgressRef.current = 0;
        if (heroCopyRef.current) {
          heroCopyRef.current.style.opacity = "1";
          heroCopyRef.current.style.pointerEvents = "auto";
        }
        if (scrollCueRef.current) {
          scrollCueRef.current.style.opacity = "1";
        }
        if (paperVeilRef.current) {
          paperVeilRef.current.style.opacity = "0";
        }
        return;
      }

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      scrollProgressRef.current = p;

      if (heroCopyRef.current) {
        const fade = p <= 0.08 ? 1 : p >= 0.34 ? 0 : 1 - (p - 0.08) / 0.26;
        heroCopyRef.current.style.opacity = String(fade);
        heroCopyRef.current.style.pointerEvents = fade < 0.15 ? "none" : "auto";
      }

      if (scrollCueRef.current) {
        const cueFade = p <= 0.03 ? 1 : p >= 0.18 ? 0 : 1 - (p - 0.03) / 0.15;
        scrollCueRef.current.style.opacity = String(cueFade);
      }

      // 92-100% paper match cut
      if (paperVeilRef.current) {
        const veil = p <= 0.9 ? 0 : p >= 1.0 ? 1 : (p - 0.9) / 0.1;
        paperVeilRef.current.style.opacity = String(veil);
      }

      setInvalidateSignal((n) => n + 1);
    };

    const scheduleFrame = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(applyScrollFrame);
    };

    applyScrollFrame();
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
    };
  }, [isDesktop, reducedMotion, skipLiveScene]);

  const animatedDesktop = isDesktop && !reducedMotion && !skipLiveScene;

  return (
    <section
      id="opening-stage"
      ref={sectionRef}
      aria-label="Introduction and optical instrument aperture"
      className={`opening-stage${animatedDesktop ? " is-animated" : ""}`}
    >
      <div className="opening-stage__sticky">
        <div className="container hero-grid">
          <div ref={heroCopyRef} className="hero-copy">
            <h1 className="hero-wordmark">{home.wordmark}</h1>
            <p className="hero-headline">{home.openingStatement}</p>
            <p className="hero-supporting">{home.introduction}</p>
            <div className="hero-cta-row">
              <a href="#work" className="btn-lab">
                <span>{home.primaryLinkLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="opening-stage__canvas-layer">
          <ApertureStage
            desktopPosterSrc={home.desktopPosterSrc}
            desktopPosterAlt={home.desktopPosterAlt}
            mobilePosterSrc={home.mobilePosterSrc}
            mobilePosterAlt={home.mobilePosterAlt}
            scrollProgressRef={scrollProgressRef}
            invalidateSignal={invalidateSignal}
            bumpInvalidate={bumpInvalidate}
            isInViewport={isInViewport}
            isDesktop={isDesktop}
            reducedMotion={reducedMotion}
            skipLiveScene={skipLiveScene}
          />
        </div>

        <div ref={paperVeilRef} className="opening-stage__paper-veil" aria-hidden="true" />

        {animatedDesktop && (
          <div ref={scrollCueRef} className="scroll-cue" aria-hidden="true">
            <span className="scroll-cue__bar" />
            <span>Scroll to enter</span>
          </div>
        )}
      </div>
    </section>
  );
}
