import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = e => {
    e.preventDefault();
    console.log("Login with:", { email, password });
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-10 p-8 bg-white shadow rounded space-y-4">
      <h2 className="text-center text-2xl font-bold">Login</h2>
      <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded" />
      <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border rounded" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
    </form>
  );
};

export default Login;
