import type { ReactNode } from "react";
import heroPatientUrl from "../../assets/hero-patient.png";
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

export function HeroVisual({ label, variant }: HeroVisualProps) {
  // DESIGN LOCK / CODE-CHANGES: the CSS illustration card stack is replaced by
  // a public-media slot; the canvas marks every photo as a drop-in slot. The
  // homepage slot now carries the production hero photo (hero-patient.png
  // from plungecare.com), colour-blended into the palette by the slot's
  // tint overlay. Slots without photography still name their subject
  // visibly, as the reference renders. Homepage is 440/220; every other
  // hero slot is 420/210 (t29 29a vs t30 30a-30f).
  if (variant === "home") {
    return (
      <div className="public-media public-media--home public-media--photo">
        <img alt={label} src={heroPatientUrl} />
      </div>
    );
  }

  return (
    <div className="public-media" role="img" aria-label={label}>
      <span className="public-media__caption">{label}</span>
    </div>
  );
}
