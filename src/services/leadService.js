import apiClient from '../api/client.js';

export const leadService = {
    // Get all leads with filters
    getLeads: async (filters = {}) => {
        const response = await apiClient.get('/leads', { params: filters });
        return response.data;
    },

    // Get single lead
    getLead: async (id) => {
        const response = await apiClient.get(`/leads/${id}`);
        return response.data;
    },

    // Create new lead
    createLead: async (leadData) => {
        const response = await apiClient.post('/leads', leadData);
        return response.data;
    },

    // Update lead
    updateLead: async (id, leadData) => {
        const response = await apiClient.put(`/leads/${id}`, leadData);
        return response.data;
    },

    // Delete lead
    deleteLead: async (id) => {
        const response = await apiClient.delete(`/leads/${id}`);
        return response.data;
    },

    // Update lead status
    updateLeadStatus: async (id, status) => {
        const response = await apiClient.put(`/leads/${id}/status`, { status });
        return response.data;
    },

    // Assign lead to user
    assignLead: async (id, assignedTo) => {
        const response = await apiClient.put(`/leads/${id}/assign`, { assignedTo });
        return response.data;
    },

    // Import leads from CSV/Excel
    importLeads: async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await apiClient.post('/leads/import', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Get lead analytics
    getLeadAnalytics: async () => {
        const response = await apiClient.get('/analytics/leads');
        return response.data;
    }
};
