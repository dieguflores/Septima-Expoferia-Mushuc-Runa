// Componentes de la 7ma Expo Feria Mushuc Runa 2027 — window.MushucRuna

export interface ButtonProps {
  /** primary = naranja (llamada principal), secondary = turquesa. Por defecto primary. */
  variant?: 'primary' | 'secondary';
  /** Si se pasa, se renderiza un <a>. */
  href?: string;
  disabled?: boolean;
  onClick?: (e: unknown) => void;
  children: unknown;
}

export interface DateBlockProps {
  /** Día de inicio. Por defecto "05". */
  from?: string;
  /** Día de cierre. Por defecto "09". */
  to?: string;
  /** Mes en mayúsculas. Por defecto "FEB". */
  month?: string;
  /** Claim de la feria, tal como se escribe; "" lo oculta. Por defecto "Aquí, las emociones se sienten". */
  slogan?: string;
  /** turquesa (marca), morado (alto contraste) o crema. Por defecto turquesa. */
  tone?: 'turquesa' | 'morado' | 'crema';
}

export interface LocationBandProps {
  /** Texto del cintillo. Por defecto la dirección del Complejo Mushuc Runa. */
  children?: unknown;
}

export interface SenseCardProps {
  /** Uno de los siete sentidos. */
  sense: 'oido' | 'olfato' | 'gusto' | 'memoria' | 'tacto' | 'experiencia' | 'vista';
  /** Número de razón (1–7). Por defecto, el lugar del sentido en la lista. */
  index?: number;
  /** URL de un SVG de ícono. Por defecto, el de Recursos; "" muestra la estrella de relleno. */
  icon?: string;
  name?: string;
  tagline?: string;
}

export interface EventCardProps {
  kind?: 'artista' | 'evento' | 'localidad';
  title: string;
  subtitle?: string;
  /** Líneas cortas: fecha, hora, escenario. */
  meta?: string[];
  locality?: 'Arena' | 'General';
  price?: string;
  image?: string;
  imageAlt?: string;
  /** Acciones (por ejemplo un Button). */
  children?: unknown;
}

export interface SponsorStripProps {
  title?: string;
  sponsors: { name?: string; src?: string }[];
}
