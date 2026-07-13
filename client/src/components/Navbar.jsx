import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>Tourist Guide</h2>

      <div className="nav-links">

        <NavLink to="/home">Home</NavLink>

        <NavLink to="/places">Places</NavLink>

        <NavLink to="/gallery">Gallery</NavLink>

        <NavLink to="/contact">Contact</NavLink>

        <NavLink to="/dashboard">Dashboard</NavLink>

      </div>

    </nav>
  );
}

export default Navbar;