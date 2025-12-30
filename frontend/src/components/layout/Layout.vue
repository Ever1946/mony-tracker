<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-0">
    <Navbar />
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <slot></slot>
      </div>
    </main>
  </div>
</template>

<script setup>
import Navbar from './Navbar.vue';
</script>
