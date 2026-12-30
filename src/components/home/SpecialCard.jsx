import { Link } from 'react-router-dom';

function DeliveryIcon() {
  return (
    <svg viewBox="0 0 32 24" width="24" height="18" aria-hidden="true" focusable="false">
      <circle cx="7" cy="18" r="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="25" cy="18" r="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M7 18 L13 9 H21 L25 18 M17 9 L19 3 H23"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SpecialCard({ special }) {
  const titleId = `special-${special.id}`;

  return (
    <article className="card" aria-labelledby={titleId}>
      <img
        className="card__image"
        src={special.image}
        alt={special.imageAlt}
        width="400"
        height="300"
        loading="lazy"
      />
      <div className="card__body">
        <div className="card__header">
          <h3 id={titleId} className="card__title">
            {special.name}
          </h3>
          <p className="card__price">
            <span className="visually-hidden">Price: </span>
            {special.price}
          </p>
        </div>
        <p className="card__description">{special.description}</p>
        <Link to="/order-online" className="card__link">
          Order a delivery
          <span className="visually-hidden"> of {special.name}</span>
          <DeliveryIcon />
        </Link>
      </div>
    </article>
  );
}

export default SpecialCard;
