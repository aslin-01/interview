import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Patient.css";

const initialPatients = [
  { id: "#PT0025", name: "James Carter", type: "Out Patient", lastVisit: "2025-06-17", gender: "Male", location: "California", avatar: "https://i.pravatar.cc/100?img=3" },
  { id: "#PT0026", name: "Sophia Williams", type: "In Patient", lastVisit: "2025-06-20", gender: "Female", location: "New York", avatar: "https://i.pravatar.cc/100?img=5" },
];

const Patients = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState(initialPatients);

  const handleAddPatient = () => navigate("/add-patient");

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this patient?")) {
      setPatients(patients.filter(p => p.id !== id));
    }
  };

  return (
    <div className="patient-wrapper">
      <div className="patient-header">
        <div className="head-1"><h1>Patients</h1></div>
        <div className="button-add">
          <button className="add-patient-btn" onClick={handleAddPatient}>+ Add Patient</button>
        </div>
      </div>

      <div className="patient-grid">
        {patients.map((patient, index) => (
          <div className="patient-card" key={index}>
            <div className="card-header">
              <span className="badge">{patient.type}</span>
            </div>
            <div className="avatar">
              <img src={patient.avatar} alt={patient.name} />
            </div>
            <p className="patient-id">{patient.id}</p>
            <h3 className="patient-name">{patient.name}</h3>
            <div className="info-box">
              <div><span>Last Visit</span><strong>{patient.lastVisit}</strong></div>
              <div><span>Gender</span><strong>{patient.gender}</strong></div>
              <div><span>Location</span><strong>{patient.location}</strong></div>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(patient.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patients;
