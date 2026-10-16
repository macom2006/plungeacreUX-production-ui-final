export type AiTeamArea = "patients" | "providers" | "operations";
export type AiTeamPageState = "ready" | "loading" | "empty" | "error" | "permission";

export interface AiTeammate {
  area: AiTeamArea;
  boundary: string;
  id: string;
  initials: string;
  name: string;
  role: string;
  summary: string;
  tasks: string[];
}

export const aiTeamAreaLabels: Record<AiTeamArea, string> = {
  operations: "Operations",
  patients: "Patients",
  providers: "Providers",
};

/**
 * Administrative AI teammates only. None of these roles make clinical decisions,
 * view released-only chart data directly, or compute any monetary amounts.
 */
export const aiTeammates: AiTeammate[] = [
  {
    area: "patients",
    boundary: "Never selects a provider, interprets symptoms, or gives medical advice.",
    id: "ivy-intake",
    initials: "IV",
    name: "Ivy",
    role: "Intake Coordinator",
    summary: "Guides patients through Start Care and flags missing details before provider review.",
    tasks: [
      "Reminds patients to complete the state selection step",
      "Highlights incomplete intake fields for the patient to fix",
      "Routes completed requests to the existing Care Queue",
    ],
  },
  {
    area: "patients",
    boundary: "Hands every clinical question to a licensed provider through secure messages.",
    id: "reese-front-desk",
    initials: "RE",
    name: "Reese",
    role: "Front Desk Receptionist",
    summary: "Answers common account, access, and how-it-works questions at any hour.",
    tasks: [
      "Answers questions from approved FAQ and pricing-timing content",
      "Explains request statuses using the platform status vocabulary",
      "Escalates anything uncertain to the care team",
    ],
  },
  {
    area: "patients",
    boundary: "Does not book or change clinical care decisions on behalf of a provider.",
    id: "sam-scheduling",
    initials: "SA",
    name: "Sam",
    role: "Follow-Up Coordinator",
    summary: "Reminds patients about pending follow-ups and unfinished steps.",
    tasks: [
      "Sends reminders for requests awaiting patient action",
      "Prompts patients when payment is required",
      "Logs reminders in the activity history",
    ],
  },
  {
    area: "operations",
    boundary: "Reads server-supplied pricing only. Never calculates or estimates amounts.",
    id: "blair-billing",
    initials: "BL",
    name: "Blair",
    role: "Billing Support Assistant",
    summary: "Explains invoice status and payment timing using figures supplied by the server.",
    tasks: [
      "Explains Payment Required and Payment Failed states in plain language",
      "Points patients to the billing page for amounts",
      "Flags failed captures for staff follow-up",
    ],
  },
  {
    area: "providers",
    boundary: "Does not verify licenses or approve providers. Those actions stay with staff.",
    id: "quinn-onboarding",
    initials: "QU",
    name: "Quinn",
    role: "Provider Onboarding Coordinator",
    summary: "Helps providers finish profile, state licenses, fees, and W-9 steps.",
    tasks: [
      "Shows which onboarding steps are still open",
      "Reminds providers about pending or expired state licenses",
      "Sends completed packets to the admin review table",
    ],
  },
  {
    area: "operations",
    boundary: "Drafts only. A person reviews and approves everything before it publishes.",
    id: "nora-education",
    initials: "NO",
    name: "Nora",
    role: "Patient Education Writer",
    summary: "Drafts clear, plain-language articles and social posts for staff review.",
    tasks: [
      "Drafts FAQ and education content in the Plunge Care voice",
      "Adapts approved copy for social platforms",
      "Submits drafts for human approval",
    ],
  },
  {
    area: "operations",
    boundary: "Surfaces concerns only. Does not make legal or regulatory determinations.",
    id: "cole-compliance",
    initials: "CO",
    name: "Cole",
    role: "Privacy And Compliance Reviewer",
    summary: "Checks drafts and workflows for privacy and consistency issues before staff sign-off.",
    tasks: [
      "Flags protected health information in outbound drafts",
      "Checks copy against locked pricing and status language",
      "Creates review notes for the compliance owner",
    ],
  },
];
