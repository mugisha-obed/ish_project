const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Points to your mysql2/promise pooling setup file
const db = require('../config/db'); 

// ==========================================
// 1. SECURE USER REGISTRATION ENDPOINT (Async/Await)
// ==========================================
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password fields are required" });
    }

    try {
        // Check if the username is already taken
        const [existingUser] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: "Username is already taken" });
        }

        // Hash the incoming plain-text password safely using bcrypt
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Store the user record using the secure HASHED password string
        await db.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, hashedPassword]);

        return res.status(201).json({ message: "User registered successfully!" });

    } catch (error) {
        console.error("Backend Server Registration Error:", error);
        return res.status(500).json({ message: "Internal server error occurred during account creation" });
    }
});

// ==========================================
// 2. SECURE APPLICATION LOGIN ROUTE (.then / .catch)
// ==========================================
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password fields are required" });
    }

    const sql = "SELECT * FROM Users WHERE username = ?";
    
    // ✅ FIX: Removed callback syntax. Using clean Promise chain matching your db config
    db.query(sql, [username])
        .then(([result]) => {
            if (result.length === 0) {
                // Instantly drops to the .catch() block with status control attributes
                throw { status: 404, message: "User account not found" };
            }

            const user = result[0];

            // Verify password hashes match
            return bcrypt.compare(password, user.password)
                .then((isMatch) => {
                    if (!isMatch) {
                        throw { status: 401, message: "Incorrect password" };
                    }
                    return user; // Pass user profile data forward to JWT signer
                });
        })
        .then((user) => {
            // Sign validation token
            const token = jwt.sign(
                { id: user.id, username: user.username },
                process.env.JWT_SECRET || 'SUPPLYNET_SECRET_KEY_2026',
                { expiresIn: "1h" }
            );

            // Respond back to React frontend
            return res.status(200).json({
                message: "Login successful",
                token: token,
                username: user.username
            });
        })
        .catch((err) => {
            // Check if error is a planned restriction thrown by our code logic
            if (err.status && err.message) {
                return res.status(err.status).json({ message: err.message });
            }

            // Fallback tracking for database driver exceptions
            console.error("Login Runtime Process Exception:", err);
            return res.status(500).json({ message: "Password verification or database handling failure" });
        });
});

// ==========================================
// 3. PASSWORD RECOVERY OVERWRITE ENDPOINT (Async/Await)
// ==========================================
router.post('/recover-password', async (req, res) => {
    const { username, newPassword } = req.body;

    if (!username || !newPassword) {
        return res.status(400).json({ error: 'Username and new password fields are required' });
    }

    try {
        const [users] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
        
        if (users.length === 0) {
            return res.status(404).json({ error: 'No user profile matching that username was found' });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

        // Update database row safely with the new hash string
        await db.query('UPDATE Users SET password = ? WHERE username = ?', [hashedPassword, username]);

        return res.status(200).json({ message: 'Password updated and synchronized successfully!' });

    } catch (error) {
        console.error("Database Account Recovery Error Profile Execution:", error);
        return res.status(500).json({ error: 'Internal server database communication failure' });
    }
});

module.exports = router;