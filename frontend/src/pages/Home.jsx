// This is the landing page of our app

import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="page-container home-page">
      <h1>Welcome to Support Chat</h1>
      <p>
        A simple real-time chat application where customers can talk to
        support agents instantly.
      </p>

      {/* If not logged in, show buttons to login/register */}
      {!user && (
        <div className="home-buttons">
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Register
          </Link>
        </div>
      )}

      {/* If logged in, show a button to go straight to chat */}
      {user && (
        <div className="home-buttons">
          <Link to="/chat" className="btn btn-primary">
            Go to Chat
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
