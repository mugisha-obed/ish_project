// routes/suppliers.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// INSERT Supplier
router.post('/', async (req, res) => {
    const { supplierCode, supplierName, telephone, address, email } = req.body; // [cite: 118]
    try {
        await db.query(
            'INSERT INTO suppliers (supplierCode, supplierName, telephone, address, email) VALUES (?, ?, ?, ?, ?)',
            [supplierCode, supplierName, telephone, address, email]
        );
        res.status(201).json({ message: 'Supplier recorded successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Helper GET route to populate dropdown selections in the frontend
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT supplierCode, supplierName FROM suppliers');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;