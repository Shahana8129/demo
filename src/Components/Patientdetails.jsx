import React from 'react';
import { useNavigate } from 'react-router-dom';

const Patientdetails = ({ patients, onDelete, onEdit }) => {
  const navigate = useNavigate();

  const handleEditClick = (id) => {
    onEdit(id);
    navigate('/form');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Patient List</h2>
      {patients.length === 0 ? (
        <p>No patients found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Disease</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.disease}</td>
                <td>
                  <button onClick={() => handleEditClick(p.id)}>Edit</button>
                  <button onClick={() => onDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Patientdetails;
