import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    alert("Logged Out Successfully");

    navigate("/");
  };

  return (

    <nav className="navbar">

      <h2>Tourist Guide Portal</h2>

      <ul>

        <li><Link to="/home">Home</Link></li>

        <li><Link to="/places">Places</Link></li>

        <li><Link to="/gallery">Gallery</Link></li>

        <li><Link to="/contact">Contact</Link></li>

        <li>
          <button onClick={handleLogout}>
            Logout
          </button>
        </li>

      </ul>

    </nav>

  );
}

export default Navbar;