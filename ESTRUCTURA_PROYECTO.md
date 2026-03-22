# 📂 Estructura Completa del Proyecto Costa Burger

## Vista General

```
costa-burger-app/
├── 📁 src/                    # Código fuente React
├── 📁 public/                 # Archivos estáticos
├── 📄 package.json            # Dependencias
├── 📄 vite.config.js          # Configuración Vite
├── 📄 tailwind.config.js      # Configuración Tailwind
├── 📄 postcss.config.js       # Configuración PostCSS
├── 📄 index.html              # HTML principal
├── 📄 .gitignore              # Archivos ignorados por git
├── 📄 README.md               # Documentación principal
├── 📄 INSTRUCCIONES.md        # Cómo editar la app
├── 📄 DEPLOY.md               # Cómo desplegar a Vercel
└── 📄 ROADMAP.md              # Próximas features
```

---

## 📁 Estructura `src/`

### App.jsx
Componente raíz que:
- Configura React Router (rutas)
- Envuelve app con CartProvider (estado del carrito)
- Renderiza Header, páginas y Footer

### main.jsx
Punto de entrada de React:
- Monta App.jsx en el DOM (elemento `<div id="root">`)

### index.css
Estilos globales:
- Directivas Tailwind (@tailwind base, components, utilities)
- Clases custom (halftone, comic-shadow, drip-bg, etc.)
- Utility classes (btn-primary, btn-secondary, card, input-field)

---

### 📁 `components/`

#### Header.jsx
Barra de navegación sticky:
- Logo Costa Burger
- Links de navegación (Menú, Nosotros)
- Carrito flotante con badge de cantidad
- Sticky en top con sombra

#### Footer.jsx
Pie de página:
- Información de contacto
- Horarios
- Crédito Gautama Digital
- Responsive (grid 1→3 columnas)

---

### 📁 `context/`

#### CartContext.jsx
Estado global del carrito:
- `CartProvider` wrapper que proporciona contexto
- Hook `useCart()` para acceder al estado
- Funciones:
  - `addToCart(item, quantity)` - agregar producto
  - `removeFromCart(itemId)` - eliminar producto
  - `updateQuantity(itemId, qty)` - cambiar cantidad
  - `clearCart()` - vaciar carrito
  - `getTotalPrice()` - precio total
  - `getTotalItems()` - cantidad de items

**Uso:** `const { cartItems, addToCart, ... } = useCart();`

---

### 📁 `data/`

#### menu.js
Fuente única de verdad para datos:

**`menuItems`** - Array de productos:
```javascript
{
  id: 1,
  name: "DOUBLE SMASHED",
  price: 12.50,
  category: "burgers",
  image: "/images/double-smashed.jpg",
  description: "...",
  available: true
}
```

**`categories`** - Categorías disponibles:
```javascript
{
  id: "burgers",
  name: "BURGERS",
  icon: "fastfood"
}
```

**`storeConfig`** - Datos de la tienda:
```javascript
{
  name: "COSTA BURGER",
  phone: "+56912345678",
  whatsapp: "56912345678",
  email: "pedidos@costaburger.cl",
  address: "Av. Costa 123, Coquimbo",
  deliveryTime: "30-45 mins",
  deliveryFee: 2.00,
  minOrder: 8.00
}
```

**📝 IMPORTANTE:** Todos los cambios de menú, precios y datos van AQUÍ, no en los componentes.

---

### 📁 `pages/`

#### Home.jsx
Página principal / Menú:
- Hero section con bienvenida
- Filtro de categorías (botones)
- Grid de productos
- Selector de cantidad
- Botón "Agregar al carrito"
- Imagen placeholder si no está disponible

**Props de componentes internos:** menuItems, categories, useCart

#### Cart.jsx
Carrito de compras:
- Lista de items con imagen, nombre, descripción, precio
- Controles de cantidad (−/+) y eliminar
- Resumen (subtotal, envío, total)
- Botón WhatsApp para confirmar pedido (precompletado con total)
- Link "Continuar comprando" (vuelve a Home)
- Mensaje si carrito está vacío
- Info de entrega (dirección, tiempo, envío mínimo)

---

### 📁 `public/`

#### `public/images/`
Carpeta para fotos de productos:
- `double-smashed.jpg`
- `crispy-chicken.jpg`
- `triple-bacon.jpg`
- ... (ver INSTRUCCIONES.md)

**Nota:** Las imágenes se referencian en Home.jsx y Cart.jsx, pero la URL viene de menu.js

---

## 🎨 Configuraciones

### tailwind.config.js
Tema de diseño:
- **Colores:** primary (#8930b0), surface-container-highest (#ffdb3c), background (#fff6e0), etc.
- **Fuentes:** Epilogue (headlines), Space Grotesk (body)
- **Border radius:** DEFAULT 0, full 9999px (estilo cómic sin bordes redondeados)

### vite.config.js
Build tool:
- **Port:** 3000 (auto-open)
- **React plugin:** habilitado
- **Optimizaciones:** esbuild

### postcss.config.js
Post-procesamiento CSS:
- Tailwind
- Autoprefixer

### index.html
Template HTML:
- Meta viewport
- Google Fonts (Epilogue, Space Grotesk)
- Material Symbols icons
- Elemento raíz: `<div id="root"></div>`
- Script module: `<script type="module" src="/src/main.jsx"></script>`

---

## 🔄 Flujo de Datos

```
Home.jsx (menú)
    ↓ (usuario selecciona + cantidad)
    ↓
useCart.addToCart()
    ↓
CartContext (estado global)
    ↓
Header.jsx (actualiza badge carrito)
    ↓ (usuario va a carrito)
    ↓
Cart.jsx
    ↓ (muestra items + total)
    ↓
WhatsApp (click) → link precompletado
```

---

## 📦 Dependencias Principales

```json
{
  "react": "18.2.0",           // UI framework
  "react-router-dom": "6.20.0",// Routing
  "vite": "5.0.0",             // Build tool
  "tailwindcss": "3.3.6",      // CSS utilities
  "autoprefixer": "10.4.17",   // CSS prefixes
  "postcss": "8.4.32"          // CSS processing
}
```

---

## 🚀 Scripts

```bash
npm run dev       # Desarrollo (hot reload en localhost:3000)
npm run build     # Build para producción (carpeta dist/)
npm run preview   # Vista previa del build
```

---

## ✅ Estado Actual

- ✅ Estructura React completa
- ✅ Routing con React Router
- ✅ Carrito de compras funcional
- ✅ Integración WhatsApp
- ✅ Diseño responsive Tailwind
- ✅ Datos editable en menu.js
- ✅ Build limpio (sin errores)
- ⏳ Imágenes (necesita agregar fotos reales)
- ⏳ Firestore (próxima fase)
- ⏳ Mercado Pago (próxima fase)

---

## 📚 Referencias Rápidas

| Necesito... | Archivo |
|-------------|---------|
| Cambiar precio | `src/data/menu.js` |
| Agregar producto | `src/data/menu.js` |
| Cambiar colores | `tailwind.config.js` |
| Cambiar teléfono | `src/data/menu.js` (storeConfig) |
| Cambiar logo | `src/components/Header.jsx` |
| Agregar página | `src/pages/NuevaPagina.jsx` + ruta en `App.jsx` |
| Agregar componente | `src/components/MiComponente.jsx` |

---

## 🎯 Próxima Acción

1. ✅ Instalar dependencias: `npm install`
2. ✅ Verificar build: `npm run build`
3. ⏳ **AHORA:** Ejecutar en dev: `npm run dev`
4. ⏳ Agregar imágenes reales a `public/images/`
5. ⏳ Deploy a Vercel (ver DEPLOY.md)

---

**¡Proyecto listo para desarrollo y deployment!** 🍔✨
