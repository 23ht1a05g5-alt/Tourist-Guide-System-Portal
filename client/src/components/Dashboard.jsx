import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const users = [
    { id: 1, name: "Harika", email: "harika@gmail.com" },
    { id: 2, name: "Rahul", email: "rahul@gmail.com" },
    { id: 3, name: "Priya", email: "priya@gmail.com" },
  ];

  const bookings = [
    { id: 1, tourist: "Harika", place: "Goa", date: "15-08-2026" },
    { id: 2, tourist: "Rahul", place: "Kerala", date: "20-08-2026" },
  ];

  const places = [
    "Taj Mahal",
    "Goa",
    "Kerala",
    "Ooty",
    "Hampi",
    "Araku Valley",
  ];

  return (
    <div className="dashboard">

      <h1>🌍 Tourist Guide Portal</h1>

      <h2>Admin Dashboard</h2>

      {/* Statistics */}

      <div className="stats">

        <div className="card">
          <h3>Total Users</h3>
          <h1>{users.length}</h1>
        </div>

        <div className="card">
          <h3>Total Places</h3>
          <h1>{places.length}</h1>
        </div>

        <div className="card">
          <h3>Total Bookings</h3>
          <h1>{bookings.length}</h1>
        </div>

        <div className="card">
          <h3>Messages</h3>
          <h1>5</h1>
        </div>

      </div>

      {/* Users */}

      <div className="table-box">

        <h2>Registered Users</h2>

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Bookings */}

      <div className="table-box">

        <h2>Recent Bookings</h2>

        <table>

          <thead>
            <tr>
              <th>Tourist</th>
              <th>Place</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.tourist}</td>
                <td>{booking.place}</td>
                <td>{booking.date}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Tourist Places */}

      <div className="table-box">

        <h2>Tourist Places</h2>

        <ul>

          {places.map((place, index) => (
            <li key={index}>{place}</li>
          ))}

        </ul>

      </div>

      <button
        className="logout-btn"
        onClick={() => navigate("/")}
      >
        Logout
      </button>

    </div>
  );
}

export default Dashboard;