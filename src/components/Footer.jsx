function Footer({ message = "" }) {
  return (
    <footer className="site-footer">
      {message && <p className="footer-contact">{message}</p>}
      <p className="footer-copy">
        Copyright © 2026 My Website. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;