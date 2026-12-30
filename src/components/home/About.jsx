import kitchenImage from '../../assets/kitchen.svg';
import restaurantImage from '../../assets/restaurant.svg';

function About({ isPage = false }) {
  const Heading = isPage ? 'h1' : 'h2';

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__text">
          <Heading id="about-title" className="about__title">
            Little Lemon
          </Heading>
          <p className="about__subtitle">Chicago</p>
          <p>
            Little Lemon opened its doors in 2015, started by brothers Mario and Adrian. Their
            recipes come from the family kitchen, where lemon, olive oil and fresh herbs were on
            the table every day.
          </p>
          <p>
            Today Mario runs the kitchen and Adrian takes care of the dining room. Together they
            serve classic Mediterranean dishes, updated with seasonal produce from local Chicago
            farms.
          </p>
        </div>
        <div className="about__images">
          <img
            className="about__image about__image--back"
            src={restaurantImage}
            alt="The Little Lemon dining room with a lemon tree by the window"
            width="300"
            height="360"
            loading="lazy"
          />
          <img
            className="about__image about__image--front"
            src={kitchenImage}
            alt="A chef's hat above a steaming pot in the Little Lemon kitchen"
            width="300"
            height="360"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
