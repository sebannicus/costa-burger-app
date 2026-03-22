# Costa Burger App - Guía de Edición

## ¿Cómo ejecutar la app?

### Primera vez (setup)
```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (auto abre en http://localhost:3000)
npm run dev
```

### Siguientes veces
```bash
npm run dev
```

**Ctrl+C** para detener el servidor.

---

## 🍔 EDITAR MENÚ, PRECIOS E IMÁGENES

Todos los productos, precios, nombres y descripciones están en:
```
src/data/menu.js
```

### Cambiar precio de un producto
Abre `src/data/menu.js` y busca el producto:
```javascript
{
  id: 1,
  name: "DOUBLE SMASHED",
  price: 12.50,  // ← CAMBIAR AQUÍ
  ...
}
```

### Agregar un nuevo producto
Copia un item existente y pégalo en el array `menuItems`, cambia el `id` (número único) y los datos:
```javascript
{
  id: 13,              // ID nuevo (mayor al anterior)
  name: "TU BURGER",   // Nombre
  price: 13.50,        // Precio
  category: "burgers", // Categoría: "burgers", "sides", "drinks", "sauces"
  image: "/images/tu-burger.jpg",  // URL de imagen
  description: "Tu descripción aquí",
  available: true
}
```

### Eliminar un producto
Busca el item en `menuItems` y elimina todo el bloque `{ ... }`.

### Cambiar foto de un producto
En el mismo archivo, busca `image:` y cambia la URL:
```javascript
image: "/images/crispy-chicken.jpg"  // ← cambiar esto
```

**Nota:** Las fotos van en `/public/images/` (carpeta que crearemos).

---

## 📞 EDITAR DATOS DE LA TIENDA

En el mismo `src/data/menu.js`, al final, está `storeConfig`:

```javascript
export const storeConfig = {
  name: "COSTA BURGER",
  phone: "+56912345678",        // ← Teléfono con código país
  whatsapp: "56912345678",      // ← WhatsApp SIN el +
  email: "pedidos@costaburger.cl",
  address: "Av. Costa 123, Coquimbo",
  deliveryTime: "30-45 mins",
  deliveryFee: 2.00,            // Costo de envío
  minOrder: 8.00                // Orden mínima
};
```

**Cambia los datos según tu negocio.**

---

## 📱 Estructura de la App

```
src/
├── App.jsx              → Rutas principales
├── main.jsx             → Punto de entrada
├── index.css            → Estilos Tailwind + custom
├── components/
│   └── Header.jsx       → Encabezado sticky con carrito
├── context/
│   └── CartContext.jsx  → Lógica de carrito (no tocar)
├── pages/
│   ├── Home.jsx         → Menú con categorías
│   └── Cart.jsx         → Carrito + WhatsApp
└── data/
    └── menu.js          → ✅ EDITAR AQUÍ: precios, productos, tienda
```

---

## 🎨 CAMBIAR COLORES

Los colores están en `tailwind.config.js`:

```javascript
colors: {
  "primary": "#8930b0",        // Morado (botones principales)
  "primary-dim": "#7c20a3",    // Morado oscuro (hover)
  "surface-container-highest": "#ffdb3c",  // Amarillo (fondo cards)
  "background": "#fff6e0",     // Crema (fondo general)
  "on-background": "#382e00",  // Marrón oscuro (texto)
  // ... más colores
}
```

**Cambiar color primario (morado → azul):**
1. Abre `tailwind.config.js`
2. Reemplaza `"primary": "#8930b0"` con el nuevo código hex, ej: `"primary": "#0066FF"`
3. Guarda y la app se actualiza automáticamente.

---

## ✅ CHECKLIST DE EDICIÓN COMÚN

- [ ] Cambiar nombre tienda en `storeConfig.name`
- [ ] Actualizar WhatsApp en `storeConfig.whatsapp`
- [ ] Cambiar teléfono en `storeConfig.phone`
- [ ] Actualizar dirección en `storeConfig.address`
- [ ] Ajustar tarifa de envío en `storeConfig.deliveryFee`
- [ ] Cambiar menú (precios, nombres, descripción)
- [ ] Agregar imágenes a `/public/images/`
- [ ] Verificar categorías (burgers, sides, drinks, sauces)

---

## 🚀 DEPLOY A VERCEL (cuando esté listo)

```bash
git push origin main
```

Vercel auto-deploya. URL: `tudominio.vercel.app`

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Cómo cambio el logo?**
A: Edita la sección logo en `src/components/Header.jsx` (línea con el icono fastfood).

**P: ¿Por qué veo imágenes rotas?**
A: Las imágenes deben estar en `/public/images/` con el mismo nombre que pusiste en `menu.js`.

**P: ¿Cómo agrego una nueva categoría?**
A: En `menu.js`, agrega un objeto a `categories` y luego asigna esa categoría a los productos.

**P: ¿Puedo cambiar fuentes?**
A: Sí, en `index.html` hay links a Google Fonts. Cambia ahí.

---

**¡Listo! La app es completamente editable sin tocar código React.**
