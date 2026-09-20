import { NavLink } from "react-router-dom";
import { BellIcon, PlusIcon } from "./Icons";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="logo">
          <span className="logo-mark"><BellIcon width={15} height={15} /></span>
          <span className="logo-text">AlertMe</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/tasks" className={linkClass}>
            Tasks
          </NavLink>
          <NavLink to="/add" className="nav-add-task">
            <PlusIcon width={15} height={15} /> Add task
          </NavLink>
          <NavLink to="/overview" className={linkClass}>
            Overview
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
