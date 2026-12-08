/**
 * SHAKE WEEK · Milfshakes | Backend (Google Apps Script)
 * Proyecto académico — CFGS Marketing y Publicidad
 *
 * Hoja: «Shake Week · Participantes (Milfshakes)», pestaña «Participantes».
 * UNA FILA POR PERSONA: el email es único. Si alguien vuelve a registrarse con
 * el mismo email no se crea otra fila; se le devuelve su progreso.
 *
 * Qué hace:
 *  - GET  ?accion=comprobar&email=…  → dice si el email está registrado y su progreso.
 *  - POST {tipo:"registro"}          → alta (nombre, email, consentimientos).
 *  - POST {tipo:"puntuacion"}        → guarda la mejor puntuación de cada día.
 *                                       Solo acepta emails registrados.
 *  - POST {tipo:"newsletter"}        → alta en la pestaña «Newsletter» (también única).
 *  Cuando un participante supera los 5 días seguidos, genera su código del 25%,
 *  lo guarda en la hoja y se lo envía por email (una sola vez).
 *
 * CÓMO CONECTARLO (una sola vez)
 * 1. Abre la hoja → Extensiones → Apps Script. Borra lo que haya y pega este archivo.
 * 2. Configuración del proyecto (rueda dentada) → Zona horaria: (GMT+01:00) Madrid.
 * 3. Implementar → Nueva implementación → tipo «Aplicación web».
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario. → Implementar
 *    (la primera vez Google pide permisos: Revisar permisos → tu cuenta → Permitir).
 * 4. Copia la URL que acaba en /exec y pégala en SHEETS_URL dentro de registro.js.
 * Si cambias este código: Implementar → Gestionar implementaciones → editar (lápiz)
 * → Versión: «Nueva versión». Así la URL no cambia.
 */
const CONFIG = {
  SHEET_ID: '1pw7ueWZZdCfuZN3dg1f9u2rOlHzF6nfB_jDfhcpJ-B4',
  PESTANA: 'Participantes',
  MARCA: 'Milfshakes',
  ZONA: 'Europe/Madrid',
  VALIDEZ_DIAS: 30,
};

// Columnas de la pestaña «Participantes» (empiezan en 1)
const C = {
  FECHA: 1, NOMBRE: 2, EMAIL: 3, PRIVACIDAD: 4, OFERTAS: 5,
  DIA1: 6, // Día 1 a 5 → columnas 6 a 10
  SUPERADOS: 11, ULTIMA: 12, CODIGO: 13, ENVIADO: 14, FECHAS: 15,
};
const TOTAL_COLS = 15;
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---------------- Utilidades ---------------- */
function hoja_() {
  return SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.PESTANA);
}
function limpiarEmail_(v) { return String(v || '').trim().toLowerCase().slice(0, 120); }
function hoy_(offset) {
  const d = new Date(); if (offset) d.setDate(d.getDate() + offset);
  return Utilities.formatDate(d, CONFIG.ZONA, 'yyyy-MM-dd');
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
/** Busca la fila de un email (o 0 si no existe). TextFinder es rápido aunque haya miles de filas. */
function filaDe_(sh, email) {
  if (sh.getLastRow() < 2) return 0;
  const r = sh.getRange(2, C.EMAIL, sh.getLastRow() - 1, 1)
    .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
  return r ? r.getRow() : 0;
}
/** Lee una fila y la convierte en el progreso que entiende la landing */
function progreso_(sh, fila) {
  const v = sh.getRange(fila, 1, 1, TOTAL_COLS).getValues()[0];
  let fechas = {};
  try { fechas = JSON.parse(v[C.FECHAS - 1] || '{}'); } catch (e) {}
  const puntos = {};
  for (let d = 1; d <= 5; d++) { const p = v[C.DIA1 + d - 2]; if (p !== '') puntos[d] = Number(p); }
  return { nombre: v[C.NOMBRE - 1], ofertas: v[C.OFERTAS - 1] === 'Sí', fechas, puntos, codigo: v[C.CODIGO - 1] || null };
}
/** Evita que un mismo email haga más de una petición cada 2 segundos */
function demasiadoRapido_(email) {
  const cache = CacheService.getScriptCache(), k = 'r_' + email;
  if (cache.get(k)) return true;
  cache.put(k, '1', 2);
  return false;
}

/* ---------------- GET: comprobar si un email está registrado ---------------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.accion !== 'comprobar') return json_({ ok: true, servicio: 'Shake Week' });
  const email = limpiarEmail_(p.email);
  if (!EMAIL_OK.test(email)) return json_({ ok: false, error: 'email' });
  const sh = hoja_(), fila = filaDe_(sh, email);
  if (!fila) return json_({ ok: true, registrado: false });
  return json_(Object.assign({ ok: true, registrado: true }, progreso_(sh, fila)));
}

/* ---------------- POST: registro, puntuación y newsletter ---------------- */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const email = limpiarEmail_(d.email);
    if (!EMAIL_OK.test(email)) return json_({ ok: false, error: 'email' });
    if (demasiadoRapido_(email)) return json_({ ok: false, error: 'espera' });
    lock.waitLock(10000); // dos altas a la vez no pueden crear el mismo email dos veces

    if (d.tipo === 'registro') return json_(registrar_(d, email));
    if (d.tipo === 'puntuacion') return json_(puntuar_(d, email));
    if (d.tipo === 'newsletter') return json_(newsletter_(email));
    return json_({ ok: false, error: 'tipo' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function registrar_(d, email) {
  if (d.privacidad !== true) return { ok: false, error: 'privacidad' };
  const nombre = String(d.nombre || '').trim().replace(/^[=+\-@]/, "'").slice(0, 60);
  if (!nombre) return { ok: false, error: 'nombre' };
  const sh = hoja_(), fila = filaDe_(sh, email);
  if (fila) return Object.assign({ ok: true, yaRegistrado: true }, progreso_(sh, fila));
  const filaNueva = new Array(TOTAL_COLS).fill('');
  filaNueva[C.FECHA - 1] = new Date();
  filaNueva[C.NOMBRE - 1] = nombre;
  filaNueva[C.EMAIL - 1] = email;
  filaNueva[C.PRIVACIDAD - 1] = 'Sí';
  filaNueva[C.OFERTAS - 1] = d.ofertas === true ? 'Sí' : 'No';
  filaNueva[C.SUPERADOS - 1] = 0;
  filaNueva[C.FECHAS - 1] = '{}';
  sh.appendRow(filaNueva);
  return { ok: true, yaRegistrado: false, nombre, ofertas: d.ofertas === true, fechas: {}, puntos: {}, codigo: null };
}

function puntuar_(d, email) {
  const dia = Number(d.dia), puntos = Math.max(0, Math.min(10000000, Math.round(Number(d.puntos) || 0)));
  if (!(dia >= 1 && dia <= 5)) return { ok: false, error: 'dia' };
  const sh = hoja_(), fila = filaDe_(sh, email);
  if (!fila) return { ok: false, error: 'no_registrado' };

  const prog = progreso_(sh, fila);
  // Mejor puntuación del día
  const celda = sh.getRange(fila, C.DIA1 + dia - 1);
  if (celda.getValue() === '' || puntos > Number(celda.getValue())) celda.setValue(puntos);
  sh.getRange(fila, C.ULTIMA).setValue(new Date());

  // Racha de la campaña (en el modo demo del portfolio solo se guarda la puntuación)
  let fechas = prog.fechas, aviso = null;
  // Racha rota (último día ganado anterior a ayer) y aún sin código: la semana vuelve a empezar
  const ultima = Object.values(fechas).sort().pop();
  if (d.modo === 'campana' && !prog.codigo && ultima && ultima < hoy_(-1)) {
    fechas = {}; aviso = 'racha_reiniciada';
    sh.getRange(fila, C.FECHAS).setValue('{}');
    sh.getRange(fila, C.SUPERADOS).setValue(0);
  }
  if (d.modo === 'campana' && d.gana === true && !fechas[dia]) {
    const anterior = fechas[dia - 1];
    const enRacha = dia === 1 || anterior === hoy_(0) || anterior === hoy_(-1);
    if (!enRacha) return { ok: false, error: 'racha', fechas };
    if (dia > 1 && anterior === hoy_(0)) return { ok: false, error: 'manana', fechas };
    if (dia === 1) fechas = {};
    fechas[dia] = hoy_(0);
    sh.getRange(fila, C.FECHAS).setValue(JSON.stringify(fechas));
    sh.getRange(fila, C.SUPERADOS).setValue(Object.keys(fechas).length);
  }

  let codigo = prog.codigo;
  if (!codigo && [1, 2, 3, 4, 5].every(n => fechas[n])) {
    codigo = 'SHAKE-' + Utilities.getUuid().replace(/-/g, '').slice(0, 6).toUpperCase();
    sh.getRange(fila, C.CODIGO).setValue(codigo);
    enviarCodigo_(email, prog.nombre, codigo);
    sh.getRange(fila, C.ENVIADO).setValue(new Date());
  }
  return { ok: true, fechas, codigo, aviso };
}

function newsletter_(email) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  let sh = ss.getSheetByName('Newsletter');
  if (!sh) {
    sh = ss.insertSheet('Newsletter');
    sh.appendRow(['Fecha', 'Email', 'Acepta comunicaciones comerciales']);
    sh.getRange(1, 1, 1, 3).setFontWeight('bold').setBackground('#DD0B18').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
  }
  if (sh.getLastRow() > 1 && sh.getRange(2, 2, sh.getLastRow() - 1, 1)
      .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext()) {
    return { ok: true, yaRegistrado: true };
  }
  sh.appendRow([new Date(), email, 'Sí']);
  return { ok: true, yaRegistrado: false };
}

function enviarCodigo_(email, nombre, codigo) {
  MailApp.sendEmail({
    to: email,
    name: 'Shake Week',
    subject: '🥤 ¡Has vencido al Alter Ego! Aquí tienes tu 25% de descuento',
    htmlBody:
      '<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;text-align:center">' +
      '<h1 style="color:#DD0B18">¡Enhorabuena' + (nombre ? ', ' + nombre : '') + '!</h1>' +
      '<p>Has superado los 5 retos de la Shake Week sin saltarte ningún día.</p>' +
      '<p>Tu código del <b>25% de descuento en cualquier producto</b>:</p>' +
      '<p style="font-size:28px;font-weight:bold;color:#DD0B18;border:3px dashed #DD0B18;padding:12px">' + codigo + '</p>' +
      '<p style="font-size:12px;color:#666">Un solo uso · válido ' + CONFIG.VALIDEZ_DIAS + ' días · no acumulable con otras promociones.<br>' +
      'Concepto académico de campaña: no es una promoción real de ' + CONFIG.MARCA + '.</p></div>'
  });
}
