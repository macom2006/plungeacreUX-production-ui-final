import type { ReactNode } from "react";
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
  /** DESIGN LOCK: adds public-hero--split (asymmetric two-column hero). */
  variant?: "split";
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

export function PageHero({ actions, eyebrow, figures, lede, title, variant, visual = "home", visualLabel }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className={variant === "split" ? "public-hero public-hero--split" : "public-hero"}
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

export function HeroVisual({ label }: HeroVisualProps) {
  // DESIGN LOCK / CODE-CHANGES: the CSS illustration card stack is replaced by
  // a public-media slot until photography exists; the slot names its subject
  // visibly, as the reference renders.
  return (
    <div className="public-media" role="img" aria-label={label}>
      <span className="public-media__caption">{label}</span>
    </div>
  );
}
