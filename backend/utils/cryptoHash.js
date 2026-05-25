const crypto = require('crypto');

function generateSalt(length = 16) {
    return crypto.randomBytes(length).toString('hex');
}

function hashPassword(password, salt) {
    const combined = password + salt;
    return crypto.createHash('sha256').update(combined).digest('hex');
}

function verifyPassword(password, salt, storedHash) {
    const computedHash = hashPassword(password, salt);
    return computedHash === storedHash;
}

module.exports = { generateSalt, hashPassword, verifyPassword };