import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    setUser({ email });
    console.log("User logged in:", email);
  };

  const signup = async (email, password) => {
    setUser({ email });
    console.log("User signed up:", email);
  };
  ``;

  const resetPassword = async (email) => {
    console.log("Password reset link sent to:", email);
  };

  const value = { user, login, signup, resetPassword };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
