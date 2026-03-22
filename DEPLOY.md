# 🚀 Deploy de Costa Burger a Vercel

## Paso 1: Preparar GitHub

Si aún no has subido el proyecto a GitHub:

```bash
# 1. Crea un repo vacío en GitHub
# Nombre: costa-burger-app
# Descripción: App de pedidos online para Costa Burger
# Público o privado: tu preferencia

# 2. Desde la carpeta del proyecto, sube el código
git init
git add .
git commit -m "chore: proyecto inicial Costa Burger app"
git branch -M main
git remote add origin https://github.com/TU_USER/costa-burger-app.git
git push -u origin main
```

## Paso 2: Conectar a Vercel

### Opción A: Via CLI (recomendado)

```bash
# 1. Instalar Vercel CLI (si no lo tienes)
npm install -g vercel

# 2. Deploy
cd /ruta/a/costa-burger-app
vercel
```

Sigue las preguntas:
- **Link to existing project?** → No
- **Project name** → costa-burger-app
- **Framework** → Vite
- **Root directory** → ./
- **Build command** → npm run build
- **Output directory** → dist

Vercel te dará una URL temporal (ej: `costa-burger-app.vercel.app`).

### Opción B: Via Dashboard de Vercel

1. Abre https://vercel.com
2. Click en **Import Project**
3. Conecta tu GitHub
4. Selecciona `costa-burger-app`
5. Deja configuración por defecto
6. Click en **Deploy**

## Paso 3: Configurar dominio (opcional)

Si tienes dominio propio (ej: costaburger.cl):

### En Vercel Dashboard:
1. Project → Settings → Domains
2. Click **Add Domain**
3. Ingresa `costaburger.cl` y `www.costaburger.cl`
4. Vercel te da los DNS records

### En tu proveedor de dominio:
1. Entra a configuración DNS
2. Agrega los records que te dio Vercel
3. Espera 24-48 horas para propagación

## Paso 4: Variables de entorno (si usas Firebase)

En Vercel Dashboard:
1. Project → Settings → Environment Variables
2. Agrega las variables necesarias (veremos después cuando agreguemos Firebase)

## Paso 5: Auto-deploy

Una vez conectado GitHub:
- Cada `git push origin main` → auto-deploy a producción
- Cada rama nueva → preview automático

```bash
git push origin main
# → Vercel automáticamente deploy a producción
```

## ✅ Verificar Deploy

1. Vercel te da URL de producción (ej: `costa-burger-app.vercel.app`)
2. Verifica que funcione:
   - Cargar menú ✓
   - Agregar al carrito ✓
   - Ver carrito ✓
   - Boton WhatsApp ✓

## 🔄 Desplegar cambios

Después de editar `src/data/menu.js`:

```bash
git add src/data/menu.js
git commit -m "content: actualizar precios menú"
git push origin main
```

**Listo.** En 1-2 minutos estará live.

---

## ⚠️ Problemas comunes

**Problema:** "npm ERR! 404" durante build
**Solución:** Revisa que todas las dependencias en `package.json` estén correctas

**Problema:** "Module not found"
**Solución:** Asegúrate que todos los imports en los componentes sean correctos

**Problema:** Imágenes no cargan
**Solución:** Las imágenes deben estar en `/public/images/` y referenciadas como `/images/nombre.jpg`

---

## 📞 Contacto de Vercel

- Dashboard: https://vercel.com/dashboard
- Docs: https://vercel.com/docs
- Support: https://vercel.com/support

---

**¡Listo! Tu Costa Burger app está online.** 🍔🎉
