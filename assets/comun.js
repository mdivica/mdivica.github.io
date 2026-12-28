/* ══════════════════════════════════════════════════════════════
   DIVICA — Piezas comunes del sitio
   Inserta la barra de contacto, el menú y el pie en todas las
   páginas, para que no haya que repetirlos ni se desincronicen.
══════════════════════════════════════════════════════════════ */

const FOTOS_URL = '/equipos/fotos/';
const WA = 'https://wa.me/584144614433';

const LOGO = '/equipos/nuevo/logo-divica.png';

/* ── Idioma: las páginas en inglés viven en /en/ ── */
const BANDERA_VE = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#FFCC00"/><rect y="6.67" width="30" height="6.67" fill="#00247D"/><rect y="13.33" width="30" height="6.67" fill="#CF142B"/>' +
  [[9.2,11.6],[10.4,9.6],[12.2,8.2],[14.1,7.6],[15.9,7.6],[17.8,8.2],[19.6,9.6],[20.8,11.6]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r=".65" fill="#fff"/>').join('') + '</svg>';
const BANDERA_US = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#B22234"/>' +
  [1,3,5,7,9,11].map(i=>'<rect y="'+(i*20/13)+'" width="30" height="'+(20/13)+'" fill="#fff"/>').join('') +
  '<rect width="12" height="10.77" fill="#3C3B6E"/>' +
  [[2,2],[5,2],[8,2],[3.5,4.5],[6.5,4.5],[9.5,4.5],[2,7],[5,7],[8,7],[3.5,9.3],[6.5,9.3]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r=".55" fill="#fff"/>').join('') + '</svg>';
const EN = location.pathname.indexOf('/en/') === 0;
const PAR_IDIOMA = [
  ['/', '/en/'], ['/productos-divica/', '/en/products/'], ['/tanque-vacuum/', '/en/vacuum-tank-trailer/'],
  ['/frac-tank-500bls/', '/en/frac-tank/'], ['/low-boy-cargapesada/', '/en/lowboy-trailer/'],
  ['/remolque-plataforma/', '/en/flatbed-trailer/'], ['/cisterna-material-granel/', '/en/pneumatic-bulk-tanker/'],
  ['/quienes-somos/', '/en/about-us/'], ['/contacto/', '/en/contact/'],
  ['/blog-tecnico/', '/en/technical-blog/'],
  ['/que-es-un-frac-tank/', '/en/what-is-a-frac-tank/'],
  ['/que-es-un-vacuum-petrolero/', '/en/what-is-a-vacuum-truck/'],
  ['/partes-componentes/', '/en/parts-and-components/']
];
function otroIdioma(){
  const p = location.pathname;
  for(const [es, en] of PAR_IDIOMA){ if(EN && p === en) return es; if(!EN && p === es) return en; }
  return EN ? '/' : '/en/';
}
const T = EN ? {
  top: 'We build solutions for heavy haul, oil & gas and environmental services ·', cotizar: 'Get a quote', inicio: '/en/', contacto: '/en/contact/',
  idioma: 'ES', idiomaT: 'Ver en español', menuA: 'Open menu', menuC: 'Close menu',
  marcas: 'We build with components from', finT: 'We build solutions',
  finP: 'Questions, quotes or partnerships — talk directly with our engineering team.',
  wa: 'Quote on WhatsApp', llamar: 'Call now', waAria: 'Message us on WhatsApp',
  waBase: 'Hi DIVICA, I would like information about your equipment.', waEq: 'Hi DIVICA, I would like a quote for the ',
  dir: 'Av. Centenario, Sector San Onofre, Galpón #1 · Ejido 5111, Mérida, Venezuela'
} : {
  top: 'Fabricamos soluciones para el transporte de carga, Oil & Gas y gestión ambiental ·', cotizar: 'Cotizar', inicio: '/', contacto: '/contacto/',
  idioma: 'EN', idiomaT: 'View in English', menuA: 'Abrir menú', menuC: 'Cerrar menú',
  marcas: 'Trabajamos con componentes de', finT: 'Fabricamos soluciones',
  finP: 'Si tienes preguntas, necesitas más información sobre nuestros productos o servicios, o deseas trabajar con nosotros, no dudes en ponerte en contacto.',
  wa: 'Cotizar por WhatsApp', llamar: 'Llamar ahora', waAria: 'Escríbenos por WhatsApp',
  waBase: 'Hola DIVICA, necesito información sobre sus equipos.', waEq: 'Hola DIVICA, quiero cotizar el ',
  dir: 'Av. Centenario, Sector San Onofre, Galpón #1 · Ejido 5111, Mérida, Venezuela'
};   /* versión sin fondo gris (antes el PNG de Squarespace traía fondo) */

/* El mismo menú que tiene tu sitio hoy, en el mismo orden.
   Soporte NO va aquí: esa página se llega solo por el QR del
   panel de control del equipo, no desde la web. */
const PAGINAS = EN ? [
  ['/en/about-us/', 'About DIVICA'],
  ['/en/products/', 'Products'],
  ['/en/parts-and-components/', 'Parts'],
  ['/en/technical-blog/', 'Technical Blog'],
  ['/en/contact/', 'Contact']
] : [
  ['/quienes-somos/', 'DIVICA'],
  ['/productos-divica/',  'Productos'],
  ['/partes-componentes/',   'Partes y componentes'],
  ['/catalogo/', 'Catálogo'],
  ['/blog-tecnico/', 'Blog técnico'],
  ['/contacto/', 'Contacto']
];

/* ── Barra de contacto + menú ── */
function montarCabecera(activa){
  const enlaces = PAGINAS.map(([u,t]) =>
    '<a href="'+u+'"'+(u===activa?' class="on"':'')+'>'+t+'</a>').join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<div class="top"><div class="top__in">' +
      '<span>'+T.top+'</span>' +
      '<a href="tel:+584144614433">+58 414-461-4433</a><span>/</span>' +
      '<a href="tel:+584149451507">+58 414-945-1507</a><span>·</span>' +
      '<a href="mailto:ndiaz@mdivica.com">ndiaz@mdivica.com</a><span>/</span>' +
      '<a href="mailto:operaciones@mdivica.com">operaciones@mdivica.com</a>' +
    '</div></div>' +
    '<nav class="nav"><div class="nav__in">' +
      '<a class="logo" href="'+T.inicio+'"><img src="'+LOGO+'" alt="Multiservicios DIVICA, C.A."></a>' +
      '<div class="nav__links">' + enlaces + '</div>' +
      '<div class="idiomas" role="group" aria-label="Idioma / Language">' +
        '<a href="'+(EN?otroIdioma():location.pathname)+'" hreflang="es" lang="es"'+(EN?'':' class="on" aria-current="true"')+'>'+BANDERA_VE+'<span class="id__l">ESPAÑOL</span><span class="id__c">ES</span></a>' +
        '<a href="'+(EN?location.pathname:otroIdioma())+'" hreflang="en" lang="en"'+(EN?' class="on" aria-current="true"':'')+'>'+BANDERA_US+'<span class="id__l">ENGLISH</span><span class="id__c">EN</span></a>' +
      '</div>' +
      '<a class="nav__cta" href="'+T.contacto+'">'+T.cotizar+'</a>' +
      '<button class="nav__menu" type="button" aria-label="'+T.menuA+'" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div></nav>');
}

/* ── Marcas y pie ── */
const MARCAS = [
  'marca-jurop.webp', 'marca-battioni.webp', 'marca-moro-kaiser.webp', 'marca-deutz.webp',
  'marca-vm-motori.webp', 'marca-isuzu.webp', 'marca-betico.webp', 'marca-componentes.webp'
];

function montarPie(conMarcas){
  const marcas = conMarcas
    ? '<section class="mrc"><span class="t">'+T.marcas+'</span>' +
      '<div class="pista">' +
      MARCAS.concat(MARCAS).map(m =>
        '<img src="'+FOTOS_URL+m+'" alt="" loading="lazy">').join('') +
      '</div></section>'
    : '';

  const mapa = PAGINAS.map(([u,t]) => '<a href="'+u+'">'+t+'</a>').join(' · ');

  document.body.insertAdjacentHTML('beforeend', marcas +
    '<section class="fin">' +
      '<h2 class="rev">'+T.finT+'</h2>' +
      '<p class="rev">'+T.finP+'</p>' +
      '<div class="fin__b rev">' +
        '<a class="btn btn--sol" href="'+WA+'" target="_blank" rel="noopener">'+T.wa+'</a>' +
        '<a class="btn btn--claro" href="tel:+584149451507">'+T.llamar+'</a>' +
      '</div>' +
    '</section>' +
    '<footer class="pie">' +
      '<div style="margin-bottom:14px">' + mapa + '</div>' +
      '<div style="margin-bottom:14px"><a href="https://www.instagram.com/mdivica/" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/mdivica" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.linkedin.com/company/multiservicios-divica/" target="_blank" rel="noopener">LinkedIn</a></div>' +
      '© 2026 Multiservicios DIVICA, C.A. · RIF J-31713732-9<br>' +
      'Av. Centenario, Sector San Onofre, Galpón #1 · Ejido 5111, Mérida, Venezuela<br>' +
      '<a href="tel:+584149451507">0414-945-1507</a> · ' +
      '<a href="tel:+584144614433">0414-461-4433</a> · ' +
      '<a href="mailto:ndiaz@mdivica.com">ndiaz@mdivica.com</a> · ' +
      '<a href="mailto:operaciones@mdivica.com">operaciones@mdivica.com</a>' +
    '</footer>');
}

/* ── Aparición progresiva al hacer scroll ── */
function animarEntradas(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.rev').forEach(el => el.classList.add('on'));
    return;
  }
  const io = new IntersectionObserver(entradas => {
    entradas.forEach((en,i) => {
      if(en.isIntersecting){
        setTimeout(() => en.target.classList.add('on'), (i%4)*85);
        io.unobserve(en.target);
      }
    });
  }, {threshold:.1, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rev').forEach(el => io.observe(el));
}

/* ── Arranque: cada página llama a esto ── */
function arrancar(activa, conMarcas){
  montarCabecera(activa);
  montarPie(conMarcas !== false);
  animarEntradas();
  menuMovil();
  servicios();
  botonWhatsApp();
  medirContactos();
}

/* ── Menú en el teléfono (botón ☰) ── */
function menuMovil(){
  const b = document.querySelector('.nav__menu'); if(!b) return;
  const poner = abierto => { document.body.classList.toggle('menu-abierto', abierto);
    b.setAttribute('aria-expanded', abierto); b.setAttribute('aria-label', abierto ? T.menuC : T.menuA); };
  b.addEventListener('click', () => poner(!document.body.classList.contains('menu-abierto')));
  document.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', () => poner(false)));
  addEventListener('keydown', e => { if(e.key === 'Escape') poner(false); });
}

/* ── Google Analytics (G-GPRKDEGKRT, el mismo del sitio anterior) y chat de Chatbase ── */
function servicios(){
  const g = document.createElement('script'); g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=G-GPRKDEGKRT'; document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', 'G-GPRKDEGKRT');

  if(!window.chatbase || window.chatbase('getState') !== 'initialized'){
    window.chatbase = (...a) => { if(!window.chatbase.q){ window.chatbase.q = []; } window.chatbase.q.push(a); };
    window.chatbase = new Proxy(window.chatbase, { get(t, p){ if(p === 'q'){ return t.q; } return (...a) => t(p, ...a); } });
  }
  /* El chat se carga solo cuando el visitante elige "Preguntar al asistente" en el menú de ayuda (cotizar.js) */
  window.cargarChat = () => { if(document.getElementById('LIwYYQyu-GcBORGT-iCW-')) return; const s = document.createElement('script');
    s.src = 'https://www.chatbase.co/embed.min.js'; s.id = 'LIwYYQyu-GcBORGT-iCW-'; s.domain = 'www.chatbase.co';
    document.body.appendChild(s); };
  const c = document.createElement('script'); c.src = '/assets/cotizar.js';
  c.onerror = () => window.cargarChat();   /* si el menú no carga, queda el chat de siempre */
  document.body.appendChild(c);
}

/* ── Botón flotante de WhatsApp (abajo a la izquierda; el chat va a la derecha) ──
   El mensaje cambia según la página: en una ficha ya menciona el equipo. */
function botonWhatsApp(){
  let msg = T.waBase;
  try{
    if(window.FICHA_ID && typeof equipoPorId === 'function'){
      const e = equipoPorId(window.FICHA_ID);
      msg = T.waEq + e.name + (e.sku ? ' (' + e.sku + ')' : '') + '.';
    } else if(EN && /parts-and-components/.test(location.pathname)){
      msg = 'Hi DIVICA, I need information about spare parts.';
    } else if(!EN && /partes-componentes/.test(location.pathname)){
      msg = 'Hola DIVICA, necesito información sobre partes y repuestos.';
    } else if(!EN && /asistencia-tecnica/.test(location.pathname)){
      msg = 'Hola DIVICA, necesito asistencia técnica para mi equipo.';
    }
  }catch(e){}
  const a = document.createElement('a');
  a.className = 'wa-flot'; a.target = '_blank'; a.rel = 'noopener';
  a.href = WA + '?text=' + encodeURIComponent(msg);
  a.setAttribute('aria-label', T.waAria);
  a.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41"/></svg><span>'+T.wa+'</span>';
  document.body.appendChild(a);
  /* En el teléfono aparece al bajar un poco, para no tapar el título */
  const verWa = () => a.classList.toggle('wa-on', scrollY > 240); verWa(); addEventListener('scroll', verWa, {passive:true});
  const st = document.createElement('style');
  st.textContent = '.wa-flot{position:fixed;left:18px;bottom:18px;z-index:80;display:flex;align-items:center;gap:10px;height:56px;padding:0 13px;border-radius:30px;background:#25D366;color:#fff;font-weight:700;font-size:14.5px;letter-spacing:.02em;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.22);transition:transform .2s,box-shadow .2s}' +
    '.wa-flot:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.28)}' +
    '.wa-flot span{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .3s}' +
    '.wa-flot:hover span{max-width:220px;padding-right:6px}' +
    '@media(min-width:1041px){.wa-flot span{max-width:220px;padding-right:6px}}' +
    '@media(max-width:600px){.wa-flot{left:14px;bottom:14px;height:54px;padding:0 12px}.wa-flot:not(.wa-on){opacity:0;visibility:hidden}}' +
    '.idiomas{display:flex;gap:4px;margin:0 12px 0 auto;padding:3px;border:1px solid #D9DDE3;border-radius:10px;background:#fff}' +
    '.idiomas a{display:flex;align-items:center;gap:7px;padding:6px 9px;border-radius:7px;font-weight:800;font-size:13px;letter-spacing:.05em;color:#5B6573;text-decoration:none;line-height:1;white-space:nowrap}' +
    '.idiomas a.on{background:var(--navy,#1b2b44);color:#fff}' +
    '.idiomas a:not(.on):hover{color:var(--accent)}' +
    '.idiomas .flag{width:22px;height:15px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.15);flex:none}' +
    '.idiomas .id__c{display:none}' +
    '.nav__cta{white-space:nowrap}' +
    '@media(min-width:1041px) and (max-width:1320px){.idiomas .id__l{display:none}.idiomas .id__c{display:inline}}' +
    '@media(max-width:600px){.idiomas .id__l{display:none}.idiomas .id__c{display:inline}.idiomas{margin-right:8px}.idiomas a{padding:6px 7px;gap:5px}}';
  document.head.appendChild(st);
}

/* ── Medición de contactos en Google Analytics ──
   Eventos: clic_whatsapp, clic_llamada, clic_correo, formulario_enviado (con la página de origen). */
function medirContactos(){
  const ev = (nombre, extra) => { try{ gtag('event', nombre, Object.assign({pagina: location.pathname, transport_type: 'beacon'}, extra || {})); }catch(e){} };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if(!a) return;
    const h = a.getAttribute('href') || '';
    if(/wa\.me|whatsapp/i.test(h)) ev('clic_whatsapp', {boton: a.classList.contains('wa-flot') ? 'flotante' : 'pagina'});
    else if(/^tel:/i.test(h)) ev('clic_llamada');
    else if(/^mailto:/i.test(h)) ev('clic_correo');
  }, true);
  document.addEventListener('submit', e => { if(e.target && e.target.id === 'f') ev('formulario_enviado'); }, true);
}
