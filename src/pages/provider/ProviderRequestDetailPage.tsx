import { Card, ConfirmationDialog, DescriptionList, LinkButton, StatusBadge, Button } from "../../components/ui";
import { useState } from "react";
import {
  providerRequestDetail,
  doseSpotStatusLabels,
  doseSpotStatusTone,
  queueStatusLabels,
  queueStatusTone,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";

/**
 * Request detail — design canvas 20a. The decision rail keeps approve/decline
 * on the full record page (never in a drawer), and both actions confirm with
 * the consequence stated. Fixture-only: no decision is recorded anywhere.
 */
export function ProviderRequestDetailPage({ requestId }: { requestId: string }) {
  const detail = providerRequestDetail;
  const [confirmAction, setConfirmAction] = useState<"approve" | "decline" | null>(null);
  const isKnown = requestId === detail.id;

  if (!isKnown) {
    return (
      <section className="provider-page">
        <Card>
          <h2>Request Not Found</h2>
          <p className="patient-page__meta">
            No care request matches <span style={{ fontFamily: "var(--font-mono)" }}>{requestId}</span> in the
            fixture set.
          </p>
          <div>
            <LinkButton href={providerRoutes.queue} variant="secondary">
              Back To Care Queue
            </LinkButton>
          </div>
        </Card>
      </section>
    );
  }

  return (
    <section aria-labelledby="provider-request-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Care Queue · Request</p>
          <h2 id="provider-request-title">{detail.reason}</h2>
          <p>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{detail.id}</span>
            {" "}· submitted {detail.submitted}
          </p>
        </div>
        <StatusBadge tone={queueStatusTone[detail.status]}>{queueStatusLabels[detail.status]}</StatusBadge>
      </div>

      <div className="provider-detail__grid">
        <div className="provider-detail__column">
          <Card>
            <div className="provider-detail__patient">
              <span aria-hidden="true" className="provider-detail__patient-avatar">{detail.patient.initials}</span>
              <div>
                <strong>{detail.patient.name}</strong>
                <p className="patient-page__meta">{detail.patient.age} · {detail.patient.location}</p>
              </div>
            </div>
            <DescriptionList
              items={detail.intake.map((item) => ({ label: item.label, value: item.value }))}
            />
          </Card>

          <Card>
            <h2>Patient History</h2>
            <DescriptionList
              items={detail.history.map((item) => ({ label: item.label, value: item.value }))}
            />
            <div className="provider-detail__note">
              Allergies: {detail.allergies.join(" · ")}
            </div>
          </Card>

          <Card>
            <div className="patient-action-card__header">
              <h2>DoseSpot Draft</h2>
              <StatusBadge tone={doseSpotStatusTone[detail.dosespotDraft.status]}>
                {doseSpotStatusLabels[detail.dosespotDraft.status]}
              </StatusBadge>
            </div>
            <p>{detail.dosespotDraft.medication}</p>
            <p className="patient-page__meta">{detail.dosespotDraft.note}</p>
          </Card>
        </div>

        <div className="provider-detail__column">
          <Card>
            <h2>Decision</h2>
            <p className="patient-page__meta">
              {detail.pricing.label}: <strong>{detail.pricing.amount}</strong>
              {" "}· {detail.pricing.note}
            </p>
            <div className="provider-detail__decision">
              <Button onClick={() => setConfirmAction("approve")}>Approve Request</Button>
              <Button onClick={() => setConfirmAction("decline")} variant="secondary">
                Decline And Refer
              </Button>
            </div>
            <p className="patient-page__meta">
              Approval issues the payment step to the patient. Nothing is charged until they accept.
            </p>
          </Card>

          <Card>
            <h2>Request Timeline</h2>
            <DescriptionList
              items={detail.timeline.map((event) => ({
                label: event.title,
                value: `${event.time} · ${event.meta}`,
              }))}
            />
          </Card>

          <Card>
            <h2>Shortcuts</h2>
            <div className="provider-detail__decision">
              <LinkButton href={providerRoutes.patients} variant="secondary">
                Open Patient Chart
              </LinkButton>
              <LinkButton href={providerRoutes.messages} variant="secondary">
                Message Patient
              </LinkButton>
            </div>
          </Card>
        </div>
      </div>

      <ConfirmationDialog
        actionName={confirmAction === "approve" ? "Approve request" : "Decline request"}
        confirmLabel={confirmAction === "approve" ? "Approve Request" : "Decline Request"}
        consequence={
          confirmAction === "approve"
            ? "Approving issues the payment notice to Sarah Mitchell for $65.00. The patient is not charged until they accept the notice."
            : "Declining closes this request and sends the patient a referral note. This request will not be billable."
        }
        isOpen={confirmAction !== null}
        onCancel={() => setConfirmAction(null)}
        onConfirm={() => setConfirmAction(null)}
        title={confirmAction === "approve" ? "Approve This Request?" : "Decline This Request?"}
        tone={confirmAction === "decline" ? "danger" : "standard"}
      />
    </section>
  );
}
