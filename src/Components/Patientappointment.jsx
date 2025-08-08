import React, { useState } from "react";

const Patientappointment = () => {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addPatient = () => {
    if (!form.name || !form.age) return;

    setPatients([
      ...patients,
      { id: Date.now(), name: form.name, age: form.age },
    ]);
    setForm({ name: "", age: "" });
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  const startEdit = (patient) => {
    setIsEditing(true);
    setEditId(patient.id);
    setForm({ name: patient.name, age: patient.age });
  };

  const updatePatient = () => {
    setPatients(
      patients.map((p) =>
        p.id === editId ? { ...p, name: form.name, age: form.age } : p
      )
    );
    setIsEditing(false);
    setEditId(null);
    setForm({ name: "", age: "" });
  };

  return (
    <div className="container">
      <h2>Manage Patients</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />

      {isEditing ? (
        <button onClick={updatePatient}>Update</button>
      ) : (
        <button onClick={addPatient}>Add Patient</button>
      )}

      <ul>
        {patients.map((p) => (
          <li key={p.id}>
            {p.name} ({p.age})
            <button onClick={() => deletePatient(p.id)}>Delete</button>
            <button onClick={() => startEdit(p)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Patientappointment;
