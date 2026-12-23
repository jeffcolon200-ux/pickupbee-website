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
        <div className="container">
          <h1>Contact Us</h1>
          <p>Reach out to the PickupBee team for booking support, partner onboarding, or business enquiries.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="card">
            <h2 style={{ fontSize: 22, marginBottom: 14 }}>Support &amp; Office</h2>
            <p style={{ marginBottom: 14 }}>
              <strong>Business Name:</strong> PickupBee
            </p>
            <p style={{ marginBottom: 14 }}>
              <strong>Service Region:</strong> Srinagar &amp; across Kashmir Valley, Jammu &amp; Kashmir, India
            </p>
            <p style={{ marginBottom: 14 }}>
              <strong>Email:</strong>{' '}
              <a href="mailto:support@pickupbee.in" style={{ color: 'var(--brand-dark)', fontWeight: 600 }}>
                support@pickupbee.in
              </a>
            </p>
            <p style={{ marginBottom: 14 }}>
              <strong>Website:</strong>{' '}
              <a href="https://pickupbee.in" style={{ color: 'var(--brand-dark)', fontWeight: 600 }}>
                pickupbee.in
              </a>
            </p>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              Support Hours: Monday to Sunday, 9:00 AM – 8:00 PM IST. For active trip issues, please
              include your Booking ID or Order ID so our team can assist you quickly.
            </p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 22, marginBottom: 14 }}>Send a Message</h2>
            {submitted && (
              <div className="alert-success">
                Thank you for contacting PickupBee. Our support team will get back to you shortly.
              </div>
            )}
            <form onSubmit={handleSubmit}>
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
                  placeholder="How can we help you?"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
