export default function RefundCancellationPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Refund &amp; Cancellation Policy</h1>
          <p>Last updated: December 23, 2026</p>
        </div>
      </section>

      <div className="container legal-body">
        <p>
          This policy explains how cancellations, expired requests, and refunds work for parcel
          deliveries and commercial loader bookings on PickupBee.
        </p>

        <h2>1. Customer Cancellations</h2>
        <ul>
          <li>
            <strong>Before Pickup / Handover:</strong> Customers can cancel a parcel order or loader
            booking before pickup verification/loading payment directly from the app by selecting a
            cancellation reason.
          </li>
          <li>
            <strong>During Searching / Pending:</strong> Cancelling while PickupBee is still searching
            for an active rider or loader incurs no charge.
          </li>
          <li>
            <strong>After Pickup / In Transit:</strong> Once a parcel has been picked up or a load
            trip has started (in transit), cancellations are not permitted through the app. For
            emergencies, contact PickupBee support immediately.
          </li>
        </ul>

        <h2>2. Partner Cancellations &amp; Auto-Expiry</h2>
        <ul>
          <li>
            If no active partner is available or no partner accepts a request within the dispatch
            window, the request automatically expires (<code>NO_DRIVERS</code> / <code>TIMEOUT</code>)
            with zero charge to the customer.
          </li>
          <li>
            If an assigned partner cancels prior to pickup, any held platform commission is released
            back to the partner&apos;s wallet automatically where applicable.
          </li>
        </ul>

        <h2>3. Direct Trip Payments &amp; Refunds</h2>
        <p>
          Trip fares on PickupBee are settled directly between the customer and the assigned partner
          via Cash or UPI at pickup. Because PickupBee does not collect trip fares in advance:
        </p>
        <ul>
          <li>If a trip is cancelled before payment, no refund is needed as no amount was collected.</li>
          <li>
            If a dispute arises over a direct UPI or Cash payment made to a partner, please contact
            support with your Booking/Order ID and payment reference within 48 hours.
          </li>
        </ul>

        <h2>4. Partner Wallet Top-Ups &amp; Adjustments</h2>
        <ul>
          <li>
            Platform commissions held when a partner accepts a trip are automatically released if the
            trip is cancelled by the customer prior to pickup.
          </li>
          <li>
            Duplicate or failed wallet recharge transactions verified with our payment gateway/bank
            are refunded to the original payment source within 5–7 business days.
          </li>
        </ul>

        <h2>5. Contact for Refunds &amp; Disputes</h2>
        <p>
          Email{' '}
          <a href="mailto:support@pickupbee.in" style={{ color: 'var(--brand-dark)', fontWeight: 600 }}>
            support@pickupbee.in
          </a>{' '}
          with your registered mobile number, Booking/Order ID, and transaction reference (if
          applicable).
        </p>
      </div>
    </>
  );
}
