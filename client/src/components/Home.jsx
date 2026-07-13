import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const places = [
    { id: 1, name: "Taj Mahal" },
    { id: 2, name: "Goa" },
    { id: 3, name: "Kerala" },
    { id: 4, name: "Ooty" },
    { id: 5, name: "Hampi" },
    { id: 6, name: "Araku Valley" },
  ];

  const handleSearch = () => {
    if (search.trim() === "") {
      alert("Please enter a tourist place.");
      return;
    }

    const found = places.find(
      (place) =>
        place.name.toLowerCase() === search.toLowerCase()
    );

    if (found) {
      navigate("/places");
    } else {
      alert("Place not found!");
    }
  };

  return (
    <div>

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">

          <span>🌍</span>

          <h2>Tourist Guide Portal</h2>

        </div>

        <ul>

          <li onClick={() => navigate("/home")}>Home</li>

          <li onClick={() => navigate("/places")}>Places</li>

          <li onClick={() => navigate("/gallery")}>Gallery</li>

          <li onClick={() => navigate("/booking")}>Booking</li>

          <li onClick={() => navigate("/contact")}>Contact</li>

          <li onClick={() => navigate("/dashboard")}>Dashboard</li>

          <li onClick={() => navigate("/")}>Logout</li>

        </ul>

      </nav>

      {/* Hero Section */}

      <section className="hero">

        <h1>Explore Incredible India</h1>

        <p>Discover beautiful tourist destinations across India.</p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search Tourist Place..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

      </section>

      {/* Popular Places */}

      <section className="places">

        <h2>Popular Tourist Places</h2>

        <div className="cards">

          <div className="card">
            <h3>🕌 Taj Mahal</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

          <div className="card">
            <h3>🏖 Goa</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

          <div className="card">
            <h3>🌴 Kerala</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

          <div className="card">
            <h3>🏞 Ooty</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

          <div className="card">
            <h3>🏛 Hampi</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

          <div className="card">
            <h3>🌄 Araku Valley</h3>
            <button onClick={() => navigate("/places")}>
              View Details
            </button>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer>

        <h2>Tourist Guide Portal</h2>

        <p>📍 Hyderabad, Telangana</p>

        <p>📞 +91 8688324700</p>

        <p>📧 touristguide@gmail.com</p>

      </footer>

    </div>
  );
}

export default Home;