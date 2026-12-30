import { TESTIMONIALS } from '../../data/testimonials';

const MAX_RATING = 5;

function Rating({ value }) {
  return (
    <p className="rating" role="img" aria-label={`Rated ${value} out of ${MAX_RATING}`}>
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <span key={index} className={index < value ? 'rating__star--filled' : 'rating__star'}>
          ★
        </span>
      ))}
    </p>
  );
}

const getInitials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function Testimonials() {
  return (
    <section className="testimonials section" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="section__title section__title--center">
          What our guests say
        </h2>
        <ul className="testimonials__grid">
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.id}>
              <figure className="testimonial">
                <Rating value={testimonial.rating} />
                <figcaption className="testimonial__author">
                  <span className="testimonial__avatar" aria-hidden="true">
                    {getInitials(testimonial.name)}
                  </span>
                  {testimonial.name}
                </figcaption>
                <blockquote className="testimonial__quote">
                  <p>{testimonial.review}</p>
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
