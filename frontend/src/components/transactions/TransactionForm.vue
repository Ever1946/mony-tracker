<template>
  <Modal @close="$emit('close')">
    <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
      <h3 class="text-lg font-medium text-gray-900 mb-4">
        {{ isEditing ? 'Editar' : 'Nueva' }} Transacción
      </h3>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Type Toggle -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
          <div class="flex space-x-2">
            <button
              type="button"
              @click="form.transaction_type = 'income'"
              :class="[
                'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
                form.transaction_type === 'income'
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              ]"
            >
              Ingreso
            </button>
            <button
              type="button"
              @click="form.transaction_type = 'expense'"
              :class="[
                'flex-1 py-2 px-4 rounded-lg font-medium transition-colors',
                form.transaction_type === 'expense'
                  ? 'bg-red-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              ]"
            >
              Gasto
            </button>
          </div>
        </div>

        <!-- Amount -->
        <div>
          <label for="amount" class="block text-sm font-medium text-gray-700 mb-1">
            Monto *
          </label>
          <div class="relative rounded-md shadow-sm">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span class="text-gray-500 sm:text-sm">$</span>
            </div>
            <input
              id="amount"
              v-model.number="form.amount"
              type="number"
              min="0"
              step="any"
              required
              class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md py-3 text-lg font-semibold"
              placeholder="0.00"
            />
            <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span class="text-gray-500 sm:text-sm">COP</span>
            </div>
          </div>
          <p v-if="errors.amount" class="mt-1 text-sm text-red-600">{{ errors.amount }}</p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <!-- Account -->
          <div>
            <label for="account" class="block text-sm font-medium text-gray-700 mb-1">
              Cuenta *
            </label>
            <select
              id="account"
              v-model="form.account_id"
              required
              class="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="" disabled>Seleccionar</option>
              <option v-for="account in accounts" :key="account.id" :value="account.id">
                {{ account.name }}
              </option>
            </select>
            <p v-if="errors.account_id" class="mt-1 text-sm text-red-600">{{ errors.account_id }}</p>
          </div>

          <!-- Category -->
          <div>
            <label for="category" class="block text-sm font-medium text-gray-700 mb-1">
              Categoría *
            </label>
            <select
              id="category"
              v-model="form.category_id"
              required
              class="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="" disabled>Seleccionar</option>
              <option v-for="category in filteredCategories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Date -->
        <div>
          <label for="date" class="block text-sm font-medium text-gray-700 mb-1">
            Fecha *
          </label>
          <input
            id="date"
            v-model="form.date"
            type="date"
            :max="getToday()"
            required
            class="block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border-gray-300 rounded-md py-2.5"
          />
        </div>

        <!-- Description -->
        <div>
          <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
            Descripción (Opcional)
          </label>
          <textarea
            id="description"
            v-model="form.description"
            rows="2"
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
            placeholder="Detalles..."
          ></textarea>
        </div>

        <!-- Actions -->
        <div class="flex space-x-3 pt-4">
          <button
            type="submit"
            :disabled="submitting"
            class="flex-1 bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-md transition-transform active:scale-95"
          >
            {{ submitting ? 'Guardando...' : 'Guardar' }}
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="flex-1 bg-white text-gray-700 border border-gray-300 py-3 px-4 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 font-medium"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  </Modal>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useAccounts } from '../../composables/useAccounts';
import { useCategories } from '../../composables/useCategories';
import { useTransactions } from '../../composables/useTransactions';
import { getToday } from '../../utils/formatters';
import Modal from '../shared/Modal.vue';

const props = defineProps({
  initialType: {
    type: String,
    default: 'expense',
    validator: (value) => ['income', 'expense'].includes(value)
  },
  transaction: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'success']);

const { accounts, fetchAccounts } = useAccounts();
const { categories, fetchCategories } = useCategories();
const { createTransaction, updateTransaction } = useTransactions();

const form = ref({
  transaction_type: props.initialType,
  amount: '',
  account_id: '',
  category_id: '',
  description: '',
  date: getToday()
});

const errors = ref({});
const submitting = ref(false);
const isEditing = computed(() => !!props.transaction);

const filteredCategories = computed(() => {
  return categories.value.filter(c => c.category_type === form.value.transaction_type);
});

// Reset category when switching type, but not on initial load if editing
watch(() => form.value.transaction_type, (newType, oldType) => {
  if (oldType && newType !== oldType) {
    if (!isEditing.value || (isEditing.value && newType !== props.transaction.transaction_type)) {
       form.value.category_id = '';
    }
  }
});

const validate = () => {
  errors.value = {};
  if (!form.value.amount || form.value.amount <= 0) {
    errors.value.amount = 'El monto debe ser mayor a 0';
  }
  if (!form.value.account_id) {
    errors.value.account_id = 'Selecciona una cuenta';
  }
  return Object.keys(errors.value).length === 0;
};

const handleSubmit = async () => {
  if (!validate()) return;

  submitting.value = true;
  try {
    if (isEditing.value) {
      await updateTransaction(props.transaction.id, form.value);
    } else {
      await createTransaction(form.value);
    }
    emit('success');
  } catch (error) {
    alert('Error: ' + error.message);
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  await Promise.all([
    fetchAccounts(),
    fetchCategories()
  ]);

  if (props.transaction) {
    form.value = { ...props.transaction };
  } else {
      // Set default account if available and creating new
      if (accounts.value.length > 0) {
          form.value.account_id = accounts.value[0].id;
      }
      form.value.transaction_type = props.initialType;
  }
});
</script>
