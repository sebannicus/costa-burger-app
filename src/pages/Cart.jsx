import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/menu';

export const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } = useCart();

  const total = getTotalPrice();
  const deliveryFee = total > 0 ? storeConfig.deliveryFee : 0;
  const finalTotal = total + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-9xl text-primary opacity-20 block mb-4">
            shopping_cart
          </span>
          <h2 className="font-headline text-3xl font-black uppercase mb-4">
            Carrito Vacío
          </h2>
          <p className="font-body text-on-background opacity-70 mb-8">
            ¡Agrega algunos items deliciosos!
          </p>
          <Link to="/" className="btn-primary inline-block">
            Volver al Menú
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-headline text-4xl font-black uppercase mb-8">Tu Carrito</h1>

        {/* Items */}
        <div className="bg-surface-container-highest rounded-lg p-6 mb-6">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="flex gap-4 pb-6 mb-6 border-b-2 border-on-background border-opacity-20 last:border-0"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-lg object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100';
                }}
              />

              <div className="flex-1">
                <h3 className="font-headline font-black uppercase mb-1">
                  {item.name}
                </h3>
                <p className="font-body text-sm opacity-80 mb-3">
                  {item.description}
                </p>
                <p className="font-headline font-black text-primary text-lg">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-error hover:opacity-70 transition-opacity"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2 py-1 bg-on-background bg-opacity-10 rounded hover:bg-opacity-20"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 bg-on-background bg-opacity-10 rounded hover:bg-opacity-20"
                  >
                    +
                  </button>
                </div>

                <p className="font-headline font-black">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen */}
        <div className="card bg-surface-container-highest mb-6">
          <div className="flex justify-between mb-4 pb-4 border-b-2 border-on-background border-opacity-20">
            <span className="font-body">Subtotal ({getTotalItems()} items):</span>
            <span className="font-headline font-black">${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-6 pb-4 border-b-2 border-on-background border-opacity-20">
            <span className="font-body">Delivery:</span>
            <span className="font-headline font-black">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-8">
            <span className="font-headline font-black text-lg">Total:</span>
            <span className="font-headline font-black text-2xl text-primary">
              ${finalTotal.toFixed(2)}
            </span>
          </div>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${storeConfig.whatsapp}?text=Hola!%20Quiero%20hacer%20un%20pedido%20por%20$${finalTotal.toFixed(2)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full block text-center flex items-center justify-center gap-2 mb-3"
          >
            <span className="material-symbols-outlined">whatsapp</span>
            Confirmar Pedido por WhatsApp
          </a>

          <Link to="/" className="btn-secondary w-full block text-center">
            Continuar Comprando
          </Link>
        </div>

        {/* Info */}
        <div className="bg-surface-container-low p-6 rounded-lg">
          <h3 className="font-headline font-black uppercase mb-3">Info de Entrega</h3>
          <p className="font-body text-sm opacity-80">
            📍 {storeConfig.address}<br/>
            ⏱️ Tiempo estimado: {storeConfig.deliveryTime}<br/>
            💰 Pedido mínimo: ${storeConfig.minOrder}
          </p>
        </div>
      </div>
    </div>
  );
};
