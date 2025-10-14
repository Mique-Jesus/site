# Miguel Jesús — Sitio Web Profesional

Sitio personal de **Miguel A. Jesús Correa** (data & AI for the public good).  
Proyecto estático rápido y accesible (HTML/CSS/JS), con un diseño inspirado en el portafolio v4 de Brittany Chiang (MIT).

**Demo:** `https://mique-jesus.github.io/site/`  
**Tecnologías:** HTML · CSS · JavaScript (vanilla) · SVG · Google Fonts · Vanta.js (Globe)

---

## ✨ Características

- **Hero** con palabra dinámica rotatoria (**DATA / AI / TECH**), párrafo justificado y alto de vista completo.
- **Header sticky** con anclas: *About*, *Experience*, *Projects*, *Contact* + botón **Resume**.
- **Logo** hexagonal con “M” (SVG) y **rails laterales**: redes a la izquierda y correo vertical a la derecha.
- **About** en tono narrativo + foto + lista de **skills** en 3×3 bullets.  
  Incluye enlace destacado a **IgnovaTech** (siempre en color de acento).
- **Experience** con **tabs accesibles** y **banderas** (PE/US) en los empleadores.
- **Projects**:
  - **Medium Series**: **slider** de 3 imágenes con autoplay y dots.
  - **Innovation Lab (Judicial Branch)**: video de YouTube embebido (modo privacidad mejorado).
  - **Incorruptible Data (Alerting System)**: video de YouTube embebido (modo privacidad mejorado).
- **Contact / Get in touch** orientado a oportunidades (roles, colaboraciones, pilotos).
- **Fondo interactivo** con **Vanta.js Globe** en el hero (con degradación elegante en móvil).
- **Responsive**: rejillas que pasan a 1 columna, tipografía fluida con `clamp()` y ajustes para móvil/notch.

---

## 📁 Estructura

/

├── index.html # Estructura de la SPA

├── styles.css # Variables de tema, layout, componentes y responsive

├── main.js # Rotador del hero, tabs, slider, Vanta Globe

└── assets/ # Imágenes (me.jpg, medium-*.png), íconos, CV, favicon


---

## 🚀 Cómo desplegar en GitHub Pages
1. Sube/actualiza `index.html`, `styles.css`, `main.js` y `Miguel_Jesus_CV_2025.pdf` en la **raíz** del repo.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**: Source = **Deploy from a branch**.
4. Branch = **main** y carpeta **/** (root). Guarda.
5. Espera 1–2 minutos y visita la URL del demo.

> Si ves texto “plano”, revisa que las rutas en `index.html` apunten a `styles.css` y `main.js` en la **raíz**.

---

## 📱 Responsive y accesibilidad
- @media (max-width: 900px) para colapsar grids a 1 columna (About, Projects, Tabs).
- Tipografía fluida con clamp() en títulos y subtítulos.
- svh para altura del hero en móvil y env(safe-area-inset-*) para notch.
- Alto táctil recomendado en botones/enlaces (~44×44 px).
- Reduced motion: el slider respeta prefers-reduced-motion.

---

## 🛠️ Notas de rendimiento
- Vanta Globe: en móviles se reduce la densidad/interacción para ahorrar recursos.
- Los iframes usan loading="lazy".
- Imágenes del slider con loading="lazy" y object-fit: contain para evitar recortes.

---

## Licencia
MIT. Puedes usar y adaptar el código con atribución.

---

## Contacto
- Email: miguel.jesus.cor@gmail.com  
