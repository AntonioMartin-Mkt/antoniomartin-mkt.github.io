/* =========================================================================
   SHAKE WEEK · Conexión con Google Sheets (registro y puntuaciones)
   La usan la landing (index.html) y las páginas de los juegos (diaN.html).
   - Solo puede jugar quien está registrado en la hoja.
   - Cada email se registra una sola vez (lo controla el script de Google).
   ========================================================================= */
(() => {
  // Pega aquí la URL de la aplicación web de Apps Script (acaba en /exec).
  // Mientras esté vacía, la web funciona en local (sin hoja) para poder enseñarla.
  const SHEETS_URL = "https://script.google.com/macros/s/AKfycbwAD6pnSB7SX-LacIa95NZnRYxHlnrFV-0wRtALbi-Gw3PVp3f9Y7gqPFAeK27jgHSu/exec";

  const CLAVE = "shakeweek-v1";
  const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } };
  const guardar = est => { try { localStorage.setItem(CLAVE, JSON.stringify(est)); } catch (e) {} };

  async function post(datos) {
    if (!SHEETS_URL) return { ok: true, local: true };
    try {
      // text/plain evita la comprobación previa (CORS) y Apps Script devuelve JSON legible
      const r = await fetch(SHEETS_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(datos) });
      return await r.json();
    } catch (e) { return { ok: false, error: "red" }; }
  }

  async function comprobar(email) {
    if (!SHEETS_URL) return { ok: true, local: true, registrado: true };
    try {
      const r = await fetch(`${SHEETS_URL}?accion=comprobar&email=${encodeURIComponent(email)}`);
      return await r.json();
    } catch (e) { return { ok: false, error: "red" }; }
  }

  const registrar = ({ nombre, email, privacidad, ofertas }) =>
    post({ tipo: "registro", nombre, email, privacidad: privacidad === true, ofertas: ofertas === true });

  // Guarda la puntuación de un día en la hoja (y la racha si es modo campaña)
  async function puntuacion(dia, puntos, gana = true) {
    const est = leer();
    if (!est.usuario?.email) return { ok: false, error: "no_registrado" };
    const r = await post({ tipo: "puntuacion", email: est.usuario.email, dia, puntos, gana, modo: est.modo === "campana" ? "campana" : "demo" });
    if (r.ok && !r.local) {
      const e2 = leer();
      if (r.fechas && e2.modo === "campana") e2.campana = r.fechas;
      if (r.codigo) e2.codigoServidor = r.codigo;
      guardar(e2);
    }
    if (r.error === "no_registrado") olvidarUsuario();
    return r;
  }

  const newsletter = email => post({ tipo: "newsletter", email });

  function olvidarUsuario() { const est = leer(); est.usuario = null; est.campana = {}; delete est.codigoServidor; guardar(est); }

  // Para las páginas de los juegos: si no hay registro, vuelve a la landing
  function exigirRegistro() {
    const est = leer();
    const volver = () => location.replace("index.html?registro=1#registro");
    if (!est.usuario?.email) { volver(); return false; }
    if (SHEETS_URL) comprobar(est.usuario.email).then(r => { if (r.ok && !r.registrado) { olvidarUsuario(); volver(); } });
    return true;
  }

  window.ShakeRegistro = { conectado: !!SHEETS_URL, registrar, comprobar, puntuacion, newsletter, exigirRegistro, olvidarUsuario };
})();
