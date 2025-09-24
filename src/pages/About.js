import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
    return (
        <div className="container py-5">
            {/* Hero Section */}
            <div className="p-5 mb-4 bg-light rounded-3 shadow-sm text-center justify-content-center d-flex flex-column align-items-center">
                <h1 className="display-4 fw-bold text-primary"><div className="d-flex flex-row align-items-center mb-1">
                    <img 
                    src="/logo.png"
                    alt="Jarurat Care Logo" 
                    className="mb-3"
                    style={{ width: "100px", height: "auto" }}
                />

                <h1 className="display-4 fw-bold text-primary">Jarurat Care</h1>
                </div></h1>
                <p className="lead text-secondary">
                    Jarurat Care is designed to help clinics, hospitals, and personal healthcare manage patient records easily and efficiently.
                </p>
            </div>

            {/* Mission & Vision */}
            <div className="row g-4 text-center">
                <div className="col-md-6">
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body">
                            <h5 className="card-title text-success">Our Mission</h5>
                            <p className="card-text text-secondary">
                                To provide an easy-to-use and reliable platform for managing patient information, reducing paperwork, and enhancing productivity.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body">
                            <h5 className="card-title text-warning">Our Vision</h5>
                            <p className="card-text text-secondary">
                                To become the go-to solution for healthcare providers seeking an efficient digital patient management system.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us */}
            <div className="mt-5 p-4 bg-light rounded shadow-sm">
                <h2 className="text-primary mb-3">Why Choose Jarurat Care?</h2>
                <ul className="list-group list-group-flush text-secondary">
                    <li className="list-group-item">Simple and intuitive interface</li>
                    <li className="list-group-item">Secure storage for patient data</li>
                    <li className="list-group-item">Quick search and filtering options</li>
                    <li className="list-group-item">Supports both API and local storage integration</li>
                    <li className="list-group-item">Responsive design for all devices</li>
                </ul>
            </div>
        </div>
    );
}

export default About;
