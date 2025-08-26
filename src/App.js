import React, { Component } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar'
import "./Style.css";
import Signup from './Component/Signup'
import Signin from './Component/Signin'
import Home from './Component/Home'
import Add from './Component/Add';
import Edit from './Component/Edit'
import './App.css'

export default class App extends Component {
  render() {
    return (
     
        <div>
        <Navbar />
      
        <Routes>
          <Route path="/home" element={<Home />}   ></Route>
          <Route path="/signup" element={<Signup />}   ></Route>
          <Route path="/signin" element={<Signin />}   ></Route>
          <Route path="/Add" element={<Add />}   ></Route>
          <Route path="/edit" element={<Edit />}   ></Route>
        </Routes>
      </div>
    )
  }
}
