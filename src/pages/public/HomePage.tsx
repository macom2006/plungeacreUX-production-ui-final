import forPatientsPortalUserUrl from "../../assets/for-patients-portal-user.jpg";
import forProvidersHeroUrl from "../../assets/for-providers-hero.jpg";
import { LinkButton, Accordion } from "../../components/ui";
import {
  careProcessSteps,
  faqItems,
  marketplaceHighlights,
  pricingItems,
  publicCtas,
  serviceCategories,
} from "../../lib/publicContent";
import { publicRoutes } from "../../lib/routes";
import { PageHero, PublicPageShell, SectionHeader } from "./pageHelpers";

const homepageFaqs = faqItems.slice(0, 3).map((item) => ({
  content: <p>{item.answer}</p>,
  id: item.id,
  title: item.question,
}));

export function HomePage() {
  return (
    <PublicPageShell pathname="/">
      <PageHero
        actions={(
          <>
            <LinkButton href={publicCtas.startCare.href} size="lg">
              {publicCtas.startCare.label}
            </LinkButton>
            <LinkButton href={publicCtas.exploreServices.href} size="lg" variant="secondary">
              {publicCtas.exploreServices.label}
            </LinkButton>
            <LinkButton href={publicCtas.forProviders.href} size="lg" variant="ghost">
              {publicCtas.forProviders.label}
            </LinkButton>
          </>
        )}
        eyebrow="Online Care Marketplace"
        lede="Begin online, receive licensed provider review, and follow clear next steps with transparent payment timing."
        title={(
          <>
            Modern Telehealth Care,{" "}
            <br />
            <span className="public-hero__accent">Made Simple.</span>
          </>
        )}
        figures={(
          <>
            <span>
              <strong>$65</strong>
              <span>flat open-practice first visit</span>
            </span>
            <span>
              <strong>No charge</strong>
              <span>until provider review</span>
            </span>
            <span>
              <strong>Licensed</strong>
              <span>providers in your state</span>
            </span>
          </>
        )}
        visual="home"
        visualLabel="Hero photo — patient starting a care request at home"
      />

      <section className="public-section" aria-labelledby="positioning-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="How Plunge Care Helps"
            id="positioning-title"
            lede="Plunge Care is designed to make the first step easier for patients while keeping clinical decisions in licensed provider hands."
            title="A Calmer Front Door for Provider-Reviewed Care"
          />
          <div className="public-grid">
            {marketplaceHighlights.map((item) => (
              <article className="public-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="services-preview-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Services"
            id="services-preview-title"
            lede="Care begins with the information you share, then a provider determines whether the request is appropriate."
            title="Support for Online Care Requests"
          />
          <div className="public-grid">
            {serviceCategories.map((item) => (
              <article className="public-card" key={item.title}>
                {item.eyebrow ? <p className="public-eyebrow">{item.eyebrow}</p> : null}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.href && item.label ? (
                  <a className="public-card__link" href={item.href}>{item.label}</a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN LOCK t29: the design requires one full-bleed scrim band per
          page; the repo had no scrim section. Copy below is the reference's —
          the two strings are NEW (no publicContent source) and are flagged in
          the summary for a ruling. */}
      <section aria-label="Provider review assurance" className="public-section public-section--scrim">
        <div aria-hidden="true" className="public-media public-media--scrim public-media--photo">
          <img alt="" src={forProvidersHeroUrl} />
        </div>
        <div className="public-container">
          <div>
            <h2>Reviewed by a Licensed Provider in Your State</h2>
            <p>Submitting a request does not guarantee approval, treatment, or a prescription.</p>
          </div>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="process-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="How It Works"
            id="process-title"
            lede="Share your care needs, receive provider review, and follow clear next steps."
            title="A Trustworthy Path from Request to Review"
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

      <section className="public-section public-section--band" aria-labelledby="patient-value-title">
        <div className="public-container public-grid public-grid--two">
          <article>
            <p className="public-eyebrow">Patients</p>
            <h2 id="patient-value-title">Convenience With Provider Review at the Center</h2>
            <p>
              Start from home, understand what information may be needed, and know when a provider has reviewed the request.
            </p>
            <LinkButton href={publicRoutes.services} variant="secondary">
              Review services
            </LinkButton>
          </article>
          <article>
            <p className="public-eyebrow">Providers</p>
            <h2>Participate in a Modern Care Marketplace</h2>
            <p>
              Plunge Care helps providers reach patients seeking online care while preserving provider-led clinical judgment.
            </p>
            <LinkButton href={publicRoutes.forProviders} variant="secondary">
              Learn about providers
            </LinkButton>
          </article>
        </div>
      </section>

      {/* 29a: pricingItems verbatim as white rows beside a paired photo;
          the Laboratory Safeguard note keeps its exact string. */}
      <section className="public-section" aria-labelledby="pricing-preview-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Pricing"
            id="pricing-preview-title"
            lede="Applicable charges are shown before payment. Laboratory requests preserve the required pre-review safeguard."
            title="Pricing Clarity Before Applicable Payment Steps"
          />
          <div className="public-media-split">
            <div className="public-price-list">
              {pricingItems.map((item) => (
                <div className="public-price-row" key={item.label}>
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
              <div className="public-note public-note--info" aria-labelledby="lab-note-title">
                <h3 id="lab-note-title">Laboratory Safeguard</h3>
                <p>No charge until provider review.</p>
              </div>
              <div className="public-actions">
                <LinkButton href={publicRoutes.pricing}>{publicCtas.seePricing.label}</LinkButton>
              </div>
            </div>
            <div aria-hidden="true" className="public-media public-media--pricing public-media--photo">
              <img alt="" src={forPatientsPortalUserUrl} />
            </div>
          </div>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="faq-preview-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="FAQ"
            id="faq-preview-title"
            lede="A few core questions are available here, with more detail organized by topic."
            title="Questions Before Getting Started"
          />
          <Accordion defaultOpenIds={[homepageFaqs[0]?.id ?? ""]} items={homepageFaqs} />
          <div className="public-actions">
            <LinkButton href={publicRoutes.faq} variant="secondary">
              View all questions
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="public-section" aria-labelledby="final-cta-title">
        <div className="public-container">
          <div>
            <div>
              <p className="public-eyebrow">Next Step</p>
              <h2 id="final-cta-title">Ready to Understand Your Options?</h2>
              <p>
                Review service categories, pricing timing, and common questions before beginning the secure care path.
              </p>
            </div>
            <div className="public-actions">
              <LinkButton href={publicCtas.startCare.href} size="lg">{publicCtas.startCare.label}</LinkButton>
              <LinkButton href={publicRoutes.services} size="lg" variant="secondary">Explore first</LinkButton>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
