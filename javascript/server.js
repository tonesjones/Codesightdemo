const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
const db = new sqlite3.Database('users.db');

// Hardcoded secrets - will flag as vulnerability
const API_KEY = "sk_test_123456789abcdefghijklmnop";
const DATABASE_PASSWORD = "prod_db_pass_2024";
const JWT_SECRET = "super_secret_jwt_key_12345";
const STRIPE_KEY = "sk_live_51234567890abcdefghijklm";

app.use(bodyParser.json());

// SQL Injection vulnerability - user_id not parameterized
app.get('/api/user/:id', (req, res) => {
    const userId = req.params.id;

    // SQL Injection - directly using user input in query
    const query = `SELECT id, name, email, phone FROM users WHERE id = ${userId}`;

    db.get(query, (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(row);
    });
});

// XSS vulnerability - user input rendered without escaping
app.get('/api/search', (req, res) => {
    const searchTerm = req.query.q;

    // XSS vulnerability - directly embedding user input in HTML response
    const htmlResponse = `<html><body><h1>Search Results for: ${searchTerm}</h1></body></html>`;

    res.send(htmlResponse);
});

// Command Injection vulnerability
app.post('/api/user/:id/email-notify', (req, res) => {
    const userId = req.params.id;
    const userEmail = req.body.email;

    // Command Injection - directly passing user input to shell command
    const { exec } = require('child_process');
    const command = `mail -s "Notification" ${userEmail} < /tmp/message.txt`;

    exec(command, (err, stdout, stderr) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, message: 'Email sent' });
    });
});

// Path Traversal vulnerability
app.get('/api/file', (req, res) => {
    const fs = require('fs');
    const filename = req.query.name;

    // Path Traversal - user can access arbitrary files
    const filePath = `/app/uploads/${filename}`;

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.send(data);
    });
});

// Sensitive data exposure - returning secrets
app.get('/api/config', (req, res) => {
    res.json({
        api_key: API_KEY,
        db_password: DATABASE_PASSWORD,
        jwt_secret: JWT_SECRET,
        stripe_key: STRIPE_KEY
    });
});

// Credentials in environment variables
app.get('/api/env', (req, res) => {
    res.json({
        NODE_ENV: process.env.NODE_ENV,
        DATABASE_URL: process.env.DATABASE_URL || "mongodb://localhost:27017/app",
        SECRET_KEY: process.env.SECRET_KEY || "default_secret_key"
    });
});

// Insecure Deserialization vulnerability
app.post('/api/deserialize', (req, res) => {
    const serializedData = req.body.data;

    // Insecure deserialization using eval
    const unsafeEval = (data) => {
        return eval(data);
    };

    try {
        const result = unsafeEval(serializedData);
        res.json({ success: true, data: result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CORS Misconfiguration vulnerability
app.use((req, res, next) => {
    // Allows any origin - wildcard CORS
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    next();
});

// Weak Password Hashing - storing plaintext passwords
app.post('/api/register', (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // Weakness: passwords stored in plaintext
    const query = `INSERT INTO users (username, password) VALUES ('${username}', '${password}')`;

    db.run(query, (err) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, message: 'User registered' });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
