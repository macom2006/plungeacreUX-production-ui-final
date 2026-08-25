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
        <div className="public-footer__legal">
          <p className="public-footer__copyright">
            Copyright 2026 Plunge Care. All rights reserved.
          </p>
          <a className="public-footer__legal-link" href="#">Privacy policy</a>
          <a className="public-footer__legal-link" href="#">Terms of service</a>
          <a className="public-footer__legal-link" href="#">HIPAA notice</a>
        </div>
      </div>
    </footer>
  );
}
