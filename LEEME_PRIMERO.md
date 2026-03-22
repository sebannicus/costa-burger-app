# 🍔 COSTA BURGER APP - ¡Hola!

## ¿Qué tienes?

Tu app de pedidos online para Costa Burger está **100% lista** y **completamente editable**.

✅ Menú editable
✅ Carrito de compras
✅ Integración WhatsApp
✅ Diseño cómic/graffiti
✅ Responsive (funciona en celular)
✅ Listo para deploy a Vercel

---

## 🚀 Comienza Aquí

### Paso 1: Ejecutar la app (5 minutos)

Abre terminal en esta carpeta y ejecuta:

```bash
npm run dev
```

Se abre automáticamente en http://localhost:3000

**📚 Guía detallada:** Lee `EJECUTAR.md`

---

### Paso 2: Editar datos (2 minutos)

Abre: `src/data/menu.js`

Aquí está todo:
- Productos del menú (nombre, precio, descripción, imagen)
- Categorías
- Teléfono WhatsApp
- Dirección
- Envío
- Datos de tienda

**Cambios se ven al guardar** (no necesita reiniciar).

**📚 Guía detallada:** Lee `INSTRUCCIONES.md`

---

### Paso 3: Agregar imágenes (10 minutos)

1. Ve a carpeta: `public/images/`
2. Coloca fotos de tus productos (JPG o PNG)
3. En `src/data/menu.js`, cambia los nombres en `image: "/images/..."`

**Ej:** Foto de doble smashed → `double-smashed.jpg` en carpeta images

---

### Paso 4: Deploy a Vercel (5 minutos)

Cuando esté listo:

```bash
git init
git add .
git commit -m "Costa Burger app lista"
git remote add origin https://github.com/TU_USER/costa-burger-app.git
git push -u origin main
```

Luego entra a https://vercel.com y conecta tu GitHub.

**📚 Guía detallada:** Lee `DEPLOY.md`

---

## 📁 Archivos Importantes

| Archivo | Uso |
|---------|-----|
| `src/data/menu.js` | 🎯 **EDITAR AQUÍ:** precios, productos, teléfono |
| `public/images/` | Coloca fotos aquí |
| `tailwind.config.js` | Cambiar colores |
| `INSTRUCCIONES.md` | Cómo editar sin código |
| `EJECUTAR.md` | Cómo correr la app |
| `DEPLOY.md` | Cómo subir a Vercel |
| `ROADMAP.md` | Próximas features (Firestore, Mercado Pago, etc) |

---

## 💡 Casos de Uso

### Necesito cambiar un precio
```
Abre: src/data/menu.js
Busca: "price": 12.50
Cambia a: "price": 14.99
Guarda y listo.
```

### Quiero agregar un nuevo producto
```
Copia un item en menuItems
Cambia: id (número único), name, price, image
Guarda.
```

### Cambiar teléfono de WhatsApp
```
Busca en src/data/menu.js:
"whatsapp": "56912345678"
Cambia el número.
```

### Cambiar color morado a azul
```
Abre: tailwind.config.js
Busca: "primary": "#8930b0"
Cambia a: "primary": "#0066FF"
O el color hex que quieras.
```

---

## ✨ Características

### ✅ Menú Editable
Todo el menú en un archivo (no necesitas tocar React).

### ✅ Carrito Funcional
Agregar, quitar, cambiar cantidad. Total se calcula automático.

### ✅ WhatsApp Integrado
Click en "Confirmar Pedido" → abre WhatsApp con mensaje precompletado.

### ✅ Responsive
Se ve bien en celular, tablet, desktop.

### ✅ Editable Sin Código
Cambiar precios, fotos, teléfono sin tocar programación.

---

## 🛣️ Próximas Fases (Futura)

Ver `ROADMAP.md` para:
- Firebase (guardar órdenes)
- Mercado Pago (pagos online)
- Admin panel (gestionar desde web)
- Autenticación de usuarios
- Notificaciones

---

## ❓ Preguntas Frecuentes

**P: ¿Es seguro cambiar los datos en menu.js?**
A: Sí, 100%. Es lo que está diseñado para que edites.

**P: ¿Se pierden cambios si cierro la terminal?**
A: No. Los cambios que hagas en los archivos quedan guardados.

**P: ¿Puedo agregar mi logo?**
A: Sí. Cambia el icono en `src/components/Header.jsx`.

**P: ¿Cuándo la subo a Vercel?**
A: Una vez que los datos están correctos y las imágenes agregadas.

**P: ¿Es gratis?**
A: Sí. Vercel tiene plan free para pequeños proyectos.

---

## 📞 Estructura

```
Inicio
├─ npm run dev (ejecutar app)
├─ src/data/menu.js (editar datos)
├─ public/images/ (agregar fotos)
└─ git push → Vercel (deploy)
```

---

## 🎯 Checklist

- [ ] Ejecuté `npm run dev` y se abrió la app
- [ ] Probé el menú, carrito y WhatsApp
- [ ] Cambié un precio en menu.js (probé que funcionó)
- [ ] Agregué imágenes a public/images/
- [ ] Actualicé datos de tienda (teléfono, dirección, etc)
- [ ] Hice push a GitHub
- [ ] Desplegué a Vercel
- [ ] Publiqué URL con clientes

---

## 🎉 Listo!

Tu Costa Burger app está lista para:
1. ✅ Ejecutar localmente
2. ✅ Editar datos
3. ✅ Desplegar a Vercel
4. ✅ Usar en producción

**Siguiente paso:** Lee `EJECUTAR.md` y ejecuta `npm run dev`

---

**¡Que disfrutes! 🍔✨**

Cualquier pregunta, avísame.
