import React, { useState } from 'react';
import './LeadManagement.css';

function LeadManagement() {
    const [leads, setLeads] = useState([]);
    const [newLead, setNewLead] = useState({ name: '', source: '', status: '' });

    const handleAddLead = (e) => {
        e.preventDefault();
        setLeads([...leads, newLead]);
        setNewLead({ name: '', source: '', status: '' });
    };

    return (
        <div className="lead-management">
            <h1>Lead Management</h1>
            <form onSubmit={handleAddLead}>
                <input
                    type="text"
                    placeholder="Lead Name"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Source"
                    value={newLead.source}
                    onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                    required
                />
                <select
                    value={newLead.status}
                    onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="New">New</option>
                    <option value="In Communication">In Communication</option>
                    <option value="Converted">Converted</option>
                    <option value="Lost">Lost</option>
                </select>
                <button type="submit">Add Lead</button>
            </form>
            <ul>
                {leads.map((lead, index) => (
                    <li key={index}>{lead.name} - {lead.source} - {lead.status}</li>
                ))}
            </ul>
        </div>
    );
}

export default LeadManagement;
