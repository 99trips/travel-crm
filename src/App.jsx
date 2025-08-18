import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Invite from "./pages/Invite";
import Register from "./pages/Register";
import EnhancedDashboard from "./pages/EnhancedDashboard";
import EnhancedLeadManagement from "./pages/EnhancedLeadManagement";
import QuotationBuilder from "./pages/QuotationBuilder";
import HotOffers from "./pages/HotOffers";
import UserManagement from "./pages/UserManagement";
import TransportManagement from "./pages/TransportManagement";
import AccountsManagement from "./pages/AccountsManagement";
import ReservationsManagement from "./pages/ReservationsManagement";

// Simple auth check
const RequireAuth = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/invite" element={<Invite />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route
                    path="/dashboard"
                    element={
                        <RequireAuth>
                            <EnhancedDashboard />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/leads"
                    element={
                        <RequireAuth>
                            <EnhancedLeadManagement />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/quotation-builder"
                    element={
                        <RequireAuth>
                            <QuotationBuilder />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/hot-offers"
                    element={
                        <RequireAuth>
                            <HotOffers />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/users"
                    element={
                        <RequireAuth>
                            <UserManagement />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/transport"
                    element={
                        <RequireAuth>
                            <TransportManagement />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/accounts"
                    element={
                        <RequireAuth>
                            <AccountsManagement />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/reservations"
                    element={
                        <RequireAuth>
                            <ReservationsManagement />
                        </RequireAuth>
                    }
                />

                {/* Default route */}
                <Route path="/" element={<Navigate to="/login" />} />

                {/* Fallback 404 */}
                <Route
                    path="*"
                    element={
                        <div style={{ padding: "2rem", textAlign: "center" }}>
                            <h1>404 - Page Not Found</h1>
                        </div>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;
