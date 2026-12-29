
import { useState } from 'react';

type NavbarProps = {
  setCurrentPage: (page: string) => void;
};

export default function Navbar({ setCurrentPage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (page: string) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <a
        href="#"
        className="logo"
        onClick={(e) => {
          e.preventDefault();
          navigate('home');
        }}
      >
        LOOK AT GOD<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#" onClick={(e) => {
          e.preventDefault();
          navigate('story');
        }}>
          Our Story
        </a>

        <a href="#" onClick={(e) => {
          e.preventDefault();
          navigate('mission');
        }}>
          Our Mission
        </a>

        <a href="#" onClick={(e) => {
          e.preventDefault();
          navigate('initiative');
        }}>
          The Initiative
        </a>

        <a
          href="#"
          className="mobile-contact"
          onClick={(e) => {
            e.preventDefault();
            navigate('contact');
          }}
        >
          Get in touch
        </a>
      </div>

      <a
        href="#"
        className="nav-button desktop-contact"
        onClick={(e) => {
          e.preventDefault();
          navigate('contact');
        }}
      >
        Get in touch
      </a>
    </nav>
  );
}
