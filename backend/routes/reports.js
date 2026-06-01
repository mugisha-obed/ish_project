// routes/reports.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
    const { timeframe } = req.query; // 'daily', 'weekly', or 'monthly'
    let dateFilter = '';

    if (timeframe === 'daily') {
        dateFilter = 'WHERE deliveryDate = CURDATE()';
    } else if (timeframe === 'weekly') {
        dateFilter = 'WHERE deliveryDate >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)';
    } else if (timeframe === 'monthly') {
        dateFilter = 'WHERE deliveryDate >= DATE_SUB(CURDATE(), INTERVAL 1 MONTH)';
    }

    try {
        // Core metrics calculations
        const [totalDeliveries] = await db.query(`SELECT COUNT(*) as count FROM deliveries ${dateFilter}`);
        const [totalQuantity] = await db.query(`SELECT SUM(quantityDelivered) as total FROM deliveries ${dateFilter}`);
        const [statusBreakdown] = await db.query(`SELECT deliveryStatus, COUNT(*) as count FROM deliveries ${dateFilter} GROUP BY deliveryStatus`);
        
        // Comprehensive itemized dataset output
        const [detailedRows] = await db.query(`
            SELECT d.deliveryCode, d.deliveryDate, d.quantityDelivered, d.deliveryStatus, s.supplierName, sh.shipmentNumber
            FROM deliveries d
            LEFT JOIN suppliers s ON d.supplierCode = s.supplierCode
            LEFT JOIN shipments sh ON d.shipmentNumber = sh.shipmentNumber
            ${dateFilter}
            ORDER BY d.deliveryDate DESC
        `);

        res.json({
            summary: {
                count: totalDeliveries[0].count,
                itemsMoved: totalQuantity[0].total || 0,
                statuses: statusBreakdown
            },
            data: detailedRows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;