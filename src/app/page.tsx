import Image from "next/image";
import Link from "next/link";
import { ProjectExhibit } from "@/components/exhibits/ProjectExhibit";
import { HeroOpening } from "@/components/HeroOpening";
import { LegacyHashRedirect } from "@/components/LegacyHashRedirect";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import {
  getCompactProjects,
  getConfiguredContactLinks,
  getFeaturedProjects,
  portfolioContent,
} from "@/content/portfolio";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const compact = getCompactProjects();
  const asksrm = featured.find((p) => p.slug === "asksrm");
  const molegenesis = featured.find((p) => p.slug === "molegenesis");
  const devflow = featured.find((p) => p.slug === "devflow");
  const { about, identity } = portfolioContent;
  const { hasContact, email, linkedinUrl, githubUrl, resumeUrl } = getConfiguredContactLinks();

  return (
    <>
      <LegacyHashRedirect />
      <SiteNav variant="home" />

      <main id="main-content">
        <HeroOpening />

        <div className="surface-paper">
          {/* Selected Work on Warm Paper */}
          <section id="work" className="work-section" aria-labelledby="work-heading">
            <div className="container">
              <div className="work-entrance-rule">
                <div>
                  <div className="paper-kicker">01 · Selected Work</div>
                  <h2 id="work-heading" className="paper-section-title">
                    Selected work
                  </h2>
                </div>
                <span className="spread__meta">3 featured · 3 prototypes</span>
              </div>

              <div className="spreads-stack">
                {/* 1. AskSRM: Copy cols 1-4, Exhibit cols 5-12 */}
                {asksrm && (
                  <article className="spread spread--asksrm">
                    <div className="spread__copy">
                      <span className="spread__meta">{asksrm.category}</span>
                      <h3 className="spread__title">{asksrm.title}</h3>
                      <p className="spread__desc">{asksrm.oneLiner}</p>
                      <p className="spread__note">{asksrm.outcomeSummary}</p>
                      <Link
                        href={`/work/${asksrm.slug}`}
                        className="paper-link spread__desktop-action"
                      >
                        <span>Open AskSRM case study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    <div className="spread__media">
                      <ProjectExhibit project={asksrm} />
                    </div>

                    <Link
                      href={`/work/${asksrm.slug}`}
                      className="paper-link spread__mobile-action"
                    >
                      <span>Open AskSRM case study</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                )}

                {/* 2. MoleGenesis: Chart cols 1-7, Interpretation cols 9-12 */}
                {molegenesis && (
                  <article className="spread spread--molegenesis">
                    <div className="spread__copy">
                      <span className="spread__meta">{molegenesis.category}</span>
                      <h3 className="spread__title">{molegenesis.title}</h3>
                      <p className="spread__desc">{molegenesis.outcomeSummary}</p>
                      <p className="spread__note">
                        In the separate equal-unique-calls candidate-selection benchmark, the
                        uncertainty-aware strategy underperformed the blind baseline. Both are
                        computational results.
                      </p>
                      <Link
                        href={`/work/${molegenesis.slug}`}
                        className="paper-link spread__desktop-action"
                      >
                        <span>Open MoleGenesis case study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    <div className="spread__media">
                      <ProjectExhibit project={molegenesis} />
                    </div>

                    <Link
                      href={`/work/${molegenesis.slug}`}
                      className="paper-link spread__mobile-action"
                    >
                      <span>Open MoleGenesis case study</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                )}

                {/* 3. DevFlow: Compact explanation cols 1-4, 8-col verification exhibit cols 5-12 */}
                {devflow && (
                  <article className="spread spread--devflow">
                    <div className="spread__copy">
                      <span className="spread__meta">{devflow.category}</span>
                      <h3 className="spread__title">{devflow.title}</h3>
                      <p className="spread__desc">{devflow.oneLiner}</p>
                      <p className="spread__note">{devflow.teamAttribution}</p>
                      <Link
                        href={`/work/${devflow.slug}`}
                        className="paper-link spread__desktop-action"
                      >
                        <span>Open DevFlow case study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    <div className="spread__media">
                      <ProjectExhibit project={devflow} />
                    </div>

                    <Link
                      href={`/work/${devflow.slug}`}
                      className="paper-link spread__mobile-action"
                    >
                      <span>Open DevFlow case study</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                )}
              </div>

              {/* Additional Work: Single-column ruled rows */}
              <div className="additional-work">
                <h3 className="additional-work__heading">Additional prototypes</h3>
                <ul className="ruled-list">
                  {compact.map((project) => (
                    <li key={project.slug} className="ruled-row">
                      <h4 className="ruled-row__title">{project.title}</h4>
                      <p className="ruled-row__summary">{project.oneLiner}</p>
                      <Link href={`/work/${project.slug}`} className="paper-link">
                        <span>Case study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* About Section on Paper */}
          <section id="about" className="about-section" aria-labelledby="about-heading">
            <div className="container">
              <div className="work-entrance-rule" style={{ borderTop: "none", paddingTop: 0 }}>
                <div>
                  <div className="paper-kicker">02 · About</div>
                  <h2 id="about-heading" className="paper-section-title">
                    About
                  </h2>
                </div>
                <span className="spread__meta">{identity.university}</span>
              </div>

              <div className="about-grid">
                <div className="about-bio-col">
                  {identity.portraitUrl && (
                    <div
                      style={{
                        marginBottom: "24px",
                        width: "120px",
                        border: "1px solid var(--paper-rule)",
                      }}
                    >
                      <Image
                        src={identity.portraitUrl}
                        alt={`${identity.publicName} portrait`}
                        width={240}
                        height={240}
                      />
                    </div>
                  )}
                  <p className="about-bio">{about.statement}</p>
                  {identity.fullName && (
                    <p className="spread__desc" style={{ marginTop: "14px" }}>
                      {identity.fullName}
                    </p>
                  )}

                  {(hasContact || resumeUrl) && (
                    <div
                      id="contact"
                      style={{
                        marginTop: "24px",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "16px",
                      }}
                    >
                      {email && (
                        <a href={`mailto:${email}`} className="paper-link">
                          Email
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
                  )}
                </div>

                <div className="about-roles-col">
                  <div className="about-roles-list">
                    {about.roles.map((entry) => (
                      <div key={entry.organization} className="about-role-item">
                        <h3 className="about-role-org">{entry.organization}</h3>
                        <p className="about-role-name">{entry.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <SiteFooter />
        </div>
      </main>
    </>
  );
}
