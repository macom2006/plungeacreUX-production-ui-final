export type MarketingRoutePath = "/" | "/for-patients" | "/services" | "/for-providers" | "/pricing" | "/faq";
export type TemporaryRoutePath = "/sign-in" | "/start-care";
export type PublicRoutePath = MarketingRoutePath | TemporaryRoutePath;
export type DevelopmentRoutePath = "/foundation" | "/foundation/components" | "/foundation/portal";
export type PatientRoutePath =
  | "/patient"
  | "/patient/care-requests"
  | "/patient/messages"
  | "/patient/my-chart"
  | "/patient/billing"
  | "/patient/settings";
export type PatientDetailRoutePath = `/patient/care-requests/${string}`;
export type ProviderRoutePath =
  | "/provider"
  | "/provider/queue"
  | "/provider/patients"
  | "/provider/prescriptions"
  | "/provider/labs"
  | "/provider/messages"
  | "/provider/stats"
  | "/provider/earnings"
  | "/provider/licenses"
  | "/provider/settings"
  | "/provider/onboarding";
export type ProviderDetailRoutePath = `/provider/queue/${string}` | `/provider/patients/${string}`;
export type AdminRoutePath =
  | "/admin"
  | "/admin/providers"
  | "/admin/patients"
  | "/admin/licenses"
  | "/admin/care-requests"
  | "/admin/billing"
  | "/admin/users"
  | "/admin/settings";
export type AdminDetailRoutePath = `/admin/providers/${string}`;
export type RoutePath =
  | PublicRoutePath
  | DevelopmentRoutePath
  | PatientRoutePath
  | PatientDetailRoutePath
  | ProviderRoutePath
  | ProviderDetailRoutePath
  | AdminRoutePath
  | AdminDetailRoutePath;

export interface NavItem {
  href: MarketingRoutePath;
  label: string;
}

export interface FooterGroup {
  ariaLabel: string;
  links: Array<{
    /** "#" mirrors the reference for routes that have not shipped yet. */
    href: RoutePath | "#";
    label: string;
    note?: string;
  }>;
  title: string;
}

export interface RouteMetadata {
  description: string;
  robots: "index, follow" | "noindex, nofollow";
  title: string;
}

export const publicRoutes = {
  faq: "/faq",
  forPatients: "/for-patients",
  forProviders: "/for-providers",
  home: "/",
  pricing: "/pricing",
  services: "/services",
} as const satisfies Record<string, PublicRoutePath>;

export const developmentRoutes = {
  foundation: "/foundation",
  foundationComponents: "/foundation/components",
  foundationPortal: "/foundation/portal",
} as const satisfies Record<string, DevelopmentRoutePath>;

export const temporaryRoutes = {
  signIn: "/sign-in",
  startCare: "/start-care",
} as const satisfies Record<string, TemporaryRoutePath>;

export const patientRoutes = {
  billing: "/patient/billing",
  careRequests: "/patient/care-requests",
  messages: "/patient/messages",
  myChart: "/patient/my-chart",
  overview: "/patient",
  settings: "/patient/settings",
} as const satisfies Record<string, PatientRoutePath>;

export const patientNavigation = [
  { activeWhen: [patientRoutes.overview], href: patientRoutes.overview, label: "Overview" },
  { activeWhen: [patientRoutes.careRequests], href: patientRoutes.careRequests, label: "Care Requests" },
  { activeWhen: [patientRoutes.messages], href: patientRoutes.messages, label: "Messages" },
  { activeWhen: [patientRoutes.myChart], href: patientRoutes.myChart, label: "My Chart" },
  { activeWhen: [patientRoutes.billing], href: patientRoutes.billing, label: "Billing & Payments" },
  { activeWhen: [patientRoutes.settings], href: patientRoutes.settings, label: "Settings" },
] as const;

export const providerRoutes = {
  earnings: "/provider/earnings",
  labs: "/provider/labs",
  licenses: "/provider/licenses",
  messages: "/provider/messages",
  onboarding: "/provider/onboarding",
  overview: "/provider",
  patients: "/provider/patients",
  prescriptions: "/provider/prescriptions",
  queue: "/provider/queue",
  settings: "/provider/settings",
  stats: "/provider/stats",
} as const satisfies Record<string, ProviderRoutePath>;

export const providerNavigationGroups = [
  {
    items: [
      { activeWhen: [providerRoutes.overview], href: providerRoutes.overview, label: "Dashboard" },
      { activeWhen: [providerRoutes.queue], href: providerRoutes.queue, label: "Care Queue" },
      { activeWhen: [providerRoutes.patients], href: providerRoutes.patients, label: "Patients" },
    ],
    label: "Care",
  },
  {
    items: [
      { activeWhen: [providerRoutes.prescriptions], href: providerRoutes.prescriptions, label: "Prescriptions" },
      { activeWhen: [providerRoutes.labs], href: providerRoutes.labs, label: "Labs" },
      { activeWhen: [providerRoutes.messages], href: providerRoutes.messages, label: "Messages" },
      { disabled: true, href: providerRoutes.overview, label: "Calendar", tag: "Soon" },
    ],
    label: "Clinical",
  },
  {
    items: [
      { activeWhen: [providerRoutes.stats], href: providerRoutes.stats, label: "Practice Stats" },
      { activeWhen: [providerRoutes.earnings], href: providerRoutes.earnings, label: "Earnings" },
      { activeWhen: [providerRoutes.licenses], href: providerRoutes.licenses, label: "Licenses" },
      { activeWhen: [providerRoutes.settings], href: providerRoutes.settings, label: "Settings" },
    ],
    label: "Practice",
  },
] as const;

export const adminRoutes = {
  billing: "/admin/billing",
  careRequests: "/admin/care-requests",
  licenses: "/admin/licenses",
  overview: "/admin",
  patients: "/admin/patients",
  providers: "/admin/providers",
  settings: "/admin/settings",
  users: "/admin/users",
} as const satisfies Record<string, AdminRoutePath>;

export const adminNavigation = [
  { activeWhen: [adminRoutes.overview], href: adminRoutes.overview, label: "Overview" },
  { activeWhen: [adminRoutes.providers], href: adminRoutes.providers, label: "Providers" },
  { activeWhen: [adminRoutes.patients], href: adminRoutes.patients, label: "Patients" },
  { activeWhen: [adminRoutes.licenses], href: adminRoutes.licenses, label: "Licenses" },
  { activeWhen: [adminRoutes.careRequests], href: adminRoutes.careRequests, label: "Care Requests" },
  { activeWhen: [adminRoutes.billing], href: adminRoutes.billing, label: "Billing" },
  { activeWhen: [adminRoutes.users], href: adminRoutes.users, label: "Users" },
  { activeWhen: [adminRoutes.settings], href: adminRoutes.settings, label: "Settings" },
] as const;

export function isProviderPortalPath(pathname: string): boolean {
  return pathname === "/provider" || pathname.startsWith("/provider/");
}

export function isAdminPortalPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function getProviderQueueRequestId(pathname: string): string | null {
  const match = pathname.match(/^\/provider\/queue\/([^/]+)$/);
  return match ? match[1] : null;
}

export function getProviderPatientId(pathname: string): string | null {
  const match = pathname.match(/^\/provider\/patients\/([^/]+)$/);
  return match ? match[1] : null;
}

export function getAdminProviderId(pathname: string): string | null {
  const match = pathname.match(/^\/admin\/providers\/([^/]+)$/);
  return match ? match[1] : null;
}

export const primaryNavigation: NavItem[] = [
  { href: publicRoutes.forPatients, label: "For Patients" },
  { href: publicRoutes.forProviders, label: "For Providers" },
  { href: publicRoutes.services, label: "Services" },
  { href: publicRoutes.pricing, label: "Pricing" },
  { href: publicRoutes.faq, label: "FAQ" },
];

export const footerGroups: FooterGroup[] = [
  {
    ariaLabel: "Popular treatment links",
    links: [
      { href: "#", label: "Weight loss treatment" },
      { href: "#", label: "GLP-1 agonists" },
      { href: "#", label: "Erectile dysfunction" },
      { href: "#", label: "Hormone replacement" },
      { href: "#", label: "Birth control" },
    ],
    title: "Popular Treatments",
  },
  {
    ariaLabel: "Condition links",
    links: [
      { href: "#", label: "Acne treatment" },
      { href: "#", label: "Diabetes care" },
      { href: "#", label: "High blood pressure" },
      { href: "#", label: "Asthma treatment" },
      { href: "#", label: "Perimenopause" },
    ],
    title: "Conditions",
  },
  {
    ariaLabel: "Infection and testing links",
    links: [
      { href: "#", label: "Antibiotics online" },
      { href: "#", label: "UTI treatment" },
      { href: "#", label: "STD treatment" },
      { href: "#", label: "TB blood test" },
      { href: "#", label: "Prescription refills" },
    ],
    title: "Infections & Testing",
  },
  {
    ariaLabel: "Company links",
    links: [
      { href: "#", label: "About" },
      { href: publicRoutes.faq, label: "FAQ" },
      { href: publicRoutes.forProviders, label: "For providers" },
      { href: "#", label: "Contact" },
    ],
    title: "Company",
  },
];

export const routeMetadata: Record<PublicRoutePath | DevelopmentRoutePath | "notFound", RouteMetadata> = {
  "/": {
    description:
      "Start online care with Plunge Care through licensed provider review, clear next steps, and transparent payment timing.",
    robots: "index, follow",
    title: "Plunge Care | Modern Telehealth Care, Made Simple",
  },
  "/for-patients": {
    description: "How Plunge Care works for patients: care requests, provider review, transparent pricing, and one private portal.",
    robots: "index, follow",
    title: "For Patients | Plunge Care",
  },
  "/faq": {
    description:
      "Find answers about Plunge Care, provider review, pricing timing, laboratory requests, and account access.",
    robots: "index, follow",
    title: "FAQ | Plunge Care",
  },
  "/for-providers": {
    description:
      "Learn how licensed providers can consider participating in the Plunge Care online care marketplace.",
    robots: "index, follow",
    title: "For Providers | Plunge Care",
  },
  "/foundation": {
    description: "Development preview for the Plunge Care foundation shell, tokens, and primitives.",
    robots: "noindex, nofollow",
    title: "Foundation Preview | Plunge Care",
  },
  "/foundation/components": {
    description: "Development preview for Plunge Care shared UI components.",
    robots: "noindex, nofollow",
    title: "Component Showcase | Plunge Care",
  },
  "/foundation/portal": {
    description: "Development preview for the Plunge Care portal shell.",
    robots: "noindex, nofollow",
    title: "Portal Shell Preview | Plunge Care",
  },
  "/pricing": {
    description:
      "Review Plunge Care pricing timing, provider fee information, and the laboratory review safeguard.",
    robots: "index, follow",
    title: "Pricing | Plunge Care",
  },
  "/services": {
    description:
      "Explore Plunge Care service categories for online care requests, provider review, communication, and lab request timing.",
    robots: "index, follow",
    title: "Services | Plunge Care",
  },
  "/sign-in": {
    description:
      "Plunge Care account access is being prepared for patients and providers.",
    robots: "noindex, nofollow",
    title: "Sign In | Plunge Care",
  },
  "/start-care": {
    description:
      "The secure Plunge Care start-care experience is being prepared.",
    robots: "noindex, nofollow",
    title: "Start Care | Plunge Care",
  },
  notFound: {
    description: "The requested public Plunge Care page could not be found.",
    robots: "noindex, nofollow",
    title: "Page Not Found | Plunge Care",
  },
};

export const patientRouteMetadata: Record<PatientRoutePath | "patientRequestDetail" | "patientNotFound", RouteMetadata> = {
  "/patient": {
    description: "Patient portal overview for fictional Plunge Care development fixtures.",
    robots: "noindex, nofollow",
    title: "Patient Overview | Plunge Care",
  },
  "/patient/billing": {
    description: "Read-only billing and payment status preview for the Plunge Care patient portal.",
    robots: "noindex, nofollow",
    title: "Billing & Payments | Plunge Care",
  },
  "/patient/care-requests": {
    description: "Read-only care request list for the Plunge Care patient portal.",
    robots: "noindex, nofollow",
    title: "Care Requests | Plunge Care",
  },
  "/patient/messages": {
    description: "Presentation-only patient message center for Plunge Care development fixtures.",
    robots: "noindex, nofollow",
    title: "Messages | Plunge Care",
  },
  "/patient/my-chart": {
    description: "Read-only My Chart preview with released-only laboratory result display.",
    robots: "noindex, nofollow",
    title: "My Chart | Plunge Care",
  },
  "/patient/settings": {
    description: "Patient portal settings preview with accessible form controls.",
    robots: "noindex, nofollow",
    title: "Settings | Plunge Care",
  },
  patientNotFound: {
    description: "The requested Plunge Care patient portal page could not be found.",
    robots: "noindex, nofollow",
    title: "Patient Page Not Found | Plunge Care",
  },
  patientRequestDetail: {
    description: "Read-only care request detail for Plunge Care development fixtures.",
    robots: "noindex, nofollow",
    title: "Care Request | Plunge Care",
  },
};

export function isPublicRoute(pathname: string): pathname is PublicRoutePath {
  return (
    Object.values(publicRoutes).includes(pathname as MarketingRoutePath)
    || Object.values(temporaryRoutes).includes(pathname as TemporaryRoutePath)
  );
}

export function isDevelopmentRoute(pathname: string): pathname is DevelopmentRoutePath {
  return Object.values(developmentRoutes).includes(pathname as DevelopmentRoutePath);
}

export function getPatientRequestId(pathname: string) {
  const match = /^\/patient\/care-requests\/([^/]+)$/.exec(pathname);
  return match?.[1] ?? null;
}

export function isPatientRoute(pathname: string): pathname is PatientRoutePath | PatientDetailRoutePath {
  return (
    Object.values(patientRoutes).includes(pathname as PatientRoutePath)
    || getPatientRequestId(pathname) !== null
  );
}

export function isPatientPortalPath(pathname: string) {
  return pathname === "/patient" || pathname.startsWith("/patient/");
}

const providerRouteTitles: Record<string, string> = {
  [providerRoutes.earnings]: "Earnings",
  [providerRoutes.labs]: "Labs",
  [providerRoutes.licenses]: "Licenses",
  [providerRoutes.messages]: "Messages",
  [providerRoutes.onboarding]: "Provider Onboarding",
  [providerRoutes.overview]: "Provider Dashboard",
  [providerRoutes.patients]: "Patients",
  [providerRoutes.prescriptions]: "Prescriptions",
  [providerRoutes.queue]: "Care Queue",
  [providerRoutes.settings]: "Practice Settings",
  [providerRoutes.stats]: "Practice Stats",
};

const adminRouteTitles: Record<string, string> = {
  [adminRoutes.billing]: "Billing",
  [adminRoutes.careRequests]: "Care Requests",
  [adminRoutes.licenses]: "Licenses",
  [adminRoutes.overview]: "Admin Overview",
  [adminRoutes.patients]: "Patients",
  [adminRoutes.providers]: "Providers",
  [adminRoutes.settings]: "Admin Settings",
  [adminRoutes.users]: "Users",
};

function portalMetadata(title: string): RouteMetadata {
  return {
    description: "Plunge Care portal.",
    robots: "noindex, nofollow",
    title: `${title} | Plunge Care`,
  };
}

export function getRouteMetadata(pathname: string): RouteMetadata {
  const staticPatientMetadata = patientRouteMetadata[pathname as PatientRoutePath];

  if (staticPatientMetadata) return staticPatientMetadata;
  if (getPatientRequestId(pathname)) return patientRouteMetadata.patientRequestDetail;
  if (isPatientPortalPath(pathname)) return patientRouteMetadata.patientNotFound;

  if (isProviderPortalPath(pathname)) {
    if (getProviderQueueRequestId(pathname)) return portalMetadata("Request Review");
    return portalMetadata(providerRouteTitles[pathname] ?? "Provider Portal");
  }

  if (isAdminPortalPath(pathname)) {
    if (getAdminProviderId(pathname)) return portalMetadata("Provider Record");
    return portalMetadata(adminRouteTitles[pathname] ?? "Admin Console");
  }

  return routeMetadata[pathname as keyof typeof routeMetadata] ?? routeMetadata.notFound;
}
