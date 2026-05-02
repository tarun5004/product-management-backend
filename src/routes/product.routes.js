// Module Imports
const express = require('express');
const {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/product.controller');

// Router Initialization
const router = express.Router();

// Product Routes
router.post('/create', createProduct);
router.get('/all', getAllProducts);
router.get('/single/:id', getSingleProduct);
router.put('/update/:id', updateProduct);
router.delete('/delete/:id', deleteProduct);

module.exports = router;
