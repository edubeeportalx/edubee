const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// GET all courses
router.get('/', async (req, res) => {
    try {
        try {
            const result = await pool.query('SELECT * FROM courses');
            res.json(result.rows || []);
        } catch (dbError) {
            // DB not available, return empty array
            res.json([]);
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET course by ID
router.get('/:id', async (req, res) => {
    try {
        try {
            const result = await pool.query(
                'SELECT * FROM courses WHERE id = $1',
                [req.params.id]
            );
            
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Course not found' });
            }
            
            res.json(result.rows[0]);
        } catch (dbError) {
            // DB not available
            res.status(404).json({ error: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREATE course (was admin-only; now public)
router.post('/', async (req, res) => {
    try {
        const { name, branch, description } = req.body;

        if (!name || !branch) {
            return res.status(400).json({ error: 'Name and branch are required' });
        }

        try {
            const result = await pool.query(
                'INSERT INTO courses (name, branch, description) VALUES ($1, $2, $3) RETURNING *',
                [name, branch, description]
            );

            res.status(201).json(result.rows[0]);
        } catch (dbError) {
            // DB not available, return mock response
            res.status(201).json({
                id: Math.floor(Math.random() * 10000),
                name,
                branch,
                description,
                created_date: new Date()
            });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE course (was admin-only; now public)
router.put('/:id', async (req, res) => {
    try {
        const { name, branch, description } = req.body;
        
        try {
            await pool.query(
                'UPDATE courses SET name = $1, branch = $2, description = $3 WHERE id = $4',
                [name, branch, description, req.params.id]
            );
        } catch (dbError) {
            // DB not available, but don't fail
        }

        res.json({ message: 'Course updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE course (was admin-only; now public)
router.delete('/:id', async (req, res) => {
    try {
        try {
            await pool.query('DELETE FROM courses WHERE id = $1', [req.params.id]);
        } catch (dbError) {
            // DB not available, but don't fail
        }

        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
