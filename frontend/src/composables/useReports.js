import { ref } from 'vue';
import { reportsAPI } from '../services/api';

export function useReports() {
    const summary = ref(null);
    const loading = ref(false);
    const error = ref(null);

    const fetchSummary = async (filters) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await reportsAPI.getSummary(filters);
            summary.value = response.data;
        } catch (err) {
            error.value = err.message;
            console.error('Error fetching report summary:', err);
        } finally {
            loading.value = false;
        }
    };

    const exportCSV = async (filters) => {
        try {
            const blob = await reportsAPI.exportCSV(filters);
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `mony-transactions-${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            window.URL.revokeObjectURL(url);
            link.remove();
        } catch (err) {
            error.value = err.message;
            console.error('Error exporting CSV:', err);
            throw err;
        }
    };

    return {
        summary,
        loading,
        error,
        fetchSummary,
        exportCSV
    };
}
