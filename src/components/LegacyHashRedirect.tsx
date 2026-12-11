"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getProjectBySlug } from "@/content/portfolio";

export function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#work/")) {
        const slug = hash.slice("#work/".length).trim();
        if (getProjectBySlug(slug)) {
          router.replace(`/work/${slug}`);
        }
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [router]);

  return null;
}
