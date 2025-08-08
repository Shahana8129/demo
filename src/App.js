import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import AdminLogins from './Components/AdminLogins';
import Patientappointment from './Components/Patientappointment';
import Doctor from './Components/Doctor';
import Appointment from './Components/Appointment';
import Home from './Components/Home';
import './App.css';

const App = () => {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/Adminlogins">Login</Link> |{" "}
        <Link to="/patients">Patients</Link> |{" "}
        <Link to="/doctors">Doctors</Link> |{" "}
        <Link to="/appointments">Appointments</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Adminlogins" element={<AdminLogins />} />
        <Route path="/patients" element={<Patientappointment />} />
        <Route path="/doctors" element={<Doctor />} />
        <Route path="/appointments" element={<Appointment />} />
      </Routes>
    </Router>
  );
};

export default App;
