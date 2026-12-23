export default function TermsOfServicePage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Terms of Service</h1>
          <p>Last updated: December 23, 2026</p>
        </div>
      </section>

      <div className="wrap legal-body">
        <p>
          Welcome to PickupBee. These Terms of Service govern your access to and use of the PickupBee
          mobile applications (Customer App and Service/Partner App), website, and related logistics
          facilitation services operating in Jammu &amp; Kashmir and Ladakh, India.
        </p>

        <h2>1. Platform Role</h2>
        <p>
          PickupBee is a technology platform that connects customers seeking parcel delivery or
          commercial loader transport with independent, KYC-verified delivery and vehicle partners.
          PickupBee facilitates discovery, dispatch, live tracking, and booking records.
        </p>

        <h2>2. Account Registration &amp; Verification</h2>
        <ul>
          <li>Customers and partners must register using a valid Indian mobile number verified via OTP.</li>
          <li>
            Service partners (parcel riders and commercial loaders) must complete KYC verification
            (including selfie, vehicle image, RC, PAN, and driving licence) before going online or
            accepting trips.
          </li>
          <li>You are responsible for maintaining the confidentiality of your account and login credentials.</li>
        </ul>

        <h2>3. Permitted Use &amp; Prohibited Goods</h2>
        <p>You agree not to use PickupBee to transport:</p>
        <ul>
          <li>Illegal, stolen, hazardous, explosive, flammable, or contraband items.</li>
          <li>Narcotics, regulated weapons, live animals, or perishable items without proper packaging.</li>
          <li>Any goods prohibited under applicable Indian central or state laws.</li>
        </ul>

        <h2>4. Fares, Dispatch &amp; Direct Settlement</h2>
        <p>
          Estimated fares are calculated based on pickup-to-drop distance, selected vehicle category,
          base fare, and per-kilometer rates shown prior to booking confirmation. Customers settle
          the trip fare directly with the assigned partner via Cash or UPI unless otherwise stated in
          the app.
        </p>

        <h2>5. Verification Codes (PIN &amp; OTP)</h2>
        <p>
          Customers receive a pickup verification PIN and delivery handover OTP to protect goods in
          transit. Only share the handover OTP once you or your recipient has confirmed safe delivery.
        </p>

        <h2>6. Partner Wallet &amp; Platform Fees</h2>
        <p>
          Delivery and loader partners may maintain a prepaid platform wallet used strictly for
          applicable platform commissions on accepted trips. Maintaining the minimum required wallet
          balance is necessary to remain online and receive bookings.
        </p>

        <h2>7. Suspension &amp; Termination</h2>
        <p>
          PickupBee reserves the right to suspend or terminate accounts that violate these Terms,
          submit fraudulent documents, repeatedly cancel accepted trips without valid reason, or
          engage in abusive conduct. Users may request account deletion directly through the app.
        </p>

        <h2>8. Contact</h2>
        <p>
          For questions regarding these Terms of Service, contact us at{' '}
          <a href="mailto:support@pickupbee.in" style={{ color: 'var(--brand-dark)', fontWeight: 600 }}>
            support@pickupbee.in
          </a>
          .
        </p>
      </div>
    </>
  );
}
