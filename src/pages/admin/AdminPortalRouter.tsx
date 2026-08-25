import { useState } from "react";
import { PortalShell } from "../../components/layout";
import {
  Button,
  Card,
  ConfirmationDialog,
  DataTable,
  DataTableBody,
  DataTableCaption,
  DataTableCell,
  DataTableHeader,
  DataTableHeaderCell,
  DataTableRow,
  DescriptionList,
  LinkButton,
  StatusBadge,
} from "../../components/ui";
import {
  adminBilling,
  adminCareRequests,
  adminLicenses,
  adminPatients,
  adminProviderRecord,
  adminProviderStatusLabels,
  adminProviderStatusTone,
  adminProviders,
  adminQueueTiles,
  adminSessionFixture,
  adminUsers,
  platformRules,
} from "../../lib/adminFixtures";
import { licenseStatusLabels, licenseStatusTone } from "../../lib/providerFixtures";
import { adminNavigation, adminRoutes, getAdminProviderId } from "../../lib/routes";
import "../patient/PatientPortal.css";
import "../provider/ProviderPortal.css";
import "./AdminPortal.css";

const pageTitles: Record<string, string> = {
  [adminRoutes.billing]: "Billing",
  [adminRoutes.careRequests]: "Care Requests",
  [adminRoutes.licenses]: "Licenses",
  [adminRoutes.overview]: "Overview",
  [adminRoutes.patients]: "Patients",
  [adminRoutes.providers]: "Providers",
  [adminRoutes.settings]: "Settings",
  [adminRoutes.users]: "Users",
};

const badges: Record<string, number> = {
  Billing: adminBilling.filter((row) => row.status !== "Paid").length,
  Licenses: adminLicenses.filter((row) => row.status === "pending" || row.status === "expired").length,
  Providers: adminProviders.length,
};

const navItems = adminNavigation.map((item) => ({ ...item, badge: badges[item.label] }));

function MonoCell({ children }: { children: React.ReactNode }) {
  return <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--type-app-meta)" }}>{children}</span>;
}

function AdminOverviewPage() {
  return (
    <section className="provider-page" aria-labelledby="admin-overview-title">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <h2 id="admin-overview-title">Overview</h2>
          <p>Approval and verification queues first. Every decision below opens the full record, never a drawer.</p>
        </div>
      </div>

      <div className="admin-tiles">
        {adminQueueTiles.map((tile) => (
          <div
            className={`admin-tile${tile.tone === "warning" ? " admin-tile--warning" : ""}${tile.tone === "danger" ? " admin-tile--danger" : ""}`}
            key={tile.id}
          >
            <span className="admin-tile__label">{tile.label}</span>
            <strong>{tile.value}</strong>
            {tile.sub ? <span>{tile.sub}</span> : <span />}
          </div>
        ))}
      </div>

      <div className="admin-overview__grid">
        <Card>
          <h2>Provider Approvals</h2>
          <DataTable>
            <DataTableCaption>Awaiting Approval</DataTableCaption>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHeaderCell>Provider</DataTableHeaderCell>
                <DataTableHeaderCell>NPI</DataTableHeaderCell>
                <DataTableHeaderCell>Licences</DataTableHeaderCell>
                <DataTableHeaderCell>Submitted</DataTableHeaderCell>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody>
              {adminProviders.filter((row) => row.status === "awaiting-approval").map((row) => (
                <DataTableRow key={row.id}>
                  <DataTableCell>
                    <a href={`${adminRoutes.providers}/${row.id}`} style={{ color: "var(--color-text)", fontWeight: 600, textDecoration: "none" }}>
                      {row.name}
                    </a>
                  </DataTableCell>
                  <DataTableCell><MonoCell>{row.npi}</MonoCell></DataTableCell>
                  <DataTableCell>{row.licenses}</DataTableCell>
                  <DataTableCell><MonoCell>{row.submitted}</MonoCell></DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
          <LinkButton href={adminRoutes.providers} variant="secondary">
            Open Provider Queue
          </LinkButton>
        </Card>

        <Card>
          <h2>Licence Verification</h2>
          <DataTable>
            <DataTableCaption>Pending Licences</DataTableCaption>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHeaderCell>Provider</DataTableHeaderCell>
                <DataTableHeaderCell>State</DataTableHeaderCell>
                <DataTableHeaderCell>Licence</DataTableHeaderCell>
                <DataTableHeaderCell>Status</DataTableHeaderCell>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody>
              {adminLicenses.filter((row) => row.status !== "verified").map((row) => (
                <DataTableRow key={row.id}>
                  <DataTableCell>{row.provider}</DataTableCell>
                  <DataTableCell>{row.state}</DataTableCell>
                  <DataTableCell><MonoCell>{row.license}</MonoCell></DataTableCell>
                  <DataTableCell>
                    <StatusBadge tone={licenseStatusTone[row.status]}>{licenseStatusLabels[row.status]}</StatusBadge>
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
          <LinkButton href={adminRoutes.licenses} variant="secondary">
            Open Licence Queue
          </LinkButton>
        </Card>
      </div>

      <Card>
        <h2>Platform Rules In Force</h2>
        <div className="admin-rules">
          {platformRules.map((rule) => (
            <div key={rule.label}>
              <strong>{rule.label}</strong>
              <p>{rule.body}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function AdminProvidersPage() {
  return (
    <section className="provider-page" aria-labelledby="admin-providers-title">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <h2 id="admin-providers-title">Providers</h2>
          <p>Approval decisions happen on the provider record, never in a drawer.</p>
        </div>
      </div>
      <Card>
        <DataTable>
          <DataTableCaption>Provider Records</DataTableCaption>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHeaderCell>Provider</DataTableHeaderCell>
              <DataTableHeaderCell>NPI</DataTableHeaderCell>
              <DataTableHeaderCell>Licences</DataTableHeaderCell>
              <DataTableHeaderCell>Submitted</DataTableHeaderCell>
              <DataTableHeaderCell>Status</DataTableHeaderCell>
              <DataTableHeaderCell>Action</DataTableHeaderCell>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {adminProviders.map((row) => (
              <DataTableRow key={row.id}>
                <DataTableCell><strong>{row.name}</strong></DataTableCell>
                <DataTableCell><MonoCell>{row.npi}</MonoCell></DataTableCell>
                <DataTableCell>{row.licenses}</DataTableCell>
                <DataTableCell><MonoCell>{row.submitted}</MonoCell></DataTableCell>
                <DataTableCell>
                  <StatusBadge tone={adminProviderStatusTone[row.status]}>
                    {adminProviderStatusLabels[row.status]}
                  </StatusBadge>
                </DataTableCell>
                <DataTableCell>
                  <LinkButton href={`${adminRoutes.providers}/${row.id}`} variant="secondary">
                    Open Record
                  </LinkButton>
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}

function AdminProviderRecordPage({ providerId }: { providerId: string }) {
  const record = adminProviderRecord;
  const [confirm, setConfirm] = useState<"approve" | "decline" | "verify" | null>(null);

  if (providerId !== record.id) {
    return (
      <Card>
        <h2>Provider Record Not Found</h2>
        <p className="patient-page__meta">No provider record matches <MonoCell>{providerId}</MonoCell> in the fixture set.</p>
        <LinkButton href={adminRoutes.providers} variant="secondary">Back To Providers</LinkButton>
      </Card>
    );
  }

  return (
    <section className="provider-page" aria-labelledby="admin-record-title">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="patient-page__kicker">Provider Record</p>
          <h2 id="admin-record-title">{record.name}</h2>
          <p><MonoCell>{record.id}</MonoCell></p>
        </div>
        <StatusBadge tone={adminProviderStatusTone[record.status]}>
          {adminProviderStatusLabels[record.status]}
        </StatusBadge>
      </div>

      <div className="provider-detail__grid">
        <div className="provider-detail__column">
          <Card>
            <h2>Identity</h2>
            <DescriptionList items={record.identity} />
            <p className="patient-page__meta">W-9: {record.w9}</p>
          </Card>
          <Card>
            <h2>State Licences</h2>
            <DataTable>
              <DataTableCaption>Licence Entries</DataTableCaption>
              <DataTableHeader>
                <DataTableRow>
                  <DataTableHeaderCell>State</DataTableHeaderCell>
                  <DataTableHeaderCell>Number</DataTableHeaderCell>
                  <DataTableHeaderCell>Expires</DataTableHeaderCell>
                  <DataTableHeaderCell>Status</DataTableHeaderCell>
                  <DataTableHeaderCell>Action</DataTableHeaderCell>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {record.licenses.map((license) => (
                  <DataTableRow key={license.id}>
                    <DataTableCell>{license.state}</DataTableCell>
                    <DataTableCell><MonoCell>{license.number}</MonoCell></DataTableCell>
                    <DataTableCell><MonoCell>{license.expires}</MonoCell></DataTableCell>
                    <DataTableCell>
                      <StatusBadge tone={licenseStatusTone[license.status]}>
                        {licenseStatusLabels[license.status]}
                      </StatusBadge>
                    </DataTableCell>
                    <DataTableCell>
                      {license.status === "pending" ? (
                        <Button onClick={() => setConfirm("verify")} variant="secondary">
                          Verify
                        </Button>
                      ) : (
                        <span className="patient-page__meta">—</span>
                      )}
                    </DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          </Card>
        </div>

        <div className="provider-detail__column">
          <Card>
            <h2>Approval Decision</h2>
            <p className="patient-page__meta">
              Approval is enforced server-side through is_approved. This console reflects it.
            </p>
            <div className="provider-detail__decision">
              <Button onClick={() => setConfirm("approve")}>Approve Provider</Button>
              <Button onClick={() => setConfirm("decline")} variant="secondary">Decline</Button>
            </div>
          </Card>
          <Card>
            <h2>Fees</h2>
            <DescriptionList items={record.fees} />
            <p className="patient-page__meta">{record.feesNote}</p>
          </Card>
        </div>
      </div>

      <ConfirmationDialog
        actionName={confirm === "approve" ? "Approve provider" : confirm === "decline" ? "Decline provider" : "Verify licence"}
        confirmLabel={confirm === "approve" ? "Approve Provider" : confirm === "decline" ? "Decline Provider" : "Verify Licence"}
        consequence={
          confirm === "approve"
            ? "Approving sets is_approved and lets requests route to Rowan Vale, MD in every state with a verified licence."
            : confirm === "decline"
              ? "Declining closes this application and notifies the provider by email. Their licences stay on file."
              : "Verifying MD-LA-55217 makes Rowan Vale, MD eligible for Louisiana requests immediately."
        }
        isOpen={confirm !== null}
        onCancel={() => setConfirm(null)}
        onConfirm={() => setConfirm(null)}
        title={
          confirm === "approve" ? "Approve This Provider?" : confirm === "decline" ? "Decline This Provider?" : "Verify This Licence?"
        }
        tone={confirm === "decline" ? "danger" : "standard"}
      />
    </section>
  );
}

function AdminSimpleTablePage({
  caption,
  children,
  header,
  lede,
  title,
}: {
  caption: string;
  children: React.ReactNode;
  header: React.ReactNode;
  lede: string;
  title: string;
}) {
  return (
    <section className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <h2>{title}</h2>
          <p>{lede}</p>
        </div>
      </div>
      <Card>
        <DataTable>
          <DataTableCaption>{caption}</DataTableCaption>
          <DataTableHeader>{header}</DataTableHeader>
          <DataTableBody>{children}</DataTableBody>
        </DataTable>
      </Card>
    </section>
  );
}

function AdminLicensesPage() {
  return (
    <AdminSimpleTablePage
      caption="Licence Verification Queue"
      header={
        <DataTableRow>
          <DataTableHeaderCell>Provider</DataTableHeaderCell>
          <DataTableHeaderCell>State</DataTableHeaderCell>
          <DataTableHeaderCell>Licence</DataTableHeaderCell>
          <DataTableHeaderCell>Status</DataTableHeaderCell>
        </DataTableRow>
      }
      lede="Verification happens on the licence record with the consequence stated."
      title="Licenses"
    >
      {adminLicenses.map((row) => (
        <DataTableRow key={row.id}>
          <DataTableCell>{row.provider}</DataTableCell>
          <DataTableCell>{row.state}</DataTableCell>
          <DataTableCell><MonoCell>{row.license}</MonoCell></DataTableCell>
          <DataTableCell>
            <StatusBadge tone={licenseStatusTone[row.status]}>{licenseStatusLabels[row.status]}</StatusBadge>
          </DataTableCell>
        </DataTableRow>
      ))}
    </AdminSimpleTablePage>
  );
}

function AdminPatientsPage() {
  return (
    <AdminSimpleTablePage
      caption="Patient Accounts"
      header={
        <DataTableRow>
          <DataTableHeaderCell>Patient</DataTableHeaderCell>
          <DataTableHeaderCell>State</DataTableHeaderCell>
          <DataTableHeaderCell>Joined</DataTableHeaderCell>
          <DataTableHeaderCell>Account</DataTableHeaderCell>
        </DataTableRow>
      }
      lede="Account and billing oversight only — no chart, no messages, no money. Every record open is logged with a stated reason."
      title="Patients"
    >
      {adminPatients.map((row) => (
        <DataTableRow key={row.id}>
          <DataTableCell>
            <strong>{row.name}</strong>
            <span className="patient-page__meta" style={{ display: "block", fontFamily: "var(--font-mono)" }}>{row.id}</span>
          </DataTableCell>
          <DataTableCell>{row.state}</DataTableCell>
          <DataTableCell><MonoCell>{row.joined}</MonoCell></DataTableCell>
          <DataTableCell>{row.account}</DataTableCell>
        </DataTableRow>
      ))}
    </AdminSimpleTablePage>
  );
}

function AdminCareRequestsPage() {
  return (
    <AdminSimpleTablePage
      caption="Care Request Oversight"
      header={
        <DataTableRow>
          <DataTableHeaderCell>Request</DataTableHeaderCell>
          <DataTableHeaderCell>Patient</DataTableHeaderCell>
          <DataTableHeaderCell>Provider</DataTableHeaderCell>
          <DataTableHeaderCell>Status</DataTableHeaderCell>
        </DataTableRow>
      }
      lede="Statuses are the six canonical server values, reflected."
      title="Care Requests"
    >
      {adminCareRequests.map((row) => (
        <DataTableRow key={row.id}>
          <DataTableCell><MonoCell>{row.id}</MonoCell></DataTableCell>
          <DataTableCell>{row.patient}</DataTableCell>
          <DataTableCell>{row.provider}</DataTableCell>
          <DataTableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></DataTableCell>
        </DataTableRow>
      ))}
    </AdminSimpleTablePage>
  );
}

function AdminBillingPage() {
  return (
    <AdminSimpleTablePage
      caption="Invoice Oversight"
      header={
        <DataTableRow>
          <DataTableHeaderCell>Invoice</DataTableHeaderCell>
          <DataTableHeaderCell>Patient</DataTableHeaderCell>
          <DataTableHeaderCell>Provider</DataTableHeaderCell>
          <DataTableHeaderCell>Amount</DataTableHeaderCell>
          <DataTableHeaderCell>Status</DataTableHeaderCell>
        </DataTableRow>
      }
      lede="Amounts come from the pricing resolver. Payment required is amber; failed is red."
      title="Billing"
    >
      {adminBilling.map((row) => (
        <DataTableRow key={row.id}>
          <DataTableCell><MonoCell>{row.id}</MonoCell></DataTableCell>
          <DataTableCell>{row.patient}</DataTableCell>
          <DataTableCell>{row.provider}</DataTableCell>
          <DataTableCell><MonoCell>{row.amount}</MonoCell></DataTableCell>
          <DataTableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></DataTableCell>
        </DataTableRow>
      ))}
    </AdminSimpleTablePage>
  );
}

function AdminUsersPage() {
  return (
    <AdminSimpleTablePage
      caption="Console Users"
      header={
        <DataTableRow>
          <DataTableHeaderCell>Name</DataTableHeaderCell>
          <DataTableHeaderCell>Email</DataTableHeaderCell>
          <DataTableHeaderCell>Role</DataTableHeaderCell>
          <DataTableHeaderCell>Last Active</DataTableHeaderCell>
        </DataTableRow>
      }
      lede="Three fixed roles — Administrator, Reviewer, Read only. Per-screen permissions are not configurable."
      title="Users"
    >
      {adminUsers.map((row) => (
        <DataTableRow key={row.id}>
          <DataTableCell><strong>{row.name}</strong></DataTableCell>
          <DataTableCell><MonoCell>{row.email}</MonoCell></DataTableCell>
          <DataTableCell>
            <StatusBadge tone={row.role === "Administrator" ? "information" : row.role === "Reviewer" ? "neutral" : "neutral"}>
              {row.role}
            </StatusBadge>
          </DataTableCell>
          <DataTableCell><MonoCell>{row.lastActive}</MonoCell></DataTableCell>
        </DataTableRow>
      ))}
    </AdminSimpleTablePage>
  );
}

function AdminSettingsPage() {
  return (
    <section className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <h2>Settings</h2>
          <p>Console configuration is limited; platform rules are fixed.</p>
        </div>
      </div>
      <Card>
        <h2>Support Sessions</h2>
        <p className="patient-page__meta">
          Impersonation exists only as a read-only, 20-minute, ticket-linked support session with the
          account holder notified and full audit entries. Start one from a support ticket.
        </p>
      </Card>
    </section>
  );
}

function renderAdminRoute(pathname: string) {
  const providerId = getAdminProviderId(pathname);

  if (providerId) return <AdminProviderRecordPage providerId={providerId} />;

  switch (pathname) {
    case adminRoutes.overview:
      return <AdminOverviewPage />;
    case adminRoutes.providers:
      return <AdminProvidersPage />;
    case adminRoutes.patients:
      return <AdminPatientsPage />;
    case adminRoutes.licenses:
      return <AdminLicensesPage />;
    case adminRoutes.careRequests:
      return <AdminCareRequestsPage />;
    case adminRoutes.billing:
      return <AdminBillingPage />;
    case adminRoutes.users:
      return <AdminUsersPage />;
    case adminRoutes.settings:
      return <AdminSettingsPage />;
    default:
      return <AdminOverviewPage />;
  }
}

export function AdminPortalRouter({ pathname }: { pathname: string }) {
  return (
    <PortalShell
      accountDescription={adminSessionFixture.accountDescription}
      accountInitials={adminSessionFixture.initials}
      accountName={adminSessionFixture.displayName}
      brandHref={adminRoutes.overview}
      currentPathname={pathname}
      eyebrow="Admin Console"
      navItems={navItems}
      pageTitle={pageTitles[pathname] ?? (getAdminProviderId(pathname) ? "Provider Record" : "Admin Console")}
      role="admin"
    >
      {renderAdminRoute(pathname)}
    </PortalShell>
  );
}
