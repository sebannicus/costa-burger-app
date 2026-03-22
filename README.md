# 🍔 Costa Burger - App de Pedidos

Aplicación web para ordenar hamburguesas online con carrito de compras e integración con WhatsApp.

## ✨ Características

- 📱 Diseño responsive (mobile first)
- 🎨 Interfaz cómic/graffiti atractiva con colores vibrantes
- 🛒 Carrito de compras funcional
- 💬 Integración WhatsApp para confirmar pedidos
- 📋 Categorías de menú (Burgers, Complementos, Bebidas, Extras)
- 🖼️ Sistema de imágenes editable
- 💰 Cálculo automático de totales + envío
- ⚡ Rápida (Vite + React)

## 🚀 Quick Start

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en desarrollo
```bash
npm run dev
```

Se abrirá automáticamente en `http://localhost:3000`

### 3. Build para producción
```bash
npm run build
npm run preview
```

## 📁 Estructura

```
costa-burger-app/
├── src/
│   ├── App.jsx           # Rutas principales
│   ├── main.jsx          # Punto de entrada
│   ├── index.css         # Estilos globales
│   ├── components/       # Componentes React
│   ├── pages/            # Páginas principales
│   ├── context/          # Estado global (carrito)
│   └── data/
│       └── menu.js       # 🎯 Menú editable
├── public/
│   └── images/           # Fotos de productos
├── index.html
├── tailwind.config.js    # Configuración de estilos
├── vite.config.js        # Configuración de build
└── INSTRUCCIONES.md      # Guía completa de edición
```

## 📝 Editar Menú, Precios e Imágenes

**Ver `INSTRUCCIONES.md` para guía completa.**

Resumido:
1. Abre `src/data/menu.js`
2. Edita `menuItems` (precios, nombres, descripciones)
3. Edita `storeConfig` (datos de la tienda)
4. Guarda - ¡cambios automáticos en la app!

## 🎨 Tecnologías

- **React 18.2** - UI framework
- **React Router 6.20** - Navegación
- **Vite 5.0** - Build tool
- **Tailwind CSS 3.3** - Estilos
- **Material Symbols** - Iconos

## 📱 Páginas

| Página | Ruta | Descripción |
|--------|------|-------------|
| Home/Menú | `/` | Catálogo de productos con categorías |
| Carrito | `/cart` | Revisar pedido, ver total, pedir por WhatsApp |

## ✅ Próximas Fases

- [ ] Admin panel para gestionar órdenes
- [ ] Base de datos (Firebase Firestore)
- [ ] Integración Mercado Pago
- [ ] Sistema de usuarios/perfil
- [ ] Historial de pedidos
- [ ] Notificaciones en tiempo real

## 🔧 Scripts disponibles

```bash
npm run dev      # Desarrollo (hot reload)
npm run build    # Build producción
npm run preview  # Vista previa del build
```

## 📞 Contacto de Costa Burger

Editar en `src/data/menu.js`:
- WhatsApp
- Teléfono
- Email
- Dirección

## 📄 Licencia

Proyecto privado para Costa Burger.

---

**Creado con ❤️ por Gautama Digital**
