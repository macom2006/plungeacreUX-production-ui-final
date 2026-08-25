import { useMemo, useState } from "react";
import {
  DataTable,
  DataTableBody,
  DataTableCaption,
  DataTableCell,
  DataTableHeader,
  DataTableHeaderCell,
  DataTableRow,
  EmptyState,
  FilterBar,
  LinkButton,
  StatusBadge,
} from "../../components/ui";
import {
  providerQueue,
  queueStatusLabels,
  queueStatusTone,
  type QueueStatus,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";

const statusOptions = [
  { label: "All Statuses", value: "all" },
  ...(Object.keys(queueStatusLabels) as QueueStatus[]).map((status) => ({
    label: queueStatusLabels[status],
    value: status,
  })),
];

export function ProviderQueuePage() {
  const [searchValue, setSearchValue] = useState("");
  const [statusValue, setStatusValue] = useState<QueueStatus | "all">("all");
  const filtered = useMemo(() => (
    providerQueue.filter((row) => (
      (statusValue === "all" || row.status === statusValue)
      && (searchValue.trim() === ""
        || [row.patient, row.id, row.reason].some((value) => (
          value.toLowerCase().includes(searchValue.trim().toLowerCase())
        )))
    ))
  ), [searchValue, statusValue]);
  const activeFilterCount = Number(searchValue.trim() !== "") + Number(statusValue !== "all");

  return (
    <section aria-labelledby="provider-queue-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Care Queue</p>
          <h2 id="provider-queue-title">Review Incoming Requests</h2>
          <p>
            Requests route by state licence match. Clinical decisions happen on the full request page,
            never in a drawer.
          </p>
        </div>
      </div>

      <FilterBar
        activeFilterCount={activeFilterCount}
        onClearAll={() => {
          setSearchValue("");
          setStatusValue("all");
        }}
        onSearchChange={setSearchValue}
        onStatusChange={(value) => setStatusValue(value as QueueStatus | "all")}
        searchLabel="Search by patient, request, or reason"
        searchValue={searchValue}
        statusOptions={statusOptions}
        statusValue={statusValue}
      />

      {filtered.length === 0 ? (
        <EmptyState
          compact
          description="No requests match the current search or filter."
          title="No Requests Found"
        />
      ) : (
        <DataTable>
          <DataTableCaption>Care Queue Records</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Patient</DataTableHeaderCell>
              <DataTableHeaderCell>Reason</DataTableHeaderCell>
              <DataTableHeaderCell>Type</DataTableHeaderCell>
              <DataTableHeaderCell>State</DataTableHeaderCell>
              <DataTableHeaderCell>Open</DataTableHeaderCell>
              <DataTableHeaderCell>Status</DataTableHeaderCell>
              <DataTableHeaderCell>Action</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filtered.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell>
                  <strong>{row.patient}</strong>
                  <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>
                    {row.id}
                  </span>
                </DataTableCell>
                <DataTableCell>{row.reason}</DataTableCell>
                <DataTableCell>{row.type}</DataTableCell>
                <DataTableCell>{row.state}</DataTableCell>
                <DataTableCell>{row.age}</DataTableCell>
                <DataTableCell>
                  <StatusBadge tone={queueStatusTone[row.status]}>
                    {queueStatusLabels[row.status]}
                  </StatusBadge>
                </DataTableCell>
                <DataTableCell>
                  <LinkButton href={`${providerRoutes.queue}/${row.id}`} variant="secondary">
                    Review
                  </LinkButton>
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      )}
    </section>
  );
}
