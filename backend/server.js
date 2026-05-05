const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const config = require('./config/config');

// No API route mounts for DB-backed features — static public site

const app = express();

// Middleware
app.use(cors(config.CORS));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve local PDFs placed in frontend/pdfs at /pdfs/<filename>
app.use('/pdfs', express.static(path.join(__dirname, '../frontend/pdfs')));

// Health check route
app.get('/health', (req, res) => {
    res.json({ status: 'API is running', timestamp: new Date() });
});

// API Routes
// removed API route mounts; only static site + pdf listing are served

// API: list all PDFs from frontend/pdfs for viewer (no download endpoint)
app.get('/api/pdfs/list', async (req, res) => {
    try {
        const pdfDir = path.join(__dirname, '../frontend/pdfs');
        const files = await fs.promises.readdir(pdfDir);
        const items = await Promise.all(files.map(async (file) => {
            const stat = await fs.promises.stat(path.join(pdfDir, file));
            return {
                filename: file,
                url: `/pdfs/${encodeURIComponent(file)}`,
                size: stat.size,
                modified: stat.mtime
            };
        }));
        res.json({ files: items });
    } catch (error) {
        console.error('Error listing PDFs:', error, error && error.stack);
        res.status(500).json({ error: (error && error.message) || String(error) || 'Unknown error' });
    }
});

// No database endpoints — this server serves the static frontend and PDF list only

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Not Found',
        message: 'The requested resource was not found'
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error',
        status: err.status || 500
    });
});

// Initialize Database and Start Server
async function startServer() {
    try {
        // Don't wait for database - start server immediately in demo mode
        console.log(`\n🚀 EduBee Portal API Server`);
        console.log(`📍 Running on http://localhost:${config.PORT}`);
        console.log(`🌍 Environment: ${config.NODE_ENV}`);
        console.log(`💾 Mode: DEMO (no database required)`);
        console.log(`\n📝 Demo Credentials:`);
        console.log(`   Student: student@example.com / password123`);
        console.log(`   Admin: admin@example.com / admin123\n`);
        
        app.listen(config.PORT);
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();

module.exports = app;
