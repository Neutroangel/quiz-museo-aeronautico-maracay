# Quiz del Museo Aeronáutico · Maracay

Página de quiz interactiva para el **Museo Aeronáutico Coronel (Av) Luis Hernán Paredes** de Maracay,
construida a partir de la maqueta aportada: cabecera con el logotipo del museo, tarjeta de pregunta en
blanco, cuatro opciones (naranja/azul alternas), ficha fotográfica, barra de progreso con el avión y
mini-mapa del museo.

## Cómo abrirla

Tres formas, de la más cómoda a la más a prueba de balas:

1. **Doble clic en `index.html`** (debe estar en la misma carpeta que `assets/`).
2. **Doble clic en `abrir-quiz.bat`**: levanta un servidor local y abre el navegador en
   <http://127.0.0.1:8077/>. Modo kiosco: <http://127.0.0.1:8077/?kiosco=1>.
   Deja la ventana negra abierta mientras se usa el quiz; ciérrala para detenerlo.
3. Publicada en cualquier servidor web: es un sitio estático, basta copiar la carpeta.

Todo funciona sin conexión: las fotos son archivos locales y no hay dependencias externas
(sin frameworks, sin CDN, sin fuentes remotas).

### Si se ve la página en blanco

Significa que el navegador no cargó la carpeta `assets` (estilos, motor y fotos); el quiz ya muestra
un aviso legible en ese caso. Causas habituales:

- se abrió `index.html` copiado a otro sitio, sin la carpeta `assets` al lado;
- se abrió desde un visor o previsualizador que no ejecuta JavaScript local;
- el navegador o una política del equipo bloquea los archivos locales.

Solución rápida: usar `abrir-quiz.bat` (sirve la página por HTTP y evita el problema) o copiar la
carpeta completa `quiz-museo-aeronautico/` a otra ubicación y abrir `index.html` desde ahí.

## Estructura

```
quiz-museo-aeronautico/
├─ index.html            → estructura y pantallas (portada, quiz, resultados)
├─ abrir-quiz.bat        → abre el quiz en el navegador con un servidor local
├─ assets/
│  ├─ css/styles.css     → sistema de diseño (azul museo + naranja hangar), responsive
│  ├─ js/data.js         → ★ todas las preguntas, galería y créditos
│  ├─ js/app.js          → motor: navegación, puntaje, progreso, mapa, resultados
│  ├─ img/*.jpg          → fotografías del museo y de sus aeronaves (Wikimedia Commons)
│  └─ credits.json       → metadatos de las imágenes
├─ CREDITS.md            → autoría, licencias y fuentes
├─ capturas/             → vistas previas (portada, quiz, resultados, móvil, kiosco)
└─ README.md
```

## Qué hace

- **Banco de 20 preguntas** y **12 por partida**: cada visita sortea preguntas y opciones distintas,
  así que se puede repetir sin memorizar el orden.
- Cuatro bloques temáticos: el hangar de 1920, el museo, la historia de la aviación venezolana y las
  fichas de la colección (Caudron G.3, DC-3 de Aeropostal, Vampire, Canberra, F-86 Sabre, Stearman,
  Kansan, Bronco, Tucano, Dove…).
- **Ficha revelada**: la fotografía de la aeronave aparece desenfocada y solo se revela al responder;
  debajo se explica el dato histórico.
- **Retroalimentación inmediata** verde/roja con la respuesta correcta y el contexto.
- **Barra de vuelo** con los puntos de ruta y el avión avanzando por la pista.
- **Mini-mapa** del conjunto museístico que resalta la sala de la pregunta actual (clic para ampliar).
- **Resultados** con anillo de puntaje, rango obtenido, revisión pregunta por pregunta y récord
  guardado en el navegador.
- **Teclado**: `1‑4` o `A‑D` para responder, `←` `→` para navegar, `Enter` para avanzar, `Esc` para
  cerrar ventanas.
- **Sonido opcional** (WebAudio, se puede silenciar desde la cabecera).
- **Responsive**: dos columnas en escritorio, una en tableta y móvil (la foto pasa arriba en formato
  panorámico para no empujar las opciones fuera de pantalla).
- Accesibilidad: foco visible, `aria-live` en la retroalimentación, respeto a `prefers-reduced-motion`.

## Modo kiosco (pantalla táctil del museo)

Abre la página con `?kiosco=1` —o usa el enlace **Modo kiosco** del pie— y obtendrás:

- tipografía y botones ampliados (pensados para ~1 m de distancia);
- botón de **pantalla completa** en la cabecera;
- **auto-retorno a la portada** 45 s después de los resultados, con cuenta atrás visible y opción
  «Seguir aquí»;
- **reinicio por inactividad** a los 4 minutos dentro del quiz;
- atajos de teclado ocultos y enlace discreto para **salir del modo kiosco** desde el pie.

Para dejarlo fijo en un monitor del museo, abre
`index.html?kiosco=1` en el navegador y pulsa el botón de pantalla completa (o lanza el navegador en
modo `--kiosk` / `--app`).

## Cómo editar las preguntas

Todo el contenido vive en `assets/js/data.js`:

```js
{
  cat: 'Historia · 1963',              // etiqueta temática
  zona: 0,                             // 0..3 → sala del mapa
  pregunta: '¿En qué fecha…?',
  opciones: ['…', '…', '…', '…'],      // el orden se baraja al jugar
  correcta: 1,                         // índice de la opción correcta
  hecho: 'Explicación que aparece al responder.',
  img: { src: 'assets/img/entrada.jpg', alt: '…', cap: 'Pie de foto' }
}
```

Las salas del mapa se definen en `meta.zonas`. El número de preguntas por partida se ajusta en
`assets/js/app.js` (`POR_PARTIDA`, por defecto 12); el banco crece solo al añadir objetos a
`preguntas`. Para fotos nuevas, colócalas en `assets/img/` y actualiza `CREDITS.md`.

## Modo demostración (capturas y kiosco)

| URL | Efecto |
|---|---|
| `index.html?auto=quiz` | salta directo al quiz |
| `index.html?auto=quiz-answered` | abre con una respuesta ya marcada |
| `index.html?auto=result` | muestra una partida de ejemplo (9/12) |
| `index.html?auto=quiz&modal=map` | abre el mapa del museo |
| `index.html?auto=quiz&modal=credits` | abre los créditos |
| `index.html?kiosco=1` | activa el modo kiosco (táctil, letra grande, auto-retorno) |
| `index.html?kiosco=1&auto=result` | kiosco con la cuenta atrás visible |

## Datos y verosimilitud

Las preguntas se apoyan en la ficha del museo en Wikipedia (creación el 10 de diciembre de 1963 por
resolución A‑183, hangares de 1920 de Luis Guillermo Salas, Caudron G.3, DC‑3 de Aeropostal, réplica
del avión de Jimmy Angel, «La Vaca Sagrada» como Douglas C‑54, más de 40 aeronaves, declaratoria de
«Cuna de la Aviación Venezolana» en 1969). La pregunta de las alas de gaviota invertida (F4U Corsair)
se conserva de la maqueta original y está planteada como cultura aeronáutica general, no como pieza
de la colección.

Antes de publicar en el sitio del museo conviene validar fechas y cifras con su archivo histórico.

---

© 2024 Museo Aeronáutico · info@museoaero.com · Maracay, estado Aragua
