import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-title">
            <strong>Desh Dekhi</strong> <span lang="bn">(দেশ দেখি)</span> — Built by{' '}
            <a
              href="https://github.com/rahat4528/desh-dekhi"
              target="_blank"
              rel="noreferrer"
            >
              Mahamudol Hasan Rahat
            </a>
          </p>
          <p className="footer-note">
            Best season information is general travel guidance; check local conditions before travelling.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/places">All Places</Link>
          <Link to="/my-places">My Places</Link>
          <Link to="/about">About</Link>
          <a
            href="https://github.com/rahat4528/desh-dekhi"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
