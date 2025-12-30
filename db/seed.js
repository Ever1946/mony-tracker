import { initializeDatabase, run, query } from './connection.js';

async function seed() {
    try {
        // Initialize schema
        await initializeDatabase();

        // Check if already seeded
        const accounts = await query('SELECT COUNT(*) as count FROM accounts');
        if (accounts[0].count > 0) {
            console.log('Database already seeded');
            return;
        }

        console.log('Seeding database...');

        // Default accounts
        await run(`INSERT INTO accounts (name, account_type, icon, color) VALUES 
      ('Efectivo', 'cash', 'bi-cash', '#10b981'),
      ('Banco', 'bank', 'bi-bank', '#3b82f6'),
      ('Billetera Digital', 'digital_wallet', 'bi-wallet2', '#8b5cf6')`
        );

        // Default categories - Income
        await run(`INSERT INTO categories (name, category_type, icon, color, is_default) VALUES 
      ('Salario', 'income', 'bi-cash-coin', '#22c55e', 1),
      ('Freelance', 'income', 'bi-laptop', '#84cc16', 1),
      ('Inversiones', 'income', 'bi-graph-up-arrow', '#10b981', 1)`
        );

        // Default categories - Expense
        await run(`INSERT INTO categories (name, category_type, icon, color, is_default) VALUES 
      ('Comida', 'expense', 'bi-basket', '#ef4444', 1),
      ('Transporte', 'expense', 'bi-car-front', '#f97316', 1),
      ('Entretenimiento', 'expense', 'bi-film', '#ec4899', 1),
      ('Servicios', 'expense', 'bi-lightning-charge', '#eab308', 1),
      ('Compras', 'expense', 'bi-bag', '#8b5cf6', 1),
      ('Salud', 'expense', 'bi-heart-pulse', '#06b6d4', 1)`
        );

        console.log('✅ Database seeded successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
