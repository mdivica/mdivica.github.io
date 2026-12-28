/* ══════════════════════════════════════════════════════════════
   DIVICA — Cotización por equipo y menú de ayuda (ES / EN)
   Lo carga comun.js en todas las páginas.
   · Para cambiar preguntas: edita PREG_ES y PREG_EN.
   · La solicitud llega por correo (FormSubmit) a ndiaz@mdivica.com
     con copia a operaciones@mdivica.com, y se puede enviar por WhatsApp.
   · El chat de Chatbase solo se carga si el visitante lo pide.
══════════════════════════════════════════════════════════════ */
(function(){
  const en = location.pathname.indexOf('/en/') === 0;
  const TEL = 'https://wa.me/584144614433';

  /* [pregunta, opción, opción…]  Sin opciones = campo para escribir */
  const NS = 'No estoy seguro', NE = 'Not sure';
  const PREG_ES = [
    [1,'Tanque Vacuum',[['Capacidad','160 barriles','220 barriles',NS],['Uso principal','Petróleo','Saneamiento','Gestión ambiental','Otro']]],
    [2,'Alto Vacío HYDRAVAC-MD',[['Material a succionar','Lodos','Sólidos o material seco','Recuperación de crudo','Otro']]],
    [3,'Vacuum sobre camión',[['Capacidad','60 barriles','80 barriles',NS],['¿Ya tienes el camión?','Sí','No']]],
    [4,'Frac Tank 500 barriles',[['Fluido a almacenar','Agua','Combustible','Fluidos de producción','Otro']]],
    [5,'Tanque estacionario',[['Capacidad que necesitas'],['Fluido a almacenar']]],
    [6,'Low Boy',[['Tonelaje','30 toneladas','60 toneladas','80 toneladas','100 toneladas','120 toneladas',NS],['Rampa','Hidráulica','Mecánica',NS]]],
    [7,'Plataforma',[['Ejes','2 ejes','3 ejes',NS]]],
    [8,'Volqueta',[['Material a transportar']]],
    [9,'Cisterna para producto a granel',[['Producto','Cemento','Cal','Harina','Otro']]],
    [10,'Cisterna para combustible',[['Producto','Diésel','Gasolina','Otro'],['Capacidad que necesitas']]],
    [11,'Equipo mixto de alcantarillado',[['Montaje','Sobre camión','Semirremolque',NS]]],
    [12,'Equipo a la medida',[['¿Qué necesitas fabricar?']]],
    [13,'Partes y repuestos',[['¿Qué pieza necesitas?'],['Equipo o modelo']]]
  ];
  const PREG_EN = [
    [1,'Vacuum Tank Trailer',[['Capacity','160 barrels','220 barrels',NE],['Main use','Oilfield','Sanitation','Environmental','Other']]],
    [2,'High-Vacuum HYDRAVAC-MD',[['Material to load','Sludge','Solids or dry material','Crude recovery','Other']]],
    [3,'Truck-mounted vacuum',[['Capacity','60 barrels','80 barrels',NE],['Do you have the truck?','Yes','No']]],
    [4,'500-barrel Frac Tank',[['Fluid to store','Water','Fuel','Production fluids','Other']]],
    [5,'Stationary tank',[['Capacity you need'],['Fluid to store']]],
    [6,'Lowboy',[['Tonnage','30 metric tons','60 metric tons','80 metric tons','100 metric tons','120 metric tons',NE],['Ramp','Hydraulic','Mechanical',NE]]],
    [7,'Flatbed',[['Axles','Tandem','Tri-axle',NE]]],
    [8,'Dump trailer',[['Material to haul']]],
    [9,'Dry-bulk tanker',[['Product','Cement','Lime','Flour','Other']]],
    [10,'Fuel tanker',[['Product','Diesel','Gasoline','Other'],['Capacity you need']]],
    [11,'Combination sewer cleaner',[['Mounting','Truck','Trailer',NE]]],
    [12,'Custom build',[['What do you need built?']]],
    [13,'Parts',[['Which part do you need?'],['Equipment or model']]]
  ];
  const PREG = en ? PREG_EN : PREG_ES;
  const X = en ? {
    t:'Get a quote', s:'Tell us what you need and a specialist will reply.', eq:'Equipment', cant:'Quantity', mas:'4 or more',
    nota:'Anything else? (optional)', nom:'Name', wa:'WhatsApp or phone', emp:'Company (optional)', mail:'Email (optional)',
    env:'Request quote', envd:'Sending…', cer:'Close', eN:'Enter your name.', eW:'Enter a valid phone number, with area code.', eM:'Check the email address.',
    ok:'Request sent', okp:'We received your request. For a faster reply, send it on WhatsApp too.', okw:'Send it on WhatsApp too',
    mal:'We could not send the email', malp:'Send your request on WhatsApp so it reaches us.', malw:'Send on WhatsApp',
    hola:'Hi DIVICA, I would like a quote:', eqm:'Equipment', ni:'not specified',
    ay:'Help', h:'How can we help?', m1:'Request a quote', m2:'Parts', m3:'Technical support', m4:'Chat on WhatsApp', m5:'Ask our assistant', cc:'Close chat',
    s3:'Hi DIVICA, I need technical support for my equipment.', s4:'Hi DIVICA, I would like information about your equipment.'
  } : {
    t:'Pide tu cotización', s:'Dinos qué necesitas y un especialista te responde.', eq:'Equipo', cant:'Cantidad', mas:'4 o más',
    nota:'¿Algo más que debamos saber? (opcional)', nom:'Nombre', wa:'WhatsApp o teléfono', emp:'Empresa (opcional)', mail:'Correo (opcional)',
    env:'Pedir cotización', envd:'Enviando…', cer:'Cerrar', eN:'Escribe tu nombre.', eW:'Escribe un teléfono válido, con código de área.', eM:'Revisa el correo.',
    ok:'Solicitud enviada', okp:'Recibimos tu solicitud. Si quieres una respuesta más rápida, envíala también por WhatsApp.', okw:'Enviar también por WhatsApp',
    mal:'No pudimos enviar el correo', malp:'Envía tu solicitud por WhatsApp para que nos llegue.', malw:'Enviar por WhatsApp',
    hola:'Hola DIVICA, quiero una cotización:', eqm:'Equipo', ni:'sin indicar',
    ay:'Ayuda', h:'¿En qué te ayudamos?', m1:'Cotizar un equipo', m2:'Partes y repuestos', m3:'Soporte técnico', m4:'Escribir por WhatsApp', m5:'Preguntar al asistente', cc:'Cerrar chat',
    s3:'Hola DIVICA, necesito asistencia técnica para mi equipo.', s4:'Hola DIVICA, necesito información sobre sus equipos.'
  };

  const st = document.createElement('style');
  st.textContent = [
    '.cz{border:0;padding:0;margin:auto;width:min(620px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;border-radius:14px;background:#fff;color:#111827;box-shadow:0 30px 80px rgba(0,0,0,.35)}',
    '.cz::backdrop{background:rgba(17,31,52,.62)}',
    '.cz__h{position:sticky;top:0;z-index:1;display:flex;align-items:flex-start;gap:12px;padding:20px 22px 16px;background:#1B2F4E;color:#fff}',
    '.cz__h h2{font-size:26px;color:#fff;margin:0}.cz__h p{margin:8px 0 0;font-size:15px;color:rgba(255,255,255,.8);line-height:1.4}',
    '.cz__x{margin-left:auto;flex:none;width:40px;height:40px;border-radius:9px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font-size:20px;line-height:1;cursor:pointer}',
    '.cz form,.cz__fin{padding:18px 22px 22px}',
    '.cz__g{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}.cz__g .an{grid-column:1/-1}',
    '.cz label{display:block;font-size:13.5px;font-weight:700;margin-bottom:5px;color:#374151}',
    '.cz input,.cz select,.cz textarea{width:100%;min-height:46px;padding:10px 12px;border:1px solid #C9CED6;border-radius:9px;background:#fff;color:#111827;font:500 16px Barlow,system-ui,sans-serif}',
    '.cz textarea{min-height:76px;resize:vertical}.cz [aria-invalid=true]{border-color:#B42318}',
    '.cz__e{color:#B42318;font-size:14.5px;font-weight:600;min-height:22px;margin:0 0 8px}',
    '.cz .btn{width:100%;text-align:center}.cz .btn[disabled]{opacity:.6;cursor:default}.cz .miel{position:absolute;left:-9999px;width:1px;height:1px}',
    '.cz__fin h3{font-size:24px;margin-bottom:12px}.cz__fin p{margin-bottom:18px;color:#4B5563}',
    '.ay{position:fixed;right:18px;bottom:18px;z-index:80;display:flex;flex-direction:column;align-items:flex-end;gap:10px}',
    '.ay__b{height:56px;padding:0 20px;border:0;border-radius:30px;background:var(--accent,#D05F1B);color:#fff;font:700 15px Barlow,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22)}',
    '.ay__m{width:264px;background:#fff;border:1px solid #E4E6EA;border-radius:14px;box-shadow:0 18px 44px rgba(17,31,52,.24);overflow:hidden}.ay__m[hidden]{display:none}',
    '.ay__m strong{display:block;padding:14px 16px;background:#1B2F4E;color:#fff;font-size:15.5px}',
    '.ay__m button,.ay__m a{display:block;width:100%;text-align:left;padding:13px 16px;border:0;border-top:1px solid #E4E6EA;background:#fff;color:#1B2F4E;font:700 15px Barlow,system-ui,sans-serif;cursor:pointer}',
    '.ay__m button:hover,.ay__m a:hover{background:#FEF3EC;color:#B8511A}',
    '#chatbase-bubble-button,#chatbase-message-bubbles{display:none!important}',
    '@media(max-width:600px){.cz__g{grid-template-columns:1fr}.cz__h{padding:16px 16px 14px}.cz form,.cz__fin{padding:16px}.ay{right:14px;bottom:14px}.ay__b{height:54px}.ay:not(.ay-on){opacity:0;visibility:hidden}}'
  ].join('');
  document.head.appendChild(st);

  const mk = (tag, props, ...hijos) => { const e = document.createElement(tag);
    for(const k in (props || {})){ if(k in e && k !== 'list') e[k] = props[k]; else e.setAttribute(k, props[k]); }
    e.append(...hijos); return e; };
  const evento = (n, x) => { try{ gtag('event', n, Object.assign({pagina: location.pathname}, x || {})); }catch(e){} };
  let num = 0;
  const campo = (texto, control, ancho) => { control.id = 'cz' + (++num);
    return mk('div', ancho ? {className:'an'} : {}, mk('label', {htmlFor: control.id}, texto), control); };
  const lista = (ops, vacia) => { const s = mk('select'); if(vacia) s.add(new Option(en ? 'Choose…' : 'Elige…', '')); ops.forEach(o => s.add(new Option(o, o))); return s; };

  let dlg = null;
  function abrir(id){
    if(dlg) dlg.remove();
    const eq = mk('select'); PREG.forEach(p => eq.add(new Option(p[1], p[0])));
    if(id && PREG.some(p => p[0] === Number(id))) eq.value = String(id);
    const det = mk('div', {className:'cz__g'});
    const cant = lista(['1','2','3',X.mas]);
    const nota = mk('textarea', {maxLength: 600});
    const nom = mk('input', {type:'text', autocomplete:'name', maxLength:80});
    const wa = mk('input', {type:'tel', autocomplete:'tel', maxLength:30});
    const emp = mk('input', {type:'text', autocomplete:'organization', maxLength:100});
    const mail = mk('input', {type:'email', autocomplete:'email', maxLength:120});
    const miel = mk('input', {type:'text', className:'miel', tabIndex:-1, autocomplete:'off', 'aria-hidden':'true'});
    const err = mk('p', {className:'cz__e', 'aria-live':'polite'});
    const btn = mk('button', {type:'submit', className:'btn btn--sol'}, X.env);
    let resp = [];
    const pintar = () => { det.replaceChildren(); resp = [];
      PREG.find(p => p[0] === Number(eq.value))[2].forEach(q => {
        const c = q.length > 1 ? lista(q.slice(1), true) : mk('input', {type:'text', maxLength:140});
        resp.push([q[0], c]); det.append(campo(q[0], c)); });
      det.append(campo(X.cant, cant)); };
    eq.onchange = pintar; pintar();
    const f = mk('form', {noValidate:true},
      mk('div', {className:'cz__g'}, campo(X.eq, eq, true)), det,
      mk('div', {className:'cz__g'}, campo(X.nota, nota, true), campo(X.nom, nom), campo(X.wa, wa), campo(X.emp, emp), campo(X.mail, mail)),
      miel, err, btn);
    const x = mk('button', {type:'button', className:'cz__x', 'aria-label':X.cer}, '✕');
    dlg = mk('dialog', {className:'cz', 'aria-label':X.t},
      mk('div', {className:'cz__h'}, mk('div', {}, mk('h2', {}, X.t), mk('p', {}, X.s)), x), f);
    x.onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
    [nom, wa, mail].forEach(c => c.addEventListener('input', () => { c.removeAttribute('aria-invalid'); err.textContent = ''; }));
    const falla = (c, m) => { c.setAttribute('aria-invalid','true'); err.textContent = m; c.focus(); };

    f.addEventListener('submit', async e => {
      e.preventDefault(); if(miel.value) return;
      if(!nom.value.trim()) return falla(nom, X.eN);
      if(wa.value.replace(/\D/g,'').length < 10) return falla(wa, X.eW);
      if(mail.value.trim() && !mail.checkValidity()) return falla(mail, X.eM);
      const nombreEq = eq.selectedOptions[0].text;
      const filas = [[X.eqm, nombreEq]].concat(resp.map(r => [r[0], r[1].value.trim() || X.ni]), [[X.cant, cant.value]]);
      if(nota.value.trim()) filas.push([X.nota.replace(/ \(.*\)$/,''), nota.value.trim()]);
      filas.push([X.nom, nom.value.trim()], [X.wa, wa.value.trim()]);
      if(emp.value.trim()) filas.push([X.emp.replace(/ \(.*\)$/,''), emp.value.trim()]);
      const texto = X.hola + '\n' + filas.map(r => '• ' + r[0] + ': ' + r[1]).join('\n');
      const cuerpo = {_subject:'🔔 Cotización web — ' + nombreEq, _template:'table', _captcha:'false', _cc:'operaciones@mdivica.com'};
      if(mail.value.trim()){ cuerpo._replyto = mail.value.trim(); filas.push([X.mail.replace(/ \(.*\)$/,''), mail.value.trim()]); }
      filas.forEach(r => cuerpo[r[0]] = r[1]);
      cuerpo['Página'] = location.origin + location.pathname;
      btn.disabled = true; btn.textContent = X.envd;
      let ok = false; const corte = new AbortController(); const reloj = setTimeout(() => corte.abort(), 15000);
      try{
        const r = await fetch('https://formsubmit.co/ajax/ndiaz@mdivica.com', {method:'POST', signal:corte.signal,
          headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify(cuerpo)});
        const j = await r.json(); ok = r.ok && String(j.success) === 'true';
      }catch(_){}
      clearTimeout(reloj);
      evento(ok ? 'cotizacion_enviada' : 'cotizacion_error', {equipo: nombreEq});
      const fin = mk('div', {className:'cz__fin', tabIndex:-1, 'aria-live':'polite'}, mk('h3', {}, ok ? X.ok : X.mal), mk('p', {}, ok ? X.okp : X.malp),
        mk('a', {className:'btn btn--sol', href: TEL + '?text=' + encodeURIComponent(texto), target:'_blank', rel:'noopener'}, ok ? X.okw : X.malw));
      f.replaceWith(fin); fin.focus();
    });
    document.body.appendChild(dlg); dlg.showModal();
    evento('cotizacion_abierta', {equipo: eq.selectedOptions[0].text});
  }
  window.abrirCotizacion = abrir;

  /* Botones "Cotizar" del menú y "Cotizar este equipo" de cada ficha.
     Si este archivo no cargara, siguen funcionando como enlaces normales. */
  const enContacto = /^\/(en\/)?contact(o)?\/$/.test(location.pathname);
  document.addEventListener('click', e => {
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const a = e.target.closest && e.target.closest('a'); if(!a) return;
    if(a.id === 'fWa'){ e.preventDefault(); e.stopImmediatePropagation(); abrir(window.FICHA_ID); }
    else if(a.classList.contains('nav__cta') && !enContacto){ e.preventDefault(); abrir(window.FICHA_ID || (/part(e)?s-/.test(location.pathname) ? 13 : 0)); }
  }, true);

  /* ── Menú de ayuda (abajo a la derecha) ── */
  let chat = false;
  const menu = mk('div', {className:'ay__m', hidden:true, id:'ayMenu'});
  const b = mk('button', {type:'button', className:'ay__b', 'aria-expanded':'false', 'aria-controls':'ayMenu'}, X.ay);
  const poner = v => { menu.hidden = !v; b.setAttribute('aria-expanded', String(v)); };
  const op = (t, fn) => { const o = mk('button', {type:'button'}, t); o.onclick = () => { poner(false); fn(); }; return o; };
  const enl = (t, msg) => { const o = mk('a', {href: TEL + '?text=' + encodeURIComponent(msg), target:'_blank', rel:'noopener'}, t); o.addEventListener('click', () => poner(false)); return o; };
  const cerrarChat = () => { try{ window.chatbase.close(); }catch(e){} chat = false; b.textContent = X.ay; };
  function preguntar(){
    const abre = () => { try{ window.chatbase.open(); }catch(e){} };
    chat = true; b.textContent = X.cc; evento('chat_abierto');
    if(document.getElementById('LIwYYQyu-GcBORGT-iCW-')) return abre();
    if(typeof window.cargarChat === 'function') window.cargarChat();
    let n = 0; const t = setInterval(() => { n++;
      if(document.getElementById('chatbase-bubble-window')){ clearInterval(t); setTimeout(abre, 400); }
      else if(n > 60){ clearInterval(t); chat = false; b.textContent = X.ay; } }, 250);
  }
  menu.append(mk('strong', {}, X.h), op(X.m1, () => abrir(window.FICHA_ID)), op(X.m2, () => abrir(13)), enl(X.m3, X.s3), enl(X.m4, X.s4), op(X.m5, preguntar));
  /* Si cierran el chat con su propia X, el botón vuelve a decir Ayuda */
  let visto = false; setInterval(() => { if(!chat){ visto = false; return; }
    const v = document.getElementById('chatbase-bubble-window'); const ab = !!v && getComputedStyle(v).display !== 'none';
    if(ab) visto = true; else if(visto){ chat = false; visto = false; b.textContent = X.ay; } }, 600);
  b.onclick = () => chat ? cerrarChat() : poner(menu.hidden);
  document.addEventListener('click', e => { if(!menu.hidden && !caja.contains(e.target)) poner(false); });
  addEventListener('keydown', e => { if(e.key === 'Escape' && !menu.hidden){ poner(false); b.focus(); } });
  const caja = mk('div', {className:'ay'}, menu, b);
  document.body.appendChild(caja);
  /* En el teléfono aparece al bajar un poco, igual que WhatsApp */
  const ver = () => caja.classList.toggle('ay-on', scrollY > 240 || chat || !menu.hidden || document.documentElement.scrollHeight < innerHeight + 300);
  ver(); addEventListener('scroll', ver, {passive:true});
})();
