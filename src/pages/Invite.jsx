import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Invite() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInvite = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // Replace with your API endpoint for inviting users
            const res = await fetch("/api/invite", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.message || "Invitation failed");
                return;
            }

            // Redirect or show success message
            navigate("/dashboard");
        } catch (err) {
            console.error("Invite error:", err);
            setError("Network or server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Invite a Team Member</h2>
            {error && <div style={{ color: "red" }}>{error}</div>}
            <form onSubmit={handleInvite}>
                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Inviting..." : "Send Invitation"}
                </button>
            </form>
        </div>
    );
}
