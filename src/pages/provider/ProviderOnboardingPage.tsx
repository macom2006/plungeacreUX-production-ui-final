import { useState } from "react";
import brandMarkUrl from "../../assets/plunge-care-logo.png";
import {
  Alert,
  Button,
  Card,
  Checkbox,
  FormField,
  Input,
  LinkButton,
  RadioGroup,
  Select,
  StatusBadge,
  Stepper,
} from "../../components/ui";
import { PublicFooter } from "../../components/layout";
import {
  licenseStatusLabels,
  licenseStatusTone,
  providerLicenses,
  type LicenseStatus,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";
import "./ProviderOnboarding.css";

/**
 * Provider onboarding — reconciled against design canvas t31 (31a–31e at
 * 1440, 31g–31k at 390). Exactly four steps: Profile, per-state Licenses,
 * Fees, W-9, then a server-gated awaiting-approval screen. Fees display the
 * locked pricing model and calculate nothing. DEA is omitted pending product
 * approval. Approval and licence gating are enforced server-side; this
 * fixture surface only reflects them. The shell is its own setup header
 * (`onboarding-nav`, CODE-CHANGES §5) with the 7a public footer verbatim.
 */
const steps = ["Profile", "Licenses", "Fees", "W-9"] as const;

const pricingModel = [
  { label: "Open-practice initial visit", value: "$65.00 flat" },
  { label: "Direct or referred patient", value: "Your consultation fee plus a $15.00 platform fee" },
  { label: "Follow-up", value: "Your follow-up fee plus $14.99" },
  { label: "Laboratory orders", value: "No charge at request. Invoice issued after provider review." },
];

const licenseCardExtras: Record<
  LicenseStatus,
  { alert?: { description: string; title: string; tone: "danger" | "warning" }; documentAction: string }
> = {
  expired: {
    alert: {
      description: "Requests from this state stop routing to you until a renewed licence is verified.",
      title: "Expired",
      tone: "warning",
    },
    documentAction: "Upload document",
  },
  pending: { documentAction: "Upload document" },
  rejected: {
    alert: {
      description: "The uploaded document was unreadable. Upload a new copy to return this state to pending.",
      title: "Rejected by review",
      tone: "danger",
    },
    documentAction: "Upload document",
  },
  verified: { documentAction: "Replace document" },
};

const gatedStatusRows = [
  { badge: "Complete", label: "Profile", tone: "success" as const },
  { badge: "1 verified · 1 pending · 1 expired · 1 rejected", label: "Licenses", tone: "information" as const },
  { badge: "Complete", label: "Fees", tone: "success" as const },
  { badge: "Received 25 Aug 2026", label: "W-9", tone: "success" as const },
  { badge: "Pending review", label: "Account approval", tone: "information" as const },
];

const gatedFacts = [
  { label: "Visible now", value: "Profile, licences, fees, W-9, and this status page." },
  { label: "Not available", value: "The review queue, patient records, prescriptions, labs, and messages." },
  { label: "Not built", value: "Video visits are excluded from this phase. An availability toggle is future scope." },
];

function OnboardingNav() {
  return (
    <header className="onboarding-nav">
      <div className="onboarding-nav__inner">
        <a aria-label="Plunge Care home" className="onboarding-nav__brand" href="/">
          <img alt="" aria-hidden="true" className="onboarding-nav__mark" src={brandMarkUrl} />
          <span aria-hidden="true" className="onboarding-nav__wordmark">
            <span>Plunge</span>
            <span>Care</span>
          </span>
        </a>
        <span className="onboarding-nav__actions">
          <span>Provider setup</span>
          <LinkButton href={providerRoutes.overview} variant="secondary">
            Save and exit
          </LinkButton>
        </span>
      </div>
    </header>
  );
}

function StepHeader({ lede, title }: { lede: string; title: string }) {
  return (
    <div className="onboarding__header">
      <span className="onboarding__eyebrow">Provider setup</span>
      <h1 className="onboarding__title">{title}</h1>
      <p className="onboarding__lede">{lede}</p>
    </div>
  );
}

export function ProviderOnboardingPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="onboarding">
        <OnboardingNav />
        <main className="onboarding__main">
          <div className="onboarding__inner">
            <StepHeader
              lede="Every step is in. Approval and licence gating are enforced server-side, so this screen reflects status only."
              title="Awaiting Approval"
            />
            <div className="onboarding__grid">
              <div className="onboarding__column">
                <Card title="Setup status">
                  <div className="onboarding__tiles">
                    {gatedStatusRows.map((row) => (
                      <div className="onboarding__tile onboarding__tile--row" key={row.label}>
                        <span className="onboarding__tile-name">{row.label}</span>
                        <StatusBadge tone={row.tone}>{row.badge}</StatusBadge>
                      </div>
                    ))}
                  </div>
                </Card>
                <Alert
                  description="Status colour is fixed by the platform vocabulary: payment required is amber, never red."
                  title="Payment required stays amber"
                  tone="warning"
                />
                <div className="onboarding__actions">
                  <Button onClick={() => setSubmitted(false)} variant="secondary">
                    Review my submission
                  </Button>
                  <LinkButton href="#" variant="ghost">
                    Contact support
                  </LinkButton>
                </div>
              </div>
              <aside className="onboarding__aside">
                <Card title="What you can and cannot do now">
                  <div className="onboarding__facts">
                    {gatedFacts.map((fact) => (
                      <div className="onboarding__fact" key={fact.label}>
                        <span className="onboarding__eyebrow">{fact.label}</span>
                        <span className="onboarding__fact-value">{fact.value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </aside>
            </div>
          </div>
        </main>
        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="onboarding">
      <OnboardingNav />

      <section aria-label="Setup progress" className="onboarding__band">
        <div className="onboarding__inner">
          <Stepper
            steps={steps.map((label, index) => ({
              label,
              state: index < step ? "completed" : index === step ? "current" : "upcoming",
            }))}
          />
        </div>
      </section>

      <main className="onboarding__main">
        <div className="onboarding__inner">
          {step === 0 ? (
            <>
              <StepHeader
                lede="The details that identify you to patients and to the review team. Every identifier is verified server-side."
                title="Profile"
              />
              <div className="onboarding__grid">
                <div className="onboarding__column">
                  <Card title="Clinician">
                    <FormField id="ob-name" label="Full name" required>
                      <Input defaultValue="Rowan Vale" />
                    </FormField>
                    <FormField id="ob-credential" label="Credential" required>
                      <Input defaultValue="MD" />
                    </FormField>
                    <FormField
                      description="Checked against the registry server-side. No verification runs in the browser."
                      id="ob-npi"
                      label="NPI"
                      required
                    >
                      <Input defaultValue="1487293045" />
                    </FormField>
                  </Card>
                  <Card title="Contact">
                    <FormField id="ob-email" label="Practice email" required>
                      <Input defaultValue="rowan@valefamilymed.example" type="email" />
                    </FormField>
                    <FormField id="ob-phone" label="Phone">
                      <Input defaultValue="555-0142" type="tel" />
                    </FormField>
                    <FormField id="ob-address" label="Practice mailing address">
                      <Input defaultValue="1420 Rio Grande St, Austin, TX 78701" />
                    </FormField>
                  </Card>
                  <Card title="DEA registration">
                    <p className="patient-page__meta">
                      DEA is conditional and stays feature-flagged until product approval, so no DEA
                      field is collected here.
                    </p>
                    <div>
                      <StatusBadge tone="neutral">Omitted for now</StatusBadge>
                    </div>
                  </Card>
                  <div className="onboarding__actions">
                    <Button onClick={() => setStep(1)}>Continue to Licenses</Button>
                    <Button variant="secondary">Save draft</Button>
                  </div>
                </div>
                <aside className="onboarding__aside">
                  <Card title="What happens next">
                    <p className="patient-page__meta">
                      Profile, licences, fees, and W-9 are the four steps. Approval and licence
                      gating are enforced server-side — the interface only reflects is_approved and
                      per-state licence status.
                    </p>
                    <Alert
                      description="A provider-controlled availability toggle is future scope and is not part of setup."
                      title="No availability toggle"
                      tone="info"
                    />
                  </Card>
                </aside>
              </div>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <StepHeader
                lede="One row per state. A state reaches your queue only when its licence status is verified."
                title="Licenses"
              />
              <div className="onboarding__grid">
                <div className="onboarding__column">
                  {providerLicenses.map((row) => {
                    const extras = licenseCardExtras[row.status];

                    return (
                      <Card key={row.id}>
                        <div className="onboarding__card-row">
                          <h3 className="card__title">{row.state}</h3>
                          <StatusBadge tone={licenseStatusTone[row.status]}>
                            {licenseStatusLabels[row.status]}
                          </StatusBadge>
                        </div>
                        <div className="onboarding__field-grid">
                          <FormField id={`${row.id}-state`} label="State">
                            <Select
                              defaultValue={row.state}
                              options={[{ label: row.state, value: row.state }]}
                            />
                          </FormField>
                          <FormField id={`${row.id}-number`} label="License number">
                            <Input defaultValue={row.number} />
                          </FormField>
                          <FormField id={`${row.id}-expires`} label="Expiration">
                            <Input defaultValue={row.expires} />
                          </FormField>
                        </div>
                        {extras.alert ? (
                          <Alert
                            description={extras.alert.description}
                            title={extras.alert.title}
                            tone={extras.alert.tone}
                          />
                        ) : null}
                        <div className="onboarding__actions">
                          <Button variant="secondary">{extras.documentAction}</Button>
                          <Button variant="ghost">Remove state</Button>
                        </div>
                      </Card>
                    );
                  })}
                  <div>
                    <Button variant="secondary">Add another state</Button>
                  </div>
                  <div className="onboarding__actions">
                    <Button onClick={() => setStep(2)}>Continue to Fees</Button>
                    <Button onClick={() => setStep(0)} variant="secondary">
                      Back
                    </Button>
                  </div>
                </div>
                <aside className="onboarding__aside">
                  <Card title="Status vocabulary">
                    <p className="patient-page__meta">
                      Licence status is one of four server-side values.
                    </p>
                    <div className="onboarding__badge-row">
                      <StatusBadge tone="information">Pending</StatusBadge>
                      <StatusBadge tone="success">Verified</StatusBadge>
                      <StatusBadge tone="danger">Rejected</StatusBadge>
                      <StatusBadge tone="neutral">Expired</StatusBadge>
                    </div>
                    <p className="patient-page__meta">
                      No other licence states exist. The interface never sets these values itself.
                    </p>
                  </Card>
                </aside>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <StepHeader
                lede="Set your consultation and follow-up fees. What the patient is charged is resolved by the server pricing model shown alongside."
                title="Fees"
              />
              <div className="onboarding__grid">
                <div className="onboarding__column">
                  <Card title="Your fees">
                    <FormField id="ob-fee-consult" label="Consultation fee" required>
                      <Input defaultValue="$65.00" />
                    </FormField>
                    <FormField id="ob-fee-follow" label="Follow-up fee">
                      <Input defaultValue="$45.00" />
                    </FormField>
                    <p className="patient-page__meta">Fee changes apply to new requests only.</p>
                  </Card>
                  <Card title="Patient-facing totals">
                    <p className="patient-page__meta">
                      Amounts are supplied by the server pricing resolver. The interface performs no
                      calculation.
                    </p>
                    <Alert
                      description="Totals shown to patients come from the pricing resolver, so this screen displays the model rather than a computed number."
                      title="Not calculated here"
                      tone="info"
                    />
                  </Card>
                  <div className="onboarding__actions">
                    <Button onClick={() => setStep(3)}>Continue to W-9</Button>
                    <Button onClick={() => setStep(1)} variant="secondary">
                      Back
                    </Button>
                  </div>
                </div>
                <aside className="onboarding__aside">
                  <Card title="Pricing model">
                    <div className="onboarding__tiles">
                      {pricingModel.map((row) => (
                        <div className="onboarding__tile" key={row.label}>
                          <span className="onboarding__eyebrow">{row.label}</span>
                          <span className="onboarding__tile-value">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </aside>
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <StepHeader
                lede="Tax details for payment reporting. Nothing here affects patient pricing or licence review."
                title="W-9"
              />
              <div className="onboarding__grid">
                <div className="onboarding__column">
                  <Card title="Taxpayer">
                    <FormField id="ob-w9-name" label="Legal name" required>
                      <Input defaultValue="Rowan Vale" />
                    </FormField>
                    <FormField id="ob-w9-business" label="Business name (if different)">
                      <Input defaultValue="Vale Family Medicine PLLC" />
                    </FormField>
                    <RadioGroup
                      legend="Federal tax classification"
                      name="ob-w9-classification"
                      options={[
                        { label: "Individual or sole proprietor", value: "individual" },
                        { label: "Single-member LLC", value: "llc" },
                        { label: "Partnership", value: "partnership" },
                        { label: "C corporation", value: "c-corp" },
                        { label: "S corporation", value: "s-corp" },
                      ]}
                      value="llc"
                    />
                  </Card>
                  <Card title="Taxpayer identification">
                    <RadioGroup
                      legend="TIN type"
                      name="ob-w9-tin-type"
                      options={[
                        { label: "Social Security number", value: "ssn" },
                        { label: "Employer identification number", value: "ein" },
                      ]}
                      value="ein"
                    />
                    <FormField
                      description="Format is validated for the selected TIN type."
                      id="ob-w9-tin"
                      label="TIN"
                      required
                    >
                      <Input defaultValue="88-4120993" />
                    </FormField>
                    <FormField id="ob-w9-address" label="Address">
                      <Input defaultValue="1420 Rio Grande St, Austin, TX 78701" />
                    </FormField>
                  </Card>
                  <Card title="Certification">
                    <Checkbox
                      defaultChecked
                      description="Signing confirms the statements required on Form W-9."
                      id="ob-w9-certify"
                      label="I certify the information above is correct"
                    />
                    <FormField id="ob-w9-signature" label="Signature" required>
                      <Input defaultValue="Rowan Vale" />
                    </FormField>
                    <FormField id="ob-w9-date" label="Date">
                      <Input defaultValue="25 Aug 2026" disabled />
                    </FormField>
                  </Card>
                  <div className="onboarding__actions">
                    <Button onClick={() => setSubmitted(true)}>Submit for review</Button>
                    <Button onClick={() => setStep(2)} variant="secondary">
                      Back
                    </Button>
                  </div>
                </div>
                <aside className="onboarding__aside">
                  <Card title="After you submit">
                    <p className="patient-page__meta">
                      Setup is complete once the W-9 is received. The queue opens only when the
                      review team sets is_approved, and only verified states route requests to you.
                    </p>
                  </Card>
                </aside>
              </div>
            </>
          ) : null}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
