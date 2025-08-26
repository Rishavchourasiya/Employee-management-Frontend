import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

const Add = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-management-w60a.onrender.com/Adddata", { id, name, age, city, salary })
      .then(() => {
        setMessage("Employee added successfully 🎉");
        setTimeout(() => navigate("/home"), 1500);
      })
      .catch(() => setMessage("Failed to add employee ❌"));
  };

  return (
    <div className="form-container">
      <p className="title">Add Employee</p>
      <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter ID" onChange={(e) => setId(e.target.value)} />
        <input type="text" placeholder="Enter Name" onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Enter Age" onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder="Enter City" onChange={(e) => setCity(e.target.value)} />
        <input type="number" placeholder="Enter Salary" onChange={(e) => setSalary(e.target.value)} />
        <button type="submit" className="btn-primary">Submit</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </div>
  );
};

export default Add;
