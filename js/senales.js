/* Señales, semáforos y esquemas dibujados en SVG.
   Referencia visual: anexo 1 del "Libro para la Conducción en Chile" (CONASET, febrero 2026). */
(function () {
  const K = '#141014', R = '#D7182A', Y = '#FBCF1B', Z = '#0B4C9A', N = '#F58025', V = '#0C9A6A', W = '#fff';

  const svg = (c, vb = '0 0 100 100') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${c}</svg>`;
  const g = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
  const espejo = c => `<g transform="matrix(-1 0 0 1 100 0)">${c}</g>`;
  const txt = (t, x, y, s, f = K, w = 800) => `<text x="${x}" y="${y}" font-family="Overpass,Arial,sans-serif" font-weight="${w}" font-size="${s}" text-anchor="middle" fill="${f}">${t}</text>`;

  // ---------- bases ----------
  const diag = `<line x1="20" y1="20" x2="80" y2="80" stroke="${R}" stroke-width="8"/>`;
  const aro = (c, color = R) => `<circle cx="50" cy="50" r="43" fill="${W}" stroke="${color}" stroke-width="9"/>${c}`;
  const no = c => svg(aro(c + diag));
  const si = c => svg(aro(c));
  const rombo = (c, f = Y) => svg(`<rect x="17" y="17" width="66" height="66" rx="6" transform="rotate(45 50 50)" fill="${f}" stroke="${K}" stroke-width="2.4"/>${c}`);
  const azul = c => svg(`<circle cx="50" cy="50" r="46" fill="${Z}" stroke="#fff" stroke-width="2"/>${c}`);
  const cabe = t => Math.min(8.4, 78 / t.length).toFixed(1); // que el texto no toque el borde de la placa
  const placa = (c, l1, l2 = '') => svg(`<rect x="19" y="3" width="62" height="94" rx="6" fill="${W}" stroke="${K}" stroke-width="3"/>${c}${txt(l1, 50, l2 ? 78 : 83, l2 ? cabe(l1) : 11)}${l2 ? txt(l2, 50, 89, cabe(l2)) : ''}`);
  const aroMini = (c, color = R, tacha = false) => g(50, 38, .52, `<g transform="translate(-50 -50)">${aro(c + (tacha ? diag : ''), color)}</g>`);

  // ---------- símbolos (centrados en 0,0) ----------
  const autoFrente = (v = W, c = K) => `<path d="M-14-2-10-12H10L14-2H17V10H-17V-2Z" fill="${c}"/><path d="M-11-3-8-10H8L11-3Z" fill="${v}"/><rect x="-15" y="9" width="7" height="6" rx="1" fill="${c}"/><rect x="8" y="9" width="7" height="6" rx="1" fill="${c}"/><circle cx="-11" cy="3" r="2.4" fill="${v}"/><circle cx="11" cy="3" r="2.4" fill="${v}"/>`;
  const autoLado = (v = Y) => `<path d="M-21 5V-1L-13-3-6-11H8L14-3 21-1V5Z" fill="${K}"/><path d="M-9-3-5-9H1V-3ZM3-3V-9H7L11-3Z" fill="${v}"/><circle cx="-12" cy="6" r="4.6" fill="${K}"/><circle cx="12" cy="6" r="4.6" fill="${K}"/><circle cx="-12" cy="6" r="1.8" fill="${v}"/><circle cx="12" cy="6" r="1.8" fill="${v}"/>`;
  const camion = (v = W) => `<rect x="-22" y="-13" width="26" height="19" fill="${K}"/><path d="M6-7H14L21 0V6H6Z" fill="${K}"/><path d="M9-4H13L17 0H9Z" fill="${v}"/><circle cx="-13" cy="8" r="5" fill="${K}"/><circle cx="12" cy="8" r="5" fill="${K}"/><circle cx="-13" cy="8" r="2" fill="${v}"/><circle cx="12" cy="8" r="2" fill="${v}"/>`;
  const bus = (c = K, v = W) => `<rect x="-24" y="-12" width="48" height="20" rx="3" fill="${c}"/>${[-20, -11, -2, 7, 16].map(x => `<rect x="${x}" y="-8" width="6" height="7" fill="${v}"/>`).join('')}<circle cx="-13" cy="9" r="4.6" fill="${c}"/><circle cx="13" cy="9" r="4.6" fill="${c}"/>`;
  const bici = (c = K) => `<g fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="-13" cy="5" r="9"/><circle cx="13" cy="5" r="9"/><path d="M-13 5-6-8H8L13 5M-6-8 0 5 8-8M-13 5H0M8-8 6-13H11M-9-11H-3M-6-8-6-11"/></g>`;
  const moto = (c = K) => `<g stroke="${c}" stroke-width="4" fill="none"><circle cx="-14" cy="7" r="7.5"/><circle cx="14" cy="7" r="7.5"/></g><path d="M-18-4H-4L2-9H9L12-4 15 4 10 6 7 1 4 8H-6L-10 0Z" fill="${c}"/><path d="M8-9 4-14H-1" stroke="${c}" stroke-width="3" fill="none"/>`;
  const persona = (c = K) => `<circle cx="1" cy="-18" r="4.6" fill="${c}"/><g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="M0-10V3" stroke-width="8"/><path d="M0 3-7 19M0 3 5 10 7 19" stroke-width="5"/><path d="M-1-10-9 0M1-10 9-1" stroke-width="4"/></g>`;
  const vaca = `<path d="M-20-8H10L13-13 17-11 22-8 21-2 14-1V6L12 16H8V6H-9L-11 16H-15V6L-18 2-20 8H-22V-6Z" fill="${K}"/>`;
  const flechaR = `<path d="M37 79V50q0-9 9-9H58" fill="none" stroke="${K}" stroke-width="12"/><path d="M56 25 80 41 56 57Z" fill="${K}"/>`;
  const barraFlecha = (x1, x2, y, c = K, w = 9) => { const d = x2 > x1 ? 1 : -1; return `<path d="M${x1} ${y - w / 2}H${x2 - d * 14}V${y - w * 1.25}L${x2} ${y} ${x2 - d * 14} ${y + w * 1.25}V${y + w / 2}H${x1}Z" fill="${c}"/>`; };
  const flechaV = (x, y1, y2, c = K, w = 7) => { const d = y2 > y1 ? 1 : -1; return `<path d="M${x - w / 2} ${y1}V${y2 - d * 11}H${x - w * 1.2}L${x} ${y2} ${x + w * 1.2} ${y2 - d * 11}H${x + w / 2}V${y1}Z" fill="${c}"/>`; };
  const via = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="miter"/>`;
  const curva = (d, punta) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="8"/><path d="${punta}" fill="${K}"/>`;
  const giro = c => `<g fill="none" stroke="${c}" stroke-width="8"><path d="M31 41A21 21 0 0 1 58 31"/><path d="M67 38A21 21 0 0 1 64 66"/><path d="M53 71A21 21 0 0 1 29 54"/></g><g fill="${c}"><path d="M56 22 71 33 54 41Z"/><path d="M74 62 60 77 56 60Z"/><path d="M20 58 29 40 41 54Z"/></g>`;
  const E = c => `<path d="M37 27H63V37H48V45H61V54H48V63H63V73H37Z" fill="${c}"/>`;
  const lomo = 'M27 58Q50 34 73 58Z';

  // ---------- catálogo ----------
  // g: reg (reglamentaria) · adv (advertencia) · inf (informativa) · tra (transitoria)
  const S = {};
  const add = (id, grupo, bloque, nombre, sig, dibujo) => { S[id] = { id, g: grupo, b: bloque, n: nombre, m: sig, svg: dibujo }; };

  // Prioridad y prohibición
  add('pare', 'reg', 'sen-prioridad', 'Pare', 'Detenerse por completo y ceder el paso', svg(`<path d="M31 4H69L96 31V69L69 96H31L4 69V31Z" fill="${R}" stroke="#fff" stroke-width="3"/>${txt('PARE', 50, 61, 30, W, 900)}`));
  add('ceda', 'reg', 'sen-prioridad', 'Ceda el paso', 'Reducir la velocidad y dar preferencia a la otra vía', svg(`<path d="M8 12H92L50 90Z" fill="${W}" stroke="${R}" stroke-width="11" stroke-linejoin="round"/>`));
  add('pare_ninos', 'reg', 'sen-prioridad', 'Pare niños', 'Detenerse: hay niños cruzando', si(`${txt('PARE', 50, 36, 16)}<rect x="19" y="43" width="62" height="13" rx="6" fill="${K}"/>${txt('NIÑOS', 50, 74, 15)}`));
  add('no_entrar', 'reg', 'sen-prohibicion', 'No entrar', 'No se puede entrar a esa vía', no(`<path d="M50 14 65 36H56V84H44V36H35Z" fill="${K}"/>`));
  add('no_izq', 'reg', 'sen-prohibicion', 'No virar izquierda', 'Prohibido virar a la izquierda', no(espejo(flechaR)));
  add('no_der', 'reg', 'sen-prohibicion', 'No virar derecha', 'Prohibido virar a la derecha', no(flechaR));
  add('no_u', 'reg', 'sen-prohibicion', 'No virar en U', 'Prohibido virar en U', no(`<path d="M65 78V42a14 14 0 0 0-28 0V58" fill="none" stroke="${K}" stroke-width="11"/><path d="M22 56H52L37 80Z" fill="${K}"/>`));
  add('no_adelantar', 'reg', 'sen-prohibicion', 'No adelantar', 'Prohibido adelantar', no(g(33, 50, .82, autoFrente()) + g(67, 50, .82, autoFrente())));
  add('no_cambiar', 'reg', 'sen-prohibicion', 'No cambiar de pista', 'Prohibido cambiar de pista', placa(aroMini(`${flechaV(66, 76, 24, K, 7)}<path d="M36 78V60L52 44V34" fill="none" stroke="${K}" stroke-width="7"/>`, R, true), 'NO CAMBIAR', 'DE PISTA'));
  add('no_carga', 'reg', 'sen-prohibicion', 'Prohibida circulación de vehículos de carga', 'Prohibido el paso de vehículos de carga', no(g(50, 50, 1.2, camion())));
  add('no_bici', 'reg', 'sen-prohibicion', 'Prohibida circulación de bicicletas', 'Prohibido el paso de bicicletas', no(g(50, 50, 1.2, bici())));
  add('no_moto', 'reg', 'sen-prohibicion', 'Prohibida circulación de motocicletas', 'Prohibido el paso de motocicletas', no(g(50, 50, 1.2, moto())));
  add('no_peatones', 'reg', 'sen-prohibicion', 'No peatones', 'Prohibido el paso de peatones', placa(aroMini(g(50, 50, 1.35, persona()), R, true), 'NO', 'PEATONES'));
  add('silencio', 'reg', 'sen-prohibicion', 'Silencio', 'Prohibido tocar la bocina', no(`<path d="M22 42H34Q52 42 66 30V70Q52 58 34 58H22Z" fill="${K}"/><circle cx="24" cy="50" r="9" fill="${K}"/><rect x="66" y="27" width="6" height="46" rx="3" fill="${K}"/>`));
  add('no_bloquear', 'reg', 'sen-prohibicion', 'No bloquear cruce', 'No quedar detenido dentro del cruce', no(`<g stroke="#B9B2B7" stroke-width="2">${[0, 1, 2, 3, 4].map(i => `<path d="M${22 + i * 12} 72 ${40 + i * 10} 46M${78 - i * 12} 72 ${60 - i * 10} 46"/>`).join('')}</g>${g(50, 46, 1.1, autoFrente())}`));
  add('no_estacionar', 'reg', 'est-senales', 'Prohibido estacionar', 'No estacionar, pero sí detenerse a dejar pasajeros', no(E(K)));
  add('no_detener', 'reg', 'est-senales', 'Prohibido estacionar y detenerse', 'No estacionar ni detenerse, ni siquiera por pasajeros', svg(aro(E(K) + diag + `<line x1="80" y1="20" x2="20" y2="80" stroke="${R}" stroke-width="8"/>`)));

  // Restricción y obligación
  add('vel_max', 'reg', 'sen-obligacion', 'Velocidad máxima', 'No superar 50 km/h', si(txt('50', 50, 66, 46, K, 900)));
  add('vel_min', 'reg', 'sen-obligacion', 'Velocidad mínima', 'Circular al menos a 40 km/h', placa(aroMini(txt('40', 50, 66, 46, K, 900)), 'MÍNIMA'));
  add('zona30', 'reg', 'sen-obligacion', 'Velocidad máxima Zona 30', 'Zona de tránsito calmado: máximo 30 km/h', svg(`<rect x="19" y="3" width="62" height="94" rx="6" fill="${W}" stroke="${K}" stroke-width="3"/>${txt('ZONA', 50, 24, 15)}${g(50, 60, .58, `<g transform="translate(-50 -50)">${aro(txt('30', 50, 66, 46, K, 900))}</g>`)}`));
  add('peso_max', 'reg', 'sen-obligacion', 'Peso máximo permitido', 'Prohibido pasar con más de 10 toneladas', si(txt('10', 50, 58, 40, K, 900) + txt('TON', 50, 76, 15)));
  add('altura_max', 'reg', 'sen-obligacion', 'Altura máxima', 'Prohibido pasar con más de 4,2 m de alto', si(`<path d="M38 17H62L50 31ZM38 83H62L50 69Z" fill="${K}"/>${txt('4,2m', 50, 59, 25, K, 900)}`));
  add('ancho_max', 'reg', 'sen-obligacion', 'Ancho máximo', 'Prohibido pasar con más de 2,4 m de ancho', si(`<path d="M15 38V62L28 50ZM85 38V62L72 50Z" fill="${K}"/>${txt('2,4', 50, 57, 25, K, 900)}${txt('m', 50, 74, 15)}`));
  add('fin_restriccion', 'reg', 'sen-obligacion', 'Fin de prohibición o restricción', 'Termina la prohibición de adelantar', svg(`<rect x="19" y="3" width="62" height="94" rx="6" fill="${W}" stroke="${K}" stroke-width="3"/><circle cx="50" cy="38" r="24" fill="#fff" stroke="${K}" stroke-width="2.5"/><g opacity=".32">${g(41, 38, .45, autoFrente())}${g(59, 38, .45, autoFrente())}</g><g stroke="${K}" stroke-width="2">${[-6, -2, 2, 6].map(d => `<line x1="${34 + d}" y1="${55 + d}" x2="${66 + d}" y2="${21 + d}"/>`).join('')}</g>${txt('FIN', 50, 79, 12)}${txt('RESTRICCIÓN', 50, 90, 7.4)}`));
  add('mantenga_derecha', 'reg', 'sen-obligacion', 'Mantenga su derecha', 'Circular por la derecha de la calzada', si(barraFlecha(16, 46, 50, K, 8) + g(65, 50, .85, autoFrente())));
  add('transito_peatones', 'reg', 'sen-obligacion', 'Tránsito de peatones', 'Los peatones deben ir por el costado indicado', si(barraFlecha(16, 48, 50, K, 8) + g(65, 50, 1.15, persona())));
  add('direccion', 'reg', 'sen-obligacion', 'Dirección obligada', 'Seguir solo en la dirección de la flecha', si(barraFlecha(17, 83, 50, K, 11)));
  add('ambos_sentidos', 'reg', 'sen-obligacion', 'Circulación en ambos sentidos', 'La vía tiene tránsito en los dos sentidos', si(flechaV(37, 22, 78, K, 10) + flechaV(63, 78, 22, K, 10)));
  add('pref_contrario', 'reg', 'sen-prioridad', 'Preferencia al sentido contrario', 'Ceder el paso a quien viene de frente', placa(aroMini(flechaV(37, 22, 78, K, 10) + flechaV(63, 78, 22, K, 10)), 'PREFERENCIA', 'CONTRARIO'));
  add('minirrotonda', 'reg', 'sen-obligacion', 'Minirrotonda', 'Rodear la minirrotonda en el sentido de las flechas', azul(giro(W)));
  add('paso_der', 'reg', 'sen-obligacion', 'Paso obligado derecha', 'Pasar obligatoriamente por la derecha', azul(`<g transform="rotate(45 50 50)">${barraFlecha(20, 82, 50, W, 12)}</g>`));
  add('paso_izq', 'reg', 'sen-obligacion', 'Paso obligado izquierda', 'Pasar obligatoriamente por la izquierda', azul(espejo(`<g transform="rotate(45 50 50)">${barraFlecha(20, 82, 50, W, 12)}</g>`)));
  add('luces', 'reg', 'sen-obligacion', 'Luces encendidas', 'Encender las luces del vehículo', si(`<path d="M54 30H60A20 20 0 0 1 60 70H54Z" fill="${K}"/><g stroke="${K}" stroke-width="5" stroke-linecap="round">${[34, 45, 56, 67].map(y => `<line x1="46" y1="${y}" x2="24" y2="${y + 7}"/>`).join('')}</g>`));
  add('cadenas', 'reg', 'sen-obligacion', 'Uso obligatorio de cadenas', 'Usar cadenas en los neumáticos', placa(aroMini(`<rect x="34" y="20" width="32" height="60" rx="12" fill="${K}"/><g stroke="#fff" stroke-width="3" fill="none">${[28, 40, 52, 64].map(y => `<path d="M34 ${y} 50 ${y + 9} 66 ${y}"/>`).join('')}</g>`), 'USO OBLIG.', 'DE CADENAS'));
  add('segregada', 'reg', 'sen-obligacion', 'Superficie segregada motorizados-ciclos', 'Vehículos a la izquierda y ciclos a la derecha', azul(`<line x1="50" y1="6" x2="50" y2="94" stroke="#fff" stroke-width="3"/>${g(28, 51, .75, autoFrente(Z, W))}${g(71, 50, .72, bici(W))}`));
  add('solo_buses', 'reg', 'sen-obligacion', 'Vía segregada buses', 'Vía solo para buses', placa(`<circle cx="50" cy="38" r="24" fill="${Z}"/>${g(50, 38, .75, bus(W, Z))}`, 'SOLO', 'BUSES'));
  add('virar_roja', 'reg', 'sen-obligacion', 'Permitido virar derecha con luz roja', 'Se puede virar a la derecha con roja, con precaución', placa(aroMini(flechaR, V), 'VIRAR CON', 'LUZ ROJA'));
  add('un_sentido', 'reg', 'sen-obligacion', 'Tránsito en un solo sentido', 'Vía con un solo sentido de tránsito', svg(`<rect x="3" y="28" width="94" height="44" rx="3" fill="${K}"/>${barraFlecha(14, 86, 50, W, 13)}`));
  add('estac_reservado', 'reg', 'est-senales', 'Estacionamiento reservado', 'Estacionamiento reservado para quien indica la placa', placa(aroMini(E(K), V), 'RESERVADO', '3 VEHÍCULOS'));

  // Advertencia de peligro
  add('curva_der', 'adv', 'sen-advertencia', 'Curva a la derecha', 'Curva a la derecha', rombo(curva('M42 72V58Q42 44 57 41', 'M54 28 72 37 58 52Z')));
  add('curva_cerrada', 'adv', 'sen-advertencia', 'Curva cerrada a la derecha', 'Curva cerrada a la derecha', rombo(curva('M39 70V46H58', 'M56 34 74 46 56 58Z')));
  add('curva_muy', 'adv', 'sen-advertencia', 'Curva muy cerrada a la izquierda', 'Curva muy cerrada a la izquierda', rombo(curva('M62 72V44a11 11 0 0 0-22 0V54', 'M28 52H52L40 69Z')));
  add('zona_curvas', 'adv', 'sen-advertencia', 'Zona de curvas', 'Zona de varias curvas seguidas', rombo(`<path d="M50 80Q38 74 47 67T53 56T47 45L50 36" fill="none" stroke="${K}" stroke-width="7"/><path d="M40 38H60L50 21Z" fill="${K}"/>`));
  add('bajada', 'adv', 'sen-advertencia', 'Pendiente fuerte en bajada', 'Bajada con pendiente fuerte', rombo(`<path d="M26 45 74 66H26Z" fill="${K}"/><g transform="rotate(23 52 44)">${g(52, 43, .72, autoLado())}</g>`));
  add('subida', 'adv', 'sen-advertencia', 'Pendiente fuerte en subida', 'Subida con pendiente fuerte', rombo(`<path d="M74 45 26 66H74Z" fill="${K}"/><g transform="rotate(-23 48 44)">${g(48, 43, .72, autoLado())}</g>`));
  add('tunel', 'adv', 'sen-advertencia', 'Proximidad de túnel', 'Se acerca un túnel', rombo(`<path d="M29 70V48a21 21 0 0 1 42 0V70Z" fill="none" stroke="${K}" stroke-width="3"/><path d="M38 70V50a12 12 0 0 1 24 0V70Z" fill="${K}"/>`));
  add('angosta', 'adv', 'sen-advertencia', 'Angostamiento a ambos lados', 'La calzada se angosta por ambos lados', rombo(`<g fill="none" stroke="${K}" stroke-width="6"><path d="M32 72V58L43 45V28"/><path d="M68 72V58L57 45V28"/></g>`));
  add('angosta_der', 'adv', 'sen-advertencia', 'Angostamiento a la derecha', 'La calzada se angosta por la derecha', rombo(`<g fill="none" stroke="${K}" stroke-width="6"><path d="M38 72V28"/><path d="M68 72V58L56 45V28"/></g>`));
  add('ensancha', 'adv', 'sen-advertencia', 'Ensanchamiento a ambos lados', 'La calzada se ensancha por ambos lados', rombo(`<g fill="none" stroke="${K}" stroke-width="6"><path d="M43 74V56L32 43V30"/><path d="M57 74V56L68 43V30"/></g>`));
  add('puente_angosto', 'adv', 'sen-advertencia', 'Puente angosto', 'Se acerca un puente angosto', rombo(`<g fill="none" stroke="${K}" stroke-width="7"><path d="M32 70 41 60V40L32 30"/><path d="M68 70 59 60V40L68 30"/></g>`));
  add('resalto', 'adv', 'sen-advertencia', 'Resalto', 'Lomo de toro o resalto en la vía', rombo(`<path d="${lomo}" fill="${K}"/><rect x="22" y="57" width="56" height="5" fill="${K}"/>`));
  add('baden', 'adv', 'sen-advertencia', 'Badén', 'Hundimiento o badén en la vía', rombo(`<path d="M22 46H32Q50 66 68 46H78V60H22Z" fill="${K}"/>`));
  add('gravilla', 'adv', 'sen-advertencia', 'Proyección de gravilla', 'Pueden saltar piedras o gravilla', rombo(`${g(40, 50, .85, autoFrente(Y))}<g fill="${K}">${[[60, 60, 2.6], [66, 52, 2.2], [70, 60, 2.4], [64, 44, 2], [74, 50, 2], [59, 52, 2]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>`).join('')}</g>`));
  add('derrumbes', 'adv', 'sen-advertencia', 'Zona de derrumbes', 'Pueden caer rocas en la vía', rombo(`<path d="M27 70V60L48 62 70 34 74 38V44L52 70Z" fill="${K}"/><g fill="${K}">${[[38, 50, 4], [48, 40, 5], [36, 38, 3], [56, 30, 3.4], [45, 54, 3]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>`).join('')}</g>`));
  add('resbaladizo', 'adv', 'sen-advertencia', 'Pavimento resbaladizo', 'El pavimento puede estar resbaladizo', rombo(`${g(50, 38, .8, autoFrente(Y))}<g fill="none" stroke="${K}" stroke-width="4.5"><path d="M41 52Q52 58 42 64T44 77"/><path d="M57 52Q68 58 58 64T60 77"/></g>`));
  add('viento', 'adv', 'sen-advertencia', 'Viento lateral', 'Zona de viento fuerte de costado', rombo(`<path d="M32 72V34" stroke="${K}" stroke-width="4"/><path d="M32 34 72 42V52L32 58Z" fill="${W}" stroke="${K}" stroke-width="2.5"/><path d="M42 36V56.500M54 38.500V55M64 40.500V53" stroke="${K}" stroke-width="5"/>`));
  add('peligro', 'adv', 'sen-advertencia', 'Peligro', 'Peligro no especificado: extremar precaución', rombo(`<path d="M44 24H56L53 58H47Z" fill="${K}"/><circle cx="50" cy="69" r="5.500" fill="${K}"/>`));
  add('rotonda', 'adv', 'sen-advertencia', 'Proximidad de rotonda', 'Se acerca una rotonda', rombo(g(50, 50, .78, `<g transform="translate(-50 -50)">${giro(K)}</g>`)));
  add('cruce', 'adv', 'sen-advertencia', 'Cruce de caminos', 'Se acerca un cruce de vías', rombo(via('M50 22V78M22 50H78')));
  add('cruce_t', 'adv', 'sen-advertencia', 'Término en T', 'La vía termina en otra perpendicular', rombo(via('M28 38H72M50 38V74')));
  add('dos_sentidos', 'adv', 'sen-advertencia', 'Dos sentidos de tránsito', 'Empieza un tramo con tránsito en ambos sentidos', rombo(flechaV(41, 30, 70, K, 7) + flechaV(59, 70, 30, K, 7)));
  add('ciclistas', 'adv', 'sen-advertencia', 'Ciclistas en la vía', 'Puede haber ciclistas en la vía', rombo(g(50, 50, 1.05, bici())));
  add('animales', 'adv', 'sen-advertencia', 'Animales en la vía', 'Puede haber animales en la vía', rombo(g(50, 49, 1.05, vaca)));
  add('zona_peatones', 'adv', 'sen-advertencia', 'Zona de peatones', 'Zona donde circulan peatones', rombo(g(50, 50, 1.15, persona())));
  add('prox_cebra', 'adv', 'sen-advertencia', 'Proximidad de paso de cebra', 'Se acerca un paso de cebra', rombo(`${g(50, 44, .95, persona())}<g stroke="${K}" stroke-width="4">${[32, 41, 50, 59, 68].map(x => `<line x1="${x}" y1="62" x2="${x - 3}" y2="70"/>`).join('')}</g>`));
  add('escuela', 'adv', 'sen-advertencia', 'Zona de escuela', 'Zona de escuela', rombo(`${g(41, 54, .8, persona())}${g(58, 48, 1.05, persona())}<rect x="66" y="50" width="7" height="8" fill="${K}"/>`));
  add('ninos', 'adv', 'sen-advertencia', 'Niños jugando', 'Zona de niños jugando', rombo(`<g transform="rotate(14 54 50)">${g(54, 50, 1.05, persona())}</g><circle cx="32" cy="50" r="5" fill="${K}"/>`));
  add('prox_semaforo', 'adv', 'sen-advertencia', 'Proximidad de semáforo', 'Se acerca un semáforo', rombo(`<rect x="39" y="22" width="22" height="56" rx="4" fill="${K}"/><circle cx="50" cy="33" r="6.500" fill="#E8283A"/><circle cx="50" cy="50" r="6.500" fill="#FFD42A"/><circle cx="50" cy="67" r="6.500" fill="#19A463"/>`));
  add('prox_pare', 'adv', 'sen-advertencia', 'Proximidad de señal Pare', 'Más adelante hay una señal PARE', rombo(`${flechaV(50, 34, 18, K, 7)}<path d="M42 38H58L69 49V64L58 75H42L31 64V49Z" fill="${R}" stroke="#fff" stroke-width="2"/>${txt('PARE', 50, 61, 13, W, 900)}`));
  add('prox_ceda', 'adv', 'sen-advertencia', 'Proximidad de Ceda el paso', 'Más adelante hay un CEDA EL PASO', rombo(`${flechaV(50, 34, 18, K, 7)}<path d="M31 42H69L50 74Z" fill="${W}" stroke="${R}" stroke-width="6" stroke-linejoin="round"/>`));
  add('ffcc_sin', 'adv', 'fer-cruce', 'Cruce ferroviario a nivel sin barreras', 'Cruce de tren sin barreras', rombo(`<path d="M30 30 70 70M70 30 30 70" stroke="${K}" stroke-width="10"/><rect x="23" y="44" width="54" height="12" fill="${Y}"/><path d="M23 47H77M23 53H77" stroke="${K}" stroke-width="2.500"/><g stroke="${K}" stroke-width="2.500">${[28, 35, 42, 49, 56, 63, 70].map(x => `<path d="M${x} 44V56"/>`).join('')}</g>`));
  add('ffcc_con', 'adv', 'fer-cruce', 'Cruce ferroviario a nivel con barreras', 'Cruce de tren con barreras', rombo(`<rect x="28" y="38" width="8" height="28" fill="${K}"/><path d="M30 46 72 28 74 33 32 52Z" fill="${K}"/><path d="M36 60H76M36 66H72" stroke="${K}" stroke-width="2.500"/><g stroke="${K}" stroke-width="2.500">${[42, 49, 56, 63, 70].map(x => `<path d="M${x} 57V69"/>`).join('')}</g>`));
  add('san_andres', 'adv', 'fer-cruce', 'Cruz de San Andrés', 'Aquí está el cruce de tren: mirar y escuchar', svg(`<rect x="47" y="50" width="6" height="46" fill="#8b8389"/><g stroke="${K}" stroke-width="1.500"><rect x="3" y="33" width="94" height="17" rx="3" fill="${Y}" transform="rotate(22 50 41)"/><rect x="3" y="33" width="94" height="17" rx="3" fill="${Y}" transform="rotate(-22 50 41)"/></g><g transform="rotate(-22 50 41)">${txt('FERROCARRIL', 50, 45.500, 11.500)}</g>`));

  // Informativas
  add('estac_ok', 'inf', 'est-senales', 'Estacionamiento permitido', 'Aquí se puede estacionar', svg(`<rect x="8" y="8" width="84" height="84" rx="6" fill="${Z}" stroke="#fff" stroke-width="3"/>${g(50, 50, 1.15, `<g transform="translate(-50 -50)">${E(W)}</g>`)}`));
  add('balizas', 'inf', 'aut-salir', 'Balizas de acercamiento', 'Metros que faltan para la pista de salida', svg([[4, '300', 3], [36, '200', 2], [68, '100', 1]].map(b => `<rect x="${b[0]}" y="12" width="28" height="76" rx="3" fill="${Z}"/>${txt(b[1], b[0] + 14, 28, 12.500, W)}${txt('m', b[0] + 14, 37, 9, W)}${Array.from({ length: b[2] }, (_, i) => `<path d="M${b[0]} ${78 - i * 14}L${b[0] + 28} ${64 - i * 14}V${70 - i * 14}L${b[0]} ${84 - i * 14}Z" fill="#fff"/>`).join('')}`).join('')));
  add('info_verde', 'inf', 'sen-informativas', 'Informativa de camino', 'Orienta sobre destinos y distancias en un camino', svg(`<rect x="3" y="24" width="94" height="52" rx="5" fill="#0B7A45" stroke="#fff" stroke-width="2.500"/>${txt('Pichilemu 87', 50, 47, 13, W, 700)}${txt('Santa Cruz 42', 50, 65, 13, W, 700)}`));
  add('info_azul', 'inf', 'sen-informativas', 'Informativa de autopista', 'Orienta sobre destinos en autopista o autovía', svg(`<rect x="3" y="24" width="94" height="52" rx="5" fill="${Z}" stroke="#fff" stroke-width="2.500"/>${txt('Osorno 110', 50, 47, 13, W, 700)}${txt('Puerto Varas 10', 50, 65, 12, W, 700)}`));
  add('turistica', 'inf', 'sen-informativas', 'Atractivo turístico', 'Informa de un atractivo turístico', svg(`<rect x="10" y="10" width="80" height="80" rx="6" fill="#7A4A24" stroke="#fff" stroke-width="3"/><path d="M18 72 40 34 52 54 60 42 82 72Z" fill="#fff"/><circle cx="68" cy="29" r="7" fill="#fff"/>`));

  // Transitorias
  const obrero = `<circle cx="47" cy="30" r="4.600" fill="${K}"/><g fill="none" stroke="${K}" stroke-linecap="round" stroke-linejoin="round"><path d="M46 37 40 52" stroke-width="8"/><path d="M40 52 35 68M40 52 50 59 51 69" stroke-width="5"/><path d="M47 39 56 48" stroke-width="4"/><path d="M50 40 70 62" stroke-width="3"/></g><path d="M58 70Q66 58 74 70Z" fill="${K}"/>`;
  add('trabajos', 'tra', 'sen-transitorias', 'Trabajos en la vía', 'Primer aviso de trabajos en la vía', rombo(obrero));
  add('banderero', 'tra', 'sen-transitorias', 'Banderero', 'Una persona regula el paso por los trabajos', rombo(`<circle cx="52" cy="28" r="5" fill="${K}"/><g fill="none" stroke="${K}" stroke-linecap="round"><path d="M52 38V54" stroke-width="10"/><path d="M49 56V73M56 56V73M52 38 34 40" stroke-width="5"/></g><path d="M34 34V60" stroke="${K}" stroke-width="2.500"/><rect x="24" y="34" width="11" height="10" fill="${K}"/><path d="M52 38 68 48 60 56" fill="none" stroke="${K}" stroke-width="4"/>`, N));
  add('desvio', 'tra', 'sen-transitorias', 'Desvío', 'Desvío por trabajos, hacia donde apunta la placa', svg(`<path d="M3 30H78L97 50 78 70H3Z" fill="${N}" stroke="${K}" stroke-width="2.500"/>${txt('DESVÍO', 34, 56, 15)}<path d="M62 38 73 50 62 62M73 38 84 50 73 62" fill="none" stroke="${K}" stroke-width="5"/>`));

  // ---------- semáforos ----------
  function semaforo(modo) {
    const on = { roja: [1, 0, 0], amarilla: [0, 1, 0], verde: [0, 0, 1], 'roja-int': [1, 0, 0], 'amarilla-int': [0, 1, 0], flecha: [1, 0, 0] }[modo] || [0, 0, 0];
    const int = modo.endsWith('-int');
    const col = ['#FF2D46', '#FFC91F', '#1FCB78'], off = ['#4A1620', '#4A3D14', '#143E29'];
    const luz = i => `<circle cx="50" cy="${22 + i * 28}" r="11" fill="${on[i] ? col[i] : off[i]}"${on[i] && int ? ' class="parpadea"' : ''}/>${on[i] ? `<circle cx="50" cy="${22 + i * 28}" r="15" fill="none" stroke="${col[i]}" stroke-width="2.500" opacity=".5"${int ? ' class="parpadea"' : ''}/>` : ''}`;
    const extra = modo === 'flecha' ? `<rect x="70" y="60" width="28" height="36" rx="6" fill="#241A22"/><circle cx="84" cy="78" r="11" fill="#143E29"/><path d="M76 75H84V70L92 78 84 86V81H76Z" fill="#1FCB78"/>` : '';
    return svg(`<rect x="32" y="4" width="36" height="92" rx="9" fill="#241A22"/>${luz(0)}${luz(1)}${luz(2)}${extra}`);
  }

  // ---------- Carabinero ----------
  function carabinero(pose) {
    const ver = '#2F4A35', cha = '#D9F03C', piel = '#E3A982';
    const lado = pose === 'costado';
    const brazoArriba = pose === 'brazo';
    return svg(`<ellipse cx="50" cy="96" rx="20" ry="3" fill="#000" opacity=".12"/>
      <rect x="${lado ? 45 : 41}" y="58" width="${lado ? 10 : 8}" height="36" rx="3" fill="${ver}"/>${lado ? '' : `<rect x="51" y="58" width="8" height="36" rx="3" fill="${ver}"/>`}
      <rect x="${lado ? 43 : 37}" y="30" width="${lado ? 14 : 26}" height="32" rx="6" fill="${ver}"/>
      <rect x="${lado ? 43 : 38.500}" y="33" width="${lado ? 14 : 23}" height="22" rx="4" fill="${cha}"/><rect x="${lado ? 43 : 38.500}" y="43" width="${lado ? 14 : 23}" height="4" fill="#C9CED6"/>
      ${lado ? `<rect x="47" y="33" width="6.500" height="27" rx="3" fill="${ver}"/><circle cx="50" cy="61" r="3" fill="#fff"/>` : `<rect x="31" y="32" width="6.500" height="27" rx="3" fill="${ver}"/><circle cx="34" cy="60" r="3" fill="#fff"/>`}
      ${lado ? '' : brazoArriba ? `<path d="M63 36 74 28V13" fill="none" stroke="${ver}" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="5" width="8" height="10" rx="3" fill="#fff" stroke="#bbb" stroke-width=".8"/>` : `<rect x="62.500" y="32" width="6.500" height="27" rx="3" fill="${ver}"/><circle cx="66" cy="60" r="3" fill="#fff"/>`}
      <circle cx="${lado ? 51 : 50}" cy="21" r="7.500" fill="${piel}"/><path d="M41.500 17Q50 6 58.500 17Z" fill="${ver}"/><rect x="${lado ? 50 : 41}" y="16" width="${lado ? 13 : 18}" height="2.800" rx="1.400" fill="#1C2C20"/>
      ${lado ? '' : '<circle cx="47" cy="22" r="1" fill="#222"/><circle cx="53" cy="22" r="1" fill="#222"/>'}`);
  }

  // ---------- señales con el brazo (auto visto desde atrás) ----------
  function brazo(pose) {
    const piel = '#E3A982', manga = '#7A2BD6';
    const [via, mx, my, giro] = { izquierda: ['M80 45H36', 28, 45, -90], derecha: ['M80 45H46V20', 46, 12, 0], abajo: ['M80 45 54 52 44 76', 41, 84, 200] }[pose];
    return svg(`<ellipse cx="104" cy="98" rx="48" ry="4" fill="#000" opacity=".12"/>
      <rect x="66" y="82" width="14" height="16" rx="4" fill="#3B1F33"/><rect x="128" y="82" width="14" height="16" rx="4" fill="#3B1F33"/>
      <path d="M74 52 84 24Q86 20 90 20H118Q122 20 124 24L134 52Z" fill="#FF5FA2"/><path d="M82 48 89 28H119L126 48Z" fill="#5B3350"/>
      <circle cx="96" cy="39" r="6" fill="#2B1624"/><path d="M87 48Q96 42 105 48Z" fill="${manga}"/>
      <rect x="60" y="48" width="88" height="38" rx="9" fill="#FF5FA2"/><path d="M60 72H148V78Q148 86 139 86H69Q60 86 60 78Z" fill="#D81B72"/>
      <rect x="65" y="55" width="15" height="9" rx="3" fill="#B3261E"/><rect x="128" y="55" width="15" height="9" rx="3" fill="#B3261E"/>
      <rect x="90" y="60" width="28" height="10" rx="2" fill="#fff" stroke="#3B1F33" stroke-width="1"/>
      <path d="${via}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${via}" fill="none" stroke="${manga}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(${mx} ${my}) rotate(${giro})"><rect x="-5" y="-3" width="10" height="10" rx="3.500" fill="${piel}"/><path d="M-3.500-1V-8M0-1V-9.500M3.500-1V-8M5 4 8.500-1" stroke="${piel}" stroke-width="2.800" stroke-linecap="round"/></g>`, '0 0 160 106');
  }

  // ---------- esquemas de vía (vista desde arriba) ----------
  const asf = '#4B3A47', rosa = '#FF5C9E', cel = '#4DA3FF';
  const auto = (x, y, rot, c, t = '') => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-8" y="-15" width="16" height="30" rx="5" fill="${c}"/><rect x="-6" y="-8" width="12" height="7" rx="2" fill="#fff" opacity=".85"/><rect x="-6" y="6" width="12" height="4.500" rx="1.500" fill="#fff" opacity=".55"/></g>${t ? txt(t, x, y + 3.500, 8.500, W, 900) : ''}`;
  const guia = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.500" stroke-dasharray="4 3.500" class="guia"/>`;
  const cruceBase = `<rect width="160" height="120" rx="10" fill="#CFE8C6"/><rect x="58" width="44" height="120" fill="${asf}"/><rect y="38" width="160" height="44" fill="${asf}"/><g stroke="#fff" stroke-width="2" stroke-dasharray="6 5"><path d="M80 0V36M80 84V120M0 60H56M104 60H160"/></g>`;
  const tramo = lineas => svg(`<rect width="160" height="100" rx="10" fill="#CFE8C6"/><rect x="34" width="92" height="100" fill="${asf}"/><path d="M39 0V100M121 0V100" stroke="#fff" stroke-width="2"/>${lineas}`, '0 0 160 100');
  const D = {
    derecha: () => svg(`${cruceBase}${auto(91, 104, 0, rosa)}${auto(142, 49, -90, cel)}${guia('M91 86V12', rosa)}${guia('M124 49H12', cel)}${txt('TÚ', 114, 108, 13)}${txt('A', 142, 32, 13)}`, '0 0 160 120'),
    izquierda: () => svg(`${cruceBase}${auto(91, 104, 0, rosa)}${auto(69, 16, 180, cel)}${guia('M91 86V60Q91 49 78 49H12', rosa)}${guia('M69 34V112', cel)}${txt('TÚ', 114, 108, 13)}${txt('A', 47, 21, 13)}`, '0 0 160 120'),
    segmentada: () => tramo(`<path d="M80 2V100" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/>${auto(100, 74, 0, rosa)}${auto(100, 28, 0, cel)}`),
    continua: () => tramo(`<path d="M80 0V100" stroke="#fff" stroke-width="3"/>${auto(100, 74, 0, rosa)}${auto(100, 28, 0, cel)}`),
    mixta: () => tramo(`<path d="M77 0V100" stroke="#fff" stroke-width="2.600"/><path d="M83 2V100" stroke="#fff" stroke-width="2.600" stroke-dasharray="12 9"/>${auto(100, 74, 0, rosa)}${auto(60, 28, 180, cel)}${txt('TÚ', 143, 79, 13)}`),
    cebra: () => tramo(`${[44, 56, 68, 80, 92, 104].map(x => `<rect x="${x}" y="24" width="8" height="24" fill="#fff"/>`).join('')}<rect x="82" y="58" width="37" height="4" fill="#fff"/>${auto(100, 81, 0, rosa)}<circle cx="50" cy="36" r="5" fill="#7A2BD6"/><circle cx="50" cy="36" r="2.500" fill="#F2C9A8"/>`),
    nobloquear: () => svg(`${cruceBase}<g stroke="#FFD42A" stroke-width="2"><rect x="58" y="38" width="44" height="44" fill="none"/>${[0, 11, 22, 33].map(i => `<path d="M${58 + i} 38 102 ${82 - i}M58 ${38 + i} ${102 - i} 82M${102 - i} 38 58 ${82 - i}M102 ${38 + i} ${58 + i} 82"/>`).join('')}</g>${auto(91, 104, 0, rosa)}${auto(91, 20, 0, cel)}`, '0 0 160 120'),
    amarilla: () => svg(`<rect width="160" height="100" rx="10" fill="#D9CBD4"/><rect y="40" width="160" height="60" fill="${asf}"/><rect y="36" width="160" height="6" fill="#FFD42A"/><path d="M0 74H160" stroke="#fff" stroke-width="2.500" stroke-dasharray="10 8"/>${auto(80, 55, 90, rosa)}`, '0 0 160 100')
  };

  window.SENALES = S;
  /** Dibujo por clave: "s:pare", "sem:roja", "car:frente", "bra:derecha", "dia:mixta". */
  window.dibujo = function (clave) {
    const [t, id] = clave.split(':');
    if (t === 's') return S[id] ? S[id].svg : '';
    if (t === 'sem') return semaforo(id);
    if (t === 'car') return carabinero(id);
    if (t === 'bra') return brazo(id);
    if (t === 'dia') return D[id] ? D[id]() : '';
    return '';
  };
})();
