import { Alert, Card, DataTable, DataTableBody, DataTableCaption, DataTableCell, DataTableHeader, DataTableHeaderCell, DataTableRow, LinkButton, StatusBadge } from "../../components/ui";
import {
  doseSpotStatusLabels,
  doseSpotStatusTone,
  providerPrescriptions,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";

/**
 * Prescriptions — design canvas 22a. This route mirrors DoseSpot status only.
 * Prescriptions are never transmitted from Plunge Care; every row links back
 * to DoseSpot, the source of truth for prescribing.
 */
export function ProviderPrescriptionsPage() {
  return (
    <section aria-labelledby="provider-rx-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Prescriptions</p>
          <h2 id="provider-rx-title">DoseSpot Mirror</h2>
          <p>
            Status reflected from DoseSpot. Signing, editing, and resending all happen in DoseSpot —
            nothing transmits from Plunge Care.
          </p>
        </div>
        <LinkButton href={providerRoutes.overview} variant="secondary">
          Open DoseSpot
        </LinkButton>
      </div>

      <Alert
        description="A transmission error means the pharmacy rejected the message. Reopen it in DoseSpot to resend."
        role="status"
        title="Transmission Errors Resolve In DoseSpot"
        tone="warning"
      />

      <Card>
        <DataTable>
          <DataTableCaption>Prescription Records — Mirrored From DoseSpot</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Patient</DataTableHeaderCell>
              <DataTableHeaderCell>Medication</DataTableHeaderCell>
              <DataTableHeaderCell>DoseSpot Status</DataTableHeaderCell>
              <DataTableHeaderCell>Updated</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {providerPrescriptions.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell>
                  <strong>{row.patient}</strong>
                  <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>
                    {row.id}
                  </span>
                </DataTableCell>
                <DataTableCell>{row.medication}</DataTableCell>
                <DataTableCell>
                  <StatusBadge tone={doseSpotStatusTone[row.status]}>
                    {doseSpotStatusLabels[row.status]}
                  </StatusBadge>
                </DataTableCell>
                <DataTableCell>
                  <time style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>
                    {row.updated}
                  </time>
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}
