import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem("isLoggedIn");

  if (loggedIn === "true") {
    return children;
  }

  return <Navigate to="/login" replace />;
}

export default ProtectedRoute;
