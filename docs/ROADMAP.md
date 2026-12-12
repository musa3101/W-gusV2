# ROADMAP — Blessed Barber Studio (`W-gusV2`) · Progreso: ~95 %

## Completado
- [x] Instalación de Setup de Musa 2.0 y conexión a `musa3101/W-gusV2` (rama `dev`).
- [x] Adaptación completa a **Blessed Barber Studio** y limpieza total de restos y legados de P7 (`web/src/`, `i18n-congelado.js` y >100 MB de assets viejos).
- [x] **Performance y fuentes 100 % locales:** vídeo del Hero optimizado (`11,4 MB → 2,2 MB`, `+faststart`) y las 6 familias de fuentes alojadas en `web/assets/fonts/` (`0` peticiones externas).
- [x] Reorganización limpia de `web/` (`index.html`, `web/secciones/` con 8 páginas y `web/assets/favicons/`).
- [x] **Header azul `#03045E` estilo ARKO:** degradado en Hero con entrada animada de logo/marca, sólido en scroll y subpáginas, `theme-color` iOS y menú móvil con cabecera azul + cuerpo 100% limpio.
- [x] **Navegación iOS Safari impecable:** restauración instantánea sin parpadeo al Hero ni en botón *Volver* ni con gesto nativo atrás (`nav-memory.js`), y lightboxes unificados con swipe táctil.
- [x] Nueva galería **Sobre nosotros** (`1 → 7`) con 2 clips tipo Reel en bucle inteligente por scroll.
- [x] **Nuestro equipo (`equipo.html`):** nueva foto transparente de Deiby Gómez con borde suavizado, bio en Sentient, especialidades `1.`–`7.` con `LayeredText` 3D y autoplay inteligente.
- [x] **Showcase, Booksy, App, Precios y Galería:** tabs limpios, Booksy centrado con *Más reseñas →*, WhatsApp oficial verde `#25D366`, botón `Blessed App`, `galeria.html` negro mate `#000000` con menú móvil, `precios.html` sin ruido superior y footer móvil ajustado.
- [x] Auditoría responsive **Móvil (`< 768px`)**, **iPad / Tablet (`768px–1400px`)** y **Ordenador (`>= 1401px`)** cerradas y bloqueadas + nuevo footer unificado con nieve estacional y `B.B.Studio` en azul (`#3B6FD4`) (cambios de Ordenador+Footer listos en `dev` para subir a `main`).

## En curso / Próximos pasos (último 5 %)
- [ ] **Desplegar cambios de Ordenador + Footer a `main`** (Cloudflare).
- [ ] **Logo 3D `.glb` (Tripo3D.ai):** integrar el modelo 3D real en *«¿Cómo trabajamos en Blessed Studio?»*.
- [ ] **Especialidades de Gustavo:** añadir su bio y especialidades en `secciones/equipo.html`.
- [ ] **Plantilla de fondo en `precios.html`** y **mini FAQs en `reservar.html`** / **Tarjeta de fidelización** (si se incluyen antes o en Astro).
- [ ] **Datos fiscales:** sustituir `[Pendiente: NIF]` y `[Pendiente: Razón social]` en `aviso-legal.html`, `privacidad.html` e `i18n/{es,en}.js`.
- [ ] **Fase final:** migración a **Astro** y conexión de **dominio propio**.
