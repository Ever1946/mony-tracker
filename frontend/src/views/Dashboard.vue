<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center px-2">
      <h1 class="text-2xl font-bold text-gray-900">Panel</h1>
      <div class="flex items-center space-x-2">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <span class="w-2 h-2 mr-1.5 bg-green-500 rounded-full animate-pulse"></span>
          Online
        </span>
      </div>
    </div>

    <!-- Balance Cards -->
    <BalanceCards 
      :total-balance="totalBalance"
      :monthly-income="monthlyIncome"
      :monthly-expenses="monthlyExpenses"
      :loading="loading"
    />

    <!-- Quick Actions -->
    <QuickActions @add-income="openTransactionModal('income')" @add-expense="openTransactionModal('expense')" />

    <!-- Recent Transactions -->
    <RecentTransactions :transactions="recentTransactions" :loading="loading" @refresh="fetchData" />

    <!-- Transaction Modal -->
    <TransactionForm 
      v-if="showTransactionModal"
      :initial-type="transactionType"
      @close="closeTransactionModal"
      @success="handleTransactionSuccess"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAccounts } from '../composables/useAccounts';
import { useTransactions } from '../composables/useTransactions';
import BalanceCards from '../components/dashboard/BalanceCards.vue';
import QuickActions from '../components/dashboard/QuickActions.vue';
import RecentTransactions from '../components/dashboard/RecentTransactions.vue';
import TransactionForm from '../components/transactions/TransactionForm.vue';

const { accounts, totalBalance, fetchAccounts } = useAccounts();
const { transactions, fetchTransactions } = useTransactions();

const loading = ref(false);
const showTransactionModal = ref(false);
const transactionType = ref('expense');

const recentTransactions = computed(() => {
  return transactions.value.slice(0, 10);
});

const monthlyIncome = computed(() => {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  // Client side calculation for reactivity, could also use reports API
  return transactions.value
    .filter(t => t.transaction_type === 'income' && new Date(t.date) >= firstDay)
    .reduce((sum, t) => sum + t.amount, 0);
});

const monthlyExpenses = computed(() => {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  return transactions.value
    .filter(t => t.transaction_type === 'expense' && new Date(t.date) >= firstDay)
    .reduce((sum, t) => sum + t.amount, 0);
});

const fetchData = async () => {
  loading.value = true;
  try {
    await Promise.all([
      fetchAccounts(),
      fetchTransactions({ limit: 50 }) // Fetch enough for client-side monthly calc approximation
    ]);
  } catch (error) {
    console.error('Error loading dashboard:', error);
  } finally {
    loading.value = false;
  }
};

const openTransactionModal = (type) => {
  transactionType.value = type;
  showTransactionModal.value = true;
};

const closeTransactionModal = () => {
  showTransactionModal.value = false;
};

const handleTransactionSuccess = () => {
  closeTransactionModal();
  fetchData(); // Refresh data to update balances
};

onMounted(() => {
  fetchData();
});
</script>
