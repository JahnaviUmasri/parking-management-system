import React from "react";

const VehicleList = ({ vehicles, removeVehicle }) => {
  const getRate = (type) => (type === "2-wheeler" ? 10 : 20);

  return (
    <div className="vehicle-list">
      <h2>Parked Vehicles</h2>
      {vehicles.length === 0 ? (
        <p>No vehicles parked currently.</p>
      ) : (
        vehicles.map((v, index) => {
          const rate = getRate(v.type);
          return (
            <div key={v.id} className="vehicle-card">
              <h3>Vehicle {index + 1}</h3>
              <p><strong>Number:</strong> {v.vehicleNumber}</p>
              <p><strong>Type:</strong> {v.type}</p>
              <p><strong>Entry Time:</strong> {new Date(v.entryTime).toLocaleString()}</p>
              <p><strong>Charge per hour:</strong> ₹{rate}</p>
              <button onClick={() => removeVehicle(v.id)}>Remove Vehicle</button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default VehicleList;
