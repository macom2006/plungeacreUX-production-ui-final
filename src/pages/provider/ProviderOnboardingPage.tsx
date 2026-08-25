import { useState } from "react";
import { Button, Card, Checkbox, FormField, Input, LinkButton, StatusBadge } from "../../components/ui";
import {
  licenseStatusLabels,
  licenseStatusTone,
  providerLicenses,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";
import "./ProviderOnboarding.css";

/**
 * Provider onboarding — design canvas t24 (screens 24a–24d). Exactly four
 * steps: Profile, per-state Licenses, Fees, W-9, then a server-gated awaiting
 * approval screen. Fees display the locked pricing model and calculate
 * nothing. DEA is omitted pending product approval. Approval and licence
 * gating are enforced server-side; this fixture surface only reflects them.
 */
const steps = ["Profile", "Licenses", "Fees", "W-9"] as const;

const pricingModel = [
  { label: "Open-practice initial visit", value: "$65.00 flat" },
  { label: "Direct or referred patient", value: "Your consultation fee plus a $15.00 platform fee" },
  { label: "Follow-up", value: "Your follow-up fee plus $14.99" },
  { label: "Laboratory orders", value: "No charge at request. Invoice issued after provider review." },
];

function StepRail({ current }: { current: number }) {
  return (
    <div className="onboarding-rail" role="list">
      {steps.map((step, index) => {
        const complete = index < current;
        const active = index === current;

        return (
          <span
            aria-current={active ? "step" : undefined}
            className={[
              "onboarding-rail__step",
              active ? "onboarding-rail__step--active" : "",
              complete ? "onboarding-rail__step--complete" : "",
            ].join(" ")}
            key={step}
            role="listitem"
          >
            <span aria-hidden="true" className="onboarding-rail__marker">
              {complete ? (
                <svg fill="none" height={14} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} viewBox="0 0 24 24" width={14}>
                  <path d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            {step}
          </span>
        );
      })}
    </div>
  );
}

export function ProviderOnboardingPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="onboarding">
        <header className="onboarding__topbar">
          <span className="onboarding__brand">Plunge <span>Care</span></span>
          <span className="onboarding__topbar-meta">Provider setup</span>
        </header>
        <main className="onboarding__main onboarding__main--narrow">
          <Card>
            <p className="patient-page__kicker">Provider Setup</p>
            <h2>Awaiting Approval</h2>
            <p>
              Your profile, licences, fees, and W-9 are submitted. An administrator reviews every
              application; approval and per-state licence gating are enforced server-side. You will
              receive an email when your account is approved.
            </p>
            <StatusBadge tone="warning">Pending Review</StatusBadge>
            <div>
              <LinkButton href={providerRoutes.overview} variant="secondary">
                Preview The Provider Workspace
              </LinkButton>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="onboarding">
      <header className="onboarding__topbar">
        <span className="onboarding__brand">Plunge <span>Care</span></span>
        <span className="onboarding__topbar-actions">
          <span className="onboarding__topbar-meta">Provider setup</span>
          <LinkButton href={providerRoutes.overview} variant="secondary">
            Save And Exit
          </LinkButton>
        </span>
      </header>

      <div className="onboarding__rail-band">
        <StepRail current={step} />
      </div>

      <main className="onboarding__main">
        <p className="onboarding__step-count">Step {step + 1} Of 4</p>

        {step === 0 ? (
          <>
            <h2 className="onboarding__title">Profile</h2>
            <p className="onboarding__lede">
              How you appear to patients and administrators. Licence details come next.
            </p>
            <div className="onboarding__grid">
              <div className="onboarding__column">
                <Card>
                  <h2>Identity</h2>
                  <FormField label="Display name">
                    <Input defaultValue="Dr. Priya Okafor" id="ob-name" />
                  </FormField>
                  <FormField label="Specialty">
                    <Input defaultValue="Family Medicine" id="ob-specialty" />
                  </FormField>
                  <FormField label="NPI number">
                    <Input defaultValue="1043782215" id="ob-npi" />
                  </FormField>
                </Card>
              </div>
              <aside className="onboarding__aside">
                <Card>
                  <h2>What Patients See</h2>
                  <p className="patient-page__meta">
                    Your display name, specialty, and licensed states appear on care requests routed
                    to you. Your NPI is verified by an administrator, not shown to patients.
                  </p>
                </Card>
              </aside>
            </div>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <h2 className="onboarding__title">Licenses</h2>
            <p className="onboarding__lede">
              One entry per state. Verification is performed by an administrator; requests only route
              for states with a verified licence.
            </p>
            <div className="onboarding__grid">
              <div className="onboarding__column">
                <Card>
                  <h2>Your State Licences</h2>
                  {providerLicenses.map((row) => (
                    <div className="onboarding__license-row" key={row.id}>
                      <div>
                        <strong>{row.state}</strong>
                        <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>
                          {row.number} · expires {row.expires}
                        </span>
                      </div>
                      <StatusBadge tone={licenseStatusTone[row.status]}>
                        {licenseStatusLabels[row.status]}
                      </StatusBadge>
                    </div>
                  ))}
                  <div>
                    <Button variant="secondary">Add Another State</Button>
                  </div>
                </Card>
              </div>
              <aside className="onboarding__aside">
                <Card>
                  <h2>Licence Status</h2>
                  <p className="patient-page__meta">
                    A licence is pending, verified, rejected, or expired — nothing else. Rejected
                    entries carry a reason from the reviewing administrator.
                  </p>
                </Card>
              </aside>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h2 className="onboarding__title">Fees</h2>
            <p className="onboarding__lede">
              Set your consultation and follow-up fees. What the patient is charged is resolved by
              the server pricing model shown alongside.
            </p>
            <div className="onboarding__grid">
              <div className="onboarding__column">
                <Card>
                  <h2>Your Fees</h2>
                  <FormField label="Consultation fee">
                    <Input defaultValue="$65.00" id="ob-fee-consult" />
                  </FormField>
                  <FormField label="Follow-up fee">
                    <Input defaultValue="$45.00" id="ob-fee-follow" />
                  </FormField>
                  <p className="patient-page__meta">Fee changes apply to new requests only.</p>
                </Card>
                <Card>
                  <h2>Patient-Facing Totals</h2>
                  <p className="patient-page__meta">
                    Amounts are supplied by the server pricing resolver. The interface performs no
                    calculation.
                  </p>
                  <div className="onboarding__callout">
                    <strong>Not calculated here</strong>
                    <p>
                      Totals shown to patients come from the pricing resolver, so this screen displays
                      the model rather than a computed number.
                    </p>
                  </div>
                </Card>
              </div>
              <aside className="onboarding__aside">
                <Card>
                  <h2>Pricing Model</h2>
                  {pricingModel.map((row) => (
                    <div className="onboarding__pricing-row" key={row.label}>
                      <strong>{row.label}</strong>
                      <p>{row.value}</p>
                    </div>
                  ))}
                </Card>
              </aside>
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h2 className="onboarding__title">W-9</h2>
            <p className="onboarding__lede">
              Taxpayer details for payout reporting. Reviewed with the rest of your application.
            </p>
            <div className="onboarding__grid">
              <div className="onboarding__column">
                <Card>
                  <h2>Taxpayer Information</h2>
                  <FormField label="Legal name">
                    <Input defaultValue="Priya Okafor" id="ob-w9-name" />
                  </FormField>
                  <FormField label="Business name">
                    <Input defaultValue="Okafor Family Medicine PLLC" id="ob-w9-business" />
                  </FormField>
                  <FormField label="Taxpayer identification number">
                    <Input defaultValue="" id="ob-w9-tin" placeholder="XX-XXXXXXX" />
                  </FormField>
                  <Checkbox
                    description="Under penalties of perjury, I certify the information provided is correct."
                    id="ob-w9-certify"
                    label="W-9 certification"
                  />
                </Card>
              </div>
              <aside className="onboarding__aside">
                <Card>
                  <h2>What Happens Next</h2>
                  <p className="patient-page__meta">
                    Submitting sends your application to administrator review. Approval is enforced
                    server-side; you will be notified by email.
                  </p>
                </Card>
              </aside>
            </div>
          </>
        ) : null}

        <div className="onboarding__actions">
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep(step + 1)}>Continue To {steps[step + 1]}</Button>
          ) : (
            <Button onClick={() => setSubmitted(true)}>Submit For Review</Button>
          )}
          {step > 0 ? (
            <Button onClick={() => setStep(step - 1)} variant="secondary">
              Back
            </Button>
          ) : null}
        </div>
      </main>
    </div>
  );
}
