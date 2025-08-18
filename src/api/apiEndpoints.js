// Frontend API Endpoints Configuration
export const API_ENDPOINTS = {
    // Auth endpoints
    auth: {
        login: '/auth/login',
        register: '/auth/register',
        logout: '/auth/logout',
        me: '/auth/me',
        refresh: '/auth/refresh',
    },

    // Lead management
    leads: {
        base: '/leads',
        byId: (id) => `/leads/${id}`,
        status: (id) => `/leads/${id}/status`,
        assign: (id) => `/leads/${id}/assign`,
        import: '/leads/import',
        importGoogle: '/leads/import/google',
        analytics: '/analytics/leads',
    },

    // User management
    users: {
        base: '/users',
        byId: (id) => `/users/${id}`,
        profile: '/users/profile',
    },

    // Organization management
    organizations: {
        base: '/organizations',
        byId: (id) => `/organizations/${id}`,
        members: (id) => `/organizations/${id}/members`,
        settings: (id) => `/organizations/${id}/settings`,
    },

    // Destination management
    destinations: {
        base: '/destinations',
        byId: (id) => `/destinations/${id}`,
    },

    // Booking management
    bookings: {
        base: '/bookings',
        byId: (id) => `/bookings/${id}`,
    },

    // Payment management
    payments: {
        base: '/payments',
        byId: (id) => `/payments/${id}`,
    },

    // Analytics
    analytics: {
        dashboard: '/analytics/dashboard',
        leads: '/analytics/leads',
        bookings: '/analytics/bookings',
        revenue: '/analytics/revenue',
    },

    // File upload
    upload: {
        logo: '/upload/logo',
        documents: '/upload/documents',
        images: '/upload/images',
    },
};

// Query parameter builders
export const buildQueryParams = (params) => {
    const filtered = Object.entries(params).filter(([, value]) => value !== undefined && value !== null);
    return new URLSearchParams(filtered).toString();
};

// Pagination helper
export const buildPaginationParams = (page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') => ({
    page: page.toString(),
    limit: limit.toString(),
    sortBy,
    sortOrder,
});
