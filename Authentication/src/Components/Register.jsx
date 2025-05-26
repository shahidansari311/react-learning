import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = e => {
    e.preventDefault();
    console.log("Register with:", formData);
  };

  return (
    <form onSubmit={handleRegister} className="max-w-md mx-auto mt-10 p-8 bg-white shadow rounded space-y-4">
      <h2 className="text-center text-2xl font-bold">Register</h2>
      <input name="username" placeholder="Username" required value={formData.username} onChange={handleChange} className="w-full p-2 border rounded" />
      <input name="email" type="email" placeholder="Email" required value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" />
      <input name="password" type="password" placeholder="Password" required value={formData.password} onChange={handleChange} className="w-full p-2 border rounded" />
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Register</button>
    </form>
  );
};

export default Register;
