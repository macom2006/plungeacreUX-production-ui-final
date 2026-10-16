import { useEffect } from "react";
import { applyRouteMetadata } from "./lib/documentMeta";
import {
  developmentRoutes,
  getRouteMetadata,
  isPatientPortalPath,
  publicRoutes,
  staffRoutes,
  temporaryRoutes,
} from "./lib/routes";
import { ComponentShowcase } from "./pages/ComponentShowcase";
import { FoundationPreview } from "./pages/FoundationPreview";
import { PatientPortalRouter } from "./pages/patient/PatientPortalRouter";
import { AiCareTeamPage } from "./pages/team/AiCareTeamPage";
import { PortalShell } from "./components/layout";
import { PortalPreview } from "./pages/PortalPreview";
import {
  FaqPage,
  HomePage,
  NotFoundPage,
  PricingPage,
  ProvidersPage,
  ServicesPage,
  TemporaryAccessPage,
} from "./pages/public";

export default function App() {
  const pathname = window.location.pathname;
  const metadata = getRouteMetadata(pathname);

  useEffect(() => {
    applyRouteMetadata(metadata, pathname);
  }, [metadata, pathname]);

  if (pathname === publicRoutes.home) {
    return <HomePage />;
  }

  if (pathname === publicRoutes.services) {
    return <ServicesPage />;
  }

  if (pathname === publicRoutes.forProviders) {
    return <ProvidersPage />;
  }

  if (pathname === publicRoutes.pricing) {
    return <PricingPage />;
  }

  if (pathname === publicRoutes.faq) {
    return <FaqPage />;
  }

  if (pathname === temporaryRoutes.signIn || pathname === temporaryRoutes.startCare) {
    return <TemporaryAccessPage pathname={pathname} />;
  }

  if (pathname === developmentRoutes.foundation) {
    return <FoundationPreview />;
  }

  if (pathname === developmentRoutes.foundationComponents) {
    return <ComponentShowcase />;
  }

  if (pathname === developmentRoutes.foundationPortal) {
    return <PortalPreview />;
  }

  if (pathname === staffRoutes.aiTeam) {
    return (
      <PortalShell
        accountDescription="Staff Preview"
        accountInitials="PC"
        accountName="Plunge Care Staff"
        brandHref="/"
        currentPathname={pathname}
        eyebrow="Operations"
        navItems={[{ href: staffRoutes.aiTeam, label: "AI Care Team" }]}
        pageTitle="AI Care Team"
        role="admin"
      >
        <AiCareTeamPage />
      </PortalShell>
    );
  }

  if (isPatientPortalPath(pathname)) {
    return <PatientPortalRouter pathname={pathname} />;
  }

  return <NotFoundPage />;
}
