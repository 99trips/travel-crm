import axios from 'axios';
import { API_CONFIG, getAuthToken } from './config.js';

// Create axios instance with CORS support
const apiClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: API_CONFIG.HEADERS,
    withCredentials: true, // Enable credentials for CORS
});

// Request interceptor to add auth token and CORS headers
apiClient.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Add CORS headers for production
        if (import.meta.env.PROD) {
            config.headers['Access-Control-Allow-Origin'] = window.location.origin;
            config.headers['Access-Control-Allow-Credentials'] = 'true';
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling and CORS issues
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle CORS errors
        if (error.message === 'Network Error' && !error.response) {
            console.error('CORS Error: Check if your backend is configured to accept requests from this origin');
            // You can show a user-friendly message here
            throw new Error('Connection error. Please check your internet connection or contact support.');
        }

        if (error.response?.status === 401) {
            // Handle unauthorized access
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }

        if (error.response?.status === 0) {
            // CORS preflight failure
            console.error('CORS preflight failed. Backend may not be configured for this origin.');
        }

        return Promise.reject(error);
    }
);

// Helper function to test CORS connectivity
export const testCorsConnection = async () => {
    try {
        const response = await apiClient.get('/health');
        return { success: true, data: response.data };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            corsIssue: error.message === 'Network Error' && !error.response
        };
    }
};

export default apiClient;
