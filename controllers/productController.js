// backend/controllers/productController.js
const Product = require('../models/Product');
const asyncHandler = require('express-async-handler');

// @desc    Crear un nuevo producto
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
    // Agrega 'category' a la desestructuración
    const { name, image, description, price, countInStock, category } = req.body;

    const product = new Product({
        user: req.user._id,
        name,
        image,
        description,
        price,
        countInStock,
        category, 
        rating: 0,
        numReviews: 0
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Obtener todos los productos (Acceso público)
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({});
    res.json(products);
});

// @desc    Obtener un solo producto (Acceso público)
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Producto no encontrado');
    }
});

// @desc    Obtener todos los productos para el panel de administración
// @route   GET /api/products/admin
// @access  Private/Admin
const getAdminProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({});
    res.json(products);
});

// @desc    Actualizar un producto
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
    // Agrega 'category' a la desestructuración
    const { name, image, description, price, countInStock, category } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name || product.name;
        product.image = image || product.image;
        product.description = description || product.description;
        product.price = price || product.price;
        product.countInStock = countInStock || product.countInStock;
        // Agrega el fallback para evitar que la categoría se borre si el campo está vacío
        product.category = category || product.category;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Producto no encontrado');
    }
});

// @desc    Eliminar un producto
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.deleteOne();
        res.json({ message: 'Producto eliminado' });
    } else {
        res.status(404);
        throw new Error('Producto no encontrado');
    }
});

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getAdminProducts
};