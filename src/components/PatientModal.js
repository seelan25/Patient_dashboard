import React from "react";

function PatientModal({ patient, onClose }) {
  if (!patient) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
      tabIndex="-1"
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content shadow-lg"
          style={{ border: "3px solid #1abc9c" }}
        >
          <div
            className="modal-header"
            style={{ backgroundColor: "#1abc9c", color: "#fff" }}
          >
            <h5 className="modal-title">{patient.name}</h5>
            {/* <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button> */}
          </div>
          <div className="modal-body" style={{ color: "#34495e" }}>
            <p>
              <strong>Age:</strong>{" "}
              <span style={{ color: "#e67e22" }}>{patient.age}</span>
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              <span style={{ color: "#2980b9" }}>{patient.phone}</span>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <span style={{ color: "#8e44ad" }}>{patient.email}</span>
            </p>
            <p>
              <strong>Address:</strong>{" "}
              <span style={{ color: "#16a085" }}>
                {patient.address?.street}, {patient.address?.city}
              </span>
            </p>
          </div>
          <div className="modal-footer">
            <button
              className="btn"
              style={{ backgroundColor: "#e67e22", color: "#fff" }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientModal;
