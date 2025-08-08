import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Patientdata = ({ onSubmit, editPatient }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [disease, setDisease] = useState('');
  const [id, setId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (editPatient) {
      setName(editPatient.name);
      setAge(editPatient.age);
      setDisease(editPatient.disease);
      setId(editPatient.id);
    }
  }, [editPatient]);

  const handleSubmit = () => {
    if (!name || !age || !disease) {
      alert('Please fill all fields');
      return;
    }

    onSubmit({ id, name, age, disease });
    setName('');
    setAge('');
    setDisease('');
    setId(null);
    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>{id ? 'Edit' : 'Add'} Patient</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />
      <input placeholder="Age" value={age} type="number" onChange={(e) => setAge(e.target.value)} /><br /><br />
      <input placeholder="Disease" value={disease} onChange={(e) => setDisease(e.target.value)} /><br /><br />
      <button onClick={handleSubmit}>{id ? 'Update' : 'Add'}</button>
    </div>
  );
};

export default Patientdata;
