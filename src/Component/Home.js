import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setdata] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://employee-management-w60a.onrender.com/home")
      .then((result) => setdata(result.data))
      .catch((e) => console.log(e));
  }, []);

  const handleEdit = (item) => {
    navigate("/edit", { state: { item } });
  };

  const handledelete = (id) => {
    axios
      .post("https://employee-management-w60a.onrender.com/delete", { id })
      .then(() => {
        setdata(data.filter((item) => item.id !== id));
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="container">
      <table className="table">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>email</th>
            <th>age</th>
            <th>city</th>
            <th>salary</th>
            <th>update</th>
            <th>delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.age}</td>
              <td>{item.city}</td>
              <td>{item.salary}</td>
              <td>
                <button className="btn btn-warning" onClick={() => handleEdit(item)}>
                  Edit
                </button>
              </td>
              <td>
                <button className="btn btn-danger" onClick={() => handledelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
