// src/components/Auth.js - Redesigned Login/Register
import React, { useState } from "react";
import axios from "axios";

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true); // Toggle login/register
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [faculty_name, setFacultyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        // ---- LOGIN ----
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          username,
          password,
        });

        onLogin(res.data.token, res.data.role);
        window.location.href = "/dashboard";
      } else {
        // ---- REGISTER ----
        await axios.post("http://localhost:5000/api/auth/register", {
          username,
          password,
          role,
          faculty_name,
        });

        alert("Registered successfully! Please login now.");
        setIsLogin(true);
        setUsername("");
        setPassword("");
        setFacultyName("");
        setRole("student");
      }
    } catch (err) {
      console.error("Auth error:", err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)" }}
    >
      <div
        className="p-5 rounded shadow-lg"
        style={{ backgroundColor: "#f7f9fc", minWidth: "380px" }}
      >
        {/* System Heading */}
        <h2
          className="text-center mb-4"
          style={{
            background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "900",
            fontSize: "28px",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          LUCT REPORTING SYSTEM
        </h2>

        {/* Subheading for Login/Register */}
        <h5 className="text-center mb-4" style={{ color: "#2575fc", fontWeight: "700" }}>
          {isLogin ? "Login" : "Register"}
        </h5>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="form-group mb-3">
            <label style={{ fontWeight: "600" }}>Username</label>
            <input
              type="text"
              className="form-control border-primary"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group mb-3">
            <label style={{ fontWeight: "600" }}>Password</label>
            <input
              type="password"
              className="form-control border-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Extra fields for Register */}
          {!isLogin && (
            <>
              <div className="form-group mb-3">
                <label style={{ fontWeight: "600" }}>Role</label>
                <select
                  className="form-control border-primary"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="lecturer">Lecturer</option>
                  <option value="prl">PRL</option>
                  <option value="pl">PL</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="form-group mb-3">
                <label style={{ fontWeight: "600" }}>Faculty Name</label>
                <input
                  type="text"
                  className="form-control border-primary"
                  value={faculty_name}
                  onChange={(e) => setFacultyName(e.target.value)}
                />
              </div>
            </>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-gradient w-100 text-white mb-3"
            style={{
              background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
              fontWeight: "600",
            }}
            disabled={loading}
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Toggle Button */}
        <div className="text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="btn btn-link text-decoration-none"
            style={{ color: "#6a11cb" }}
          >
            {isLogin ? "Need to register?" : "Already registered? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;
