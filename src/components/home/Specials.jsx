import { Link } from 'react-router-dom';
import { SPECIALS } from '../../data/specials';
import SpecialCard from './SpecialCard';

function Specials() {
  return (
    <section className="specials section" aria-labelledby="specials-title">
      <div className="container">
        <div className="section__header">
          <h2 id="specials-title" className="section__title">
            This week&apos;s specials!
          </h2>
          <Link to="/menu" className="button button--primary">
            Online Menu
          </Link>
        </div>
        <div className="specials__grid">
          {SPECIALS.map((special) => (
            <SpecialCard key={special.id} special={special} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
