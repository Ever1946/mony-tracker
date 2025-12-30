<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center px-2">
      <h1 class="text-2xl font-bold text-gray-900">Cuentas</h1>
      <Button @click="showCreateModal = true">Nueva Cuenta</Button>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" />

    <!-- Error State -->
    <div v-else-if="error" class="bg-red-50 p-4 rounded-md text-red-700">
      {{ error }}
    </div>

    <!-- Empty State -->
    <EmptyState
      v-else-if="accounts.length === 0"
      title="No tienes cuentas registradas"
      description="Crea una cuenta para comenzar a registrar tus finanzas."
    >
      <template #action>
        <Button @click="showCreateModal = true">Crear Cuenta</Button>
      </template>
    </EmptyState>

    <!-- Accounts Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="account in accounts" 
        :key="account.id" 
        class="bg-white overflow-hidden rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer relative group"
        @click="editAccount(account)"
      >
        <div class="px-5 py-5">
           <div class="flex items-center justify-between">
             <div class="flex items-center">
                <div 
                  class="flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white text-lg font-bold"
                  :style="{ backgroundColor: account.color || '#3b82f6' }"
                >
                  <i :class="account.icon" class="not-italic">{{ account.name.charAt(0) }}</i>
                </div>
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">{{ account.name }}</h3>
                  <p class="text-sm text-gray-500 capitalize">{{ account.account_type.replace('_', ' ') }}</p>
                </div>
             </div>
             <!-- Menu dots or edit icon could go here -->
           </div>
           <div class="mt-4">
             <p class="text-2xl font-bold text-gray-900">{{ formatCurrency(account.balance) }}</p>
           </div>
        </div>
        
        <!-- Hover actions -->
         <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span class="text-xs text-gray-400">Editar</span>
         </div>
      </div>
    </div>

    <!-- Account Modal -->
    <Modal v-if="showCreateModal || editingAccount" @close="closeModal">
      <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          {{ editingAccount ? 'Editar Cuenta' : 'Nueva Cuenta' }}
        </h3>
        
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input 
              v-model="form.name" 
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
            <select 
              v-model="form.account_type" 
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="cash">Efectivo</option>
              <option value="bank">Banco</option>
              <option value="digital_wallet">Billetera Digital</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Color</label>
            <input 
              v-model="form.color" 
              type="color" 
              class="h-10 w-full p-1 border border-gray-300 rounded-md cursor-pointer"
            >
          </div>

          <div class="flex space-x-3 pt-4">
            <Button type="submit" :disabled="submitting" class="w-full">
              {{ submitting ? 'Guardando...' : 'Guardar' }}
            </Button>
            <Button v-if="editingAccount" variant="danger" type="button" @click="handleDelete" class="w-full">
               Eliminar
            </Button>
             <Button variant="secondary" type="button" @click="closeModal" class="w-full">
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAccounts } from '../composables/useAccounts';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/shared/Button.vue';
import Modal from '../components/shared/Modal.vue';
import LoadingSpinner from '../components/shared/LoadingSpinner.vue';
import EmptyState from '../components/shared/EmptyState.vue';

const { accounts, loading, error, fetchAccounts, createAccount, updateAccount, deleteAccount } = useAccounts();

const showCreateModal = ref(false);
const editingAccount = ref(null);
const submitting = ref(false);

const form = ref({
  name: '',
  account_type: 'cash',
  color: '#3b82f6',
  icon: 'bi-wallet'
});

const resetForm = () => {
  form.value = {
    name: '',
    account_type: 'cash',
    color: '#3b82f6',
    icon: 'bi-wallet'
  };
};

const closeModal = () => {
  showCreateModal.value = false;
  editingAccount.value = null;
  resetForm();
};

const editAccount = (account) => {
  editingAccount.value = account;
  form.value = { ...account };
};

const handleSubmit = async () => {
  submitting.value = true;
  try {
    if (editingAccount.value) {
      await updateAccount(editingAccount.value.id, form.value);
    } else {
      await createAccount(form.value);
    }
    closeModal();
  } catch (err) {
    alert(err.message);
  } finally {
    submitting.value = false;
  }
};

const handleDelete = async () => {
  if (!confirm('¿Estás seguro de eliminar esta cuenta?')) return;
  
  try {
    await deleteAccount(editingAccount.value.id);
    closeModal();
  } catch (err) {
     alert('No se puede eliminar: ' + err.message);
  }
};

onMounted(() => {
  fetchAccounts();
});
</script>
