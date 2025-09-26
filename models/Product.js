// models/Product.js
const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'El usuario es obligatorio'],
      ref: 'User', // Referencia al modelo de Usuario (el vendedor)
    },
    name: {
      type: String,
      required: [true, 'Por favor, ingrese el nombre del afiche'],
    },
    image: {
      type: String, // Guardaremos la URL de la imagen
      required: [true, 'La imagen es obligatoria'],
    },
    description: {
      type: String,
      required: [true, 'Por favor, ingrese una descripción'],
    },
    price: {
      type: Number,
      required: [true, 'Por favor, ingrese el precio'],
      default: 0,
    },
    category: {
            type: String,
            required: true,
        },
    countInStock: {
      type: Number,
      required: [true, 'La cantidad en stock es obligatoria'],
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;