import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Header = () => {
  const { getTotalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-primary text-on-primary shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined filled text-3xl">fastfood</span>
          <h1 className="font-headline text-2xl font-black uppercase tracking-tight">
            Costa Burger
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:opacity-80 transition-opacity font-body font-bold">
            Menú
          </Link>
          <Link to="/about" className="hover:opacity-80 transition-opacity font-body font-bold">
            Nosotros
          </Link>
        </nav>

        <Link
          to="/cart"
          className="relative p-3 hover:bg-primary-dim rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined filled text-2xl">shopping_cart</span>
          {getTotalItems() > 0 && (
            <span className="absolute top-0 right-0 bg-error text-on-error w-6 h-6 rounded-full flex items-center justify-center text-xs font-black">
              {getTotalItems()}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};
