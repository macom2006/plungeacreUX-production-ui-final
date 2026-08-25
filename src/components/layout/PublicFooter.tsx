import brandMarkUrl from "../../assets/plunge-care-logo.png";
import { footerDescription } from "../../lib/publicContent";
import { footerGroups } from "../../lib/routes";
import "./PublicFooter.css";

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer__inner">
        <div className="public-footer__groups">
          <div className="public-footer__brand">
            <a className="public-footer__wordmark" href="/" aria-label="Plunge Care home">
              <img alt="" aria-hidden="true" className="public-footer__mark" src={brandMarkUrl} />
              <span aria-hidden="true">
                <span>Plunge</span>
                <span>Care</span>
              </span>
            </a>
            <p>{footerDescription}</p>
            <p className="public-footer__secure">
              <svg aria-hidden="true" fill="none" height={18} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={18}>
                <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
              </svg>
              Secure &amp; HIPAA compliant
            </p>
            <p className="public-footer__contact">
              support@plungecare.com
              <br />
              (833) 555-PLUNGE
            </p>
          </div>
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
        <div className="public-footer__copyright">
          <span>© 2026 Plunge Care. All rights reserved.</span>
          <div className="public-footer__legal">
            <a className="public-footer__legal-link" href="#">Privacy policy</a>
            <a className="public-footer__legal-link" href="#">Terms of service</a>
            <a className="public-footer__legal-link" href="#">HIPAA notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
