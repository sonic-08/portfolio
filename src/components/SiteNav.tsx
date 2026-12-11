"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConfiguredContactLinks, portfolioContent } from "@/content/portfolio";

export interface SiteNavProps {
  variant?: "home" | "paper";
}

export function SiteNav({ variant = "home" }: SiteNavProps) {
  const [navMode, setNavMode] = useState<"transparent" | "solid-lab" | "paper">(
    variant === "paper" ? "paper" : "transparent"
  );
  const { hasContact, email, resumeUrl } = getConfiguredContactLinks();

  useEffect(() => {
    if (variant === "paper") return;

    const update = () => {
      const workEl = document.getElementById("work");
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        if (rect.top <= 72) {
          setNavMode("paper");
          return;
        }
      }
      const stageEl = document.getElementById("opening-stage");
      if (stageEl && window.innerWidth >= 768) {
        const stRect = stageEl.getBoundingClientRect();
        const scrollable = Math.max(1, stageEl.offsetHeight - window.innerHeight);
        const p = -stRect.top / scrollable;
        if (p >= 0.94) {
          setNavMode("paper");
          return;
        }
      }
      setNavMode(window.scrollY > 24 ? "solid-lab" : "transparent");
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [variant]);

  const activeMode = variant === "paper" ? "paper" : navMode;
  const modeClass =
    activeMode === "paper"
      ? " is-paper"
      : activeMode === "solid-lab"
        ? " is-solid-lab"
        : "";
  const contactHref = email ? `mailto:${email}` : "/#contact";

  return (
    <header className={`site-nav${modeClass}`}>
      <nav aria-label="Primary navigation" className="container site-nav__inner">
        <Link href="/" className="site-nav__brand">
          {portfolioContent.identity.publicName}
        </Link>

        <ul className="site-nav__links">
          <li>
            <Link href="/#work" className="site-nav__link">
              Work
            </Link>
          </li>
          <li>
            <Link href="/#about" className="site-nav__link">
              About
            </Link>
          </li>
          {hasContact && (
            <li>
              <Link href={contactHref} className="site-nav__link">
                Contact
              </Link>
            </li>
          )}
          {resumeUrl && (
            <li>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-nav__link"
              >
                Résumé
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
