import Link from "next/link";
import { getConfiguredContactLinks, portfolioContent } from "@/content/portfolio";

export function SiteFooter() {
  const { identity } = portfolioContent;
  const { hasContact, email, linkedinUrl, githubUrl, resumeUrl } = getConfiguredContactLinks();

  return (
    <footer className="paper-footer surface-paper">
      <div className="container paper-footer__inner">
        <span>
          {identity.publicName} · {identity.university}
        </span>

        {hasContact || resumeUrl ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {email && (
              <a href={`mailto:${email}`} className="paper-link">
                Email
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link"
              >
                GitHub
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link"
              >
                LinkedIn
              </a>
            )}
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link"
              >
                Résumé
              </a>
            )}
          </div>
        ) : (
          <Link href="/#work" className="paper-link">
            Selected work ↑
          </Link>
        )}
      </div>
    </footer>
  );
}
