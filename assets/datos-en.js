/* ══════════════════════════════════════════════════════════════
   DIVICA — English catalog data (Venezuela, served in English)
   Loads AFTER /assets/datos.js and replaces the Spanish text.
   Photos, SKUs and IDs keep coming from datos.js, so galleries
   stay in sync with the Spanish site.
══════════════════════════════════════════════════════════════ */

const CATS_EN = {
  vacuum:   ['Vacuum Tanks', 'Vacuum trailers and truck-mounted units to load, haul and unload liquids, sludge and industrial waste. DIVICA\'s flagship line.'],
  almacen:  ['Frac Tanks & Storage', 'Mobile tanks on running gear and stationary tanks for on-site storage of fluids, fuel, acids and industrial water.'],
  carga:    ['Heavy Haul', 'Lowboys, flatbeds and dump trailers to move heavy equipment, containers and materials for construction, mining and oilfield work.'],
  cisterna: ['Tankers', 'Pneumatic dry-bulk tankers and fuel tankers, built to safety standards for each product.'],
  ambiental:['Environmental & Sewer', 'Combination vacuum + high-pressure water units for sewer cleaning and environmental services.'],
  medida:   ['Custom Builds', 'Engineering and fabrication of special units for oil & gas: flush-by tanks, separator trailers, decoking combos and more.']
};

const EQUIPOS_EN = {
  1: ['Vacuum Tank Trailer MDV-DV',
      'The go-to unit for loading, hauling and unloading liquids, sludge and industrial waste. A 4-cylinder diesel engine drives a heavy-duty vacuum pump on its own skid, so the trailer works independently of the tractor.',
      [['Capacity','160 bbl (6,720 US gal) · 230 bbl available'],['Vacuum pump','425 CFM'],['Vacuum relief valve','Set at −18 inHg'],['Pressure relief valve','Set at 15 psi'],['Engine','4-cylinder diesel — 90 HP'],['Running gear','Tandem axle, R20 leaf springs'],['Material','ASTM A-36 steel'],['Tare weight','8,800 kg (19,400 lb)'],['Dimensions','36.1 × 7.9 × 11.5 ft (11 × 2.40 × 3.50 m)']]],
  2: ['High-Vacuum Trailer VAC-FLOW MD',
      'High-vacuum trailer driven by a tri-lobe helical blower with its own diesel engine. Loads liquids, sludge and heavy solids in demanding jobs.',
      [['Capacity','100 bbl (4,200 US gal)'],['Blower','Tri-lobe helical'],['Airflow','≈ 5,000 CFM free air / 4,800 CFM @ 27 inHg'],['Engine','Dedicated diesel']]],
  3: ['Truck-Mounted Vacuum 60–80 BBL',
      'Vacuum unit mounted on a truck chassis for oilfield, environmental and industrial work. Its compact footprint gets into tight locations.',
      [['Capacity','60 – 80 bbl (2,520 – 3,360 US gal)'],['Mounting','Truck chassis'],['Vacuum pump','Included, with its own engine']]],
  4: ['Frac Tank MDFT-DFT',
      'Mobile 500-barrel storage tank on running gear for Venezuela\'s oilfield: produced water, industrial water, fuel and production fluids on location.',
      [['Capacity','500 bbl (21,000 US gal / 79,494 L)'],['Material','ASTM A-36 steel · 6 mm V-floor, 5 mm walls, 4 mm roof'],['Discharge','6\" front manifold with three 4\" lines'],['Fill & drain','Two 4\" front fill ports · 4\" rear drain'],['Manways','Two 21\" (side and top)'],['Running gear','Single axle · 295/80 R22.5 · moved empty']]],
  5: ['Stationary Fluid Storage Tank',
      'Temporary or permanent storage for water, chemicals and industrial fluids at plants, construction sites and production fields.',
      [['Capacity','Built to order'],['Material','ASTM A-36 carbon steel'],['Coating','Corrosion protection matched to the fluid']]],
  6: ['Lowboy Trailer MDVL-LBD',
      'Heavy-haul trailer for equipment, industrial machinery and oversize loads. Designed and configured for each job.',
      [['Load capacity','30, 60, 80, 100 and 120 metric tons'],['Axles','2, 3, 4 or more depending on the load'],['Loading ramps','Hydraulic or mechanical, by model']]],
  7: ['Heavy-Duty Flatbed Trailer',
      'Versatile trailer for conventional heavy freight, containers and industrial materials. High-strength steel with a non-slip deck.',
      [['Capacity','Up to 35 metric tons'],['Axles','Tandem or tri-axle'],['Deck','High-strength non-slip steel'],['Suspension','Reyco']]],
  8: ['Heavy-Duty Dump Trailer',
      'High-capacity unit for rock, aggregate and construction materials. Reinforced build for mining and civil works.',
      [['Type','Reinforced dump body'],['Material','High-strength structural steel'],['Operation','Hydraulic hoist']]],
  9: ['Pneumatic Dry-Bulk Tanker MDV-DT',
      'Pneumatic tanker for powdered products. Three 45° hoppers, each with its own aeration system, keep the product flowing for a fast, clean unload.',
      [['Product','Cement, lime, flour and other powders'],['Material','Carbon steel'],['Design','3 hoppers at 45°'],['Unloading','Pneumatic, aeration on each hopper']]],
  10:['Fuel Tanker',
      'Tank built to haul and store diesel or gasoline safely for energy, transport and distribution.',
      [['Product','Diesel, gasoline and derivatives'],['Material','Carbon steel'],['Safety','Built to fuel-transport standards']]],
  11:['Combination Sewer Cleaner DVMC',
      'Sewer cleaning unit that combines vacuum and high-pressure water jetting to clear and recover in one pass.',
      [['Vacuum system','High-flow rotary lobe blower'],['Jetting system','High-pressure water pump with hose reel'],['Dual mode','4-way valve: vacuum ↔ pressure']]],
  12:['Custom Builds for Oil & Gas',
      'Turnkey units for oil & gas built for tough conditions: flush-by tanks, separator trailers, mixers and crude heating.',
      [['Scope','Engineering, fabrication and commissioning'],['Codes','ASME Sec. VIII Div. 1 · ASTM A-36 · ASME relief valves'],['Refinery package','AR400/AR450 liners · flame arrestors · grounding']]]
};

/* English pages that exist today; the rest link to the Spanish page. */
const SLUG_EQUIPO_EN = {1:'/en/vacuum-tank-trailer/', 4:'/en/frac-tank/', 6:'/en/lowboy-trailer/', 7:'/en/flatbed-trailer/', 9:'/en/pneumatic-bulk-tanker/'};

CATS.forEach(c => { const t = CATS_EN[c.id]; if(t){ c.label = t[0]; c.desc = t[1]; } });
EQUIPOS.forEach(e => { const t = EQUIPOS_EN[e.id]; if(t){ e.name = t[0]; e.desc = t[1]; e.specs = t[2]; } });
urlEquipo = function(id){ return SLUG_EQUIPO_EN[Number(id)] || SLUG_EQUIPO[Number(id)] || '/en/products/'; };
