import { LinkButton } from "../../components/ui";
import { publicRoutes } from "../../lib/routes";
import { PublicPageShell } from "./pageHelpers";

export function NotFoundPage() {
  return (
    <PublicPageShell pathname={window.location.pathname}>
      <section className="public-section public-not-found" aria-labelledby="not-found-title">
        <div className="public-container">
          <div className="public-card">
            <p className="public-eyebrow">Page Not Found</p>
            <h1 id="not-found-title">We Could Not Find That Page.</h1>
            <p>
              The public Plunge Care page may have moved, or the address may be incomplete.
            </p>
            {/* t30 30g: the routing card lists destinations with their
                routes rather than an apology paragraph. */}
            <div className="public-not-found__routes">
              {(
                [
                  ["Home", publicRoutes.home],
                  ["Services", publicRoutes.services],
                  ["For Providers", publicRoutes.forProviders],
                  ["Pricing", publicRoutes.pricing],
                  ["FAQ", publicRoutes.faq],
                ] as const
              ).map(([label, href]) => (
                <a className="public-not-found__route" href={href} key={href}>
                  {label}
                  <span aria-hidden="true">{href}</span>
                </a>
              ))}
            </div>
            <div className="public-actions">
              <LinkButton href={publicRoutes.home}>Go home</LinkButton>
              <LinkButton href={publicRoutes.services} variant="secondary">View services</LinkButton>
              <LinkButton href={publicRoutes.faq} variant="ghost">Read FAQ</LinkButton>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
