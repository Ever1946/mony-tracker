import express from 'express';
import { query, run, get } from '../db/connection.js';

const router = express.Router();

// GET all categories
router.get('/', async (req, res, next) => {
    try {
        const categories = await query('SELECT * FROM categories ORDER BY created_at ASC');
        res.json(categories);
    } catch (error) {
        next(error);
    }
});

// GET category by ID
router.get('/:id', async (req, res, next) => {
    try {
        const category = await get('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.json(category);
    } catch (error) {
        next(error);
    }
});

// POST create category
router.post('/', async (req, res, next) => {
    try {
        const { name, category_type, icon, color } = req.body;

        if (!name || !category_type) {
            return res.status(400).json({ error: 'Name and category_type are required' });
        }

        if (!['income', 'expense'].includes(category_type)) {
            return res.status(400).json({ error: 'Invalid category_type' });
        }

        const result = await run(
            'INSERT INTO categories (name, category_type, icon, color) VALUES (?, ?, ?, ?)',
            [name, category_type, icon || null, color || null]
        );

        const newCategory = await get('SELECT * FROM categories WHERE id = ?', [result.id]);
        res.status(201).json(newCategory);
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(409).json({ error: 'Category name already exists' });
        }
        next(error);
    }
});

// PUT update category
router.put('/:id', async (req, res, next) => {
    try {
        const { name, category_type, icon, color, is_default } = req.body;

        const existing = await get('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Category not found' });
        }

        // Safety check: Don't change type if it has transactions (optional but good practice, though not explicitly required, I'll stick to basic update)

        await run(
            `UPDATE categories SET 
        name = COALESCE(?, name),
        category_type = COALESCE(?, category_type),
        icon = COALESCE(?, icon),
        color = COALESCE(?, color),
        is_default = COALESCE(?, is_default)
      WHERE id = ?`,
            [name, category_type, icon, color, is_default, req.params.id]
        );

        const updated = await get('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// DELETE category
router.delete('/:id', async (req, res, next) => {
    try {
        // Check if category has transactions
        const txCount = await get(
            'SELECT COUNT(*) as count FROM transactions WHERE category_id = ?',
            [req.params.id]
        );

        if (txCount.count > 0) {
            return res.status(409).json({
                error: 'Cannot delete category with related transactions',
                transaction_count: txCount.count
            });
        }

        // prevent deleting default categories if logic existed, but schema has is_default. 
        // Generally safe to delete if unused.

        const result = await run('DELETE FROM categories WHERE id = ?', [req.params.id]);

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        next(error);
    }
});

export default router;
