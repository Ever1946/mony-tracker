import express from 'express';
import { query, run, get } from '../db/connection.js';
import { ACCOUNT_QUERIES } from '../db/queries.js';
import { validateTransaction } from '../middleware/validation.js';

const router = express.Router();

// Helper to update account balance given an account ID
async function updateAccountBalance(accountId) {
    if (!accountId) return;
    await run(ACCOUNT_QUERIES.UPDATE_BALANCE, [accountId, accountId]);
}

// GET transactions with filters
router.get('/', async (req, res, next) => {
    try {
        const { account_id, category_id, date_from, date_to, limit = 50, offset = 0 } = req.query;

        let sql = `
      SELECT t.*, c.name as category_name, c.color as category_color, c.icon as category_icon, 
             a.name as account_name, a.icon as account_icon 
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      JOIN accounts a ON t.account_id = a.id
      WHERE 1=1
    `;
        const params = [];

        if (account_id) {
            sql += ' AND t.account_id = ?';
            params.push(account_id);
        }
        if (category_id) {
            sql += ' AND t.category_id = ?';
            params.push(category_id);
        }
        if (date_from) {
            sql += ' AND t.date >= ?';
            params.push(date_from);
        }
        if (date_to) {
            sql += ' AND t.date <= ?';
            params.push(date_to);
        }

        sql += ' ORDER BY t.date DESC, t.created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);

        const transactions = await query(sql, params);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
});

// GET transaction by ID
router.get('/:id', async (req, res, next) => {
    try {
        const transaction = await get(
            `SELECT t.*, c.name as category_name, a.name as account_name 
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       JOIN accounts a ON t.account_id = a.id
       WHERE t.id = ?`,
            [req.params.id]
        );

        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }
        res.json(transaction);
    } catch (error) {
        next(error);
    }
});

// POST create transaction
router.post('/', validateTransaction, async (req, res, next) => {
    try {
        const { transaction_type, amount, category_id, account_id, description, date } = req.body;

        const result = await run(
            `INSERT INTO transactions (transaction_type, amount, category_id, account_id, description, date)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [transaction_type, amount, category_id, account_id, description, date]
        );

        // Update balance
        await updateAccountBalance(account_id);

        const newTransaction = await get('SELECT * FROM transactions WHERE id = ?', [result.id]);
        res.status(201).json(newTransaction);
    } catch (error) {
        next(error);
    }
});

// PUT update transaction
router.put('/:id', validateTransaction, async (req, res, next) => {
    try {
        const { transaction_type, amount, category_id, account_id, description, date } = req.body;
        const { id } = req.params;

        // Get old transaction to check if account changed
        const oldTransaction = await get('SELECT account_id FROM transactions WHERE id = ?', [id]);
        if (!oldTransaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        await run(
            `UPDATE transactions SET 
        transaction_type = ?, amount = ?, category_id = ?, account_id = ?, description = ?, date = ?
       WHERE id = ?`,
            [transaction_type, amount, category_id, account_id, description, date, id]
        );

        // Update balance for current account
        await updateAccountBalance(account_id);

        // If account changed, update balance for old account too
        if (oldTransaction.account_id !== account_id) {
            await updateAccountBalance(oldTransaction.account_id);
        }

        const updated = await get('SELECT * FROM transactions WHERE id = ?', [id]);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// DELETE transaction
router.delete('/:id', async (req, res, next) => {
    try {
        const transaction = await get('SELECT account_id FROM transactions WHERE id = ?', [req.params.id]);
        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        await run('DELETE FROM transactions WHERE id = ?', [req.params.id]);

        // Update balance
        await updateAccountBalance(transaction.account_id);

        res.json({ message: 'Transaction deleted' });
    } catch (error) {
        next(error);
    }
});

export default router;
