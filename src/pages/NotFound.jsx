import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <main id="main-content" className="container page-content not-found-page" tabIndex={-1}>
      <p className="not-found-code">404</p>
      <h1>Page not found</h1>
      <p className="page-lead">
        The destination or route you requested does not exist in Desh Dekhi.
      </p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary">
          Go to Home
        </Link>
        <Link to="/places" className="btn btn-outline">
          Browse All Places
        </Link>
      </div>
    </main>
  );
}
