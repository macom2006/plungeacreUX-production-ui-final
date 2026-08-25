import { PortalShell } from "../../components/layout";
import {
  getProviderQueueRequestId,
  providerNavigationGroups,
  providerRoutes,
} from "../../lib/routes";
import {
  doseSpotInbox,
  providerMessages,
  providerQueue,
  providerSessionFixture,
} from "../../lib/providerFixtures";
import { ProviderDashboardPage } from "./ProviderDashboardPage";
import { ProviderQueuePage } from "./ProviderQueuePage";
import { ProviderRequestDetailPage } from "./ProviderRequestDetailPage";
import { ProviderPrescriptionsPage } from "./ProviderPrescriptionsPage";
import { ProviderLabsPage } from "./ProviderLabsPage";
import {
  ProviderEarningsPage,
  ProviderLicensesPage,
  ProviderMessagesPage,
  ProviderPatientsPage,
  ProviderSettingsPage,
  ProviderStatsPage,
} from "./ProviderSecondaryPages";
import { ProviderOnboardingPage } from "./ProviderOnboardingPage";
import "../patient/PatientPortal.css";
import "./ProviderPortal.css";

const pageTitles: Record<string, string> = {
  [providerRoutes.earnings]: "Earnings",
  [providerRoutes.labs]: "Labs",
  [providerRoutes.licenses]: "Licenses",
  [providerRoutes.messages]: "Messages",
  [providerRoutes.onboarding]: "Provider Onboarding",
  [providerRoutes.overview]: "Provider Workspace",
  [providerRoutes.patients]: "Patients",
  [providerRoutes.prescriptions]: "Prescriptions",
  [providerRoutes.queue]: "Care Queue",
  [providerRoutes.settings]: "Settings",
  [providerRoutes.stats]: "Practice Stats",
};

/** Sidebar counts, derived from fixtures for display only. */
const badges: Record<string, number> = {
  "Care Queue": providerQueue.filter((row) => row.status === "submitted" || row.status === "pending-review").length,
  Messages: providerMessages.filter((message) => message.unread).length,
  Prescriptions: doseSpotInbox.length,
};

const navGroups = providerNavigationGroups.map((group) => ({
  items: group.items.map((item) => ({ ...item, badge: badges[item.label] })),
  label: group.label,
}));

function renderProviderRoute(pathname: string) {
  const requestId = getProviderQueueRequestId(pathname);

  if (requestId) return <ProviderRequestDetailPage requestId={requestId} />;

  switch (pathname) {
    case providerRoutes.overview:
      return <ProviderDashboardPage />;
    case providerRoutes.queue:
      return <ProviderQueuePage />;
    case providerRoutes.patients:
      return <ProviderPatientsPage />;
    case providerRoutes.prescriptions:
      return <ProviderPrescriptionsPage />;
    case providerRoutes.labs:
      return <ProviderLabsPage />;
    case providerRoutes.messages:
      return <ProviderMessagesPage />;
    case providerRoutes.stats:
      return <ProviderStatsPage />;
    case providerRoutes.earnings:
      return <ProviderEarningsPage />;
    case providerRoutes.licenses:
      return <ProviderLicensesPage />;
    case providerRoutes.settings:
      return <ProviderSettingsPage />;
    case providerRoutes.onboarding:
      return <ProviderOnboardingPage />;
    default:
      return <ProviderDashboardPage />;
  }
}

export function ProviderPortalRouter({ pathname }: { pathname: string }) {
  const isOnboarding = pathname === providerRoutes.onboarding;

  // Onboarding is a standalone surface (design t24): its own top bar and step
  // rail, no portal shell around it.
  if (isOnboarding) return <ProviderOnboardingPage />;

  return (
    <PortalShell
      accountDescription={providerSessionFixture.accountDescription}
      accountInitials={providerSessionFixture.initials}
      accountName={providerSessionFixture.displayName}
      brandHref={providerRoutes.overview}
      currentPathname={pathname}
      eyebrow="Provider Portal"
      navGroups={isOnboarding ? undefined : navGroups}
      pageTitle={pageTitles[pathname] ?? (getProviderQueueRequestId(pathname) ? "Request Review" : "Provider Portal")}
      role="provider"
      sidebarNote={
        isOnboarding ? undefined : (
          <div className="portal-shell__note">
            <strong>Credentials current</strong>
            <p>Texas and Louisiana verified. New Mexico expires in 42 days.</p>
            <a href={providerRoutes.licenses}>Open licences →</a>
          </div>
        )
      }
    >
      {renderProviderRoute(pathname)}
    </PortalShell>
  );
}
