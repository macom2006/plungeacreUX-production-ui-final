import forPatientsHomeCareUrl from "../../assets/for-patients-home-care.jpg";
import { LinkButton } from "../../components/ui";
import { pricingItems, pricingPrinciples, publicCtas } from "../../lib/publicContent";
import { publicRoutes } from "../../lib/routes";
import { PageHero, PublicPageShell, SectionHeader } from "./pageHelpers";

export function PricingPage() {
  return (
    <PublicPageShell pathname={publicRoutes.pricing}>
      <PageHero
        actions={(
          <>
            <LinkButton href={publicCtas.startCare.href} size="lg">
              {publicCtas.startCare.label}
            </LinkButton>
            <LinkButton href={publicRoutes.faq} size="lg" variant="secondary">
              Pricing FAQ
            </LinkButton>
          </>
        )}
        eyebrow="Pricing"
        figures={(
          <>
            <span>
              <strong>$65</strong>
              <span>flat initial visit</span>
            </span>
            <span>
              <strong>+$15</strong>
              <span>platform fee</span>
            </span>
            <span>
              <strong>$0</strong>
              <span>labs before review</span>
            </span>
          </>
        )}
        lede="See when charges are presented, what listed fees cover, and how laboratory requests are handled after provider review."
        title={(
          <>
            Clear Pricing Timing{" "}
            <br />
            <span className="public-hero__accent">Before Payment</span>
          </>
        )}
        visual="pricing"
        visualLabel="Photo — patient reviewing her Plunge Care dashboard"
      />

      <section className="public-section" aria-labelledby="pricing-values-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Pricing Basics"
            id="pricing-values-title"
            lede="These values are shown as separate pricing references. Any applicable final charge is presented before payment."
            title="What Patients Can Expect to See"
          />
          <div className="public-pricing-list">
            {pricingItems.map((item) => (
              <article className="public-pricing-item" key={item.label}>
                <div>
                  <h2>{item.label}</h2>
                  <p>{item.description}</p>
                </div>
                <strong className="public-pricing-item__value">{item.value}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* t30 30c: the laboratory safeguard stated once, full-bleed, between
          the value list and the principles grid. */}
      <section aria-label="Laboratory review safeguard" className="public-section public-section--scrim">
        <div aria-hidden="true" className="public-media public-media--scrim public-media--photo">
          <img alt="" src={forPatientsHomeCareUrl} />
        </div>
        <div className="public-container">
          <div>
            <h2>No Charge Until Provider Review</h2>
            <p>Laboratory requests are reviewed before any lab charge appears.</p>
          </div>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="pricing-principles-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Safeguards"
            id="pricing-principles-title"
            lede="Pricing is easiest to understand when provider fees, platform fees, and lab request timing stay clear."
            title="Payment Timing That Is Easier to Understand"
          />
          <div className="public-grid">
            {pricingPrinciples.map((item) => (
              <article className="public-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section" aria-labelledby="lab-charge-title">
        <div className="public-container public-grid public-grid--two">
          <div className="public-note" aria-labelledby="lab-charge-title">
            <h2 id="lab-charge-title">Laboratory Request Timing</h2>
            <p>No charge until provider review.</p>
          </div>
          <div className="public-note public-note--info" aria-labelledby="provider-fees-title">
            <h2 id="provider-fees-title">Provider Fees</h2>
            <p>Provider fees may vary and are shown before payment when they apply.</p>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
