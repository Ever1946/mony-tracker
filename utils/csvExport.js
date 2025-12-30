import { formatCurrency } from './formatters.js';

export const generateCSV = (transactions) => {
    const headers = ['Fecha', 'Tipo', 'Categoría', 'Cuenta', 'Descripción', 'Monto (COP)'];

    // Calculate totals
    let totalIncome = 0;
    let totalExpense = 0;

    const rows = transactions.map(t => {
        if (t.transaction_type === 'income') totalIncome += t.amount;
        else totalExpense += t.amount;

        return [
            t.date,
            t.transaction_type === 'income' ? 'Ingreso' : 'Gasto',
            t.category_name, // Assuming joined query returns this
            t.account_name,  // Assuming joined query returns this
            `"${(t.description || '').replace(/"/g, '""')}"`, // Escape quotes
            t.amount.toFixed(2)
        ].join(',');
    });

    const csvContent = [
        headers.join(','),
        ...rows,
        '',
        `Total Ingresos,${totalIncome.toFixed(2)}`,
        `Total Gastos,${totalExpense.toFixed(2)}`,
        `Balance,${(totalIncome - totalExpense).toFixed(2)}`
    ].join('\n');

    return csvContent;
};
