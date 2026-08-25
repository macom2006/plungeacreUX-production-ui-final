import forProvidersHeroUrl from "../../assets/for-providers-hero.jpg";
import { LinkButton } from "../../components/ui";
import { careProcessSteps, publicCtas, serviceCategories } from "../../lib/publicContent";
import { publicRoutes } from "../../lib/routes";
import { PageHero, PublicPageShell, SectionHeader } from "./pageHelpers";

export function ServicesPage() {
  return (
    <PublicPageShell pathname={publicRoutes.services}>
      <PageHero
        actions={(
          <>
            <LinkButton href={publicCtas.startCare.href} size="lg">
              {publicCtas.startCare.label}
            </LinkButton>
            <LinkButton href={publicRoutes.faq} size="lg" variant="secondary">
              Read FAQ
            </LinkButton>
          </>
        )}
        eyebrow="Services"
        lede="Explore online care categories designed to start with your need and continue through licensed provider review."
        title={(
          <>
            Online Care That Starts{" "}
            <br />
            <span className="public-hero__accent">With Provider Review</span>
          </>
        )}
        visual="services"
        visualLabel="Photo — patient using the Plunge Care app on her phone"
      />

      <section className="public-section" aria-labelledby="service-categories-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Service Categories"
            id="service-categories-title"
            lede="Each category begins with information from the patient. A provider determines what care, if any, is appropriate."
            title="Care Paths Designed for Clear Next Steps"
          />
          <div className="public-grid">
            {serviceCategories.map((item) => (
              <article className="public-card" key={item.title}>
                {item.eyebrow ? <p className="public-eyebrow">{item.eyebrow}</p> : null}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* t30 30a: the mint/plain card pair becomes the page's mid-section
          band — bare articles on public-section--band, copy verbatim. */}
      <section className="public-section public-section--band" aria-labelledby="review-title">
        <div className="public-container public-grid public-grid--two">
          <article>
            <p className="public-eyebrow">Provider Review</p>
            <h2 id="review-title">Clinical Appropriateness Is Determined by a Provider</h2>
            <p>
              A provider reviews the details shared with the request before determining whether care, testing, or
              another next step is appropriate.
            </p>
          </article>
          <article>
            <p className="public-eyebrow">Laboratory Requests</p>
            <h2>Laboratory Pricing Stays Protected Before Review</h2>
            <p>
              Laboratory requests are reviewed before any lab charge appears. No charge until provider review.
            </p>
          </article>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="service-process-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Process"
            id="service-process-title"
            lede="Share your care needs, receive provider review, and follow guidance based on that review."
            title="A Simple Care Path"
          />
          <ol className="public-process public-process--numerals">
            {careProcessSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* t30 30a: one full-bleed scrim band per page closes Services before
          the footer. Copy below is the reference's — flagged as new. */}
      <section aria-label="Provider decision assurance" className="public-section public-section--scrim">
        <div aria-hidden="true" className="public-media public-media--scrim public-media--photo">
          <img alt="" src={forProvidersHeroUrl} />
        </div>
        <div className="public-container">
          <div>
            <h2>Every Category Ends in a Provider Decision</h2>
            <p>Submitting a request does not guarantee approval, treatment, or a prescription.</p>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
