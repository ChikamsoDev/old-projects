import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="container page-pad">
      <div className="not-found-card">
        <p className="eyebrow">404</p>
        <h1>That page is off the radar.</h1>
        <p>The route you requested does not exist in FredFlix.</p>
        <Link
          to="/"
          className="button button-primary"
        >
          Go to Browse
        </Link>
      </div>
    </section>
  );
}
