import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { motion } from "framer-motion";

const LoginPage = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.email === data.email && user?.password === data.password) {
      navigate("/landing");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <motion.div className="login-container"
      initial={{ x: -100 }}
      animate={{ x: 0 }}
    >
      <form onSubmit={handleLogin} className="login-form">
        <h2>Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit">Login</button>
      </form>
    </motion.div>
  );
};

export default LoginPage;