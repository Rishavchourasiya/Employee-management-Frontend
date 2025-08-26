import React, { useState } from "react";
import "../Style.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Signin = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [message, setMessage] = useState("");

  const handlePost = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-management-w60a.onrender.com/signin", { username, password })
      .then((result) => {
        console.log(result);
        setMessage("Login successful ✅");
      })
      .catch((e) => {
        console.log(e);
        setMessage("Login failed ❌");
      });
  };

  return (
    <div className="form-container">
      <p className="title">Login</p>
      <form className="form" onSubmit={handlePost}>
        <div className="input-group">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" onChange={(e) => setusername(e.target.value)} />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" onChange={(e) => setpassword(e.target.value)} />
          <div className="forgot">
            {/* <a href="#">Forgot Password?</a> */}
            <Link to="#">Forgot Password?</Link>
          </div>
        </div>
        <button type="submit" className="btn-primary">Sign in</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </div>
  );
};

export default Signin;
