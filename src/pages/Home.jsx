import React, { useState } from 'react';
import { menuItems, categories } from '../data/menu';
import { useCart } from '../context/CartContext';

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('burgers');
  const [quantity, setQuantity] = useState({});
  const { addToCart } = useCart();

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item) => {
    const qty = quantity[item.id] || 1;
    addToCart(item, qty);
    setQuantity(prev => ({ ...prev, [item.id]: 1 }));
  };

  const handleQuantityChange = (itemId, value) => {
    setQuantity(prev => ({ ...prev, [itemId]: Math.max(1, value) }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-primary-dim to-primary text-on-primary py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="font-headline text-5xl font-black uppercase mb-4">
            ¡Bienvenido a Costa Burger!
          </h2>
          <p className="font-body text-xl opacity-90">
            Las mejores hamburguesas de Coquimbo
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Categorías */}
        <div className="flex gap-3 overflow-x-auto pb-8 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 rounded-full font-headline font-black uppercase whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-on-primary shadow-lg'
                  : 'bg-surface-container-highest text-on-background hover:bg-surface-container-high'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined">{cat.icon}</span>
                {cat.name}
              </span>
            </button>
          ))}
        </div>

        {/* Grid de Productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="card hover:shadow-gold-hover transition-all"
            >
              {/* Imagen */}
              <div className="w-full h-48 bg-surface-variant rounded-lg mb-4 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=' + item.name;
                  }}
                />
              </div>

              {/* Contenido */}
              <h3 className="font-headline font-black text-lg uppercase mb-2">
                {item.name}
              </h3>
              <p className="font-body text-sm text-on-background opacity-80 mb-4">
                {item.description}
              </p>

              {/* Precio */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-headline text-2xl font-black text-primary">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* Cantidad y Botón */}
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity[item.id] || 1}
                  onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                  className="input-field w-16"
                />
                <button
                  onClick={() => handleAddToCart(item)}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
