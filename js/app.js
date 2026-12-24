/* Ruta Rosa: navegación, práctica, simulacro y repaso.
   Los datos están en senales.js, resumen.js y preguntas.js; lo guardado, en db.js. */
(function () {
  const { RESUMEN, BLOQUES, PREGUNTAS, PREG, SENALES, LIBRO, DB, dibujo } = window;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const quieto = () => document.documentElement.dataset.mov === 'no';
  const CAP = Object.fromEntries(RESUMEN.map(c => [c.id, c]));

  // Reglas oficiales del examen
  const EX = { n: 35, dobles: 3, max: 38, min: 33, seg: 45 * 60 };

  // ───────── Iconos ─────────
  const I = {
    alcohol: 'M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v7M9 21h6', velocidad: 'M4.500 18a8.800 8.800 0 1 1 15 0M12 15l4-5M12 15h.01',
    proteccion: 'M12 3l7.500 3v5c0 5-3.300 8.200-7.500 10-4.200-1.800-7.500-5-7.500-10V6zM8.500 8.500l7 7.500', senales: 'M8.500 3h7L21 8.500v7L15.500 21h-7L3 15.500v-7zM8 12h8',
    demarcaciones: 'M5 21 8.500 3M19 21 15.500 3M12 4v3M12 10.500v3M12 17v3', prioridad: 'M3 5h18L12 20z', maniobras: 'M7 21v-9a5 5 0 0 1 5-5h6M14.500 3l4 4-4 4',
    estacionar: 'M8 20V4h5a4.500 4.500 0 0 1 0 9H8', luces: 'M20 14A8.500 8.500 0 1 1 10 4a6.500 6.500 0 0 0 10 10z', autopista: 'M3 20v-8a9 9 0 0 1 18 0v8zM9 20l1.500-7h3L15 20',
    vulnerables: 'M9.500 16a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM21.500 16a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM6 16l3.500-7h5L18 16M9.500 9l2.500 7H6M14.500 9 12 16M13.500 6h2.500',
    persona: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', mecanica: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM12 3v6M12 15v6M3 12h6M15 12h6',
    emergencia: 'M9.500 3h5v6.500H21v5h-6.500V21h-5v-6.500H3v-5h6.500z', documentos: 'M3 5h18v14H3zM7 15.500c0-3 5-3 5 0M11.200 10a1.700 1.700 0 1 1-3.400 0 1.700 1.700 0 0 1 3.400 0zM15 10h3M15 14h3',
    eficiente: 'M5.500 18.500C4 9 10 4 20 4c0 10-5 16-14.500 14.500zM4 21c1.500-5 5-9 10-11',
    inicio: 'M3 11l9-8 9 8M5.500 9.500V20h13V9.500', resumen: 'M12 6C10 4 7 4 3 4v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14', rombo: 'M12 2.500 21.500 12 12 21.500 2.500 12zM12 8v5M12 16v.01',
    practicar: 'M4 20l1-5L16 4l4 4L9 19z', simulacro: 'M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM12 9v4l2.500 2M9.500 2h5', repaso: 'M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11z',
    meta: 'M5 21V4M5 5h14v9H5M12 5v9M5 9.500h14', bien: 'M5 12.500l4.500 4.500L19 7.500', mal: 'M6 6l12 12M18 6 6 18', idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 1 3.500 10.900V15.500h-7v-1.600A6 6 0 0 1 12 3z',
    luna: 'M20 14A8.500 8.500 0 1 1 10 4a6.500 6.500 0 0 0 10 10z', sol: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19'
  };
  const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${I[n]}"/></svg>`;
  const rombo = (n, est = '') => `<span class="rombo ${est}">${ico(n)}</span>`;

  const AUTO = `<svg class="auto" viewBox="0 0 120 60" aria-hidden="true" focusable="false"><path d="M7 41V32q0-6 7-7l15-2 12-13q3-3 8-3h23q6 0 10 4l13 12 13 3q8 2 8 9v5q0 4-4 4H11q-4 0-4-3z" fill="#FF5FA2"/><path d="M7 36h109v4q0 4-4 4H11q-4 0-4-3z" fill="#D81B72"/><path d="M37 23l8-9q2-2 5-2h9v11zM64 12h8q4 0 6 2l9 9H64z" fill="#FFF3F8"/><path d="M61.500 12v30" stroke="#D81B72" stroke-width="1.500"/><rect x="66" y="28" width="8" height="2.500" rx="1.200" fill="#FFF3F8"/><path d="M107 27l6 2q2 1 2 4h-8z" fill="#F7C948"/><rect x="7" y="29" width="5" height="6" rx="2" fill="#B3261E"/>${[31, 91].map(x => `<g transform="translate(${x} 45)"><circle r="11" fill="#3B1F33"/><g class="rueda"><circle r="5.500" fill="#FFE0EC"/><path d="M0-5.500V5.500M-5.500 0H5.500" stroke="#D81B72" stroke-width="1.600"/></g></g>`).join('')}</svg>`;

  // ───────── Avance ─────────
  const resp = id => DB.e.respuestas[id];
  const delExamen = PREGUNTAS.filter(q => q.ex).sort((a, b) => a.ex - b.ex), fallada = q => q.ex <= 7;
  const pendiente = q => { const r = resp(q.id); return r ? (r.mal > 0 || fallada(q)) && r.racha < 2 : fallada(q); };
  const porDominar = () => delExamen.filter(q => !(resp(q.id)?.racha >= 2));
  const pendientes = () => PREGUNTAS.filter(pendiente);
  const porCap = {}, porBloque = {};
  PREGUNTAS.forEach(q => { (porCap[q.cap] ||= []).push(q); (porBloque[q.r] ||= []).push(q); });
  const nivel = qs => { let vistas = 0, bien = 0, pend = 0; qs.forEach(q => { const r = resp(q.id); if (!r) return; vistas++; if (r.racha > 0) bien++; if (pendiente(q)) pend++; }); return { total: qs.length, vistas, bien, pend }; };
  const leidos = () => DB.e.ajustes.leidos || [];
  const estadoCap = id => { const n = nivel(porCap[id]); return n.bien / n.total >= .85 ? 'listo' : (n.vistas || leidos().includes(id)) ? 'curso' : ''; };

  // ───────── Bloque del resumen ─────────
  const linkLibro = p => `<a class="pag" href="${LIBRO}#page=${p}" target="_blank" rel="noopener">Libro oficial, pág. ${p}</a>`;
  const tarjetaSenal = s => `<figure class="sen" data-s="${s.id}"><span class="lamina">${s.svg}</span><figcaption><b>${esc(s.n)}</b>${s.n === s.m ? '' : `<span>${esc(s.m)}</span>`}</figcaption></figure>`;

  /** Dibuja un bloque. "solo" limita las señales a las indicadas, para no mostrar 30 al repasar una. */
  function bloqueHTML(b, { solo = null, widgets = false, nivelT = 'h3' } = {}) {
    const ids = b.senales ? (solo ? b.senales.filter(s => solo.includes(s)) : b.senales) : [];
    const faltan = b.senales ? b.senales.length - ids.length : 0;
    return `<div class="bloque-cab"><${nivelT}>${b.t}</${nivelT}>${linkLibro(b.pag)}</div>
      ${b.figs ? `<div class="figs${b.figs.length % 2 ? ' impar' : ''}">${b.figs.map(f => `<figure class="fig"><span class="lamina">${dibujo(f[0])}</span><figcaption><b>${f[1]}</b><span>${f[2]}</span></figcaption></figure>`).join('')}</div>` : ''}
      ${b.tabla ? `<div class="tabla${b.tabla[0].length > 2 && b.tabla.some(f => f.some(c => c.length > 24)) ? ' fichas' : ''}"><table><thead><tr>${b.tabla[0].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${b.tabla.slice(1).map(f => `<tr>${f.map((c, k) => `<td data-t="${b.tabla[0][k]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <ul class="puntos">${b.items.map(i => `<li>${i}</li>`).join('')}</ul>
      ${ids.length ? `<div class="senales">${ids.map(s => tarjetaSenal(SENALES[s])).join('')}</div>` : ''}
      ${faltan ? `<p class="mas"><a href="#/resumen/${b.id}">Ver ${faltan === 1 ? 'la otra señal' : `las otras ${faltan} señales`} de este grupo</a></p>` : ''}
      ${widgets && b.widget ? `<div class="widget" data-w="${b.widget}"></div>` : ''}
      ${b.truco ? `<p class="truco">${ico('idea')}<span>${b.truco}</span></p>` : ''}`;
  }

  /** Encuentra la línea del bloque donde está la respuesta de una pregunta. */
  function lineaDe(cont, q) {
    if (q.sen) return $(`[data-s="${q.sen}"]`, cont);
    return $$('.puntos li, tbody tr, .fig, .truco', cont).find(x => x.textContent.includes(q.h)) || null;
  }
  function resalta(cont, q, nro) {
    const l = lineaDe(cont, q);
    if (!l) return null;
    l.classList.add('dato');
    if (nro) {
      const caja = l.matches('tr') ? l.lastElementChild : l.matches('figure') ? $('figcaption', l) : l;
      caja.insertAdjacentHTML('beforeend', `<span class="nro" aria-label="Responde la pregunta ${nro}">${nro}</span>`);
    }
    return l;
  }

  // ───────── Repaso: lo que falló + la parte del resumen que lo responde ─────────
  function repasoHTML(fallos, pre = 'm') {
    const caps = new Map();
    fallos.forEach(f => {
      const q = PREG[f.id];
      if (!q) return;
      if (!caps.has(q.cap)) caps.set(q.cap, new Map());
      const bl = caps.get(q.cap);
      if (!bl.has(q.r)) bl.set(q.r, []);
      bl.get(q.r).push({ q, sel: f.sel, real: f.real, lista: f.lista });
    });
    const cuenta = m => [...m.values()].reduce((a, x) => a + x.length, 0);
    const faltan = m => [...m.values()].flat().filter(x => !x.lista).length;
    const orden = [...caps].sort((a, b) => cuenta(b[1]) - cuenta(a[1]));
    let n = 0;
    return { orden: orden.map(([id, m]) => ({ id, n: cuenta(m) })), html: orden.map(([id, bloques]) => `
      <section class="mejorar" id="${pre}-${id}">
        <header>${rombo(id, 'listo')}<div><h2>${CAP[id].t}</h2><p>${faltan(bloques) ? pl(faltan(bloques), 'pregunta por mejorar', 'preguntas por mejorar') : 'Ya dominas esta parte'}${CAP[id].doble ? ' <span class="doble">En el examen vale 2 puntos</span>' : ''}</p></div></header>
        ${[...bloques].map(([bid, fs]) => `<div class="grupo" data-grupo="${bid}">
          <div class="fallos"><h3 class="mini">Lo que fallaste</h3><ol>${fs.map(({ q, sel, real, lista }) => { n++; return `<li data-q="${q.id}" data-n="${n}"><span class="nro">${n}</span><div>
            ${q.img ? `<span class="lamina chica">${dibujo(q.img)}</span>` : ''}<p class="preg">${esc(q.p)}</p>
            ${q.oi ? `<span class="lamina chica">${dibujo(q.oi[0])}</span>` : ''}
            <p class="${lista ? 'correcta' : 'tuya'}">${ico(lista ? 'bien' : 'mal')}<span>${lista ? 'Ya la acertaste dos veces seguidas' : sel ? `Marcaste: ${esc(sel)}` : real ? 'La fallaste en el examen' : 'Quedó sin responder'}</span></p>
            <p class="correcta">${ico('bien')}<span>${esc(q.o[0])}</span></p>
            <p class="porque">${esc(q.e)}</p></div></li>`; }).join('')}</ol></div>
          <div class="releer"><p class="mini">Vuelve a leer esto</p>${bloqueHTML(BLOQUES[bid], { solo: fs.map(f => f.q.sen).filter(Boolean) })}</div>
        </div>`).join('')}
      </section>`).join('') };
  }
  const numeraLineas = () => $$('.grupo').forEach(g => $$('.fallos li', g).forEach(li => resalta($('.releer', g), PREG[li.dataset.q], li.dataset.n)));

  // ───────── Preguntas ─────────
  function arma(q) {
    const malas = q.pool ? mezcla([...new Set(q.pool)].filter(m => m !== q.o[0])).slice(0, 3) : q.o.slice(1);
    return { id: q.id, ops: mezcla([q.o[0], ...malas]) };
  }
  const dibOp = (q, o) => `<span class="lamina">${dibujo(q.oi[q.o.indexOf(o)])}</span><span class="op-pie">${esc(o)}</span>`;
  const opcionesHTML = (it, sel, q = PREG[it.id]) => q.oi ? `<div class="ops dib">${it.ops.map((o, i) => `<button type="button" class="op" data-a="op" data-i="${i}" aria-pressed="${sel === o}" aria-label="${'ABCD'[i]}: ${esc(o)}"><span class="letra">${'ABCD'[i]}</span>${dibOp(q, o)}</button>`).join('')}</div>` : `<div class="ops">${it.ops.map((o, i) => `<button type="button" class="op" data-a="op" data-i="${i}" aria-pressed="${sel === o}"><span class="letra">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  const pregHTML = (it, sel, sobre) => { const q = PREG[it.id]; return `<article class="pregunta">${sobre ? `<p class="sobre">${sobre}</p>` : ''}${q.img ? `<div class="lamina grande" role="img" aria-label="Imagen de la pregunta">${dibujo(q.img)}</div>` : ''}<h1 class="enunciado" tabindex="-1">${esc(q.p)}</h1>${opcionesHTML(it, sel)}</article>`; };
  const pistaHTML = (i, n) => `<div class="pista" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><span class="pista-auto" style="--p:${n ? i / n : 0}">${AUTO}</span></div>`;

  // ───────── Vistas ─────────
  const letrero = (t, sub, extra = '') => `<header class="letrero"><h1 tabindex="-1">${t}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</header>`;

  function cordillera() {
    const en = ([x, y], [u, v], prof) => { const t = Math.min(1, prof / (v - y)); return [x + (u - x) * t, y + (v - y) * t]; };
    // Nieve: sigue las dos laderas de cada cumbre y termina en zigzag
    const nieve = pts => pts.map((p, i) => {
      if (!(i % 2) || !pts[i + 1]) return '';
      const h = (Math.min(pts[i - 1][1], pts[i + 1][1]) - p[1]) * .42, l = en(p, pts[i - 1], h), r = en(p, pts[i + 1], h), w = r[0] - l[0], y = l[1];
      return `<path d="M${p}L${l}L${l[0] + w * .25} ${y - h * .22}L${l[0] + w * .42} ${y + h * .2}L${l[0] + w * .6} ${y - h * .2}L${l[0] + w * .78} ${y + h * .14}L${r}Z" fill="#FFF8FB"/>`;
    }).join('');
    const capa = (pts, color) => `<path d="M0 420L${pts.map(p => p.join(' ')).join('L')}L1200 420Z" fill="${color}"/>`;
    const andes = [[0, 300], [110, 258], [200, 305], [330, 240], [430, 295], [550, 226], [650, 280], [770, 92], [872, 215], [955, 145], [1035, 220], [1130, 105], [1200, 190]];
    return `<svg class="cielo" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <circle class="sol" cx="868" cy="118" r="56"/>
      <g class="nube n1"><path d="M60 90q4-24 28-22 12-22 36-10 26-6 28 18 20 0 20 14H60z"/></g><g class="nube n2"><path d="M0 60q4-20 24-18 10-18 30-8 22-5 24 15 16 0 16 11H0z"/></g>
      ${capa(andes, 'var(--cerro1)')}${nieve(andes)}
      ${capa([[0, 330], [120, 285], [230, 325], [380, 270], [520, 325], [640, 280], [780, 325], [940, 250], [1080, 310], [1200, 265]], 'var(--cerro2)')}
      <path d="M0 370Q200 320 430 355T860 345T1200 355V420H0Z" fill="var(--cerro3)"/></svg>`;
  }

  function siguientePaso() {
    const p = pendientes().length, cap = RESUMEN.find(c => !leidos().includes(c.id)), ap = DB.e.examenes.filter(x => x.aprobado).length;
    if (DB.e.ajustes.examen) return ['Tienes un simulacro a medias', 'El tiempo sigue corriendo.', '#/simulacro', 'Volver al simulacro'];
    if (porDominar().length) return ['Repasa las que fallaste en el examen', `Brazos, sueño, cinturón, frenos, neumáticos y nieve. ${porDominar().length === 1 ? 'Te falta 1' : `Te faltan ${porDominar().length}`} de ${delExamen.length} por dominar.`, '#/practicar/mi-examen', 'Repasarlas'];
    if (p >= 5) return [`Tienes ${p} preguntas por repasar`, 'Vuelve a leer justo esas partes del resumen y sácalas de la lista.', '#/repaso', 'Ir a mi repaso'];
    if (cap) return [`${leidos().length ? 'Te toca leer' : 'Empieza por'} «${cap.t}»`, cap.intro, `#/resumen/${cap.id}`, 'Leer el tema'];
    if (!ap) return ['Ya leíste todo el resumen', 'Prueba un simulacro completo con el tiempo del examen.', '#/simulacro', 'Hacer un simulacro'];
    return [`Llevas ${pl(ap, 'simulacro aprobado', 'simulacros aprobados')}`, 'Haz otro: cada uno trae preguntas distintas.', '#/simulacro', 'Hacer otro simulacro'];
  }

  function vInicio() {
    const n = nivel(PREGUNTAS), pct = Math.round(n.bien / n.total * 100), s = siguientePaso();
    return `<section class="escena">${cordillera()}
        <div class="escena-txt"><h1 tabindex="-1">Ruta Rosa</h1><p>Todo lo que necesitas para el examen teórico Clase B: el resumen, las preguntas y un repaso de lo que vayas fallando.</p></div>
        <div class="calle"><span class="calle-auto" style="--p:${n.bien / n.total}">${AUTO}</span><span class="bandera">${ico('meta')}</span></div>
      </section>
      <p class="avance"><b>${pct}% del camino.</b> Acertaste ${n.bien} de ${n.total} preguntas.</p>
      <section class="paso"><div><h2>${s[0]}</h2><p>${s[1]}</p></div><a class="btn" href="${s[2]}">${s[3]}</a></section>
      <section><h2>Cómo es el examen</h2>
        <ul class="discos"><li><b>35</b><span>preguntas al azar</span></li><li><b>38</b><span>puntos en total, porque 3 preguntas valen doble</span></li><li><b>33</b><span>puntos para aprobar</span></li><li><b>45</b><span>minutos</span></li></ul>
        <p class="nota">Las que valen doble son de alcohol, velocidad, cinturón, casco o sillas para niños. Por eso esos temas van primero.</p></section>
      <section><h2>Tu ruta de estudio</h2>
        <div class="ruta"><svg class="ruta-via" aria-hidden="true" focusable="false"><path class="asfalto"/><path class="eje"/></svg>
        ${RESUMEN.map(c => { const k = nivel(porCap[c.id]); return `<a class="parada" href="#/resumen/${c.id}">${rombo(c.id, estadoCap(c.id))}<b>${c.t}</b><span>${k.bien} de ${k.total}</span></a>`; }).join('')}
        <a class="parada meta" href="#/simulacro">${rombo('meta', DB.e.examenes.some(x => x.aprobado) ? 'listo' : '')}<b>Simulacro</b><span>33 puntos para aprobar</span></a></div></section>`;
  }

  function trazaRuta() {
    const r = $('.ruta');
    if (!r) return;
    const cols = getComputedStyle(r).gridTemplateColumns.split(' ').length, ps = $$('.parada', r);
    ps.forEach((p, i) => { const f = Math.floor(i / cols), c = i % cols; p.style.gridRow = f + 1; p.style.gridColumn = (f % 2 ? cols - 1 - c : c) + 1; });
    const o = r.getBoundingClientRect(), ptos = ps.map(p => { const b = $('.rombo', p).getBoundingClientRect(); return [b.left + b.width / 2 - o.left, b.top + b.height / 2 - o.top]; });
    const w = o.width; let d = `M${ptos[0]}`;
    ptos.slice(1).forEach(([x, y], i) => {
      const [px, py] = ptos[i];
      if (Math.abs(y - py) < 4) d += `L${x} ${y}`;
      else { const der = px > w / 2, borde = der ? w - 14 : 14, m = (y - py) / 2, k = Math.min(26, Math.abs(borde - px)); d += `L${borde + (der ? -k : k)} ${py}Q${borde} ${py} ${borde} ${py + k}V${y - k}Q${borde} ${y} ${borde + (der ? -k : k)} ${y}L${x} ${y}`; }
    });
    $$('.ruta-via path', r).forEach(p => p.setAttribute('d', d));
  }

  function vResumen(sub) {
    const total = leidos().length;
    return `${letrero('El resumen', 'Lo que preguntan, sin relleno. Cada parte trae sus preguntas y la página del libro oficial.', `<p class="letrero-pie">${total} de ${RESUMEN.length} temas leídos</p>`)}
      <div class="lector"><nav class="indice" aria-label="Temas del resumen"><details open><summary>Temas<span class="indice-aqui"></span></summary><ol>${RESUMEN.map(c => `<li><a href="#/resumen/${c.id}" data-cap="${c.id}">${ico(c.id)}<span>${c.t}</span>${leidos().includes(c.id) ? ico('bien', 'ok') : ''}</a></li>`).join('')}</ol></details></nav>
      <div class="hojas"><label class="buscar"><span>Buscar en el resumen</span><input type="search" id="buscar" placeholder="grifo, casco, línea continua…" autocomplete="off"></label><p id="sin-res" class="nota" hidden>No aparece en el resumen. Prueba con otra palabra.</p>
      ${RESUMEN.map(c => { const l = leidos().includes(c.id); return `<section class="hoja" id="r-${c.id}"><header class="hoja-cab">${rombo(c.id, 'claro')}<div><h2 tabindex="-1">${c.t}</h2><p>${c.intro}</p></div>${c.doble ? '<span class="doble">Vale 2 puntos</span>' : ''}</header>
        ${c.bloques.map(b => { const qs = porBloque[b.id] || []; return `<div class="bloque" id="r-${b.id}" data-b="${b.id}">${bloqueHTML(b, { widgets: true })}
          <div class="vinculo"><a class="btn suave" href="#/practicar/b-${b.id}">Practicar ${pl(qs.length, 'pregunta', 'preguntas')}</a>
          <details><summary>Ver qué te preguntan de esto</summary><ul>${qs.map(q => { const r = resp(q.id), e = !r ? '' : r.racha > 0 && !pendiente(q) ? 'ok' : 'no'; return `<li><button type="button" data-a="ver-linea" data-q="${q.id}">${q.sen ? `<span class="lamina mini-lam">${SENALES[q.sen].svg}</span>` : ''}<span>${esc(q.p)}</span>${e ? `<em class="${e}">${e === 'ok' ? 'La sabes' : 'Por repasar'}</em>` : ''}</button></li>`; }).join('')}</ul></details></div></div>`; }).join('')}
        <footer class="hoja-pie"><button type="button" class="btn suave" data-a="leido" data-cap="${c.id}" aria-pressed="${l}">${l ? 'Leído' : 'Marcar como leído'}</button><a class="btn" href="#/practicar/cap-${c.id}">Practicar todo el tema (${porCap[c.id].length})</a></footer></section>`; }).join('')}</div></div>`;
  }

  const GRUPOS = { reg: 'Reglamentarias', adv: 'Advertencia', inf: 'Informativas', tra: 'Transitorias' };
  function vSenales() {
    const l = Object.values(SENALES);
    return `${letrero('Señales', 'Mira el dibujo, piensa qué significa y toca la tarjeta para comprobar.', `<p class="letrero-pie"><a class="btn claro" href="#/practicar/senales">Practicar las ${l.length} señales</a></p>`)}
      <div class="filtros" role="group" aria-label="Tipo de señal"><button type="button" data-a="filtro" data-g="" aria-pressed="true">Todas</button>${Object.entries(GRUPOS).map(([g, t]) => `<button type="button" data-a="filtro" data-g="${g}" aria-pressed="false">${t}</button>`).join('')}</div>
      <div class="mazo">${l.map(s => `<button type="button" class="carta" data-a="girar" data-g="${s.g}" aria-expanded="false" aria-label="Señal: toca para ver qué significa"><span class="carta-in"><span class="cara frente">${s.svg}</span><span class="cara dorso" aria-hidden="true"><b>${esc(s.n)}</b>${s.n === s.m ? '' : `<span>${esc(s.m)}</span>`}</span></span></button>`).join('')}</div>`;
  }

  function vPracticar() {
    const p = pendientes().length, f = (h, t, d, x = '') => `<a class="modo ${x}" href="${h}"><b>${t}</b><span>${d}</span></a>`;
    return `${letrero('Practicar', 'Te corrige al tiro y te muestra la línea del resumen donde está la respuesta.')}
      <div class="modos">${f('#/practicar/mi-examen', `Las que fallaste en el examen (${delExamen.length})`, porDominar().length ? `Las 6 que te salieron y otras parecidas. Por dominar: ${porDominar().length}.` : 'Ya las dominas todas. Puedes repetirlas cuando quieras.', 'fuerte')}${f('#/practicar/rapida', '10 al azar', 'Para un rato corto. Parte por las que no has visto.')}${p ? f('#/practicar/fallos', `Mis falladas (${p})`, 'Salen de la lista cuando las aciertas dos veces seguidas.') : ''}${f('#/practicar/todas', `Todo el banco (${PREGUNTAS.length})`, 'Puedes parar cuando quieras: tu avance queda guardado.')}${f('#/practicar/senales', `Solo señales (${Object.keys(SENALES).length})`, 'Reconocer cada señal por su dibujo.')}</div>
      <h2>Por tema</h2><ul class="temas">${RESUMEN.map(c => { const n = nivel(porCap[c.id]); return `<li><a href="#/practicar/cap-${c.id}">${rombo(c.id, estadoCap(c.id))}<span class="tema-t"><b>${c.t}</b><span>${n.vistas ? `${n.bien} de ${n.total} acertadas${n.pend ? `, ${n.pend} por repasar` : ''}` : pl(n.total, 'pregunta', 'preguntas')}</span></span><span class="barra"><i style="width:${n.bien / n.total * 100}%"></i></span></a></li>`; }).join('')}</ul>`;
  }

  // ───────── Sesión de práctica ─────────
  let ses = null;
  const orden = qs => { const peso = q => (pendiente(q) ? 0 : !resp(q.id) ? 1 : 2); return mezcla(qs).sort((a, b) => peso(a) - peso(b)); };
  function eligePractica(modo) {
    if (modo === 'rapida') return ['10 al azar', mezcla(PREGUNTAS).sort((a, b) => !!resp(a.id) - !!resp(b.id)).slice(0, 10)];
    if (modo === 'mi-examen') return ['Las que fallaste en el examen', porDominar().length ? porDominar() : delExamen];
    if (modo === 'fallos') return ['Mis falladas', mezcla(pendientes())];
    if (modo === 'todas') return ['Todo el banco', orden(PREGUNTAS)];
    if (modo === 'senales') return ['Señales', orden(PREGUNTAS.filter(q => q.sen))];
    if (modo.startsWith('cap-') && CAP[modo.slice(4)]) return [CAP[modo.slice(4)].t, orden(porCap[modo.slice(4)])];
    if (modo.startsWith('b-') && BLOQUES[modo.slice(2)]) return [BLOQUES[modo.slice(2)].t, orden(porBloque[modo.slice(2)] || [])];
    if (modo.startsWith('examen-')) { const x = DB.e.examenes.find(y => y.id === +modo.slice(7)); return x ? ['Las que fallaste en el simulacro', x.detalle.filter(d => !d.ok).map(d => PREG[d.id]).filter(Boolean)] : null; }
    if (modo === 'otra-vez' && ses) return ['Las que acabas de fallar', ses.res.filter(r => !r.ok).map(r => PREG[r.id])];
    return null;
  }
  function vSesion(modo) {
    if (!ses || ses.modo !== modo || ses.fin) {
      const e = eligePractica(modo);
      if (!e || !e[1].length) return `${letrero('No hay preguntas aquí', modo === 'fallos' ? 'No tienes falladas pendientes.' : 'Esta práctica no existe.')}<p><a class="btn" href="#/practicar">Elegir otra práctica</a></p>`;
      ses = { modo, titulo: e[0], items: e[1].map(arma), i: 0, res: [], fin: false };
    }
    return `<div class="sesion">${sesionHTML()}</div>`;
  }
  function sesionHTML() {
    const it = ses.items[ses.i], q = PREG[it.id];
    return `<div class="sesion-cab"><span>${esc(ses.titulo)}</span><b>${ses.i + 1} de ${ses.items.length}</b><button type="button" class="btn texto" data-a="fin-practica">Terminar</button></div>
      ${pistaHTML(ses.i, ses.items.length)}${pregHTML(it, null, `${ses.titulo === CAP[q.cap].t ? '' : CAP[q.cap].t}${CAP[q.cap].doble ? ' <span class="doble">Vale 2 puntos</span>' : ''}`)}<div class="respuesta" aria-live="polite"></div>`;
  }
  function respondePractica(i) {
    const it = ses.items[ses.i];
    if (ses.res[ses.i]) return;
    const q = PREG[it.id], sel = it.ops[i], ok = sel === q.o[0], antes = pendiente(q);
    const r = DB.responde(q.id, ok, sel);
    const nota = !ok ? 'Queda en tu repaso hasta que la aciertes dos veces seguidas.' : antes && r.racha < 2 ? 'Una más y sale de tu repaso.' : antes ? 'Lista: salió de tu repaso.' : '';
    ses.res[ses.i] = { id: q.id, sel, ok, nota };
    corrige();
    $('[data-a="sig-practica"]').focus({ preventScroll: true });
    $('.veredicto').scrollIntoView({ block: ok ? 'nearest' : 'center', behavior: quieto() ? 'auto' : 'smooth' });
  }
  /** Pinta la corrección de la pregunta actual (también al volver a la práctica desde el resumen). */
  function corrige() {
    const it = ses.items[ses.i], q = PREG[it.id], { sel, ok, nota } = ses.res[ses.i], i = it.ops.indexOf(sel);
    $$('.op').forEach((b, k) => { b.disabled = true; if (it.ops[k] === q.o[0]) { b.classList.add('ok'); b.insertAdjacentHTML('beforeend', ico('bien')); } else if (k === i) { b.classList.add('no'); b.insertAdjacentHTML('beforeend', ico('mal')); } });
    const ult = ses.i === ses.items.length - 1;
    $('.respuesta').innerHTML = `<div class="veredicto ${ok ? 'ok' : 'no'}"><p><b>${ok ? 'Correcto' : 'Incorrecto'}</b> ${esc(q.e)}</p>${nota ? `<p class="aviso">${nota}</p>` : ''}</div>
      <details class="fuente" ${ok ? '' : 'open'}><summary>En el resumen: ${CAP[q.cap].t}</summary><div class="releer">${bloqueHTML(BLOQUES[q.r], { solo: q.sen ? [q.sen] : null, nivelT: 'h2' })}<p class="mas"><a href="#/resumen/${q.r}/${q.id}">Leerlo en el resumen completo</a></p></div></details>
      <div class="acciones"><button type="button" class="btn" data-a="sig-practica">${ult ? 'Ver cómo me fue' : 'Siguiente'}</button></div>`;
    resalta($('.respuesta .releer'), q);
  }
  function finPractica() {
    const res = ses.res.filter(Boolean);
    ses.res = res; ses.fin = true;
    if (!res.length) { location.hash = '#/practicar'; return; }
    const ok = res.filter(r => r.ok).length, f = res.filter(r => !r.ok), rep = repasoHTML(f);
    app.innerHTML = `<div class="vista">${letrero(`${ok} de ${res.length}`, !f.length ? 'Todas buenas. Esta parte la tienes.' : `${pl(f.length, 'pregunta', 'preguntas')} por mejorar. Abajo está la parte del resumen que responde cada una.`, pistaHTML(ok, res.length))}
      <div class="acciones-fila">${f.length ? '<a class="btn" href="#/practicar/otra-vez">Practicar las falladas</a>' : ''}<a class="btn suave" href="#/practicar">Elegir otra práctica</a></div>${rep.html}</div>`;
    numeraLineas(); if (!f.length && res.length >= 5) confeti(); arriba();
  }

  // ───────── Simulacro ─────────
  let reloj = null, verMapa = false;
  const enCurso = () => DB.e.ajustes.examen || null;
  const restan = x => Math.max(0, EX.seg - Math.floor((Date.now() - x.inicio) / 1000));
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  /** 3 dobles (una por tema de doble puntaje), al menos una de cada tema, 5 de señales y el resto al azar.
      Las menos vistas tienen más probabilidad de salir. */
  function sorteo() {
    const usadas = new Set(), peso = new Map(PREGUNTAS.map(q => { const r = resp(q.id); return [q, Math.random() + Math.min(r ? r.ok + r.mal : 0, 3) * .25]; }));
    const saca = (qs, n) => { const l = qs.filter(q => !usadas.has(q.id)).sort((a, b) => peso.get(a) - peso.get(b)).slice(0, n); l.forEach(q => usadas.add(q.id)); return l; };
    const escritas = PREGUNTAS.filter(q => !q.sen);
    const dobles = RESUMEN.filter(c => c.doble).flatMap(c => saca(porCap[c.id], 1));
    const otras = [...RESUMEN.flatMap(c => saca(porCap[c.id].filter(q => !q.sen), 1)), ...saca(PREGUNTAS.filter(q => q.sen), 5)];
    otras.push(...saca(escritas, EX.n - dobles.length - otras.length));
    return mezcla([...dobles.map(q => ({ ...arma(q), doble: true })), ...otras.map(q => ({ ...arma(q), doble: false }))]);
  }
  const guardaCurso = x => DB.ajuste('examen', x);

  function vSimulacro() {
    const x = enCurso();
    if (x) { document.body.classList.add('en-examen'); arrancaReloj(); return `<div class="examen">${examenHTML(x)}</div>`; }
    const u = DB.e.examenes.slice(-1)[0];
    return `${letrero('Simulacro', 'Con el mismo formato y tiempo del examen: no te corrige hasta el final.')}
      <ul class="discos"><li><b>35</b><span>preguntas de todos los temas</span></li><li><b>3</b><span>valen 2 puntos</span></li><li><b>33</b><span>de 38 puntos para aprobar</span></li><li><b>45</b><span>minutos</span></li></ul>
      <p>Puedes saltarte preguntas, marcarlas y volver. Si cierras la página, el simulacro queda guardado, pero el tiempo sigue corriendo.</p>
      <p>Al terminar te muestra qué fallaste, por qué, y la parte del resumen que tienes que volver a leer.</p>
      <div class="acciones-fila"><button type="button" class="btn grande" data-a="empezar">Empezar el simulacro</button>${u ? `<a class="btn suave" href="#/repaso/${u.id}">Ver el último resultado (${u.puntaje} de ${EX.max})</a>` : ''}</div>
      <p class="nota">Las preguntas reales no son públicas. Estas se escribieron a partir del libro de CONASET, que es el material oficial de estudio.</p>`;
  }
  function examenHTML(x) {
    const it = x.items[x.i], r = x.items.filter(p => p.sel != null).length, ult = x.i === EX.n - 1;
    return `<div class="sesion-cab"><a class="btn texto" href="#/">Salir</a><b>${x.i + 1} de ${EX.n}</b><span class="reloj" role="timer">${ico('simulacro')}<span id="reloj">${mmss(restan(x))}</span></span></div>
      ${pistaHTML(r, EX.n)}${pregHTML(it, it.sel, it.doble ? '<span class="doble">Vale 2 puntos</span>' : 'Vale 1 punto')}
      <div class="acciones examen-nav"><button type="button" class="btn suave" data-a="ex-ir" data-i="${x.i - 1}" ${x.i ? '' : 'disabled'}>Anterior</button><button type="button" class="btn suave marca" data-a="ex-marca" aria-pressed="${!!it.marca}">${it.marca ? 'Marcada' : 'Marcar'}</button><button type="button" class="btn" ${ult ? 'data-a="ex-fin"' : `data-a="ex-ir" data-i="${x.i + 1}"`}>${ult ? 'Terminar' : 'Siguiente'}</button></div>
      <details class="mapa" ${verMapa ? 'open' : ''}><summary>${r} respondidas, ${EX.n - r} por responder</summary><div class="mapa-g">${x.items.map((p, k) => `<button type="button" data-a="ex-ir" data-i="${k}" class="${p.sel != null ? 'hecha' : ''} ${p.marca ? 'marcada' : ''}" ${k === x.i ? 'aria-current="true"' : ''} aria-label="Pregunta ${k + 1}${p.sel != null ? ', respondida' : ''}${p.marca ? ', marcada' : ''}">${k + 1}</button>`).join('')}</div>${ult ? '' : '<button type="button" class="btn suave" data-a="ex-fin">Terminar el simulacro</button>'}</details>`;
  }
  function pintaExamen(foco = true) {
    const c = $('.examen');
    if (!c) return;
    verMapa = !!$('.mapa', c)?.open;
    c.innerHTML = examenHTML(enCurso());
    if (foco) { $('.enunciado').focus({ preventScroll: true }); arriba(); }
  }
  function arrancaReloj() {
    clearInterval(reloj);
    reloj = setInterval(() => {
      const x = enCurso(), el = $('#reloj');
      if (!x) return clearInterval(reloj);
      const s = restan(x);
      if (el) { el.textContent = mmss(s); el.parentElement.classList.toggle('poco', s < 300); }
      if (!s) terminaExamen();
    }, 1000);
  }
  function terminaExamen() {
    const x = enCurso();
    if (!x) return;
    clearInterval(reloj);
    const detalle = x.items.map(p => ({ id: p.id, sel: p.sel ?? null, doble: p.doble, ok: p.sel === PREG[p.id].o[0] }));
    detalle.forEach(d => DB.responde(d.id, d.ok, d.sel));
    const puntaje = detalle.reduce((a, d) => a + (d.ok ? (d.doble ? 2 : 1) : 0), 0);
    const r = { id: Date.now(), puntaje, aprobado: puntaje >= EX.min, seg: EX.seg - restan(x), detalle };
    DB.examen(r); guardaCurso(null);
    $('dialog')?.close();
    recien = r.id; location.hash = `#/repaso/${r.id}`;
  }
  let recien = null;

  // ───────── Repaso ─────────
  const fecha = t => new Date(t).toLocaleString('es-CL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const puntajeHTML = p => `<div class="meta-pista"><div class="pista"><span class="pista-min" style="--p:${EX.min / EX.max}"><i>${EX.min}</i></span><span class="pista-auto" style="--p:${p / EX.max}">${AUTO}</span></div></div>`;
  const temasHTML = (rep, totales, pre = 'm') => `<ul class="debiles">${rep.orden.map(o => { const t = totales(o.id); return `<li><a href="#${pre}-${o.id}" data-a="ancla">${rombo(o.id, 'curso')}<span class="tema-t"><b>${CAP[o.id].t}</b><span>${t.txt}</span></span><span class="barra"><i style="width:${t.pct}%"></i></span></a></li>`; }).join('')}</ul>`;

  function vResultado(id) {
    const x = DB.e.examenes.find(y => y.id === +id);
    if (!x) return `${letrero('No encuentro ese simulacro', 'Puede que se haya borrado de este navegador.')}<p><a class="btn" href="#/repaso">Ir a mi repaso</a></p>`;
    const f = x.detalle.filter(d => !d.ok), rep = repasoHTML(f), falta = EX.min - x.puntaje, buenas = x.detalle.length - f.length;
    const tot = c => { const d = x.detalle.filter(p => PREG[p.id].cap === c), b = d.filter(p => p.ok).length; return { txt: `${b} de ${d.length} buenas`, pct: d.length ? b / d.length * 100 : 0 }; };
    return `${letrero(`${x.puntaje} de ${EX.max} puntos`, x.aprobado ? 'Aprobado. Con este puntaje pasas el examen.' : `Todavía no: ${falta === 1 ? 'te faltó 1 punto' : `te faltaron ${falta} puntos`} para aprobar.`, puntajeHTML(x.puntaje))}
      <p class="datos"><span><b>${buenas}</b> buenas de ${x.detalle.length}</span><span><b>${x.detalle.filter(d => d.doble && d.ok).length} de ${EX.dobles}</b> de las que valen doble</span><span><b>${mmss(x.seg)}</b> de 45:00</span><span>${fecha(x.id)}</span></p>
      ${f.length ? `<h2>Lo que tienes que mejorar</h2><p>Toca un tema para ver qué fallaste y volver a leer esa parte del resumen.</p>${temasHTML(rep, tot)}` : '<p>No fallaste ninguna. No hay nada que repasar de este simulacro.</p>'}
      <div class="acciones-fila">${f.length ? `<a class="btn" href="#/practicar/examen-${x.id}">Practicar las ${f.length} que fallé</a><button type="button" class="btn suave" data-a="imprimir">Imprimir o guardar PDF</button>` : ''}<a class="btn suave" href="#/simulacro">Hacer otro simulacro</a></div>${rep.html}`;
  }

  function vRepaso() {
    const p = pendientes(), ex = DB.e.examenes.slice().reverse(), dato = q => ({ id: q.id, sel: resp(q.id)?.sel, real: fallada(q), lista: !pendiente(q) });
    const mias = delExamen.filter(fallada), otras = p.filter(q => !fallada(q)), repE = repasoHTML(mias.map(dato), 'e'), rep = repasoHTML(otras.map(dato));
    const tot = l => c => { const n = nivel(porCap[c]), k = l.filter(q => q.cap === c && pendiente(q)).length; return { txt: k ? `${pl(k, 'pregunta', 'preguntas')} por repasar` : 'Ya dominas esta parte', pct: k ? (n.vistas ? (n.vistas - n.pend) / n.vistas * 100 : 0) : 100 }; };
    const guardado = { indexeddb: 'Tu avance se guarda solo, en la base de datos de este navegador.', local: 'Tu avance se guarda en este navegador.', memoria: 'Este navegador no deja guardar datos (puede ser una ventana privada). Exporta tu avance antes de cerrar.' }[DB.modo];
    return `${letrero('Mi repaso', p.length ? `${pl(p.length, 'pregunta', 'preguntas')} por mejorar, junto a la parte del resumen que ${p.length === 1 ? 'la' : 'las'} responde.` : 'No tienes preguntas pendientes. Abajo siguen las del examen, por si quieres volver a leerlas.')}
      <h2>Las que fallaste en el examen</h2><p>Siempre quedan aquí, con su resumen al lado. Toca un tema para ir directo.</p>${temasHTML(repE, tot(mias), 'e')}
      <div class="acciones-fila"><a class="btn" href="#/practicar/mi-examen">Practicar las del examen</a><button type="button" class="btn suave" data-a="imprimir">Imprimir o guardar PDF</button></div>
      ${repE.html}
      ${otras.length ? `<h2>Otras que has fallado</h2><p>Son de tus prácticas y simulacros. Salen de aquí cuando las aciertas dos veces seguidas.</p>${temasHTML(rep, tot(otras))}<div class="acciones-fila"><a class="btn" href="#/practicar/fallos">Practicar mis falladas</a></div>${rep.html}` : ''}
      <section class="no-print"><h2>Mis simulacros</h2>${ex.length ? `<ul class="historial">${ex.map(x => `<li><a href="#/repaso/${x.id}"><span>${fecha(x.id)}</span><span class="barra con-min"><i class="${x.aprobado ? 'ok' : ''}" style="width:${x.puntaje / EX.max * 100}%"></i></span><b>${x.puntaje} de ${EX.max}</b><em class="${x.aprobado ? 'ok' : 'no'}">${x.aprobado ? 'Aprobado' : 'No alcanza'}</em></a></li>`).join('')}</ul>` : '<p>Todavía no haces ninguno.</p>'}</section>
      <section class="no-print"><h2>Mis datos</h2><p>${guardado} Si cambias de teléfono o computador, exporta el archivo y ábrelo allá.</p>
      <div class="acciones-fila"><button type="button" class="btn suave" data-a="exportar">Exportar mi avance</button><label class="btn suave">Importar un avance<input type="file" id="importar" accept="application/json,.json"></label><button type="button" class="btn texto" data-a="borrar">Borrar todo</button></div></section>`;
  }

  // ───────── Widgets del resumen ─────────
  const W = {
    alcohol(c) {
      c.innerHTML = `<label><b>Mueve la alcoholemia</b><input type="range" min="0" max="150" value="40" step="1"></label><div class="zonas"><i style="flex:31">Afecta igual</i><i style="flex:49">Influencia</i><i style="flex:70">Ebriedad</i></div><p class="lectura" aria-live="polite"></p>`;
      const pinta = () => {
        const v = +$('input', c).value / 100, n = v.toFixed(2).replace('.', ',');
        const [e, t] = v === 0 ? ['cero', 'La única tasa segura. Puedes conducir.'] : v < .31 ? ['afecta', 'Bajo el límite legal, pero ya afecta tu atención y tu juicio.'] : v < .8 ? ['influencia', `Bajo la influencia: multa y suspensión de licencia. El riesgo de siniestro es ${v < .5 ? 'el doble' : 'cinco veces mayor'}.`] : ['ebriedad', 'Estado de ebriedad: multa, 2 años sin licencia la primera vez y cárcel.'];
        const h = v ? ` Tu cuerpo tarda entre ${Math.max(1, Math.round(v / .15))} y ${Math.max(1, Math.round(v / .10))} horas en eliminarlo.` : '';
        const l = $('.lectura', c); l.dataset.e = e; l.innerHTML = `<b>${n} g/l</b> ${t}${h}`;
      };
      $('input', c).addEventListener('input', pinta); pinta();
    },
    frenado(c) {
      c.innerHTML = `<label><b>Velocidad: <span class="v"></span> km/h</b><input type="range" min="20" max="120" value="50" step="10"></label><label class="mojado"><input type="checkbox"> Pavimento mojado</label><div class="frenada"><span class="tr reac"></span><span class="tr fren"></span><span class="frenada-auto">${AUTO}</span></div><p class="lectura" aria-live="polite"></p>`;
      const pinta = () => {
        const v = +$('input[type=range]', c).value, moj = $('input[type=checkbox]', c).checked, re = v / 10 * 3, fr = Math.round((v / 10) ** 2 / 2 * (moj ? 2 : 1)), t = re + fr, max = 180;
        $('.v', c).textContent = v; $('.reac', c).style.width = re / max * 100 + '%'; $('.fren', c).style.width = fr / max * 100 + '%'; $('.frenada-auto', c).style.left = t / max * 100 + '%';
        $('.lectura', c).innerHTML = `<b>Unos ${t} metros</b> <span class="k reac"></span>${re} de reacción <span class="k fren"></span>${fr} de frenado. Es un cálculo aproximado con la regla del cuadrado.`;
      };
      c.addEventListener('input', pinta); pinta();
    }
  };

  // ───────── Utilidades de interfaz ─────────
  const arriba = () => scrollTo({ top: 0, behavior: 'instant' });
  let tAviso;
  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('ve'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ve'), 3500); }
  function confirma(titulo, texto, si, no = 'Cancelar') {
    return new Promise(ok => {
      const d = document.createElement('dialog');
      d.innerHTML = `<form method="dialog"><h2>${titulo}</h2><p>${texto}</p><div class="acciones-fila"><button class="btn" value="si">${si}</button><button class="btn suave" value="no">${no}</button></div></form>`;
      document.body.append(d); d.addEventListener('close', () => { d.remove(); ok(d.returnValue === 'si'); }); d.showModal();
    });
  }
  function confeti() {
    if (quieto()) return;
    const c = document.createElement('div'); c.className = 'confeti'; c.setAttribute('aria-hidden', 'true');
    const col = ['#FF5FA2', '#D81B72', '#FFC2DA', '#F7C948', '#FFFFFF'];
    c.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${col[i % 5]};--d:${(Math.random() * 1.2).toFixed(2)}s;--t:${(2.4 + Math.random() * 1.8).toFixed(2)}s;--x:${Math.round(Math.random() * 160 - 80)}px;--g:${Math.round(Math.random() * 900)}deg"></i>`).join('');
    document.body.append(c); setTimeout(() => c.remove(), 5600);
  }
  function brilla(l) { if (!l) return; l.classList.remove('destello'); void l.offsetWidth; l.classList.add('dato', 'destello'); l.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' }); }

  // ───────── Rutas ─────────
  const NAV = [['', 'inicio', 'Inicio'], ['resumen', 'resumen', 'Resumen'], ['senales', 'rombo', 'Señales'], ['practicar', 'practicar', 'Practicar'], ['simulacro', 'simulacro', 'Simulacro'], ['repaso', 'repaso', 'Repaso']];
  const TIT = { '': 'Ruta Rosa: examen teórico Clase B', resumen: 'Resumen', senales: 'Señales', practicar: 'Practicar', simulacro: 'Simulacro', repaso: 'Mi repaso' };
  let vistaActual = null;

  function ruta() {
    if (!location.hash.startsWith('#/') && location.hash) return;
    const [, v = '', a, b] = location.hash.split('/').map(decodeURIComponent);
    document.body.classList.remove('en-examen'); clearInterval(reloj);
    if (v === 'resumen' && vistaActual === 'resumen') return irAlResumen(a, b);
    const vistas = { '': vInicio, resumen: vResumen, senales: vSenales, practicar: () => (a ? vSesion(a) : vPracticar()), simulacro: vSimulacro, repaso: () => (a ? vResultado(a) : vRepaso()) };
    const id = vistas[v] ? v : '';
    vistaActual = id;
    app.innerHTML = `<div class="vista v-${id || 'inicio'}">${vistas[id]()}</div>`;
    $$('#nav a').forEach(x => (x.dataset.v === id ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
    document.title = id ? `${TIT[id]} · Ruta Rosa` : TIT[''];
    arriba();
    if (id === '') { trazaRuta(); new ResizeObserver(trazaRuta).observe($('.ruta')); document.fonts?.ready.then(trazaRuta); }
    if (id === 'resumen') { preparaResumen(); if (a) return irAlResumen(a, b); }
    if (id === 'practicar' && a && ses && !ses.fin && ses.res[ses.i]) corrige();
    if (id === 'repaso') { numeraLineas(); if (a && recien === +a) { recien = null; if (DB.e.examenes.find(x => x.id === +a)?.aprobado) confeti(); } }
    if (listo) $('h1', app)?.focus({ preventScroll: true });
  }
  let listo = false;

  function preparaResumen() {
    if (matchMedia('(max-width: 899px)').matches) $('.indice details').open = false;
    $$('.widget').forEach(w => W[w.dataset.w](w));
    PREGUNTAS.filter(pendiente).forEach(q => lineaDe($(`#r-${q.r}`), q)?.classList.add('fallada'));
    const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.indice a').forEach(a => { const si = 'r-' + a.dataset.cap === e.target.id; a.classList.toggle('aqui', si); if (si) $('.indice-aqui').textContent = CAP[a.dataset.cap].t; }); }), { rootMargin: '-15% 0px -75% 0px' });
    $$('.hoja').forEach(h => ob.observe(h));
  }
  function irAlResumen(id, qid) {
    if (!id) return arriba();
    const el = document.getElementById('r-' + id);
    if (!el) return;
    if (matchMedia('(max-width: 899px)').matches) $('.indice details').open = false;
    if (qid && PREG[qid] && PREG[qid].r === id) return brilla(lineaDe(el, PREG[qid]));
    el.scrollIntoView({ block: 'start', behavior: 'instant' });
    $('h2', el)?.focus({ preventScroll: true });
  }

  // ───────── Acciones ─────────
  const A = {
    op(b) {
      const i = +b.dataset.i, x = enCurso();
      if ($('.examen') && x) { x.items[x.i].sel = x.items[x.i].ops[i]; guardaCurso(x); pintaExamen(false); $$('.op')[i].focus({ preventScroll: true }); } else if (ses && !ses.fin) respondePractica(i);
    },
    'sig-practica'() { if (ses.i === ses.items.length - 1) return finPractica(); ses.i++; $('.sesion').innerHTML = sesionHTML(); $('.enunciado').focus({ preventScroll: true }); arriba(); },
    'fin-practica'() { finPractica(); },
    empezar() { guardaCurso({ inicio: Date.now(), i: 0, items: sorteo() }); verMapa = false; ruta(); },
    'ex-ir'(b) { const x = enCurso(); x.i = +b.dataset.i; guardaCurso(x); pintaExamen(); },
    'ex-marca'() { const x = enCurso(), p = x.items[x.i]; p.marca = !p.marca; guardaCurso(x); pintaExamen(false); $('.marca').focus({ preventScroll: true }); },
    async 'ex-fin'() {
      const x = enCurso(), s = x.items.filter(p => p.sel == null).length;
      if (await confirma('¿Terminar el simulacro?', s ? `Te ${s === 1 ? 'queda 1 pregunta' : `quedan ${s} preguntas`} sin responder. Cuentan como malas.` : 'Respondiste todas. Después no podrás cambiarlas.', 'Terminar', 'Seguir respondiendo')) terminaExamen();
    },
    leido(b) { const c = b.dataset.cap, l = leidos(), si = !l.includes(c); DB.ajuste('leidos', si ? [...l, c] : l.filter(x => x !== c)); b.setAttribute('aria-pressed', si); b.textContent = si ? 'Leído' : 'Marcar como leído'; const a = $(`.indice a[data-cap="${c}"]`); $('.ok', a)?.remove(); if (si) a.insertAdjacentHTML('beforeend', ico('bien', 'ok')); $('.letrero-pie').textContent = `${leidos().length} de ${RESUMEN.length} temas leídos`; },
    'ver-linea'(b) { const q = PREG[b.dataset.q]; $$('.destello').forEach(x => x.classList.remove('dato', 'destello')); brilla(lineaDe($(`#r-${q.r}`), q)); },
    girar(b) { const v = b.classList.toggle('vuelta'); b.setAttribute('aria-expanded', v); b.setAttribute('aria-label', v ? $('.dorso', b).innerText.replace(/\n+/g, ': ') : 'Señal: toca para ver qué significa'); },
    filtro(b) { $$('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.carta').forEach(c => { c.hidden = !!b.dataset.g && c.dataset.g !== b.dataset.g; }); },
    ancla(b) { const s = $(b.getAttribute('href')); s.scrollIntoView({ block: 'start', behavior: quieto() ? 'auto' : 'smooth' }); },
    imprimir() { print(); },
    exportar() { const u = URL.createObjectURL(new Blob([DB.exportar()], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'ruta-rosa-avance.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); aviso('Avance exportado'); },
    async borrar() { if (await confirma('¿Borrar todo tu avance?', 'Se borran tus respuestas, simulacros y temas leídos de este navegador. No se puede deshacer.', 'Borrar todo')) { await DB.borrar(); ses = null; ruta(); aviso('Avance borrado'); } },
    mov() { const m = quieto() ? 'si' : 'no'; document.documentElement.dataset.mov = m; try { localStorage.setItem('ruta-rosa-mov', m); } catch (_) {} pintaMov(); if (vistaActual === '') ruta(); },
    tema() { const o = document.documentElement.dataset.tema === 'noche' ? 'dia' : 'noche'; document.documentElement.dataset.tema = o; try { localStorage.setItem('ruta-rosa-tema', o); } catch (_) {} pintaTema(); }
  };
  function pintaMov() { $('#mov').textContent = quieto() ? 'Activar las animaciones' : 'Apagar las animaciones'; }
  function pintaTema() { const n = document.documentElement.dataset.tema === 'noche', b = $('#tema'); b.innerHTML = ico(n ? 'sol' : 'luna'); b.setAttribute('aria-label', n ? 'Usar modo día' : 'Usar modo noche'); $('meta[name=theme-color]').content = n ? '#24101D' : '#FFF3F8'; }

  document.addEventListener('click', e => {
    const t = e.target.closest('.indice a'), abierto = $('.indice details[open]');
    if (t && t.getAttribute('href') === location.hash) irAlResumen(t.dataset.cap); // mismo tema: no hay cambio de ruta que avise
    else if (abierto && !e.target.closest('.indice') && matchMedia('(max-width: 899px)').matches) abierto.open = false;
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (b.matches('a')) e.preventDefault(); A[b.dataset.a]?.(b); });
  document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || !/^[1-4]$/.test(e.key)) return; const o = $$('.pregunta .op')[e.key - 1]; if (o && !o.disabled) o.click(); });
  document.addEventListener('change', async e => {
    if (e.target.id !== 'importar' || !e.target.files[0]) return;
    const f = e.target.files[0]; e.target.value = '';
    if (Object.keys(DB.e.respuestas).length && !await confirma('¿Reemplazar tu avance?', 'El avance de este navegador se cambia por el del archivo.', 'Reemplazar')) return;
    try { const r = await DB.importar(await f.text()); ses = null; ruta(); aviso(`Listo: ${pl(r.respuestas, 'respuesta', 'respuestas')} y ${pl(r.examenes, 'simulacro', 'simulacros')}`); } catch (_) { aviso('Ese archivo no es un avance de Ruta Rosa'); }
  });
  const llano = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  document.addEventListener('input', e => {
    if (e.target.id !== 'buscar') return;
    const ps = llano(e.target.value).split(/\s+/).filter(Boolean); let n = 0;
    $$('.hoja').forEach(h => {
      let hay = 0;
      $$('.bloque', h).forEach(b => { const txt = [$('.bloque-cab h3', b), ...$$('.puntos li, tbody tr, .fig, .sen, .truco', b)].map(x => x.textContent).join(' '); const l = llano(txt), si = ps.every(p => l.includes(p)); b.hidden = !si; hay += si; });
      h.hidden = !hay; n += hay;
    });
    $('#sin-res').hidden = n > 0;
  });

  // ───────── Arranque ─────────
  $('#nav').innerHTML = NAV.map(([v, i, t]) => `<a href="#/${v}" data-v="${v}">${ico(i)}<span>${t}</span></a>`).join('');
  $('#libro').href = LIBRO;
  pintaTema(); pintaMov();
  DB.iniciar().then(() => {
    const x = enCurso();
    addEventListener('hashchange', ruta);
    if (x && (!x.items?.every(p => PREG[p.id]))) guardaCurso(null);
    else if (x && !restan(x)) terminaExamen();
    ruta(); listo = true;
  });
})();
