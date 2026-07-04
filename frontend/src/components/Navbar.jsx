// This is the top navigation bar shown on every page

import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // When user clicks logout, clear their info and send them to home page
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Support Chat
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        {/* Show these links only if user is NOT logged in */}
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}

        {/* Show these only if user IS logged in */}
        {user && <Link to="/chat">Chat</Link>}
        {user && (
          <button className="navbar-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
