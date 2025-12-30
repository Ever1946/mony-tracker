export const validateTransaction = (req, res, next) => {
    const { amount, category_id, account_id, date, transaction_type } = req.body;
    const errors = [];

    if (!amount || amount <= 0) errors.push('Monto inválido');
    if (!category_id) errors.push('Categoría es requerida');
    if (!account_id) errors.push('Cuenta es requerida');
    if (!date) errors.push('Fecha es requerida');
    if (!transaction_type || !['income', 'expense'].includes(transaction_type)) {
        errors.push('Tipo de transacción inválido');
    }

    if (errors.length > 0) {
        return res.status(400).json({ error: 'Validación fallida', details: errors });
    }

    next();
};
