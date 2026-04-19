import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const links = [
  { to: '/', label: 'Rankings' },
  { to: '/calculator', label: 'Calculator' },
  { to: '/context', label: 'Wealth Context' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner page">
        <Link to="/" className="navbar-logo">
          Bharat<span>Wealth</span>
        </Link>
        <div className="navbar-links">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar-link ${pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="navbar-tag">
          <span className="navbar-dot" />
          Updated daily
        </div>
      </div>
    </nav>
  );
}
