import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddCourse from "./pages/AddCourse";
import MyCourses from "./pages/MyCourses";
import api, { setAuthToken } from "./api";

export default function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuthToken(token);
  }, []);

  function handleLoginSuccess(payload) {
    localStorage.setItem('token', payload.token);
    localStorage.setItem('user', JSON.stringify(payload.user));
    setAuthToken(payload.token);
    setUser(payload.user);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
    setUser(null);
  }

  return (
    <Router>
      <nav>
        <div className="container">
          <Link className="nav-link" to="/">Home</Link>
          {!user && <><Link className="nav-link" to="/login">Login</Link><Link className="nav-link" to="/signup">Signup</Link></>}
          {user && <>
            <Link className="nav-link" to="/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/add-course">Add Course</Link>
            <Link className="nav-link" to="/my-courses">My Courses</Link>
            <span style={{color:"white", marginLeft:12}}>Hello, {user.name}</span>
            <button style={{marginLeft:12}} onClick={handleLogout}>Logout</button>
          </>}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLoginSuccess} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-course" element={<AddCourse />} />
          <Route path="/my-courses" element={<MyCourses />} />
        </Routes>
      </div>
    </Router>
  );
}
