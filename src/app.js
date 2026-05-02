// Module Imports
const express = require('express');
const productRoutes = require('./routes/product.routes');

// App Initialization & Middleware
const app = express();
app.use(express.json());

// Check Route
app.get('/', (req, res) => {
    try {
        return res.send('ok');
    } catch (error) {
        console.log('Error in Home:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
});

// Product Routes
app.use('/product', productRoutes);

module.exports = app;
