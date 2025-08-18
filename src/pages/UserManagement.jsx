import React, { useState } from 'react';
import './UserManagement.css';

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({ name: '', role: '' });

    const handleAddUser = (e) => {
        e.preventDefault();
        setUsers([...users, newUser]);
        setNewUser({ name: '', role: '' });
    };

    return (
        <div className="user-management">
            <h1>User Management</h1>
            <form onSubmit={handleAddUser}>
                <input
                    type="text"
                    placeholder="User Name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    required
                />
                <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    required
                >
                    <option value="">Select Role</option>
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="Team Leader">Team Leader</option>
                    <option value="Advisor">Advisor</option>
                </select>
                <button type="submit">Add User</button>
            </form>
            <ul>
                {users.map((user, index) => (
                    <li key={index}>{user.name} - {user.role}</li>
                ))}
            </ul>
        </div>
    );
}

export default UserManagement;
