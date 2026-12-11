import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectExhibit } from "@/components/exhibits/ProjectExhibit";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { getProjectBySlug, portfolioContent } from "@/content/portfolio";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioContent.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found — dAZAI",
    };
  }

  return {
    title: `${project.title} — ${portfolioContent.identity.publicName}`,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} — ${portfolioContent.identity.publicName}`,
      description: project.oneLiner,
      images: [
        {
          url: portfolioContent.siteMeta.shareImageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return notFound();
  }

  return (
    <div className="surface-paper">
      <SiteNav variant="paper" />

      <main id="main-content" className="case-main">
        <div className="container">
          <div className="case-top-bar">
            <Link href="/#work" className="paper-link">
              <span aria-hidden="true">←</span>
              <span>Back to selected work</span>
            </Link>

            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link"
              >
                <span>Repository on GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          <header className="case-header">
            <span className="paper-kicker">{project.category}</span>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-lead">{project.oneLiner}</p>
          </header>

          {/* Open directly with the exhibit artifact */}
          <figure className="case-artifact-wrap">
            <ProjectExhibit project={project} />
          </figure>

          <div className="case-body-grid">
            <div className="case-narrative">
              <section className="case-block">
                <h2 className="case-block__heading">Problem</h2>
                <p className="case-block__text">{project.problem}</p>
              </section>

              <section className="case-block">
                <h2 className="case-block__heading">Approach</h2>
                <p className="case-block__text">{project.approach}</p>
              </section>

              <section className="case-block">
                <h2 className="case-block__heading">Outcome</h2>
                <p className="case-block__text">{project.outcomeDetail}</p>
              </section>

              {project.confirmedPersonalScope && (
                <section className="case-block">
                  <h2 className="case-block__heading">Confirmed contribution</h2>
                  <p className="case-block__text">{project.confirmedPersonalScope}</p>
                </section>
              )}
            </div>

            <aside className="case-sidebar">
              <div className="case-meta-card">
                <div>
                  <span className="case-meta-label">Ownership</span>
                  <span className="case-meta-value">{project.ownership}</span>
                </div>

                {project.teamAttribution && (
                  <div>
                    <span className="case-meta-label">Team attribution</span>
                    <span className="case-meta-value">{project.teamAttribution}</span>
                  </div>
                )}

                {project.datasetName && (
                  <div>
                    <span className="case-meta-label">Dataset</span>
                    <span className="case-meta-value" style={{ fontFamily: "var(--font-mono)" }}>
                      {project.datasetName}
                    </span>
                  </div>
                )}

                <div>
                  <span className="case-meta-label">Evidence type</span>
                  <span className="case-meta-value">{project.evidenceType}</span>
                </div>

                <div>
                  <span className="case-meta-label">Stack</span>
                  <div className="paper-tags">
                    {project.techStack.map((tag) => (
                      <span key={tag} className="paper-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {project.measuredResults.length > 0 && (
                  <div style={{ paddingTop: "12px", borderTop: "1px solid var(--paper-rule)" }}>
                    <span className="case-meta-label">Measured figures</span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
                      {project.measuredResults.map((m) => (
                        <div key={m.label}>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--paper-ink-secondary)" }}>
                            {m.label}
                          </div>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.9375rem", fontWeight: 500, color: "var(--paper-accent)" }}>
                            {m.value}
                            {m.unit ? ` ${m.unit}` : ""}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
