import "./navbar.css";
import { useState } from "react";
import Sidebar from "./sidebar";
import { faHome, faList, faCog } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "HOME", path: "/", icon: faHome },
    { name: "RECIPES", path: "/recipies", icon: faList },
    { name: "SETTINGS", path: "/settings", icon: faCog },
  ];

  return (
    <>
      <div className="nav container">
        {/* Logo */}
        <NavLink to="/" className="logo">
          F<span>oo</span>diesHub
        </NavLink>

        {/* Navbar links */}
        {!menuOpen && (
          <div className="nav-links">
            {links.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                end={link.path === "/"}   // important for HOME
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        )}

        {/* Hamburger Button */}
        <div
          className={`sidebar-btn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar links={links} menuOpen={menuOpen} />
    </>
  );
}

export default Navbar;