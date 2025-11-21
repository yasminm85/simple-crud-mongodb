const express = require("express");
const router = express.Router();
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct} = require('../controllers/product.controller')

// route all product
router.get('/', getProducts);

// route product specific
router.get('/:id', getProduct);

// route new product
router.post('/', createProduct);

//route update product
router.put('/:id', updateProduct);

//route delete product
router.delete("/:id", deleteProduct);

module.exports = router;