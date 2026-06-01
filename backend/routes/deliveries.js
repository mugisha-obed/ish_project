// routes/deliveries.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 1. CREATE (Insert)
router.post('/', async (req, res) => {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, supplierCode, shipmentNumber } = req.body; // [cite: 120]
    try {
        await db.query(
            'INSERT INTO deliveries (deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, supplierCode, shipmentNumber) VALUES (?, ?, ?, ?, ?, ?)',
            [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, supplierCode, shipmentNumber]
        );
        res.status(201).json({ message: 'Delivery recorded successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. RETRIEVE (Get All with Joins for clear UI context)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT d.*, s.supplierName, sh.destination 
            FROM deliveries d
            LEFT JOIN suppliers s ON d.supplierCode = s.supplierCode
            LEFT JOIN shipments sh ON d.shipmentNumber = sh.shipmentNumber
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. UPDATE
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { deliveryDate, quantityDelivered, deliveryStatus, supplierCode, shipmentNumber } = req.body;
    try {
        await db.query(
            'UPDATE deliveries SET deliveryDate=?, quantityDelivered=?, deliveryStatus=?, supplierCode=?, shipmentNumber=? WHERE deliveryCode=?',
            [deliveryDate, quantityDelivered, deliveryStatus, supplierCode, shipmentNumber, id]
        );
        res.json({ message: 'Delivery updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. DELETE
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM deliveries WHERE deliveryCode = ?', [id]);
        res.json({ message: 'Delivery deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;