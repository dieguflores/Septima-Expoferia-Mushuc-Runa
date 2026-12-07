/* @ds-bundle: {"format":4,"namespace":"MushucRuna","components":[{"name":"Button"},{"name":"DateBlock"},{"name":"LocationBand"},{"name":"SenseCard"},{"name":"EventCard"},{"name":"SponsorStrip"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }

  /* Estrella de n puntas (8 = estrella andina, 4 = destello). */
  function starPoints(cx0, cy0, R, r, n) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var a = (Math.PI * i) / n - Math.PI / 2;
      var rad = i % 2 ? r : R;
      p.push((cx0 + rad * Math.cos(a)).toFixed(2) + ',' + (cy0 + rad * Math.sin(a)).toFixed(2));
    }
    return p.join(' ');
  }

  function Star(props) {
    var size = props.size || 20;
    var points = props.spark ? starPoints(12, 12, 11, 3.2, 4) : starPoints(12, 12, 11, 5.6, 8);
    return h(
      'svg',
      { className: cx('mr-star', props.className), viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', focusable: 'false' },
      h('polygon', { points: points })
    );
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant === 'secondary' ? 'secondary' : 'primary';
    var cls = cx('mr-btn', 'mr-btn--' + variant, props.className);
    if (props.href && !props.disabled) {
      return h('a', { className: cls, href: props.href, onClick: props.onClick }, props.children);
    }
    return h(
      'button',
      { className: cls, type: props.type || 'button', disabled: props.disabled, onClick: props.onClick },
      props.children
    );
  }

  /* ---------- DateBlock ---------- */
  function DateBlock(props) {
    var tone = props.tone || 'turquesa';
    var from = props.from || '05';
    var to = props.to || '09';
    var month = props.month || 'FEB';
    var slogan = props.slogan === undefined ? 'Aquí, las emociones se sienten' : props.slogan;
    return h(
      'div',
      { className: cx('mr-date', 'mr-date--' + tone, props.className) },
      h(
        'div',
        { className: 'mr-date__range', role: 'text', 'aria-label': 'Del ' + from + ' al ' + to + ' de ' + month },
        h('span', null, from),
        h(Star, { size: 36, className: 'mr-date__star' }),
        h('span', null, 'AL ' + to + ' ' + month)
      ),
      slogan
        ? h('div', { className: 'mr-date__slogan' }, h(Star, { size: 20, spark: true, className: 'mr-date__spark' }), h('span', null, slogan))
        : null
    );
  }

  /* ---------- LocationBand ---------- */
  var DEFAULT_PLACE = 'Complejo Intercultural y Deportivo Mushuc Runa · Panamericana Sur Km 12 · Vía Ambato – Riobamba';
  function LocationBand(props) {
    return h(
      'div',
      { className: cx('mr-band', props.className) },
      h(Star, { size: 18, className: 'mr-band__star' }),
      h('span', { className: 'mr-band__text' }, props.children || DEFAULT_PLACE),
      h(Star, { size: 18, className: 'mr-band__star' })
    );
  }

  /* ---------- SenseCard ---------- */
  /* Las rutas /_blob/<id> son las de este sistema; fuera de él pasa `icon`. */
  var SENSES = [
    { key: 'oido', name: 'Oído', tagline: 'Aquí, late la música', icon: '/_blob/07e2c95708b37612694917f2094b370f' },
    { key: 'olfato', name: 'Olfato', tagline: 'Despierta tus sentidos', icon: '/_blob/a7d5ecb02f6345dfbeb3edfbe09e305a' },
    { key: 'gusto', name: 'Gusto', tagline: 'Aquí, late el sabor', icon: '/_blob/0edb69190ab87d28b0c7ea02b414cc3c' },
    { key: 'memoria', name: 'Memoria', tagline: '', icon: '' },
    { key: 'tacto', name: 'Tacto', tagline: 'Siente la emoción', icon: '/_blob/32b28370e988f400dd5c4c8c739450bb' },
    { key: 'experiencia', name: 'Experiencia', tagline: '', icon: '' },
    { key: 'vista', name: 'Vista', tagline: 'Aquí, brillan las emociones', icon: '/_blob/e0a4cd55ef5aeb552e7ee70bb032ead6' }
  ];

  function SenseCard(props) {
    var base = null;
    for (var i = 0; i < SENSES.length; i++) if (SENSES[i].key === props.sense) base = SENSES[i];
    base = base || { key: props.sense || '', name: props.name || '', tagline: '', icon: '' };
    var index = props.index;
    if (index === undefined) {
      for (var j = 0; j < SENSES.length; j++) if (SENSES[j].key === base.key) index = j + 1;
    }
    var name = props.name || base.name;
    var tagline = props.tagline === undefined ? base.tagline : props.tagline;
    var icon = props.icon === undefined ? base.icon : props.icon;
    return h(
      'article',
      { className: cx('mr-sense', props.className) },
      index ? h('div', { className: 'mr-sense__num' }, (index < 10 ? '0' : '') + index) : null,
      h(
        'div',
        { className: cx('mr-sense__art', !icon && 'mr-sense__art--empty') },
        icon
          ? h('img', { src: icon, alt: '', className: 'mr-sense__img' })
          : h(Star, { size: 56, className: 'mr-sense__placeholder' })
      ),
      h('h3', { className: 'mr-sense__name' }, name),
      tagline ? h('p', { className: 'mr-sense__tagline' }, tagline) : null
    );
  }

  /* ---------- EventCard ---------- */
  var KINDS = { artista: 'Artista', evento: 'Evento', localidad: 'Localidad' };
  function EventCard(props) {
    var kind = props.kind || 'evento';
    var loc = props.locality; /* 'Arena' | 'General' */
    return h(
      'article',
      { className: cx('mr-event', props.className) },
      h(
        'div',
        { className: 'mr-event__media' },
        props.image ? h('img', { src: props.image, alt: props.imageAlt || '', className: 'mr-event__img' }) : h(Star, { size: 48, className: 'mr-event__placeholder' })
      ),
      h(
        'div',
        { className: 'mr-event__body' },
        h('div', { className: 'mr-event__kicker' }, KINDS[kind] || kind),
        h('h3', { className: 'mr-event__title' }, props.title),
        props.subtitle ? h('p', { className: 'mr-event__subtitle' }, props.subtitle) : null,
        props.meta && props.meta.length
          ? h(
              'ul',
              { className: 'mr-event__meta' },
              props.meta.map(function (m, k) {
                return h('li', { key: k }, m);
              })
            )
          : null,
        h(
          'div',
          { className: 'mr-event__foot' },
          loc ? h('span', { className: cx('mr-pill', 'mr-pill--' + String(loc).toLowerCase()) }, loc) : null,
          props.price ? h('span', { className: 'mr-event__price' }, props.price) : null,
          props.children
        )
      )
    );
  }

  /* ---------- SponsorStrip ---------- */
  function SponsorStrip(props) {
    var sponsors = props.sponsors || [];
    return h(
      'section',
      { className: cx('mr-sponsors', props.className), 'aria-label': props.title || 'Auspiciantes' },
      h('h2', { className: 'mr-sponsors__title' }, props.title || 'Auspiciantes'),
      h(
        'ul',
        { className: 'mr-sponsors__list' },
        sponsors.map(function (s, k) {
          return h(
            'li',
            { key: k, className: cx('mr-sponsors__item', !s.src && 'mr-sponsors__item--empty') },
            s.src ? h('img', { src: s.src, alt: s.name || '', className: 'mr-sponsors__logo' }) : h('span', null, s.name || 'Logo')
          );
        })
      )
    );
  }

  window.MushucRuna = {
    Button: Button,
    DateBlock: DateBlock,
    LocationBand: LocationBand,
    SenseCard: SenseCard,
    EventCard: EventCard,
    SponsorStrip: SponsorStrip,
    SENSES: SENSES
  };
})();
