import { PublicLayout } from "../../components/layout";
import { ImageSlot } from "../../components/layout/ImageSlot";
import { Accordion, LinkButton, StatusBadge } from "../../components/ui";
import { publicRoutes, temporaryRoutes } from "../../lib/routes";
import "./HomePage.css";

/**
 * Homepage — design canvas 7a (1440) / 7b (390), the visual quality bar for
 * every public page. Copy is the canvas's, with headings Title Cased per the
 * still-binding AGENTS.md casing clause. Photography is unchosen: every image
 * is a slot naming its subject. The pricing rail deliberately carries no
 * dollar figures — amounts come from the server pricing resolver, and the
 * shipped no-money invariant on this page is preserved pending a product
 * ruling on the drawn "Example" receipt.
 */

const trustStrip = [
  "Licensed providers",
  "HIPAA-secure",
  "Transparent pricing",
  "No insurance needed",
  "Secure messaging",
];

const pathSteps = [
  {
    body: "Submit a prescription, lab, or message request anytime from your secure portal.",
    numeral: "01",
    title: "Request Care On Your Schedule",
  },
  {
    body: "A licensed clinician in your state reviews your request and responds with clear next steps.",
    numeral: "02",
    title: "A Licensed Provider Reviews Every Request",
  },
  {
    body: "Track requests, messages, prescriptions, results, and billing in one secure place.",
    numeral: "03",
    title: "Everything In One Private Portal",
  },
];

const patientPath = [
  { lead: "Create your account", rest: "set up in minutes and tell us about your needs." },
  { lead: "Choose what you need", rest: "request a prescription, lab, or secure message." },
  { lead: "Track your care", rest: "messages, labs, prescriptions, and billing in one place." },
];

const providerPath = [
  { lead: "Review incoming requests", rest: "see structured intake and patient context at a glance." },
  { lead: "Message patients securely", rest: "HIPAA-secure threads with full care history." },
  { lead: "Approve, decline, or follow up", rest: "clear decisions with clinical notes preserved." },
];

const portalPreviewRows = [
  { badge: "In Review", date: "May 28, 2025", title: "Prescription Renewal: Lisinopril", tone: "information" as const },
  { badge: "Approved", date: "May 27, 2025", title: "Lab Order: Basic Metabolic Panel", tone: "success" as const },
  { badge: "New", date: "May 26, 2025", title: "Secure Message With Provider", tone: "neutral" as const },
  { badge: "Completed", date: "May 25, 2025", title: "Weight Loss Program", tone: "success" as const },
];

const serviceChips = [
  "Prescription refills",
  "Weight loss / GLP-1",
  "Lab testing",
  "Birth control",
  "Men's health",
  "Women's health",
];

const serviceCards = [
  { body: "Medications sent securely to your pharmacy.", title: "Prescription Requests" },
  { body: "No charge for labs until provider review.", title: "Lab Testing" },
  { body: "Ongoing plans with regular provider check-ins.", title: "Weight Loss / GLP-1" },
  { body: "Discreet requests, reviewed by a licensed provider.", title: "Men's Health" },
  { body: "Birth control, refills, and routine needs.", title: "Women's Health" },
  { body: "Share photos; a provider responds with next steps.", title: "Dermatology" },
  { body: "Everyday concerns, without the waiting room.", title: "General Care" },
  { body: "Seasonal and ongoing symptom support.", title: "Respiratory Care" },
];

const careTeamPoints = [
  { body: "Every provider's state license is verified before they can practice.", title: "Verified Licensure" },
  { body: "You're connected with a provider licensed where you live.", title: "Matched To Your State" },
  { body: "A licensed provider personally reviews each request.", title: "Reviewed By A Real Clinician" },
];

const pricingRows = [
  { body: "Before you confirm — always.", title: "Exact Price Shown" },
  { body: "Varies by provider, shown upfront.", title: "Provider Fee" },
  { body: "Flat and itemized.", title: "Platform Fee" },
  { body: "No charge for labs until provider review.", title: "Labs" },
  { body: "View, download, and track in your portal.", title: "Receipts & Invoices" },
  { body: "Pay securely with your preferred method.", title: "Payments" },
];

const receiptRows = [
  { note: "Set by your provider", title: "Provider Fee", value: "Shown upfront" },
  { note: "Flat, itemised", title: "Platform Fee", value: "Shown upfront" },
  { note: "No charge until provider review", title: "Lab Order", value: "No charge" },
];

const faqItems = [
  {
    content: "Start a care request from your portal. A licensed provider in your state reviews it and responds with clear next steps.",
    id: "faq-how",
    title: "How Does Plunge Care Work?",
  },
  {
    content: "Yes. Request new prescriptions or refills; medications are sent securely to your pharmacy after provider review.",
    id: "faq-rx",
    title: "Can I Request Prescriptions?",
  },
  {
    content: "Yes. Lab orders carry no charge until provider review, and results are released to your portal by your provider.",
    id: "faq-labs",
    title: "Can I Request Lab Tests?",
  },
  {
    content: "Most requests receive a response within one business day, and you're messaged in your portal the moment there's an update.",
    id: "faq-speed",
    title: "How Fast Will A Provider Respond?",
  },
  {
    content: "The exact applicable price is shown before you confirm, and every receipt and invoice stays in your portal.",
    id: "faq-billing",
    title: "How Does Billing Work?",
  },
  {
    content: "No. Plunge Care is not for emergencies. If this is a medical emergency, call 911.",
    id: "faq-emergency",
    title: "Is Plunge Care For Emergencies?",
  },
];

export function HomePage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="home-eyebrow">Trusted Telehealth Marketplace</p>
          <h1>Modern Telehealth Care, Made Simple.</h1>
          <p className="home-hero__lede">
            Plunge Care connects patients with licensed providers for prescriptions, lab testing,
            secure messaging, and ongoing care support — all in one private portal.
          </p>
          <div className="home-cta-row">
            <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
            <LinkButton href={publicRoutes.services} variant="secondary">
              Browse services
            </LinkButton>
          </div>
          <p className="home-hero__aside">
            Are you a clinician? <a href={publicRoutes.forProviders}>Join as a provider</a>
          </p>
        </div>
        <div className="home-hero__visual">
          <ImageSlot ratio="4 / 5" subject="Hero portrait — drop your photo" />
          <div className="home-hero__float home-hero__float--rx">
            <strong>Prescription Sent</strong>
            <span>Walgreens Pharmacy</span>
          </div>
          <div className="home-hero__float home-hero__float--appt">
            <strong>Appointment Confirmed</strong>
            <span>Mon, May 26 · 10:00 AM</span>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Trust points" className="home-trust">
        {trustStrip.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      {/* Path: outlined numerals */}
      <section className="home-section" aria-labelledby="home-path-title">
        <div className="home-section__header">
          <p className="home-eyebrow">How Plunge Care Works</p>
          <h2 id="home-path-title">A Clear Path From Request To Care.</h2>
          <p>Three simple steps from request to care — all in one secure place.</p>
        </div>
        <div className="home-path">
          {pathSteps.map((step) => (
            <div className="home-path__step" key={step.numeral}>
              <span aria-hidden="true" className="home-path__numeral">{step.numeral}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="home-cta-row">
          <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
          <LinkButton href={publicRoutes.services} variant="secondary">
            See our services
          </LinkButton>
        </div>
      </section>

      {/* Two paths */}
      <section className="home-section home-section--soft" aria-labelledby="home-paths-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Choose Your Path</p>
          <h2 id="home-paths-title">Care For Patients. A Network For Providers.</h2>
          <p>Patients start the request. Providers review and guide the next step.</p>
        </div>
        <div className="home-two-paths">
          <article className="home-card">
            <p className="home-eyebrow">For Patients</p>
            <h3>Start Your Care</h3>
            <p>
              Start a care request, message your provider, review pricing, and track everything in
              one secure portal.
            </p>
            <ul>
              {patientPath.map((item) => (
                <li key={item.lead}>
                  <strong>{item.lead}</strong> — {item.rest}
                </li>
              ))}
            </ul>
            <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
          </article>
          <article className="home-card">
            <p className="home-eyebrow">For Providers</p>
            <h3>Practice On Plunge Care</h3>
            <p>
              Join a modern telehealth marketplace built for reviewing requests, secure messaging,
              labs, prescriptions, and transparent payouts.
            </p>
            <ul>
              {providerPath.map((item) => (
                <li key={item.lead}>
                  <strong>{item.lead}</strong> — {item.rest}
                </li>
              ))}
            </ul>
            <LinkButton href={publicRoutes.forProviders} variant="secondary">
              Join as a provider
            </LinkButton>
          </article>
        </div>
      </section>

      {/* Portal preview */}
      <section className="home-section" aria-labelledby="home-platform-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Two Experiences, One Platform</p>
          <h2 id="home-platform-title">One Platform For Patients And Providers.</h2>
          <p>
            Patients start requests, message their provider, and track labs, prescriptions, and
            billing in one secure portal — while providers review, prescribe, and get paid from a
            single clinical workspace.
          </p>
        </div>
        <div className="home-portal-frame" aria-label="Patient portal preview" role="img">
          <div className="home-portal-frame__chrome">
            <span className="home-portal-frame__url">app.plungecare.com/dashboard</span>
          </div>
          <div className="home-portal-frame__body">
            <div className="home-portal-frame__nav">
              <span className="home-portal-frame__brand">Plunge <em>Care</em></span>
              {["Dashboard", "Requests", "Messages", "Labs", "Billing", "Profile"].map((item, index) => (
                <span className={index === 0 ? "is-active" : undefined} key={item}>{item}</span>
              ))}
            </div>
            <div>
              <h3>Good Afternoon, Sarah</h3>
              <p>Your care is organized in one place.</p>
              <div className="home-portal-frame__rows">
                {portalPreviewRows.map((row) => (
                  <div key={row.title}>
                    <span>
                      <strong>{row.title}</strong>
                      <time>{row.date}</time>
                    </span>
                    <StatusBadge tone={row.tone}>{row.badge}</StatusBadge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="home-two-paths home-two-paths--tight">
          <article className="home-card home-card--link">
            <h3>Patient Portal</h3>
            <p>Requests, messages, labs, prescriptions, and billing in one place.</p>
            <a href="/patient">Explore the patient portal</a>
          </article>
          <article className="home-card home-card--link">
            <h3>Provider Workspace</h3>
            <p>Patient context, secure messaging, labs, prescriptions, and payouts.</p>
            <a href="/provider">See the provider workspace</a>
          </article>
        </div>
      </section>

      {/* Services */}
      <section className="home-section home-section--soft" aria-labelledby="home-services-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Care For What Matters</p>
          <h2 id="home-services-title">Care Access, Simplified Across Your Health Needs.</h2>
          <p>Start with the care request that fits your need.</p>
        </div>
        <div className="home-chip-row" aria-label="Popular care requests">
          {serviceChips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
        <div className="home-service-grid">
          {serviceCards.map((card) => (
            <article className="home-card home-card--service" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
        <p className="home-section__note">
          The exact applicable price is shown before you confirm.{" "}
          <a href={publicRoutes.services}>Browse all services →</a>
        </p>
      </section>

      {/* Full-bleed scrim band */}
      <section className="home-band-photo" aria-label="A licensed clinician reviews every request">
        <ImageSlot ratio="16 / 5" shape="rect" subject="Full-bleed clinician band — drop your photo" />
        <div className="home-band-photo__scrim">
          <h2>A Licensed Clinician Reviews Every Request.</h2>
        </div>
      </section>

      {/* Care team (band) */}
      <section className="home-band" aria-labelledby="home-careteam-title">
        <div className="home-section__header">
          <p className="home-eyebrow home-eyebrow--inverse">Care Team</p>
          <h2 id="home-careteam-title">
            Every Provider On Plunge Care Is A Verified, State-Licensed Clinician Who Personally
            Reviews Your Request.
          </h2>
        </div>
        <div className="home-careteam">
          <article className="home-card home-card--provider">
            <div className="home-card__avatar">
              <ImageSlot ratio="1 / 1" shape="circle" subject="Provider headshot" />
            </div>
            <h3>NP Evelyn Mambo</h3>
            <p>Family Nurse Practitioner · Weight Management, Primary Care</p>
            <StatusBadge tone="success">Verified Provider</StatusBadge>
            <p className="home-card__meta">Licensed in TX, FL, AZ, NM, MD · Verified by Plunge Care</p>
          </article>
          <div className="home-careteam__points">
            {careTeamPoints.map((point) => (
              <div key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            ))}
            <div className="home-cta-row">
              <LinkButton href={publicRoutes.forProviders}>Apply as a provider</LinkButton>
              <LinkButton href={publicRoutes.forProviders} variant="secondary">
                See how the network works
              </LinkButton>
            </div>
            <p className="home-careteam__chips">
              <span>All 50 states</span>
              <span>Licensed where you live</span>
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="home-section" aria-labelledby="home-pricing-title">
        <div className="home-pricing">
          <div>
            <div className="home-section__header">
              <p className="home-eyebrow">Transparent Pricing</p>
              <h2 id="home-pricing-title">Clear Pricing. No Surprise Bills.</h2>
              <p>
                The exact applicable price is shown before you confirm. No hidden fees and no
                insurance games.
              </p>
            </div>
            <dl className="home-pricing__rows">
              {pricingRows.map((row) => (
                <div key={row.title}>
                  <dt>{row.title}</dt>
                  <dd>{row.body}</dd>
                </div>
              ))}
            </dl>
            <div className="home-cta-row">
              <LinkButton href={temporaryRoutes.startCare}>Get started</LinkButton>
              <LinkButton href={publicRoutes.forProviders} variant="secondary">
                See provider benefits
              </LinkButton>
            </div>
          </div>
          <div className="home-receipt" aria-label="Before you confirm" role="group">
            <div className="home-receipt__head">
              <h3>Before You Confirm</h3>
              <span>Example</span>
            </div>
            {receiptRows.map((row) => (
              <div className="home-receipt__row" key={row.title}>
                <span>
                  <strong>{row.title}</strong>
                  <em>{row.note}</em>
                </span>
                <span className="home-receipt__value">{row.value}</span>
              </div>
            ))}
            <div className="home-receipt__total">
              <span>
                <strong>Total</strong>
                <em>Shown before you confirm</em>
              </span>
              <span className="home-receipt__value home-receipt__value--total">
                Exact price at checkout
              </span>
            </div>
            <p>The exact applicable price appears before you submit — never after.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-section home-section--soft" aria-labelledby="home-faq-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Common Questions</p>
          <h2 id="home-faq-title">Frequently Asked Questions.</h2>
          <p>Everything you need to know before you send your first request.</p>
        </div>
        <div className="home-faq">
          <Accordion items={faqItems} />
        </div>
        <p className="home-section__note">
          <a href={publicRoutes.faq}>View all FAQs</a>
        </p>
      </section>

      {/* Closing CTA band */}
      <section className="home-closing" aria-labelledby="home-closing-title">
        <div className="home-closing__copy">
          <p className="home-eyebrow home-eyebrow--inverse">Trusted By Patients. Loved By Providers.</p>
          <h2 id="home-closing-title">Start With Plunge Care.</h2>
          <p>
            One platform, two experiences. Whether you need care or provide care, Plunge Care keeps
            requests, messaging, billing, and next steps organized in one secure platform.
          </p>
          <div className="home-cta-row">
            <LinkButton href={temporaryRoutes.startCare}>I'm a patient — start a care request</LinkButton>
            <LinkButton className="home-closing__secondary" href={publicRoutes.forProviders} variant="secondary">
              I'm a provider — join the network
            </LinkButton>
          </div>
          <p className="home-closing__disclaimer">
            Provider review required. Not for emergencies. If this is a medical emergency, call 911.
          </p>
        </div>
        <div className="home-closing__visual">
          <ImageSlot ratio="9 / 16" subject="Mobile app still — drop your image" />
        </div>
      </section>
    </PublicLayout>
  );
}
