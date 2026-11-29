import { useState } from "react";
import api from "../../services/api.js";
import "./saveDoc.css";

function Doctor() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [officeNumber, setOfficeNumber] = useState("");

  const saveDoctor = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        `/doctor/save?officeNumber=${officeNumber}`,
        {
          firstName,
          lastName,
          dateOfBirth,
        }
      );

      alert(response.data);
    } catch (error) {
      alert("Failed to save doctor");
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Register Doctor</h2>

      <form onSubmit={saveDoctor}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <input
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Office Number"
          value={officeNumber}
          onChange={(e) => setOfficeNumber(e.target.value)}
          required
        />

        <button type="submit">Save Doctor</button>
      </form>
    </div>
  );
}

export default Doctor;
