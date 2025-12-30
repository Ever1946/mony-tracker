<template>
  <div class="space-y-4">
    <div class="flex justify-between items-center px-2">
      <h1 class="text-2xl font-bold text-gray-900">Transacciones</h1>
       <Button @click="openModal('expense')">Nueva</Button>
    </div>

    <!-- Filters could go here -->

    <!-- List -->
    <div class="bg-white shadow overflow-hidden sm:rounded-md">
      <LoadingSpinner v-if="loading" />
      
      <ul v-else-if="transactions.length > 0" class="divide-y divide-gray-200">
        <li v-for="tx in transactions" :key="tx.id">
          <div class="block hover:bg-gray-50 cursor-pointer" @click="editTransaction(tx)">
            <div class="px-4 py-4 sm:px-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center truncate">
                   <div 
                      class="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-white font-bold mr-3"
                      :style="{ backgroundColor: tx.category_color || '#9ca3af' }"
                    >
                      {{ tx.category_name?.charAt(0) }}
                    </div>
                   <p class="text-sm font-medium text-indigo-600 truncate">{{ tx.category_name }}</p>
                </div>
                <div class="ml-2 flex-shrink-0 flex">
                  <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                     :class="tx.transaction_type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'">
                    {{ tx.transaction_type === 'income' ? 'Ingreso' : 'Gasto' }}
                  </p>
                </div>
              </div>
              <div class="mt-2 sm:flex sm:justify-between">
                <div class="sm:flex">
                  <p class="flex items-center text-sm text-gray-500">
                    {{ tx.description || 'Sin descripción' }}
                  </p>
                  <p class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                     {{ tx.account_name }}
                  </p>
                </div>
                <div class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                  <p class="text-base font-bold text-gray-900 mr-4">
                    {{ formatCurrency(tx.amount) }}
                  </p>
                  <p>
                    {{ formatDate(tx.date) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <EmptyState v-else title="No hay transacciones" description="Ajusta los filtros o crea una nueva." />
    </div>

    <!-- Load More -->
    <div v-if="transactions.length > 0" class="text-center py-4">
         <!-- Simple pagination or infinite scroll placeholder -->
         <span class="text-xs text-gray-400">Mostrando últimas 50</span>
    </div>

    <TransactionForm 
      v-if="showModal"
      :initial-type="initialType"
      :transaction="selectedTransaction"
      @close="closeModal"
      @success="handleSuccess"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useTransactions } from '../composables/useTransactions';
import { formatCurrency, formatDate } from '../utils/formatters';
import Button from '../components/shared/Button.vue';
import LoadingSpinner from '../components/shared/LoadingSpinner.vue';
import EmptyState from '../components/shared/EmptyState.vue';
import TransactionForm from '../components/transactions/TransactionForm.vue';

const { transactions, loading, fetchTransactions } = useTransactions();

const showModal = ref(false);
const initialType = ref('expense');
const selectedTransaction = ref(null);

const openModal = (type = 'expense') => {
  initialType.value = type;
  selectedTransaction.value = null;
  showModal.value = true;
};

const editTransaction = (tx) => {
  selectedTransaction.value = tx;
  initialType.value = tx.transaction_type;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedTransaction.value = null;
};

const handleSuccess = () => {
  closeModal();
  fetchTransactions({ limit: 50 });
};

onMounted(() => {
  fetchTransactions({ limit: 50 });
});
</script>
