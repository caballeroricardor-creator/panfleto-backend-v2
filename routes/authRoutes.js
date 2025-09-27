// backend/routes/authRoutes.js

const express = require('express');
const router = express.Router();
const { 
    registerUser, 
    loginUser, // <-- Descomentado para usar la función real
    getUserProfile, 
    updateUserProfile, 
    getUsers, 
    deleteUser
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

// Rutas para el login y registro (públicas)
router.post('/register', registerUser);

// RUTA DE LOGIN RESTAURADA
router.post('/login', loginUser); // <-- Usa la lógica del controlador

// Nueva ruta para obtener todos los usuarios (protegida y para administradores)
router.get('/admin', protect, admin, getUsers);

// Nueva ruta para eliminar un usuario (protegida y para administradores)
router.delete('/:id', protect, admin, deleteUser);

// Rutas para el perfil de usuario (protegidas)
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;