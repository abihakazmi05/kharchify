
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, Languages } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  const links = [
    { name: "Home", to: "/" },
    { name: "Features", to: "/features" },
    { name: "Prices", to: "/pricing" },
    { name: "Help", to: "/help" },
    { name: "My Account", to: "/account" },
  ];

  const close = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={close}>
        <span className="brand-mark">K</span>
        <span className="brand-text">
          <b>Kharchify</b>
          <small>Business made simple</small>
        </span>
      </Link>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.to}
            end={link.to === "/"}
            onClick={close}
          >
            {link.name}
          </NavLink>
        ))}

        <Link to="/download" className="nav-download" onClick={close}>
          Download App <ArrowUpRight size={16} />
        </Link>
      </nav>

      <div className="nav-actions">
        <button
          className="theme-btn"
          onClick={toggle}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <div className="language-select">
          <Languages size={17} />
          <select value="en" disabled aria-label="Language">
            <option value="en">English</option>
          </select>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
