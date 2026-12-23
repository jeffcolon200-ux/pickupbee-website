import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

function BrandMark() {
  return (
    <span className="wordmark-mark" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M2.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
          stroke="#111110"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
    </span>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="wrap header-row">
          <Link to="/" className="wordmark">
            <BrandMark />
            <span>PickupBee</span>
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/privacy-policy">Privacy</NavLink>
            <NavLink to="/terms-of-service">Terms</NavLink>
            <NavLink to="/refund-and-cancellation-policy">Refunds</NavLink>
          </nav>

          <Link to="/contact" className="header-cta">
            Contact Us
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {menuOpen ? (
                <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.8" />
              ) : (
                <path d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5" stroke="currentColor" strokeWidth="1.8" />
              )}
            </svg>
          </button>
        </div>

        <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
          <Link to="/terms-and-conditions">Terms and Conditions</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/refund-and-cancellation-policy">Refund &amp; Cancellation</Link>
        </nav>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Link to="/" className="wordmark footer-brand">
                <BrandMark />
                <span>PickupBee</span>
              </Link>
              <p className="footer-desc">
                Point-to-point parcel delivery and verified commercial loaders operating across
                Kashmir Valley and Ladakh.
              </p>
            </div>

            <div>
              <h4>Navigate</h4>
              <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/contact">Contact Us</Link>
              </div>
            </div>

            <div>
              <h4>Policies</h4>
              <div className="footer-links">
                <Link to="/terms-of-service">Terms of Service</Link>
                <Link to="/terms-and-conditions">Terms and Conditions</Link>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} PickupBee</span>
            <span>Srinagar, J&amp;K &amp; Ladakh, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
