import { Link } from 'react-router-dom';
import { NAV_LINKS, RESTAURANT, SOCIAL_LINKS } from '../../data/restaurant';
import Logo from './Logo';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo variant="light" />
          <p>Mediterranean classics with a modern twist, served in the heart of Chicago.</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="site-footer__title">Navigation</h2>
          <ul className="site-footer__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__title">Contact</h2>
          <address className="site-footer__list">
            {RESTAURANT.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <a href={RESTAURANT.phoneHref}>{RESTAURANT.phone}</a>
            <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
          </address>
        </div>

        <div>
          <h2 className="site-footer__title">Social media</h2>
          <ul className="site-footer__list">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="site-footer__copy">
        © {CURRENT_YEAR} Little Lemon · Meta Front-End Developer Capstone project
      </p>
    </footer>
  );
}

export default Footer;
