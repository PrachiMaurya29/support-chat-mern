// This is a small custom hook that makes it easy to access AuthContext
// Instead of writing useContext(AuthContext) everywhere, we just write useAuth()

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const useAuth = () => {
  return useContext(AuthContext);
};

export default useAuth;
