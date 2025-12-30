<template>
  <div class="bg-white rounded-lg shadow overflow-hidden">
    <div class="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
      <h3 class="text-lg font-medium text-gray-900">Actividad Reciente</h3>
      <button 
        @click="$emit('refresh')" 
        class="text-sm text-indigo-600 hover:text-indigo-900"
        :disabled="loading"
        :class="{ 'opacity-50 cursor-not-allowed': loading }"
      >
        Actualizar
      </button>
    </div>

    <div v-if="loading" class="p-5 space-y-4">
      <div v-for="i in 3" :key="i" class="flex justify-between animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-1/3"></div>
        <div class="h-4 bg-gray-200 rounded w-1/6"></div>
      </div>
    </div>

    <div v-else-if="transactions.length === 0" class="p-8 text-center text-gray-500">
      No hay transacciones recientes.
    </div>

    <ul v-else class="divide-y divide-gray-100">
      <li v-for="tx in transactions" :key="tx.id" class="px-5 py-4 hover:bg-gray-50 transition-colors">
        <div class="flex items-center justify-between">
          <div class="flex items-center min-w-0">
            <!-- Icon -->
            <div 
              class="flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white text-lg font-bold"
              :style="{ backgroundColor: tx.category_color || '#9ca3af' }"
            >
              {{ tx.category_name.charAt(0).toUpperCase() }}
            </div>
            
            <div class="ml-4 truncate">
              <p class="text-sm font-medium text-gray-900 truncate">
                {{ tx.description || tx.category_name }}
              </p>
              <p class="text-xs text-gray-500 flex items-center">
                <span>{{ formatDate(tx.date) }}</span>
                <span class="mx-1">•</span>
                <span class="truncate">{{ tx.account_name }}</span>
              </p>
            </div>
          </div>
          
          <div class="ml-4 flex-shrink-0">
            <span 
              class="text-sm font-bold"
              :class="tx.transaction_type === 'income' ? 'text-green-600' : 'text-gray-900'"
            >
              {{ tx.transaction_type === 'income' ? '+' : '-' }} {{ formatCurrency(tx.amount) }}
            </span>
          </div>
        </div>
      </li>
    </ul>

    <div class="bg-gray-50 px-5 py-3 border-t border-gray-200">
      <router-link to="/transactions" class="text-sm font-medium text-indigo-600 hover:text-indigo-900 flex justify-center">
        Ver todas
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { formatCurrency, formatDate } from '../../utils/formatters';

defineProps({
  transactions: { type: Array, default: () => [] },
  loading: Boolean
});

defineEmits(['refresh']);
</script>
