import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();

    if (email.trim() === "") {
      alert("Please enter your email.");
      return;
    }

    alert("Password reset link has been sent to your email.");

    navigate("/");
  };

  const handleClear = () => {
    setEmail("");
  };

  return (
    <div className="forgot-container">

      <div className="forgot-box">

        <h1>Tourist Guide Portal</h1>

        <h2>Forgot Password</h2>

        <form onSubmit={handleReset}>

          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Send Reset Link
          </button>

          <button
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
          >
            Back to Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default ForgotPassword;