# SÓLIVA — Casa Termal & Spa (Plantilla Marca Blanca)

Sitio web estático de portafolio construido en **HTML5, CSS3 y JavaScript puro** (sin bundlers ni dependencias de servidor). Funciona directamente al subir los archivos a cualquier hosting tradicional (cPanel, FTP, Apache, Nginx, Netlify, GitHub Pages o Cloudflare Pages).

## Cómo personalizar para un cliente real (Marca Blanca)

1. **Identidad, contacto, precios, carta y equipo**: Edita [`js/data.js`](js/data.js). Todo el contenido dinámico (monedas, circuito hidrotermal, 14 tratamientos, suites, membresías, apoteca, terapeutas, testimonios y preguntas frecuentes) está centralizado en `window.Soliva.DATA`.
2. **Paleta de colores y tipografía**: Edita las variables CSS en [`css/tokens.css`](css/tokens.css).
3. **Logotipo y Favicon**: Reemplaza el isotipo SVG en [`favicon.svg`](favicon.svg) y el `<svg class="brand-mark__icon">` en [`index.html`](index.html).
4. **Fotografías**: Sustituye los archivos en `assets/images/` conservando los nombres de archivo (o actualizando las rutas en `js/data.js` e `index.html`).
5. **WhatsApp / Correos / Reservas reales**: Actualiza `whatsapp`, `phone` y `email` en `js/data.js`. El botón de confirmación genera un folio, un archivo `.ics` para cualquier calendario y un enlace prellenado de WhatsApp.

## Estructura de archivos

```text
/
├── index.html
├── favicon.svg
├── CREDITS.md
├── css/
│   ├── tokens.css       # Variables de marca, color, tipografía y espaciado
│   ├── base.css         # Reset, tipografía editorial, botones e impresión
│   ├── layout.css       # Header, menú móvil, hero, filosofía, suites y footer
│   └── components.css   # Circuito, carta, quiz, tarjetas regalo, bolsa y modales
├── js/
│   ├── data.js          # Datos centralizados marca blanca
│   ├── state.js         # Estado reactivo, monedas y localStorage
│   ├── audio.js         # Ambiente sonoro termal opcional (Web Audio API)
│   ├── ui.js            # Renderers e interacciones de secciones
│   ├── booking.js       # Wizard de reserva en 4 pasos + calendario real + .ics
│   └── main.js          # Bootstrapper, scroll, animaciones y estado abierto/cerrado
└── assets/images/       # Fotografías reales optimizadas localmente
```

## Créditos de fotografía (Licencia libre Pexels)

Todas las fotografías descargadas localmente en `assets/images/` son fotografías reales libres de derechos bajo la [Licencia de Pexels](https://www.pexels.com/license/) (uso comercial y de portafolio permitido sin atribución obligatoria):

| Archivo | Pexels ID | Uso en el sitio |
| --- | --- | --- |
| `pool-concrete.jpg` | `6667425` | Hero principal & Tepidarium |
| `pool-glass.jpg` | `12739423` | Filosofía (principal) & Ritual Termal |
| `pool-classic.jpg` | `38087463` | Circuito: Caldarium |
| `pool-mtn.jpg` | `29955486` | Circuito: Frigidarium |
| `pool-stone-warm.jpg` | `6667423` | Acceso al Circuito |
| `circuit-sauna.jpg` | `39912923` | Circuito: Sauna de Cedro |
| `philosophy-botanical.jpg` | `19666192` | Filosofía (secundaria) & Tejido Profundo |
| `treatment-massage.jpg` | `19641818` | Masaje Sóliva de la Casa |
| `treatment-body.jpg` | `19641816` | Drenaje & Envoltura de Arcilla |
| `treatment-stones-back.jpg` | `5378218` | Piedras de Basalto Calientes |
| `treatment-facial.jpg` | `6663372` | Facial Calma Profunda |
| `treatment-facial-alt.jpg` | `6663365` | Purificación de Arcilla Blanca |
| `ritual-guasha-face.jpg` | `6663597` | Facial Escultórico & Gua Sha |
| `ritual-guasha-hands.jpg` | `6663583` | Ritual Silencio & Cuarzo |
| `suite-couples.jpg` | `6634828` | Suite Privada en Pareja |
| `suite-lounge.jpg` | `14312998` | Jornada Termal Completa |
| `product-oil.jpg` | `7795451` | Apoteca: Aceite Corporal |
| `product-oil-plate.jpg` | `7797443` | Apoteca: Elixir Facial |
| `product-mist.jpg` | `30229022` | Apoteca: Bruma de Almohada |
| `product-candle.jpg` | `8789673` | Apoteca: Vela Botánica & Vapor |
| `product-salts-dried.jpg` | `14381561` | Exfoliación Mineral & Sales |
| `therapist-1.jpg` | `7651642` | Equipo: Lucía Mendoza |
| `therapist-2.jpg` | `5191436` | Equipo: Sebastián Roldán |
| `therapist-3.jpg` | `7624508` | Equipo: Camila Navarro |
| `therapist-4.jpg` | `5364786` | Equipo: Martín Esquivel |
