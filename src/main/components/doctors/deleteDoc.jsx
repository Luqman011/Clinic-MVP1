import { useState } from "react";
import api from "../../services/api.js";
import "./saveDoc.css";

function DeleteDoctor() {
  const [doctorId, setDoctorId] = useState("");

  const deleteDoctor = async (e) => {
    e.preventDefault();

    try {
      const response = await api.delete(`/doctor/${doctorId}`);

      alert(response.data);
      setDoctorId("");
    } catch (error) {
      alert("Failed to delete doctor");
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Delete Doctor</h2>

      <form onSubmit={deleteDoctor}>
        <input
          type="text"
          placeholder="Enter Doctor ID"
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          required
        />

        <button type="submit">Delete Doctor</button>
      </form>
    </div>
  );
}

export default DeleteDoctor;
