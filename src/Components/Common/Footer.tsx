import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export const CONTACT_EMAIL = 'hirnaxiv10@gmail.com';

export default function Footer() {
  return (
    <footer className="site-footer site-footer-lg">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark"><BrandMark /></span>
            <span>Ekvaro</span>
          </Link>
          <p>
            A structured shared expense ledger for trips, roommates, and teams.
            Exact splits, recorded settlements, and clean PDF statements.
          </p>
        </div>

        <div className="site-footer-col">
          <h4>Product</h4>
          <Link to="/features">Features</Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/guides">Guides</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/signup">Create account</Link>
          <Link to="/login">Sign in</Link>
        </div>

        <div className="site-footer-col">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>

        <div className="site-footer-col">
          <h4>Contact</h4>
          <p>Questions, feedback, or support requests?</p>
          <a className="site-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} Ekvaro. All rights reserved.</span>
        <span className="site-footer-mini-links">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
