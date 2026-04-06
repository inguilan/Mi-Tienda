# MiTienda — Tienda Online Next.js

Tienda online completa con Next.js 14, Tailwind CSS y TypeScript.

## 🚀 Cómo ejecutar

### Requisitos
- Node.js 18+ instalado → https://nodejs.org

### Pasos

1. **Descomprime el ZIP** y entra a la carpeta:
```bash
cd mitienda
```

2. **Instala dependencias:**
```bash
npm install
```

3. **Ejecuta en modo desarrollo:**
```bash
npm run dev
```

4. **Abre en el navegador:** http://localhost:3000

---

## 🔑 Panel de Administración

- URL: http://localhost:3000/admin
- Contraseña: `admin123`

**Funciones del panel:**
- ✅ Activar/desactivar stock de productos
- ✅ Editar nombre, precio, colores, tallas, descripción
- ✅ Gestionar banners y promociones
- ✅ Configurar número de WhatsApp
- ✅ Cambiar nombre de la tienda

---

## 💳 Pagos configurados

- **Nequi**: El cliente hace transferencia y envía comprobante por WhatsApp
- **Bancolombia**: El cliente hace transferencia y envía comprobante por WhatsApp

> Para integrar pasarelas reales (Wompi, PayU, ePayco), reemplaza la lógica en `CheckoutModal.tsx` con el SDK correspondiente.

---

## 📱 WhatsApp

1. Ve al Admin → Ajustes
2. Cambia el número de WhatsApp por el tuyo (formato: +57 300 000 0000)
3. ¡Listo! El botón flotante y el checkout redirigen a tu WhatsApp

---

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de inicio
│   ├── globals.css         # Estilos globales
│   └── admin/
│       └── page.tsx        # Panel admin (protegido)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── shop/
│   │   ├── Hero.tsx
│   │   ├── Categories.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── CheckoutModal.tsx
│   │   ├── PromoBanner.tsx
│   │   └── PaymentSection.tsx
│   ├── admin/
│   │   └── AdminDashboard.tsx
│   └── ui/
│       └── WhatsAppButton.tsx
├── lib/
│   ├── products.ts         # Catálogo de productos
│   ├── store.ts            # Estado del carrito (Zustand)
│   ├── adminStore.ts       # Estado del admin (Zustand)
│   └── utils.ts            # Utilidades
└── types/
    └── index.ts            # Tipos TypeScript
```

---

## 🛠 Personalización rápida

### Agregar productos
Edita `src/lib/products.ts` y agrega objetos al array `PRODUCTS`.

### Cambiar colores/diseño
Edita `tailwind.config.js` → sección `colors.brand`.

### Agregar imágenes reales
En `ProductCard.tsx` reemplaza el emoji por `<Image>` de Next.js.

---

## 🌐 Deploy gratuito

1. Sube el proyecto a GitHub
2. Entra a https://vercel.com
3. Conecta tu repositorio
4. ¡Tu tienda estará en línea en minutos!

---

**Contraseña admin demo:** `admin123`  
*(Cámbiala en `src/lib/adminStore.ts` antes de publicar)*

# ingresar a panel administrativo #


Cambio	  Resultado
Ruta nueva	/panel-guzman — aquí está el login
Ruta antigua /admin	Redirige automáticamente al inicio
Navbar	Botón "Admin ⚙" eliminado, nadie lo ve
Contraseña	Cambiada a Guzman2026
Pista de contraseña	Eliminada del login
