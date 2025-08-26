import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

class Navbar extends Component {
  render() {
    return (
      <nav className="navbar">
        <div className="container">
          <div className="logo">
            <h2>Employee Management</h2>
          </div>
          <div className="nav-links">
            <NavLink to="/home" className="nav-item" activeclassname="active">Home</NavLink>
            <NavLink to="/signup" className="nav-item" activeclassname="active">Signup</NavLink>
            <NavLink to="/signin" className="nav-item" activeclassname="active">Signin</NavLink>
            <NavLink to="/add" className="nav-item" activeclassname="active">Add Employee</NavLink>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
