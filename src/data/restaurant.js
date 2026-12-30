export const RESTAURANT = {
  name: 'Little Lemon',
  city: 'Chicago',
  addressLines: ['1234 W Lemon Street', 'Chicago, IL 60601'],
  phone: '(312) 555-0123',
  phoneHref: 'tel:+13125550123',
  email: 'reservations@littlelemon.example',
  openingHours: [
    { days: 'Every day', hours: '5 PM – midnight' },
    { days: 'Last booking', hours: '11:30 PM' },
  ],
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/booking', label: 'Reservations' },
  { to: '/order-online', label: 'Order Online' },
  { to: '/login', label: 'Login' },
];

export const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/', label: 'Facebook' },
  { href: 'https://www.instagram.com/', label: 'Instagram' },
  { href: 'https://x.com/', label: 'X (Twitter)' },
];
