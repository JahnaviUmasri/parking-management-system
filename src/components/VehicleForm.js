import React, { useState } from "react";

const VehicleForm = ({ addVehicle }) => {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [type, setType] = useState("2-wheeler");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!vehicleNumber.trim()) {
      alert("Please enter a vehicle number");
      return;
    }

    const entryTime = new Date().toISOString();
    const newVehicle = {
      id: Date.now(),
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      type,
      entryTime,
    };

    addVehicle(newVehicle);
    setVehicleNumber("");
  };

  return (
    <form onSubmit={handleSubmit} className="vehicle-form">
      <input
        type="text"
        placeholder="Enter Vehicle Number"
        value={vehicleNumber}
        onChange={(e) => setVehicleNumber(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="2-wheeler">2-Wheeler</option>
        <option value="4-wheeler">4-Wheeler</option>
      </select>
      <button type="submit">Add Vehicle</button>
    </form>
  );
};

export default VehicleForm;
