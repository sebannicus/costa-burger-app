import React from 'react';
import { storeConfig } from '../data/menu';

export const Footer = () => {
  return (
    <footer className="bg-on-background text-on-primary mt-12 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h3 className="font-headline font-black uppercase mb-4 text-2xl">
              Costa Burger
            </h3>
            <p className="font-body text-sm opacity-90">
              Las mejores hamburguesas y complementos de Coquimbo. 100% frescas y deliciosas.
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-headline font-black uppercase mb-4">Contacto</h4>
            <ul className="font-body text-sm space-y-2 opacity-90">
              <li>📍 {storeConfig.address}</li>
              <li>📱 {storeConfig.phone}</li>
              <li>💬 WhatsApp: {storeConfig.whatsapp}</li>
              <li>📧 {storeConfig.email}</li>
            </ul>
          </div>

          {/* Horario */}
          <div>
            <h4 className="font-headline font-black uppercase mb-4">Horario</h4>
            <ul className="font-body text-sm space-y-2 opacity-90">
              <li>L-J: 11:00 - 22:00</li>
              <li>V-S: 11:00 - 00:00</li>
              <li>D: 12:00 - 22:00</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-on-primary border-opacity-20 pt-8 text-center">
          <p className="font-body text-sm opacity-80">
            © 2025 Costa Burger. Todos los derechos reservados.
          </p>
          <p className="font-body text-xs opacity-60 mt-2">
            Hecho con ❤️ por Gautama Digital
          </p>
        </div>
      </div>
    </footer>
  );
};
