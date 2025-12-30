import { ref } from 'vue';
import { transactionsAPI } from '../services/api';

export function useTransactions() {
    const transactions = ref([]);
    const loading = ref(false);
    const error = ref(null);

    const fetchTransactions = async (filters = {}) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await transactionsAPI.getAll(filters);
            transactions.value = response.data;
            return response.data;
        } catch (err) {
            error.value = err.message;
            console.error('Error fetching transactions:', err);
        } finally {
            loading.value = false;
        }
    };

    const createTransaction = async (data) => {
        try {
            const response = await transactionsAPI.create(data);
            // Optional: optimistically add to list if matches filters, 
            // but simpler to refresh or just push to top for "recent" lists
            transactions.value.unshift(response.data);
            return response.data;
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    const updateTransaction = async (id, data) => {
        try {
            const response = await transactionsAPI.update(id, data);
            const index = transactions.value.findIndex(t => t.id === id);
            if (index !== -1) {
                transactions.value[index] = response.data;
            }
            return response.data;
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    const deleteTransaction = async (id) => {
        try {
            await transactionsAPI.delete(id);
            transactions.value = transactions.value.filter(t => t.id !== id);
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    return {
        transactions,
        loading,
        error,
        fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction
    };
}
