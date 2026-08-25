import type { ReactNode } from "react";
import forPatientsHeroUrl from "../../assets/for-patients-hero.jpg";
import forPatientsHomeCareUrl from "../../assets/for-patients-home-care.jpg";
import forPatientsPortalUserUrl from "../../assets/for-patients-portal-user.jpg";
import forProvidersWorkflowUrl from "../../assets/for-providers-workflow.jpg";
import heroPatientUrl from "../../assets/hero-patient.png";
import servicesHeroPersonUrl from "../../assets/services-hero-person.jpg";
import { PublicLayout } from "../../components/layout";
import type { PublicRoutePath } from "../../lib/routes";
import "./PublicPages.css";

interface PublicPageShellProps {
  children: ReactNode;
  pathname: PublicRoutePath | string;
}

interface PageHeroProps {
  actions?: ReactNode;
  eyebrow: string;
  /** t29: proof figures rendered on a divided rule beneath the actions. */
  figures?: ReactNode;
  lede: string;
  title: ReactNode;
  visual?: HeroVisualVariant;
  visualLabel?: string;
}

interface SectionHeaderProps {
  eyebrow?: string;
  id: string;
  lede?: string;
  title: string;
}

export type HeroVisualVariant = "home" | "services" | "providers" | "pricing" | "faq" | "temporary";

export function PublicPageShell({ children, pathname }: PublicPageShellProps) {
  return (
    <PublicLayout currentPathname={pathname}>
      <div className="public-page">{children}</div>
    </PublicLayout>
  );
}

export function PageHero({ actions, eyebrow, figures, lede, title, visual = "home", visualLabel }: PageHeroProps) {
  // t30: every public hero is the split treatment (30a-30f all render
  // public-hero--split), so the modifier is no longer optional.
  return (
    <section
      aria-labelledby="page-title"
      className={visual === "home" ? "public-hero public-hero--split public-hero--home" : "public-hero public-hero--split"}
    >
      <div className="public-container public-hero__grid">
        <div className="public-hero__content">
          <p className="public-eyebrow">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p>{lede}</p>
          {actions ? <div className="public-actions">{actions}</div> : null}
          {figures ? <div className="public-hero__figures">{figures}</div> : null}
        </div>
        <HeroVisual
          label={visualLabel ?? "Illustration of Plunge Care provider review and clear next steps"}
          variant={visual}
        />
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, id, lede, title }: SectionHeaderProps) {
  return (
    <div className="public-section__header">
      {eyebrow ? <p className="public-eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {lede ? <p>{lede}</p> : null}
    </div>
  );
}

interface HeroVisualProps {
  label: string;
  variant: HeroVisualVariant;
}

// DESIGN LOCK / CODE-CHANGES: the CSS illustration card stack is replaced by
// a public-media slot; the canvas marks every photo as a drop-in slot. The
// slots now carry the production site's photography (plungecare.com),
// matched to each slot's named subject and colour-blended into the palette
// by the slot's tint overlay. Homepage is 440/220; every other hero slot is
// 420/210 (t29 29a vs t30 30a-30f).
const heroPhotoByVariant: Record<HeroVisualVariant, string> = {
  faq: forPatientsHomeCareUrl,
  home: heroPatientUrl,
  pricing: forPatientsPortalUserUrl,
  providers: forProvidersWorkflowUrl,
  services: servicesHeroPersonUrl,
  temporary: forPatientsHeroUrl,
};

export function HeroVisual({ label, variant }: HeroVisualProps) {
  const photoClass =
    variant === "home"
      ? "public-media public-media--home public-media--photo"
      : "public-media public-media--photo";

  return (
    <div className={photoClass}>
      <img alt={label} src={heroPhotoByVariant[variant]} />
    </div>
  );
}
