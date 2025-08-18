import React, { useState } from "react";

const AddLead = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        source: "",
        campaign: "",
        interest: "",
        destination: "",
        budget: "",
        travelDate: "",
        duration: "",
        notes: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/api/leads", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                alert("Lead added successfully!");
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    source: "",
                    campaign: "",
                    interest: "",
                    destination: "",
                    budget: "",
                    travelDate: "",
                    duration: "",
                    notes: "",
                });
            } else {
                alert("Failed to add lead");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Add New Lead</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />

                <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                    required
                >
                    <option value="">Select Source</option>
                    <option value="website">Website</option>
                    <option value="social_media">Social Media</option>
                    <option value="google_ads">Google Ads</option>
                    <option value="facebook_ads">Facebook Ads</option>
                    <option value="referral">Referral</option>
                    <option value="walk_in">Walk In</option>
                    <option value="phone">Phone</option>
                    <option value="email">Email</option>
                    <option value="partner">Partner</option>
                    <option value="event">Event</option>
                </select>

                <input
                    type="text"
                    name="campaign"
                    placeholder="Campaign"
                    value={formData.campaign}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                />

                <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                    required
                >
                    <option value="">Select Interest</option>
                    <option value="domestic">Domestic</option>
                    <option value="international">International</option>
                    <option value="honeymoon">Honeymoon</option>
                    <option value="family">Family</option>
                    <option value="adventure">Adventure</option>
                    <option value="luxury">Luxury</option>
                    <option value="budget">Budget</option>
                    <option value="business">Business</option>
                </select>

                <input
                    type="text"
                    name="destination"
                    placeholder="Destination"
                    value={formData.destination}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                />

                <input
                    type="number"
                    name="budget"
                    placeholder="Budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="p-2 border rounded"
                />

                <input
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    className="p-2 border rounded"
                />

                <input
                    type="text"
                    name="duration"
                    placeholder="Duration (e.g. 5 Nights / 6 Days)"
                    value={formData.duration}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                />

                <textarea
                    name="notes"
                    placeholder="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="p-2 border rounded col-span-2"
                />

                <button
                    type="submit"
                    className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Add Lead
                </button>
            </form>
        </div>
    );
};

export default AddLead;
