import React, { useState } from "react";

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ name: "", specialization: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addDoctor = () => {
    if (!form.name || !form.specialization) return;
    setDoctors([...doctors, { id: Date.now(), ...form }]);
    setForm({ name: "", specialization: "" });
  };

  const deleteDoctor = (id) => setDoctors(doctors.filter((d) => d.id !== id));

  const startEdit = (doctor) => {
    setIsEditing(true);
    setEditId(doctor.id);
    setForm({ name: doctor.name, specialization: doctor.specialization });
  };

  const updateDoctor = () => {
    setDoctors(doctors.map((d) => (d.id === editId ? { ...d, ...form } : d)));
    setIsEditing(false);
    setEditId(null);
    setForm({ name: "", specialization: "" });
  };

  return (
    <div className="container
    ">
      <h2>Manage Doctors</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
      {isEditing ? <button onClick={updateDoctor}>Update</button> : <button onClick={addDoctor}>Add</button>}
      <ul>
        {doctors.map((d) => (
          <li key={d.id}>
            {d.name} - {d.specialization}{" "}
            <button onClick={() => deleteDoctor(d.id)}>Delete</button>
            <button onClick={() => startEdit(d)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Doctor;
