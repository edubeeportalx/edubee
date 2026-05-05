const nodemailer = require('nodemailer');
const { pool } = require('./database');

let transporter = null;

async function initializeEmailService() {
    try {
        const result = await pool.query('SELECT * FROM email_config WHERE is_active = true LIMIT 1');
        
        if (result.rows.length === 0) {
            console.log('⚠️ No email configuration found in database');
            return false;
        }

        const config = result.rows[0];
        
        transporter = nodemailer.createTransport({
            host: config.smtp_host,
            port: config.smtp_port,
            secure: config.smtp_port === 465,
            auth: {
                user: config.email,
                pass: config.app_password
            }
        });

        // Verify connection
        await transporter.verify();
        console.log('✅ Email service initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Email service initialization error:', error.message);
        return false;
    }
}

async function sendVerificationEmail(toEmail, verificationToken, userId) {
    if (!transporter) {
        const initialized = await initializeEmailService();
        if (!initialized) {
            throw new Error('Email service not available');
        }
    }

    const verificationLink = `http://localhost:8000/verify?token=${verificationToken}&userId=${userId}`;

    const mailOptions = {
        from: '"GATE Courses" <shambhavijatti18@gmail.com>',
        to: toEmail,
        subject: 'Email Verification - GATE Courses Portal',
        html: `
            <h2>Welcome to GATE Courses Portal!</h2>
            <p>Thank you for signing up. Please verify your email address by clicking the button below:</p>
            <a href="${verificationLink}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email
            </a>
            <p>Or copy and paste this link:</p>
            <p>${verificationLink}</p>
            <p>This link will expire in 24 hours.</p>
            <p>If you did not sign up for this account, please ignore this email.</p>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Verification email sent:', info.messageId);
        return true;
    } catch (error) {
        console.error('❌ Error sending verification email:', error.message);
        throw error;
    }
}

async function sendPasswordResetEmail(toEmail, resetToken, userId) {
    if (!transporter) {
        const initialized = await initializeEmailService();
        if (!initialized) {
            throw new Error('Email service not available');
        }
    }

    const resetLink = `http://localhost:8000/reset-password?token=${resetToken}&userId=${userId}`;

    const mailOptions = {
        from: '"GATE Courses" <shambhavijatti18@gmail.com>',
        to: toEmail,
        subject: 'Password Reset - GATE Courses Portal',
        html: `
            <h2>Password Reset Request</h2>
            <p>You requested to reset your password. Click the button below:</p>
            <a href="${resetLink}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
            </a>
            <p>This link will expire in 1 hour.</p>
            <p>If you did not request this, please ignore this email.</p>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Password reset email sent:', info.messageId);
        return true;
    } catch (error) {
        console.error('❌ Error sending password reset email:', error.message);
        throw error;
    }
}

module.exports = {
    initializeEmailService,
    sendVerificationEmail,
    sendPasswordResetEmail
};
