import { PortalShell } from "../../components/layout";
import {
  getPatientRequestId,
  patientNavigation,
  patientRoutes,
  temporaryRoutes,
} from "../../lib/routes";
import {
  patientActionRequired,
  patientBillingFixture,
  patientConversations,
  patientSessionFixture,
} from "../../lib/patientFixtures";
import { LinkButton } from "../../components/ui";
import { PatientBillingPage } from "./PatientBillingPage";
import { PatientCareRequestDetailPage } from "./PatientCareRequestDetailPage";
import { PatientCareRequestsPage } from "./PatientCareRequestsPage";
import { PatientDashboardPage } from "./PatientDashboardPage";
import { PatientMessagesPage } from "./PatientMessagesPage";
import { PatientMyChartPage } from "./PatientMyChartPage";
import { PatientNotFoundPage } from "./PatientNotFoundPage";
import { PatientSettingsPage } from "./PatientSettingsPage";
import "./PatientPortal.css";

const pageTitles: Record<string, string> = {
  [patientRoutes.billing]: "Billing & Payments",
  [patientRoutes.careRequests]: "Care Requests",
  [patientRoutes.messages]: "Messages",
  [patientRoutes.myChart]: "My Chart",
  [patientRoutes.overview]: "Your Care, Clearly Organized",
  [patientRoutes.settings]: "Settings",
};

/**
 * Sidebar count pills, per design 21a. Display-only derivations from the
 * existing fixtures — no new data, no new states.
 */
const navBadges: Record<string, number> = {
  "Billing & Payments": patientBillingFixture.paymentRequiredItems.length,
  "Care Requests": patientActionRequired.length,
  Messages: patientConversations.filter((conversation) => conversation.unread).length,
};

const patientNavWithBadges = patientNavigation.map((item) => ({
  ...item,
  badge: navBadges[item.label],
}));

interface PatientPortalRouterProps {
  pathname: string;
}

function getPageTitle(pathname: string) {
  if (getPatientRequestId(pathname)) return "Care Request Detail";
  return pageTitles[pathname] ?? "Patient Page Not Found";
}

function renderPatientRoute(pathname: string) {
  const requestId = getPatientRequestId(pathname);

  if (requestId) return <PatientCareRequestDetailPage requestId={requestId} />;

  switch (pathname) {
    case patientRoutes.overview:
      return <PatientDashboardPage startCareHref={temporaryRoutes.startCare} />;
    case patientRoutes.careRequests:
      return <PatientCareRequestsPage />;
    case patientRoutes.messages:
      return <PatientMessagesPage />;
    case patientRoutes.myChart:
      return <PatientMyChartPage />;
    case patientRoutes.billing:
      return <PatientBillingPage />;
    case patientRoutes.settings:
      return <PatientSettingsPage />;
    default:
      return <PatientNotFoundPage />;
  }
}

export function PatientPortalRouter({ pathname }: PatientPortalRouterProps) {
  return (
    <PortalShell
      accountDescription={patientSessionFixture.accountDescription}
      accountInitials={patientSessionFixture.initials}
      accountName={patientSessionFixture.displayName}
      brandHref={patientRoutes.overview}
      currentPathname={pathname}
      eyebrow="Patient Portal"
      navItems={patientNavWithBadges}
      pageTitle={getPageTitle(pathname)}
      role="patient"
      sidebarAction={(
        <>
          {/* TODO(auth-phase): the design also draws Sign out for the patient
              surface. Omitted until real auth lands — see
              qa/design-revamp-status.md, outstanding phase 3 scope. */}
          <LinkButton href={temporaryRoutes.startCare} variant="primary">
            Start Care
          </LinkButton>
        </>
      )}
    >
      {renderPatientRoute(pathname)}
    </PortalShell>
  );
}
