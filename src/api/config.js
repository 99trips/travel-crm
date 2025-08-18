// API Configuration
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    TIMEOUT: 10000,
    HEADERS: {
        'Content-Type': 'application/json',
    }
};

// Helper function to get auth token
export const getAuthToken = () => {
    return localStorage.getItem('authToken');
};

// Helper function to get current organization ID
export const getCurrentOrgId = () => {
    return localStorage.getItem('currentOrgId');
};

// CORS configuration for production
export const getCorsConfig = () => {
    const isProduction = import.meta.env.PROD;
    return {
        origin: isProduction
            ? ['https://your-frontend.vercel.app', 'https://*.vercel.app']
            : ['http://localhost:3001', 'http://localhost:5173'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    };
};
