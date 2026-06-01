// routes/shipments.js
const express =require("express")
const router = express.Router();
const db = require('../config/db');

// INSERT Shipment
router.post('/', async (req, res) => {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination } = req.body; // [cite: 119]
    try {
        await db.query(
            'INSERT INTO shipments (shipmentNumber, shipmentDate, shipmentStatus, destination) VALUES (?, ?, ?, ?)',
            [shipmentNumber, shipmentDate, shipmentStatus, destination]
        );
        res.status(201).json({ message: 'Shipment recorded successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Helper GET route to populate dropdown selections in the frontend
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT shipmentNumber, destination FROM shipments');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;