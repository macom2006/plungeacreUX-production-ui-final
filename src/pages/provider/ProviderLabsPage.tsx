import { Card, DataTable, DataTableBody,
  DataTableCaption, DataTableCell, DataTableHeader, DataTableHeaderCell, DataTableRow, StatusBadge, Button } from "../../components/ui";
import { useState } from "react";
import { ConfirmationDialog } from "../../components/ui";
import { providerLabs } from "../../lib/providerFixtures";

/**
 * Labs — a result stays hidden from the patient until the provider releases
 * it. Release confirms with the consequence stated. Fixture-only: no release
 * is recorded.
 */
export function ProviderLabsPage() {
  const [pendingRelease, setPendingRelease] = useState<string | null>(null);
  const pendingRow = providerLabs.find((row) => row.id === pendingRelease);

  return (
    <section aria-labelledby="provider-labs-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Labs</p>
          <h2 id="provider-labs-title">Laboratory Results</h2>
          <p>
            Results stay hidden from the patient until released. Lab requests carry no charge until
            provider review.
          </p>
        </div>
      </div>

      <Card>
        <DataTable>
          <DataTableCaption>Laboratory Records</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Patient</DataTableHeaderCell>
              <DataTableHeaderCell>Panel</DataTableHeaderCell>
              <DataTableHeaderCell>Status</DataTableHeaderCell>
              <DataTableHeaderCell>Updated</DataTableHeaderCell>
              <DataTableHeaderCell>Action</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {providerLabs.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell>
                  <strong>{row.patient}</strong>
                  <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>
                    {row.id}
                  </span>
                </DataTableCell>
                <DataTableCell>{row.panel}</DataTableCell>
                <DataTableCell>
                  <StatusBadge tone={row.tone}>{row.status}</StatusBadge>
                </DataTableCell>
                <DataTableCell>
                  <time style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>
                    {row.updated}
                  </time>
                </DataTableCell>
                <DataTableCell>
                  {row.status === "Results Ready" ? (
                    <Button onClick={() => setPendingRelease(row.id)} variant="secondary">
                      Release To Patient
                    </Button>
                  ) : (
                    <span className="patient-page__meta">{row.released ? "Released" : "—"}</span>
                  )}
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>

      <ConfirmationDialog
        actionName="Release results"
        confirmLabel="Release Results"
        consequence={`Releasing makes ${pendingRow?.panel ?? "these results"} visible to ${pendingRow?.patient ?? "the patient"} in My Chart immediately.`}
        isOpen={pendingRelease !== null}
        onCancel={() => setPendingRelease(null)}
        onConfirm={() => setPendingRelease(null)}
        title="Release These Results?"
        tone="standard"
      />
    </section>
  );
}
