import "./sidebar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";

export default function Sidebar({ links, menuOpen }) {
  return (
    <div className={`sidebar ${menuOpen ? "open" : ""}`}>
      {links.map((link, index) => (
        <NavLink
          key={index}
          to={link.path}
          className={({ isActive }) =>
            `sidebar-elements ${isActive ? "sactive" : ""}`
          }
        >
          <FontAwesomeIcon icon={link.icon} />
          {link.name}
        </NavLink>
      ))}
    </div>
  );
}