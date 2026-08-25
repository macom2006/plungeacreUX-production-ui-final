/**
 * Provider portal fixtures — fictional data for the net-new provider surface,
 * mirrored on src/lib/patientFixtures.ts style. Names, requests, and amounts
 * are illustrative; every monetary value is display-only fixture data standing
 * in for the server pricing resolver (no client-side arithmetic anywhere).
 * Statuses reuse the platform vocabularies; DoseSpot rows reflect DoseSpot
 * status only — Plunge Care never transmits prescriptions.
 */
import type { StatusBadgeTone } from "../components/ui";

export type DoseSpotStatus =
  | "ready-to-sign"
  | "pharmacy-select"
  | "refill-request"
  | "transmission-error"
  | "sent";

export const doseSpotStatusLabels: Record<DoseSpotStatus, string> = {
  "pharmacy-select": "Pharmacy Select",
  "ready-to-sign": "Ready To Sign",
  "refill-request": "Refill Request",
  "sent": "Sent",
  "transmission-error": "Transmission Error",
};

export const doseSpotStatusTone: Record<DoseSpotStatus, StatusBadgeTone> = {
  "pharmacy-select": "information",
  "ready-to-sign": "warning",
  "refill-request": "information",
  "sent": "success",
  "transmission-error": "danger",
};

export const providerSessionFixture = {
  accountDescription: "Provider Account",
  displayName: "Dr. Priya Okafor",
  firstName: "Priya",
  greetingName: "Dr. Okafor",
  initials: "PO",
  states: "Texas and Louisiana",
};

/** Practice gates — reflected server state, never set client-side. */
export const providerGates = [
  { id: "gate-approval", label: "Admin approval active" },
  { id: "gate-licenses", label: "2 licences verified" },
  { id: "gate-dosespot", label: "DoseSpot connected" },
  { id: "gate-payouts", label: "Payouts enabled" },
];

export const providerGatesCheckedLabel = "checked 4 minutes ago";

export interface ProviderMetricTile {
  href: string;
  id: string;
  label: string;
  sub: string;
  value: string;
}

export const providerMetricTiles: ProviderMetricTile[] = [
  { href: "/provider/queue", id: "metric-requests", label: "Requests", sub: "2 open over 24 hours", value: "7" },
  { href: "/provider/prescriptions", id: "metric-rx", label: "Prescriptions", sub: "4 ready to sign", value: "12" },
  { href: "/provider/labs", id: "metric-labs", label: "Labs", sub: "3 results ready", value: "9" },
  { href: "/provider/messages", id: "metric-messages", label: "Messages", sub: "unread · oldest 2 h", value: "3" },
  { href: "/provider/patients", id: "metric-patients", label: "Patients", sub: "6 assigned this week", value: "148" },
  { href: "/provider/earnings", id: "metric-captured", label: "Captured this week", sub: "settles Friday", value: "$4,180" },
];

export interface DoseSpotInboxRow {
  age: string;
  id: string;
  medication: string;
  patient: string;
  status: DoseSpotStatus;
}

export const doseSpotInbox: DoseSpotInboxRow[] = [
  { age: "8 min ago", id: "dsi-1", medication: "Lisinopril 10 mg · 90 day", patient: "Sarah Mitchell", status: "ready-to-sign" },
  { age: "24 min ago", id: "dsi-2", medication: "Metformin 500 mg", patient: "Devon Reyes", status: "pharmacy-select" },
  { age: "1 h ago", id: "dsi-3", medication: "Sertraline 50 mg", patient: "Kayla Thomas", status: "refill-request" },
  { age: "2 h ago", id: "dsi-4", medication: "Amoxicillin 875 mg", patient: "Jorge Beltran", status: "transmission-error" },
];

export interface ProviderActivityRow {
  badge: string;
  id: string;
  meta: string;
  time: string;
  title: string;
  tone: StatusBadgeTone;
}

export const providerActivity: ProviderActivityRow[] = [
  { badge: "Signed", id: "act-1", meta: "Sarah Mitchell · TX · request #4821", time: "09:42", title: "Prescription signed — Lisinopril 10 mg", tone: "success" },
  { badge: "Released", id: "act-2", meta: "Devon Reyes · A1c, lipid panel", time: "09:18", title: "Lab results released", tone: "success" },
  { badge: "Declined", id: "act-3", meta: "Kayla Thomas · rash with fever", time: "08:55", title: "Request declined and referred", tone: "danger" },
  { badge: "Captured", id: "act-4", meta: "Jorge Beltran · initial visit", time: "08:31", title: "Payment captured · $65.00", tone: "success" },
  { badge: "Signed", id: "act-5", meta: "Marisol Vega · secure message", time: "08:04", title: "Encounter note signed", tone: "success" },
];

export interface ProviderMessageRow {
  age: string;
  id: string;
  initials: string;
  name: string;
  preview: string;
  unread: boolean;
}

export const providerMessages: ProviderMessageRow[] = [
  { age: "2 h", id: "pm-1", initials: "SM", name: "Sarah Mitchell", preview: "Is it fine to take this at night instead?", unread: true },
  { age: "5 h", id: "pm-2", initials: "DR", name: "Devon Reyes", preview: "Thanks — picked it up this morning.", unread: false },
  { age: "1 d", id: "pm-3", initials: "MV", name: "Marisol Vega", preview: "One more question about the lab fast.", unread: true },
];

export const rosterHealth = {
  callout: {
    body: "148 active against a cap of 120. Raise it in Practice Policies, or requests keep routing past your limit.",
    title: "Over Capacity",
  },
  rows: [
    { label: "Active patients", value: "148 of 120 cap" },
    { label: "Median response", value: "3 h 40 m" },
    { label: "Declined rate", value: "6%" },
  ],
};

export type QueueStatus = "submitted" | "pending-review" | "payment-required" | "approved" | "declined";

export const queueStatusLabels: Record<QueueStatus, string> = {
  approved: "Approved",
  declined: "Declined",
  "payment-required": "Payment Required",
  "pending-review": "Pending Review",
  submitted: "Submitted",
};

export const queueStatusTone: Record<QueueStatus, StatusBadgeTone> = {
  approved: "success",
  declined: "danger",
  "payment-required": "warning",
  "pending-review": "neutral",
  submitted: "information",
};

export interface ProviderQueueRow {
  age: string;
  id: string;
  patient: string;
  reason: string;
  state: string;
  status: QueueStatus;
  submitted: string;
  type: string;
}

export const providerQueue: ProviderQueueRow[] = [
  { age: "26 h", id: "REQ-2026-4821", patient: "Sarah Mitchell", reason: "Blood pressure follow-up", state: "TX", status: "pending-review", submitted: "Aug 25, 2026", type: "Consultation" },
  { age: "25 h", id: "REQ-2026-4820", patient: "Jorge Beltran", reason: "Sinus infection, day 6", state: "TX", status: "pending-review", submitted: "Aug 25, 2026", type: "Consultation" },
  { age: "7 h", id: "REQ-2026-4823", patient: "Marisol Vega", reason: "Lab review — fasting panel", state: "LA", status: "submitted", type: "Laboratory", submitted: "Aug 26, 2026" },
  { age: "5 h", id: "REQ-2026-4824", patient: "Devon Reyes", reason: "Refill — metformin", state: "TX", status: "submitted", submitted: "Aug 26, 2026", type: "Refill" },
  { age: "2 h", id: "REQ-2026-4825", patient: "Kayla Thomas", reason: "Rash with fever", state: "LA", status: "declined", submitted: "Aug 26, 2026", type: "Consultation" },
  { age: "1 h", id: "REQ-2026-4826", patient: "Lena Ortiz", reason: "General wellness question", state: "TX", status: "payment-required", submitted: "Aug 26, 2026", type: "Consultation" },
];

export interface ProviderRequestDetailFixture {
  allergies: string[];
  dosespotDraft: { medication: string; note: string; status: DoseSpotStatus };
  history: Array<{ label: string; value: string }>;
  id: string;
  intake: Array<{ label: string; value: string }>;
  patient: { age: string; initials: string; location: string; name: string };
  pricing: { amount: string; label: string; note: string };
  reason: string;
  status: QueueStatus;
  submitted: string;
  timeline: Array<{ meta: string; time: string; title: string }>;
  type: string;
}

export const providerRequestDetail: ProviderRequestDetailFixture = {
  allergies: ["Penicillin — hives", "No food allergies on file"],
  dosespotDraft: {
    medication: "Lisinopril 10 mg · 30 day · 3 refills",
    note: "Draft mirrored from DoseSpot. Signing happens in DoseSpot, which stays the source of truth for prescribing.",
    status: "ready-to-sign",
  },
  history: [
    { label: "Last visit", value: "May 12, 2026 · blood pressure check" },
    { label: "Current medications", value: "Lisinopril 10 mg daily" },
    { label: "Conditions", value: "Hypertension (2024)" },
  ],
  id: "REQ-2026-4821",
  intake: [
    { label: "Reported symptoms", value: "Elevated home readings for two weeks, mild headaches." },
    { label: "Home readings", value: "138–147 systolic, evenings" },
    { label: "Pharmacy", value: "HEB Pharmacy #204, Austin TX" },
  ],
  patient: { age: "34 · Female", initials: "SM", location: "Austin, TX", name: "Sarah Mitchell" },
  pricing: { amount: "$65.00", label: "Open-practice initial visit", note: "Amount supplied by the server pricing resolver." },
  reason: "Blood pressure follow-up",
  status: "pending-review",
  submitted: "Aug 25, 2026 · 07:41",
  type: "Consultation",
  timeline: [
    { meta: "Patient submission", time: "Aug 25 · 07:41", title: "Request Submitted" },
    { meta: "Assigned by state match · TX", time: "Aug 25 · 07:42", title: "Routed To You" },
  ],
};

export interface ProviderPrescriptionRow {
  id: string;
  medication: string;
  patient: string;
  status: DoseSpotStatus;
  updated: string;
}

export const providerPrescriptions: ProviderPrescriptionRow[] = [
  { id: "RX-8841", medication: "Lisinopril 10 mg · 90 day", patient: "Sarah Mitchell", status: "ready-to-sign", updated: "Aug 26, 2026" },
  { id: "RX-8840", medication: "Metformin 500 mg", patient: "Devon Reyes", status: "pharmacy-select", updated: "Aug 26, 2026" },
  { id: "RX-8836", medication: "Sertraline 50 mg", patient: "Kayla Thomas", status: "refill-request", updated: "Aug 26, 2026" },
  { id: "RX-8830", medication: "Amoxicillin 875 mg", patient: "Jorge Beltran", status: "transmission-error", updated: "Aug 26, 2026" },
  { id: "RX-8822", medication: "Atorvastatin 20 mg", patient: "Marisol Vega", status: "sent", updated: "Aug 25, 2026" },
  { id: "RX-8815", medication: "Cetirizine 10 mg", patient: "Lena Ortiz", status: "sent", updated: "Aug 24, 2026" },
];

export interface ProviderLabRow {
  id: string;
  panel: string;
  patient: string;
  released: boolean;
  status: string;
  tone: StatusBadgeTone;
  updated: string;
}

export const providerLabs: ProviderLabRow[] = [
  { id: "LAB-3311", panel: "A1c, lipid panel", patient: "Devon Reyes", released: true, status: "Released", tone: "success", updated: "Aug 26, 2026" },
  { id: "LAB-3310", panel: "CMP, fasting", patient: "Marisol Vega", released: false, status: "Results Ready", tone: "warning", updated: "Aug 26, 2026" },
  { id: "LAB-3309", panel: "TSH", patient: "Sarah Mitchell", released: false, status: "Results Ready", tone: "warning", updated: "Aug 25, 2026" },
  { id: "LAB-3305", panel: "CBC", patient: "Lena Ortiz", released: false, status: "In Progress", tone: "information", updated: "Aug 25, 2026" },
];

export interface ProviderPatientRow {
  assigned: string;
  id: string;
  lastActivity: string;
  name: string;
  state: string;
}

export const providerPatients: ProviderPatientRow[] = [
  { assigned: "Aug 22, 2026", id: "PT-1048", lastActivity: "Payment required · REQ-2026-4826", name: "Lena Ortiz", state: "TX" },
  { assigned: "Aug 20, 2026", id: "PT-1042", lastActivity: "Prescription ready to sign", name: "Sarah Mitchell", state: "TX" },
  { assigned: "Aug 18, 2026", id: "PT-1039", lastActivity: "Lab results released", name: "Devon Reyes", state: "TX" },
  { assigned: "Aug 14, 2026", id: "PT-1031", lastActivity: "Refill under review", name: "Kayla Thomas", state: "LA" },
  { assigned: "Aug 11, 2026", id: "PT-1027", lastActivity: "Lab review submitted", name: "Marisol Vega", state: "LA" },
  { assigned: "Aug 8, 2026", id: "PT-1020", lastActivity: "Encounter note signed", name: "Jorge Beltran", state: "TX" },
];

export const providerEarnings = {
  note: "Captured-payment summaries only. Payout aggregates appear when the backend supplies them.",
  rows: [
    { amount: "$65.00", date: "Aug 26, 2026", id: "CAP-7741", patient: "Jorge Beltran", type: "Initial visit" },
    { amount: "$80.00", date: "Aug 25, 2026", id: "CAP-7735", patient: "Sarah Mitchell", type: "Consultation + platform fee" },
    { amount: "$54.99", date: "Aug 25, 2026", id: "CAP-7731", patient: "Devon Reyes", type: "Follow-up + platform fee" },
    { amount: "$65.00", date: "Aug 24, 2026", id: "CAP-7726", patient: "Lena Ortiz", type: "Initial visit" },
  ],
  summary: [
    { label: "Captured this week", value: "$4,180" },
    { label: "Settles", value: "Friday" },
    { label: "Captured this month", value: "$16,410" },
  ],
};

export type LicenseStatus = "pending" | "verified" | "rejected" | "expired";

export const licenseStatusLabels: Record<LicenseStatus, string> = {
  expired: "Expired",
  pending: "Pending",
  rejected: "Rejected",
  verified: "Verified",
};

export const licenseStatusTone: Record<LicenseStatus, StatusBadgeTone> = {
  expired: "neutral",
  pending: "information", // settled by CODE-CHANGES: amber means the user must act
  rejected: "danger",
  verified: "success",
};

export interface ProviderLicenseRow {
  expires: string;
  id: string;
  number: string;
  state: string;
  status: LicenseStatus;
}

export const providerLicenses: ProviderLicenseRow[] = [
  { expires: "14 Mar 2028", id: "lic-tx", number: "MD-TX-118402", state: "Texas", status: "verified" },
  { expires: "30 Jun 2027", id: "lic-la", number: "MD-LA-55217", state: "Louisiana", status: "pending" },
  { expires: "6 Oct 2026", id: "lic-nm", number: "MD-NM-90813", state: "New Mexico", status: "expired" },
  { expires: "2 Feb 2029", id: "lic-ar", number: "MD-AR-20776", state: "Arkansas", status: "rejected" },
];

export const providerSettingsFixture = {
  fees: [
    { label: "Consultation fee", value: "$50.00" },
    { label: "Follow-up fee", value: "$40.00" },
  ],
  feesNote: "Displayed from the locked pricing model. Amounts come from the server pricing resolver.",
  profile: [
    { label: "Display name", value: "Dr. Priya Okafor" },
    { label: "Specialty", value: "Family Medicine" },
    { label: "NPI", value: "1043782215" },
  ],
};
