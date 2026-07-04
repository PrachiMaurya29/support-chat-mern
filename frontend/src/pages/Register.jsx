// This page allows a new user to create an account as customer or agent

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Store all form field values in one state object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [error, setError] = useState("");

  // This runs every time the user types in an input field
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // This runs when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from refreshing
    setError("");

    try {
      // Send the registration data to our backend
      const response = await api.post("/auth/register", formData);

      // Save the returned user + token, and log them in automatically
      login(response.data.user, response.data.token);

      // Redirect to the chat page
      navigate("/chat");
    } catch (err) {
      // Show the error message returned from the backend
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="page-container form-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Register</h2>

        {error && <p className="error-text">{error}</p>}

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />

        <label>Role</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="customer">Customer</option>
          <option value="agent">Support Agent</option>
        </select>

        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
