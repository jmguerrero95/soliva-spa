# SÓLIVA — Casa Termal & Spa

Sitio web oficial de **SÓLIVA Casa Termal & Spa** (Km 2 Vía Ruitoque, Floridablanca · Área Metropolitana de Bucaramanga, Santander, Colombia).

## Estructura del proyecto

```text
/
├── index.html
├── favicon.svg
├── .nojekyll
├── css/
│   ├── tokens.css       # Paleta, tipografía y espaciado
│   ├── base.css         # Reset, estilos editoriales e impresión
│   ├── layout.css       # Header, menú móvil, hero, filosofía, suites y footer
│   └── components.css   # Circuito, carta, quiz, certificados, bolsa y modales
├── js/
│   ├── data.js          # Datos, tarifas COP/USD, catálogo y textos legales
│   ├── state.js         # Estado reactivo, monedas y localStorage
│   ├── audio.js         # Ambiente sonoro termal opcional (Web Audio API)
│   ├── ui.js            # Interacciones de secciones, bolsa y modales legales
│   ├── booking.js       # Reserva guiada en 4 pasos + calendario + .ics
│   └── main.js          # Inicialización, scroll, estado y teclado
└── assets/images/       # 32 fotografías únicas optimizadas localmente
```

## Créditos de fotografía

Las imágenes del sitio en `assets/images/` combinan fotografía editorial propia producida para SÓLIVA y fotografía libre de derechos de Pexels bajo la [Licencia de Pexels](https://www.pexels.com/license/). Ninguna fotografía se repite entre secciones de contenido.
