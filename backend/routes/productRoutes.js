const express = require('express');
const router = express.Router();
const { getProducts, getProductById } = require('../controllers/productController');

// This route handles GET requests to /api/products
router.route('/').get(getProducts);

// This route handles GET requests to /api/products/:id
router.route('/:id').get(getProductById);
    
module.exports = router;