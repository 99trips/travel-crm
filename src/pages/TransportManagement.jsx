import React, { useState } from 'react';
import './TransportManagement.css';

function TransportManagement() {
    const [vehicles, setVehicles] = useState([]);
    const [newVehicle, setNewVehicle] = useState({ name: '', driver: '' });

    const handleAddVehicle = (e) => {
        e.preventDefault();
        setVehicles([...vehicles, newVehicle]);
        setNewVehicle({ name: '', driver: '' });
    };

    return (
        <div className="transport-management">
            <h1>Transport Management</h1>
            <form onSubmit={handleAddVehicle}>
                <input
                    type="text"
                    placeholder="Vehicle Name"
                    value={newVehicle.name}
                    onChange={(e) => setNewVehicle({ ...newVehicle, name: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Driver Name"
                    value={newVehicle.driver}
                    onChange={(e) => setNewVehicle({ ...newVehicle, driver: e.target.value })}
                    required
                />
                <button type="submit">Add Vehicle</button>
            </form>
            <ul>
                {vehicles.map((vehicle, index) => (
                    <li key={index}>{vehicle.name} - {vehicle.driver}</li>
                ))}
            </ul>
        </div>
    );
}

export default TransportManagement;
