import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="container message-page" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p>Sorry, we couldn&apos;t find the page you were looking for.</p>
      <Link to="/" className="button button--primary">
        Back to home
      </Link>
    </section>
  );
}

export default NotFoundPage;
