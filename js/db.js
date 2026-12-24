/* Base de datos local (IndexedDB). Todo queda en este navegador: no hay servidor ni cuentas.
   Si IndexedDB no está disponible usa localStorage y, en último caso, la memoria.
   DB.e es una copia en memoria para leer al instante; cada cambio se guarda de inmediato. */
window.DB = (function () {
  const NOMBRE = 'ruta-rosa', CLAVE = 'ruta-rosa-respaldo';
  const e = { respuestas: {}, examenes: [], ajustes: {} };
  let db = null, modo = 'memoria';

  const abrir = () => new Promise((ok, mal) => {
    if (!window.indexedDB) return mal(new Error('sin IndexedDB'));
    const r = indexedDB.open(NOMBRE, 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore('respuestas', { keyPath: 'id' });
      r.result.createObjectStore('examenes', { keyPath: 'id' });
      r.result.createObjectStore('ajustes', { keyPath: 'k' });
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => mal(r.error);
    setTimeout(() => mal(new Error('IndexedDB no responde')), 4000);
  });

  const todo = t => new Promise((ok, mal) => {
    const r = db.transaction(t).objectStore(t).getAll();
    r.onsuccess = () => ok(r.result);
    r.onerror = () => mal(r.error);
  });

  const respaldo = () => { try { localStorage.setItem(CLAVE, JSON.stringify(e)); } catch (_) { modo = 'memoria'; } };

  const guarda = (t, obj) => {
    if (!db) return respaldo();
    try { db.transaction(t, 'readwrite').objectStore(t).put(obj); } catch (_) { db = null; modo = 'local'; respaldo(); }
  };

  async function iniciar() {
    try {
      db = await abrir();
      modo = 'indexeddb';
      (await todo('respuestas')).forEach(r => { e.respuestas[r.id] = r; });
      e.examenes = (await todo('examenes')).sort((a, b) => a.id - b.id);
      (await todo('ajustes')).forEach(a => { e.ajustes[a.k] = a.v; });
    } catch (_) {
      db = null;
      try {
        localStorage.setItem(CLAVE + '-prueba', '1'); localStorage.removeItem(CLAVE + '-prueba');
        modo = 'local';
        Object.assign(e, JSON.parse(localStorage.getItem(CLAVE) || '{}'));
      } catch (_) { modo = 'memoria'; }
    }
  }

  /** Registra una respuesta. "sel" es el texto que eligió la persona (solo se guarda si falló). */
  function responde(id, bien, sel) {
    const r = e.respuestas[id] || { id, ok: 0, mal: 0, racha: 0, sel: null };
    if (bien) { r.ok++; r.racha++; } else { r.mal++; r.racha = 0; r.sel = sel || null; }
    r.ts = Date.now();
    e.respuestas[id] = r;
    guarda('respuestas', r);
    return r;
  }

  const examen = x => { e.examenes.push(x); guarda('examenes', x); };
  const ajuste = (k, v) => { e.ajustes[k] = v; guarda('ajustes', { k, v }); };

  function borrar() {
    e.respuestas = {}; e.examenes = []; e.ajustes = {};
    if (!db) { respaldo(); return Promise.resolve(); }
    return new Promise((ok, mal) => {
      const tx = db.transaction(['respuestas', 'examenes', 'ajustes'], 'readwrite');
      ['respuestas', 'examenes', 'ajustes'].forEach(t => tx.objectStore(t).clear());
      tx.oncomplete = ok; tx.onerror = () => mal(tx.error);
    });
  }

  const exportar = () => JSON.stringify({ app: NOMBRE, version: 1, fecha: new Date().toISOString(), respuestas: Object.values(e.respuestas), examenes: e.examenes, leidos: e.ajustes.leidos || [] }, null, 1);

  /** Reemplaza el avance por el de un archivo exportado. Descarta lo que no calce con el formato. */
  async function importar(texto) {
    const d = JSON.parse(texto);
    if (d.app !== NOMBRE || !Array.isArray(d.respuestas) || !Array.isArray(d.examenes)) throw new Error('formato');
    const n = v => Math.max(0, Math.floor(Number(v) || 0)), s = v => (typeof v === 'string' ? v.slice(0, 300) : null);
    const resp = d.respuestas.filter(r => r && window.PREG[r.id]).map(r => ({ id: r.id, ok: n(r.ok), mal: n(r.mal), racha: n(r.racha), sel: s(r.sel), ts: n(r.ts) }));
    const exs = d.examenes.filter(x => x && n(x.id) && Array.isArray(x.detalle)).map(x => ({
      id: n(x.id), puntaje: n(x.puntaje), aprobado: !!x.aprobado, seg: n(x.seg),
      detalle: x.detalle.filter(p => p && window.PREG[p.id]).map(p => ({ id: p.id, ok: !!p.ok, doble: !!p.doble, sel: s(p.sel) }))
    }));
    await borrar();
    resp.forEach(r => { e.respuestas[r.id] = r; guarda('respuestas', r); });
    exs.sort((a, b) => a.id - b.id).forEach(examen);
    ajuste('leidos', (Array.isArray(d.leidos) ? d.leidos : []).filter(c => window.RESUMEN.some(x => x.id === c)));
    return { respuestas: resp.length, examenes: exs.length };
  }

  return { e, iniciar, responde, examen, ajuste, borrar, exportar, importar, get modo() { return modo; } };
})();
