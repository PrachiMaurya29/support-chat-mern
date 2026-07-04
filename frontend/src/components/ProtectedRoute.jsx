// This component protects pages that should only be visible to logged-in users
// If no user is logged in, it redirects them to the Login page

import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  // If there's no logged-in user, redirect to /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, show the page that was requested
  return children;
};

export default ProtectedRoute;
