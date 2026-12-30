import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitAPI } from '../api/bookingApi';
import BookingForm from '../components/booking/BookingForm';
import { RESTAURANT } from '../data/restaurant';
import { initializeTimes, updateTimes } from '../reducers/timesReducer';

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, () => initializeTimes());
  const navigate = useNavigate();

  const submitForm = (formData) => {
    let success = false;
    try {
      success = submitAPI(formData);
    } catch {
      success = false;
    }
    if (success) {
      navigate('/confirmed', { state: { booking: formData } });
    }
    return success;
  };

  return (
    <>
      <section className="page-banner" aria-labelledby="booking-title">
        <div className="container">
          <h1 id="booking-title" className="page-banner__title">
            Reserve a table
          </h1>
          <p className="page-banner__text">
            Book your table at Little Lemon in under a minute. We&apos;ll keep it ready for you.
          </p>
        </div>
      </section>

      <div className="container booking-layout">
        <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />

        <aside className="booking-info" aria-labelledby="booking-info-title">
          <h2 id="booking-info-title">Good to know</h2>
          <h3>Opening hours</h3>
          <dl className="hours">
            {RESTAURANT.openingHours.map((item) => (
              <div key={item.days} className="hours__row">
                <dt>{item.days}</dt>
                <dd>{item.hours}</dd>
              </div>
            ))}
          </dl>
          <h3>Larger groups</h3>
          <p>
            For parties of more than 10 guests, please call us at{' '}
            <a href={RESTAURANT.phoneHref}>{RESTAURANT.phone}</a>.
          </p>
          <h3>Find us</h3>
          <address>
            {RESTAURANT.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </aside>
      </div>
    </>
  );
}

export default BookingPage;
