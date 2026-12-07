# 7ma Expo Feria Mushuc Runa 2027

Marca y sistema de diseño de la **7ma Expo Feria Mushuc Runa 2027**: concepto «Los sentidos», Big Idea «Siete razones para volver», claim «Aquí, las emociones se sienten». Del 05 al 09 de febrero de 2027, en el Complejo Intercultural y Deportivo Mushuc Runa (Panamericana Sur Km 12, vía Ambato – Riobamba).

## Estructura

- `assets/logos/`: logos de la marca paraguas (séptima, turquesa andino, terracota, crema, amarillo, aqua splash), `claim.svg` («Aquí, las emociones se sienten») y `fechas.svg` («05 ✦ AL 09 FEB»). Los textos de claim, fechas y logo terracota están convertidos a trazos: no necesitan fuentes.
- `assets/iconos-sentidos/`: íconos de Oído, Olfato, Gusto, Tacto y Vista. Faltan Memoria y Experiencia.
- `design-system/`: sistema de diseño completo.
  - `README.md`: guía de marca (arquitectura de 3 niveles, regla 60/30/10, tipografía, espaciado, accesibilidad).
  - `tokens.json` y `tokens.css`: colores, tipografía, espaciado, radios y sombras.
  - `components/`: `Button`, `DateBlock`, `LocationBand`, `SenseCard`, `EventCard`, `SponsorStrip` y `LogoSet`, cada uno con README y vista previa; `bundle.js` y `bundle.css` los exponen como `window.MushucRuna` (requiere React 18).
  - `fonts/`: Hilmar, Hore y la familia D-DIN.

## Notas

- Las vistas previas y `bundle.js` apuntan a rutas `/_blob/…` del artefacto de Claude donde se creó el sistema; fuera de él hay que reemplazarlas por las rutas de `assets/`.
- Pendiente: íconos de Memoria y Experiencia, y volver a exportar `aplicacion portadas redes sociales.svg` y `Carnaval Fest_mega 3.svg` (llegaron vacíos).
- Algunos colores de los SVG nuevos se desvían ligeramente de la paleta (turquesa #279499 vs #2B9498; séptima #9c0f00 vs terracota #99260F; fechas #fecb71 vs #FFCF6D).
