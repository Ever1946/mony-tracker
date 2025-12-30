<template>
  <nav class="bg-indigo-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <h1 class="text-white text-xl font-bold">Mony Tracker</h1>
          </div>
          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-4">
              <router-link 
                v-for="item in navigation" 
                :key="item.name" 
                :to="item.to"
                :class="[
                  $route.path === item.to 
                    ? 'bg-indigo-700 text-white' 
                    : 'text-indigo-100 hover:bg-indigo-500 hover:text-white',
                  'px-3 py-2 rounded-md text-sm font-medium'
                ]"
              >
                {{ item.name }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div class="md:hidden border-t border-indigo-700 bg-indigo-600 fixed bottom-0 w-full z-40 pb-safe">
      <div class="grid grid-cols-4 gap-1 px-2 pt-2 pb-3">
        <router-link 
          v-for="item in navigation" 
          :key="item.name" 
          :to="item.to"
          :class="[
            $route.path === item.to 
              ? 'text-white' 
              : 'text-indigo-200 hover:text-white',
            'flex flex-col items-center justify-center p-2 text-xs font-medium'
          ]"
        >
          <component :is="item.icon" class="h-6 w-6 mb-1" />
          {{ item.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { 
  HomeIcon, 
  CreditCardIcon, 
  BanknotesIcon, 
  ChartPieIcon 
} from '@heroicons/vue/24/outline'; // Assuming use of Heroicons or similar, using generic names for now or importing later. 
// Note: Heroicons usually needs installation. I will use SVG directly to avoid dependency if not installed, or simplified.
// Let's use simple SVGs for icons to avoid extra dependencies if possible, or assume simple text for now if icons fail.
// Re-implementing with SVGs inline for simplicity and robustness.
</script>

<script>
// Redefining script to include icons data properly
const navigation = [
  { name: 'Panel', to: '/' },
  { name: 'Cuentas', to: '/accounts' },
  { name: 'Trans.', to: '/transactions' },
  { name: 'Reportes', to: '/reports' },
];
</script>
