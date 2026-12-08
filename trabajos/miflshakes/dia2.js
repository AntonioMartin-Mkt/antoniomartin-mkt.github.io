/* =============================================================
   SHAKE WEEK · DÍA 2 — «LLUVIA DE TOPPINGS»
   El Alter Ego sobrevuela la heladería en una nube glitch y lanza
   ingredientes. Atrapa los dulces con el vaso, esquiva los salados
   y aparta el vaso de sus bombas glitch. Tres oleadas.
   ============================================================= */
(() => {
  "use strict";
  const { W, H, PAL, cargar, Sonido, texto, crearPost, dibujarCartel, guardarDia, leerPref, guardarPref, nota } = window.SW;
  const cv = document.getElementById("juego"), ctx = cv.getContext("2d");
  cv.width = W; cv.height = H; ctx.imageSmoothingEnabled = false;

  const ROJO = "#DD0B18", ROJO2 = "#C20915", ROJO_OSC = "#8F0710", BLANCO = "#FFFFFF", NEGRO = PAL.negro, ORO = PAL.oro;
  const SUELO = 318;            // línea del suelo
  const LINEA = SUELO - 40;     // altura a la que el vaso atrapa
  const CIELO = 96;             // altura de la nube del Alter Ego

  /* ---------------- Sprites de los ingredientes (pixel art 10×10) ---------------- */
  const BITMAPS = {
    fresa: { c: { g: "#3dbb4a", G: "#1f7a2c", r: ROJO, w: "#ffe3b0" }, p: [
      "....gg....", "...gGGg...", "..rrrrrr..", ".rrwrrrrr.", ".rrrrrwrr.", ".rwrrrrrr.", "..rrrwrr..", "..rrrrrr..", "...rrrr...", "....rr...."] },
    galleta: { c: { b: "#d9a05b", c: "#5a3418" }, p: [
      "..bbbbbb..", ".bbbbbbbb.", "bbcbbbbcbb", "bbbbbcbbbb", "bcbbbbbbbb", "bbbbcbbbcb", "bbbbbbbbbb", ".bbcbbbbb.", "..bbbbbb..", ".........."] },
    choco: { c: { D: "#6b3a1f", L: "#9a5a32", w: "#e6e6e6" }, p: [
      ".DDDDDDDD.", ".DLDDLDDL.", ".DDDDDDDD.", ".DDDDDDDD.", ".DLDDLDDL.", ".DDDDDDDD.", ".DDDDDDDD.", ".DLDDLDDL.", ".DDDDDDDD.", ".wwwwwwww."] },
    cereza: { c: { G: "#1f7a2c", r: ROJO, w: BLANCO }, p: [
      ".....G....", "....GG....", "...G..G...", "..G....G..", ".rr....rr.", "rrwr..rrwr", "rrrr..rrrr", "rrrr..rrrr", ".rr....rr.", ".........."] },
    donut: { c: { p: ROJO, w: BLANCO }, p: [
      "..pppppp..", ".ppwpppwp.", "pwpppppppp", "ppp....ppp", "ppp....pwp", "pwp....ppp", "ppp....ppp", "ppppwppppp", ".pppppwpp.", "..pppppp.."] },
    nata: { c: { w: BLANCO, g: "#d8d8e0" }, p: [
      "....ww....", "...wwww...", "..wwgwww..", "..wwwwww..", ".wwwgwwww.", ".wwwwwwww.", "wwwgwwwwww", "wwwwwwwgww", "wwwwwwwwww", ".wwwwwwww."] },
    guindilla: { c: { G: "#1f7a2c", v: "#2f9e3a", l: "#7fd36b" }, p: [
      "........G.", ".......GG.", "......vv..", ".....vlv..", "....vlvv..", "...vlvv...", "..vvvv....", ".vvvv.....", "vvv.......", "v........."] },
    sal: { c: { k: "#8a8f99", S: "#333333", s: "#c9d3e0", W: BLANCO }, p: [
      "...kkkk...", "..kkkkkk..", "..kSkSkk..", "..ssssss..", ".ssssssss.", ".ssssssss.", ".sWWWWWWs.", ".sWWWWWWs.", ".ssssssss.", "..ssssss.."] },
    cebolla: { c: { G: "#1f7a2c", o: "#9b59b6", P: "#c39bd3", y: "#e8d9a0" }, p: [
      "....GG....", "....G.....", "...oooo...", "..oPoooo..", ".oPoooooo.", ".oPoooooo.", ".ooPooooo.", "..ooooPo..", "...oooo...", "....yy...."] },
    corazon: { c: { R: "#ff3355", W: BLANCO }, p: [
      "..........", ".RRR.RRR..", "RRWRRRRRR.", "RWRRRRRRR.", "RRRRRRRRR.", ".RRRRRRR..", "..RRRRR...", "...RRR....", "....R.....", ".........."] },
    dorado: { c: { Y: ORO, y: "#fff3b0", R: ROJO, w: BLANCO }, p: [
      "....ww....", ".....w....", ".YYYYYYYY.", ".YyYYYYYY.", "..YYYYYY..", "..YRRRRY..", "..YYYYYY..", "...YYYY...", "...YYYY...", ".........."] },
    iman: { c: { W: BLANCO, r: ROJO }, p: [
      "WW....WW..", "rr....rr..", "rr....rr..", "rr....rr..", "rr....rr..", "rrr..rrr..", ".rrrrrr...", "..rrrr....", "..........", ".........."] },
    escudo: { c: { w: BLANCO, R: ROJO }, p: [
      "wwwwwwwwww", "wRRRwwRRRw", "wRRRwwRRRw", "wwwwwwwwww", "wRRRwwRRRw", ".wRRwwRRw.", "..wRwwRw..", "...wwww...", "....ww....", ".........."] }
  };
  const BUENOS = ["fresa", "galleta", "choco", "cereza", "donut", "nata"];
  const MALOS = ["guindilla", "sal", "cebolla"];
  const POWERUPS = ["corazon", "dorado", "iman", "escudo"];
  const ESC = 2;  // cada píxel del bitmap = 2 px de pantalla
  const SPR = {};
  // Dibuja el bitmap con un contorno negro de 1 píxel alrededor
  function crearSprite(def) {
    const n = 12, c = document.createElement("canvas"); c.width = n * ESC; c.height = n * ESC;
    const x = c.getContext("2d"), lleno = (i, j) => i >= 0 && j >= 0 && i < 10 && j < 10 && def.p[j][i] !== ".";
    for (let j = -1; j <= 10; j++) for (let i = -1; i <= 10; i++) {
      if (lleno(i, j)) { x.fillStyle = def.c[def.p[j][i]]; x.fillRect((i + 1) * ESC, (j + 1) * ESC, ESC, ESC); }
      else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => lleno(i + a, j + b))) { x.fillStyle = NEGRO; x.fillRect((i + 1) * ESC, (j + 1) * ESC, ESC, ESC); }
    }
    return c;
  }
  for (const k in BITMAPS) SPR[k] = crearSprite(BITMAPS[k]);

  /* ---------------- Oleadas y dificultad ---------------- */
  const OLEADAS = [
    { nombre: "LLOVIZNA", meta: 12, tiempo: 40, cada: 0.95, malos: 0.2, bombas: 0, grav: 170, viento: 0, abanico: 0, cielo: [ROJO, ROJO2] },
    { nombre: "CHAPARRÓN", meta: 16, tiempo: 42, cada: 0.72, malos: 0.27, bombas: 0.1, grav: 210, viento: 26, abanico: 0.12, cielo: [ROJO2, "#AE0813"] },
    { nombre: "TORMENTA GLITCH", meta: 20, tiempo: 46, cada: 0.56, malos: 0.3, bombas: 0.17, grav: 245, viento: 38, abanico: 0.22, cielo: [ROJO_OSC, "#6E050C"] }
  ];
  const DIFS = {
    facil: { nombre: "FÁCIL", vidas: 4, tiempo: 1.2, meta: 0.8, ritmo: 1.15, malos: 0.85 },
    normal: { nombre: "NORMAL", vidas: 3, tiempo: 1, meta: 1, ritmo: 1, malos: 1 }
  };
  let dif = leerPref("shakeweek-dia2", "facil"); if (!DIFS[dif]) dif = "facil";
  const D = () => DIFS[dif];
  const O = () => OLEADAS[oleada];
  const META = () => Math.round(O().meta * D().meta);
  const TIEMPO = () => Math.round(O().tiempo * D().tiempo);

  /* ---------------- Estado ---------------- */
  const A = {};
  let estado = "carga", oleada = 0, reloj = 0, post = null, banner = null, flash = 0, temblor = 0;
  let puntos = 0, puntosOleada = 0, estrellas = [], vidas = 3, atrapados = 0, resto = 0, danos = 0;
  let combo = 0, mejorCombo = 0, baseShake = 0, cosas = [], parts = [], textos = [], ondas = [];
  let prox = 1, iman = 0, escudo = 0, rayo = 0;
  const heroe = { x: W / 2, vx: 0, mira: 1, inv: 0, est: 1, dash: 0, enfriar: 0, estelas: [] };
  const villano = { x: W / 2, objetivo: W / 2, aviso: 0, patron: null, risa: 0 };
  const teclas = {}; let dedoX = null;

  /* ---------------- Sonido ---------------- */
  const CANCION = {
    tempo: 140, swing: false, bateria: true,
    bajo: [[45, 52, 45, 52], [41, 48, 41, 48], [43, 50, 43, 50], [40, 47, 44, 47]],
    acordes: [[69, 72, 76], [65, 69, 72], [67, 71, 74], [64, 68, 71]],
    melodia: [76, 0, 76, 79, 81, 0, 79, 76, 72, 0, 72, 74, 76, 0, 0, 0, 74, 0, 74, 76, 79, 0, 76, 74, 71, 0, 72, 74, 76, 0, 0, 0]
  };
  const sfx = {
    atrapar(c) { Sonido.tono(520 + Math.min(c, 20) * 30, 900 + Math.min(c, 20) * 40, 0.08, "square", 0.08); },
    malo() { Sonido.tono(220, 70, 0.3, "sawtooth", 0.14); Sonido.ruido(0.12, 0.12, 900); },
    bomba() { Sonido.ruido(0.45, 0.35, 700); Sonido.tono(160, 40, 0.4, "square", 0.12); },
    lanzar() { Sonido.tono(300, 600, 0.05, "triangle", 0.05); },
    poder() { [0, 4, 7, 12].forEach((s, i) => Sonido.tono(523 * Math.pow(2, s / 12), 523 * Math.pow(2, s / 12), 0.09, "square", 0.08, i * 0.07)); },
    dash() { Sonido.tono(900, 300, 0.12, "triangle", 0.08); Sonido.ruido(0.08, 0.06, 4000); },
    shake() { [0, 4, 7, 12, 16].forEach((s, i) => Sonido.tono(659 * Math.pow(2, s / 12), 659 * Math.pow(2, s / 12), 0.12, "square", 0.09, i * 0.08)); },
    estrella(i) { Sonido.tono(880 + i * 220, 1320 + i * 220, 0.15, "square", 0.08); },
    pierde() { [0, -3, -6, -12].forEach((s, i) => Sonido.tono(392 * Math.pow(2, s / 12), 392 * Math.pow(2, s / 12), 0.2, "square", 0.08, i * 0.18)); }
  };

  /* ---------------- Utilidades ---------------- */
  const azar = (a, b) => a + Math.random() * (b - a);
  const elegir = l => l[Math.floor(Math.random() * l.length)];
  function particulas(x, y, cols, n = 12, vel = 160) {
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = azar(0.3, 1) * vel; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: azar(0.4, 0.8), c: elegir(cols), s: elegir([2, 3, 4]) }); }
  }
  function flotante(t, x, y, c = BLANCO, tam = 9) { textos.push({ t, x, y, vida: 1, c, tam }); }
  function mostrarCartel(t, sub = "", dur = 1.4, alAcabar = null, color = BLANCO) { banner = { texto: t, sub, t: 0, dur, alAcabar, color }; }
  const mult = () => 1 + Math.min(3, Math.floor(combo / 6));
  const letras = () => Math.min(5, Math.floor((combo - baseShake) / 5));

  /* ---------------- Oleadas ---------------- */
  function empezarOleada(i, llenar = false) {
    oleada = i; atrapados = 0; resto = TIEMPO(); danos = 0; puntosOleada = 0;
    cosas = []; parts = []; textos = []; ondas = []; prox = 1.6; iman = 0; escudo = 0;
    if (i === 0 || llenar) vidas = D().vidas;
    heroe.x = W / 2; heroe.vx = 0; heroe.inv = 0; heroe.dash = 0; heroe.enfriar = 0;
    villano.x = W / 2; villano.objetivo = W / 2; villano.aviso = 0; villano.patron = null;
    combo = 0; baseShake = 0;
    estado = "intro"; ocultarMenu();
    mostrarCartel(`OLEADA ${i + 1}`, `${O().nombre} · ATRAPA ${META()}`, 1.6, () => { estado = "juego"; mostrarCartel("¡A ATRAPAR!", "", 0.8); });
  }

  function lanzarCosa(tipo, x, vx = azar(-30, 30)) {
    const o = O();
    const grav = o.grav * azar(0.85, 1.15) * (D().ritmo > 1 ? 0.92 : 1);
    cosas.push({ tipo, x, y: CIELO + 16, vx, vy: azar(20, 60), grav, rot: 0, vr: azar(-4, 4), fase: Math.random() * 6, t: 0,
      bomba: tipo === "bomba", malo: MALOS.includes(tipo), poder: POWERUPS.includes(tipo) });
  }
  function elegirTipo() {
    const o = O(), r = Math.random();
    if (r < o.bombas) return "bomba";
    if (r < o.bombas + o.malos * D().malos) return elegir(MALOS);
    if (Math.random() < 0.045) {
      const opciones = ["dorado", "iman", "escudo"]; if (vidas < D().vidas + 1) opciones.push("corazon", "corazon");
      return elegir(opciones);
    }
    return elegir(BUENOS);
  }

  /* ---------------- Actualización ---------------- */
  function actualizar(dt) {
    reloj += dt; flash = Math.max(0, flash - dt); temblor = Math.max(0, temblor - dt * 30); rayo = Math.max(0, rayo - dt);
    if (banner) { banner.t += dt; if (banner.t >= banner.dur) { const f = banner.alAcabar; banner = null; if (f) f(); } }
    parts.forEach(p => { p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; }); parts = parts.filter(p => p.t > 0);
    textos.forEach(q => { q.y -= 26 * dt; q.vida -= dt * 0.9; }); textos = textos.filter(q => q.vida > 0);
    ondas.forEach(o => o.t -= dt); ondas = ondas.filter(o => o.t > 0);
    moverVillano(dt);
    if (estado === "intro" || estado === "fin_oleada") { moverHeroe(dt, true); return; }
    if (estado !== "juego") return;

    resto -= dt; iman = Math.max(0, iman - dt); escudo = Math.max(0, escudo - dt);
    if (oleada === 2 && Math.random() < dt * 0.12) { rayo = 0.18; Sonido.ruido(0.3, 0.05, 300); }
    moverHeroe(dt, false);

    // El Alter Ego lanza cosas
    prox -= dt;
    if (prox <= 0 && villano.aviso <= 0) { villano.aviso = 0.32; villano.patron = Math.random() < O().abanico ? "abanico" : "uno"; }
    if (villano.aviso > 0) {
      villano.aviso -= dt;
      if (villano.aviso <= 0) {
        sfx.lanzar();
        if (villano.patron === "abanico") {
          const tipos = Array.from({ length: 5 }, (_, i) => i === 2 && Math.random() < 0.5 ? "bomba" : (Math.random() < 0.65 ? elegir(BUENOS) : elegir(MALOS)));
          tipos.forEach((t, i) => lanzarCosa(t, villano.x, (i - 2) * 70));
          prox = O().cada * D().ritmo * 2.2;
        } else {
          lanzarCosa(elegirTipo(), villano.x);
          prox = O().cada * D().ritmo * azar(0.75, 1.25);
        }
      }
    }

    // Caída de las cosas
    const o = O();
    for (const c of cosas) {
      c.t += dt; c.vy = Math.min(c.vy + c.grav * dt, 330);
      let vx = c.vx * Math.max(0, 1 - c.t * 0.8) + Math.sin(c.t * 2.4 + c.fase) * o.viento;
      if (iman > 0 && !c.malo && !c.bomba && c.y > CIELO + 40) vx += Math.sign(heroe.x - c.x) * Math.min(260, Math.abs(heroe.x - c.x) * 3);
      c.x = Math.max(14, Math.min(W - 14, c.x + vx * dt)); c.yAnt = c.y; c.y += c.vy * dt; c.rot += c.vr * dt;
      // ¿Lo atrapa el vaso?
      if (!c.fuera && c.yAnt < LINEA && c.y >= LINEA - 6 && Math.abs(c.x - heroe.x) < 26) { c.fuera = true; atrapar(c); continue; }
      // Llega al suelo
      if (!c.fuera && c.y >= SUELO - 8) {
        c.fuera = true;
        if (c.bomba) explotar(c.x);
        else if (!c.malo && !c.poder) { particulas(c.x, SUELO - 4, [BLANCO, ROJO, "#ffe3b0"], 6, 90); }
        else particulas(c.x, SUELO - 4, ["#888", "#bbb"], 5, 70);
      }
    }
    cosas = cosas.filter(c => !c.fuera);

    if (vidas <= 0) { perder("vidas"); return; }
    if (atrapados >= META()) { ganarOleada(); return; }
    if (resto <= 0) { perder("tiempo"); return; }
  }

  function moverHeroe(dt, libre) {
    const h = heroe;
    h.inv -= dt; h.enfriar -= dt; h.est += (1 - h.est) * Math.min(1, dt * 10);
    h.estelas.forEach(e => e.t -= dt); h.estelas = h.estelas.filter(e => e.t > 0);
    if (h.dash > 0) {
      h.dash -= dt; h.x += h.mira * 760 * dt;
      if (Math.random() < 0.7) h.estelas.push({ x: h.x, t: 0.22 });
    } else {
      let dir = 0;
      if (teclas.izq) dir = -1; else if (teclas.der) dir = 1;
      else if (dedoX !== null && Math.abs(dedoX - h.x) > 6) dir = Math.sign(dedoX - h.x);
      if (dir) { h.vx += dir * 3400 * dt; h.mira = dir; } else h.vx *= Math.pow(0.0005, dt);
      const vmax = dedoX !== null && !teclas.izq && !teclas.der ? Math.min(420, Math.abs(dedoX - h.x) * 9) : 420;
      h.vx = Math.max(-vmax, Math.min(vmax, h.vx)); h.x += h.vx * dt;
      if (teclas.dash && h.enfriar <= 0 && !libre) dash();
    }
    h.x = Math.max(24, Math.min(W - 24, h.x));
  }
  function dash() {
    const h = heroe; if (h.enfriar > 0 || h.dash > 0) return;
    if (teclas.izq) h.mira = -1; else if (teclas.der) h.mira = 1;
    h.dash = 0.15; h.enfriar = 0.85; h.inv = Math.max(h.inv, 0.25); h.vx = 0; teclas.dash = false; sfx.dash();
  }

  function moverVillano(dt) {
    const v = villano;
    if (Math.abs(v.objetivo - v.x) < 8 || Math.random() < dt * 0.4) {
      // A veces apunta hacia el héroe para ponérselo difícil
      v.objetivo = Math.random() < 0.35 ? heroe.x + azar(-120, 120) : azar(70, W - 70);
      v.objetivo = Math.max(60, Math.min(W - 60, v.objetivo));
    }
    const vel = 110 + oleada * 50;
    if (v.aviso <= 0) v.x += Math.sign(v.objetivo - v.x) * Math.min(Math.abs(v.objetivo - v.x), vel * dt);
    v.risa = Math.max(0, v.risa - dt);
  }

  function atrapar(c) {
    const h = heroe; h.est = 0.72;
    if (c.bomba) {
      if (escudo > 0) { sumar(80, c.x, LINEA - 20, ORO); flotante("¡BLOQUEADA!", h.x, LINEA - 40, ORO); particulas(c.x, LINEA, [BLANCO, ORO], 12); return; }
      explotar(c.x, true); return;
    }
    if (c.malo) {
      if (escudo > 0) { sumar(50, c.x, LINEA - 20, ORO); flotante("¡NEUTRALIZADO!", h.x, LINEA - 40, ORO, 7); return; }
      if (h.inv > 0) return;
      dañar("¡PUAJ!"); return;
    }
    if (c.poder) {
      sfx.poder(); particulas(c.x, LINEA, [ORO, BLANCO], 16, 200);
      if (c.tipo === "corazon") { vidas = Math.min(D().vidas + 1, vidas + 1); flotante("+1 VIDA", h.x, LINEA - 34, "#ff3355"); }
      if (c.tipo === "dorado") { atrapados += 3; combo += 3; sumar(500, h.x, LINEA - 20, ORO); flotante("¡BATIDO DORADO!", h.x, LINEA - 44, ORO, 8); }
      if (c.tipo === "iman") { iman = 7; flotante("¡BATIDORA IMÁN!", h.x, LINEA - 34, BLANCO, 8); }
      if (c.tipo === "escudo") { escudo = 7; flotante("¡NATA ESCUDO!", h.x, LINEA - 34, BLANCO, 8); }
      comprobarShake(); return;
    }
    atrapados++; combo++; mejorCombo = Math.max(mejorCombo, combo);
    const base = c.tipo === "cereza" ? 15 : c.tipo === "donut" ? 12 : 10;
    sumar(base * mult(), c.x, LINEA - 16, mult() > 1 ? ORO : BLANCO, false);
    if (combo > 2 && combo % 6 === 0) flotante(`COMBO x${mult()}`, h.x, LINEA - 46, ORO, 10);
    sfx.atrapar(combo); particulas(c.x, LINEA - 4, [BLANCO, ROJO, "#ffe3b0"], 6, 110);
    comprobarShake();
  }
  function comprobarShake() {
    if (letras() >= 5) {
      baseShake = combo; escudo = Math.max(escudo, 5); sumar(1000, heroe.x, LINEA - 30, ORO); sfx.shake(); flash = 0.12;
      mostrarCartel("¡S·H·A·K·E!", "+1000 y escudo de nata", 1.1, null, ORO);
    }
  }
  function sumar(p, x, y, c = BLANCO, grande = true) { puntos += p; puntosOleada += p; flotante(`+${p}`, x, y, c, grande ? 10 : 8); }

  function explotar(x, enVaso = false) {
    sfx.bomba(); temblor = 9; ondas.push({ x, t: 0.35, max: 0.35 });
    particulas(x, SUELO - 10, [NEGRO, BLANCO, ROJO, "#2fe6ff"], 22, 240);
    if (enVaso || Math.abs(heroe.x - x) < 50) {
      if (escudo > 0) { flotante("¡ESCUDO!", heroe.x, LINEA - 34, ORO); return; }
      if (heroe.inv <= 0) dañar("¡BOOM!");
    }
  }
  function dañar(txt) {
    vidas--; danos++; heroe.inv = 1.3; combo = 0; baseShake = 0; temblor = Math.max(temblor, 7); flash = 0.1; villano.risa = 1;
    sfx.malo(); particulas(heroe.x, LINEA, [ROJO, NEGRO, "#2f9e3a"], 14, 200); flotante(txt, heroe.x, LINEA - 36, ROJO, 10);
  }

  function ganarOleada() {
    estado = "fin_oleada"; cosas.forEach(c => particulas(c.x, c.y, [BLANCO, ROJO], 4, 80)); cosas = [];
    const extra = Math.max(0, Math.floor(resto)) * 20; if (extra) sumar(extra, W / 2, H / 2 + 40, ORO);
    const frac = resto / TIEMPO();
    const n = danos === 0 && frac > 0.2 ? 3 : danos <= 1 ? 2 : 1;
    estrellas[oleada] = Math.max(estrellas[oleada] || 0, n);
    Sonido.pararMusica(); sfx.poder();
    mostrarCartel("¡OLEADA SUPERADA!", "", 1.3, () => mostrarMenu("nivel", { estrellas: n, extra }));
  }
  function perder(motivo) {
    estado = "fallo"; Sonido.pararMusica(); sfx.pierde(); villano.risa = 3;
    mostrarCartel(motivo === "tiempo" ? "¡TIEMPO!" : "¡VASO K.O.!", "", 1.2, () => mostrarMenu("fallo", { motivo }), ROJO);
  }

  /* ---------------- Dibujo ---------------- */
  function asterisco(x, y, r, ang, color, grosor) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke(); }
    ctx.restore();
  }
  function dibujarFondo() {
    const [c1, c2] = O().cielo, cx = W / 2, cy = -60, n = 18, giro = reloj * 0.12;
    ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = c2;
    for (let i = 0; i < n; i += 2) {
      const a1 = giro + (i / n) * Math.PI * 2, a2 = giro + ((i + 1) / n) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a1) * 900, cy + Math.sin(a1) * 900); ctx.lineTo(cx + Math.cos(a2) * 900, cy + Math.sin(a2) * 900); ctx.fill();
    }
    // Asteriscos de la marca
    ctx.globalAlpha = 0.14; asterisco(86, 190, 46, reloj * 0.4, BLANCO, 14); asterisco(W - 80, 150, 34, -reloj * 0.5, BLANCO, 11); ctx.globalAlpha = 1;
    if (rayo > 0) { ctx.fillStyle = `rgba(255,255,255,${rayo * 2})`; ctx.fillRect(0, 0, W, H); }
    // Mostrador de la heladería
    ctx.fillStyle = ROJO_OSC; ctx.fillRect(0, SUELO - 46, W, 46);
    ctx.fillStyle = "#A8081300"; ctx.fillStyle = "#A80813"; for (let x = 0; x < W; x += 32) ctx.fillRect(x, SUELO - 46, 16, 46);
    ctx.fillStyle = BLANCO; ctx.fillRect(0, SUELO - 52, W, 8);
    ctx.fillStyle = NEGRO; ctx.fillRect(0, SUELO - 55, W, 3); ctx.fillRect(0, SUELO - 44, W, 2);
    // Suelo de baldosas
    for (let y = SUELO, f = 0; y < H; y += 14, f++) for (let x = -14, k = 0; x < W; x += 28, k++) { ctx.fillStyle = (k + f) % 2 ? BLANCO : ROJO; ctx.fillRect(x, y, 28, 14); }
    ctx.fillStyle = NEGRO; ctx.fillRect(0, SUELO, W, 3);
    // Toldo
    for (let i = 0, x = 0; x < W; x += 40, i++) {
      ctx.fillStyle = i % 2 ? BLANCO : ROJO;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 40, 0); ctx.lineTo(x + 40, 16); ctx.arc(x + 20, 16, 20, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = NEGRO; ctx.lineWidth = 2; ctx.stroke();
    }
  }
  function dibujarVillano() {
    const v = villano, y = CIELO + Math.sin(reloj * 3) * 4;
    // Nube glitch
    const nube = [[-34, 10, 16], [-16, 4, 20], [6, 2, 22], [28, 8, 17], [0, 16, 20], [-22, 18, 14], [24, 18, 14]];
    ctx.fillStyle = NEGRO; nube.forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(v.x + dx, y + 26 + dy, r + 3, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = BLANCO; nube.forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(v.x + dx, y + 26 + dy, r, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#e8e8ee"; ctx.fillRect(v.x - 40, y + 40, 80, 4);
    // Píxeles glitch que se escapan
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? ROJO : NEGRO; ctx.fillRect(v.x - 40 + ((reloj * 90 + i * 37) % 80), y + 44 + ((i * 13 + reloj * 40) % 16), 4, 4); }
    // Alter Ego
    let dx = 0; if (v.aviso > 0) dx = Math.round((Math.random() - 0.5) * 6);
    const img = A.villano, bote = v.risa > 0 ? Math.abs(Math.sin(reloj * 18)) * 6 : 0;
    if (v.aviso > 0 && Math.floor(reloj * 30) % 2) ctx.drawImage(A.villanoBlanco, Math.round(v.x - img.width / 2 + dx), Math.round(y - img.height + 26 - bote));
    else ctx.drawImage(img, Math.round(v.x - img.width / 2 + dx), Math.round(y - img.height + 26 - bote));
    if (v.risa > 0) texto(ctx, "JA JA", v.x + 34, y - 26, 7, BLANCO);
  }
  function dibujarHeroe() {
    const h = heroe, img = A.heroe;
    h.estelas.forEach(e => { ctx.globalAlpha = e.t * 2; ctx.drawImage(A.heroeBlanco, Math.round(e.x - img.width / 2), SUELO - img.height); }); ctx.globalAlpha = 1;
    // Sombra
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(h.x, SUELO + 2, 18, 4, 0, 0, Math.PI * 2); ctx.fill();
    if (h.inv > 0 && h.dash <= 0 && Math.floor(reloj * 14) % 2) return;
    const paso = Math.abs(h.vx) > 40 ? Math.abs(Math.sin(reloj * 18)) * 3 : 0;
    ctx.save(); ctx.translate(Math.round(h.x), SUELO - paso); ctx.scale(h.mira < 0 ? -1 : 1, 1); ctx.scale(1 + (1 - h.est) * 0.6, h.est);
    ctx.drawImage(img, -Math.round(img.width / 2), -img.height); ctx.restore();
    if (escudo > 0) {
      ctx.strokeStyle = escudo < 1.5 && Math.floor(reloj * 10) % 2 ? "rgba(255,255,255,.3)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(h.x, SUELO - 24, 32, Math.PI, 0); ctx.stroke();
    }
    if (iman > 0) { ctx.globalAlpha = 0.5 + Math.sin(reloj * 12) * 0.3; texto(ctx, "≈", h.x, LINEA - 20, 10, BLANCO); ctx.globalAlpha = 1; }
  }
  function dibujarCosa(c) {
    // Marca en el suelo de dónde va a caer (ayuda a esquivar las bombas)
    const k = Math.max(0, Math.min(1, (c.y - CIELO) / (SUELO - CIELO)));
    ctx.fillStyle = c.bomba ? `rgba(0,0,0,${0.15 + k * 0.45})` : `rgba(0,0,0,${0.06 + k * 0.18})`;
    ctx.beginPath(); ctx.ellipse(c.x, SUELO + 3, 4 + k * (c.bomba ? 22 : 9), 2 + k * 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(Math.round(c.x), Math.round(c.y));
    if (c.bomba) {
      const parp = Math.floor(reloj * (6 + k * 18)) % 2;
      ctx.rotate(c.rot * 0.3);
      ctx.fillStyle = NEGRO; ctx.fillRect(-12, -12, 24, 24);
      ctx.fillStyle = parp ? ROJO : BLANCO; ctx.fillRect(-8, -8, 16, 16);
      ctx.fillStyle = NEGRO; ctx.fillRect(-4, -4, 8, 8);
      for (let i = 0; i < 3; i++) { ctx.fillStyle = i % 2 ? "#2fe6ff" : ROJO; ctx.fillRect(-14 + ((reloj * 60 + i * 11) % 28), -16 + i * 12, 4, 3); }
    } else {
      if (c.poder) { ctx.fillStyle = `rgba(255,207,58,${0.35 + Math.sin(reloj * 10) * 0.2})`; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill(); }
      ctx.rotate(c.poder ? 0 : c.rot); const s = SPR[c.tipo]; ctx.drawImage(s, -s.width / 2, -s.height / 2);
    }
    ctx.restore();
  }
  function corazon(x, y, lleno) {
    const s = SPR.corazon; ctx.globalAlpha = lleno ? 1 : 0.25; ctx.drawImage(s, x, y); ctx.globalAlpha = 1;
  }
  function dibujarHUD() {
    for (let i = 0; i < Math.max(vidas, D().vidas); i++) corazon(8 + i * 22, 26, i < vidas);
    // Oleada y barra
    texto(ctx, `${O().nombre}`, 12, 58, 7, BLANCO, "left");
    const bx = 12, by = 68, prog = Math.min(1, atrapados / META());
    ctx.fillStyle = NEGRO; ctx.fillRect(bx - 3, by - 3, 126, 14); ctx.fillStyle = "#ffffff33"; ctx.fillRect(bx, by, 120, 8);
    ctx.fillStyle = BLANCO; ctx.fillRect(bx, by, 120 * prog, 8);
    texto(ctx, `${Math.min(atrapados, META())}/${META()}`, bx + 130, by + 4, 7, BLANCO, "left");
    texto(ctx, `${puntos}`, W - 12, 40, 11, BLANCO, "right");
    const seg = Math.max(0, Math.ceil(resto));
    texto(ctx, `⏱ ${seg}s`, W - 12, 58, 8, seg <= 8 && Math.floor(reloj * 4) % 2 ? ORO : BLANCO, "right");
    // Letras S·H·A·K·E y combo
    const L = "SHAKE", n = letras();
    for (let i = 0; i < 5; i++) {
      const x = 14 + i * 20, y = H - 22;
      ctx.fillStyle = NEGRO; ctx.fillRect(x - 1, y - 1, 18, 18); ctx.fillStyle = i < n ? ORO : "rgba(255,255,255,.25)"; ctx.fillRect(x + 1, y + 1, 14, 14);
      texto(ctx, L[i], x + 8, y + 9, 8, i < n ? NEGRO : BLANCO, "center", null);
    }
    if (combo >= 3) texto(ctx, `COMBO ${combo} · x${mult()}`, 124, H - 14, 7, mult() > 1 ? ORO : BLANCO, "left");
    // Poderes activos
    let px = W - 12;
    [["escudo", escudo], ["iman", iman]].forEach(([k, t]) => {
      if (t <= 0) return; const s = SPR[k]; px -= s.width + 6;
      ctx.globalAlpha = t < 1.5 && Math.floor(reloj * 10) % 2 ? 0.4 : 1; ctx.drawImage(s, px, H - 30); ctx.globalAlpha = 1;
      texto(ctx, `${Math.ceil(t)}`, px + s.width / 2, H - 4, 6, BLANCO);
    });
  }
  function dibujar() {
    ctx.save();
    if (temblor > 0) ctx.translate(Math.round((Math.random() - 0.5) * temblor), Math.round((Math.random() - 0.5) * temblor));
    dibujarFondo();
    dibujarVillano();
    cosas.forEach(dibujarCosa);
    dibujarHeroe();
    ondas.forEach(o => {
      const k = 1 - o.t / o.max; ctx.globalAlpha = 1 - k;
      ctx.fillStyle = BLANCO; ctx.fillRect(o.x - 50 * k - 6, SUELO - 30 * (1 - k), (50 * k + 6) * 2, 30 * (1 - k) + 4);
      ctx.strokeStyle = NEGRO; ctx.lineWidth = 3; ctx.strokeRect(o.x - 50 * k - 6, SUELO - 30 * (1 - k), (50 * k + 6) * 2, 30 * (1 - k) + 4);
      ctx.globalAlpha = 1;
    });
    parts.forEach(q => { ctx.globalAlpha = Math.min(1, q.t * 3); ctx.fillStyle = q.c; ctx.fillRect(Math.round(q.x), Math.round(q.y), q.s, q.s); });
    ctx.globalAlpha = 1;
    textos.forEach(q => { ctx.globalAlpha = Math.min(1, q.vida * 2); texto(ctx, q.t, q.x, q.y, q.tam, q.c); }); ctx.globalAlpha = 1;
    // Glitch en la tormenta: franjas desplazadas
    if (oleada === 2 && estado === "juego" && Math.random() < 0.08) {
      const y = Math.floor(azar(80, SUELO - 40)), h = Math.floor(azar(4, 14));
      ctx.drawImage(cv, 0, y, W, h, Math.round(azar(-14, 14)), y, W, h);
    }
    ctx.restore();
    if (estado !== "titulo" && estado !== "carga") dibujarHUD();
    dibujarCartel(ctx, banner);
    post(ctx, reloj, flash);
  }

  /* ---------------- Menús ---------------- */
  const menu = document.getElementById("menu");
  function ocultarMenu() { menu.className = "menu"; menu.innerHTML = ""; }
  const img = k => `<img src="${SPR[k].toDataURL()}" alt="">`;
  function mostrarMenu(tipo, datos = {}) {
    menu.className = "menu ver " + tipo;
    const est = n => `<span class="estrellas">${[0, 1, 2].map(i => `<i class="${i < n ? "on" : ""}" style="animation-delay:${i * 0.25}s">★</i>`).join("")}</span>`;
    if (tipo === "titulo") {
      menu.innerHTML = `<div class="caja">
        <p class="pre">SHAKE WEEK · DÍA 2</p>
        <h1>LLUVIA DE<br><span>TOPPINGS</span></h1>
        <p class="hist">El Alter Ego sobrevuela la heladería en su nube glitch y lanza ingredientes. Atrapa los dulces con tu vaso, rechaza los salados y aparta el vaso de sus bombas.</p>
        <div class="leyenda">
          <span>${img("fresa")}${img("donut")}${img("galleta")}<b>Atrápalos</b></span>
          <span>${img("guindilla")}${img("sal")}${img("cebolla")}<b>Ni los toques</b></span>
          <span>${img("dorado")}${img("iman")}${img("escudo")}<b>Poderes</b></span>
          <span>${img("corazon")}<b>Vida extra</b></span>
        </div>
        <p class="hist">Encadena 25 seguidos y completa <b>S·H·A·K·E</b> para llevarte +1000 y un escudo de nata.</p>
        <div class="eleccion"><span class="et">DIFICULTAD</span>
          ${Object.entries(DIFS).map(([k, d]) => `<button class="op ${k === dif ? "sel" : ""}" data-dif="${k}">${d.nombre}${k === "facil" ? " ★" : ""}</button>`).join("")}
        </div>
        <p class="desc">${dif === "facil" ? "Fácil: 4 vidas, más tiempo y menos toppings por oleada" : "Normal: 3 vidas y el ritmo de verdad"}</p>
        <button class="b principal" data-accion="empezar">▶ JUGAR</button>
        <div class="ctrls"><span><b>← →</b> o <b>A D</b> moverse</span><span><b>ESPACIO</b> o <b>SHIFT</b> dash (eres invencible un instante)</span><span><b>P</b> pausa</span></div>
      </div>`;
    } else if (tipo === "nivel") {
      const ultima = oleada === OLEADAS.length - 1;
      menu.innerHTML = `<div class="caja">
        <h2>¡OLEADA ${oleada + 1} SUPERADA!</h2>${est(datos.estrellas)}
        <p class="hist">${datos.extra ? `Tiempo de sobra: +${datos.extra}` : "¡Por los pelos!"}<br>Puntos de la oleada: ${puntosOleada}${danos ? ` · Golpes recibidos: ${danos}` : " · ¡Sin un rasguño!"}</p>
        <div class="fila">${ultima ? `<button class="b principal" data-accion="resultados">VER RESULTADOS</button>` : `<button class="b principal" data-accion="siguiente">SIGUIENTE OLEADA ▶</button>`}
        <button class="b" data-accion="repetir">↻ REPETIR OLEADA</button></div></div>`;
      for (let i = 0; i < datos.estrellas; i++) setTimeout(() => sfx.estrella(i), 250 * i + 150);
    } else if (tipo === "fallo") {
      menu.innerHTML = `<div class="caja"><h2 class="rojo">${datos.motivo === "tiempo" ? "¡SE ACABÓ EL TIEMPO!" : "¡VASO K.O.!"}</h2>
        <p class="hist">${datos.motivo === "tiempo" ? `Te faltaron ${META() - atrapados} topping(s). Muévete hacia donde caen antes de que lleguen.` : "Fíjate en la sombra del suelo: marca dónde va a caer cada bomba. El dash te hace invencible un instante."}</p>
        <div class="fila"><button class="b principal" data-accion="repetir">↻ REINTENTAR OLEADA</button><a class="b" href="index.html">SALIR</a></div></div>`;
    } else if (tipo === "resultados") {
      const total = estrellas.reduce((a, b) => a + (b || 0), 0);
      let pts = Math.round(total / 9 * 70 + Math.min(30, puntos / 150));
      if (dif === "facil" && pts > 88) pts = 88;
      const n = nota(pts); guardarDia(2, puntos);
      menu.innerHTML = `<div class="caja tarjeta"><h2>¡NIVEL SUPERADO!</h2>
        <ul class="filas">${OLEADAS.map((o, i) => `<li><span>${o.nombre}</span><b>${"★".repeat(estrellas[i] || 0)}${"☆".repeat(3 - (estrellas[i] || 0))}</b></li>`).join("")}
          <li><span>MEJOR COMBO</span><b>${mejorCombo}</b></li><li><span>PUNTOS</span><b>${puntos}</b></li><li><span>DIFICULTAD</span><b>${D().nombre}</b></li></ul>
        <div class="nota"><small>NOTA</small><b>${n}</b></div>
        <p class="sello">Sello del martes conseguido ✔</p>
        <div class="fila"><a class="b principal" href="index.html">VOLVER A SHAKE WEEK</a><button class="b" data-accion="empezar">↻ MEJORAR NOTA</button></div></div>`;
      estado = "resultados";
    } else if (tipo === "pausa") {
      menu.innerHTML = `<div class="caja"><h2>PAUSA</h2><div class="fila col">
        <button class="b principal" data-accion="continuar">▶ CONTINUAR</button><button class="b" data-accion="repetir">↻ REPETIR OLEADA</button><a class="b" href="index.html">SALIR</a></div></div>`;
    }
    const p = menu.querySelector(".principal"); if (p) p.focus();
  }
  menu.addEventListener("click", e => {
    const op = e.target.closest("[data-dif]");
    if (op) { dif = op.dataset.dif; guardarPref("shakeweek-dia2", dif); Sonido.iniciar(); Sonido.tono(880, 880, 0.05); mostrarMenu("titulo"); return; }
    const b = e.target.closest("[data-accion]"); if (!b) return;
    Sonido.iniciar(); const a = b.dataset.accion;
    if (a === "empezar") { puntos = 0; estrellas = []; mejorCombo = 0; Sonido.empezarMusica(CANCION); empezarOleada(0); }
    if (a === "siguiente") { Sonido.empezarMusica(CANCION); empezarOleada(oleada + 1); }
    if (a === "repetir") { puntos -= puntosOleada; Sonido.empezarMusica(CANCION); empezarOleada(oleada, true); }
    if (a === "resultados") mostrarMenu("resultados");
    if (a === "continuar") pausar();
  });
  let previoEstado = null;
  function pausar() {
    if (estado === "juego" || estado === "intro") { previoEstado = estado; estado = "pausa"; Sonido.pararMusica(); mostrarMenu("pausa"); }
    else if (estado === "pausa") { estado = previoEstado; ocultarMenu(); Sonido.empezarMusica(CANCION); }
  }
  document.getElementById("btnPausa")?.addEventListener("click", pausar);
  document.getElementById("btnSonido")?.addEventListener("click", () => { Sonido.iniciar(); Sonido.alternar(); });

  /* ---------------- Controles ---------------- */
  const MAPA = { ArrowLeft: "izq", KeyA: "izq", ArrowRight: "der", KeyD: "der", Space: "dash", ShiftLeft: "dash", ShiftRight: "dash", KeyX: "dash" };
  addEventListener("keydown", e => {
    if (e.code === "KeyP" || e.code === "Escape") { pausar(); return; }
    if (e.code === "Enter" && menu.classList.contains("ver")) { const p = menu.querySelector(".principal"); if (p) { e.preventDefault(); p.click(); } return; }
    const k = MAPA[e.code]; if (!k) return; e.preventDefault();
    if (k === "dash") { if (!e.repeat) { teclas.dash = true; if (estado === "juego") dash(); } } else teclas[k] = true;
    dedoX = null;
  });
  addEventListener("keyup", e => { const k = MAPA[e.code]; if (k && k !== "dash") teclas[k] = false; });
  document.querySelectorAll(".tactil [data-k]").forEach(b => {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", e => { e.preventDefault(); Sonido.iniciar(); b.classList.add("on"); dedoX = null; if (k === "dash") { if (estado === "juego") dash(); } else teclas[k] = true; });
    const soltar = () => { b.classList.remove("on"); if (k !== "dash") teclas[k] = false; };
    b.addEventListener("pointerup", soltar); b.addEventListener("pointercancel", soltar); b.addEventListener("pointerleave", soltar);
  });
  const aJuego = e => { const r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; };
  cv.addEventListener("pointerdown", e => { Sonido.iniciar(); dedoX = aJuego(e); cv.setPointerCapture?.(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (dedoX !== null || e.pointerType === "touch") dedoX = aJuego(e); });
  const soltarDedo = () => { dedoX = null; };
  cv.addEventListener("pointerup", soltarDedo); cv.addEventListener("pointercancel", soltarDedo);
  addEventListener("blur", () => { teclas.izq = teclas.der = false; if (estado === "juego") pausar(); });

  /* ---------------- Bucle ---------------- */
  let previo = performance.now();
  function bucle(ahora) {
    const dt = Math.min(1 / 30, (ahora - previo) / 1000); previo = ahora;
    if (estado === "titulo" || estado === "pausa" || estado === "resultados") { reloj += dt; moverVillano(dt); }
    else actualizar(dt);
    dibujar();
    requestAnimationFrame(bucle);
  }

  Promise.all([cargar("sprites/heroe-44.png"), cargar("sprites/alter-ego-mini.png")]).then(([h, v]) => {
    A.heroe = h; A.villano = v; A.heroeBlanco = SW.tintar(h, BLANCO); A.villanoBlanco = SW.tintar(v, BLANCO);
    post = crearPost();
    estado = "titulo"; mostrarMenu("titulo");
    requestAnimationFrame(bucle);
  });
  window.__dia2 = { get estado() { return estado; }, get oleada() { return oleada; }, get atrapados() { return atrapados; }, set atrapados(v) { atrapados = v; }, get vidas() { return vidas; }, get cosas() { return cosas; }, empezarOleada, lanzarCosa, heroe };
})();
