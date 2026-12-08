/* ══════════════════════════════════════════════════════════════
   DIVICA — Piezas comunes del sitio
   Inserta la barra de contacto, el menú y el pie en todas las
   páginas, para que no haya que repetirlos ni se desincronicen.
══════════════════════════════════════════════════════════════ */

const SS = 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/';
const WA = 'https://wa.me/584144614433';

const LOGO = '/equipos/nuevo/logo-divica.png';   /* versión sin fondo gris (antes el PNG de Squarespace traía fondo) */

/* El mismo menú que tiene tu sitio hoy, en el mismo orden.
   Soporte NO va aquí: esa página se llega solo por el QR del
   panel de control del equipo, no desde la web. */
const PAGINAS = [
  ['/quienes-somos/', 'DIVICA'],
  ['/productos-divica/',  'Productos'],
  ['/partes-componentes/',   'Partes y componentes'],
  ['/catalogo/', 'Catálogo'],
  ['/contacto/', 'Contacto']
];

/* ── Barra de contacto + menú ── */
function montarCabecera(activa){
  const enlaces = PAGINAS.map(([u,t]) =>
    '<a href="'+u+'"'+(u===activa?' class="on"':'')+'>'+t+'</a>').join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<div class="top"><div class="top__in">' +
      '<span>Entrega en toda Venezuela · Fabricante directo — sin intermediarios ·</span>' +
      '<a href="tel:+584144614433">+58 414-461-4433</a><span>/</span>' +
      '<a href="tel:+584149451507">+58 414-945-1507</a><span>·</span>' +
      '<a href="mailto:ndiaz@mdivica.com">ndiaz@mdivica.com</a><span>/</span>' +
      '<a href="mailto:administracion@mdivica.com">administracion@mdivica.com</a>' +
    '</div></div>' +
    '<nav class="nav"><div class="nav__in">' +
      '<a class="logo" href="/"><img src="'+LOGO+'" alt="Multiservicios DIVICA, C.A."></a>' +
      '<div class="nav__links">' + enlaces + '</div>' +
      '<a class="nav__cta" href="/contacto/">Cotizar</a>' +
      '<button class="nav__menu" type="button" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div></nav>');
}

/* ── Marcas y pie ── */
const MARCAS = [
  '015a283a-02b6-40f2-a971-7cc26851a099/jurop+logo.png',
  'f0ce9243-a452-4d3d-b31e-045784de8a38/BATTIONI.png',
  '9b79359f-cfb7-4794-933b-e8fb29e5d150/moro+kaiser+logo.png',
  '1e8637e6-1ad7-45ef-9c90-2dc658e65521/Deutz_Logo.svg.png',
  'fe4d9a13-3c9f-4844-9da9-22b0e449b866/vm-motori-logo-png_seeklogo-150247.png',
  '9fb91462-b464-4663-a57c-d5a67bb53851/ISUZU.png',
  'ed695936-f78d-45fa-acf5-b1552610b2ad/betico-logo-2010.png',
  'eb70e8be-b6ab-48da-baa4-2c9e47953e4a/A6CB8F67-C94B-4CF2-A3B2-20E00DE4D153.PNG'
];

function montarPie(conMarcas){
  const marcas = conMarcas
    ? '<section class="mrc"><span class="t">Trabajamos con componentes de</span>' +
      '<div class="pista">' +
      MARCAS.concat(MARCAS).map(m =>
        '<img src="'+SS+m+'?format=300w" alt="" loading="lazy">').join('') +
      '</div></section>'
    : '';

  const mapa = PAGINAS.map(([u,t]) => '<a href="'+u+'">'+t+'</a>').join(' · ');

  document.body.insertAdjacentHTML('beforeend', marcas +
    '<section class="fin">' +
      '<h2 class="rev">Fabricamos soluciones</h2>' +
      '<p class="rev">Si tienes preguntas, necesitas más información sobre nuestros productos o servicios, o deseas trabajar con nosotros, no dudes en ponerte en contacto.</p>' +
      '<div class="fin__b rev">' +
        '<a class="btn btn--sol" href="'+WA+'" target="_blank" rel="noopener">Cotizar por WhatsApp</a>' +
        '<a class="btn btn--claro" href="tel:+584149451507">Llamar ahora</a>' +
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
      '<a href="mailto:administracion@mdivica.com">administracion@mdivica.com</a>' +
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
}

/* ── Menú en el teléfono (botón ☰) ── */
function menuMovil(){
  const b = document.querySelector('.nav__menu'); if(!b) return;
  const poner = abierto => { document.body.classList.toggle('menu-abierto', abierto);
    b.setAttribute('aria-expanded', abierto); b.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú'); };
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
  const cargarChat = () => { const s = document.createElement('script');
    s.src = 'https://www.chatbase.co/embed.min.js'; s.id = 'LIwYYQyu-GcBORGT-iCW-'; s.domain = 'www.chatbase.co';
    document.body.appendChild(s); };
  (document.readyState === 'complete') ? cargarChat() : addEventListener('load', cargarChat);
}
