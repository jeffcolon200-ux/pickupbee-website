import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">PB</span>
            <span>
              Pickup<span className="brand-accent">Bee</span>.
            </span>
          </Link>

          <nav className="nav" aria-label="Primary navigation">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/privacy-policy">Privacy</NavLink>
            <NavLink to="/terms-of-service">Terms</NavLink>
            <NavLink to="/refund-and-cancellation-policy">Refunds</NavLink>
          </nav>

          <Link to="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" style={{ color: '#fff', marginBottom: 10 }}>
                <span className="brand-mark">PB</span>
                <span>
                  Pickup<span style={{ color: 'var(--brand)' }}>Bee</span>.
                </span>
              </Link>
              <p style={{ maxWidth: 340, marginTop: 8, color: '#94a3b8' }}>
                Fast, transparent point-to-point parcel delivery and verified commercial loader
                transport across Kashmir Valley.
              </p>
            </div>

            <div>
              <h4>Company</h4>
              <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/contact">Contact Us</Link>
              </div>
            </div>

            <div>
              <h4>Legal</h4>
              <div className="footer-links">
                <Link to="/terms-of-service">Terms of Service</Link>
                <Link to="/terms-and-conditions">Terms and Conditions</Link>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} PickupBee. All rights reserved.</span>
            <span>Srinagar, Jammu &amp; Kashmir, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
