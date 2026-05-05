require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

console.log('DEBUG: DB_HOST from env:', process.env.DB_HOST);
console.log('DEBUG: DB_PORT from env:', process.env.DB_PORT);
console.log('DEBUG: DB_USER from env:', process.env.DB_USER);

const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'edubee_portal',
    port: process.env.DB_PORT || 5432,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    min: 2,
    max: 10
});

async function initializeDatabase() {
    const client = await pool.connect();
    try {
        console.log('Initializing database...');
        
        await client.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone VARCHAR(20),
                branch VARCHAR(100),
                role VARCHAR(50) DEFAULT 'student',
                status VARCHAR(50) DEFAULT 'active',
                email_verified BOOLEAN DEFAULT false,
                verification_token VARCHAR(255),
                registered_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                last_login TIMESTAMP NULL
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS courses (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                branch VARCHAR(100) NOT NULL,
                description TEXT,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS pdfs (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                course_id INT NOT NULL,
                subject VARCHAR(255),
                file_path VARCHAR(500),
                file_size INT,
                uploaded_by INT,
                s3_bucket_id INT,
                uploaded_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                download_count INT DEFAULT 0,
                FOREIGN KEY (course_id) REFERENCES courses(id),
                FOREIGN KEY (uploaded_by) REFERENCES users(id),
                FOREIGN KEY (s3_bucket_id) REFERENCES s3_buckets(id)
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS user_downloads (
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL,
                pdf_id INT NOT NULL,
                download_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (pdf_id) REFERENCES pdfs(id)
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS user_courses (
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL,
                course_id INT NOT NULL,
                enrolled_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE (user_id, course_id),
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (course_id) REFERENCES courses(id)
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS s3_buckets (
                id SERIAL PRIMARY KEY,
                bucket_name VARCHAR(255) UNIQUE NOT NULL,
                region VARCHAR(100) NOT NULL,
                aws_access_key_id VARCHAR(255),
                aws_secret_access_key VARCHAR(255),
                is_active BOOLEAN DEFAULT true,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS email_config (
                id SERIAL PRIMARY KEY,
                service VARCHAR(50) NOT NULL,
                email VARCHAR(255) NOT NULL,
                app_password VARCHAR(255) NOT NULL,
                smtp_host VARCHAR(255),
                smtp_port INT,
                is_active BOOLEAN DEFAULT true,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log('Database tables created/verified successfully!');
    } catch (error) {
        console.error('Database initialization error:', error);
    } finally {
        client.release();
    }
}

module.exports = {
    pool,
    initializeDatabase
};
