import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        Tamil Cinema
      </Link>
      {/* NavLink adds the "active" class when its route matches */}
      <NavLink to="/" end className="nav-link">
        Browse
      </NavLink>
    </header>
  );
}
