<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center px-2">
      <h1 class="text-2xl font-bold text-gray-900">Reportes</h1>
      <Button variant="secondary" @click="handleExport">Exportar CSV</Button>
    </div>

    <!-- Date Filters -->
    <div class="bg-white p-4 rounded-lg shadow space-y-3 sm:space-y-0 sm:flex sm:space-x-4 items-end">
      <div>
        <label class="block text-xs font-medium text-gray-700">Desde</label>
        <input v-model="filters.date_from" type="date" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
      </div>
      <div>
        <label class="block text-xs font-medium text-gray-700">Hasta</label>
        <input v-model="filters.date_to" type="date" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
      </div>
      <Button @click="loadData">Filtrar</Button>
    </div>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="summary" class="space-y-6">
      
      <!-- Summary Cards -->
      <div class="grid grid-cols-3 gap-4 text-center">
         <div class="bg-green-50 p-4 rounded-lg">
           <p class="text-xs text-green-700 font-medium uppercase">Ingresos</p>
           <p class="text-lg font-bold text-green-900">{{ formatCurrency(summary.summary.income) }}</p>
         </div>
         <div class="bg-red-50 p-4 rounded-lg">
           <p class="text-xs text-red-700 font-medium uppercase">Gastos</p>
           <p class="text-lg font-bold text-red-900">{{ formatCurrency(summary.summary.expenses) }}</p>
         </div>
         <div class="bg-gray-50 p-4 rounded-lg">
           <p class="text-xs text-gray-700 font-medium uppercase">Balance</p>
           <p class="text-lg font-bold text-gray-900">{{ formatCurrency(summary.summary.balance) }}</p>
         </div>
      </div>

      <!-- Categories Chart Placeholder -->
      <div class="bg-white p-4 rounded-lg shadow">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Gastos por Categoría</h3>
        <div class="relative h-64">
           <!-- Chart.js Canvas would go here. For simplicity, listing text. -->
           <div v-if="summary.by_category.length === 0" class="flex h-full items-center justify-center text-gray-400">
             Sin datos para mostrar
           </div>
           <ul v-else class="space-y-2 overflow-y-auto h-full">
             <li v-for="cat in summary.by_category" :key="cat.category" class="flex items-center justify-between">
               <div class="flex items-center">
                 <span class="w-3 h-3 rounded-full mr-2" :style="{ backgroundColor: cat.color || '#ccc' }"></span>
                 <span class="text-sm text-gray-600">{{ cat.category }}</span>
               </div>
               <span class="text-sm font-semibold">{{ formatCurrency(cat.total) }}</span>
             </li>
           </ul>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useReports } from '../composables/useReports';
import { formatCurrency, getToday } from '../utils/formatters';
import Button from '../components/shared/Button.vue';
import LoadingSpinner from '../components/shared/LoadingSpinner.vue';

const { summary, loading, fetchSummary, exportCSV } = useReports();

const filters = ref({
  date_from: '',
  date_to: getToday()
});

const loadData = () => {
  fetchSummary(filters.value);
};

const handleExport = async () => {
  await exportCSV(filters.value);
};

onMounted(() => {
  // Set default start date to beginning of current month
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const year = firstDay.getFullYear();
  const month = String(firstDay.getMonth() + 1).padStart(2, '0');
  const day = String(firstDay.getDate()).padStart(2, '0');
  filters.value.date_from = `${year}-${month}-${day}`;
  
  loadData();
});
</script>
