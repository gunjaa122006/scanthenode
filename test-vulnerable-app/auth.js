const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// VULNERABILITY: Weak JWT secret
const JWT_SECRET = 'secret123';

function generateToken(userId) {
    // VULNERABILITY: No expiration set
    return jwt.sign({ id: userId }, JWT_SECRET);
}

function hashPassword(password) {
    // VULNERABILITY: Using MD5 for password hashing
    return crypto.createHash('md5').update(password).digest('hex');
}

function verifyToken(token) {
    try {
        // VULNERABILITY: No algorithm specified, vulnerable to algorithm confusion
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null;
    }
}

// VULNERABILITY: Hardcoded admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

function isAdmin(username, password) {
    return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

module.exports = {
    generateToken,
    hashPassword,
    verifyToken,
    isAdmin
};
