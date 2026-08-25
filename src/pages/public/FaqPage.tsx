import { Accordion, LinkButton } from "../../components/ui";
import { faqCategories, faqItems, type FaqCategoryId } from "../../lib/publicContent";
import { publicRoutes, temporaryRoutes } from "../../lib/routes";
import { PageHero, PublicPageShell, SectionHeader } from "./pageHelpers";

function itemsForCategory(category: FaqCategoryId) {
  return faqItems
    .filter((item) => item.category === category)
    .map((item) => ({ content: <p>{item.answer}</p>, id: item.id, title: item.question }));
}

export function FaqPage() {
  return (
    <PublicPageShell pathname={publicRoutes.faq}>
      <PageHero
        eyebrow="FAQ"
        lede="Answers to common questions about provider review, pricing timing, laboratory requests, and account access."
        title={(
          <>
            Questions About{" "}
            <br />
            <span className="public-hero__accent">Plunge Care</span>
          </>
        )}
        visual="faq"
        visualLabel="Photo — patient at home reviewing results and messaging her care team"
      />

      <section className="public-section" aria-labelledby="faq-title">
        <div className="public-container">
          <SectionHeader
            eyebrow="Questions"
            id="faq-title"
            lede="Browse by topic before beginning care or accessing your account."
            title="Frequently Asked Questions"
          />
          {/* t30 30d: a topic rail (design addition for cross-group
              navigation) sits beside the groups; empty categories are
              skipped exactly as the groups themselves skip them. */}
          <div className="public-faq-layout">
            <nav aria-label="FAQ topics" className="public-faq-rail">
              <p className="public-eyebrow">Topics</p>
              {faqCategories.map((category) =>
                itemsForCategory(category.id).length === 0 ? null : (
                  <a href={`#faq-category-${category.id}`} key={category.id}>
                    {category.label}
                  </a>
                ),
              )}
            </nav>
            <div className="public-faq-groups">
              {faqCategories.map((category) => {
                const items = itemsForCategory(category.id);
                if (items.length === 0) return null;

                return (
                  <section
                    aria-labelledby={`faq-category-${category.id}`}
                    className="public-faq-group"
                    key={category.id}
                  >
                    <h2 id={`faq-category-${category.id}`}>{category.label}</h2>
                    <Accordion items={items} />
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* t30 30d: a still-stuck band closes the page — the account-access
          answer is the one that sends people to support. */}
      <section aria-labelledby="faq-still-stuck-title" className="public-section public-section--band">
        <div className="public-container public-band-cta">
          <div>
            <p className="public-eyebrow">Still Stuck</p>
            <h2 id="faq-still-stuck-title">Account Access Is Being Prepared</h2>
            <p>Please return soon or contact support when an approved support channel is available.</p>
          </div>
          <div className="public-actions">
            <LinkButton href={temporaryRoutes.signIn} size="lg" variant="secondary">
              Sign in
            </LinkButton>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
