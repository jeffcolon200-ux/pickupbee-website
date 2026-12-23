import { useState } from 'react';
import { Link } from 'react-router-dom';

const REGIONS = [
  'Srinagar',
  'Baramulla',
  'Anantnag',
  'Pulwama',
  'Budgam',
  'Kupwara',
  'Ganderbal',
  'Leh',
  'Kargil',
];

const PILLARS = [
  {
    title: 'Verified Local Partners',
    body: 'Every rider and transport operator completes identity, selfie, vehicle, RC, PAN, and driving licence verification before going online.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L4 6V11.5C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 11.5V6L12 3Z"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M8.5 12L11 14.5L15.5 9.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Live Tracking & Safe Handover',
    body: 'Follow your trip on the map in real time from acceptance to arrival. A pickup PIN protects collection and a delivery OTP confirms final handover.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21C16 17 19 13.7 19 10A7 7 0 1 0 5 10C5 13.7 8 17 12 21Z"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.5" stroke="#0F172A" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Upfront Fares & Direct Pay',
    body: 'See the road distance and estimated fare before you confirm your request. Settle directly with your assigned partner via Cash or UPI at pickup.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="3" stroke="#0F172A" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.5" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M7 12H7.01M17 12H17.01" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const USE_CASES = [
  {
    title: 'Local Shops & Retail',
    body: 'Fulfill customer orders across Srinagar and nearby towns with fast same-day pickups and live delivery updates.',
  },
  {
    title: 'Homes & Families',
    body: 'Send forgotten items, documents, parcels, or household goods across Kashmir Valley and Ladakh without waiting all day.',
  },
  {
    title: 'Offices & Businesses',
    body: 'Move invoices, hardware, stock, and supplies reliably between branches, warehouses, and clients.',
  },
  {
    title: 'Wholesale & Intercity',
    body: 'Coordinate larger shipments between Srinagar, Anantnag, Baramulla, Leh, and Kargil with direct partner contact.',
  },
];

const FAQS = [
  {
    q: 'Where does PickupBee operate?',
    a: 'PickupBee serves Srinagar, Baramulla, Anantnag, Pulwama, Budgam, Kupwara, Ganderbal, Leh, and Kargil — covering both Kashmir Valley and Ladakh subject to local partner availability and road conditions.',
  },
  {
    q: 'How do I pay for a delivery or transport trip?',
    a: 'Trip fares are calculated upfront based on distance and settled directly between you and your assigned partner via Cash or UPI at pickup.',
  },
  {
    q: 'How do Pickup PIN and Delivery OTP protect my items?',
    a: 'When a partner arrives to collect your shipment, share your pickup PIN to verify the trip. Share the delivery OTP only after you or your recipient has received the shipment safely.',
  },
  {
    q: 'Can I cancel a booking if my plans change?',
    a: 'Yes. You can cancel directly in the app while searching or before pickup verification/loading payment with no charge. Once a trip is in transit, contact support immediately for help.',
  },
  {
    q: 'How can drivers or transport owners join PickupBee?',
    a: 'Download the PickupBee Service App, register with your mobile number, and upload your KYC and vehicle documents. Once verified, you can go online and start receiving nearby requests.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [storeTip, setStoreTip] = useState<'ios' | 'android' | null>(null);

  const handleStoreClick = (platform: 'ios' | 'android') => {
    setStoreTip(platform);
    window.setTimeout(() => {
      setStoreTip((cur) => (cur === platform ? null : cur));
    }, 2400);
  };

  return (
    <>
      {/* 1. Poster / Ad Hero */}
      <section className="hero-poster">
        <div className="wrap">
          <div className="poster-shell">
            <div className="poster-left">
              <span className="poster-pill">Kashmir &amp; Ladakh</span>
              <h1 className="poster-title">
                Pack it.
                <br />
                Tap it.
                <br />
                Watch it roll.
              </h1>
              <p className="poster-lead">
                PickupBee connects individuals, shops, and businesses across Kashmir Valley and
                Ladakh with verified local delivery and transport partners. Get an upfront price,
                track every trip live, and verify every handover with PIN &amp; OTP.
              </p>
              <div className="hero-actions">
                <div className="store-buttons">
                  <button
                    type="button"
                    className="store-btn"
                    onClick={() => handleStoreClick('ios')}
                    title="Coming soon"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                    </svg>
                    <span>
                      <small>Available on</small>
                      <strong>App Store</strong>
                    </span>
                    {storeTip === 'ios' && (
                      <span className="store-tooltip" role="status">Coming soon</span>
                    )}
                  </button>

                  <button
                    type="button"
                    className="store-btn"
                    onClick={() => handleStoreClick('android')}
                    title="Coming soon"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.446V3.26c0-.56.23-1.069.609-1.446zM14.852 13.06l2.893 2.893-10.7 6.114 7.807-9.007zm3.892-2.185l2.22 1.269c.715.409.715 1.443 0 1.852l-2.22 1.269-3.164-3.165 3.164-3.225zM7.045 1.933l10.7 6.114-2.893 2.893-7.807-9.007z" />
                    </svg>
                    <span>
                      <small>Get it on</small>
                      <strong>Google Play</strong>
                    </span>
                    {storeTip === 'android' && (
                      <span className="store-tooltip" role="status">Coming soon</span>
                    )}
                  </button>
                </div>
                <a href="#how-it-works" className="poster-link">
                  See how it works
                </a>
              </div>
            </div>

            <div className="poster-card" aria-label="Sample PickupBee trip flow">
              <div className="poster-card-head">
                <span className="live-indicator">
                  <i className="live-dot" />
                  Live Dispatch
                </span>
                <span className="poster-card-tag">Cash / UPI</span>
              </div>

              <div className="route-preview">
                <div className="route-stop">
                  <span className="stop-dot start" />
                  <div>
                    <small>PICKUP</small>
                    <strong>Srinagar, J&amp;K</strong>
                  </div>
                </div>
                <div className="route-line" aria-hidden="true" />
                <div className="route-stop">
                  <span className="stop-dot end" />
                  <div>
                    <small>DESTINATION</small>
                    <strong>Across Kashmir &amp; Ladakh</strong>
                  </div>
                </div>
              </div>

              <div className="poster-card-metrics">
                <div>
                  <small>Verification</small>
                  <strong>PIN + OTP</strong>
                </div>
                <div>
                  <small>Pricing</small>
                  <strong>Upfront</strong>
                </div>
                <div>
                  <small>Partners</small>
                  <strong>KYC Checked</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Coverage Strip */}
      <div className="region-strip" aria-label="Service regions">
        <div className="wrap region-list">
          {REGIONS.map((city) => (
            <span key={city}>
              <i className="region-dot" aria-hidden="true" />
              {city}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Why PickupBee */}
      <section className="content-section" id="why">
        <div className="wrap">
          <div className="section-header">
            <h2>Built for safe, predictable deliveries</h2>
            <p>
              Everything in PickupBee is designed to take the guesswork out of sending parcels and
              moving goods across town or across districts.
            </p>
          </div>

          <div className="pillar-grid">
            {PILLARS.map((item) => (
              <div key={item.title} className="pillar-card">
                <div className="pillar-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Two-App Ecosystem */}
      <section className="content-section section-tinted" id="apps">
        <div className="wrap">
          <div className="section-header">
            <h2>One platform for customers and partners</h2>
            <p>
              PickupBee runs on two focused mobile apps connected by real-time dispatch and live
              location updates.
            </p>
          </div>

          <div className="apps-grid">
            <div className="app-card">
              <div className="app-tag">Customer App</div>
              <h3>Send parcels &amp; move goods</h3>
              <p>
                Save frequent pickup addresses, enter your destination, review your upfront fare
                estimate, and monitor every step of your delivery from the home screen.
              </p>
              <ul className="check-list">
                <li>Instant parcel requests &amp; goods transport booking</li>
                <li>Live map showing nearby active partners</li>
                <li>Order history, receipts, and direct call buttons</li>
                <li>Easy cancellation before pickup verification</li>
              </ul>
            </div>

            <div className="app-card app-card-dark">
              <div className="app-tag app-tag-dark">Service / Partner App</div>
              <h3>Drive, deliver &amp; earn reliably</h3>
              <p>
                Built for local riders and transport operators who want steady, nearby requests with
                transparent earnings and quick trip management.
              </p>
              <ul className="check-list check-list-dark">
                <li>Real-time alerts for nearby matching requests</li>
                <li>Simple online / offline duty switch</li>
                <li>Clear gross fare, commission &amp; net earnings view</li>
                <li>Today&apos;s trips, earnings dashboard &amp; partner wallet</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Detailed How It Works */}
      <section className="content-section" id="how-it-works">
        <div className="wrap">
          <div className="section-header">
            <h2>How PickupBee works</h2>
            <p>
              From placing a request to confirming safe arrival, every step is tracked and verified.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-item">
              <div className="step-badge">1</div>
              <div>
                <h3>Set pickup and drop locations</h3>
                <p>
                  Choose your pickup and drop-off points anywhere across Kashmir Valley or Ladakh.
                  Use saved addresses for repeat home, office, or shop bookings.
                </p>
              </div>
            </article>

            <article className="step-item">
              <div className="step-badge">2</div>
              <div>
                <h3>Review the upfront estimate</h3>
                <p>
                  PickupBee computes road distance and shows the estimated fare before you confirm,
                  plus space to add optional delivery or handling notes.
                </p>
              </div>
            </article>

            <article className="step-item">
              <div className="step-badge">3</div>
              <div>
                <h3>Alert sent to the nearest verified partner</h3>
                <p>
                  Active, KYC-verified partners closest to your pickup point receive an instant
                  alert. As soon as a partner accepts, you see their details on screen.
                </p>
              </div>
            </article>

            <article className="step-item">
              <div className="step-badge">4</div>
              <div>
                <h3>Track live, pay directly &amp; confirm with OTP</h3>
                <p>
                  Follow the trip in real time. Share the pickup PIN at collection, pay directly via
                  Cash or UPI, and only provide the delivery OTP once your shipment arrives safely.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Who Uses PickupBee */}
      <section className="content-section section-tinted" id="use-cases">
        <div className="wrap">
          <div className="section-header">
            <h2>Made for every kind of sender</h2>
            <p>
              Designed around the real movement of goods and packages across Kashmir and Ladakh.
            </p>
          </div>

          <div className="usecase-grid">
            {USE_CASES.map((u) => (
              <div key={u.title} className="usecase-card">
                <h3>{u.title}</h3>
                <p>{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="content-section" id="faq">
        <div className="wrap faq-layout">
          <div>
            <h2 className="section-title">Frequently asked questions</h2>
            <p className="section-sub" style={{ marginBottom: 0 }}>
              Need something specific? Email{' '}
              <a href="mailto:support@pickupbee.in" style={{ color: 'var(--ink)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>
                support@pickupbee.in
              </a>{' '}
              or visit our{' '}
              <Link to="/contact" style={{ color: 'var(--ink)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>
                Contact page
              </Link>
              .
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Closing Callout */}
      <section className="cta-band">
        <div className="wrap cta-row">
          <div>
            <h2>Ready to move something across Kashmir or Ladakh?</h2>
            <p style={{ marginTop: 10, color: '#1e293b', fontSize: 15.5 }}>
              Support available daily, 9:00 AM – 8:00 PM IST.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn-solid">
              Contact Dispatch
            </Link>
            <a href="mailto:support@pickupbee.in" className="cta-email">
              support@pickupbee.in
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
