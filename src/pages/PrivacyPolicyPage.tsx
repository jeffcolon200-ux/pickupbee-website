export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Last updated: December 23, 2026</p>
        </div>
      </section>

      <div className="container legal-body">
        <p>
          PickupBee respects your privacy and is committed to protecting the personal data you share
          with us while using our customer app, partner app, and website.
        </p>

        <h2>1. Information We Collect</h2>
        <ul>
          <li>
            <strong>Account Details:</strong> Name, mobile number, email address (optional), and saved
            pickup/drop addresses.
          </li>
          <li>
            <strong>Location Data:</strong> Precise GPS coordinates used to show nearby riders/loaders,
            calculate fares, enable live trip tracking, and verify pickup/drop arrivals.
          </li>
          <li>
            <strong>Booking &amp; Trip Data:</strong> Pickup/drop locations, parcel specifications,
            receiver phone number, delivery notes, timestamps, and trip status logs.
          </li>
          <li>
            <strong>Partner KYC Documents:</strong> Selfie, vehicle photo, Registration Certificate (RC),
            PAN card, and Driving Licence collected strictly for partner verification and safety.
          </li>
          <li>
            <strong>Device &amp; Notification Tokens:</strong> Firebase Cloud Messaging (FCM) tokens to
            deliver real-time booking alerts, status updates, and OTP/PIN notifications.
          </li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To match customers with nearby verified riders and commercial loaders.</li>
          <li>To provide real-time map tracking, ETA estimates, and delivery handover verification.</li>
          <li>To verify partner identity and maintain platform safety and compliance.</li>
          <li>To send essential transactional SMS/OTP and push notifications.</li>
          <li>To process support requests, resolve disputes, and prevent fraud.</li>
        </ul>

        <h2>3. Information Sharing</h2>
        <p>
          We do not sell your personal information. We share only the minimum necessary details with:
        </p>
        <ul>
          <li>Assigned delivery or loader partners (name, phone, pickup/drop locations, notes) to fulfill your booking.</li>
          <li>Trusted infrastructure providers (cloud hosting, Google Maps/Places, SMS OTP, and Firebase push notifications).</li>
          <li>Law enforcement or regulatory authorities when required under applicable law.</li>
        </ul>

        <h2>4. Data Security &amp; Retention</h2>
        <p>
          We use encrypted HTTPS/TLS transport, hashed verification PINs/OTPs, token-based
          authentication, and access-controlled storage. Booking records are retained only as long
          as required for operational, legal, and accounting obligations.
        </p>

        <h2>5. Account Deletion &amp; Your Rights</h2>
        <p>
          You may request access, correction, or deletion of your account and personal data directly
          from the PickupBee app profile settings or by emailing{' '}
          <a href="mailto:support@pickupbee.in" style={{ color: 'var(--brand-dark)', fontWeight: 600 }}>
            support@pickupbee.in
          </a>
          . Upon deletion request, active sessions are revoked immediately and your account data is
          scheduled for removal subject to statutory retention obligations.
        </p>
      </div>
    </>
  );
}
