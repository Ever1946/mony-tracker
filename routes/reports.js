import express from 'express';
import { query } from '../db/connection.js';
import { REPORT_QUERIES } from '../db/queries.js';
import { generateCSV } from '../utils/csvExport.js';

const router = express.Router();

// GET /summary
router.get('/summary', async (req, res, next) => {
    try {
        const { date_from, date_to } = req.query;

        // Default to current month if not specified
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

        const from = date_from || startOfMonth;
        const to = date_to || endOfMonth;

        // Totals
        const totals = await query(
            `SELECT 
        COALESCE(SUM(CASE WHEN transaction_type = 'income' THEN amount ELSE 0 END), 0) as total_income,
        COALESCE(SUM(CASE WHEN transaction_type = 'expense' THEN amount ELSE 0 END), 0) as total_expenses
       FROM transactions 
       WHERE date >= ? AND date <= ?`,
            [from, to]
        );

        // By Category
        const byCategory = await query(REPORT_QUERIES.SUMMARY_BY_CATEGORY, [from, to]);

        // By Account
        const byAccount = await query(REPORT_QUERIES.SUMMARY_BY_ACCOUNT, [from, to]);

        res.json({
            period: { from, to },
            summary: {
                income: totals[0].total_income,
                expenses: totals[0].total_expenses,
                balance: totals[0].total_income - totals[0].total_expenses
            },
            by_category: byCategory,
            by_account: byAccount
        });
    } catch (error) {
        next(error);
    }
});

// GET /export-csv
router.get('/export-csv', async (req, res, next) => {
    try {
        const { date_from, date_to } = req.query;

        let sql = `
      SELECT t.*, c.name as category_name, a.name as account_name 
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      JOIN accounts a ON t.account_id = a.id
      WHERE 1=1
    `;
        const params = [];

        if (date_from) {
            sql += ' AND t.date >= ?';
            params.push(date_from);
        }
        if (date_to) {
            sql += ' AND t.date <= ?';
            params.push(date_to);
        }

        sql += ' ORDER BY t.date DESC';

        const transactions = await query(sql, params);
        const csv = generateCSV(transactions);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename=transactions_${Date.now()}.csv`);
        res.send(csv);
    } catch (error) {
        next(error);
    }
});

export default router;
