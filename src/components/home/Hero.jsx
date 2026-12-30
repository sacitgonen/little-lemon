import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero-platter.svg';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__title">
            Little Lemon
          </h1>
          <p className="hero__subtitle">Chicago</p>
          <p className="hero__description">
            We are a family-owned Mediterranean restaurant, cooking traditional recipes with a
            modern twist.
          </p>
          <Link to="/booking" className="button button--primary">
            Reserve a Table
          </Link>
        </div>
        <img
          className="hero__image"
          src={heroImage}
          alt="A Mediterranean platter with hummus, pita, olives, tomatoes and lemon wedges"
          width="400"
          height="440"
        />
      </div>
    </section>
  );
}

export default Hero;
