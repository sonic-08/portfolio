import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export default function NotFound() {
  return (
    <div className="surface-paper">
      <SiteNav variant="paper" />
      <main id="main-content" className="case-main">
        <div className="container" style={{ paddingBlock: "48px" }}>
          <span className="paper-kicker">404 · Not Found</span>
          <h1 className="case-title">Page not found</h1>
          <p className="case-lead" style={{ marginBottom: "28px" }}>
            The requested route does not exist in this portfolio.
          </p>
          <Link href="/" className="paper-link">
            <span aria-hidden="true">←</span>
            <span>Return home</span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
