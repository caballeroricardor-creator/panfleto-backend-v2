// backend/routes/userRoutes.js

const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  // loginUser, // COMENTADO para la prueba de fuego
  getUserProfile, 
  updateUserProfile, 
  getUsers, 
  deleteUser
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

// Rutas para el login y registro (públicas)
router.post('/register', registerUser);

// RUTA DE PRUEBA DE FUEGO TEMPORAL
router.post('/login', (req, res) => {
    // Si ves este mensaje en la consola, la ruta finalmente funciona en Render.
    res.status(200).json({ message: 'Login de prueba exitoso en Render' });
});

// Nueva ruta para obtener todos los usuarios (protegida y para administradores)
router.get('/admin', protect, admin, getUsers);

// Nueva ruta para eliminar un usuario (protegida y para administradores)
router.delete('/:id', protect, admin, deleteUser);

// Rutas para el perfil de usuario (protegidas)
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;