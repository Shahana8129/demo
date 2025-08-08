import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogins = () => {
  const [admin, setAdmin] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = () => {
    if (admin.username === "admin" && admin.password === "admin") {
      navigate("/patients");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <input placeholder="Username" onChange={e => setAdmin({ ...admin, username: e.target.value })} />
      <input placeholder="Password" type="password" onChange={e => setAdmin({ ...admin, password: e.target.value })} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default AdminLogins;
