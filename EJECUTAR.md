# ▶️ Cómo Ejecutar Costa Burger Localmente

## Requisitos

- Node.js 16+ instalado (verificar: `node --version`)
- npm 8+ (viene con Node)
- Git (para clonar/subir cambios)

---

## Opción 1: Ejecutar por primera vez

### 1. Abrir terminal en el directorio del proyecto

```bash
# PowerShell / CMD en Windows
cd C:\Users\crman\costa-burger-app

# O con bash/WSL
cd /c/Users/crman/costa-burger-app
```

### 2. Instalar dependencias
```bash
npm install
```

**Esperar:** Toma 30-60 segundos según tu conexión.

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```

**Resultado esperado:**
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

La app se abre automáticamente en navegador.

---

## Opción 2: Ejecutar nuevamente (después de instalar)

```bash
# 1. Abre terminal en la carpeta
cd /c/Users/crman/costa-burger-app

# 2. Ejecuta dev
npm run dev

# Resultado: http://localhost:3000
```

---

## 🧪 Pruebas Manuales

Una vez que ves la app en navegador:

### ✅ Prueba 1: Menú y Categorías
- [ ] Página carga correctamente
- [ ] Ves "BIENVENIDO A COSTA BURGER"
- [ ] Ves categorías: BURGERS, COMPLEMENTOS, BEBIDAS, EXTRAS
- [ ] Cambiar categoría → cambia los productos mostrados
- [ ] Ves imágenes placeholder (gris si no están las reales)

### ✅ Prueba 2: Agregar al Carrito
- [ ] Cambiar cantidad (input) de 1 a 3
- [ ] Click "AGREGAR" → producto se agrega
- [ ] Badge en carrito (⬆️ en header) muestra cantidad
- [ ] Agregar otro producto → badge suma cantidades

### ✅ Prueba 3: Carrito
- [ ] Click carrito (ícono 🛒 en header) → va a `/cart`
- [ ] Ver lista de items con imagen, nombre, precio
- [ ] Ver subtotal, envío, total
- [ ] Cambiar cantidad (+/−) → total se actualiza
- [ ] Click delete (papelera) → quita item
- [ ] Volver a menú → "CONTINUAR COMPRANDO"

### ✅ Prueba 4: WhatsApp
- [ ] En cart, ver botón verde "CONFIRMAR PEDIDO POR WHATSAPP"
- [ ] Click → abre WhatsApp (o pide instalar)
- [ ] Mensaje precompletado: "Hola! Quiero hacer un pedido por $XX.XX"

### ✅ Prueba 5: Responsive
- [ ] Abrir DevTools (F12)
- [ ] Cambiar a mobile (iPhone 12)
- [ ] Verificar que todo es legible y clickeable
- [ ] Botones grande enough (48px mínimo)

### ✅ Prueba 6: Colores y Diseño
- [ ] Morado primario (#8930b0) en header y botones
- [ ] Amarillo (#ffdb3c) en cards del menú
- [ ] Fondo crema (#fff6e0)
- [ ] Texto marrón oscuro (#382e00)

---

## 🔴 Errores Comunes y Soluciones

### Error: "npm: command not found"
**Solución:** Node.js no está instalado. Descarga de https://nodejs.org

### Error: "Cannot find module..."
**Solución:** Faltan dependencias. Ejecuta:
```bash
npm install
```

### Error: "EADDRINUSE: address already in use :::3000"
**Solución:** Puerto 3000 ya está en uso. Ejecuta:
```bash
npm run dev -- --port 3001
```
(Ahora en http://localhost:3001)

### Error: "Imágenes no cargan"
**Solución:** Imágenes no están en `/public/images/`.
- Coloca las fotos en: `/c/Users/crman/costa-burger-app/public/images/`
- Actualiza `src/data/menu.js` con los nombres correctos

### Cambios en el código no se reflejan
**Solución:** Recarga el navegador (Ctrl+R o Cmd+Shift+R)

---

## 🎮 Modo Desarrollo

### Hot Reload
Cualquier cambio en los archivos se refleja automáticamente:
- Cambias `menu.js` → producto aparece al guardar
- Cambias HTML → página se actualiza sin f5

### Devtools de React
```
Chrome DevTools → Components tab
```
Ver componentes, props, estado

### Debugging
```javascript
console.log() en cualquier componente
```
Ver en DevTools → Console

---

## 🛑 Detener el servidor

En la terminal donde ejecutaste `npm run dev`:
```bash
Ctrl+C
```

Verás:
```
^C
```

---

## 🔧 Editar mientras ejecutas

**Cambiar un precio:**
1. Abre `src/data/menu.js`
2. Busca `price: 12.50`
3. Cambia a `price: 14.99`
4. Guarda (Ctrl+S)
5. La app se actualiza automáticamente

**Agregar un producto:**
1. Copia un item en `menuItems`
2. Cambia `id`, `name`, `price`
3. Guarda
4. Verás el nuevo producto en la app

---

## 📊 Ver Build Completo (producción)

```bash
npm run build
```

Crea carpeta `dist/` lista para deploy a Vercel.

Verificar:
```bash
npm run preview
```

Abre localhost en modo producción.

---

## 🚀 Siguiente Paso

Una vez que funciona localmente:

1. Agregar imágenes reales a `public/images/`
2. Actualizar datos en `src/data/menu.js`
3. Deploy a Vercel (ver DEPLOY.md)

---

## 📞 Necesitas Ayuda?

- **Error técnico?** → Mostrar el error completo
- **Cambiar color?** → Ver INSTRUCCIONES.md
- **Agregar feature?** → Ver ROADMAP.md
- **Deploy?** → Ver DEPLOY.md

---

**¡Happy coding! 🍔✨**
