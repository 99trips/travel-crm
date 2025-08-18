import React, { useState, useEffect } from 'react';
import './RoleBasedDashboard.css';

const RoleBasedDashboard = ({ userRole, userId }) => {
    const [stats, setStats] = useState({});
    const [recentLeads, setRecentLeads] = useState([]);
    const [upcomingFollowups, setUpcomingFollowups] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, [userRole, userId]);

    const loadDashboardData = async () => {
        try {
            // Load analytics
            const analyticsResponse = await fetch('/api/analytics/leads');
            const analyticsData = await analyticsResponse.json();
            setStats(analyticsData);

            // Load leads based on role
            let leadsUrl = '/api/leads';
            if (userRole === 'advisor') {
                leadsUrl += `?assignedTo=${userId}`;
            } else if (userRole === 'teamLeader') {
                // Add team filtering logic
                leadsUrl += '?teamId=' + userId;
            }

            const leadsResponse = await fetch(leadsUrl);
            const leadsData = await leadsResponse.json();

            // Get recent leads
            const recent = leadsData.slice(0, 5);
            setRecentLeads(recent);

            // Get follow-ups (mock data for now)
            const followups = leadsData
                .filter(lead => lead.status === 'Follow-up Required')
                .slice(0, 5);
            setUpcomingFollowups(followups);

            setLoading(false);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
            setLoading(false);
        }
    };

    const getDashboardTitle = () => {
        const titles = {
            admin: 'Admin Dashboard',
            manager: 'Manager Dashboard',
            teamLeader: 'Team Leader Dashboard',
            advisor: 'Advisor Dashboard',
            accounts: 'Accounts Dashboard',
            transport: 'Transport Dashboard',
            reservations: 'Reservations Dashboard'
        };
        return titles[userRole] || 'Dashboard';
    };

    const getStatsCards = () => {
        const baseStats = [
            { title: 'Total Leads', value: stats.total || 0, icon: '📊', color: '#3498db' },
            { title: 'New Leads', value: stats.newLeads || 0, icon: '🆕', color: '#2ecc71' },
            { title: 'In Progress', value: stats.inProgress || 0, icon: '🔄', color: '#f39c12' },
            { title: 'Converted', value: stats.converted || 0, icon: '✅', color: '#27ae60' }
        ];

        if (userRole === 'accounts') {
            return [
                ...baseStats,
                { title: 'Pending Payments', value: 12, icon: '💰', color: '#e74c3c' },
                { title: 'Revenue', value: '₹9,31,935', icon: '💵', color: '#9b59b6' }
            ];
        }

        if (userRole === 'transport') {
            return [
                ...baseStats,
                { title: 'Active Bookings', value: 8, icon: '🚌', color: '#e67e22' },
                { title: 'Pending Assignments', value: 3, icon: '⏳', color: '#95a5a6' }
            ];
        }

        if (userRole === 'reservations') {
            return [
                ...baseStats,
                { title: 'Confirmed Bookings', value: 15, icon: '🏨', color: '#16a085' },
                { title: 'Pending Confirmations', value: 7, icon: '⏰', color: '#d35400' }
            ];
        }

        return baseStats;
    };

    const getLeadPriority = (lead) => {
        const priorityMap = {
            'Hot': { color: '#e74c3c', label: 'Hot' },
            'Warm': { color: '#f39c12', label: 'Warm' },
            'Cold': { color: '#3498db', label: 'Cold' }
        };

        // Determine priority based on status and last activity
        if (lead.status === 'New') return priorityMap['Hot'];
        if (lead.status === 'In Communication') return priorityMap['Warm'];
        return priorityMap['Cold'];
    };

    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    return (
        <div className="role-based-dashboard">
            <h1>{getDashboardTitle()}</h1>

            <div className="stats-grid">
                {getStatsCards().map((stat, index) => (
                    <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-content">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="dashboard-sections">
                <div className="section">
                    <h2>Recent Leads</h2>
                    <div className="leads-list">
                        {recentLeads.map(lead => {
                            const priority = getLeadPriority(lead);
                            return (
                                <div key={lead.id} className="lead-item">
                                    <div className="lead-info">
                                        <h4>{lead.name}</h4>
                                        <p>{lead.destination} • {lead.travelDate}</p>
                                    </div>
                                    <div className="lead-status">
                                        <span className="status-badge" style={{ backgroundColor: priority.color }}>
                                            {priority.label}
                                        </span>
                                        <span className="status-text">{lead.status}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="section">
                    <h2>Upcoming Follow-ups</h2>
                    <div className="followups-list">
                        {upcomingFollowups.map(lead => (
                            <div key={lead.id} className="followup-item">
                                <div className="followup-info">
                                    <h4>{lead.name}</h4>
                                    <p>{lead.destination}</p>
                                </div>
                                <div className="followup-date">
                                    <span>Due: Today</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {userRole === 'admin' && (
                    <div className="section">
                        <h2>Quick Actions</h2>
                        <div className="quick-actions">
                            <button className="action-btn">Add New User</button>
                            <button className="action-btn">View All Teams</button>
                            <button className="action-btn">Generate Report</button>
                            <button className="action-btn">System Settings</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RoleBasedDashboard;
