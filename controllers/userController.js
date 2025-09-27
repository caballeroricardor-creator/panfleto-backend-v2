// userController.js

const asyncHandler = require('express-async-handler'); // <-- 1. AÑADIR ESTO
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// @desc      Registro de un nuevo usuario
// @route     POST /api/users/register
// @access    Public
const registerUser = asyncHandler(async (req, res) => { // <-- 2. ENVUELVE AQUÍ
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400).json({ message: 'Por favor, ingrese todos los campos' });
        return;
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400).json({ message: 'El usuario ya existe' });
        return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Datos de usuario inválidos' });
    }
}); // <-- CIERRA LA FUNCIÓN AQUÍ

// @desc      Autenticar un usuario y obtener un token
// @route     POST /api/users/login
// @access    Public
const loginUser = asyncHandler(async (req, res) => { // <-- 3. ENVUELVE AQUÍ
    const { email, password } = req.body;

    // Verificar si el email existe
    const user = await User.findOne({ email });

    // Si el usuario existe y la contraseña es correcta
    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas' }); 
    }
}); // <-- CIERRA LA FUNCIÓN AQUÍ

// @desc      Obtener el perfil del usuario
// @route     GET /api/users/profile
// @access    Private
const getUserProfile = (req, res) => {
  const user = {
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  };

  res.status(200).json(user);
};

// @desc      Actualizar el perfil del usuario
// @route     PUT /api/users/profile
// @access    Private
const updateUserProfile = asyncHandler(async (req, res) => { // <-- 4. ENVUELVE AQUÍ
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token: generateToken(updatedUser._id),
    });
  } else {
    res.status(404).json({ message: 'Usuario no encontrado' });
  }
}); // <-- CIERRA LA FUNCIÓN AQUÍ

// @desc      Obtener todos los usuarios (para administradores)
// @route     GET /api/users/admin
// @access    Private/Admin
const getUsers = asyncHandler(async (req, res) => { // <-- 5. ENVUELVE AQUÍ
    const users = await User.find({}).select('-password');
    res.status(200).json(users);
}); // <-- CIERRA LA FUNCIÓN AQUÍ

// @desc      Eliminar un usuario (para administradores)
// @route     DELETE /api/users/:id
// @access    Private/Admin
const deleteUser = asyncHandler(async (req, res) => { // <-- 6. ENVUELVE AQUÍ
    const user = await User.findById(req.params.id);

    if (!user) {
        // Lanza un error que asyncHandler atrapará
        res.status(404);
        throw new Error('Usuario no encontrado'); 
    }

    await User.deleteOne({ _id: user._id });

    res.json({ message: 'Usuario eliminado correctamente' });
}); // <-- CIERRA LA FUNCIÓN AQUÍ

// Generar JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    getUsers,
    deleteUser,
};