import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav
            className="d-flex flex-column vh-100 position-fixed"
            style={{ width: "220px", backgroundColor: "#2C3E50", color: "#ECF0F1" }}
        >
            <div className="p-3">
                <h2 style={{ color: "#F1C40F" }}>
                    <div className="d-flex flex-row align-items-center mb-1 ">
                    <img 
                    src="/logo.png"
                    alt="Jarurat Care Logo"
                    className="mb-2"
                    style={{ width: "40px", height: "auto" }}
                />

                <h1 className="fw-bold text-primary"
                style={{ fontSize:"20px"}}>Jarurat Care</h1>
                </div>
                </h2>
                <ul className="nav flex-column">
                    <li className="nav-item mb-2">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                "nav-link" + (isActive ? " active-link" : "")
                            }
                            style={{ color: "#ECF0F1" }}
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li className="nav-item mb-2">
                        <NavLink
                            to="/patients"
                            className={({ isActive }) =>
                                "nav-link" + (isActive ? " active-link" : "")
                            }
                            style={{ color: "#ECF0F1" }}
                        >
                            Patients
                        </NavLink>
                    </li>
                    <li className="nav-item mb-2">
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                "nav-link" + (isActive ? " active-link" : "")
                            }
                            style={{ color: "#ECF0F1" }}
                        >
                            About
                        </NavLink>
                    </li>
                </ul>
            </div>

            <style jsx>{`
        .active-link {
          background-color: #F1C40F;
          color: #2C3E50 !important;
          border-radius: 6px;
          padding-left: 10px;
        }
        .nav-link:hover {
          background-color: #34495E;
          border-radius: 6px;
        }
      `}</style>
        </nav>
    );
}

export default Navbar;
