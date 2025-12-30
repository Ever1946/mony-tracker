import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';
import Accounts from '../views/Accounts.vue';
import Transactions from '../views/Transactions.vue';
import Reports from '../views/Reports.vue';

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: Dashboard,
        meta: { title: 'Panel' }
    },
    {
        path: '/accounts',
        name: 'Accounts',
        component: Accounts,
        meta: { title: 'Cuentas' }
    },
    {
        path: '/transactions',
        name: 'Transactions',
        component: Transactions,
        meta: { title: 'Transacciones' }
    },
    {
        path: '/reports',
        name: 'Reports',
        component: Reports,
        meta: { title: 'Reportes' }
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Set page title
router.beforeEach((to, from, next) => {
    document.title = `${to.meta.title} - Mony Tracker` || 'Mony Tracker';
    next();
});

export default router;
