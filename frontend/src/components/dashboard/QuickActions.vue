<template>
  <div class="grid grid-cols-2 gap-4">
    <button 
      @click="$emit('add-income')"
      class="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow active:bg-gray-50 group"
    >
      <div class="bg-green-100 p-2 rounded-full mr-3 text-green-600 group-hover:bg-green-200 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </div>
      <span class="font-medium text-gray-700">Ingreso</span>
    </button>
    <button 
      @click="$emit('add-expense')"
      class="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow active:bg-gray-50 group"
    >
      <div class="bg-red-100 p-2 rounded-full mr-3 text-red-600 group-hover:bg-red-200 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
        </svg>
      </div>
      <span class="font-medium text-gray-700">Gasto</span>
    </button>
  </div>
</template>

<script setup>
defineEmits(['add-income', 'add-expense']);
</script>
