import { Component } from 'react';
import { Link } from 'react-router-dom';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main id="main-content" className="container page-content not-found-page" tabIndex={-1}>
          <h1>Something went wrong</h1>
          <p className="page-lead">
            An unexpected error occurred while rendering this page.
          </p>
          <div className="not-found-actions">
            <Link
              to="/"
              className="btn btn-primary"
              onClick={() => this.setState({ hasError: false })}
            >
              Go to Home
            </Link>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
