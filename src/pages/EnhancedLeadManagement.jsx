import React, { useState } from "react";

// Dummy lead capture form
function LeadCaptureForm({ onLeadSubmit }) {
    const [formData, setFormData] = useState({ name: "", email: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email) {
            onLeadSubmit(formData);
            setFormData({ name: "", email: "" });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-2">Capture Lead</h2>
            <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border p-2 w-full mb-2"
            />
            <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border p-2 w-full mb-2"
            />
            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Submit
            </button>
        </form>
    );
}

function EnhancedLeadManagement() {
    const [showCaptureForm, setShowCaptureForm] = useState(false);
    const [leads, setLeads] = useState([]);

    const handleAddLead = (lead) => {
        setLeads([...leads, lead]);
        setShowCaptureForm(false);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Lead Management</h1>

            <button
                className="bg-green-600 text-white px-4 py-2 rounded"
                onClick={() => setShowCaptureForm(true)}
            >
                + Add Lead
            </button>

            <ul className="mt-4">
                {leads.map((lead, idx) => (
                    <li key={idx} className="border-b py-2">
                        {lead.name} - {lead.email}
                    </li>
                ))}
            </ul>

            {showCaptureForm && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg relative">
                        <button
                            className="absolute top-2 right-2 text-xl"
                            onClick={() => setShowCaptureForm(false)}
                        >
                            &times;
                        </button>
                        <LeadCaptureForm onLeadSubmit={handleAddLead} />
                    </div>
                </div>
            )}
        </div>
    );
}

export default EnhancedLeadManagement;
