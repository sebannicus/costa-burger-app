# 🛣️ Roadmap - Costa Burger App

## Fase 1: MVP ✅ COMPLETADA
- [x] Menú editable
- [x] Carrito de compras
- [x] Integración WhatsApp
- [x] Diseño responsive
- [x] Deploy Vercel

**Estado:** Listo para usar en producción

---

## Fase 2: Datos Persistentes (PRÓXIMA)

### Base de Datos (Firebase Firestore)
```
firebase-config.js
├── Colección: "orders"
│   ├── orderId (auto)
│   ├── items []
│   ├── totalPrice
│   ├── customerPhone
│   ├── status (pending, confirmed, delivered)
│   └── createdAt (timestamp)
├── Colección: "menu"
│   └── (espejo de menu.js para histórico)
```

**Pasos:**
1. Crear proyecto en Firebase Console
2. Habilitarv Firestore
3. Crear `src/config/firebase.js`
4. Modif Cart.jsx para guardar órdenes en Firestore

---

## Fase 3: Pagos Online (FUTURA)

### Integración Mercado Pago
```
src/
├── config/
│   └── mercadopago.js
└── pages/
    └── Checkout.jsx (nueva)
```

**Flujo:**
1. Carrito → Checkout (con formulario datos)
2. Iniciar pago Mercado Pago
3. Webhook confirma pago → guardar orden en Firestore
4. Email al cliente + WhatsApp notification

**Pasos:**
1. Crear cuenta Mercado Pago
2. Obtener API keys (Public + Private)
3. Instalar SDK: `npm install @mercadopago/sdk-js`
4. Implementar Checkout.jsx

---

## Fase 4: Admin Panel (FUTURA)

### Panel de Control
```
src/pages/Admin.jsx
├── Dashboard (órdenes, ingresos)
├── Órdenes (lista, filtros, cambiar estado)
├── Menú (agregar/editar/eliminar productos)
├── Reportes (ventas, productos más vendidos)
└── Configuración (horarios, envío)
```

**Stack:**
- React Admin UI library
- Firebase Realtime updates
- Gráficos con recharts o chart.js

---

## Fase 5: Autenticación de Usuarios (FUTURA)

### Login / Registro
```
Firebase Auth
├── email/password
├── Google login
└── Perfil de usuario
```

**Usar:** Firebase Authentication + Context

---

## Fase 6: Notificaciones (FUTURA)

### Alertas en Tiempo Real
```
- Email (Resend o SendGrid)
- WhatsApp (Twilio)
- Push notifications (Firebase Cloud Messaging)
```

---

## Fase 7: Analytics y SEO (FUTURA)

```
- Google Analytics 4
- Meta Pixel (Facebook Ads)
- SEO básico (Open Graph, meta tags)
```

---

## Precedencia Recomendada

1. **Fase 2** (Firestore) - Guardar órdenes es crítico
2. **Fase 3** (Mercado Pago) - Si queremos pagos online
3. **Fase 4** (Admin) - Para gestionar operaciones
4. **Fase 5** (Auth) - Si queremos perfiles de usuario
5. **Fase 6** (Notificaciones) - Para mejorar experiencia
6. **Fase 7** (Analytics) - Para métricas de negocio

---

## Tareas Inmediatas

- [ ] Agregar imágenes reales a `/public/images/`
- [ ] Actualizar datos de tienda en `src/data/menu.js`
- [ ] Verificar funcionamiento en móvil
- [ ] Deploy a Vercel
- [ ] Hacer backup GitHub
- [ ] Prueba con clientes reales

---

## Notas Técnicas

- **Framework:** React 18 + Vite
- **Rutas:** React Router v6
- **Estado:** Context API (carrito) + Firebase (datos persistentes)
- **Estilos:** Tailwind CSS
- **Hosting:** Vercel
- **Base de datos:** Firebase Firestore
- **Pagos:** Mercado Pago (futura)
- **Autenticación:** Firebase Auth (futura)

---

## Preguntas Frecuentes

**P: ¿Cuándo agregamos Firestore?**
A: Cuando necesites guardar histórico de órdenes. Sin Firestore, las órdenes solo se envían por WhatsApp.

**P: ¿Es obligatorio Mercado Pago?**
A: No. Actualmente funciona con WhatsApp + pago en efectivo. Mercado Pago es optional.

**P: ¿Admin panel es fácil de hacer?**
A: Mediano. Requiere UI library. Recomiendo usar Material-UI o shadcn/ui.

**P: ¿Firebase es gratis?**
A: Sí, hasta cierto límite (generoso para pequeños negocios).

---

**¿Preguntas? Pregunta directamente. Haremos las fases que necesites.**
