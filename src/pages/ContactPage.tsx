import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Contact Us</h1>
          <p>Booking support, driver or loader onboarding, and commercial enquiries.</p>
        </div>
      </section>

      <div className="wrap contact-grid">
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, letterSpacing: '-0.02em' }}>
            Reach the dispatch team
          </h2>
          <ul className="contact-meta">
            <li>
              <span className="k">Business</span>
              <span className="v">PickupBee</span>
            </li>
            <li>
              <span className="k">Service Area</span>
              <span className="v">Kashmir Valley &amp; Ladakh, India</span>
            </li>
            <li>
              <span className="k">Email</span>
              <a href="mailto:support@pickupbee.in" className="v" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
                support@pickupbee.in
              </a>
            </li>
            <li>
              <span className="k">Hours</span>
              <span className="v">Daily, 9:00 AM – 8:00 PM IST</span>
            </li>
          </ul>
          <p style={{ marginTop: 18, color: 'var(--muted)', fontSize: 14 }}>
            For active trips, include your Booking or Order ID for faster resolution.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="alert-success">
              Message received. Our support team will reply shortly.
            </div>
          )}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number (Optional)</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
            />
          </div>
          <button type="submit" className="btn-solid" style={{ width: '100%', justifyContent: 'center' }}>
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}
