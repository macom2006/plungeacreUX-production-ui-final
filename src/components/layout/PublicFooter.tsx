import brandMarkUrl from "../../assets/plunge-care-logo.png";
import { footerDescription } from "../../lib/publicContent";
import { footerGroups } from "../../lib/routes";
import "./PublicFooter.css";

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer__inner">
        <div className="public-footer__brand">
          <a className="public-footer__wordmark" href="/" aria-label="Plunge Care home">
            <img alt="" aria-hidden="true" className="public-footer__mark" src={brandMarkUrl} />
            <span aria-hidden="true">
              <span>Plunge</span>
              <span>Care</span>
            </span>
          </a>
          <p>{footerDescription}</p>
          <p className="public-footer__hipaa">Secure &amp; HIPAA compliant</p>
          <p className="public-footer__contact">
            <a href="mailto:support@plungecare.com">support@plungecare.com</a>
            <span>(833) 555-PLUNGE</span>
          </p>
        </div>
        <div className="public-footer__groups">
          {footerGroups.map((group) => (
            <nav aria-label={group.ariaLabel} className="public-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}-${link.label}`}>
                    <a href={link.href}>{link.label}</a>
                    {link.note ? <span>{link.note}</span> : null}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="public-footer__copyright">
          Copyright 2026 Plunge Care. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
