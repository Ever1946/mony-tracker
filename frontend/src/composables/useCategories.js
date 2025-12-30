import { ref } from 'vue';
import { categoriesAPI } from '../services/api';

export function useCategories() {
    const categories = ref([]);
    const loading = ref(false);
    const error = ref(null);

    const fetchCategories = async (type = null) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await categoriesAPI.getAll(type);
            categories.value = response.data;
        } catch (err) {
            error.value = err.message;
            console.error('Error fetching categories:', err);
        } finally {
            loading.value = false;
        }
    };

    const createCategory = async (categoryData) => {
        try {
            const response = await categoriesAPI.create(categoryData);
            categories.value.push(response.data);
            return response.data;
        } catch (err) {
            error.value = err.message;
            throw err;
        }
    };

    return {
        categories,
        loading,
        error,
        fetchCategories,
        createCategory
    };
}
