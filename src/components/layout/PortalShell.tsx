import { useState, type ReactNode } from "react";
import { Button, Drawer } from "../ui";
import logoUrl from "../../assets/plunge-care-logo.png";
import {
  ActivityIcon,
  BillingIcon,
  BuildingIcon,
  CalendarIcon,
  CareRequestsIcon,
  EarningsIcon,
  LicensesIcon,
  MessagesIcon,
  MyChartIcon,
  OverviewIcon,
  PatientsIcon,
  PrescriptionsIcon,
  QueueIcon,
  SettingsIcon,
  StatsIcon,
  UsersIcon,
} from "./PortalIcons";
import "./PortalShell.css";

export type PortalRole = "patient" | "provider" | "admin";

export interface PortalNavItem {
  activeWhen?: readonly string[];
  /** Fixture-derived count shown as a pill on the row. Display only. */
  badge?: number;
  /** Renders the row inert with a small tag (e.g. "Soon"). */
  disabled?: boolean;
  href: string;
  label: string;
  tag?: string;
}

export interface PortalNavGroup {
  items: readonly PortalNavItem[];
  label: string;
}

const navByRole: Record<PortalRole, PortalNavItem[]> = {
  admin: [
    { href: "#overview", label: "Overview" },
    { href: "#providers", label: "Providers" },
    { href: "#licenses", label: "Licenses" },
    { href: "#reports", label: "Reports" },
    { href: "#settings", label: "Settings" },
  ],
  patient: [
    { href: "#overview", label: "Overview" },
    { href: "#care-requests", label: "Care Requests" },
    { href: "#messages", label: "Messages" },
    { href: "#my-chart", label: "My Chart" },
    { href: "#billing", label: "Billing & Payments" },
    { href: "#settings", label: "Settings" },
  ],
  provider: [
    { href: "#overview", label: "Overview" },
    { href: "#queue", label: "Care Queue" },
    { href: "#patients", label: "Patients" },
    { href: "#messages", label: "Messages" },
    { href: "#settings", label: "Settings" },
  ],
};

/**
 * Category-tinted nav icons per the design canvases (21a): each row's icon
 * carries its category colour; the active row's icon inherits white.
 * Presentational mapping only — nav data itself stays in src/lib/routes.ts.
 */
const navIconByLabel: Record<string, { icon: () => ReactNode; tint: string }> = {
  Activity: { icon: ActivityIcon, tint: "accent" },
  "Billing & Payments": { icon: BillingIcon, tint: "billing" },
  Billing: { icon: BillingIcon, tint: "billing" },
  Calendar: { icon: CalendarIcon, tint: "muted" },
  "Care Queue": { icon: QueueIcon, tint: "accent" },
  "Care Requests": { icon: CareRequestsIcon, tint: "accent" },
  Dashboard: { icon: OverviewIcon, tint: "accent" },
  Earnings: { icon: EarningsIcon, tint: "billing" },
  Labs: { icon: MyChartIcon, tint: "labs" },
  Licenses: { icon: LicensesIcon, tint: "labs" },
  Messages: { icon: MessagesIcon, tint: "messages" },
  "My Chart": { icon: MyChartIcon, tint: "labs" },
  Overview: { icon: OverviewIcon, tint: "accent" },
  Patients: { icon: PatientsIcon, tint: "accent" },
  "Practice Stats": { icon: StatsIcon, tint: "accent" },
  Prescriptions: { icon: PrescriptionsIcon, tint: "profile" },
  Providers: { icon: BuildingIcon, tint: "accent" },
  Settings: { icon: SettingsIcon, tint: "muted" },
  Users: { icon: UsersIcon, tint: "profile" },
};

export interface PortalShellProps {
  accountDescription?: string;
  accountInitials?: string;
  accountName?: string;
  brandHref?: string;
  children: ReactNode;
  currentPathname?: string;
  eyebrow?: string;
  /** Grouped navigation (Care / Clinical / Practice). Wins over navItems. */
  navGroups?: readonly PortalNavGroup[];
  navItems?: readonly PortalNavItem[];
  pageTitle: string;
  role?: PortalRole;
  /** Pinned action above the account card in the sidebar footer (e.g. Start Care). */
  sidebarAction?: ReactNode;
  /** Soft note card above the sidebar footer (e.g. credentials status). */
  sidebarNote?: ReactNode;
}

function isNavItemActive(item: PortalNavItem, currentPathname: string | undefined, index: number) {
  if (!currentPathname) return index === 0;
  if (currentPathname === item.href) return true;
  if (item.href === "/patient") return false;

  return item.activeWhen?.some((pathname) => (
    currentPathname === pathname || currentPathname.startsWith(`${pathname}/`)
  )) ?? false;
}

function PortalNavigation({
  currentPathname,
  groupLabel,
  items,
  onNavigate,
}: {
  currentPathname?: string;
  groupLabel?: string;
  items: readonly PortalNavItem[];
  onNavigate?: () => void;
}) {
  return (
    <nav className="portal-shell__nav" aria-label="Portal navigation">
      {groupLabel ? <span className="portal-shell__nav-label">{groupLabel}</span> : null}
      {items.map((item, index) => {
        const active = isNavItemActive(item, currentPathname, index);
        const iconEntry = navIconByLabel[item.label];

        return (
          <a
            aria-current={active ? "page" : undefined}
            aria-disabled={item.disabled || undefined}
            className={item.disabled ? "portal-shell__nav-item--disabled" : undefined}
            href={item.disabled ? undefined : item.href}
            key={`${item.href}-${item.label}`}
            onClick={item.disabled ? undefined : onNavigate}
          >
            {iconEntry ? (
              <span
                aria-hidden="true"
                className={`portal-shell__nav-icon portal-shell__nav-icon--${iconEntry.tint}`}
              >
                <iconEntry.icon />
              </span>
            ) : null}
            <span className="portal-shell__nav-text">{item.label}</span>
            {item.tag ? <span className="portal-shell__nav-tag">{item.tag}</span> : null}
            {item.badge && item.badge > 0 ? (
              /* Decorative count pill — kept out of the accessible name so the
                 link still reads as its label; the counts exist in page content. */
              <span aria-hidden="true" className="portal-shell__nav-badge">
                {item.badge}
              </span>
            ) : null}
          </a>
        );
      })}
    </nav>
  );
}

export function PortalShell({
  accountDescription = "Foundation role",
  accountInitials = "PM",
  accountName = "Practice User",
  brandHref = "/",
  children,
  currentPathname,
  eyebrow = "Foundation Preview",
  navGroups,
  navItems,
  pageTitle,
  role = "patient",
  sidebarAction,
  sidebarNote,
}: PortalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resolvedNav = navItems ?? navByRole[role];

  return (
    <div className="portal-shell">
      <a className="skip-link" href="#portal-main-content">
        Skip to content
      </a>
      <aside className="portal-shell__sidebar" aria-label="Portal navigation">
        <a className="portal-shell__brand" href={brandHref} aria-label="Plunge Care home">
          <img alt="" aria-hidden="true" className="portal-shell__logo" src={logoUrl} />
          <span className="portal-shell__wordmark">
            <span>Plunge</span>
            <span className="portal-shell__wordmark-accent">Care</span>
          </span>
        </a>
        {navGroups ? (
          navGroups.map((group) => (
            <PortalNavigation
              currentPathname={currentPathname}
              groupLabel={group.label}
              items={group.items}
              key={group.label}
            />
          ))
        ) : (
          <PortalNavigation
            currentPathname={currentPathname}
            groupLabel={eyebrow}
            items={resolvedNav}
          />
        )}
        <div className="portal-shell__sidebar-footer">
          {sidebarNote}
          {sidebarAction}
          <div className="portal-shell__account" aria-label="Signed in account">
            <span aria-hidden="true">{accountInitials}</span>
            <div>
              <strong>{accountName}</strong>
              <p>{accountDescription}</p>
            </div>
          </div>
        </div>
      </aside>
      <div className="portal-shell__body">
        <header className="portal-shell__topbar">
          <Button
            aria-controls="portal-mobile-navigation"
            aria-expanded={drawerOpen}
            className="portal-shell__menu"
            onClick={() => setDrawerOpen(true)}
            variant="secondary"
          >
            Menu
          </Button>
          <div className="portal-shell__title">
            <p className="portal-shell__eyebrow">{eyebrow}</p>
            <h1>{pageTitle}</h1>
          </div>
          {currentPathname ? (
            <span aria-hidden="true" className="portal-shell__route">
              {currentPathname}
            </span>
          ) : null}
          {/* TODO(auth-phase): the canvases draw a Sign out pill here on the
              provider (19a) and admin (25a) top bars. No sign-out behaviour
              exists in the app today, so the control ships with real auth —
              see qa/design-revamp-status.md, outstanding phase 3 scope. */}
        </header>
        <main className="portal-shell__main" id="portal-main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
      <Drawer
        description="Portal navigation links. Clinical, payment, and approval actions are not available in this drawer."
        id="portal-mobile-navigation"
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        position="left"
        title="Portal Navigation"
      >
        {navGroups ? (
          navGroups.map((group) => (
            <PortalNavigation
              currentPathname={currentPathname}
              groupLabel={group.label}
              items={group.items}
              key={group.label}
              onNavigate={() => setDrawerOpen(false)}
            />
          ))
        ) : (
          <PortalNavigation
            currentPathname={currentPathname}
            groupLabel={eyebrow}
            items={resolvedNav}
            onNavigate={() => setDrawerOpen(false)}
          />
        )}
      </Drawer>
    </div>
  );
}
