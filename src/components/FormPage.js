import React, { useEffect, useState } from "react";

function FormPage({ childData, setChildData, onSubmit }) {
    const [error, setError] = useState("");
    const [minDate, setMinDate] = useState("");
    const [maxDate, setMaxDate] = useState("");

    useEffect(() => {
        // Calculate min/max dates dynamically
        const today = new Date();
        const minD = new Date(today.getFullYear() - 7, today.getMonth(), today.getDate())
            .toISOString()
            .split("T")[0];
        const maxD = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate())
            .toISOString()
            .split("T")[0];

        setMinDate(minD);
        setMaxDate(maxD);
    }, [])



    const handleSubmit = () => {
        if (!childData.dob) {
            setError("Please select a valid date of birth.");
            return;
        }

        const dob = new Date(childData.dob);
        const min = new Date(minDate);
        const max = new Date(maxDate);

        if (dob < min || dob > max) {
            setError("Child’s age must be between 1 and 7 years.");
            return;
        }

        setError("");
        onSubmit();
    };

    return (
        <div className="form-page">
            <h2>Enter Child Details</h2>
            <label>
                Full Name:
                <input
                    type="text"
                    value={childData.name}
                    onChange={(e) => setChildData({ ...childData, name: e.target.value })}
                />
            </label>
            <label>
                Date of Birth:
                <input
                    type="date"
                    value={childData.dob}
                    min={minDate}
                    max={maxDate}
                    onChange={(e) => setChildData({ ...childData, dob: e.target.value })}
                />
            </label>
            <p>Disclaimer 1: This tool is for guidance only.</p>
            <p>Disclaimer 2: Please consult a pediatrician for medical advice.</p>
            {error && <p className="error">{error}</p>}
            <button onClick={handleSubmit}>Proceed</button>
        </div>
    );
}

export default FormPage;
