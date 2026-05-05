const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// GET all PDFs
router.get('/', async (req, res) => {
    try {
        try {
            const result = await pool.query(`
                SELECT p.*, c.name as course_name, u.name as uploaded_by_name
                FROM pdfs p 
                LEFT JOIN courses c ON p.course_id = c.id
                LEFT JOIN users u ON p.uploaded_by = u.id
                ORDER BY p.uploaded_date DESC
            `);
            res.json({ pdfs: result.rows });
        } catch (dbError) {
            // Database not available, return empty array
            res.json({ pdfs: [] });
        }
    } catch (error) {
        console.error('Get PDFs error:', error);
        res.status(500).json({ error: error.message });
    }
});

// GET PDFs by course
router.get('/course/:courseId', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT p.*, u.name as uploaded_by_name FROM pdfs p LEFT JOIN users u ON p.uploaded_by = u.id WHERE p.course_id = $1 ORDER BY p.uploaded_date DESC',
            [req.params.courseId]
        );
        res.json({ pdfs: result.rows });
    } catch (error) {
        console.error('Get PDFs by course error:', error);
        res.status(500).json({ error: error.message });
    }
});

// GET PDF by ID
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT p.*, c.name as course_name FROM pdfs p LEFT JOIN courses c ON p.course_id = c.id WHERE p.id = $1',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'PDF not found' });
        }

        res.json({ pdf: result.rows[0] });
    } catch (error) {
        console.error('Get PDF error:', error);
        res.status(500).json({ error: error.message });
    }
});

// UPLOAD PDF (was admin-only; now public)
router.post('/upload', async (req, res) => {
    try {
        const { title, courseId, subject, filePath, fileSize, s3BucketId } = req.body;

        if (!title || !courseId) {
            return res.status(400).json({ error: 'Title and course ID are required' });
        }

        const uploadedBy = (req.user && req.user.id) ? req.user.id : null;

        const result = await pool.query(
            'INSERT INTO pdfs (title, course_id, subject, file_path, file_size, uploaded_by, s3_bucket_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [title, courseId, subject || null, filePath, fileSize || 0, uploadedBy, s3BucketId || null]
        );

        res.status(201).json({
            message: 'PDF uploaded successfully',
            pdf: result.rows[0]
        });
    } catch (error) {
        console.error('Upload PDF error:', error);
        res.status(500).json({ error: error.message });
    }
});

// UPDATE PDF (was admin-only; now public)
router.put('/:id', async (req, res) => {
    try {
        const { title, subject } = req.body;
        const result = await pool.query(
            'UPDATE pdfs SET title = $1, subject = $2, updated_date = NOW() WHERE id = $3 RETURNING *',
            [title || null, subject || null, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'PDF not found' });
        }

        res.json({ message: 'PDF updated successfully', pdf: result.rows[0] });
    } catch (error) {
        console.error('Update PDF error:', error);
        res.status(500).json({ error: error.message });
    }
});

// DELETE PDF (was admin-only; now public)
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM pdfs WHERE id = $1 RETURNING id', [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'PDF not found' });
        }

        res.json({ message: 'PDF deleted successfully' });
    } catch (error) {
        console.error('Delete PDF error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Record PDF download
router.post('/:id/download', async (req, res) => {
    try {
        // Record download if user provided
        const userId = (req.user && req.user.id) ? req.user.id : null;
        if (userId) {
            try {
                await pool.query(
                    'INSERT INTO user_downloads (user_id, pdf_id) VALUES ($1, $2)',
                    [userId, req.params.id]
                );
            } catch (e) {
                // ignore
            }
        }

        // Update download count
        try {
            await pool.query(
                'UPDATE pdfs SET download_count = COALESCE(download_count, 0) + 1 WHERE id = $1',
                [req.params.id]
            );
        } catch (e) {
            // ignore
        }

        res.json({ message: 'Download recorded' });
    } catch (error) {
        console.error('Download error:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
