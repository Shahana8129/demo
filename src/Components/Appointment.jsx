import React, { useState } from "react";

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patient: "", doctor: "", date: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addAppointment = () => {
    if (!form.patient || !form.doctor || !form.date) return;
    setAppointments([...appointments, { id: Date.now(), ...form }]);
    setForm({ patient: "", doctor: "", date: "" });
  };

  const deleteAppointment = (id) => setAppointments(appointments.filter((a) => a.id !== id));

  const startEdit = (appointment) => {
    setIsEditing(true);
    setEditId(appointment.id);
    setForm({ patient: appointment.patient, doctor: appointment.doctor, date: appointment.date });
  };

  const updateAppointment = () => {
    setAppointments(appointments.map((a) => (a.id === editId ? { ...a, ...form } : a)));
    setIsEditing(false);
    setEditId(null);
    setForm({ patient: "", doctor: "", date: "" });
  };

  return (
    <div className="container">
      <h2>Manage Appointments</h2>
      <input name="patient" placeholder="Patient" value={form.patient} onChange={handleChange} />
      <input name="doctor" placeholder="Doctor" value={form.doctor} onChange={handleChange} />
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      {isEditing ? <button onClick={updateAppointment}>Update</button> : <button onClick={addAppointment}>Add</button>}
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>
            {a.patient} - {a.doctor} on {a.date}{" "}
            <button onClick={() => deleteAppointment(a.id)}>Delete</button>
            <button onClick={() => startEdit(a)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Appointment;
