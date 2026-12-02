# Portfolio · Antonio José Martín

Portfolio de marketing digital y publicidad. Web estática publicada con GitHub Pages.

## Estructura
El repositorio tiene tres partes, todas desde la raíz:

```
── 1. DISEÑO DEL PORTFOLIO (la web) ──────────────────────────
index.html          → diseño de la web (no hace falta tocarlo)
proyectos.js        → TUS DATOS Y TRABAJOS (lo único que editas)
cv.pdf              → tu CV
img/                → foto de perfil e imágenes generales de la web

── 2. TRABAJOS ───────────────────────────────────────────────
trabajos/
  hemkansla/        → landing Family Club (portada.jpg + archivos)
  halloween/        → newsletter de Halloween (email.html + imágenes y GIFs)
  cruzcampo/        → dossier de marca (retirado del portfolio; los archivos se guardan aquí)
  miflshakes/       → campaña «Shake Week»: landing (index.html), días 1, 3, 4 y 5 (diaN.html + diaN.js),
                      día 2 en juegos.js, comun.js (sonido y efectos), lib/ (física), _archivo/ (versiones antiguas, oculto)
  bonacine/         → landing de cartelera del cine BonaCine (index.html, estilos.css, comun.js, main.js, calendario.js, tarjeta.html (landing),
                      peliculas.js con la cartelera, preguntas.js con el FAQ, Codigo.gs para el registro, legal.html)
  <nuevo-trabajo>/  → una carpeta por trabajo, con todo lo que necesita dentro

── 3. INFORMACIÓN (no se publica en la web) ──────────────────
_info/              → textos, datos del CV, cifras, notas y pendientes
```

### Reglas de orden
- **En la raíz solo va el diseño de la web**: `index.html`, `proyectos.js`, `cv.pdf`, `img/` y este README. Todo lo demás, en su carpeta.
- **Un trabajo = una carpeta** en `trabajos/`, nombre corto en minúsculas y sin espacios.
- Dentro siempre: `portada.jpg` (la imagen de la tarjeta) y **todo lo que el trabajo necesita para funcionar** (HTML, imágenes, GIFs, PDF, código). Los enlaces dentro del trabajo, relativos a su propia carpeta (`src="imagen.png"`, no rutas a otras carpetas).
- **`_info/` no aparece en la web** (GitHub Pages ignora las carpetas que empiezan por `_`), pero el repositorio es público: nada privado ahí.
- Nada de ramas sueltas: cuando un trabajo esté listo, se fusiona en `main` y se borra la rama.
- Las skills y herramientas de Claude no van en este repositorio.

## Publicarlo en GitHub Pages (una sola vez, ~10 min)
1. Crea una cuenta en github.com con un usuario profesional (p. ej. `antoniomartin-mkt`).
2. Crea un repositorio nuevo llamado **`tu-usuario.github.io`** (exactamente así) y márcalo como *Public*.
3. Pulsa **Add file → Upload files** y arrastra `index.html`, `proyectos.js`, `README.md` y `cv.pdf`. Pulsa **Commit changes**.
4. Ve a **Settings → Pages** → *Source: Deploy from a branch* → rama `main`, carpeta `/ (root)` → **Save**.
5. En 1–2 minutos tu portfolio estará en `https://tu-usuario.github.io`.

## Añadir un trabajo nuevo (2 minutos, desde el navegador)
1. Crea la carpeta del trabajo: **Add file → Upload files** y escribe `trabajos/nombre-corto/` delante del archivo. Sube ahí la portada como `portada.jpg` y el resto de archivos.
2. Abre `proyectos.js` → icono del lápiz ✏️.
3. Copia un bloque `{ ... },` de un proyecto, pégalo justo debajo de `const PROYECTOS = [` y cambia los textos.
4. **Commit changes**. La web se actualiza sola en un minuto.

## Fórmula para escribir cada proyecto (lo que mira un reclutador)
- **Reto:** qué encargo o problema había (1 frase).
- **Lo que hice:** decisiones concretas tuyas, no la lista de tareas.
- **Resultado:** un número siempre que se pueda (aperturas, clics, alcance, nota, tiempo ahorrado). Si no hay dato, qué aprendiste.
- `colores`: 1 a 3 colores "#RRGGBB" para la portada del trabajo; vacío `[]` usa el color de su categoría.
- Marca `destacado: true` solo en tus 1–2 mejores trabajos: salen arriba y más grandes.
- `corto`: nombre corto que sale en la barra de proyectos y en la portada.
- `objeto` (opcional): un PNG sin fondo del trabajo; flota en 3D en la portada. `extras`: hasta 4 PNG más que flotan desenfocados detrás.
- `familias` (opcional): las ramas del **Catálogo** (el mapa mental) en las que aparece el trabajo, por ejemplo `["Web y landing pages", "Automatización"]`. Un trabajo puede estar en varias; usa siempre el mismo nombre para la misma familia. Si no lo pones, se usa su `categoria`.
- `rrhh` (opcional): el bloque «Lo que demuestra este trabajo», debajo de la ventana del trabajo, pensado para Recursos Humanos. Lleva `aporta` (una frase: qué podrías hacer en su empresa), `puestos` (lista), `papel` (opcional: «Individual», «En grupo de 4, me encargué de…»), `tecnicas` y `transversales` (listas de `{ titulo, texto }`). Las herramientas y el tipo de trabajo salen solos.
- `claves` (opcional): lo que aparece al pulsar la **«i» amarilla** de la ventana del trabajo. Cada clave lleva `tipo` (Copy, CTA, Opt-in, Legal…), `titulo`, `texto` y `donde` (el selector CSS de la parte de la página que se resalta; sin `donde`, solo sale en la lista). Funciona con los trabajos que se ven como `"web"` o `"email"`.
- `paginas` (opcional): si un trabajo tiene varias páginas (p. ej. web + landing), salen como **pestañas** en la barra de su ventana. Cada página lleva `nombre`, `enlace` y sus propias `claves`. Una clave con `abrir: "#selector"` pulsa ese botón de la página al elegirla (así se abre el chatbot de BonaCine).
- `vista`: cómo se ve el trabajo dentro de su ventana, con scroll, sin salir del portfolio: `"web"`, `"email"` (ventana estrecha) o `"documento"` (PDF). Si no lo pones, se deduce del `enlace`.

## Trabajos de Canva
En Canva: **Compartir → Más → Insertar / Enlace público de solo lectura**. Pega ese enlace en `enlace` y exporta una portada PNG para `imagen`.
