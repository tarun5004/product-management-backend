// Module Imports
const mongoose = require('mongoose');
const Product = require('../models/product.model');

const isMissing = (value) => value === undefined || value === null || value === '';

const isInvalidId = (id) => !mongoose.Types.ObjectId.isValid(id);

// Create Product
const createProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock } = req.body;

        if ([name, price, description, category, stock].some(isMissing)) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const newProduct = await Product.create({
            name,
            price,
            description,
            category,
            stock
        });

        return res.status(201).json({
            message: 'Product created successfully',
            product: newProduct
        });
    } catch (error) {
        console.log('Error in ProductCreate:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get All Products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        return res.status(200).json({
            message: 'Products fetched successfully',
            products
        });
    } catch (error) {
        console.log('Error in ProductGetAll:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get Single Product by ID
const getSingleProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (isInvalidId(id)) {
            return res.status(400).json({
                message: 'Invalid product id'
            });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product fetched successfully',
            product
        });
    } catch (error) {
        console.log('Error in ProductGetSingle:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update Product by ID
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description, category, stock } = req.body;

        if (isInvalidId(id)) {
            return res.status(400).json({
                message: 'Invalid product id'
            });
        }

        if ([name, price, description, category, stock].some(isMissing)) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, {
            name,
            price,
            description,
            category,
            stock
        }, { new: true, runValidators: true });

        if (!updatedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product updated successfully',
            product: updatedProduct
        });
    } catch (error) {
        console.log('Error in ProductUpdate:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete Product by ID
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (isInvalidId(id)) {
            return res.status(400).json({
                message: 'Invalid product id'
            });
        }

        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product deleted'
        });
    } catch (error) {
        console.log('Error in ProductDelete:', error.message);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
};
