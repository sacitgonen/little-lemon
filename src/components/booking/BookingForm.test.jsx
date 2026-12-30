import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { addDays, toDateInputValue } from '../../utils/date';
import BookingForm from './BookingForm';

const TIMES = ['17:00', '18:30', '20:00'];

function renderForm(props = {}) {
  const dispatch = jest.fn();
  const submitForm = jest.fn(() => true);
  render(
    <BookingForm availableTimes={TIMES} dispatch={dispatch} submitForm={submitForm} {...props} />,
  );
  return { dispatch, submitForm };
}

async function fillValidForm(user) {
  await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
  await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
  await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30');
}

describe('BookingForm – rendering', () => {
  test('renders the form heading and all fields with labels', () => {
    renderForm();
    expect(screen.getByRole('heading', { name: /reservation details/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /seating preference/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeInTheDocument();
  });

  test('shows one option per available time', () => {
    renderForm();
    const select = screen.getByLabelText(/choose time/i);
    expect(within(select).getAllByRole('option')).toHaveLength(TIMES.length + 1);
    expect(screen.getByRole('option', { name: '6:30 PM' })).toHaveValue('18:30');
  });
});

describe('BookingForm – HTML5 validation attributes', () => {
  test('required fields have the required attribute', () => {
    renderForm();
    expect(screen.getByLabelText(/full name/i)).toBeRequired();
    expect(screen.getByLabelText(/email/i)).toBeRequired();
    expect(screen.getByLabelText(/choose date/i)).toBeRequired();
    expect(screen.getByLabelText(/choose time/i)).toBeRequired();
    expect(screen.getByLabelText(/number of guests/i)).toBeRequired();
  });

  test('email input uses type="email"', () => {
    renderForm();
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email');
  });

  test('date input cannot be earlier than today', () => {
    renderForm();
    expect(screen.getByLabelText(/choose date/i)).toHaveAttribute(
      'min',
      toDateInputValue(new Date()),
    );
  });

  test('guests input allows 1 to 10 guests', () => {
    renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
  });
});

describe('BookingForm – JavaScript validation', () => {
  test('submit button is disabled while the form is invalid', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeDisabled();
  });

  test('submit button is enabled when the form is valid', async () => {
    const user = userEvent.setup();
    renderForm();
    await fillValidForm(user);
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeEnabled();
  });

  test('shows an error for an invalid email after leaving the field', async () => {
    const user = userEvent.setup();
    renderForm();
    const email = screen.getByLabelText(/email/i);
    await user.type(email, 'not-an-email');
    await user.tab();
    expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAttribute('aria-describedby', 'email-error');
  });

  test('shows an error for an empty name after leaving the field', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByLabelText(/full name/i));
    await user.tab();
    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
  });

  test('shows a helpful message for more than 10 guests', async () => {
    const user = userEvent.setup();
    renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '12');
    await user.tab();
    expect(await screen.findByText(/for parties larger than 10/i)).toBeInTheDocument();
  });

  test('shows an error for 0 guests', async () => {
    const user = userEvent.setup();
    renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '0');
    await user.tab();
    expect(await screen.findByText(/at least 1 guest/i)).toBeInTheDocument();
  });

  test('shows an error for a date in the past', () => {
    renderForm();
    const date = screen.getByLabelText(/choose date/i);
    fireEvent.change(date, { target: { value: toDateInputValue(addDays(new Date(), -1)) } });
    fireEvent.blur(date);
    expect(screen.getByText(/cannot be made for a past date/i)).toBeInTheDocument();
  });

  test('tells the user when no times are available on the chosen date', () => {
    renderForm({ availableTimes: [] });
    expect(screen.getByRole('status')).toHaveTextContent(/no tables left on this date/i);
    expect(screen.getByLabelText(/choose time/i)).toBeDisabled();
  });
});

describe('BookingForm – behaviour', () => {
  test('dispatches UPDATE_TIMES with the new date when the date changes', () => {
    const { dispatch } = renderForm();
    const nextWeek = addDays(new Date(), 7);
    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: toDateInputValue(nextWeek) },
    });
    expect(dispatch).toHaveBeenCalledWith({
      type: 'UPDATE_TIMES',
      date: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate()),
    });
  });

  test('calls submitForm with the cleaned-up form data', async () => {
    const user = userEvent.setup();
    const { submitForm } = renderForm();
    await user.type(screen.getByLabelText(/full name/i), '  Jane Doe  ');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30');
    await user.selectOptions(screen.getByLabelText(/occasion/i), 'Birthday');
    await user.click(screen.getByLabelText(/outdoor/i));
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(submitForm).toHaveBeenCalledTimes(1);
    expect(submitForm).toHaveBeenCalledWith({
      name: 'Jane Doe',
      email: 'jane@example.com',
      date: toDateInputValue(new Date()),
      time: '18:30',
      guests: 2,
      occasion: 'Birthday',
      seating: 'outdoor',
      requests: '',
    });
  });

  test('shows an error message when the booking fails', async () => {
    const user = userEvent.setup();
    renderForm({ submitForm: jest.fn(() => false) });
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));
    expect(await screen.findByText(/could not complete your reservation/i)).toHaveAttribute('role', 'alert');
    expect(screen.getByLabelText(/choose time/i)).toHaveValue('');
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeDisabled();
  });
});
