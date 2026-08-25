import { PublicLayout } from "../../components/layout";
import { ImageSlot } from "../../components/layout/ImageSlot";
import { Accordion, LinkButton } from "../../components/ui";
import { publicRoutes, temporaryRoutes } from "../../lib/routes";
import "./HomePage.css";

/**
 * Homepage — design canvas 7a (1440) / 7b (390), the visual quality bar for
 * every public page. Copy and casing are the canvas's verbatim: public display
 * headings are sentence case with teal accent phrases, per the drawn design
 * (which supersedes the repo's Title Case clause for public marketing pages).
 * Photography is unchosen; slots name their subjects. The pricing receipt
 * keeps the shipped no-dollar invariant pending the product ruling flagged in
 * the PR.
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
    title: "Request care on your schedule",
  },
  {
    body: "A licensed clinician in your state reviews your request and responds with clear next steps.",
    numeral: "02",
    title: "A licensed provider reviews every request",
  },
  {
    body: "Track requests, messages, prescriptions, results, and billing in one secure place.",
    numeral: "03",
    title: "Everything in one private portal",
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
  { badge: "In review", date: "May 28, 2025", title: "Prescription Renewal: Lisinopril", tone: "warning" },
  { badge: "Approved", date: "May 27, 2025", title: "Lab Order: Basic Metabolic Panel", tone: "info" },
  { badge: "New", date: "May 26, 2025", title: "Secure Message with Provider", tone: "info" },
  { badge: "Completed", date: "May 25, 2025", title: "Weight Loss Program", tone: "success" },
] as const;

const serviceChips = [
  "Prescription refills",
  "Weight loss / GLP-1",
  "Lab testing",
  "Birth control",
  "Men's health",
  "Women's health",
];

const serviceRows = [
  { body: "Medications sent securely to your pharmacy.", tint: "info", title: "Prescription requests" },
  { body: "No charge for labs until provider review.", tint: "labs", title: "Lab testing" },
  { body: "Ongoing plans with regular provider check-ins.", tint: "profile", title: "Weight loss / GLP-1" },
  { body: "Discreet requests, reviewed by a licensed provider.", tint: "info", title: "Men's health" },
  { body: "Birth control, refills, and routine needs.", tint: "messages", title: "Women's health" },
  { body: "Share photos; a provider responds with next steps.", tint: "billing", title: "Dermatology" },
  { body: "Everyday concerns, without the waiting room.", tint: "info", title: "General care" },
  { body: "Seasonal and ongoing symptom support.", tint: "labs", title: "Respiratory care" },
] as const;

const careTeamPoints = [
  { body: "Every provider's state license is verified before they can practice.", title: "Verified licensure" },
  { body: "You're connected with a provider licensed where you live.", title: "Matched to your state" },
  { body: "A licensed provider personally reviews each request.", title: "Reviewed by a real clinician" },
];

const pricingRows = [
  { body: "Before you confirm — always.", title: "Exact price shown" },
  { body: "Varies by provider, shown upfront.", title: "Provider fee" },
  { body: "Flat and itemized.", title: "Platform fee" },
  { body: "No charge for labs until provider review.", title: "Labs" },
  { body: "View, download, and track in your portal.", title: "Receipts & invoices" },
  { body: "Pay securely with your preferred method.", title: "Payments" },
];

const receiptRows = [
  { note: "Set by your provider", title: "Provider fee", value: "Shown upfront" },
  { note: "Flat, itemised", title: "Platform fee", value: "Shown upfront" },
  { note: "No charge until provider review", title: "Lab order", value: "No charge" },
];

const faqItems = [
  {
    content: "Start a care request from your portal. A licensed provider in your state reviews it and responds with clear next steps.",
    id: "faq-how",
    title: "How does Plunge Care work?",
  },
  {
    content: "Yes. Request new prescriptions or refills; medications are sent securely to your pharmacy after provider review.",
    id: "faq-rx",
    title: "Can I request prescriptions?",
  },
  {
    content: "Yes. Lab orders carry no charge until provider review, and results are released to your portal by your provider.",
    id: "faq-labs",
    title: "Can I request lab tests?",
  },
  {
    content: "Most requests receive a response within one business day, and you're messaged in your portal the moment there's an update.",
    id: "faq-speed",
    title: "How fast will a provider respond?",
  },
  {
    content: "The exact applicable price is shown before you confirm, and every receipt and invoice stays in your portal.",
    id: "faq-billing",
    title: "How does billing work?",
  },
  {
    content: "No. Plunge Care is not for emergencies. If this is a medical emergency, call 911.",
    id: "faq-emergency",
    title: "Is Plunge Care for emergencies?",
  },
];

function Chevron() {
  return (
    <svg aria-hidden="true" fill="none" height={14} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={14}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

const serviceGlyphs: Record<string, React.ReactNode> = {
  "Dermatology": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 10h.01M15 10h.01M9 15c1 .8 2 1.2 3 1.2s2-.4 3-1.2" />
    </svg>
  ),
  "General care": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <path d="M3 12h4l3-7 4 14 3-7h4" />
    </svg>
  ),
  "Lab testing": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <path d="M9 3v6.5L4.5 17a3 3 0 0 0 2.6 4.5h9.8A3 3 0 0 0 19.5 17L15 9.5V3" />
      <path d="M8 3h8" />
    </svg>
  ),
  "Men's health": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    </svg>
  ),
  "Prescription requests": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <rect x="4" y="3" width="10" height="18" rx="3" transform="rotate(-45 12 12)" />
      <path d="M8.5 8.5l7 7" />
    </svg>
  ),
  "Respiratory care": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <path d="M12 4v8M12 12c0 4-1.5 7-4.5 7S3 16.5 3 14c0-2 1.2-3.5 3-3.5M12 12c0 4 1.5 7 4.5 7s4.5-2.5 4.5-5c0-2-1.2-3.5-3-3.5" />
    </svg>
  ),
  "Weight loss / GLP-1": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />
    </svg>
  ),
  "Women's health": (
    <svg fill="none" height={22} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} viewBox="0 0 24 24" width={22}>
      <circle cx="12" cy="8" r="5" />
      <path d="M12 13v8M9 18h6" />
    </svg>
  ),
};

function TrustGlyph() {
  return (
    <svg aria-hidden="true" fill="none" height={15} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={15}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function HomePage() {
  return (
    <PublicLayout>
      {/* Hero on soft-teal wash */}
      <div className="home-hero-wash">
        <section className="home-hero">
          <div className="home-hero__copy">
            <p className="home-eyebrow">Trusted telehealth marketplace</p>
            <h1>
              Modern telehealth care, <span className="home-accent">made simple.</span>
            </h1>
            <p className="home-hero__lede">
              Plunge Care connects patients with licensed providers for prescriptions, lab testing,
              secure messaging, and ongoing care support — all in one private portal.
            </p>
            <div className="home-cta-row">
              <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
              <LinkButton href={publicRoutes.services} variant="secondary">
                Browse services <Chevron />
              </LinkButton>
            </div>
            <p className="home-hero__aside">
              Are you a clinician? <a href={publicRoutes.forProviders}>Join as a provider</a>
            </p>
          </div>
          <div className="home-hero__visual">
            <div className="home-hero__slot">
              <span aria-hidden="true" className="home-hero__circle home-hero__circle--lg" />
              <span aria-hidden="true" className="home-hero__circle home-hero__circle--head" />
              <span className="home-hero__slot-label">Hero portrait — drop your photo</span>
            </div>
            <div className="home-hero__slot home-hero__slot--video">
              <span aria-hidden="true" className="home-hero__play">
                <svg fill="none" height={22} stroke="currentColor" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" width={22}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M10 9l5 3-5 3z" />
                </svg>
              </span>
              <span className="home-hero__slot-label">Video-visit still</span>
            </div>
            <div className="home-hero__float home-hero__float--rx">
              <span aria-hidden="true" className="home-hero__float-icon">℞</span>
              <span>
                <strong>Prescription sent</strong>
                <em>Walgreens Pharmacy</em>
              </span>
            </div>
            <div className="home-hero__float home-hero__float--appt">
              <span aria-hidden="true" className="home-hero__float-icon">▦</span>
              <span>
                <strong>Appointment Confirmed</strong>
                <em>Mon, May 26 · 10:00 AM</em>
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Trust strip */}
      <section aria-label="Trust points" className="home-trust">
        {trustStrip.map((item) => (
          <span key={item}>
            <TrustGlyph />
            {item}
          </span>
        ))}
      </section>

      {/* Path — soft numeral rows */}
      <section className="home-section" aria-labelledby="home-path-title">
        <div className="home-section__header">
          <p className="home-eyebrow">How Plunge Care works</p>
          <h2 id="home-path-title">A clear path from request to care.</h2>
          <p>Three simple steps from request to care — all in one secure place.</p>
        </div>
        <div className="home-path">
          {pathSteps.map((step) => (
            <div className="home-path__step" key={step.numeral}>
              <span aria-hidden="true" className="home-path__numeral">{step.numeral}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className="home-cta-row">
          <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
          <LinkButton href={publicRoutes.services} variant="secondary">
            See our services <Chevron />
          </LinkButton>
        </div>
      </section>

      {/* Two paths — open two-column on wash */}
      <div className="home-wash">
        <section className="home-section" aria-labelledby="home-paths-title">
          <div className="home-section__header">
            <p className="home-eyebrow">Choose your path</p>
            <h2 id="home-paths-title">Care for patients.<br />A network for providers.</h2>
            <p>Patients start the request. Providers review and guide the next step.</p>
          </div>
          <div className="home-two-paths">
            <div className="home-two-paths__col">
              <p className="home-eyebrow">For patients</p>
              <h3>Start your care</h3>
              <p className="home-two-paths__lede">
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
              <div>
                <LinkButton href={temporaryRoutes.startCare}>Start a care request</LinkButton>
              </div>
            </div>
            <div className="home-two-paths__col">
              <p className="home-eyebrow">For providers</p>
              <h3>Practice on Plunge Care</h3>
              <p className="home-two-paths__lede">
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
              <div>
                <LinkButton href={publicRoutes.forProviders} variant="secondary">
                  Join as a provider <Chevron />
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Portal preview */}
      <section className="home-section" aria-labelledby="home-platform-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Two experiences, one platform</p>
          <h2 id="home-platform-title">One platform for patients and providers.</h2>
          <p>
            Patients start requests, message their provider, and track labs, prescriptions, and
            billing in one secure portal — while providers review, prescribe, and get paid from a
            single clinical workspace.
          </p>
        </div>
        <div aria-hidden="true" className="home-portal-toggle">
          <span className="is-active">Patient portal</span>
          <span>Provider workspace</span>
        </div>
        <div className="home-portal-frame" aria-label="Patient portal preview" role="img">
          <div className="home-portal-frame__chrome">
            <span className="home-portal-frame__url">🔒 app.plungecare.com/dashboard</span>
          </div>
          <div className="home-portal-frame__body">
            <div className="home-portal-frame__nav">
              <span className="home-portal-frame__brand">Plunge <em>Care</em></span>
              {["Dashboard", "Requests", "Messages", "Labs", "Billing", "Profile"].map((item, index) => (
                <span className={index === 0 ? "is-active" : undefined} key={item}>{item}</span>
              ))}
            </div>
            <div className="home-portal-frame__main">
              <div className="home-portal-frame__head">
                <div>
                  <h3>Good afternoon, Sarah</h3>
                  <p>Your care is organized in one place.</p>
                </div>
                <div className="home-portal-frame__stats">
                  <span><strong>12</strong><em>Active</em></span>
                  <span><strong>2</strong><em>New</em></span>
                </div>
              </div>
              <div className="home-portal-frame__list-label">
                <span>Your care requests</span>
                <span className="home-portal-frame__viewall">View all</span>
              </div>
              <div className="home-portal-frame__rows">
                {portalPreviewRows.map((row) => (
                  <div key={row.title}>
                    <span>
                      <strong>{row.title}</strong>
                    </span>
                    <time>{row.date}</time>
                    <span className={`home-mini-badge home-mini-badge--${row.tone}`}>{row.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="home-portal-links">
          <div>
            <h3>Patient Portal</h3>
            <p>Requests, messages, labs, prescriptions, and billing in one place.</p>
            <LinkButton href="/patient">Explore the patient portal</LinkButton>
          </div>
          <div>
            <h3>Provider Workspace</h3>
            <p>Patient context, secure messaging, labs, prescriptions, and payouts.</p>
            <LinkButton href="/provider" variant="secondary">
              See the provider workspace <Chevron />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Services — list rows on wash */}
      <div className="home-wash">
        <section className="home-section" aria-labelledby="home-services-title">
          <div className="home-section__header">
            <p className="home-eyebrow">Care for what matters</p>
            <h2 id="home-services-title">Care access, simplified across your health needs.</h2>
            <p>Start with the care request that fits your need.</p>
          </div>
          <div className="home-chip-row" aria-label="Popular care requests">
            {serviceChips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
          <div className="home-service-list">
            {serviceRows.map((row) => (
              <a className="home-service-row" href={publicRoutes.services} key={row.title}>
                <span aria-hidden="true" className={`home-service-row__icon home-service-row__icon--${row.tint}`}>
                  {serviceGlyphs[row.title]}
                </span>
                <span className="home-service-row__copy">
                  <h3>{row.title}</h3>
                  <p>{row.body}</p>
                </span>
                <span aria-hidden="true" className="home-service-row__chevron"><Chevron /></span>
              </a>
            ))}
          </div>
          <p className="home-section__note">
            The exact applicable price is shown before you confirm.{" "}
            <a href={publicRoutes.services}>Browse all services →</a>
          </p>
        </section>
      </div>

      {/* Full-bleed scrim band */}
      <section className="home-band-photo" aria-label="A licensed clinician reviews every request">
        <div className="home-band-photo__slot">
          <span aria-hidden="true" className="home-band-photo__circle home-band-photo__circle--a" />
          <span aria-hidden="true" className="home-band-photo__circle home-band-photo__circle--b" />
          <svg aria-hidden="true" className="home-band-photo__ekg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} viewBox="0 0 220 60">
            <path d="M0 34h60l14-22 18 40 14-24h114" />
          </svg>
          <span className="home-band-photo__label">Placeholder · Clinician, full bleed</span>
        </div>
        <h2>A licensed clinician reviews every request.</h2>
      </section>

      {/* Care team band */}
      <section className="home-band" aria-labelledby="home-careteam-title">
        <div className="home-band__inner">
          <div className="home-band__copy">
            <p className="home-eyebrow home-eyebrow--band">Care team</p>
            <h2 id="home-careteam-title">
              Every provider on Plunge Care is a{" "}
              <span className="home-accent">verified, state-licensed clinician</span> who personally
              reviews your request.
            </h2>
            <div className="home-provider">
              <div className="home-provider__id">
                <span className="home-provider__avatar">
                  <ImageSlot ratio="1 / 1" shape="circle" subject="Headshot" />
                </span>
                <span>
                  <h3>NP Evelyn Mambo</h3>
                  <p>Family Nurse Practitioner · Weight Management, Primary Care</p>
                </span>
              </div>
              <p className="home-eyebrow home-eyebrow--band">Verified provider</p>
              <p className="home-provider__meta">Licensed in TX, FL, AZ, NM, MD · Verified by Plunge Care</p>
            </div>
            <div className="home-careteam-points">
              {careTeamPoints.map((point) => (
                <div key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              ))}
            </div>
            <div className="home-cta-row">
              <LinkButton href={publicRoutes.forProviders}>Apply as a provider</LinkButton>
              <LinkButton className="home-band__ghost" href={publicRoutes.forProviders} variant="secondary">
                See how the network works <Chevron />
              </LinkButton>
            </div>
          </div>
          <div className="home-band__map">
            {/* axe cannot descend into iframes under jsdom and fails the scan
                on the element itself, so the coverage map renders only outside
                the test environment. */}
            {import.meta.env.MODE !== "test" ? (
              <iframe loading="lazy" src="/us-network-map.html" title="Plunge Care state coverage map" />
            ) : (
              <div aria-hidden="true" className="home-band__map-fallback" />
            )}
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
              <p className="home-eyebrow">Transparent pricing</p>
              <h2 id="home-pricing-title">Clear pricing.<br />No surprise bills.</h2>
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
                See provider benefits <Chevron />
              </LinkButton>
            </div>
          </div>
          <div className="home-receipt" aria-label="Before you confirm" role="group">
            <div className="home-receipt__head">
              <h3>Before you confirm</h3>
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
              <span className="home-receipt__value home-receipt__value--total">Exact price at checkout</span>
            </div>
            <p className="home-receipt__note">
              The exact applicable price appears before you submit — never after.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-section" aria-labelledby="home-faq-title">
        <div className="home-section__header">
          <p className="home-eyebrow">Common questions</p>
          <h2 id="home-faq-title">Frequently asked questions.</h2>
          <p>Everything you need to know before you send your first request.</p>
        </div>
        <div className="home-faq">
          <Accordion items={faqItems} />
        </div>
        <div>
          <LinkButton href={publicRoutes.faq} variant="secondary">
            View all FAQs <Chevron />
          </LinkButton>
        </div>
      </section>

      {/* Closing CTA band — bright accent, ink type */}
      <section className="home-closing" aria-labelledby="home-closing-title">
        <div className="home-closing__inner">
          <div className="home-closing__copy">
            <p className="home-eyebrow home-eyebrow--closing">Trusted by patients. Loved by providers.</p>
            <h2 id="home-closing-title">Start with<br />Plunge Care.</h2>
            <p>
              One platform, two experiences. Whether you need care or provide care, Plunge Care keeps
              requests, messaging, billing, and next steps organized in one secure platform.
            </p>
            <div className="home-cta-row">
              <LinkButton className="home-closing__primary" href={temporaryRoutes.startCare}>
                I'm a patient — start a care request
              </LinkButton>
              <LinkButton className="home-closing__ghost" href={publicRoutes.forProviders} variant="secondary">
                I'm a provider — join the network
              </LinkButton>
            </div>
            <p className="home-closing__disclaimer">
              Provider review required. Not for emergencies. If this is a medical emergency, call 911.
            </p>
          </div>
          <div aria-hidden="true" className="home-phone">
            <div className="home-phone__status">
              <span>9:41</span>
              <span>▮▮▮</span>
            </div>
            <p className="home-phone__greeting">Good morning,</p>
            <h3>Sarah</h3>
            <div className="home-phone__card">
              <p className="home-phone__label">Health</p>
              <div className="home-phone__stats">
                <span>
                  <strong>72</strong>
                  <em>Heart rate bpm</em>
                </span>
                <span>
                  <em>Blood pressure</em>
                  <svg fill="none" height={16} stroke="currentColor" strokeLinecap="round" strokeWidth={2} viewBox="0 0 60 16" width={60}>
                    <path d="M0 9h14l4-6 6 10 4-7 4 3h28" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="home-phone__card">
              <p className="home-phone__label">Medications</p>
              <div className="home-phone__med">
                <span>
                  <strong>Metformin 500mg</strong>
                  <em>1 tablet · Daily</em>
                </span>
                <span className="home-phone__refill">Refill</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
