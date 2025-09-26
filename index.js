// backend/index.js

require('dotenv').config();

console.log('Clave secreta de Stripe:', process.env.STRIPE_SECRET_KEY);

const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const orderRoutes = require('./routes/orderRoutes');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Inicializa Stripe aquí, una sola vez.
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Conecta la base de datos
connectDB();

// 2. CONFIGURACIÓN DE CORS TEMPORAL (para el primer despliegue)
app.use(cors({
    origin: '*', // <--- Usamos comodín '*' para que Render funcione al inicio
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Usa tus rutas
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Pasa la instancia de Stripe a la ruta de pago
app.use('/api/payment', paymentRoutes(stripe)); 

// Inicia el servidor
app.listen(PORT, () => console.log(`Servidor iniciado en el puerto ${PORT}`));