/* ══════════════════════════════════════════════════════════════
   DIVICA — Parts catalog in English (Venezuela, served in English)
   Loads AFTER /assets/datos-partes.js and replaces the Spanish text.
   SKUs, photos and IDs stay in datos-partes.js.
══════════════════════════════════════════════════════════════ */

const CATS_P_EN = {
  bombas:'Vacuum Pumps', motor:'Engines & Drive', valvulas:'Valves', filtros:'Filters',
  bocas:'Manways & Hardware', medicion:'Gauges & Instruments', seguridad:'Safety Devices',
  mangueras:'Hoses & Couplings', kits:'Repair Kits', rodaje:'Chassis & Running Gear',
  altovacio:'High-Vacuum Parts'
};

const PARTES_EN = {
 1:['Battioni Pagani FAN','Vacuum pump','FAN 420 / FAN 530 vacuum pump. A good fit for 160 and 230 bbl vacuum tank trailers.',
    ['Vacuum Tank Trailer MDV-DV','Vacuum Tank Trailer MDV-DV2'],[['Model','FAN 420'],['Type','Vacuum pump'],['Airflow','420 CFM']]],
 2:['JUROP RV360','Vacuum pump','JUROP RV360 vacuum pump, made in Italy. A good fit for 160 and 230 bbl vacuum tank trailers.',
    ['160 bbl vacuum trailer','230 bbl vacuum trailer'],[['Brand','JUROP'],['Model','RV360'],['Type','Vacuum pump']]],
 35:['JUROP LC420','Vacuum pump','Italian JUROP LC 420 vacuum pump. Built for vacuum units, with high airflow and low maintenance thanks to its sliding-vane design.',
    ['Vacuum trailer'],[['Brand','JUROP'],['Model','LC420'],['Type','Rotary vane pump'],['Airflow','425 CFM'],['Max. vacuum','−0.85 bar / −25 inHg']]],
 3:['Diesel engine','ISUZU, DEUTZ, VM MOTORI','Diesel engine that drives the vacuum pump independently, by direct coupling, belts or clutch.',
    ['ISUZU','DEUTZ','VM MOTORI'],[['Type','3- or 4-cylinder diesel'],['Power','Up to 90 HP'],['Starting','Electric 12/24 V']]],
 4:['21" Manway','Tank access — airtight seal','21-inch manway for access inside the vacuum tank or tanker. Steel lid with airtight closure.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Frac tank'],[['Diameter','21" (533 mm)'],['Material','A-36 / ASTM steel'],['Gasket','EPDM / neoprene']]],
 5:['30" Manway','Cleaning and inspection access','30-inch manway for access inside the tank. Ideal for cleaning, inspection and internal maintenance.',
    ['Vacuum tanks','Frac tanks','Stationary tanks'],[['Diameter','30" (762 mm)'],['Material','A-36 / ASTM steel'],['Gasket','EPDM / neoprene']]],
 6:['Primary Filter','First protection for the tank and vacuum system','Primary filter for the vacuum system. The first barrier, it catches coarse solids and large particles.',
    ['FAN 420 pump','JUROP RV360','Industrial vacuum systems'],[['Position','System inlet (pre-filter)'],['Body','Carbon or stainless steel'],['Element','Cyclone, rubber seat and stainless ball']]],
 7:['Secondary Filter','Second protection for the tank and vacuum system','High-efficiency secondary filter. It catches fine particles and residual liquid that got past the primary.',
    ['FAN 420 pump','JUROP RV360','Industrial vacuum systems'],[['Position','Line straight to the pump'],['Type','Cyclone with rubber seat and stainless ball'],['Material','ASTM A-36 steel']]],
 8:['1-1/2" Vacuum Relief Valve','Vacuum protection','Valve to control and limit the vacuum system. Opens when the setting is reached.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Industrial vacuum systems'],[['Type','Vacuum relief valve'],['Range','Up to −18 inHg'],['Body','Bronze']]],
 9:['2" Pressure Relief Valve','Overpressure protection','Pressure safety valve. Opens automatically when working pressure is exceeded.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Stationary tanks'],[['Type','Pressure relief valve'],['Range','Up to 30 psi'],['Material','Bronze']]],
 10:['4" Load and Unload Valve','Flow control for tanks and tankers','Load and unload valve to control product flow while filling and emptying the tank.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Tankers'],[['Type','Ball or gate valve'],['Size','4"'],['Material','Bronze or steel']]],
 11:['Wafer Butterfly Valve','For many applications','Wafer-style butterfly valve that mounts between flanges. Steel or stainless disc, EPDM seat.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Frac tank'],[['Type','Butterfly — wafer'],['Sizes','2 to 6 inches'],['Disc','Steel / 316 stainless']]],
 12:['Ball Valve','Shut-off valve for many applications','Full-bore ball valve for process lines. Ideal for flow lines on vacuum units.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Frac tanks'],[['Type','Ball valve — full bore'],['Sizes','3/4" to 4"'],['Body','Steel / bronze']]],
 13:['Intake / Air Filter','Vacuum pump protection','Air intake filter for the vacuum pump suction. High-capacity filter element.',
    ['FAN 420 pump','JUROP RV360'],[['Type','Replaceable cartridge'],['Efficiency','99.9% of particles >10 μm'],['Size','3" standard']]],
 14:['Compound Gauge −30 / +30','Vacuum and pressure reading','Compound vacuum/pressure gauge, −30 inHg to +30 psi. 2.5" glycerin-filled case.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','JUROP RV360'],[['Type','Compound gauge'],['Scale','−30 inHg to +30 psi'],['Case','2.5" or 4" (63 or 100 mm)']]],
 15:['Safety Float Ball','For primary and secondary filters','Stainless steel float ball. When the level reaches the top, it shuts off flow automatically.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2'],[['Function','Automatic shut-off float (anti-overflow)'],['Material','Stainless steel'],['Diameter','6 inches']]],
 16:['Rubber Seat for Float Ball','Sealing seat','Rubber (elastomer) seat for the anti-overflow float ball. Ensures an airtight seal.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2'],[['Material','EPDM'],['Diameter','4 inches'],['Function','Sealing seat for the shut-off']]],
 17:['Sight Glass','Visual level indicator','Sight glass for a visual check of the tank level during operation.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Frac tanks'],[['Type','Sight glass / level window']]],
 18:['Hydrocarbon Suction and Discharge Hose','Heavy duty for vacuum units','Industrial hose for suction and discharge of hydrocarbons (crude, fuel, derivatives).',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Frac tanks'],[['Use','Hydrocarbon suction and discharge'],['Sizes','3", 4" and 6"'],['Reinforcement','Steel helix']]],
 19:['Filter-to-Pump Connection Hose','Links filters and pump','Flexible hose between the primary/secondary filters and the vacuum pump.',
    ['FAN 420 pump','JUROP RV360','Primary and secondary filters'],[['Sizes','3" and 4"'],['Reinforcement','Internal anti-collapse helix'],['Temperature','−20 °C to +80 °C (−4 °F to 176 °F)']]],
 20:['LED Strobe Light Kit','Road safety signaling','LED strobe lights for safety signaling on industrial waste hauling units.',
    ['Vacuum Tank Trailer MDV-DV','MDV-DV2','Vacuum trucks'],[['Type','LED strobe'],['Color','Amber / blue / red (to order)'],['Voltage','12 V / 24 V DC']]],
 21:['Manway Gasket','Airtight seal','Sealing gasket for manways on vacuum tanks, tankers and frac tanks. Hydrocarbon-resistant neoprene.',
    ['21" Manway','30" Manway','Vacuum Tank Trailer MDV-DV'],[['Material','Neoprene'],['Sizes','To order'],['Thickness','1"']]],
 22:['Manway Hardware Kit','Complete replacement kit','Complete hardware set for manways, with a grease fitting for lubrication. Fits any model.',
    ['21" Manway','30" Manway','Vacuum Tank Trailer MDV-DV'],[['Contents','Complete hardware kit']]],
 23:['Running Gear','Suspension, axles and brakes','Complete running gear for trailers and flatbeds: axles, suspension, brakes and tires.',
    ['Vacuum trailers','Frac tanks','Flatbeds'],[['Components','Axles, suspension, brakes, tires'],['Configuration','Tandem or tri-axle'],['Supply','Single parts or complete kit']]],
 24:['Repair Kit — Battioni Pagani','For FAN 420 and FAN 530','Complete repair and rebuild kit for Battioni Pagani vacuum pumps. Vanes, bearings and seals.',
    ['Battioni Pagani pumps — all models'],[['Brand','Battioni Pagani'],['Contents','Vanes, bearings, seals, gaskets'],['Type','Complete rebuild kit']]],
 25:['Repair Kit — JUROP','For RV, LC, PN and more','Repair and maintenance kit for JUROP vacuum pumps. Vanes, gasket, O-rings and bearings.',
    ['JUROP RV360 pumps','JUROP PN','JUROP PD'],[['Brand','JUROP'],['Contents','Vanes, gasket, O-rings, bearings'],['Type','Repair kit']]],
 26:['Repair Kit — MORO KAISER','For MORO KAISER pumps','Repair kit for MORO KAISER vacuum pumps. Includes vanes, bearings, seals and gaskets.',
    ['MORO KAISER pumps — all models'],[['Brand','MORO KAISER'],['Contents','Vanes, bearings, O-rings and gasket'],['Type','Complete repair kit']]],
 30:['Piranha Sewer Jetter Hose','Vactor, Aquatech, Vac-Con and more','Heavy-duty Piranha-type hose for sewer jetting, well cleaning and sludge handling.',
    ['Sewer vacuum trucks','Sewer cleaning units','Vactor'],[['Type','Piranha — high pressure'],['Sizes','3/4" and 1"'],['Reinforcement','Multiple steel spirals']]],
 31:['High-Vacuum Boom Suction Hose','Vactor / Aquatech / similar','Suction hose for combination high-vacuum booms. Very flexible for articulated boom work.',
    ['SuperVacuum / Supersucker','High-vacuum units','Articulated boom systems'],[['Use','Combination high-vacuum boom'],['Sizes','6" and 8"'],['Reinforcement','High-strength steel helix']]],
 32:['Parts — Industrial High-Vacuum','Guzzler · Supersucker · GapVax','Spare parts for industrial high-vacuum units: Guzzler, Supersucker, GapVax, Vactor and Aquatech.',
    ['Guzzler combination units','Supersucker','GapVax'],[['Brands','Guzzler, Supersucker, GapVax'],['Parts','Pump, valves, filters, hoses, seals'],['Material handled','Water, sludge, hydrocarbons, dry material']]],
 33:['Camlock Couplings','Quick couplings for hoses','Cam & groove quick-connect couplings for industrial hoses. Available in aluminum.',
    ['Vacuum and pressure hoses','Load and unload systems','Tankers'],[['Type','Camlock'],['Standard','MIL-C-27487 / DIN 2828'],['Material','Aluminum']]],
 34:['Aerators for Dry-Bulk Tankers','Cement and powder tankers','Aerators that speed up unloading on dry-bulk tankers. Three aerators per hopper (9 in total).',
    ['MDV-DT tanker','Cement tankers'],[['Origin','Made in Venezuela or imported (USA)']]]
};

CATS_P.forEach(c => { if(CATS_P_EN[c.id]) c.label = CATS_P_EN[c.id]; });
PARTES.forEach(p => { const t = PARTES_EN[p.id]; if(t){ p.name=t[0]; p.sub=t[1]; p.desc=t[2]; p.compat=t[3]; p.specs=t[4]; } });
