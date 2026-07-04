// This file creates a "global" place to store login information
// so any component in our app can check: is someone logged in? who are they?

import { createContext, useState, useEffect } from "react";

// Create the context object
export const AuthContext = createContext();

// This component wraps our whole app (see main.jsx) and provides login state
export const AuthProvider = ({ children }) => {
  // user will hold { id, name, email, role } or null if not logged in
  const [user, setUser] = useState(null);

  // When the app first loads, check if we already have login info saved
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Call this function after successful login/register
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  // Call this function to log out
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
