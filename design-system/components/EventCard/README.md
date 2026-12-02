Tarjeta para un artista, un evento o una localidad de la feria: medio visual, tipo, título en Hilmar, subtítulo, líneas de metadatos, etiqueta de localidad y precio.

Qué pone quien lo usa: `title` (obligatorio), `kind` (`artista`, `evento`, `localidad`), `subtitle`, `meta` (fecha, hora, escenario), `locality` (`Arena` o `General`), `price`, `image` con `imageAlt`, y como hijos las acciones (un `Button`).

- Localidad: `Arena` en `morado-festivo` con texto crema (7.1:1); `General` en `amarillo-calido` con texto `tinta` (12.2:1). Siempre con la palabra, nunca solo el color.
- Sin `image`, el medio es un bloque `celeste-suave` con estrella; con foto, que ocupe el medio completo (150px de alto, recorte `cover`).
- Fondo `crema-arena`, `radius-md`, `shadow-md`, ancho 280px. Va sobre turquesa, celeste o crema con borde de sombra.
- Los textos de la vista previa («Nombre del artista», «$00,00») son de relleno: reemplázalos con la programación y precios reales.
