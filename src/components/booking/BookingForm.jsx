import { useState } from 'react';
import { RESTAURANT } from '../../data/restaurant';
import { addDays, formatTime, parseDateInput, toDateInputValue } from '../../utils/date';
import {
  MAX_DAYS_AHEAD,
  MAX_GUESTS,
  MAX_NAME_LENGTH,
  MAX_REQUEST_LENGTH,
  MIN_GUESTS,
  OCCASIONS,
  SEATING_OPTIONS,
  validateBooking,
} from '../../utils/validation';
import { UPDATE_TIMES } from '../../reducers/timesReducer';

const FIELD_NAMES = ['name', 'email', 'date', 'time', 'guests', 'occasion', 'seating', 'requests'];

const getInitialValues = (today) => ({
  name: '',
  email: '',
  date: today,
  time: '',
  guests: '2',
  occasion: '',
  seating: 'indoor',
  requests: '',
});

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="field__error" role="alert">
      {message}
    </p>
  );
}

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [today] = useState(() => toDateInputValue(new Date()));
  const maxDate = toDateInputValue(addDays(parseDateInput(today), MAX_DAYS_AHEAD));

  const [values, setValues] = useState(() => getInitialValues(today));
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');

  const errors = validateBooking(values, { availableTimes, today });
  const isFormValid = Object.keys(errors).length === 0;
  const isDateValid = !errors.date;
  const hasNoTimes = isDateValid && availableTimes.length === 0;

  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  const describedBy = (field, hintId) =>
    [hintId, visibleError(field) ? `${field}-error` : null].filter(Boolean).join(' ') ||
    undefined;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'date' ? { time: '' } : {}),
    }));

    if (name === 'date') {
      dispatch({ type: UPDATE_TIMES, date: parseDateInput(value) });
    }

    setSubmitError('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(Object.fromEntries(FIELD_NAMES.map((field) => [field, true])));
    if (!isFormValid) return;

    const success = submitForm({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      guests: Number(values.guests),
      requests: values.requests.trim(),
    });

    if (!success) {
      // Refresh stale availability so a slot booked in another tab can be replaced.
      dispatch({ type: UPDATE_TIMES, date: parseDateInput(values.date) });
      setValues((previous) => ({ ...previous, time: '' }));
      setSubmitError(
        'Sorry, we could not complete your reservation. The time may have just been booked, or browser storage may be unavailable. Please choose another time and try again. If the problem continues, call us.',
      );
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-labelledby="booking-form-title">
      <h2 id="booking-form-title" className="booking-form__title">
        Reservation details
      </h2>
      <p className="booking-form__note">
        Fields marked with <span aria-hidden="true">*</span>
        <span className="visually-hidden">an asterisk</span> are required.
      </p>

      <div className="booking-form__grid">
        <div className="field">
          <label htmlFor="res-name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={MAX_NAME_LENGTH}
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('name'))}
            aria-describedby={describedBy('name')}
          />
          <FieldError id="name-error" message={visibleError('name')} />
        </div>

        <div className="field">
          <label htmlFor="res-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('email'))}
            aria-describedby={describedBy('email')}
          />
          <FieldError id="email-error" message={visibleError('email')} />
        </div>

        <div className="field">
          <label htmlFor="res-date">
            Choose date <span aria-hidden="true">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={today}
            max={maxDate}
            value={values.date}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('date'))}
            aria-describedby={describedBy('date')}
          />
          <FieldError id="date-error" message={visibleError('date')} />
        </div>

        <div className="field">
          <label htmlFor="res-time">
            Choose time <span aria-hidden="true">*</span>
          </label>
          <select
            id="res-time"
            name="time"
            required
            disabled={availableTimes.length === 0}
            value={values.time}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('time'))}
            aria-describedby={describedBy('time', hasNoTimes ? 'time-status' : undefined)}
          >
            <option value="" disabled>
              {availableTimes.length > 0 ? 'Select a time' : 'No times available'}
            </option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {formatTime(time)}
              </option>
            ))}
          </select>
          {hasNoTimes && (
            <p id="time-status" className="field__status" role="status">
              Sorry, there are no tables left on this date. Please choose another date.
            </p>
          )}
          <FieldError id="time-error" message={!hasNoTimes ? visibleError('time') : undefined} />
        </div>

        <div className="field">
          <label htmlFor="res-guests">
            Number of guests <span aria-hidden="true">*</span>
          </label>
          <input
            id="res-guests"
            name="guests"
            type="number"
            inputMode="numeric"
            required
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step={1}
            value={values.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('guests'))}
            aria-describedby={describedBy('guests', 'guests-hint')}
          />
          <p id="guests-hint" className="field__hint">
            {MIN_GUESTS}–{MAX_GUESTS} guests. Larger groups, please call {RESTAURANT.phone}.
          </p>
          <FieldError id="guests-error" message={visibleError('guests')} />
        </div>

        <div className="field">
          <label htmlFor="res-occasion">Occasion</label>
          <select
            id="res-occasion"
            name="occasion"
            value={values.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('occasion'))}
            aria-describedby={describedBy('occasion')}
          >
            <option value="">None</option>
            {OCCASIONS.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
          <FieldError id="occasion-error" message={visibleError('occasion')} />
        </div>

        <fieldset className="field field--full">
          <legend>
            Seating preference <span aria-hidden="true">*</span>
          </legend>
          <div className="radio-group">
            {SEATING_OPTIONS.map((option) => (
              <label key={option.value} className="radio">
                <input
                  type="radio"
                  name="seating"
                  value={option.value}
                  checked={values.seating === option.value}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {option.label}
              </label>
            ))}
          </div>
          <FieldError id="seating-error" message={visibleError('seating')} />
        </fieldset>

        <div className="field field--full">
          <label htmlFor="res-requests">Special requests</label>
          <textarea
            id="res-requests"
            name="requests"
            rows={3}
            maxLength={MAX_REQUEST_LENGTH}
            value={values.requests}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('requests'))}
            aria-describedby={describedBy('requests', 'requests-hint')}
          />
          <p id="requests-hint" className="field__hint">
            Optional, e.g. allergies or a high chair. {values.requests.length}/{MAX_REQUEST_LENGTH}{' '}
            characters.
          </p>
          <FieldError id="requests-error" message={visibleError('requests')} />
        </div>
      </div>

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}

      <div className="booking-form__actions">
        <button
          type="submit"
          className="button button--primary button--large"
          disabled={!isFormValid}
          aria-describedby={!isFormValid ? 'submit-hint' : undefined}
        >
          Make your reservation
        </button>
        {!isFormValid && (
          <p id="submit-hint" className="field__hint">
            Complete all required fields to enable this button.
          </p>
        )}
      </div>
    </form>
  );
}

export default BookingForm;
