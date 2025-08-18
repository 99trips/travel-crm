import React, { useState } from 'react';
import HotelImportModal from '../components/HotelImportModal';
import './EnhancedDashboard.css';

function EnhancedDashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleImport = (data) => {
        // Handle the import logic here
        console.log('Importing data:', data);
    };

    // Sample data for demonstration
    const stats = {
        totalRevenue: '₹9,31,935',
        totalLeads: 1029,
        totalQuotes: 1619,
        conversionRate: '17%',
    };

    return (
        <div className="enhanced-dashboard">
            <div className="dashboard-header">
                <h1>Enhanced Dashboard</h1>
                <div className="dashboard-actions">
                    <button onClick={() => setIsModalOpen(true)} className="add-lead-button">Import Hotels</button>
                    <button onClick={() => window.location.href = '/invite'} className="invite-user-button">
                        Invite User
                    </button>
                </div>
            </div>
            <div className="stats">
                <h2>Total Revenue: {stats.totalRevenue}</h2>
                <h2>Total Leads: {stats.totalLeads}</h2>
                <h2>Total Quotes: {stats.totalQuotes}</h2>
                <h2>Conversion Rate: {stats.conversionRate}</h2>
            </div>
            <HotelImportModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onImport={handleImport}
            />
        </div>
    );
}

export default EnhancedDashboard;
