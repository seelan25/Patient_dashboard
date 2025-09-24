import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
    return (
        <div className="container py-5">
            {/* Hero Section */}
            <div className="p-5 mb-4 bg-light rounded-3 shadow-sm text-center d-flex flex-column align-items-center">
                {/* Logo */}
                <div className="d-flex flex-row align-items-center mb-1">
                    <img 
                    src="/logo.png"
                    alt="Jarurat Care Logo" 
                    className="mb-3"
                    style={{ width: "100px", height: "auto" }}
                />

                <h1 className="display-4 fw-bold text-primary">Jarurat Care</h1>
                </div>
                
                
                <p className="lead text-secondary">
                    Manage and track your patient records efficiently and securely.
                </p>
                <a href="/patients" className="btn btn-primary btn-lg mt-3">
                    View Patients
                </a>
            </div>

            {/* Features Section */}
            <div className="row text-center g-4">
                <div className="col-md-4">
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body">
                            <h5 className="card-title text-primary">Add Patients</h5>
                            <p className="card-text">
                                Quickly add new patient records with all details in one place.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body">
                            <h5 className="card-title text-success">View & Search</h5>
                            <p className="card-text">
                                Easily search, filter, and view patient details with a responsive interface.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body">
                            <h5 className="card-title text-warning">Safe & Reliable</h5>
                            <p className="card-text">
                                Keep your patient data secure and organized with local storage or API integration.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 p-4 bg-light rounded shadow-sm">
                <h2 className="text-primary mb-3">Description</h2>
                <p className="text-secondary">
                    Jarurat Care is a modern React-based dashboard designed to simplify patient management.
                    With a clean interface, easy navigation, and built-in search and add features, you can
                    efficiently manage patient records for clinics, hospitals, or personal healthcare tracking.
                </p>
            </div>
        </div>
    );
}

export default Home;
