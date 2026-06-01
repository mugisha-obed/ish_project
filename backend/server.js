const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const authRoutes = require('./routes/auth.js');
const supplierRoutes = require('./routes/suppliers.js');
const shipmentRoutes = require('./routes/shipments.js');
const deliveryRoutes = require('./routes/deliveries.js');
const reportRoutes = require('./routes/reports.js');

dotenv.config();
const app = express();

// Application Global Request Pre-Processors
app.use(cors());
app.use(express.json());

// Application API Mounting Points
app.use('/api/auth', authRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api/deliveries', deliveryRoutes);
app.use('/api/reports', reportRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server performance monitored and running smoothly on port ${PORT}`);
});