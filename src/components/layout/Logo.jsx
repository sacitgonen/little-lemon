function Logo({ variant = 'dark' }) {
  return (
    <span className={`logo logo--${variant}`}>
      <svg className="logo__icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <g transform="rotate(-30 32 36)">
          <ellipse cx="32" cy="36" rx="22" ry="17" fill="#F4CE14" />
          <circle cx="9" cy="36" r="4" fill="#F4CE14" />
          <circle cx="55" cy="36" r="4" fill="#F4CE14" />
        </g>
        <path d="M30 18 C32 8 42 4 52 6 C48 15 40 19 30 18 Z" fill="currentColor" />
      </svg>
      <span className="logo__text">Little Lemon</span>
    </span>
  );
}

export default Logo;
