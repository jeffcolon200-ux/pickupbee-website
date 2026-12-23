import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">Serving Kashmir Valley</span>
            <h1>
              Fast parcel &amp; commercial loader delivery, on demand.
            </h1>
            <p>
              PickupBee connects individuals and businesses across Srinagar, Baramulla, Anantnag,
              Pulwama, Budgam, Kupwara, and Ganderbal with verified riders and commercial cargo
              vehicles — with live tracking and transparent upfront pricing.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get in Touch
              </Link>
              <Link to="/terms-of-service" className="btn btn-outline">
                How It Works &amp; Policies
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <h3>PickupBee Platform</h3>
            <div className="stat-grid">
              <div className="stat-box">
                <strong>2 Services</strong>
                <span>Instant Parcel &amp; Verified Loaders</span>
              </div>
              <div className="stat-box">
                <strong>4 Categories</strong>
                <span>3-Wheeler up to Heavy Trucks</span>
              </div>
              <div className="stat-box">
                <strong>Live GPS</strong>
                <span>Real-time map &amp; PIN handover</span>
              </div>
              <div className="stat-box">
                <strong>Direct Pay</strong>
                <span>Cash or UPI directly with partner</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Services</div>
            <h2>Built for everyday parcels and heavy freight</h2>
            <p>Choose the right vehicle for your load size and track every step from pickup to drop.</p>
          </div>

          <div className="grid-2">
            <div className="card">
              <h3>Send a Parcel</h3>
              <p>
                On-demand two-wheeler delivery for documents, packages, electronics, and small
                goods with instant fare estimates, pickup verification PIN, and delivery handover OTP.
              </p>
            </div>

            <div className="card">
              <h3>Book a Loader</h3>
              <p>
                Choose your required commercial vehicle category, see active verified loaders live
                on the map, and automatically alert the nearest available driver in your area.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Loader Fleet Categories</div>
            <h2>Sized to match your load</h2>
          </div>

          <div className="grid-4">
            <div className="card">
              <h3>3 Wheeler</h3>
              <p>Auto Carrier, Piaggio Ape &amp; Tempo for light commercial runs.</p>
              <span className="capacity">Up to 500 kg</span>
            </div>
            <div className="card">
              <h3>Heavy 4 Wheeler</h3>
              <p>Chota Hathi, Bolero, Mini Truck &amp; Pickup vehicles.</p>
              <span className="capacity">500 kg – 3.5 Tons</span>
            </div>
            <div className="card">
              <h3>Medium Commercial</h3>
              <p>Eicher, Tata 407, Canter &amp; Box Trucks for bulk goods.</p>
              <span className="capacity">3.5 – 7.5 Tons</span>
            </div>
            <div className="card">
              <h3>Heavy Truck</h3>
              <p>14ft–22ft Open, Container &amp; Multi-Axle cargo trucks.</p>
              <span className="capacity">7.5 – 20+ Tons</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How It Works</div>
            <h2>Simple, verified dispatch</h2>
          </div>

          <div className="grid-4">
            <div className="card">
              <div className="step-num">1</div>
              <h3>Select Service</h3>
              <p>Pick Parcel delivery or choose a Loader vehicle category suited to your load.</p>
            </div>
            <div className="card">
              <div className="step-num">2</div>
              <h3>Set Route</h3>
              <p>Enter pickup and drop locations across Kashmir Valley to view an instant fare estimate.</p>
            </div>
            <div className="card">
              <div className="step-num">3</div>
              <h3>Live Dispatch</h3>
              <p>PickupBee alerts active, KYC-verified partners nearest to your pickup point.</p>
            </div>
            <div className="card">
              <div className="step-num">4</div>
              <h3>Track &amp; Handover</h3>
              <p>Track your trip live, pay directly via Cash/UPI, and confirm delivery with your OTP.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
