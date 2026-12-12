/* ══════════════════════════════════════════════════════════════
   DIVICA — Datos de la tienda de partes
   Extraídos de mdivica.github.io/partes
   11 categorías · 32 repuestos
══════════════════════════════════════════════════════════════ */

const BANNER_PARTES = {
  eyebrow:'Catálogo Oficial de Repuestos',
  title:'Partes y Repuestos<br>Originales DIVICA',
  subtitle:'Repuestos genuinos para Tanques Vacuum, Frac Tanks y equipos de transporte pesado.'
};

const CATS_P = [
  {id:'bombas',    label:'Bombas de Vacío'},
  {id:'motor',     label:'Motor y Propulsión'},
  {id:'valvulas',  label:'Válvulas'},
  {id:'filtros',   label:'Filtros'},
  {id:'bocas',     label:'Bocas de Visita y Herrajes'},
  {id:'medicion',  label:'Medición e Instrumentación'},
  {id:'seguridad', label:'Mecanismo de Seguridad'},
  {id:'mangueras', label:'Mangueras y Acoples'},
  {id:'kits',      label:'Kits de Reparación'},
  {id:'rodaje',    label:'Chasis y Rodaje'},
  {id:'altovacio', label:'Alto Vacío Especializado'}
];

const PARTES = [
 {id:1,cat:'bombas',sku:'DVB-FAN420-001',name:'Battioni Pagani FAN',sub:'Bomba de vacío',
  desc:'Bomba de vacío modelo FAN 420 / FAN 530. Ideal para tanques vacuum de 160 bls y 230 bls.',
  img:'https://cdn11.bigcommerce.com/s-rsvmdxl/images/stencil/640w/products/75190/118711/FAN420CWNF__29601.1720444854.jpg?c=2',
  compat:['Tanque Vacuum MDV-DV','Tanque Vacuum MDV-DV2'],
  specs:[['Modelo','FAN 420'],['Tipo','Bomba de vacío'],['Capacidad','420 CFM']]},

 {id:2,cat:'bombas',sku:'DVB-JRP360-002',name:'JUROP RV360',sub:'Bomba de vacío',
  desc:'Bomba de vacío JUROP RV360. Made in Italy. Ideal para tanques vacuum con capacidad de 160 bls y 230 bls.',
  img:'https://store.pikrite.com/cdn/shop/files/Pik-Rite-RV360-Image1_7dd1893b-1db1-4d7c-a032-7dcc13303a87_1200x.jpg?v=1715822116',
  compat:['Tanque vacuum 160 bls','Tanque vacuum 230 bls'],
  specs:[['Marca','JUROP'],['Modelo','RV360'],['Tipo','Bomba de vacío']]},

 {id:35,cat:'bombas',sku:'DVB-JRP420-003',name:'JUROP LC420',sub:'Bomba de vacío',
  desc:'Bomba de vacío italiana JUROP modelo LC 420. Diseñada para unidades vacuum, ofrece alto caudal con bajo mantenimiento gracias a su construcción de paletas deslizantes.',
  img:'https://store.pikrite.com/cdn/shop/files/JUROP_LC420-Vacuum-Pump-2-Image_1024x.jpg?v=1774543348',
  compat:['Tanque vacuum'],
  specs:[['Marca','JUROP'],['Modelo','LC420'],['Tipo','Bomba rotativa de paletas'],['Caudal','425 CFM'],['Vacío máximo','−0,85 bar / −25 inHg']]},

 {id:3,cat:'motor',sku:'DVM-DSL-003',name:'Motor diésel',sub:'ISUZU, DEUTZ, VM MOTORI',
  desc:'Motor diésel para accionar la bomba de vacío de forma independiente mediante acople directo, con correas o croche.',
  img:'/equipos/fotos/vacuum-160-motor-rojo.jpg',
  compat:['ISUZU','DEUTZ','VM MOTORI'],
  specs:[['Tipo','Motor diésel 3 o 4 cilindros'],['Potencia','Hasta 90 HP'],['Arranque','Eléctrico 12/24V']]},

 {id:4,cat:'bocas',sku:'DVB-BV21-004',name:'Boca de Visita 21"',sub:'Acceso al tanque — cierre hermético',
  desc:'Boca de visita de 21 pulgadas para acceso al interior del tanque vacuum o cisterna. Tapa de acero con cierre hermético.',
  img:'https://chandlervac.com/cdn/shop/products/1010-0020_21in_Manway_74e8bc2f-0727-45a9-b7c6-965686d63f32.jpg?v=1625760172',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Frac Tank'],
  specs:[['Diámetro','21" (533 mm)'],['Material','Acero A-36 / ASTM'],['Empaque','EPDM / Neoprene']]},

 {id:5,cat:'bocas',sku:'DVB-BV30-005',name:'Boca de Visita 30"',sub:'Acceso limpieza e inspección',
  desc:'Boca de visita de 30 pulgadas para acceso al interior del tanque. Ideal para limpieza, inspección y mantenimiento interno.',
  img:'https://chandlervac.com/cdn/shop/files/1012-0000_36in_Manway_d501ba30-42f4-4d9f-8df3-2e8363e802df-opt_940x.jpg?v=1742903919',
  compat:['Tanques vacuum','Frac tanks','Tanques estacionarios'],
  specs:[['Diámetro','30" (762 mm)'],['Material','Acero A-36 / ASTM'],['Empaque','EPDM / neoprene']]},

 {id:6,cat:'filtros',sku:'DVF-PRM-006',name:'Filtro Primario',sub:'Primera protección al tanque y conjunto de vacío',
  desc:'Filtro primario para el sistema de vacío. Primera barrera de protección que retiene sólidos gruesos y partículas de gran tamaño.',
  img:'https://chandlervac.com/cdn/shop/products/1010-0026-DP_20in_Primary_7ece52c9-40c8-4bb8-8b29-b0b849fa9e0b_940x.jpg?v=1625760196',
  compat:['Bomba FAN 420','JUROP RV360','Sistemas de vacío industriales'],
  specs:[['Posición','Entrada del sistema (pre-filtro)'],['Material cuerpo','Acero carbono / inoxidable'],['Elemento','Ciclón, tope de goma y esfera en A/I']]},

 {id:7,cat:'filtros',sku:'DVF-SEC-007',name:'Filtro Secundario',sub:'Segunda protección al tanque y conjunto de vacío',
  desc:'Filtro secundario de alta eficiencia. Filtra partículas finas y líquidos residuales que pasaron el primario.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/e08db00b-2b68-4b4f-816d-05cf5e6ed10b/2FF75F75-EB97-48E3-A565-AA839F02C4AF.PNG?content-type=image%2Fpng',
  compat:['Bomba FAN 420','JUROP RV360','Sistemas de vacío industriales'],
  specs:[['Posición','Línea directa a bomba'],['Tipo','Ciclón con tope de goma y esfera en A/I'],['Material','Acero ASTM A-36']]},

 {id:8,cat:'valvulas',sku:'DVV-VAC-008',name:'Válvula para vacío 1" 1/2',sub:'Protección al vacío',
  desc:'Válvula especializada para el control y regulación del sistema de vacío. Permite el corte y apertura del flujo.',
  img:'https://chandlervac.com/cdn/shop/files/MZBrassVaccumReliefValve-web_940x.jpg?v=1716307519',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Sistemas de vacío industriales'],
  specs:[['Tipo','Válvula de vacío — corte'],['Rango','hasta −18 inHg'],['Material cuerpo','Bronce']]},

 {id:9,cat:'valvulas',sku:'DVV-SBP-009',name:'Válvula de Sobrepresión 2"',sub:'Protección contra sobrepresión',
  desc:'Válvula de seguridad contra sobrepresión. Se abre automáticamente al superar la presión de trabajo.',
  img:'https://chandlervac.com/cdn/shop/files/MZBrassPressureReliefValve_940x.jpg?v=1715634697',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Tanques estacionarios'],
  specs:[['Tipo','Válvula de alivio de presión'],['Rango','hasta 30 PSI'],['Material','Bronce']]},

 {id:10,cat:'valvulas',sku:'DVV-CRD-010',name:'Válvula para Carga y Descarga 4"',sub:'Control de flujo del tanque o cisterna',
  desc:'Válvula de carga y descarga para el control del flujo del producto. Permite la operación de llenado y vaciado del tanque.',
  img:'https://cdn11.bigcommerce.com/s-rsvmdxl/images/stencil/640w/products/75728/121915/1041-0000RIV_1__83022.1726678689.jpg?c=2',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Cisternas'],
  specs:[['Tipo','Llave de bola / compuerta'],['Diámetro','4"'],['Material','Bronce o acero']]},

 {id:11,cat:'valvulas',sku:'DVV-WFR-011',name:'Válvula Mariposa Tipo Wafer',sub:'Para diferentes aplicaciones',
  desc:'Válvula mariposa tipo wafer para montaje entre flanges. Disco en acero o acero inoxidable, asiento en EPDM.',
  img:'https://www.austinhose.com/ecomm_images/items/large/bf-ln200-series-wafer-bf-01.jpg',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Frac Tank'],
  specs:[['Tipo','Mariposa / butterfly — wafer'],['Diámetros','2 a 6 pulgadas'],['Disco','Acero / acero inoxidable 316']]},

 {id:12,cat:'valvulas',sku:'DVV-BLL-012',name:'Llave de bola',sub:'Llave de paso para diferentes aplicaciones',
  desc:'Válvula de bola de paso completo (full bore) para líneas de proceso. Ideal para líneas de flujo en equipos vacuum.',
  img:'https://shop.prmfiltration.com/cdn/shop/files/ssbv100fpx1_6c9b407f-ea8d-4dd7-85e2-238cead9bca3.jpg?v=1742930067',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Frac Tanks'],
  specs:[['Tipo','Válvula de bola — paso completo'],['Diámetros','3/4" a 4"'],['Material cuerpo','Acero / bronce']]},

 {id:13,cat:'filtros',sku:'DVF-AIR-013',name:'Filtro de Admisión / Aire',sub:'Protección a la bomba de vacío',
  desc:'Filtro de admisión de aire y aspiración de la bomba de vacío. Elemento filtrante de alta capacidad.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/088878d1-6bb5-47b6-a599-36d68ea03fe0/E6D02D42-FBFE-4F2A-BFEA-71E14AE8BC2C.PNG?content-type=image%2Fpng',
  compat:['Bomba FAN 420','JUROP RV360'],
  specs:[['Tipo','Cartucho reemplazable'],['Eficiencia','99,9% partículas >10 μ'],['Diámetro','3" estándar']]},

 {id:14,cat:'medicion',sku:'DVI-VCM-014',name:'Vacuómetro −30 / +30',sub:'Medición de vacío y presión',
  desc:'Vacuómetro / manómetro compuesto con escala de −30 inHg a +30 PSI. Cuerpo de 2.5" con glicerina.',
  img:'https://store.pikrite.com/cdn/shop/products/Pik-Rite-VPG-250-4L_700x.jpg?v=1686926755',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','JUROP RV360'],
  specs:[['Tipo','Vacuómetro compuesto'],['Escala','−30 inHg a +30 PSI'],['Cuerpo','2.5" o 4" (63 o 100 mm)']]},

 {id:15,cat:'seguridad',sku:'DVS-ESF-015',name:'Esfera para Mecanismo de Seguridad',sub:'Para filtro primario y secundario',
  desc:'Esfera flotante en acero inoxidable. Al alcanzar el nivel máximo corta el paso automáticamente.',
  img:'https://www.steelsupplylp.com/uploads/product/Hollow-steel-sphere-6-inch.jpg',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2'],
  specs:[['Función','Flotador de corte automático (anti-rebose)'],['Material','Acero inoxidable'],['Diámetro','6 pulgadas']]},

 {id:16,cat:'seguridad',sku:'DVS-TGM-016',name:'Tope de Goma para Esfera',sub:'Asiento de sellado',
  desc:'Tope de goma (asiento elastomérico) para la esfera del mecanismo anti-rebose. Garantiza el sellado hermético.',
  img:'https://store.pikrite.com/cdn/shop/files/PRIA-0003_e6f65fbe-5579-4a82-b112-14d68d02cba9_700x.jpg?v=1688478136',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2'],
  specs:[['Material','EPDM'],['Diámetro','4 pulgadas'],['Función','Asiento sellante del mecanismo']]},

 {id:17,cat:'medicion',sku:'DVI-VIS-017',name:'Visor de Llenado',sub:'Indicación visual del nivel',
  desc:'Visor de nivel tipo sight glass para indicación visual del llenado del tanque durante la operación.',
  img:'https://store.pikrite.com/cdn/shop/files/SE-5_1cf47369-fdf6-4ed8-9c60-6aaca2f653be_700x.jpg?v=1688477855',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Frac Tanks'],
  specs:[['Tipo','Sight glass / visor de nivel']]},

 {id:18,cat:'mangueras',sku:'DVH-SHC-018',name:'Manguera Succión y Descarga Hidrocarburos',sub:'Trabajo pesado en equipos vacuum',
  desc:'Manguera industrial para succión y descarga de hidrocarburos (crudo, combustible, derivados).',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/22d74a97-8524-4706-bc27-4db304c38d91/e2bdfbce-13af-45d6-b909-dcbe4f480a76.png?content-type=image%2Fpng',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Frac Tanks'],
  specs:[['Aplicación','Succión y descarga de hidrocarburos'],['Diámetros','3", 4" y 6"'],['Refuerzo','Espiral de acero']]},

 {id:19,cat:'mangueras',sku:'DVH-CFB-019',name:'Manguera Conexión Filtros y Bomba',sub:'Interconexión de filtros y bomba',
  desc:'Manguera flexible para la conexión entre filtros primario/secundario y la bomba de vacío.',
  img:'https://shopstutsmans.com/wp-content/uploads/2020/09/Eldon-C-Stutsman-Inc-Hose-Chemical-Petroleum-Tank-Truck-Petroleum-SandD.jpg',
  compat:['Bomba FAN 420','JUROP RV360','Filtros primario y secundario'],
  specs:[['Diámetros','3" y 4"'],['Refuerzo','Espiral interno anti-colapso'],['Temperatura','−20 °C a +80 °C']]},

 {id:20,cat:'seguridad',sku:'DVS-LED-020',name:'Sistema de Luces Estróber LED',sub:'Señalización y seguridad vial',
  desc:'Sistema de luces estróber tipo LED para señalización de seguridad en vehículos de transporte de residuos industriales.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/46309a71-a38a-435b-93c2-363b32183fd1/8E62F5FB-B144-4A7B-9D0F-A8AA71B53712.PNG?content-type=image%2Fpng',
  compat:['Tanque Vacuum MDV-DV','MDV-DV2','Camiones vacuum'],
  specs:[['Tipo','Estróber LED'],['Color','Ámbar / azul / rojo (a pedir)'],['Voltaje','12V / 24V DC']]},

 {id:21,cat:'bocas',sku:'DVB-EMP-021',name:'Empacadura para Boca de Visita',sub:'Sellado hermético',
  desc:'Empacadura de sellado para boca de visita de tanques vacuum, cisternas y frac tanks. Neoprene resistente a hidrocarburos.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/97dd6cce-8068-4f12-b3c1-8cb0c7fae9de/a62cc5dc-7ef9-4107-b082-2c2a5433bfd3.png?content-type=image%2Fpng',
  compat:['Boca de Visita 21"','Boca de Visita 30"','Tanque Vacuum MDV-DV'],
  specs:[['Material','Neoprene'],['Diámetros','Según requerimiento'],['Espesor','1"']]},

 {id:22,cat:'bocas',sku:'DVB-HRJ-022',name:'Herrajes para Bocas de Visita',sub:'Kit completo de reemplazo',
  desc:'Set completo de herrajes para bocas de visita. Contiene punto de engrase para lubricación. Para cualquier modelo.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/24809cc0-6000-4adf-b8fa-16d387b2ec49/31cba20f-4027-461f-8f8c-a0c88f700286.png?content-type=image%2Fpng',
  compat:['Boca de Visita 21"','Boca de Visita 30"','Tanque Vacuum MDV-DV'],
  specs:[['Contenido','Kit completo de herraje']]},

 {id:23,cat:'rodaje',sku:'DVR-TRD-023',name:'Tren de Rodaje',sub:'Suspensión, ejes y frenos',
  desc:'Tren de rodaje completo para semirremolque y plataformas: ejes, suspensión, frenos y neumáticos.',
  img:'https://cdn11.bigcommerce.com/s-2wzik2aols/images/stencil/1280x1280/products/2612/14080/12K-HDS-01_main__70426.1762900255.png?c=2',
  compat:['Semirremolques vacuum','Frac Tanks','Plataformas'],
  specs:[['Componentes','Ejes, suspensión, frenos, neumáticos'],['Configuración','2 o 3 ejes'],['Piezas','Individuales o kit completo']]},

 {id:24,cat:'kits',sku:'DVK-BP-024',name:'Kit de Reparación — Battioni Pagani',sub:'Para FAN 420 y FAN 530',
  desc:'Kit completo de reparación y reconstrucción para bombas de vacío Battioni Pagani. Paletas, rodamientos y sellos.',
  img:'https://chandlervac.com/cdn/shop/files/FAN-420-rebuild-kit-web-1_940x.jpg?v=1711961087',
  compat:['Bombas Battioni Pagani — todos los modelos'],
  specs:[['Marca','Battioni Pagani'],['Contenido','Paletas, rodamientos, sellos, juntas'],['Tipo','Kit de reconstrucción completo']]},

 {id:25,cat:'kits',sku:'DVK-JRP-025',name:'Kit de Reparación — JUROP',sub:'Para RV, LC, PN y más',
  desc:'Kit de reparación y mantenimiento para bombas de vacío JUROP. Paletas, empacadura, o-rings y rodamientos.',
  img:'https://chandlervac.com/cdn/shop/files/jurop-rebuild-kit-1893000460-RV360-web_940x.jpg?v=1716413716',
  compat:['Bombas JUROP RV360','JUROP PN','JUROP PD'],
  specs:[['Marca','JUROP'],['Contenido','Paletas, empacadura, o-rings, rodamientos'],['Tipo','Kit de reparación']]},

 {id:26,cat:'kits',sku:'DVK-MK-026',name:'Kit de Reparación — MORO KAISER',sub:'Para bombas MORO KAISER',
  desc:'Kit de reparación para bombas de vacío MORO KAISER. Incluye paletas, rodamientos, sellos y empacaduras.',
  img:'https://www.morousa.com/wp-content/uploads/2023/12/PM80T-Rebuild-Kit.webp',
  compat:['Bombas MORO KAISER — todos los modelos'],
  specs:[['Marca','MORO KAISER'],['Contenido','Paletas, rodamientos, o-rings y empacadura'],['Tipo','Kit de reparación completo']]},

 {id:30,cat:'mangueras',sku:'DVH-PIR-030',name:'Manguera para Alcantarillado Piranha',sub:'Vactor, Aquatech, Vac-Con y más',
  desc:'Manguera tipo Piranha de alta resistencia para sistemas de alcantarillado, limpieza de pozos y manejo de lodos.',
  img:'https://epasales.com/cdn/shop/files/5A29E723-0422-49B9-8A55-8266E2C28072_535x.png?v=1766587917',
  compat:['Camiones vacuum de alcantarillado','Equipos de limpieza de redes','Vactor'],
  specs:[['Tipo','Piranha — alta presión'],['Diámetros','3/4" y 1"'],['Refuerzo','Espiral metálica múltiple']]},

 {id:31,cat:'mangueras',sku:'DVH-BSM-031',name:'Manguera Succión Boom Alto Vacío',sub:'Vactor / Aquatech / similares',
  desc:'Manguera de succión para boom de alto vacío mixto. Alta flexibilidad para manejo con boom articulado.',
  img:'https://jwroberts.com/wp-content/uploads/2021/09/5011_253_detail.jpg',
  compat:['SuperVacuum / Supersucker','Equipos de alto vacío','Sistemas boom articulado'],
  specs:[['Aplicación','Boom de alto vacío mixto'],['Diámetros','6" y 8"'],['Refuerzo','Espiral de acero de alta resistencia']]},

 {id:32,cat:'altovacio',sku:'DVA-HVP-032',name:'Piezas — Alto Vacío Industrial',sub:'Guzzler · Supersucker · GapVax',
  desc:'Repuestos y partes para equipos de alto vacío industrial: Guzzler, Supersucker, GapVax, Vactor y Aquatech.',
  img:'https://images.squarespace-cdn.com/content/677fe2dd9524f212e1de1b20/26915c66-0eb8-49ec-ba58-a280cd93bb04/20b20977-9551-4ac3-99c0-9b667f73d72a.png?content-type=image%2Fpng',
  compat:['Guzzler Combination Units','Supersucker','GapVax'],
  specs:[['Marcas','Guzzler, Supersucker, GapVax'],['Tipo de piezas','Bomba, válvulas, filtros, mangueras, sellos'],['Fluido','Agua, lodos, hidrocarburos, secos']]},

 {id:33,cat:'mangueras',sku:'DVH-CAM-033',name:'Acoples Tipo Camlock',sub:'Acoples rápidos para mangueras',
  desc:'Acoples de conexión rápida tipo Camlock (Cam & Groove) para mangueras industriales. Disponibles en aluminio.',
  img:'https://www.proflow-dynamics.com/media/home/AL-Group_edit.jpg',
  compat:['Mangueras de vacío y presión','Sistemas de carga y descarga','Cisternas'],
  specs:[['Tipo','Camlock'],['Norma','MIL-C-27487 / DIN 2828'],['Material','Aluminio']]},

 {id:34,cat:'bocas',sku:'DVB-AER-001',name:'Aireadores para cisternas a granel',sub:'Cementeras y material pulverizado',
  desc:'Aireadores para agilizar la descarga en cisternas de producto a granel. Instalación de tres aireadores por cono (9 en total).',
  img:'https://bulktankinc.com/wp-content/uploads/2021/02/Aerator_A201.jpg',
  compat:['Cisterna MDV-DT','Cisternas cementeras'],
  specs:[['Marca','Fabricación nacional o americanos Made in USA']]}
];

function catParte(id){ return CATS_P.find(c => c.id === id); }
function parteporId(id){ return PARTES.find(p => p.id === Number(id)) || PARTES[0]; }
