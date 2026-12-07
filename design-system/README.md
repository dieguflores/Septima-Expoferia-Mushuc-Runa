Sistema de diseño de la **7ma Expo Feria Mushuc Runa 2027**: concepto **«Los sentidos»**, Big Idea **«Siete razones para volver»**, claim **«Aquí, las emociones se sienten»**. Del 05 al 09 de febrero de 2027, en el Complejo Intercultural y Deportivo Mushuc Runa (Panamericana Sur Km 12, vía Ambato – Riobamba). Webs oficiales de venta: `www.mushucticket.com` y `ticketstr365.com`.

## Arquitectura de marca (3 niveles)

| Nivel | Marca | Úsala para |
| --- | --- | --- |
| 1 · Paraguas | **7ma Expo Feria Mushuc Runa** | Piezas generales, recinto ferial, granja turística, expositores y auspiciantes. Es obligatoria en toda pieza de la feria. |
| 2 · Submarca | **Carnavales Mushuc Runa** | Micro eventos, Plaza de la Luna, Plaza del Sol, activaciones y streaming. |
| 3 · Submarca | **Carnaval Fest** | Shows y activaciones del Megaescenario. |

- Los logotipos de Carnavales Mushuc Runa y de Carnaval Fest son de uso exclusivo de sus propios eventos; no los uses para piezas generales de la feria.
- Logotipos en `assets/`: `logo septima` (sello principal), `logo turquesa andino`, `logo terracota`, `logo crema`, `logo amarillo` y `logo aqua splash` (marca paraguas, una variante por fondo); `logo carnavales mushuc runa`; `logo carnaval fest`. Elige la variante según el fondo y deja `space-xl` libre alrededor. Ver la tarjeta LogoSet. Piezas sueltas de marca: `claim` («Aquí, las emociones se sienten») y `fechas` («05 ✦ AL 09 FEB»), con el texto convertido a trazos.
- `terracota` es exclusivo del sello dentado de la marca paraguas y de los encabezados curvos sobre fotografía. No lo uses como color de interfaz.

## Content fundamentals

- Tono festivo, cercano y directo: frases cortas en segunda persona, con el sentido como protagonista. Ejemplos de la marca: «Aquí, late la música», «Despierta tus sentidos», «Siente la emoción», «Aquí, brillan las emociones».
- El claim se escribe tal cual, con mayúscula inicial y coma: «Aquí, las emociones se sienten». Sus colores son morado y estrella amarilla: úsalo sobre crema o celeste, no sobre turquesa ni morado. La fecha siempre como `05 ✦ AL 09 FEB`, con la estrella de 8 puntas entre el día de inicio y «AL».
- Etiquetas operativas en mayúsculas (`MEGAESCENARIO`, `AUSPICIANTES`, `ARENA`, `GENERAL`).
- «Siete razones para volver» se cuenta con los siete sentidos, en este orden: Oído, Olfato, Gusto, Memoria, Tacto, Experiencia, Vista.

## Visual foundations

### Color: regla 60 / 30 / 10

- **60 % dominantes:** `turquesa-andino` y `celeste-suave`. Fondos, bloques de fecha, cintillos y atmósfera.
- **30 % secundarios:** `crema-arena` y `amarillo-calido`. Descanso visual, tarjetas, franjas, estrellas e iluminación.
- **10 % acentos:** `morado-festivo`, `rojo-intenso` y `naranja-vibrante`. Solo puntos focales; `naranja-vibrante` es el color de la llamada a la acción.
- **Institucional:** `terracota`, solo para la marca paraguas (ver arriba).
- Texto: `tinta` sobre turquesa, celeste, amarillo, naranja y crema; `morado-festivo` sobre crema, celeste y blanco; crema o amarillo sobre `morado-festivo` y `terracota`.
- Texturas: ondas fluidas bicolor (turquesa/crema, amarillo/naranja, rojo/terracota) como trama de fondo; ver `texturas.svg`.

### Tipografía

- **Display y títulos: Hilmar** (compacta, redondeada, alto impacto), solo en bold. Estilos `display-xl`, `display-lg`, `display-md`, `display-sm`, con interlineado compacto (menos de 1). Para fechas, nombres de evento, nombres de sentidos y el slogan.
- **Cuerpo, datos e interfaz: D-DIN** (`body`, `body-sm`, `data`, `label`, `button`, `band`). Para descripciones, horarios, precios, dirección, botones y etiquetas.
- No mezcles más de estas dos familias en una pieza. `D DINCondensed` y `D DINExp` quedan disponibles para titulares estrechos y datos anchos; `HORE` está cargada pero no forma parte del sistema.

### Espaciado, radio y sombra

- Espaciado: `space-xs` 4, `space-sm` 8, `space-md` 16, `space-lg` 24, `space-xl` 40. Usa solo estos pasos.
- Radio: `radius-none` para cintillos y franjas de borde a borde; `radius-sm` para etiquetas de localidad; `radius-md` para tarjetas; `radius-lg` para el bloque de fecha y módulos destacados; `radius-full` para botones.
- Sombra: `shadow-none` en superficies planas de color, `shadow-sm` en reposo, `shadow-md` en tarjetas y hover, `shadow-lg` en modales y piezas sobre fotografía.
- Encabezados curvos: curvas orgánicas pronunciadas; sobre fotografía, un contenedor sólido curvo en `terracota` o `turquesa-andino` arriba y abajo.

### Foco y formas

- Anillo de foco: sólido de 3px en `tinta`, con 3px de separación.
- Formas de marca: sello dentado (marca paraguas), chakana (Carnavales), emblema lobulado (Carnaval Fest) y estrella andina de 8 puntas como separador.

## Iconography

- Los siete sentidos tienen íconos ilustrados con trazo orgánico y un brillo interior: `oido`, `olfato`, `gusto`, `tacto` y `vista` están en `assets/`. **Faltan `memoria` y `experiencia`**: hasta subirlos, `SenseCard` muestra una estrella de relleno.
- Los SVG de los íconos (v1) son transparentes y traen contorno naranja: colócalos sobre `celeste-suave` o `crema-arena`; sobre `turquesa-andino` pierden contraste. No heredan color (`<img>`).
- Frases por sentido: Oído «Aquí, late la música»; Olfato «Despierta tus sentidos»; Gusto «Aquí, late el sabor»; Tacto «Siente la emoción»; Vista «Aquí, brillan las emociones».
- Las piezas gráficas listas están en `assets/`: `aplicacionaciones 1`, `aplicacion artistas 1`, `aplicacion artistas 2`, `aplicacion portadas redes sociales`, `Carnaval Fest_ mega 2`, `Carnaval Fest_mega 3`, `sector1`. `aplicacion portadas redes sociales.svg` y `Carnaval Fest_mega 3.svg` traen una imagen incrustada sin datos: vuelve a exportarlos antes de usarlos.

## Using components

Se cargan desde `window.MushucRuna` (componentes en React; el estilo viene de `tokens.css` y `components/bundle.css`).

- `Button`: CTA primario (`naranja-vibrante`) y secundario (`turquesa-andino`); texto en `tinta`.
- `DateBlock`: bloque `05 ✦ AL 09 FEB` con el slogan; tonos `turquesa` (marca), `morado` (alto contraste) y `crema`.
- `LocationBand`: cintillo inferior `turquesa-andino` con texto `crema-arena` y estrellas `amarillo-calido`.
- `SenseCard`: tarjeta de cada uno de los siete sentidos, vinculada a los SVG de Recursos.
- `EventCard`: tarjeta de artista, evento o localidad (`Arena`, `General`).
- `SponsorStrip`: franja de auspiciantes sobre `crema-arena`.
- Composición sugerida: logotipo y `DateBlock` arriba, contenido al centro, y `SponsorStrip` con `LocationBand` cerrando abajo.

## Accessibility

- Texto de interfaz y de datos, 4.5:1 como mínimo: `tinta` sobre turquesa 4.9:1, celeste 10.0:1, crema 14.4:1, amarillo 12.2:1, naranja 6.0:1; `morado-festivo` sobre crema 7.1:1 y sobre celeste 4.9:1; crema sobre `morado-festivo` 7.1:1 y sobre `terracota` 6.4:1.
- **Par oficial que no cumple:** crema sobre `turquesa-andino` mide 2.9:1 (cintillo de ubicación y bloque de fecha turquesa), y amarillo sobre turquesa 2.5:1. Se mantienen por ser la marca. Para datos críticos usa `DateBlock tone="morado"` y repite la dirección en texto normal.
- `naranja-vibrante` y `rojo-intenso` no llevan texto crema ni blanco: no llegan a 3:1 y 4.5:1.
- Localidad siempre con la palabra (Arena, General); nunca solo por color.
- Las estrellas y destellos son adorno (`aria-hidden`). Los logotipos, íconos con significado y fotos llevan texto alternativo.
- Sobre fotografía, antepone un contenedor sólido en `terracota` o `turquesa-andino` antes de poner logotipo, fecha o texto.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.MushucRuna` (6 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="MushucRuna.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/HILMAR-BOLD.OTF`, `fonts/HORE.OTF`, `fonts/D-DIN.otf`, `fonts/D-DIN-Bold.otf`, `fonts/D-DIN-Italic.otf`, `fonts/D-DINCondensed.otf`, `fonts/D-DINCondensed-Bold.otf`, `fonts/D-DINExp.otf`, `fonts/D-DINExp-Bold.otf` and `fonts/D-DINExp-Italic.otf` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/HILMAR-BOLD.OTF` lands on `project/ds/<folder>/fonts/HILMAR-BOLD.OTF`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| HILMAR | `fonts/HILMAR-BOLD.OTF` (weight 700) | `read` the file with `project/` in front | `var(--font-display)` | `hilmar` |
| HORE | `fonts/HORE.OTF` (weight 400) | `read` the file with `project/` in front |  | `hore` |
| D DIN | `fonts/D-DIN.otf` (weight 400) | `read` the file with `project/` in front | `var(--font-sans)` | `d-din` |
| D DINCondensed | `fonts/D-DINCondensed.otf` (weight 400) | `read` the file with `project/` in front | `var(--font-display)` | `d-dincondensed` |
| D DINExp | `fonts/D-DINExp.otf` (weight 400) | `read` the file with `project/` in front |  | `d-dinexp` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: palette, type, spacing, radius, shadow. (10.6k)

**Icons and assets**

- `api/assets/Other.md` — 15 files by asset id, 2 by path. (1.9k)

**Components** (`api/components/<Comp>.md`, 7; 1 of them showcase pages)

- **Acciones**: `Button` — Botones de llamada a la acción de la feria: el primario (naranja-vibrante) para la acción que más importa de la pantalla, el secundario (turquesa-andino) para…
- **Marca**: `DateBlock` — Bloque de fecha de la feria: «05 ✦ AL 09 FEB» en Hilmar, con la estrella andina de 8 puntas como separador, y debajo el claim «Aquí, las emociones se sienten» precedido… · `LocationBand` — Cintillo inferior de ubicación: franja turquesa-andino de borde a borde, texto crema-arena en mayúsculas y una estrella amarillo-calido a cada lado · `LogoSet` (showcase page) — Variantes del logotipo de la marca paraguas y los logotipos de sus dos submarcas, cada uno sobre el fondo en que se usa
- **Sentidos**: `SenseCard` — Tarjeta de uno de los siete sentidos de la feria («Siete razones para volver»): número, ícono, nombre en Hilmar y frase corta
- **Tarjetas**: `EventCard` — Tarjeta para un artista, un evento o una localidad de la feria: medio visual, tipo, título en Hilmar, subtítulo, líneas de metadatos, etiqueta de localidad y p… · `SponsorStrip` — Franja de auspiciantes sobre crema-arena: etiqueta «AUSPICIANTES» en morado-festivo y una fila de logotipos
