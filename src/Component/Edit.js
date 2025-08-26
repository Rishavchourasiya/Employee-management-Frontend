import axios from "axios";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Style.css";

const Edit = () => {
  const location = useLocation();
  const { item } = location.state;
  const [id, setId] = useState(item.id);
  const [name, setName] = useState(item.name);
  const [email, setEmail] = useState(item.email);
  const [age, setAge] = useState(item.age);
  const [city, setCity] = useState(item.city);
  const [salary, setSalary] = useState(item.salary);

  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .post(`https://employee-management-w60a.onrender.com/edit/${item._id}`, {
        id,
        name,
        email,
        age,
        city,
        salary,
      })
      .then(() => {
        setMessage("Employee updated successfully ✅");
        setTimeout(() => navigate("/home"), 1500);
      })
      .catch(() => setMessage("Update failed ❌"));
  };

  return (
    <div className="form-container">
      <p className="title">Edit Employee</p>
      <form className="form" onSubmit={handleUpdate}>
        <input type="text" defaultValue={id} onChange={(e) => setId(e.target.value)} />
        <input type="text" defaultValue={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" defaultValue={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="number" defaultValue={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" defaultValue={city} onChange={(e) => setCity(e.target.value)} />
        <input type="number" defaultValue={salary} onChange={(e) => setSalary(e.target.value)} />
        <button type="submit" className="btn-primary">Update</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </div>
  );
};

export default Edit;
