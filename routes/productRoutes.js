const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getAdminProducts
} = require('../controllers/productController');

// Importa los middlewares de autenticación y autorización
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Obtener todos los productos (Acceso público)
// @route   GET /api/products
router.get('/', getProducts);

// @desc    Crear un nuevo producto (Acceso privado/Admin)
// @route   POST /api/products
router.post('/', protect, admin, createProduct);


// @desc    Actualizar un producto (Acceso privado/Admin)
// @route   PUT /api/products/:id
router.put('/:id', protect, admin, updateProduct);

// @desc    Eliminar un producto (Acceso privado/Admin)
// @route   DELETE /api/products/:id
router.delete('/:id', protect, admin, deleteProduct);

// Rutas de administración
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);
router.get('/admin', protect, admin, getAdminProducts);

// @desc    Obtener un solo producto (Acceso público)
// @route   GET /api/products/:id
router.get('/:id', getProductById);

// @desc    Obtener todos los productos (Acceso público)
// @route   GET /api/products
router.get('/', getProducts);

module.exports = router;