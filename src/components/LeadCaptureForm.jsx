import React, { useState } from 'react';
import './LeadCaptureForm.css';

const LeadCaptureForm = ({ onLeadSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        destination: '',
        travelDate: '',
        budget: '',
        travelers: 1,
        source: 'Website Form',
        notes: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    status: 'New',
                    createdAt: new Date().toISOString()
                })
            });

            if (!response.ok) throw new Error('Failed to submit lead');

            const result = await response.json();
            onLeadSubmit(result);
            setSuccess(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                destination: '',
                travelDate: '',
                budget: '',
                travelers: 1,
                source: 'Website Form',
                notes: ''
            });

            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error('Error submitting lead:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="lead-capture-form">
            <h2>Plan Your Dream Trip</h2>
            {success && (
                <div className="success-message">
                    Thank you! We'll contact you shortly to plan your perfect trip.
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="destination"
                        placeholder="Destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <input
                        type="date"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="number"
                        name="travelers"
                        placeholder="Number of Travelers"
                        min="1"
                        value={formData.travelers}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Budget Range</option>
                        <option value="0-25000">₹0 - ₹25,000</option>
                        <option value="25000-50000">₹25,000 - ₹50,000</option>
                        <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                        <option value="100000+">₹1,00,000+</option>
                    </select>
                </div>

                <textarea
                    name="notes"
                    placeholder="Tell us more about your travel preferences..."
                    value={formData.notes}
                    onChange={handleChange}
                    rows="4"
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'Get My Free Quote'}
                </button>
            </form>
        </div>
    );
};

export default LeadCaptureForm;
