import React, { useEffect, useState } from "react";
import PatientCard from "../components/PatientCard";
import PatientModal from "../components/PatientModal";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newPatient, setNewPatient] = useState({
        name: "",
        age: "",
        phone: "",
        email: "",
        address: {
            street: "",
            city: ""
        }
    });

    useEffect(() => {
        setLoading(true);
        setError(null);

        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                if (!res.ok) throw new Error("Network response was not ok");
                return res.json();
            })
            .then((data) => {
                const mapped = data.map((user) => ({
                    id: user.id,
                    name: user.name,
                    age: Math.floor(Math.random() * 60) + 18,
                    phone: user.phone,
                    email: user.email,
                    address: user.address,
                }));
                setPatients(mapped);
                setFiltered(mapped);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fetch patients failed:", err);
                setError("Failed to fetch patients. See console for details.");
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        setFiltered(
            patients.filter((p) =>
                (p.name || "").toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, patients]);

    const handleView = (patient) => {
        setSelectedPatient(patient);
    };

    const handleCloseModal = () => {
        setSelectedPatient(null);
    };

    const handleAddPatient = () => {
        setShowAddModal(true);
    };

    const handleCloseAddModal = () => {
        setShowAddModal(false);
        setNewPatient({
            name: "",
            age: "",
            phone: "",
            email: "",
            address: {
                street: "",
                city: ""
            }
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        if (name.startsWith("address.")) {
            const addressField = name.split(".")[1];
            setNewPatient(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    [addressField]: value
                }
            }));
        } else {
            setNewPatient(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmitPatient = (e) => {
        e.preventDefault();

        // Generate next patient ID
        const nextId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;

        const patientToAdd = {
            id: nextId,
            name: newPatient.name,
            age: parseInt(newPatient.age) || 0,
            phone: newPatient.phone,
            email: newPatient.email,
            address: {
                street: newPatient.address.street,
                city: newPatient.address.city,
                zipcode: ""
            }
        };

        setPatients(prev => [...prev, patientToAdd]);
        handleCloseAddModal();
    };

    if (loading)
        return (
            <p className="text-center mt-5 fs-5 text-secondary">
                Loading patients...
            </p>
        );

    if (error)
        return (
            <p className="text-center mt-5 fs-5 text-danger">{error}</p>
        );

    return (
        <div className="container py-4">
            {/* Page header with title and add button */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold text-dark mb-0">Patients</h1>
                <button
                    className="btn btn-success fw-bold"
                    onClick={handleAddPatient}
                >
                    + Add Patient
                </button>
            </div>

            {/* Search bar */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="form-control"
                />
            </div>

            {/* Patients grid */}
            <div className="row g-3">
                {filtered.length === 0 ? (
                    <p className="col-12 text-center text-muted fs-5">
                        No patients found.
                    </p>
                ) : (
                    filtered.map((p) => (
                        <div key={p.id} className="col-12 col-sm-6 col-md-4">
                            <PatientCard patient={p} onView={handleView} />
                        </div>
                    ))
                )}
            </div>

            {/* View Patient Modal */}
            <PatientModal patient={selectedPatient} onClose={handleCloseModal} />

            {/* Add Patient Modal */}
            {showAddModal && (
                <div
                    className="modal fade show"
                    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
                    tabIndex="-1"
                >
                    <div
                        className="modal-dialog modal-dialog-centered"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content border-3 border-success shadow-lg rounded-lg">
                            <div className="modal-header bg-success text-white rounded-top">
                                <h5 className="modal-title fw-bold">Add New Patient</h5>
                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={handleCloseAddModal}
                                ></button>
                            </div>
                            <form onSubmit={handleSubmitPatient}>
                                <div className="modal-body text-dark p-4">
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={newPatient.name}
                                            onChange={handleInputChange}
                                            className="form-control"
                                            placeholder="Enter patient name"
                                            required
                                        />
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-6">
                                            <label className="form-label fw-semibold">Age *</label>
                                            <input
                                                type="number"
                                                name="age"
                                                value={newPatient.age}
                                                onChange={handleInputChange}
                                                className="form-control"
                                                placeholder="Age"
                                                min="0"
                                                max="120"
                                                required
                                            />
                                        </div>
                                        <div className="col-6">
                                            <label className="form-label fw-semibold">Phone *</label>
                                            <input
                                                type="text"
                                                name="phone"
                                                value={newPatient.phone}
                                                onChange={handleInputChange}
                                                onInput={(e) => {
                                                    e.target.value = e.target.value.replace(/[^0-9]/g, '');
                                                    if (e.target.value.length > 10) e.target.value = e.target.value.slice(0, 10);
                                                }}
                                                className="form-control"
                                                placeholder="Phone number"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={newPatient.email}
                                            onChange={handleInputChange}
                                            className="form-control"
                                            placeholder="Email address"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Address *</label>
                                        <input
                                            type="text"
                                            name="address.street"
                                            value={newPatient.address.street}
                                            onChange={handleInputChange}
                                            className="form-control mb-2"
                                            placeholder="Street address"
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="address.city"
                                            value={newPatient.address.city}
                                            onChange={handleInputChange}
                                            className="form-control"
                                            placeholder="City"
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer border-top">
                                    <button
                                        type="button"
                                        className="btn btn-secondary rounded-pill px-4"
                                        onClick={handleCloseAddModal}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-success rounded-pill px-4"
                                    >
                                        Add Patient
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Patients;