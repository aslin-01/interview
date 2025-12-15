import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate
import "./Vital.css";

const Vitals = () => {
  const navigate = useNavigate(); // ✅ initialize navigate
  const [vitals, setVitals] = useState({
    temperature: "",
    pulse: "",
    respiratoryRate: "",
    spo2: "",
    height: "",
    weight: "",
    bmi: "",
    waist: "",
    bsa: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVitals({ ...vitals, [name]: value });
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault(); // ✅ safe even when called from button
    console.log("Vitals Submitted:", vitals);
    // You can still send data to backend here if needed
  };

  return (
    <div className="vitals-container">
      <h1>Vitals</h1>
      <form className="vitals-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Temperature</label>
            <div className="input-unit">
              <input
                type="text"
                name="temperature"
                value={vitals.temperature}
                onChange={handleChange}
              />
              <span>F</span>
            </div>
          </div>
          <div className="form-group">
            <label>Pulse</label>
            <div className="input-unit">
              <input
                type="text"
                name="pulse"
                value={vitals.pulse}
                onChange={handleChange}
              />
              <span>mmHg</span>
            </div>
          </div>
          <div className="form-group">
            <label>Respiratory Rate</label>
            <div className="input-unit">
              <input
                type="text"
                name="respiratoryRate"
                value={vitals.respiratoryRate}
                onChange={handleChange}
              />
              <span>rpm</span>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>SPO2</label>
            <div className="input-unit">
              <input
                type="text"
                name="spo2"
                value={vitals.spo2}
                onChange={handleChange}
              />
              <span>%</span>
            </div>
          </div>
          <div className="form-group">
            <label>Height</label>
            <div className="input-unit">
              <input
                type="text"
                name="height"
                value={vitals.height}
                onChange={handleChange}
              />
              <span>cm</span>
            </div>
          </div>
          <div className="form-group">
            <label>Weight</label>
            <div className="input-unit">
              <input
                type="text"
                name="weight"
                value={vitals.weight}
                onChange={handleChange}
              />
              <span>Kg</span>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>BMI</label>
            <div className="input-unit">
              <input
                type="text"
                name="bmi"
                value={vitals.bmi}
                onChange={handleChange}
              />
              <span>kg/cm</span>
            </div>
          </div>
          <div className="form-group">
            <label>Waist</label>
            <div className="input-unit">
              <input
                type="text"
                name="waist"
                value={vitals.waist}
                onChange={handleChange}
              />
              <span>cm</span>
            </div>
          </div>
          <div className="form-group">
            <label>BSA</label>
            <div className="input-unit">
              <input
                type="text"
                name="bsa"
                value={vitals.bsa}
                onChange={handleChange}
              />
              <span>M</span>
            </div>
          </div>
        </div>

        <div className="form-group full-width">
          <label>Quick Notes</label>
          <textarea
            name="notes"
            value={vitals.notes}
            onChange={handleChange}
            placeholder="Description"
          />
        </div>

        {/* ✅ Button navigates to Medical.jsx */}
        <button
          type="button"
          className="vitals-btn"
          onClick={() => {
            handleSubmit(); // ✅ safe now
            navigate("/Medical");
          }}
        >
          Save And Medical history
        </button>
      </form>
    </div>
  );
};

export default Vitals;
