import { NavLink } from "react-router-dom";
import { Heart, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Her Soul", path: "/soul" },
    { name: "Memories", path: "/memories" },
    { name: "Little Things", path: "/little-things" },
    { name: "My Letter", path: "/letter" },
    { name: "Forever", path: "/forever" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
          <Heart size={20} fill="currentColor" />
          <span>MUBARRA</span>
          <Sparkles size={16} />
        </NavLink>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? "show" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;