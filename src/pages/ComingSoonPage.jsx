import { Link } from 'react-router-dom';

function ComingSoonPage({ title }) {
  return (
    <section className="container message-page" aria-labelledby="coming-soon-title">
      <h1 id="coming-soon-title">{title}</h1>
      <p>This page is coming soon. In the meantime, you can reserve a table online.</p>
      <Link to="/booking" className="button button--primary">
        Reserve a Table
      </Link>
    </section>
  );
}

export default ComingSoonPage;
