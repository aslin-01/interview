import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddPatient.css";

const AddPatient = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    middleName: "",
    lastName: "",
    bloodGroup: "",
    age: "",
    dob: "",
    patientType: "",
    gender: "",
    companyName: "",
    maritalStatus: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => setProfileImage(null);

  const handleSaveAndAddVitals = (e) => {
    e.preventDefault();

    // Save form data (here you can also send it to backend if needed)
    const newPatient = { ...formData, profileImage };
    console.log("Saved Patient:", newPatient);

    // Reset form
    setFormData({
      id: "",
      firstName: "",
      middleName: "",
      lastName: "",
      bloodGroup: "",
      age: "",
      dob: "",
      patientType: "",
      gender: "",
      companyName: "",
      maritalStatus: "",
    });
    setProfileImage(null);

    // Navigate to Vitals page regardless of input values
    navigate("/vitals");
  };

  return (
    <div className="add-patient-container">
      <h1>Basic Information</h1>
      <form className="add-patient-form" onSubmit={handleSaveAndAddVitals}>
        {/* Left column */}
        <div className="left-column">
          <div className="profile-image">
            <img
              src={profileImage || "https://via.placeholder.com/150"}
              alt="Profile"
            />
          </div>
          <label className="change-btn">
            Change Image
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>
          {profileImage && (
            <button
              type="button"
              className="remove-btn"
              onClick={handleRemoveImage}
            >
              Remove
            </button>
          )}
          <p className="note">
            Use JPEG, PNG, or GIF. Best size: 200×200 pixels. Keep it under 5MB
          </p>
        </div>

        {/* Right column */}
        <div className="right-column">
          {/* Form fields */}
          <div className="form-row">
            <div className="form-group">
              <label>ID</label>
              <input
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="Enter ID"
              />
            </div>
            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
              />
            </div>
            <div className="form-group">
              <label>Middle Name</label>
              <input
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Enter middle name"
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Blood Group</label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
                <option value="AB+">AB+</option>
              </select>
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
              />
            </div>
            <div className="form-group">
              <label>DOB</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Patient Type</label>
              <select
                name="patientType"
                value={formData.patientType}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Out Patient">Out Patient</option>
                <option value="In Patient">In Patient</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="form-group">
              <label>Company Name with Location</label>
              <input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
              />
            </div>
            <div className="form-group">
              <label>Marital Status</label>
              <select
                name="maritalStatus"
                value={formData.maritalStatus}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
              </select>
            </div>
          </div>

          {/* Vitals Button */}
          <div className="vitals">
            <button type="submit" className="add-patient-btn">
              Save and Add Vitals
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPatient;
