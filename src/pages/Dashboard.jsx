import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
    const stats = [
        { title: 'Total Revenue', value: '₹9,31,935', icon: '💰' },
        { title: 'Leads', value: '1029', icon: '📈' },
        { title: 'Quotes', value: '1619', icon: '📝' },
        { title: 'Conversion Rate', value: '17%', icon: '✅' },
    ];

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="stats-grid">
                {stats.map((stat) => (
                    <div key={stat.title} className="stat-card">
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-content">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>
            <Link to="/quotation-builder" className="btn btn-primary">Create Quotation</Link>
        </div>
    );
}

export default Dashboard;
