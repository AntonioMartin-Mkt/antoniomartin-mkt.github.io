/* =========================================================
   ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE TOCAR.
   - PERFIL: tus datos (se edita una vez).
   - PROYECTOS: añade un bloque { ... } por cada trabajo nuevo.
   Copia un proyecto, pégalo arriba del todo y cambia los textos.
   ========================================================= */

const PERFIL = {
  nombre: "Antonio José Martín",
  rol: "Marketing digital · Contenido · IA",
  // Tu propuesta de valor en UNA frase: qué haces + para quién + qué consigues.
  frase: "Creo contenido, webs y automatizaciones con IA que hacen crecer marcas y medios digitales.",
  ubicacion: "San Fernando, Cádiz",
  disponible: "Abierto a prácticas y primer empleo", // o "" para ocultarlo
  email: "antoniomartin.mkt@gmail.com",
  cv: "cv.pdf", // sube tu CV al repositorio con este nombre

  // FOTO DE PERFIL: sube tu foto a la carpeta img con este nombre (vertical, buena luz).
  foto: "img/foto.jpg",

  // BURBUJAS FLOTANTES: pega el enlace de cada perfil. Si "url" está vacío, la burbuja no aparece.
  // "web" es el dominio de la plataforma: de ahí sale su icono automáticamente.
  perfiles: [
    { nombre: "LinkedIn",  web: "linkedin.com",    url: "" },
    { nombre: "InfoJobs",  web: "infojobs.net",    url: "" },
    { nombre: "GitHub",    web: "github.com",      url: "https://github.com/AntonioMartin-Mkt" },
    { nombre: "Instagram", web: "instagram.com",   url: "" },
    { nombre: "TikTok",    web: "tiktok.com",      url: "" },
    { nombre: "Gmail",     web: "mail.google.com", url: "mailto:antoniomartin.mkt@gmail.com" }
  ],

  // SOBRE MÍ: un párrafo que cuenta tu trayectoria (estudios + experiencia).
  sobreMi: "Soy Antonio, estudiante de Marketing y Publicidad (Grado Superior) en San Fernando, Cádiz. Vengo del mundo comercial: tengo el Grado Medio en Actividades Comerciales y he trabajado de camarero en tres bares, donde aprendí lo que ninguna asignatura enseña: entender al cliente, trabajar bajo presión y en equipo. Durante tres meses de Erasmus en Italia creé publicaciones para redes sociales y trabajé como modelo, así que conozco la marca desde los dos lados de la cámara. Hoy gestiono el marketing digital de un medio de noticias en prácticas y estoy centrado en lo que viene: integrar la IA y las automatizaciones en el día a día del marketing.",

  // LO QUE SÉ HACER: lo primero que verá el reclutador después de tu nombre.
  habilidades: [
    { icono: "📱", titulo: "Gestión de redes sociales", texto: "Planificación, calendario editorial, publicación y análisis de métricas." },
    { icono: "✍️", titulo: "Creación de contenido", texto: "Copys, piezas gráficas y vídeo corto adaptados a cada red." },
    { icono: "🤖", titulo: "Automatizaciones con IA", texto: "Procesos que ahorran tiempo: flujos, integraciones y IA generativa." },
    { icono: "🔎", titulo: "SEO", texto: "Posicionamiento web: palabras clave, contenido optimizado y SEO técnico básico." },
    { icono: "🎯", titulo: "Google Ads", texto: "Campañas de búsqueda: estructura, anuncios y optimización." },
    { icono: "💻", titulo: "HTML y web", texto: "Maquetación de páginas y landing pages; esta web la he hecho yo." },
    { icono: "📧", titulo: "Email marketing", texto: "Newsletters y secuencias automáticas con Acumbamail." },
    { icono: "🎨", titulo: "Diseño y presentaciones", texto: "Piezas en Canva y presentaciones que se entienden de un vistazo." }
  ],

  // 3 cifras que un reclutador entienda en 2 segundos. Sustitúyelas por datos reales.
  cifras: [
    { valor: "+XX%", texto: "alcance en redes (prácticas en medio digital)" },
    { valor: "3 meses", texto: "Erasmus en Italia creando contenido" },
    { valor: "XX", texto: "proyectos de marketing" }
  ],
  herramientas: ["Canva", "HTML/CSS", "Acumbamail", "Google Ads", "Google Analytics", "Make / Zapier", "ChatGPT / Claude", "Meta Business Suite", "GitHub"]
};

/* ---------------------------------------------------------
   CATEGORÍAS DISPONIBLES (usa exactamente estos nombres):
   "Diseño", "Presentaciones", "Web", "Email marketing",
   "Automatización", "Redes sociales", "Estrategia"
   CONTEXTO: "Clase", "Prácticas" o "Personal"
   FECHA: "AAAA-MM" (sirve para ordenarlos)
   COLORES: la paleta del proyecto, de 1 a 3 colores en formato "#RRGGBB".
            El 1º es el fondo de la portada, el 2º el círculo y el 3º la franja inferior.
            Déjalo vacío [] y se usa el color de su categoría.
            Busca paletas en coolors.co o con el cuentagotas de Canva.
   CARPETA: cada trabajo vive en trabajos/<nombre-corto>/ con sus archivos dentro.
   IMAGEN: "trabajos/<nombre>/portada.jpg" (o "" y se genera portada automática)
   ENLACE: "trabajos/<nombre>/" o un link externo (Canva, PDF...) o ""
   CORTO: nombre corto para la barra de proyectos y la portada (opcional).
   OBJETO: un PNG recortado (sin fondo) del trabajo; sale flotando en 3D
           en la portada. Si no hay, se usa la imagen en una ventana.
   EXTRAS: hasta 4 PNG recortados más; flotan desenfocados al fondo.
   GALERIA: capturas del trabajo (trabajos/<nombre>/catalogo/1.jpg, 2.jpg…).
            Son las piezas que flotan en el árbol del Catálogo.
   FAMILIAS: en qué ramas del catálogo (el mapa mental) aparece el trabajo.
             Un trabajo puede estar en varias. Si no lo pones, se usa su categoría.
             Usa siempre el mismo nombre para la misma familia.
   VISTA: cómo se ve el trabajo dentro de su ventana (opcional):
          "web" (una página), "email" (ventana estrecha) o "documento" (PDF).
          Si no lo pones, se deduce del enlace: un .pdf es "documento" y
          una carpeta o un .html de trabajos/ es "web".
   --------------------------------------------------------- */

const PROYECTOS = [
  {
    titulo: "Landing del sorteo Red Bull Winter Edition: un viaje para 2 a escalar una montaña",
    corto: "Red Bull Winter Edition",
    categoria: "Web",
    contexto: "Clase",
    fecha: "2026-12",
    destacado: true,
    colores: ["#0B1F4B", "#FFC906", "#F5A623"],
    resumen: "Landing de captación de una campaña integrada (redes, landing y email) para la Winter Edition de Red Bull: quien se registra entra en el sorteo de un viaje para dos personas a escalar una montaña de nivel medio con todo pagado. Concepto académico, no es una web oficial.",
    reto: "Conseguir registros de jóvenes de 18 a 34 años y dar a conocer el sabor de temporada, con un premio que encaje con el espíritu de aventura de la marca y respetando que las bebidas energéticas no se dirigen a menores.",
    solucion: "Diseñé una landing con los colores de la marca (azul, rojo, amarillo y plata) y los detalles en el degradado rojo-ámbar de la lata. El formulario está en la primera pantalla: nombre, email y fecha de nacimiento, con filtro de mayores de 18, aceptación de bases y una casilla opcional de novedades que da permiso para el email de bienvenida. Debajo, el premio como un dorsal de evento, tres pasos para participar, la lata y las bases resumidas.",
    resultado: "Landing completa y adaptada a móvil, conectada con el carrusel de Instagram y el email de la campaña. Al ser un concepto de clase no guarda datos; los KPI previstos son clics desde Instagram, tasa de conversión de la landing y apertura y clics del email.",
    herramientas: ["HTML", "CSS", "JavaScript"],
    familias: ["Web y landing pages", "Captación y RGPD", "Sorteos y concursos"],
    galeria: [],
    imagen: "",
    vista: "web",
    enlace: "trabajos/redbull/",
    claves: [
      { tipo: "Estrategia", titulo: "Una landing con un solo objetivo", donde: ".hero",
        texto: "Todo lleva al registro. El premio, un viaje para dos a escalar una montaña con todo pagado, conecta con la aventura y el deporte que asociamos a la marca." },
      { tipo: "Formulario", titulo: "Registro en la primera pantalla", donde: "#registro",
        texto: "Tres campos y dos casillas. La fecha de nacimiento filtra a los menores de 18, porque las bebidas energéticas no deben dirigirse a ellos. Las bases son obligatorias y las novedades, opcionales: esa casilla es el permiso para el email." },
      { tipo: "Identidad", titulo: "Colores de la marca y de la lata", donde: ".kick, .bib",
        texto: "Azul, rojo, amarillo y plata de la marca como base; el degradado rojo-ámbar de la lata Winter Edition en los detalles, para que las tres piezas de la campaña se reconozcan." },
      { tipo: "Premio", titulo: "El premio como un dorsal", donde: "#premio",
        texto: "Seis ventajas con icono y un dorsal 001, como en un evento deportivo. Se entiende de un vistazo qué incluye el viaje." },
      { tipo: "Confianza", titulo: "Pasos y bases resumidas", donde: "#pasos, #bases",
        texto: "Tres pasos para participar y las bases en desplegables: quién puede participar, plazos, cómo se elige al ganador y qué se hace con los datos." }
    ],
    rrhh: {
      puestos: ["Marketing digital", "Captación de leads", "Diseño web"],
      tecnicas: [
        { titulo: "Landing de captación", texto: "Un solo objetivo y el formulario visible al entrar." },
        { titulo: "Captación con RGPD", texto: "Bases obligatorias y consentimiento comercial aparte y sin marcar." },
        { titulo: "Segmentación legal", texto: "Filtro de mayores de 18 para un producto que no debe dirigirse a menores." },
        { titulo: "Campaña integrada", texto: "Mismo mensaje e identidad que el carrusel de Instagram y el email." }
      ],
      transversales: [
        { titulo: "Conocer al público", texto: "Premio pensado para jóvenes que buscan experiencias." },
        { titulo: "Responsabilidad", texto: "Aviso de consumo responsable y de proyecto académico." }
      ],
      aporta: "Puedo diseñar y programar una landing de sorteo que capte registros cumpliendo las normas de protección de datos y de público."
    }
  },
  {
    titulo: "BonaCine: web del cine de Bonares y landing de su tarjeta de residente",
    corto: "BonaCine",
    categoria: "Web",
    contexto: "Clase",
    fecha: "2026-11",
    destacado: false,
    colores: ["#E11B3D", "#52EE7E", "#111113"],
    resumen: "Web completa para un cine de pueblo ficticio, con chatbot propio, y una landing de captación para su tarjeta de residente. Las dos programadas desde cero. Concepto académico.",
    reto: "Dar a un cine pequeño de Bonares (Huelva) una web que anuncie sus estrenos y resuelva dudas, y convertir a los vecinos en clientes habituales con una tarjeta de 2 € de descuento, compitiendo con ir al cine a la ciudad.",
    solucion: "En la web, la película de la semana ocupa la portada en horizontal, seguida de un carrusel vertical de carteles, un calendario con la ocupación de cada sala, mapa, preguntas frecuentes y un chatbot programado por palabras clave, sin IA. La landing tiene un solo objetivo: pedir la tarjeta. Una tarjeta en 3D que se gira muestra el nombre mientras se escribe, el formulario separa términos y privacidad, y las reseñas abren la participación.",
    resultado: "Web y landing completas, adaptadas a móvil y conectadas entre sí, con el registro preparado para Google Sheets con Apps Script. Al ser un concepto de clase aún no tienen datos; los KPI previstos son la conversión del formulario, los clics en «Quiero mi tarjeta» y las consultas al chatbot.",
    herramientas: ["HTML", "CSS", "JavaScript", "Chatbot por palabras clave", "Google Apps Script", "Google Sheets"],
    familias: ["Web y landing pages", "Chatbots", "Fidelización", "Captación y RGPD", "Automatización"],
    galeria: ["trabajos/bonacine/catalogo/1.jpg", "trabajos/bonacine/catalogo/2.jpg", "trabajos/bonacine/catalogo/3.jpg", "trabajos/bonacine/catalogo/4.jpg", "trabajos/bonacine/catalogo/5.jpg", "trabajos/bonacine/catalogo/6.jpg"],
    imagen: "trabajos/bonacine/portada.jpg",
    vista: "web",
    enlace: "trabajos/bonacine/",
    rrhh: {
      puestos: ["Marketing digital", "Marketing local", "Diseño web", "Atención al cliente digital"],
      tecnicas: [
        { titulo: "Chatbot", texto: "Asistente propio por palabras clave con 10 intenciones, sin IA ni coste." },
        { titulo: "Web y landing", texto: "Dos piezas conectadas: una para informar y otra con un solo objetivo de conversión." },
        { titulo: "Programa de fidelización", texto: "Tarjeta de residente de 2 € con código para canjear en taquilla." },
        { titulo: "Captación con RGPD", texto: "Consentimientos separados, sin marcar y con su enlace legal." },
        { titulo: "Copy local", texto: "Tono cercano de pueblo frente a la competencia real: ir al cine de la ciudad." },
        { titulo: "Medición", texto: "KPI previstos: conversión del formulario, clics en el CTA y consultas al chatbot." }
      ],
      transversales: [
        { titulo: "Conocer al público", texto: "Pensado para los vecinos de Bonares y lo que les hace dudar." },
        { titulo: "Resolución de problemas", texto: "Un chatbot que responde dudas sin personal ni servidor." },
        { titulo: "Organización", texto: "Contenido centralizado: un archivo alimenta chatbot y preguntas frecuentes." },
        { titulo: "Visión de producto", texto: "Web, landing, chatbot y registro funcionan como un solo sistema." }
      ],
      aporta: "Puedo dar a un negocio local una web completa con atención automática y un sistema para convertir visitas en clientes habituales."
    },
    // PÁGINAS: pestañas dentro de la ventana del trabajo, cada una con sus claves (la «i» amarilla).
    paginas: [
      {
        nombre: "Web",
        enlace: "trabajos/bonacine/",
        claves: [
          { tipo: "Chatbot", titulo: "Un chatbot propio y totalmente funcional", donde: "#cb-abrir, #cb-marco", abrir: "#cb-abrir",
            texto: "La pieza más importante del proyecto. El botón 💬 abre un asistente que saluda y ofrece 9 respuestas rápidas: ubicación, horarios, cartelera, entradas y descuentos, palomitas, alquiler de sala, normas y comida. También entiende lo que escribas con tus palabras. Pruébalo ahora: escribe «dónde está el cine» o «cuánto cuesta la entrada»." },
          { tipo: "Chatbot", titulo: "Cómo piensa el chatbot", donde: "#cb-marco",
            texto: "Lo programé desde cero en JavaScript. Quita mayúsculas y tildes, busca palabras clave en 10 intenciones y responde con la que más coincide. Si no entiende, pide que se lo repitan y vuelve a ofrecer los botones. Sin IA ni servidor: responde al instante, no cuesta nada y nunca se inventa una respuesta. Es el mismo en la web y en la landing, y sus intenciones también alimentan las preguntas frecuentes." },
          { tipo: "Portada", titulo: "«El Peliculón»: el cartel de la semana en horizontal", donde: ".portada",
            texto: "Al entrar, la película principal (ahora Interstellar) ocupa la pantalla en horizontal sobre negro, como la fachada de un cine. Se cambia cada semana sustituyendo una sola imagen." },
          { tipo: "Carrusel", titulo: "Carrusel vertical de carteles", donde: ".carteles",
            texto: "Tres columnas de carteles de títulos conocidos que suben sin parar. Transmiten una cartelera llena y dan movimiento sin pedir ningún clic. Se rellena desde un solo archivo." },
          { tipo: "CTA", titulo: "La tarjeta de residente, siempre a mano", donde: ".franja, .cabecera .boton",
            texto: "«¿Eres bonariego? Aquí tienes una tarjeta descuento de residente. Porque somos buena gente.» Un copy cercano, de pueblo, y un botón en 3D en primera persona, «Quiero mi tarjeta», que se repite en la cabecera y en una barra fija en el móvil." },
          { tipo: "Función", titulo: "«Cómo van las salas»", donde: "#sesiones",
            texto: "Eliges día y sesión y ves el mapa de butacas en verde, amarillo y rojo. Responde a la duda de si habrá sitio y crea urgencia cuando la sala se llena. La ocupación está simulada y así lo indica la página." },
          { tipo: "Función", titulo: "Dónde está el cine", donde: "#donde",
            texto: "«Tu cine está aquí al lado. Sin coche, sin aparcar y sin ir hasta Huelva.» El copy ataca a la competencia real, que es ir al cine de la ciudad. Debajo, la dirección, el mapa integrado y el botón «Cómo llegar»." },
          { tipo: "Función", titulo: "Preguntas frecuentes", donde: "#preguntas",
            texto: "Desplegables agrupados por tema para resolver dudas sin llamar. Salen del mismo archivo que el chatbot: se actualiza una vez y cambian los dos." },
          { tipo: "Newsletter", titulo: "Newsletter en el pie", donde: ".pie-news",
            texto: "Un solo campo y una casilla de consentimiento obligatoria, sin marcar, con su enlace a la privacidad. Si falta algo, el formulario explica qué corregir." },
          { tipo: "Legal", titulo: "Un pie de página completo", donde: ".pie",
            texto: "Aviso legal, privacidad, cookies, términos, condiciones de la tarjeta, quejas y reclamaciones y baja, además de los datos de contacto y las redes. Avisa de que es un cine ficticio y de que los carteles pertenecen a sus titulares." }
        ]
      },
      {
        nombre: "Landing",
        enlace: "trabajos/bonacine/tarjeta.html",
        claves: [
          { tipo: "Estrategia", titulo: "Por qué una landing aparte", donde: ".cabecera",
            texto: "El objetivo es convertir a los vecinos en clientes habituales y conseguir su correo para avisarles de los estrenos. Por eso la landing tiene una sola meta, pedir la tarjeta, y su cabecera no tiene menú: no hay salidas que distraigan." },
          { tipo: "Copy", titulo: "El beneficio, en una frase", donde: ".oferta-texto h1, .oferta-sub",
            texto: "«Si vives en Bonares, ahorras 2 € en cada entrada. Todo el año y gratis.» Dice a quién va, cuánto se ahorra, cuánto dura y cuánto cuesta. No hace falta leer más para decidir." },
          { tipo: "Llamada a la acción", titulo: "Una tarjeta en 3D que ya es tuya", donde: "#escena3d",
            texto: "La tarjeta se gira arrastrándola y muestra en grande el -2 €. Mientras escribes, tu nombre y tu correo aparecen en ella: la persona la siente suya antes de pedirla, y eso empuja a terminar el formulario." },
          { tipo: "CTA", titulo: "Formulario corto y botón en primera persona", donde: "#form-tarjeta",
            texto: "Solo nombre y correo. El botón en 3D dice «Quiero mi tarjeta», en boca del cliente. Al enviarlo se recibe un código para enseñar en taquilla, que conecta lo digital con la visita al cine." },
          { tipo: "Opt-in", titulo: "Consentimientos separados", donde: "#form-tarjeta .casilla",
            texto: "Términos de la tarjeta y política de privacidad van en casillas distintas, obligatorias y sin marcar, cada una con su enlace, como pide el RGPD." },
          { tipo: "Emoción", titulo: "La cartelera en movimiento", donde: ".carteles",
            texto: "El carrusel de carteles recuerda lo que se pierde quien no tiene la tarjeta y mantiene la energía entre el formulario y las reseñas." },
          { tipo: "Reseñas", titulo: "Reseñas para leer y para escribir", donde: "#resenas",
            texto: "Opiniones con estrellas como prueba social y un formulario para dejar la tuya: película, nota y comentario, con permiso expreso para publicarla con tu nombre. Las reseñas de ejemplo están marcadas como tales." },
          { tipo: "Newsletter", titulo: "Una segunda conversión", donde: ".pie-news",
            texto: "Quien no vive en Bonares no puede pedir la tarjeta, pero puede suscribirse a la cartelera. Así ninguna visita se va sin una opción." },
          { tipo: "Chatbot", titulo: "El chatbot también aquí", donde: "#cb-abrir, #cb-marco", abrir: "#cb-abrir",
            texto: "Las dudas sobre la tarjeta se resuelven sin salir de la landing, con el mismo asistente de la web." },
          { tipo: "Automatización", titulo: "Lo que pasa al pedir la tarjeta",
            texto: "El formulario está preparado para guardar cada solicitud en Google Sheets con Apps Script y devolver un código único. Mientras no se conecte, funciona en modo demostración con un código de ejemplo." }
        ]
      }
    ]
  },
  {
    titulo: "«Shake Week»: campaña de gamificación con 5 minijuegos para Milfshakes",
    corto: "Shake Week",
    categoria: "Web",
    contexto: "Clase",
    fecha: "2026-10",
    destacado: true,
    colores: ["#DD0B18", "#FFFFFF", "#0B0A0F"],
    resumen: "Campaña para atraer y fidelizar clientes con un videojuego: 5 minijuegos distintos, uno por día, y un 25% de descuento en cualquier producto para quien los supere seguidos. Programada desde cero y jugable en móvil y ordenador. Concepto académico.",
    reto: "Conseguir registros y que el cliente vuelva cinco días seguidos a la marca, creando el hábito de visita antes de la compra.",
    solucion: "Diseñé una landing con tarjeta de sellos y cinco juegos arcade programados en JavaScript (corre y dispara con jefe final, lluvia de toppings, comecocos, tirachinas con física y lucha 1 contra 1), con el vaso pixel art de la marca como héroe y su doble corrupto, el «Alter Ego», como villano. El primer día es un nivel arcade de corre y dispara con jefe final de tres fases, parry y tarjeta de puntuación. El registro separa el consentimiento obligatorio del comercial y, con Apps Script, guarda cada alta y cada victoria en Google Sheets y envía el código del 25% al completar la semana. Completan la campaña un email de lanzamiento en MailerLite y un carrusel de Instagram que llevan a la landing.",
    resultado: "Campaña jugable de principio a fin, con modo demo para probar los 5 días sin esperar. Al ser un concepto de clase aún no tiene datos; los KPI previstos son registros, tasa de opt-in comercial y porcentaje que completa la racha.",
    herramientas: ["HTML", "CSS", "JavaScript (canvas)", "Web Audio", "Google Apps Script", "Google Sheets"],
    familias: ["Web y landing pages", "Gamificación", "Fidelización", "Captación y RGPD", "Automatización"],
    galeria: ["trabajos/miflshakes/catalogo/1.jpg", "trabajos/miflshakes/catalogo/2.jpg", "trabajos/miflshakes/catalogo/3.jpg", "trabajos/miflshakes/catalogo/4.jpg", "trabajos/miflshakes/catalogo/5.jpg", "trabajos/miflshakes/catalogo/6.jpg"],
    imagen: "trabajos/miflshakes/portada.jpg",
    objeto: "trabajos/miflshakes/heroe.png",
    extras: ["trabajos/miflshakes/villano.png"],
    vista: "web",
    enlace: "trabajos/miflshakes/",
    claves: [
      { tipo: "Copy", titulo: "La campaña explicada en una línea", donde: ".portada h1, .portada .lead",
        texto: "«SHAKE WEEK» y debajo todo lo que hay que saber: «5 días, 5 juegos» y un 25% de descuento en cualquier producto para quien venza al Alter Ego. Qué es, cuánto dura y qué se gana, antes de hacer scroll." },
      { tipo: "Storytelling", titulo: "Un héroe y un villano de marca", donde: ".duelo",
        texto: "El vaso de Milfshakes en pixel art es el héroe y su doble corrupto, el «Alter Ego», el villano. Convierte una promoción en una historia con un enemigo al que ganar, y los personajes se reutilizan en los juegos, en el email y en redes." },
      { tipo: "CTA", titulo: "Un botón principal y uno de apoyo", donde: "#ctaJugar, .portada .ctas .boton:not(.rojo)",
        texto: "«Jugar el reto de hoy» en rojo, en primera persona y con la acción del día. Al lado, «Cómo funciona» en segundo plano para quien necesita entenderlo antes de jugar." },
      { tipo: "Gamificación", titulo: "Tarjeta de sellos y racha", donde: "#sellos, .racha",
        texto: "Cada día superado sella la tarjeta y llena la barra de racha. Si te saltas un día, la racha vuelve a empezar: el miedo a perder lo conseguido es lo que hace volver cinco días seguidos." },
      { tipo: "UX", titulo: "Las reglas en tres pasos", donde: "#como .pasos",
        texto: "Regístrate, juega cada día y canjea tu 25%. Tres pasos numerados que resuelven las dudas sin leer las bases." },
      { tipo: "Opt-in", titulo: "Consentimientos separados", donde: "#form .check",
        texto: "La privacidad y las bases de la promoción son obligatorias; las ofertas por email, opcionales. Van en casillas distintas, sin marcar y señaladas como obligatoria u opcional, como pide el RGPD." },
      { tipo: "Recompensa", titulo: "Un cupón que se ve antes de ganarlo", donde: "#cupon",
        texto: "El -25% está a la vista desde el principio, pero bloqueado: el código se desbloquea con los cinco sellos. Ver el premio motiva a seguir jugando." },
      { tipo: "Viralidad", titulo: "«Reta a un amigo»", donde: "#compartir",
        texto: "Un botón para compartir el reto. Cada jugador puede traer a otro, y la campaña crece sin inversión en medios." },
      { tipo: "Conversión", titulo: "Dónde gastar el descuento", donde: ".productos",
        texto: "«¿Para qué perdérselo? Usa nuestro descuento.» Una rejilla de productos de la marca justo después del cupón, para que el juego termine en una compra." },
      { tipo: "Demo", titulo: "Modo demo para probarlo todo", donde: ".modo",
        texto: "En modo «Campaña» se desbloquea un juego al día. En modo «Demo» se pueden jugar los cinco seguidos, para que quien revise el trabajo lo vea entero sin esperar una semana." },
      { tipo: "Legal", titulo: "Bases y políticas en el pie", donde: '.pie nav[aria-label="Legal"]',
        texto: "Bases legales de la promoción, aviso legal, términos, cookies, privacidad, envíos, devoluciones y desistimiento. Al ser un concepto de clase, cada enlace abre un aviso; en una campaña real llevaría su texto completo." },
      { tipo: "Videojuegos", titulo: "Cinco juegos programados desde cero",
        texto: "La Fábrica Glitch, Lluvia de toppings, Laberinto glitch, La Batitorre y Duelo final, en JavaScript con canvas y sonido con Web Audio. El día 1 es un nivel arcade de corre y dispara con jefe de tres fases, parry y tarjeta de puntuación; el día 2, tres oleadas de toppings con bombas glitch y combos; el día 5, un duelo 1 contra 1 con el Alter Ego. Funcionan en móvil y en ordenador." },
      { tipo: "Automatización", titulo: "Lo que pasa detrás",
        texto: "Con Google Apps Script cada alta y cada victoria se guardan en Google Sheets, y al completar la semana se envía por email el código del 25%." }
    ],
    rrhh: {
      puestos: ["Marketing digital", "Growth / fidelización", "Campañas promocionales", "Contenido interactivo"],
      tecnicas: [
        { titulo: "Diseño de campañas de fidelización", texto: "Mecánica de 5 días pensada para crear hábito, con premio y regla de racha." },
        { titulo: "Gamificación", texto: "Sellos, racha, recompensa bloqueada y reto social aplicados a un objetivo de negocio." },
        { titulo: "Captación de leads con RGPD", texto: "Formulario con consentimientos separados y opt-in comercial opcional." },
        { titulo: "Programación web", texto: "Landing y 5 videojuegos en HTML, CSS y JavaScript, jugables en móvil." },
        { titulo: "Automatización", texto: "Registro, seguimiento y envío del código con Apps Script y Google Sheets." },
        { titulo: "Medición", texto: "KPI definidos antes del lanzamiento: registros, tasa de opt-in y racha completada." }
      ],
      transversales: [
        { titulo: "Creatividad con objetivo", texto: "Una idea original al servicio de una meta concreta: que el cliente vuelva." },
        { titulo: "Storytelling de marca", texto: "Personajes propios que dan coherencia a toda la campaña." },
        { titulo: "Autonomía técnica", texto: "Resuelvo la parte técnica sin depender de desarrolladores." },
        { titulo: "Pensar en quien evalúa", texto: "Añadí un modo demo para que el trabajo se pueda revisar en minutos." }
      ],
      aporta: "Puedo llevar una campaña de fidelización de la idea al prototipo funcional: estrategia, creatividad, desarrollo y datos."
    }
  },
  {
    titulo: "Newsletter de Black Friday para Hipermercados Bonares",
    corto: "Black Friday Bonares",
    categoria: "Email marketing",
    contexto: "Clase",
    fecha: "2026-10",
    destacado: true,
    colores: ["#96CCF8", "#E0193C", "#111111"],
    resumen: "Newsletter de Black Friday para un hipermercado ficticio con marca propia, Hipermercados Bonares: un producto estrella, tres secciones de ofertas, un pack de ahorro, código online y tarjeta de fidelización. Programada en HTML para email. Concepto académico.",
    reto: "Vender en un mismo correo tecnología, alimentación y electrodomésticos a familias, sin que parezca un catálogo desordenado, y llevar tanto a la tienda como a la web.",
    solucion: "Creé la marca Hipermercados Bonares con su logo y ordené el correo en tres secciones con un color cada una: ocio en familia en morado, alimentación en verde y electrodomésticos en azul. Cada producto lleva su etiqueta de precio, su descuento y un CTA distinto en primera persona. Cerré con un pack de lavadora y lavavajillas, un código BLACK26 para la compra online y la tarjeta Club Bonares con código de barras para la tienda. El pie incluye la información legal completa y la baja.",
    resultado: "Newsletter completa, adaptada al móvil, con 11 productos, un pack y dos incentivos: uno para comprar online y otro para volver a la tienda. Al ser un concepto de clase, aún no tiene datos de envío.",
    herramientas: ["HTML para email", "CSS", "Diseño gráfico", "MailerLite", "GitHub Pages"],
    familias: ["Email marketing", "Fidelización"],
    galeria: ["trabajos/bonares/catalogo/1.jpg", "trabajos/bonares/catalogo/2.jpg", "trabajos/bonares/catalogo/3.jpg", "trabajos/bonares/catalogo/4.jpg", "trabajos/bonares/catalogo/5.jpg", "trabajos/bonares/catalogo/6.jpg"],
    imagen: "trabajos/bonares/portada.jpg",
    vista: "email",
    enlace: "trabajos/bonares/email.html",
    claves: [
      { tipo: "Marca", titulo: "Una marca creada para el trabajo", donde: 'img[src*="logo-bonares"]',
        texto: "Hipermercados Bonares tiene logo propio con globos, que conecta con la fiesta del Black Friday y con mi pueblo. El cielo pixelado del fondo le da un tono cercano y familiar." },
      { tipo: "Cabecera", titulo: "Banner con fecha límite", donde: 'img[src*="banner-black-friday"]',
        texto: "Iconos de las categorías alrededor de «Black Friday, hasta el 27 de noviembre». En un vistazo se sabe qué se vende y hasta cuándo." },
      { tipo: "Copy y CTA", titulo: "Titular y un primer botón", donde: "h1.h1",
        texto: "El titular presenta la campaña, debajo van las fechas de validez y un botón rojo, «Ver todas las ofertas», para quien ya quiere comprar." },
      { tipo: "Producto estrella", titulo: "Una oferta que abre el correo", donde: 'img[src*="producto-estrella"]',
        texto: "La Nintendo Switch 2 con Star Fox ocupa todo el ancho con su precio en grande. Es el gancho para que la familia siga bajando." },
      { tipo: "Estructura", titulo: "Tres secciones con un color cada una", donde: 'td[bgcolor="#7A3EB8"], td[bgcolor="#1E8E36"], td[bgcolor="#1F4FC4"]',
        texto: "Ocio en familia en morado, alimentación en verde y electrodomésticos en azul. Las etiquetas de color ordenan un correo largo y ayudan a saltar a lo que interesa." },
      { tipo: "Precio", titulo: "Etiquetas de precio y motivo de compra", donde: 'img[src*="-v5"]',
        texto: "Cada producto lleva el precio en una pegatina y debajo el motivo: el porcentaje de descuento, el 3x2 o la segunda unidad al 50 %. El precio tachado es el más bajo de los 30 días anteriores, como exige la ley." },
      { tipo: "CTA", titulo: "Un botón distinto para cada producto", donde: ".btn",
        texto: "«¡Lo reservo!», «No puedo perdérmelo», «¡A mi carrito!», «¡Es para mí!»: doce botones en primera persona y ninguno repetido seguido, para que no canse leerlos." },
      { tipo: "Venta cruzada", titulo: "El Pack Cero Tareas", donde: 'img[src*="pack-electrodomesticos"]',
        texto: "Lavadora y lavavajillas juntos por 300 €, con cuatro motivos con check: lo que se ahorra, una sola entrega y lo mejor de cada aparato. El copy vende tiempo libre con los peques, no electrodomésticos." },
      { tipo: "Incentivos", titulo: "Un código para la web y una tarjeta para la tienda", donde: 'img[src*="black-friday-titulo"], table.box',
        texto: "BLACK26 da un 10 % extra online, y la tarjeta Club Bonares con su código de barras suma puntos en caja. Un incentivo para cada canal, y el segundo fideliza para la próxima compra." },
      { tipo: "Legal", titulo: "Pie completo y baja visible", donde: 'a[href="{$unsubscribe}"]',
        texto: "Marcado como publicidad arriba y abajo, información básica de protección de datos, condiciones de las ofertas, enlaces a aviso legal, privacidad y cookies, y «Darse de baja» en rojo para que se vea." }
    ],
    rrhh: {
      puestos: ["Email marketing", "CRM", "Retail / gran consumo", "E-commerce"],
      tecnicas: [
        { titulo: "HTML para email", texto: "Plantilla con tablas y estilos en línea, adaptada al móvil." },
        { titulo: "Arquitectura de una newsletter larga", texto: "Tres secciones con código de color y un producto estrella al principio." },
        { titulo: "Copy promocional", texto: "Doce CTA distintos en primera persona y un pack que vende tiempo, no producto." },
        { titulo: "Omnicanalidad", texto: "Código para la compra online y tarjeta de fidelización para la tienda." },
        { titulo: "Cumplimiento legal", texto: "Precio tachado de 30 días, LSSI, protección de datos y baja visible." },
        { titulo: "Branding", texto: "Marca ficticia con logo y estilo propios." }
      ],
      transversales: [
        { titulo: "Orden", texto: "Once productos de tres categorías en un correo fácil de recorrer." },
        { titulo: "Pensar en el cliente", texto: "Mensajes para familias: ocio, comida y tiempo libre." },
        { titulo: "Visión comercial", texto: "Venta cruzada con el pack y fidelización con la tarjeta." },
        { titulo: "Atención al detalle", texto: "Precios, descuentos y condiciones coherentes en todo el correo." }
      ],
      aporta: "Puedo preparar una newsletter promocional de gran consumo, ordenada, legal y pensada para vender online y en tienda."
    }
  },
  {
    titulo: "Newsletter de Halloween para El Corte Inglés",
    corto: "Halloween El Corte Inglés",
    categoria: "Email marketing",
    contexto: "Clase",
    fecha: "2026-10",
    destacado: true,
    colores: ["#F08A3C", "#3A2850", "#16141A"],
    resumen: "Newsletter de temporada programada en HTML y cargada en MailerLite: cabecera animada, pegatinas que llevan a cada producto y un código de descuento. Concepto académico, no es una comunicación oficial.",
    reto: "Anunciar la llegada de Halloween con un email que destaque en la bandeja de entrada, lleve a comprar disfraces y decoración y se vea bien en Gmail, Outlook y el móvil.",
    solucion: "Programé la plantilla en HTML para email (tablas, estilos en línea y botones compatibles con Outlook). Diseñé una cabecera animada con un castillo y el logo iluminado, titulares con tipografía de Halloween, murciélagos animados, pegatinas que enlazan a cada producto y un bloque «¿Truco o trato?» con código de descuento. Alojé las imágenes en GitHub Pages y monté la campaña en MailerLite.",
    resultado: "Campaña lista en MailerLite, adaptada al móvil y con 8 productos enlazados. Al ser un concepto de clase, todavía no tiene datos de envío.",
    herramientas: ["HTML", "CSS", "MailerLite", "GitHub Pages"],
    familias: ["Email marketing"],
    galeria: ["trabajos/halloween/catalogo/1.jpg", "trabajos/halloween/catalogo/2.jpg", "trabajos/halloween/catalogo/3.jpg", "trabajos/halloween/catalogo/4.jpg", "trabajos/halloween/catalogo/5.jpg"],
    imagen: "trabajos/halloween/portada.jpg",
    objeto: "trabajos/halloween/p3d-bote-bruja.png",
    extras: ["trabajos/halloween/p3d-tarro-calabaza-cristal.png", "trabajos/halloween/p3d-perfume.png", "trabajos/halloween/p3d-playmobil-fantasma.png", "trabajos/halloween/p3d-tarro-calabaza-ceramica.png"],
    vista: "email",
    enlace: "trabajos/halloween/email.html",
    claves: [
      { tipo: "GIF", titulo: "Una cabecera que se mueve", donde: 'img[src^="eci-hero"]',
        texto: "Lo primero que se ve es un GIF: un castillo encantado bajo la luna, con la bandera de El Corte Inglés iluminada, una bruja y murciélagos. El movimiento retiene al lector en los primeros segundos, que son los que deciden si sigue bajando." },
      { tipo: "Copy y CTA", titulo: "Mensaje claro y un solo botón arriba", donde: 'img[src^="t-hero"], .cta-main',
        texto: "«Halloween ha llegado a El Corte Inglés» y una frase que dice qué hay y dónde: en tienda y en la web. Debajo, un único botón naranja, «Descubre la colección». El mismo botón cierra el correo para quien llega hasta el final." },
      { tipo: "Producto", titulo: "Un producto protagonista que se agita", donde: "a.shake",
        texto: "El bote de bruja abre la sección de novedades en grande, con etiqueta «Edición limitada» y botón «Hechízate». Al pasar el ratón, el bote se sacude como si tuviera algo dentro: invita a hacer clic." },
      { tipo: "Producto", titulo: "Productos en 3D con su motivo para comprar", donde: ".card.bg-coal",
        texto: "Seis productos recortados que flotan y se inclinan al pasar el ratón. Cada uno lleva una etiqueta (Novedad o el % de descuento), precio en naranja y el precio tachado cuando hay rebaja. El botón «Truco o trato» mantiene el tono de la campaña." },
      { tipo: "Pegatinas", titulo: "Pegatinas con forma de disfraz", donde: "td:has(> .stk-col)",
        texto: "En «Elige tu disfraz», cada disfraz es una pegatina troquelada (fantasma, zombi, catrina, vampiro, esqueleto…) dentro de un álbum de borde discontinuo. Se elige por la imagen, sin leer fichas, y cada pegatina lleva directa a su producto. Al pasar el ratón se «despega» un poco: despierta curiosidad y facilita el clic." },
      { tipo: "Cupón interactivo", titulo: "¿Truco o trato?: el cupón se abre al tocarlo", donde: "td:has(> #trato)",
        texto: "El código no se ve de entrada: hay que tocar «Toca para abrir tu cupón» y aparece FRAGANCIAS10 con una animación. Pedir esa pequeña acción convierte el descuento en un juego y hace que se recuerde. Está hecho solo con HTML y CSS (sin JavaScript, que los correos no permiten); en los gestores que no lo admiten, el código se muestra directamente." },
      { tipo: "Urgencia", titulo: "Cuenta atrás hasta el 15 de octubre", donde: 'img[src^="contador"], img[src^="t-urgencia"]',
        texto: "Un GIF con la cuenta atrás del cupón y un titular de fecha límite empujan a comprar ya. Debajo, envío gratis desde 50 € y recogida en 2 horas eliminan las últimas excusas." },
      { tipo: "GIF", titulo: "GIFs con intención, no de adorno", donde: 'img[src*=".gif"]',
        texto: "Cuatro GIFs con un papel cada uno: la cabecera atrapa la atención, los murciélagos separan secciones, la cuenta atrás crea urgencia y el cementerio despide el correo. En Apple Mail se suman murciélagos que cruzan la pantalla y una araña que baja por su hilo." },
      { tipo: "Colores", titulo: "Una paleta de noche de Halloween",
        texto: "Morado noche (#4B2382) de fondo, para crear la atmósfera de la fiesta. Naranja calabaza (#F08A3C) solo en botones, precios y descuentos: es el único color cálido, así que la mirada va directa a la acción. Crema (#F3EBDD) en lugar de blanco puro para leer cómodo sobre oscuro, y gris carbón (#211E27) en las tarjetas para que los productos destaquen." },
      { tipo: "Técnica", titulo: "Hecho para que funcione en cualquier bandeja",
        texto: "Programado a mano en HTML para email: tablas, estilos en línea, botones especiales para Outlook y diseño oscuro preparado para que Gmail no lo invierta. Se adapta al móvil, las imágenes llevan texto alternativo y el pie incluye datos de la empresa, privacidad y baja. Montado y enviado desde MailerLite." }
    ],
    rrhh: {
      puestos: ["Email marketing", "CRM", "Marketing digital", "E-commerce"],
      tecnicas: [
        { titulo: "HTML para email", texto: "Plantilla programada a mano con tablas, estilos en línea y botones para Outlook." },
        { titulo: "Plataforma de email", texto: "Campaña montada en MailerLite e imágenes alojadas en GitHub Pages." },
        { titulo: "Copy y CTA", texto: "Un solo botón principal, repetido al final, y textos con el tono de la campaña." },
        { titulo: "Técnicas de conversión", texto: "Cupón, cuenta atrás, envío gratis y etiquetas de descuento en cada producto." },
        { titulo: "Compatibilidad y accesibilidad", texto: "Móvil, modo oscuro, texto alternativo y pie legal con baja." },
        { titulo: "Dirección visual", texto: "Paleta con función: el naranja solo donde se quiere el clic." }
      ],
      transversales: [
        { titulo: "Atención al detalle", texto: "Probado para que se vea bien en Gmail, Outlook y el móvil." },
        { titulo: "Pensamiento de cliente", texto: "Cada recurso tiene un motivo: atención, deseo, urgencia o acción." },
        { titulo: "Creatividad dentro de límites", texto: "Interactividad sin JavaScript, que los correos no admiten." },
        { titulo: "Aprendizaje autónomo", texto: "HTML de email y MailerLite aprendidos para este trabajo." }
      ],
      aporta: "Puedo diseñar, programar y montar newsletters de temporada listas para enviar, cuidando la entrega y la conversión."
    }
  },
  {
    titulo: "Landing de captación «Family Club» con altas automáticas",
    corto: "Family Club",
    categoria: "Web",
    contexto: "Clase",
    fecha: "2026-10",
    destacado: true,
    colores: ["#0058A3", "#FFDA1A", "#111418"],
    resumen: "Landing page para el club de fidelización de HEMKÄNSLA, una marca ficticia de hogar de estilo nórdico. Programada desde cero y conectada a una automatización real.",
    reto: "Conseguir altas en el club de socios y suscriptores a ofertas, con consentimiento claro y cumpliendo el RGPD.",
    solucion: "Diseñé la página con un formulario en la cabecera y otro al final, tarjetas de beneficios con ventanas emergentes, un carrusel de reseñas y textos legales. Con Apps Script, cada alta se guarda en Google Sheets y recibe un email de bienvenida distinto según la opción que marque.",
    resultado: "Un embudo de captación completo, de la visita al email de bienvenida, sin herramientas de pago. Aprendí a separar los consentimientos y a automatizar el seguimiento de leads.",
    herramientas: ["HTML", "CSS", "JavaScript", "Google Apps Script", "Google Sheets"],
    familias: ["Web y landing pages", "Fidelización", "Captación y RGPD", "Automatización"],
    galeria: ["trabajos/hemkansla/catalogo/1.jpg", "trabajos/hemkansla/catalogo/2.jpg", "trabajos/hemkansla/catalogo/3.jpg", "trabajos/hemkansla/catalogo/4.jpg", "trabajos/hemkansla/catalogo/5.jpg"],
    imagen: "trabajos/hemkansla/portada.jpg",
    enlace: "trabajos/hemkansla/",
    // CLAVES: lo que sale al pulsar la «i» amarilla de la ventana.
    // "donde" señala la parte de la página que se resalta (selector CSS). Sin "donde", solo sale en la lista.
    claves: [
      { tipo: "Copy", titulo: "Una promesa en una línea", donde: ".hero h1",
        texto: "El titular vende pertenencia, no descuentos: «Tu hogar merece pertenecer al Family Club». Debajo, «Unirte es gratis» quita la duda del precio antes de que aparezca." },
      { tipo: "CTA", titulo: "Formulario arriba del todo", donde: ".hero-form",
        texto: "Se puede pedir el alta sin hacer scroll. «Únete en 10 segundos» reduce la sensación de esfuerzo y solo pide dos campos: nombre y correo." },
      { tipo: "Opt-in", titulo: "Tres consentimientos separados", donde: ".hero-form .check",
        texto: "Unirse al club, recibir ofertas y confirmar la edad (mayor de 14 años) son casillas distintas y ninguna viene marcada. Cada una enlaza a su texto legal. Así lo exige el RGPD: un consentimiento por finalidad." },
      { tipo: "CTA", titulo: "Botón que habla en primera persona", donde: ".hero .btn",
        texto: "«Unirme gratis» repite el beneficio en el botón y destaca en amarillo sobre el azul de la marca." },
      { tipo: "Beneficios", titulo: "Ventajas que se descubren sin salir", donde: ".benef .cards",
        texto: "Precios de socio, ventajas en tienda e ideas para el hogar. Cada tarjeta se amplía con el «+» en una ventana emergente, así la persona se informa sin perder la página." },
      { tipo: "Reseñas", titulo: "Prueba social, con honestidad", donde: ".reviews .carousel",
        texto: "Un carrusel de opiniones de socios refuerza la decisión justo antes del segundo formulario. Están marcadas como reseñas de ejemplo porque la marca es ficticia." },
      { tipo: "CTA", titulo: "Segunda oportunidad para convertir", donde: "#unirse .box",
        texto: "Quien llega al final encuentra otra vez el formulario con «Hazte socio del Family Club hoy» y la información básica de protección de datos: responsable, finalidad, legitimación y derechos." },
      { tipo: "Legal", titulo: "Pie de página completo", donde: "footer",
        texto: "Política de privacidad, cookies, términos y condiciones, garantía legal, contacto, derechos RGPD y baja de los correos, cada uno con su texto. La baja aparece dos veces para que darse de baja sea tan fácil como apuntarse." },
      { tipo: "Automatización", titulo: "Lo que pasa al pulsar el botón",
        texto: "Con Google Apps Script cada alta se guarda en Google Sheets y recibe un email de bienvenida distinto según las casillas que haya marcado." }
    ],
    rrhh: {
      puestos: ["Marketing digital", "Captación / lead generation", "CRM", "Diseño web"],
      tecnicas: [
        { titulo: "Landing de conversión", texto: "Formulario arriba, beneficios, reseñas y un segundo formulario al final." },
        { titulo: "RGPD aplicado", texto: "Un consentimiento por finalidad, casillas sin marcar y pie legal completo." },
        { titulo: "Copywriting", texto: "Titular que vende pertenencia y CTA en primera persona." },
        { titulo: "Automatización de leads", texto: "Altas en Google Sheets y email de bienvenida según el consentimiento." },
        { titulo: "Programación web", texto: "Página hecha desde cero en HTML, CSS y JavaScript." }
      ],
      transversales: [
        { titulo: "Visión de embudo", texto: "Pienso en todo el recorrido: de la visita al email de bienvenida." },
        { titulo: "Responsabilidad", texto: "Cumplir la ley de protección de datos desde el diseño, no al final." },
        { titulo: "Optimización de recursos", texto: "Un embudo completo sin herramientas de pago." },
        { titulo: "Honestidad con el usuario", texto: "Reseñas marcadas como ejemplo y baja tan fácil como el alta." }
      ],
      aporta: "Puedo crear y automatizar un embudo de captación que cumple el RGPD, sin necesitar herramientas de pago."
    }
  }
];
