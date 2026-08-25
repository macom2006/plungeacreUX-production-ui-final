import { LinkButton, Accordion } from "../../components/ui";
import { faqItems, providerBenefits, publicCtas } from "../../lib/publicContent";
import { publicRoutes } from "../../lib/routes";
import { PageHero, PublicPageShell, SectionHeader } from "./pageHelpers";

const providerFaqs = faqItems
  .filter((item) => item.category === "providers" || item.category === "account-and-privacy")
  .map((item) => ({ content: <p>{item.answer}</p>, id: item.id, title: item.question }));

const joiningSteps = [
  {
    description: "Review how Plunge Care connects patients seeking online care with licensed provider review.",
    title: "Learn the Marketplace",
  },
  {
    description: "Provider participation may require profile details, state license information, fees, and W-9 information.",
    title: "Prepare Participation Details",
  },
  {
    description: "Access the provider area when secure sign-in is available and follow any requested next steps.",
    title: "Access the Provider Area",
  },
];

export function ProvidersPage() {
  return (
    <PublicPageShell pathname={publicRoutes.forProviders}>
      <PageHero
        actions={(
          <>
            <LinkButton href={publicCtas.signIn.href} size="lg">
              Access provider area
            </LinkButton>
            <LinkButton href={publicRoutes.faq} size="lg" variant="secondary">
              Review provider questions
            </LinkButton>
          </>
        )}
        eyebrow="For Providers"
        figures={(
          <>
            <span>
              <strong>Provider-led</strong>
              <span>clinical decisions</span>
            </span>
            <span>
              <strong>Per state</strong>
              <span>licence verification</span>
            </span>
            <span>
              <strong>W-9</strong>
              <span>requested at participation</span>
            </span>
          </>
        )}
        lede="Plunge Care is an online care marketplace built around licensed provider review, patient convenience, and clear participation expectations."
        title={(
          <>
            Provider Participation,{" "}
            <br />
            <span className="public-hero__accent">Presented Clearly</span>
          </>
        )}
        visual="providers"
        visualLabel="Illustration of provider marketplace participation and provider-led review"
      />

      <section className="public-section" aria-labelledby="provider-benefits-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Opportunity"
            id="provider-benefits-title"
            lede="Participating providers can consider a modern online channel while maintaining professional clinical judgment."
            title="A Care Marketplace for Licensed Providers"
          />
          <div className="public-grid">
            {providerBenefits.map((item) => (
              <article className="public-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* t30 30b: joiningSteps sit on the band as stroked numerals, so
          Providers reads denser than Services. */}
      <section className="public-section public-section--band" aria-labelledby="joining-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Joining Process"
            id="joining-title"
            lede="The exact participation steps may depend on provider qualifications, licensure, and requested documentation."
            title="What Provider Participation Can Involve"
          />
          <ol className="public-process public-process--numerals">
            {joiningSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="public-section public-section--surface" aria-labelledby="provider-faq-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Provider FAQ"
            id="provider-faq-title"
            lede="Common questions for providers considering Plunge Care."
            title="Provider Questions"
          />
          {/* t30 30b: the accordion pairs with a photo slot instead of
              standing alone. */}
          <div className="public-media-split">
            <div>
              <Accordion defaultOpenIds={[providerFaqs[0]?.id ?? ""]} items={providerFaqs} />
            </div>
            <div
              aria-label="Photo — clinician answering provider questions"
              className="public-media public-media--paired"
              role="img"
            >
              <span className="public-media__caption">Paired photo — clinician answering provider questions</span>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
