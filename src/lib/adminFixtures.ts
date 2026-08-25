/**
 * Admin console fixtures — fictional data for the net-new admin surface.
 * Reflected state only: approval, licence status, and every amount come from
 * the server; the console computes nothing and sets nothing here.
 */
import type { StatusBadgeTone } from "../components/ui";
import type { LicenseStatus } from "./providerFixtures";

export const adminSessionFixture = {
  accountDescription: "Administrator",
  displayName: "Avery Reyes",
  initials: "AR",
};

export const adminQueueTiles = [
  { id: "tile-approvals", label: "Providers Awaiting Approval", sub: "Oldest waiting 6 days", tone: "warning", value: "3" },
  { id: "tile-licenses", label: "Licences To Verify", sub: "", tone: "ink", value: "4" },
  { id: "tile-requests", label: "Requests Pending Review", sub: "", tone: "ink", value: "1" },
  { id: "tile-payments", label: "Payments Failed", sub: "", tone: "danger", value: "1" },
] as const;

export interface AdminProviderRow {
  id: string;
  licenses: string;
  name: string;
  npi: string;
  status: "awaiting-approval" | "approved" | "suspended";
  submitted: string;
}

export const adminProviderStatusLabels: Record<AdminProviderRow["status"], string> = {
  approved: "Approved",
  "awaiting-approval": "Awaiting Approval",
  suspended: "Suspended",
};

export const adminProviderStatusTone: Record<AdminProviderRow["status"], StatusBadgeTone> = {
  approved: "success",
  "awaiting-approval": "warning",
  suspended: "danger",
};

export const adminProviders: AdminProviderRow[] = [
  { id: "PRV-2201", licenses: "TX verified · LA pending", name: "Rowan Vale, MD", npi: "1487293045", status: "awaiting-approval", submitted: "25 Aug 2026" },
  { id: "PRV-2199", licenses: "TX pending", name: "Imani Cole, DO", npi: "1592004417", status: "awaiting-approval", submitted: "24 Aug 2026" },
  { id: "PRV-2183", licenses: "NM expired", name: "Theo Nakamura, MD", npi: "1902847713", status: "awaiting-approval", submitted: "15 Aug 2026" },
  { id: "PRV-2144", licenses: "TX verified · LA verified", name: "Priya Okafor, MD", npi: "1043782215", status: "approved", submitted: "2 Jun 2026" },
  { id: "PRV-2101", licenses: "TX verified", name: "Noor Haddad, NP", npi: "1750392846", status: "approved", submitted: "12 May 2026" },
  { id: "PRV-2077", licenses: "LA verified", name: "Caleb Bright, MD", npi: "1285930174", status: "suspended", submitted: "3 Mar 2026" },
];

export interface AdminLicenseRow {
  id: string;
  license: string;
  provider: string;
  state: string;
  status: LicenseStatus;
}

export const adminLicenses: AdminLicenseRow[] = [
  { id: "LIC-5521", license: "MD-LA-55217", provider: "Rowan Vale, MD", state: "Louisiana", status: "pending" },
  { id: "LIC-7741", license: "DO-TX-77412", provider: "Imani Cole, DO", state: "Texas", status: "pending" },
  { id: "LIC-9081", license: "MD-NM-90813", provider: "Theo Nakamura, MD", state: "New Mexico", status: "expired" },
  { id: "LIC-4410", license: "NP-TX-44102", provider: "Noor Haddad, NP", state: "Texas", status: "verified" },
];

export const adminProviderRecord = {
  fees: [
    { label: "Consultation fee", value: "$65.00" },
    { label: "Follow-up fee", value: "$45.00" },
  ],
  feesNote: "Displayed from the pricing resolver. The console computes nothing.",
  id: "PRV-2201",
  identity: [
    { label: "Legal name", value: "Rowan Vale, MD" },
    { label: "NPI", value: "1487293045" },
    { label: "Specialty", value: "Internal Medicine" },
    { label: "Submitted", value: "25 Aug 2026" },
  ],
  licenses: [
    { expires: "Mar 2027", id: "lic-tx", number: "MD-TX-31184", state: "Texas", status: "verified" as LicenseStatus },
    { expires: "Jan 2027", id: "lic-la", number: "MD-LA-55217", state: "Louisiana", status: "pending" as LicenseStatus },
  ],
  name: "Rowan Vale, MD",
  status: "awaiting-approval" as const,
  w9: "Received · Aug 25, 2026",
};

export type AdminRole = "Administrator" | "Reviewer" | "Read only";

export interface AdminUserRow {
  email: string;
  id: string;
  lastActive: string;
  name: string;
  role: AdminRole;
}

/** Roles are three fixed sets. Per-screen permissions are not configurable. */
export const adminUsers: AdminUserRow[] = [
  { email: "avery.reyes@plungecare.example", id: "USR-101", lastActive: "Today · 09:12", name: "Avery Reyes", role: "Administrator" },
  { email: "jordan.smit@plungecare.example", id: "USR-114", lastActive: "Today · 08:40", name: "Jordan Smit", role: "Reviewer" },
  { email: "casey.long@plungecare.example", id: "USR-122", lastActive: "Yesterday · 17:55", name: "Casey Long", role: "Reviewer" },
  { email: "auditor@plungecare.example", id: "USR-130", lastActive: "Aug 22 · 11:02", name: "External Auditor", role: "Read only" },
];

export const platformRules = [
  { body: "Approval and per-state licence status are enforced server-side. The console reflects is_approved and licence values, it does not compute them.", label: "Gating" },
  { body: "No amount is calculated in the console. Fees and totals come from the pricing resolver.", label: "Money" },
  { body: "Provider approval, decline, and licence verification each require a confirmation dialog stating the consequence.", label: "Confirmation" },
];

export const adminBilling = [
  { amount: "$65.00", id: "INV-2026-8801", patient: "Parker Morgan", provider: "Rowan Vale, MD", status: "Payment Required", tone: "warning" as StatusBadgeTone },
  { amount: "$65.00", id: "INV-2026-8702", patient: "Parker Morgan", provider: "Rowan Vale, MD", status: "Payment Failed", tone: "danger" as StatusBadgeTone },
  { amount: "$80.00", id: "INV-2026-8760", patient: "Parker Morgan", provider: "Priya Okafor, MD", status: "Paid", tone: "success" as StatusBadgeTone },
];

export const adminPatients = [
  { account: "Active", id: "PT-1048", joined: "Jun 2026", name: "Parker Morgan", state: "IL" },
  { account: "Active", id: "PT-1042", joined: "May 2026", name: "Sarah Mitchell", state: "TX" },
  { account: "Closed", id: "PT-0991", joined: "Feb 2026", name: "Devon Reyes", state: "TX" },
];

export const adminCareRequests = [
  { id: "REQ-2026-4821", patient: "Sarah Mitchell", provider: "Priya Okafor, MD", status: "Pending Review", tone: "neutral" as StatusBadgeTone },
  { id: "REQ-2026-1048", patient: "Parker Morgan", provider: "Rowan Vale, MD", status: "Payment Required", tone: "warning" as StatusBadgeTone },
];
