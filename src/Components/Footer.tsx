
export default function Footer() {
  return (
    <footer className="site-footer minimal-footer">
      <div className="footer-brand">
        <a href="#" className="footer-logo">
          LOOK AT GOD<span>.</span>
        </a>

        <p>Grace for the journey. Growth for the life ahead.</p>

        <p className="footer-belief">Christ at the centre.</p>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} LOOK AT GOD. All rights reserved.
        </p>
        <p>Built on grace, truth and purpose.</p>
      </div>
    </footer>
  );
}
