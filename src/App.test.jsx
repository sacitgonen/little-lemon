import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>,
  );

describe('App', () => {
  test('uses semantic landmarks (header, nav, main, footer)', () => {
    renderApp();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  test('home page has one h1 and a link to the booking page', () => {
    renderApp();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('link', { name: /reserve a table/i })).toHaveAttribute(
      'href',
      '/booking',
    );
  });

  test('every image has alt text', () => {
    renderApp();
    screen.getAllByRole('img').forEach((image) => {
      const name = image.getAttribute('alt') ?? image.getAttribute('aria-label');
      expect(name).toBeTruthy();
    });
  });

  test('has a skip link to the main content', () => {
    renderApp();
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main-content',
    );
  });

  test('mobile menu button toggles aria-expanded', async () => {
    const user = userEvent.setup();
    renderApp();
    const toggle = screen.getByRole('button', { name: /open menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  test('marks the current page in the navigation', () => {
    renderApp('/booking');
    const nav = screen.getByRole('navigation', { name: /main navigation/i });
    const current = within(nav).getByRole('link', { current: 'page' });
    expect(current).toHaveTextContent('Reservations');
  });

  test('shows a not found page for unknown URLs', () => {
    renderApp('/does-not-exist');
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});
