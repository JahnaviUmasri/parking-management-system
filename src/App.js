import React, { useState, useEffect } from "react";
import VehicleForm from "./components/VehicleForm";
import VehicleList from "./components/VehicleList";
import "./App.css";

function App() {
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem("vehicles");
    return saved ? JSON.parse(saved) : [];
  });

  const maxSlots = 10;
  const availableSlots = maxSlots - vehicles.length;

  useEffect(() => {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
  }, [vehicles]);

  const addVehicle = (vehicle) => {
    if (availableSlots === 0) {
      alert("Parking full! Please wait for a slot to free up.");
      return;
    }
    setVehicles((prev) => [...prev, vehicle]);
  };

  const removeVehicle = (id) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <div className="App">
      <header className="header">
        {/* This will use your image located at public/images/parking-logo.png */}
        <img src="/images/parking-logo.png" alt="Parking Logo" className="logo" />
        <h1> Parking Management System</h1>
      </header>

      <p>Available Slots: {availableSlots} / {maxSlots}</p>

      <VehicleForm addVehicle={addVehicle} />
      <VehicleList vehicles={vehicles} removeVehicle={removeVehicle} />
    </div>
  );
}

export default App;
