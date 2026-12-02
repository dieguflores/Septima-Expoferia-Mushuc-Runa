Tarjeta de uno de los siete sentidos de la feria («Siete razones para volver»): número, ícono, nombre en Hilmar y frase corta. Vincula cada sentido a su SVG de Recursos.

Qué pone quien lo usa: `sense` (`oido`, `olfato`, `gusto`, `memoria`, `tacto`, `experiencia`, `vista`). El número sale de la posición en `MushucRuna.SENSES`; `icon`, `name` y `tagline` lo reemplazan.

- Orden de las siete razones: Oído, Olfato, Gusto, Memoria, Tacto, Experiencia, Vista.
- Íconos: `oido.svg`, `olfato.svg`, `gusto.svg`, `tacto.svg` y `vista.svg` están en Recursos. **Memoria y Experiencia no tienen ícono todavía**: la tarjeta muestra una estrella andina de relleno. Sube `memoria.svg` y `experiencia.svg` y pásalos en `icon`.
- Los SVG (versión v1) son transparentes: el recuadro del ícono es `celeste-suave` con `radius-md`. Sobre `turquesa-andino` el contorno naranja pierde contraste: usa celeste o crema.
- Las rutas `/_blob/…` del componente solo funcionan dentro de este sistema; en otra página pasa `icon` con tu propia URL.
- Fondo `crema-arena`, `shadow-md`, ancho 200px; sobre `turquesa-andino` o `celeste-suave`. Las frases de Memoria y Experiencia están vacías hasta que existan.
