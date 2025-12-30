<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
    <!-- Total Balance -->
    <div class="bg-indigo-600 rounded-lg shadow px-5 py-6 text-white relative overflow-hidden">
      <div v-if="loading" class="animate-pulse space-y-3">
        <div class="h-4 bg-indigo-400 rounded w-1/2"></div>
        <div class="h-8 bg-indigo-400 rounded w-3/4"></div>
      </div>
      <div v-else>
        <p class="text-indigo-100 text-sm font-medium">Balance Total</p>
        <p class="mt-2 text-3xl font-bold">{{ formatCurrency(totalBalance) }}</p>
      </div>
      <!-- Decorative circle -->
      <div class="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-500 rounded-full opacity-50"></div>
    </div>

    <!-- Income -->
    <div class="bg-white rounded-lg shadow px-5 py-6 border-l-4 border-green-500">
      <div v-if="loading" class="animate-pulse space-y-3">
        <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        <div class="h-8 bg-gray-200 rounded w-3/4"></div>
      </div>
      <div v-else>
        <p class="text-gray-500 text-sm font-medium">Ingresos (Mes)</p>
        <p class="mt-2 text-2xl font-semibold text-gray-900">{{ formatCurrency(monthlyIncome) }}</p>
      </div>
    </div>

    <!-- Expenses -->
    <div class="bg-white rounded-lg shadow px-5 py-6 border-l-4 border-red-500">
      <div v-if="loading" class="animate-pulse space-y-3">
        <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        <div class="h-8 bg-gray-200 rounded w-3/4"></div>
      </div>
      <div v-else>
        <p class="text-gray-500 text-sm font-medium">Gastos (Mes)</p>
        <p class="mt-2 text-2xl font-semibold text-gray-900">{{ formatCurrency(monthlyExpenses) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { formatCurrency } from '../../utils/formatters';

defineProps({
  totalBalance: { type: Number, default: 0 },
  monthlyIncome: { type: Number, default: 0 },
  monthlyExpenses: { type: Number, default: 0 },
  loading: Boolean
});
</script>
