import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Error interceptor
api.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.error || 'Error al conectar con el servidor';
        console.error('API Error:', message);
        return Promise.reject(new Error(message));
    }
);

// Accounts API
export const accountsAPI = {
    getAll: () => api.get('/accounts'),
    getById: (id) => api.get(`/accounts/${id}`),
    create: (data) => api.post('/accounts', data),
    update: (id, data) => api.put(`/accounts/${id}`, data),
    delete: (id) => api.delete(`/accounts/${id}`),
};

// Categories API
export const categoriesAPI = {
    getAll: (type) => api.get('/categories', { params: { category_type: type } }),
    create: (data) => api.post('/categories', data),
};

// Transactions API
export const transactionsAPI = {
    getAll: (filters) => api.get('/transactions', { params: filters }),
    getById: (id) => api.get(`/transactions/${id}`),
    create: (data) => api.post('/transactions', data),
    update: (id, data) => api.put(`/transactions/${id}`, data),
    delete: (id) => api.delete(`/transactions/${id}`),
};

// Reports API
export const reportsAPI = {
    getSummary: (filters) => api.get('/reports/summary', { params: filters }),
    exportCSV: async (filters) => {
        const response = await api.get('/reports/export-csv', {
            params: filters,
            responseType: 'blob'
        });
        return response.data;
    },
};

export default api;
