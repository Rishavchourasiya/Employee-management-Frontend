import React, { useState } from "react";
import axios from "axios";
import "../Style.css";

const Signup = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [age, setage] = useState("");
  const [pass, setpass] = useState("");
  const [message, setMessage] = useState("");

  const handlePost = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-management-w60a.onrender.com/signup", { name, email, age, pass })
      .then(() => setMessage("Signup successful 🎉"))
      .catch(() => setMessage("Signup failed ❌"));
  };

  return (
    <div className="form-container">
      <p className="title">Create Account</p>
      <form className="form" onSubmit={handlePost}>
        <input type="text" placeholder="Enter your name" onChange={(e) => setname(e.target.value)} />
        <input type="email" placeholder="Enter your email" onChange={(e) => setemail(e.target.value)} />
        <input type="number" placeholder="Enter your age" onChange={(e) => setage(e.target.value)} />
        <input type="password" placeholder="Enter your password" onChange={(e) => setpass(e.target.value)} />
        <button type="submit" className="btn-primary">Submit</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </div>
  );
};

export default Signup;
