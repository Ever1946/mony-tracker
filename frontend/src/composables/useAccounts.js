import { ref, computed } from 'vue';
import { accountsAPI } from '../services/api';

export function useAccounts() {
    const accounts = ref([]);
    const loading = ref(false);
    const error = ref(null);

    const totalBalance = computed(() => {
        return accounts.value.reduce((sum, acc) => sum + (acc.balance || 0), 0);
    });

    const fetchAccounts = async () => {
        loading.value = true;
        error.value = null;
        try {
            const response = await accountsAPI.getAll();
            accounts.value = response.data;
        } catch (err) {
            error.value = err.message;
            console.error('Error fetching accounts:', err);
        } finally {
            loading.value = false;
        }
    };

    const createAccount = async (accountData) => {
        try {
            const response = await accountsAPI.create(accountData);
            accounts.value.push(response.data);
            return response.data;
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    const updateAccount = async (id, accountData) => {
        try {
            const response = await accountsAPI.update(id, accountData);
            const index = accounts.value.findIndex(a => a.id === id);
            if (index !== -1) {
                accounts.value[index] = response.data;
            }
            return response.data;
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    const deleteAccount = async (id) => {
        try {
            await accountsAPI.delete(id);
            accounts.value = accounts.value.filter(a => a.id !== id);
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    return {
        accounts,
        loading,
        error,
        totalBalance,
        fetchAccounts,
        createAccount,
        updateAccount,
        deleteAccount,
    };
}
