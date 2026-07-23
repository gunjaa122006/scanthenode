const express = require('express');
const mysql = require('mysql');
const cookieParser = require('cookie-parser');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(cookieParser());

// VULNERABILITY: Hardcoded credentials
const dbPassword = "SuperSecret123!";
const apiKey = "sk_live_1234567890abcdef";

// VULNERABILITY: Insecure database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'admin',
    password: 'password123',  // Hardcoded password
    database: 'users_db'
});

// VULNERABILITY: SQL Injection
app.get('/user', (req, res) => {
    const userId = req.query.id;
    const query = "SELECT * FROM users WHERE id = " + userId;  // SQL injection
    db.query(query, (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// VULNERABILITY: Command Injection
app.post('/ping', (req, res) => {
    const host = req.body.host;
    exec('ping -c 4 ' + host, (error, stdout, stderr) => {  // Command injection
        res.send(stdout);
    });
});

// VULNERABILITY: Path Traversal
app.get('/file', (req, res) => {
    const filename = req.query.name;
    fs.readFile('./files/' + filename, 'utf8', (err, data) => {  // Path traversal
        if (err) return res.status(404).send('File not found');
        res.send(data);
    });
});

// VULNERABILITY: XSS - Reflected
app.get('/search', (req, res) => {
    const searchTerm = req.query.q;
    res.send('<h1>Search results for: ' + searchTerm + '</h1>');  // XSS vulnerability
});

// VULNERABILITY: Insecure crypto
const crypto = require('crypto');
app.post('/hash', (req, res) => {
    const password = req.body.password;
    const hash = crypto.createHash('md5').update(password).digest('hex');  // Weak hash
    res.json({ hash: hash });
});

// VULNERABILITY: Eval usage
app.post('/calculate', (req, res) => {
    const expression = req.body.expr;
    const result = eval(expression);  // Dangerous eval
    res.json({ result: result });
});

// VULNERABILITY: Insecure random
app.get('/token', (req, res) => {
    const token = Math.random().toString(36);  // Insecure random
    res.json({ token: token });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
