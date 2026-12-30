import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { formatDisplayDate, formatTime } from '../utils/date';
import { SEATING_OPTIONS } from '../utils/validation';

function ConfirmedBooking() {
  const { state } = useLocation();
  const booking = state?.booking;
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  if (!booking) {
    return (
      <section className="container message-page" aria-labelledby="confirmed-title">
        <h1 id="confirmed-title" ref={headingRef} tabIndex={-1}>
          No reservation found
        </h1>
        <p>We couldn&apos;t find reservation details. Would you like to book a table?</p>
        <Link to="/booking" className="button button--primary">
          Reserve a Table
        </Link>
      </section>
    );
  }

  const seatingLabel =
    SEATING_OPTIONS.find((option) => option.value === booking.seating)?.label ?? booking.seating;

  return (
    <section className="container message-page confirmation" aria-labelledby="confirmed-title">
      <div className="confirmation__icon" aria-hidden="true">
        ✓
      </div>
      <h1 id="confirmed-title" ref={headingRef} tabIndex={-1}>
        Your table is booked!
      </h1>
      <p>
        Thank you, {booking.name}. We look forward to welcoming you at Little Lemon.
      </p>

      <dl className="confirmation__details">
        <div>
          <dt>Date</dt>
          <dd>{formatDisplayDate(booking.date)}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{formatTime(booking.time)}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
        </div>
        <div>
          <dt>Seating</dt>
          <dd>{seatingLabel}</dd>
        </div>
        {booking.occasion && (
          <div>
            <dt>Occasion</dt>
            <dd>{booking.occasion}</dd>
          </div>
        )}
        {booking.requests && (
          <div>
            <dt>Special requests</dt>
            <dd>{booking.requests}</dd>
          </div>
        )}
        <div>
          <dt>Email</dt>
          <dd>{booking.email}</dd>
        </div>
      </dl>

      <div className="confirmation__actions">
        <Link to="/" className="button button--secondary">
          Back to home
        </Link>
        <Link to="/booking" className="button button--primary">
          Make another reservation
        </Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
