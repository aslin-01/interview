import React, { useState } from "react";
import "./Medical.css"; // create your CSS for styling

const Medical = () => {
  const [medicalHistory, setMedicalHistory] = useState([
    {
      type: "",
      reason: "",
      date: "",
      hospital: "",
      assessment: "",
      notes: "",
    },
  ]);

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const list = [...medicalHistory];
    list[index][name] = value;
    setMedicalHistory(list);
  };

  const handleRemove = (index) => {
    const list = [...medicalHistory];
    list.splice(index, 1);
    setMedicalHistory(list);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Medical History Submitted:", medicalHistory);
    // send data to backend here
  };

  return (
    <div className="medical-container">
      <h1>Medical History</h1>
      <form onSubmit={handleSubmit}>
        {medicalHistory.map((item, index) => (
          <div key={index} className="medical-entry">
            <div className="form-row">
              <div className="form-group">
                <label>Type</label>
                <select
                  name="type"
                  value={item.type}
                  onChange={(e) => handleChange(index, e)}
                >
                  <option value="">Select</option>
                  <option value="Chronic">Chronic</option>
                  <option value="Acute">Acute</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Reason</label>
                <input
                  type="text"
                  name="reason"
                  value={item.reason}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date of Illness</label>
                <input
                  type="date"
                  name="date"
                  value={item.date}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>
              <div className="form-group">
                <label>Hospital Name</label>
                <input
                  type="text"
                  name="hospital"
                  value={item.hospital}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Assessment done if any</label>
              <textarea
                name="assessment"
                value={item.assessment}
                onChange={(e) => handleChange(index, e)}
                placeholder="Assessment details"
              />
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                value={item.notes}
                onChange={(e) => handleChange(index, e)}
                placeholder="Add Notes"
              />
            </div>

            {/* Remove button for extra entries (optional) */}
            {medicalHistory.length > 1 && (
              <button
                type="button"
                className="remove-btn"
                onClick={() => handleRemove(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <div className="form-actions">
          <button type="submit" className="save-btn">
            Save & Add Complaints
          </button>
        </div>
      </form>
    </div>
  );
};

export default Medical;
