import React from "react";

function PatientCard({ patient, onView }) {
  const handleView = () => {
    if (typeof onView === "function") onView(patient);
  };

  return (
    <div
      className="card h-100 shadow-sm border-2"
      style={{ borderColor: "#d6eaf8" }} // light blue border
    >
      <div className="card-body d-flex flex-column">
        <h5
          className="card-title"
          style={{ color: "#5dade2" }} // light blue header
        >
          {patient.name || "Unknown"}
        </h5>
        <p className="card-text mb-1"><strong>Age:</strong> {patient.age ?? "N/A"}</p>
        <p className="card-text mb-3"><strong>Contact:</strong> {patient.phone || "N/A"}</p>
        <button
          type="button"
          className="mt-auto fw-bold"
          style={{
            backgroundColor: "#d6eaf8", // light blue button
            color: "#1b4f72",
            border: "none",
            borderRadius: "6px",
            padding: "6px 12px",
          }}
          onClick={handleView}
        >
          View Details
        </button>
      </div>
      <div
        className="card-footer text-center fw-semibold"
        style={{ backgroundColor: "#f8f9fa", color: "#5dade2" }} // light footer
      >
        Patient ID: {patient.id}
      </div>
    </div>
  );
}

export default PatientCard;
