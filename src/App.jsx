import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Nav from "./Nav";
import Dashboard from "./Components/Dashboard";
import Patient from "./Components/Patient";
import AddPatient from "./Components/Addpatient";
import Vitals from "./Components/Vital";
import Medical from "./Components/Medical";
import Complain from "./Components/Complain";

const App = () => {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/add-patient" element={<AddPatient />} />
        <Route path="/vitals" element={<Vitals />} />
        <Route path="/Medical" element={<Medical />} />
        <Route path="/Complain" element={<Complain/>} />
      </Routes>
    </Router>
  );
};

export default App;
