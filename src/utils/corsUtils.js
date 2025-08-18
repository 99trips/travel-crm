/**
 * CORS Utilities for debugging and testing
 */

/**
 * Check if the current environment is production
 */
export const isProduction = () => {
    return import.meta.env.PROD;
};

/**
 * Get the current API URL based on environment
 */
export const getApiUrl = () => {
    return import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
};

/**
 * Test CORS connectivity with the backend
 */
export const testCorsConnection = async () => {
    try {
        const response = await fetch(`${getApiUrl()}/health`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
        });

        if (response.ok) {
            return {
                success: true,
                status: response.status,
                message: 'CORS connection successful'
            };
        } else {
            return {
                success: false,
                status: response.status,
                message: `HTTP Error: ${response.status}`
            };
        }
    } catch (error) {
        return {
            success: false,
            error: error.message,
            message: 'CORS connection failed. Check backend configuration.',
            corsIssue: error.message.includes('CORS') || error.message.includes('Network Error')
        };
    }
};

/**
 * Log CORS configuration for debugging
 */
export const logCorsConfig = () => {
    console.log('=== CORS Configuration ===');
    console.log('Environment:', isProduction() ? 'Production' : 'Development');
    console.log('API URL:', getApiUrl());
    console.log('Current Origin:', window.location.origin);
    console.log('VITE_API_URL:', import.meta.env.VITE_API_URL);
    console.log('========================');
};

/**
 * Handle CORS errors with user-friendly messages
 */
export const handleCorsError = (error) => {
    if (error.message === 'Network Error' && !error.response) {
        return {
            type: 'CORS_ERROR',
            message: 'Unable to connect to the server. This might be a CORS configuration issue.',
            action: 'Please contact support or check if the backend is properly configured.',
            technical: error.message
        };
    }

    if (error.response?.status === 0) {
        return {
            type: 'CORS_PREFLIGHT_ERROR',
            message: 'CORS preflight request failed.',
            action: 'The backend server needs to be configured to accept requests from this origin.',
            technical: error.message
        };
    }

    return {
        type: 'GENERAL_ERROR',
        message: error.message,
        action: 'Please try again later or contact support.',
        technical: error.message
    };
};

/**
 * Generate CORS configuration for backend team
 */
export const generateBackendCorsConfig = () => {
    const frontendUrl = window.location.origin;
    const isProd = isProduction();

    return {
        frontendUrl,
        allowedOrigins: isProd
            ? [frontendUrl, 'https://*.vercel.app']
            : ['http://localhost:3001', 'http://localhost:5173'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
        note: 'Add these origins to your backend CORS configuration'
    };
};
