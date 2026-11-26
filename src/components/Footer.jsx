
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="new-footer">
      <div className="footer-brand">
        <Link to="/" className="footer-logo">
          Kharchify<span>.</span>
        </Link>

        <p className="footer-tagline">
          The Digital Market for Vegetable Wholesaler
        </p>

        <nav className="footer-policy-links">
          <Link to="/features">Who is it</Link>
          <Link to="/features">GST Reports</Link>
          <Link to="/account">Languages</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Kharchify. All rights reserved.</span>
      </div>
    </footer>
  );
}
