import React, { useState } from "react";
import { useAuth } from "../Context/AuthContext";

export default function SignupForm() {
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    signup(email, password);
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-md mx-auto p-6 space-y-4 bg-white shadow-xl rounded-2xl"
    >
      <h1 className="text-2xl font-bold text-center">Sign Up</h1>

      <input
        className="w-full border p-3 rounded-xl"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full border p-3 rounded-xl"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="w-full p-3 bg-black text-white rounded-xl">
        Create Account
      </button>
    </form>
  );
}
