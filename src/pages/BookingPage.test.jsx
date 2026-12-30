import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { fetchAPI } from '../api/bookingApi';
import { addDays, toDateInputValue } from '../utils/date';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';

function renderBookingFlow() {
  render(
    <MemoryRouter initialEntries={['/booking']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </MemoryRouter>,
  );
}

const futureDate = addDays(new Date(), 5);
const futureDateValue = toDateInputValue(futureDate);

describe('BookingPage (integration)', () => {
  test('renders the page heading', () => {
    renderBookingFlow();
    expect(screen.getByRole('heading', { level: 1, name: /reserve a table/i })).toBeInTheDocument();
  });

  test('updates the available times when a new date is chosen', () => {
    renderBookingFlow();
    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: futureDateValue },
    });
    const options = within(screen.getByLabelText(/choose time/i))
      .getAllByRole('option')
      .slice(1)
      .map((option) => option.value);
    expect(options).toEqual(fetchAPI(futureDate));
  });

  test('a complete booking shows the confirmation page', async () => {
    const user = userEvent.setup();
    renderBookingFlow();

    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: futureDateValue },
    });
    const [firstTime] = fetchAPI(futureDate);
    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.selectOptions(screen.getByLabelText(/choose time/i), firstTime);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: /your table is booked/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/thank you, jane doe/i)).toBeInTheDocument();
  });
});
