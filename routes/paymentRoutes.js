// backend/routes/paymentRoutes.js

const express = require('express');
const router = express.Router();

// Cambia la exportación para que sea una función que reciba 'stripe'
module.exports = (stripe) => {
  router.post('/create-payment-intent', async (req, res) => {
    try {
      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "El monto del pago debe ser positivo." });
      }
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount,
        currency: 'mxn',
      });

      res.status(201).json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      console.error('Error al crear el Payment Intent:', error);
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};