import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ConfirmedBooking from './ConfirmedBooking';

const booking = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  date: '2027-01-15',
  time: '19:30',
  guests: 4,
  occasion: 'Birthday',
  seating: 'outdoor',
  requests: 'Window seat please',
};

describe('ConfirmedBooking', () => {
  test('shows the booking details', () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: '/confirmed', state: { booking } }]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ConfirmedBooking />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /your table is booked/i })).toBeInTheDocument();
    expect(screen.getByText('Friday, January 15, 2027')).toBeInTheDocument();
    expect(screen.getByText('7:30 PM')).toBeInTheDocument();
    expect(screen.getByText('Outdoor')).toBeInTheDocument();
    expect(screen.getByText('Birthday')).toBeInTheDocument();
    expect(screen.getByText('Window seat please')).toBeInTheDocument();
  });

  test('moves focus to the heading for screen reader users', () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: '/confirmed', state: { booking } }]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ConfirmedBooking />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /your table is booked/i })).toHaveFocus();
  });

  test('shows a helpful message when opened without a booking', () => {
    render(
      <MemoryRouter initialEntries={['/confirmed']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ConfirmedBooking />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /no reservation found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /reserve a table/i })).toHaveAttribute(
      'href',
      '/booking',
    );
  });
});
