// Common queries used across the application to ensure consistency for complex operations

export const ACCOUNT_QUERIES = {
    UPDATE_BALANCE: `
        UPDATE accounts 
        SET balance = (
            SELECT COALESCE(SUM(CASE WHEN transaction_type = 'income' THEN amount ELSE -amount END), 0)
            FROM transactions 
            WHERE account_id = ?
        )
        WHERE id = ?
    `
};

export const REPORT_QUERIES = {
    SUMMARY_BY_CATEGORY: `
        SELECT 
            c.name as category,
            c.category_type,
            c.color,
            SUM(t.amount) as total
        FROM transactions t
        JOIN categories c ON t.category_id = c.id
        WHERE t.date >= ? AND t.date <= ?
        GROUP BY c.id
        ORDER BY total DESC
    `,
    SUMMARY_BY_ACCOUNT: `
        SELECT 
            a.name as account,
            SUM(CASE WHEN t.transaction_type = 'income' THEN t.amount ELSE -t.amount END) as net_flow
        FROM transactions t
        JOIN accounts a ON t.account_id = a.id
        WHERE t.date >= ? AND t.date <= ?
        GROUP BY a.id
        ORDER BY net_flow DESC
    `
};
