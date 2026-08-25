import { Card, DataTable, DataTableBody,
  DataTableCaption, DataTableCell, DataTableHeader, DataTableHeaderCell, DataTableRow, DescriptionList, LinkButton, StatusBadge } from "../../components/ui";
import {
  licenseStatusLabels,
  licenseStatusTone,
  providerEarnings,
  providerLicenses,
  providerMessages,
  providerPatients,
  providerSettingsFixture,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";

/** Patients — longitudinal roster, not a duplicate review entry point. */
export function ProviderPatientsPage() {
  return (
    <section aria-labelledby="provider-patients-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Patients</p>
          <h2 id="provider-patients-title">Patient Roster</h2>
          <p>Longitudinal roster of assigned patients. Reviews start from the Care Queue.</p>
        </div>
      </div>
      <Card>
        <DataTable>
          <DataTableCaption>Assigned Patients</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Patient</DataTableHeaderCell>
              <DataTableHeaderCell>State</DataTableHeaderCell>
              <DataTableHeaderCell>Assigned</DataTableHeaderCell>
              <DataTableHeaderCell>Latest Activity</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {providerPatients.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell>
                  <strong>{row.name}</strong>
                  <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>{row.id}</span>
                </DataTableCell>
                <DataTableCell>{row.state}</DataTableCell>
                <DataTableCell>
                  <time style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{row.assigned}</time>
                </DataTableCell>
                <DataTableCell>{row.lastActivity}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}

/** Messages — providers send; the patient side stays read-only. */
export function ProviderMessagesPage() {
  return (
    <section aria-labelledby="provider-messages-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Messages</p>
          <h2 id="provider-messages-title">Message Center</h2>
          <p>Providers send messages here; patients read them in their portal.</p>
        </div>
      </div>
      <Card>
        <h2>Conversations</h2>
        <div>
          {providerMessages.map((message) => (
            <div className="provider-message-row" key={message.id}>
              <span aria-hidden="true" className="provider-message-row__avatar">{message.initials}</span>
              <div>
                <strong>{message.name}</strong>
                <p>{message.preview}</p>
              </div>
              <span className="provider-message-row__age">
                {message.age}
                {message.unread ? <span aria-label="Unread" className="provider-message-row__dot" /> : null}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

/** Practice stats — captured aggregates the backend actually supplies. */
export function ProviderStatsPage() {
  return (
    <section aria-labelledby="provider-stats-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Practice Stats</p>
          <h2 id="provider-stats-title">Practice Statistics</h2>
          <p>Reflected practice aggregates for the current week.</p>
        </div>
      </div>
      <div className="provider-metrics">
        {[
          { label: "Requests reviewed", sub: "this week", value: "22" },
          { label: "Median review time", sub: "target 6 h", value: "3 h 40 m" },
          { label: "Declined rate", sub: "30-day average", value: "6%" },
        ].map((tile) => (
          <div className="provider-metric" key={tile.label}>
            <span className="provider-metric__label">{tile.label}</span>
            <strong>{tile.value}</strong>
            <span>{tile.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Earnings — captured-payment summaries only. */
export function ProviderEarningsPage() {
  return (
    <section aria-labelledby="provider-earnings-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Earnings</p>
          <h2 id="provider-earnings-title">Captured Payments</h2>
          <p>{providerEarnings.note}</p>
        </div>
      </div>
      <div className="provider-metrics">
        {providerEarnings.summary.map((tile) => (
          <div className="provider-metric" key={tile.label}>
            <span className="provider-metric__label">{tile.label}</span>
            <strong>{tile.value}</strong>
          </div>
        ))}
      </div>
      <Card>
        <DataTable>
          <DataTableCaption>Captured Payment Records</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Date</DataTableHeaderCell>
              <DataTableHeaderCell>Patient</DataTableHeaderCell>
              <DataTableHeaderCell>Type</DataTableHeaderCell>
              <DataTableHeaderCell>Amount</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {providerEarnings.rows.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell>
                  <time style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{row.date}</time>
                </DataTableCell>
                <DataTableCell>{row.patient}</DataTableCell>
                <DataTableCell>{row.type}</DataTableCell>
                <DataTableCell>
                  <span style={{ fontFamily: "var(--font-mono)" }}>{row.amount}</span>
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}

/** Licenses — per-state status, pending/verified/rejected/expired only. */
export function ProviderLicensesPage() {
  return (
    <section aria-labelledby="provider-licenses-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Licenses</p>
          <h2 id="provider-licenses-title">State Licences</h2>
          <p>Verification is performed by administrators; status is reflected here.</p>
        </div>
        <LinkButton href={providerRoutes.onboarding} variant="secondary">
          Add A State
        </LinkButton>
      </div>
      <Card>
        <DataTable>
          <DataTableCaption>Licence Records</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>State</DataTableHeaderCell>
              <DataTableHeaderCell>Licence Number</DataTableHeaderCell>
              <DataTableHeaderCell>Expires</DataTableHeaderCell>
              <DataTableHeaderCell>Status</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {providerLicenses.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell><strong>{row.state}</strong></DataTableCell>
                <DataTableCell>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{row.number}</span>
                </DataTableCell>
                <DataTableCell>
                  <time style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{row.expires}</time>
                </DataTableCell>
                <DataTableCell>
                  <StatusBadge tone={licenseStatusTone[row.status]}>
                    {licenseStatusLabels[row.status]}
                  </StatusBadge>
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}

/** Settings — profile + locked fee display; amounts come from the resolver. */
export function ProviderSettingsPage() {
  return (
    <section aria-labelledby="provider-settings-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Settings</p>
          <h2 id="provider-settings-title">Practice Settings</h2>
        </div>
      </div>
      <div className="patient-page__card-grid patient-page__card-grid--two">
        <Card>
          <h2>Profile</h2>
          <DescriptionList items={providerSettingsFixture.profile} />
        </Card>
        <Card>
          <h2>Fees</h2>
          <DescriptionList items={providerSettingsFixture.fees} />
          <p className="patient-page__meta">{providerSettingsFixture.feesNote}</p>
        </Card>
      </div>
    </section>
  );
}
