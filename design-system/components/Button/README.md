Botones de llamada a la acción de la feria: el **primario** (`naranja-vibrante`) para la acción que más importa de la pantalla, el **secundario** (`turquesa-andino`) para acciones de apoyo.

Qué pone quien lo usa: el texto (verbo corto, en minúsculas; el componente lo pasa a mayúsculas), `variant` y `onClick` o `href` (con `href` se renderiza un enlace).

- Un solo botón primario por vista. Ejemplo de copy: «Comprar entradas»; el secundario acompaña: «Ver programación».
- El texto va en `tinta`, no en crema ni blanco: sobre naranja mide 6.0:1 y sobre turquesa 4.9:1; crema sobre naranja (2.4:1) y sobre turquesa (2.9:1) no cumplen.
- Forma de píldora (`radius-full`), 48px de alto mínimo, relleno `space-md` × `space-lg`. La sombra pasa de `shadow-sm` a `shadow-md` en hover.
- Foco: anillo sólido de 3px en `tinta`, visible sobre crema, celeste, turquesa y naranja.
- No lo pongas sobre `morado-festivo` ni `terracota`: el anillo y el texto pierden contraste.
