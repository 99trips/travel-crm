import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Use localhost API in dev; production uses relative path
    const API_BASE = window.location.hostname === "localhost" ? "http://localhost:5000" : "";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            let data = null;
            try { data = await res.json(); } catch (err) { /* ignore json parse */ }

            if (!res.ok) {
                setError((data && data.message) || "Login failed");
                return;
            }

            if (!data?.token) {
                setError("Login failed: token missing");
                return;
            }

            // Save token / optional items
            localStorage.setItem("token", data.token);
            if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
            if (data.company) {
                localStorage.setItem("companyName", data.company.name || "");
                localStorage.setItem("companyLogo", data.company.logoUrl || data.company.logo || "");
            }

            // Redirect by role if backend provides it
            const role = data?.user?.role;
            if (role === "superadmin") navigate("/dashboard");
            else if (role === "admin") navigate("/admin/dashboard");
            else if (role === "agent") navigate("/agent/dashboard");
            else if (role === "hotelier") navigate("/hotelier/dashboard");
            else navigate("/dashboard");
        } catch (err) {
            console.error("Login error:", err);
            setError("Network or server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            backgroundColor: "#f3f4f6"
        }}>
            <div style={{
                width: 360,
                background: "#fff",
                padding: 28,
                borderRadius: 12,
                boxShadow: "0 8px 24px rgba(15,23,42,0.08)"
            }}>
                <div style={{ textAlign: "center", marginBottom: 16 }}>
                    {localStorage.getItem("companyLogo") ? (
                        <img src={localStorage.getItem("companyLogo")} alt="logo"
                            style={{ height: 56, objectFit: "contain", marginBottom: 8 }} />
                    ) : null}
                    <h2 style={{ margin: 0, fontSize: 20 }}>{localStorage.getItem("companyName") || "Wildxpro"}</h2>
                </div>

                {error && <div style={{ color: "#dc2626", marginBottom: 12, textAlign: "center" }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ padding: 12, borderRadius: 8, border: "1px solid #d1d5db", fontSize: 14 }}
                    />
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ padding: 12, borderRadius: 8, border: "1px solid #d1d5db", fontSize: 14 }}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: 12,
                            borderRadius: 8,
                            border: "none",
                            background: loading ? "#93c5fd" : "#2563eb",
                            color: "#fff",
                            fontWeight: 600,
                            cursor: loading ? "not-allowed" : "pointer"
                        }}
                    >
                        {loading ? "Logging in..." : "Login Now"}
                    </button>
                </form>

                <div style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
                    <a href="/invite" style={{ color: "#2563eb", textDecoration: "none" }}>
                        Invite Team Member
                    </a>
                    <span style={{ margin: "0 8px", color: "#9ca3af" }}>•</span>
                    <a href="/register" style={{ color: "#2563eb", textDecoration: "none" }}>
                        Register with Invitation
                    </a>
                </div>
            </div>
        </div>
    );
}
