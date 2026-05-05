require('dotenv').config();

const config = {
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    
    // Database Configuration (Amazon RDS)
    DATABASE: {
        HOST: process.env.DB_HOST || 'localhost',
        USER: process.env.DB_USER || 'root',
        PASSWORD: process.env.DB_PASSWORD || '',
        NAME: process.env.DB_NAME || 'edubee_portal',
        PORT: process.env.DB_PORT || 3306
    },
    
    // JWT Configuration
    JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
    
    // File Upload Configuration
    UPLOAD: {
        MAX_SIZE: 50 * 1024 * 1024, // 50MB
        ALLOWED_TYPES: ['application/pdf'],
        UPLOAD_PATH: process.env.UPLOAD_PATH || './uploads'
    },
    
    // CORS Configuration
    CORS: {
        ORIGIN: process.env.CORS_ORIGIN || '*',
        CREDENTIALS: process.env.CORS_CREDENTIALS || true
    },
    
    // Email Configuration (optional)
    EMAIL: {
        SERVICE: process.env.EMAIL_SERVICE || 'gmail',
        EMAIL: process.env.EMAIL_USER || '',
        PASSWORD: process.env.EMAIL_PASSWORD || ''
    }
};

module.exports = config;
