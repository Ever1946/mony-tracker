<template>
  <button
    :class="[
      'inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
      variant === 'primary' ? 'text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500' :
      variant === 'secondary' ? 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50 focus:ring-indigo-500' :
      variant === 'danger' ? 'text-white bg-red-600 hover:bg-red-700 focus:ring-red-500' : ''
    ]"
    v-bind="$attrs"
  >
    <slot></slot>
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'danger'].includes(v)
  }
});
</script>
