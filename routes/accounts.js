import express from 'express';
import { query, run, get } from '../db/connection.js';

const router = express.Router();

// GET all accounts
router.get('/', async (req, res, next) => {
    try {
        const accounts = await query('SELECT * FROM accounts WHERE is_active = 1 ORDER BY created_at ASC');
        res.json(accounts);
    } catch (error) {
        next(error);
    }
});

// GET account by ID
router.get('/:id', async (req, res, next) => {
    try {
        const account = await get('SELECT * FROM accounts WHERE id = ?', [req.params.id]);
        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }
        res.json(account);
    } catch (error) {
        next(error);
    }
});

// POST create account
router.post('/', async (req, res, next) => {
    try {
        const { name, account_type, icon, color } = req.body;

        // Validation
        if (!name || !account_type) {
            return res.status(400).json({ error: 'Name and account_type are required' });
        }

        if (!['cash', 'bank', 'digital_wallet'].includes(account_type)) {
            return res.status(400).json({ error: 'Invalid account_type' });
        }

        const result = await run(
            'INSERT INTO accounts (name, account_type, icon, color) VALUES (?, ?, ?, ?)',
            [name, account_type, icon || null, color || null]
        );

        const newAccount = await get('SELECT * FROM accounts WHERE id = ?', [result.id]);
        res.status(201).json(newAccount);
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(409).json({ error: 'Account name already exists' });
        }
        next(error);
    }
});

// PUT update account
router.put('/:id', async (req, res, next) => {
    try {
        const { name, account_type, icon, color, is_active } = req.body;

        const existing = await get('SELECT * FROM accounts WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Account not found' });
        }

        await run(
            `UPDATE accounts SET 
        name = COALESCE(?, name),
        account_type = COALESCE(?, account_type),
        icon = COALESCE(?, icon),
        color = COALESCE(?, color),
        is_active = COALESCE(?, is_active)
      WHERE id = ?`,
            [name, account_type, icon, color, is_active, req.params.id]
        );

        const updated = await get('SELECT * FROM accounts WHERE id = ?', [req.params.id]);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// DELETE account
router.delete('/:id', async (req, res, next) => {
    try {
        // Check if account has transactions
        const txCount = await get(
            'SELECT COUNT(*) as count FROM transactions WHERE account_id = ?',
            [req.params.id]
        );

        if (txCount.count > 0) {
            return res.status(409).json({
                error: 'Cannot delete account with transactions',
                transaction_count: txCount.count
            });
        }

        const result = await run('DELETE FROM accounts WHERE id = ?', [req.params.id]);

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Account not found' });
        }

        res.json({ message: 'Account deleted successfully' });
    } catch (error) {
        next(error);
    }
});

export default router;
