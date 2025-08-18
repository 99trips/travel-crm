import { useState, useEffect } from 'react';
import { leadService } from '../services/leadService.js';

export const useLeads = (filters = {}) => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0
    });

    useEffect(() => {
        const loadLeads = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await leadService.getLeads(filters);
                setLeads(data);

                // Update pagination if server provides it
                if (data.pagination) {
                    setPagination(data.pagination);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadLeads();
    }, [JSON.stringify(filters)]);

    const createLead = async (leadData) => {
        try {
            const newLead = await leadService.createLead(leadData);
            setLeads(prev => [newLead, ...prev]);
            return newLead;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateLead = async (id, leadData) => {
        try {
            const updatedLead = await leadService.updateLead(id, leadData);
            setLeads(prev => prev.map(lead => lead.id === id ? updatedLead : lead));
            return updatedLead;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deleteLead = async (id) => {
        try {
            await leadService.deleteLead(id);
            setLeads(prev => prev.filter(lead => lead.id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateLeadStatus = async (id, status) => {
        try {
            const updatedLead = await leadService.updateLeadStatus(id, status);
            setLeads(prev => prev.map(lead => lead.id === id ? updatedLead : lead));
            return updatedLead;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const importLeads = async (file) => {
        try {
            const result = await leadService.importLeads(file);
            // Refresh leads after import
            const updatedLeads = await leadService.getLeads(filters);
            setLeads(updatedLeads);
            return result;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    return {
        leads,
        loading,
        error,
        pagination,
        createLead,
        updateLead,
        deleteLead,
        updateLeadStatus,
        importLeads,
        refresh: () => loadLeads()
    };
};
