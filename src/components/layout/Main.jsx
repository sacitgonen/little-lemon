import { Route, Routes } from 'react-router-dom';
import AboutPage from '../../pages/AboutPage';
import BookingPage from '../../pages/BookingPage';
import ComingSoonPage from '../../pages/ComingSoonPage';
import ConfirmedBooking from '../../pages/ConfirmedBooking';
import HomePage from '../../pages/HomePage';
import NotFoundPage from '../../pages/NotFoundPage';

function Main() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/menu" element={<ComingSoonPage title="Menu" />} />
        <Route path="/order-online" element={<ComingSoonPage title="Order Online" />} />
        <Route path="/login" element={<ComingSoonPage title="Login" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default Main;
