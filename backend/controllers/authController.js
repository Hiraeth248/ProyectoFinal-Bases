const db = require('../config/db');
const { generateSalt, hashPassword, verifyPassword } = require('../utils/cryptoHash');

exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const salt = generateSalt();
        const passwordHash = hashPassword(password, salt);

        const query = 'INSERT INTO users (username, email, password_hash, salt) VALUES (?, ?, ?, ?)';
        const [result] = await db.execute(query, [username, email, passwordHash, salt]);

        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Username or email already exists' });
        }
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        const query = 'SELECT id, username, password_hash, salt FROM users WHERE username = ? OR email = ?';
        const [results] = await db.execute(query, [username, username]);

        if (results.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = results[0];
        const isValid = verifyPassword(password, user.salt, user.password_hash);

        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({
            message: 'Login successful',
            userId: user.id,
            username: user.username
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};