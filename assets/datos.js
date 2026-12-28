/* ══════════════════════════════════════════════════════════════
   DIVICA — Datos del catálogo
   Extraídos del index.html publicado en GitHub Pages.
   6 categorías · 12 equipos, con sus SKU, descripciones y fichas.
══════════════════════════════════════════════════════════════ */

const CATS = [
  {id:'vacuum',   label:'Tanques Vacuum',             desc:'Semirremolques y unidades sobre camión para succión, transporte y descarga de líquidos, lodos y residuos industriales. La línea insignia de DIVICA.'},
  {id:'almacen',  label:'Frac Tanks y Almacenamiento',desc:'Tanques portátiles sobre tren de rodaje y estacionarios para almacenamiento de fluidos, combustibles y agua industrial en campo.'},
  {id:'carga',    label:'Carga Pesada',               desc:'Low boys, plataformas y volquetas para el transporte de maquinaria, contenedores y materiales en los sectores construcción, minería y petróleo.'},
  {id:'cisterna', label:'Cisternas',                  desc:'Cisternas neumáticas para producto a granel y cisternas para combustibles, fabricadas bajo normas de seguridad nacionales.'},
  {id:'ambiental',label:'Ambiental y Alcantarillado', desc:'Equipos combinados de vacío + agua a alta presión para limpieza y mantenimiento de redes de alcantarillado y servicios ambientales.'},
  {id:'medida',   label:'Equipos a la Medida',        desc:'Ingeniería y fabricación de unidades especiales para la industria petrolera: flush by, separadores, combinados de decoking y más.'}
];

const EQUIPOS = [
 {id:1, cat:'vacuum', sku:'DVE-MDV-160', fotos:['/equipos/fotos/vacuum-160-blanco.jpg', '/equipos/fotos/vacuum-160-gris.jpg', '/equipos/fotos/vacuum-160-gris-mdv-dv.jpg', '/equipos/fotos/vacuum-160-mdv-dv.jpg', '/equipos/fotos/vacuum-160-blanco-motor.jpg', '/equipos/fotos/vacuum-160-motor-rojo.jpg', '/equipos/fotos/vacuum-motor-bomba.jpg', '/equipos/fotos/vacuum-160-flota-gris.jpg', '/equipos/fotos/vacuum-160-flota-gris-2.jpg', '/equipos/fotos/vacuum-160-gris-2.jpg', '/equipos/fotos/vacuum-160-gris-3.jpg', '/equipos/fotos/vacuum-160-gris-par.jpg', '/equipos/fotos/vacuum-160-gris-montana.jpg', '/equipos/fotos/vacuum-160-aerea-gris.jpg', '/equipos/fotos/vacuum-160-aerea-blancos.jpg', '/equipos/fotos/vacuum-flota-aerea-4.jpg', '/equipos/fotos/vacuum-flota-planta.jpg', '/equipos/fotos/vacuum-flota-aerea-4b.jpg', '/equipos/fotos/vacuum-flota-divica.jpg', '/equipos/fotos/vacuum-160-entrega-clientes.jpg', '/equipos/fotos/vacuum-160-par-planta.jpg', '/equipos/fotos/vacuum-160-flota-planta-2.jpg', '/equipos/fotos/vacuum-160-par-blancos.jpg', '/equipos/fotos/vacuum-160-cliente-azul.jpg', '/equipos/fotos/vacuum-160-cliente-azul-2.jpg', '/equipos/fotos/vacuum-160-blanco-2.jpg', '/equipos/fotos/vacuum-160-trasera.jpg', '/equipos/fotos/vacuum-160-trasera-2.jpg', '/equipos/fotos/vacuum-160-blanco-vertical.jpg', '/equipos/fotos/vacuum-160-negro-motor.jpg', '/equipos/fotos/vacuum-160-negro-trasera.jpg', '/equipos/fotos/vacuum-160-negro-trasera-2.jpg', '/equipos/fotos/vacuum-160-blanco-logo.jpg', '/equipos/fotos/vacuum-160-negro.jpg', '/equipos/fotos/vacuum-conjunto-motor-bomba.jpg', '/equipos/fotos/vacuum-tablero-control.jpg', '/equipos/fotos/vacuum-160-motor-detalle.jpg', '/equipos/fotos/vacuum-160-locacion-taladro.jpg', '/equipos/fotos/vacuum-160-nocturno.jpg', '/equipos/fotos/vacuum-en-campo.jpg', '/equipos/fotos/vacuum-160-operacion.jpg', '/equipos/fotos/vacuum-160-aplicaciones-campo.jpg', '/equipos/fotos/vacuum-160-seguridad.jpg', '/equipos/fotos/vacuum-160-manejo-lodos.jpg'], name:'Tanque Vacuum MDV-DV',
  desc:'El equipo de referencia para recolección, transporte y descarga de líquidos, lodos y residuos industriales en Venezuela. Conjunto motor diésel de 4 cilindros acoplado a una robusta bomba de vacío, para operaciones de alto rendimiento.',
  img:'/equipos/fotos/tarjeta-vacuum.jpg',
  specs:[['Capacidad','160 bbl (25.440 L) · disponible 230 bbl'],
         ['Bomba de vacío','425 CFM'],
         ['Válvula de seguridad de vacío','Calibrada a −18 inHg'],
         ['Presión de trabajo','15 PSI'],
         ['Motor','Diésel 4 cilindros — 90 HP'],
         ['Tren de rodaje','2 ejes'],
         ['Material','Acero ASTM A-36']]},

 {id:2, cat:'vacuum', sku:'DVE-VFMD-100', fotos:['/equipos/fotos/alto-vacio-vacflow-portada.jpg', '/equipos/fotos/alto-vacio-vacflow-md.jpg', '/equipos/fotos/vacflow-limpieza-tanques.jpg', '/equipos/fotos/vacflow-recuperacion-derrames.jpg'], name:'Alto Vacío VAC-FLOW MD',
  desc:'Sistema de alto vacío tipo semirremolque impulsado por blower tri-lobular helicoidal con motor diésel independiente. Succiona líquidos, lodos y sólidos en operaciones exigentes.',
  img:'/equipos/fotos/alto-vacio-vacflow-portada.jpg',
  specs:[['Capacidad','100 bbl (≈ 15.900 L)'],
         ['Blower','Tri-lobular helicoidal'],
         ['Caudal','≈ 5.000 CFM libre / 4.800 CFM @ 27 inHg'],
         ['Motor','Diésel independiente']]},

 {id:3, cat:'vacuum', sku:'DVE-VSC-080', name:'Vacuum sobre Camión 60–80 BLS',
  desc:'Unidad de succión al vacío montada sobre camión, diseñada para operaciones exigentes en la industria petrolera, ambiental e industrial. Su formato compacto facilita el acceso a sitios difíciles.',
  img:'/equipos/fotos/vacuum-sobre-camion-divica.jpg',
  specs:[['Capacidad','60 – 80 bbl según configuración'],
         ['Montaje','Sobre chasis de camión'],
         ['Bomba de vacío','Incluida, con motor propio']]},

 {id:4, cat:'almacen', sku:'DVE-MDFT-500', fotos:['/equipos/fotos/frac-tank-500-flota-azul.jpg', '/equipos/fotos/frac-tank-500-campo.jpg', '/equipos/fotos/frac-tank-500-flota-azul-2.jpg', '/equipos/fotos/frac-tank-500-trailer.jpg', '/equipos/fotos/frac-tank-500-par-trailer.jpg', '/equipos/fotos/frac-tank-500-campo-2.jpg', '/equipos/fotos/frac-tank-500-flota-campo.jpg', '/equipos/fotos/frac-tank-500-negro-campo.jpg', '/equipos/fotos/frac-tank-500-negro-largo.jpg', '/equipos/fotos/frac-tank-500-negro-escalera.jpg', '/equipos/fotos/frac-tank-500-carretera.jpg', '/equipos/fotos/frac-tank-500-negro.jpg', '/equipos/fotos/frac-tank-500-operacion.jpg'], name:'Frac Tank MDFT-DFT',
  desc:'Tanque de almacenamiento portátil de 500 barriles sobre tren de rodaje para la industria petrolera: agua de formación, agua industrial, combustibles y fluidos de producción.',
  img:'/equipos/fotos/tarjeta-frac-tank.jpg',
  specs:[['Capacidad','500 bbl (79.494 L)'],
         ['Material','Acero ASTM A-36, con piso en V'],
         ['Descarga','Manifold frontal 6\" con 3 líneas de 4\"'],
         ['Carga y drenaje','2 puertos de carga de 4\" · drenaje trasero de 4\"'],
         ['Bocas de visita','2 de 21\" (lateral y superior)'],
         ['Tren de rodaje','1 eje · se traslada vacío']]},

 {id:5, cat:'almacen', sku:'DVE-TES-001', name:'Tanque Estacionario para Fluidos',
  desc:'Solución segura para almacenamiento temporal o permanente de agua, químicos y fluidos industriales. Adaptable a plantas industriales, obras civiles y campos de producción.',
  img:'/equipos/fotos/tanque-estacionario-divica.jpg',
  specs:[['Capacidad','A requerimiento del cliente'],
         ['Material','Acero al carbono ASTM A-36'],
         ['Recubrimiento','Anticorrosivo según fluido a almacenar']]},

 {id:6, cat:'carga', sku:'DVE-LBD-120', fotos:['/equipos/fotos/low-boy-3ejes-rampas.jpg', '/equipos/fotos/low-boy-rampas-trasera.jpg', '/equipos/fotos/low-boy-3ejes-carretera.jpg', '/equipos/fotos/low-boy-cuello.jpg', '/equipos/fotos/low-boy-cuello-desmontable.jpg', '/equipos/fotos/low-boy-cama-baja-galpon.jpg', '/equipos/fotos/low-boy-con-taladro.jpg'], name:'Low Boy MDVL-LBD',
  desc:'Semirremolque especializado para el transporte de maquinaria pesada, equipos industriales y cargas sobredimensionadas. Se diseña y configura a la medida de cada operación.',
  img:'/equipos/fotos/tarjeta-low-boy.jpg',
  specs:[['Capacidad de carga','30, 60, 80, 100 y 120 toneladas'],
         ['Configuraciones','2, 3, 4 y más ejes según carga'],
         ['Rampa de acceso','Hidráulica o mecánica según modelo']]},

 {id:7, cat:'carga', sku:'DVE-PLT-035', fotos:['/equipos/fotos/plataforma-2ejes-logo.jpg', '/equipos/fotos/plataforma-2ejes.jpg', '/equipos/fotos/plataforma-3ejes.jpg', '/equipos/fotos/plataforma-carga-pesada.jpg', '/equipos/fotos/plataforma-carga-pesada-2.jpg', '/equipos/fotos/plataforma-con-generador.jpg', '/equipos/fotos/plataforma-2ejes-detalle.jpg'], name:'Plataforma de Carga Pesada',
  desc:'Semirremolque versátil para transporte de carga pesada convencional, contenedores o materiales industriales. Fabricada en acero de alta resistencia con piso antideslizante.',
  img:'/equipos/fotos/plataforma-carga-pesada.jpg',
  specs:[['Capacidad','Hasta 35 toneladas'],
         ['Ejes','2 y 3 ejes'],
         ['Piso','Acero de alta resistencia antideslizante'],
         ['Suspensión','Reyco']]},

 {id:8, cat:'carga', sku:'DVE-VLQ-001', name:'Volqueta para Carga Pesada',
  desc:'Equipo de alta capacidad para el traslado de materiales rocosos, áridos o de construcción. Construcción reforzada para entornos exigentes como minería y obra civil.',
  img:'/equipos/fotos/volqueta-divica.jpg',
  specs:[['Tipo','Volqueta / batea de volteo reforzada'],
         ['Material','Acero de alta resistencia estructural'],
         ['Accionamiento','Sistema hidráulico de volteo']]},

 {id:9, cat:'cisterna', sku:'DVE-MDVDT-01', fotos:['/equipos/fotos/cisterna-granel-28m3-portada.jpg', '/equipos/fotos/cisterna-granel-28m3-lateral.jpg', '/equipos/fotos/cisterna-granel-28m3-trasera.jpg', '/equipos/fotos/cisterna-granel-28m3-frontal.jpg', '/equipos/fotos/cisterna-granel-soplador.jpg', '/equipos/fotos/cisterna-granel-divica.jpg', '/equipos/fotos/cisterna-granel-divica-2.jpg', '/equipos/fotos/cisterna-granel-divica-3.jpg', '/equipos/fotos/cisterna-granel-divica-4.jpg', '/equipos/fotos/cisterna-granel-aireadores.jpg', '/equipos/fotos/cisterna-granel-soplador-d807.jpg'], name:'Cisterna para Producto a Granel MDV-DT',
  desc:'Cisterna neumática para el transporte de productos pulverizados. Su diseño con tres conos a 45° optimiza la descarga: cada cono cuenta con un sistema de aireación que fluidifica el producto.',
  img:'/equipos/fotos/cisterna-granel-divica.jpg',
  specs:[['Producto','Cemento, cal, harina y pulverizados'],
         ['Material','Acero al carbono'],
         ['Diseño','3 conos con inclinación de 45°'],
         ['Descarga','Neumática con aireadores por cono']]},

 {id:10, cat:'cisterna', sku:'DVE-CCB-001', name:'Cisterna para Combustibles',
  desc:'Tanque diseñado para el transporte y almacenamiento seguro de diésel o gasolina. Cumple con normas de seguridad para aplicaciones en energía, transporte y distribución.',
  img:'/equipos/fotos/cisterna-combustible-divica.jpg',
  specs:[['Producto','Diésel, gasolina y derivados'],
         ['Material','Acero al carbono'],
         ['Seguridad','Normas para transporte de combustibles']]},

 {id:11, cat:'ambiental', sku:'DVE-DVMC-01', name:'Equipo Mixto de Alcantarillado DVMC',
  desc:'Equipo diseñado para la limpieza y mantenimiento eficiente de redes de alcantarillado. Combina sistema de succión por vacío y agua a alta presión para desobstruir y aspirar en una sola unidad.',
  img:'/equipos/fotos/equipo-alcantarillado-divica.jpg',
  specs:[['Sistema de vacío','Soplador de lóbulos de alto caudal'],
         ['Sistema hidrojet','Bomba de agua a alta presión con carrete'],
         ['Modo dual','Válvula de 4 vías: succión ↔ presión']]},

 {id:12, cat:'medida', sku:'DVE-CUSTOM', fotos:['/equipos/fotos/equipo-a-la-medida-divica.jpg', '/equipos/fotos/fabricacion-soldadura.jpg', '/equipos/fotos/fabricacion-hse.jpg'], name:'Soluciones a la Medida — Industria Petrolera',
  desc:'Fabricamos soluciones integrales para la industria petrolera, diseñadas para operar en entornos exigentes: tanques para equipos flush by, remolques para separadores, mezcladores y calentamiento de crudo.',
  img:'/equipos/fotos/equipo-a-la-medida-divica.jpg',
  specs:[['Alcance','Ingeniería, fabricación y puesta en marcha'],
         ['Normas','ASME Secc. VIII Div. 1 · ASTM A-36 · alivios ASME'],
         ['Paquete refinería','Forros antidesgaste · arrestallamas · puesta a tierra']]}
];

function equipoPorId(id){ return EQUIPOS.find(e => e.id === Number(id)) || EQUIPOS[0]; }
function catPorId(id){ return CATS.find(c => c.id === id); }


/* Fotos de cada equipo: la primera de "fotos" es la portada de la ficha.
   Si un equipo no tiene "fotos", se usa su "img". */
function fotosDe(e){ return (e.fotos && e.fotos.length) ? e.fotos : [e.img]; }
function urlFoto(u, ancho){
  return u;   /* todas las fotos están en GitHub (/equipos/fotos/) */
}

/* Dirección de la ficha de cada equipo (las 5 primeras son las mismas del sitio anterior) */
const SLUG_EQUIPO = {"1":"/tanque-vacuum/","2":"/alto-vacio-vacflow/","3":"/vacuum-sobre-camion/","4":"/frac-tank-500bls/","5":"/tanque-estacionario/","6":"/low-boy-cargapesada/","7":"/remolque-plataforma/","8":"/volqueta/","9":"/cisterna-material-granel/","10":"/cisterna-combustible/","11":"/equipo-alcantarillado/","12":"/soluciones-a-la-medida/"};
function urlEquipo(id){ return SLUG_EQUIPO[Number(id)] || '/productos-divica/'; }
