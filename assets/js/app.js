/* ============================================================
   QUIZ DEL MUSEO AERONÁUTICO · MARACAY
   Motor del juego: navegación, puntaje, progreso, mapa y fichas.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.QUIZ_DATA;
  var Q = DATA.preguntas;
  var BANCO = Q.length;                       // preguntas disponibles
  var POR_PARTIDA = Math.min(12, BANCO);      // preguntas por partida
  var TOTAL = POR_PARTIDA;
  var LETRAS = ['A', 'B', 'C', 'D'];
  var STORE = 'quiz-museo-maracay-v1';
  var PARAMS = new URLSearchParams(location.search);
  var KIOSK = PARAMS.has('kiosco') || PARAMS.has('kiosk');
  var KIOSK_RETURN = 45;                      // segundos antes de volver a la portada
  var KIOSK_IDLE = 240000;                    // ms de inactividad tolerados en el quiz

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ── estado ─────────────────────────────────────────────── */
  var state = {
    idx: 0,
    order: [],
    opts: [],
    answers: [],
    sound: true,
    best: 0,
    started: false
  };

  /* ── referencias ────────────────────────────────────────── */
  var el = {
    intro: $('#s-intro'), quiz: $('#s-quiz'), result: $('#s-result'),
    qKicker: $('#qKicker'), qZona: $('#qZona'), qText: $('#qText'),
    options: $('#options'), feedback: $('#feedback'), fbTitle: $('#fbTitle'), fbText: $('#fbText'), fbIcon: $('#fbIcon'),
    prev: $('#btnPrev'), next: $('#btnNext'),
    media: $('#media'), mediaImg: $('#mediaImg'), mediaCap: $('#mediaCap'), mediaZoom: $('#mediaZoom'),
    thumbs: $('#thumbs'),
    rail: $('#rail'), railFill: $('#railFill'), railPlane: $('#railPlane'),
    trackZona: $('#trackZona'), trackCount: $('#trackCount'),
    hudScore: $('#hudScore'), scoreVal: $('#scoreVal'),
    hudCount: $('#hudCount'), hudCountVal: $('#hudCountVal'), hudTotal: $('#hudTotal'),
    restart: $('#btnRestart'), sound: $('#btnSound'),
    miniMap: $('#miniMap'), mmMarker: $('#mmMarker'),
    bestLine: $('#bestLine'),
    resScore: $('#resScore'), resRing: $('#resRing'), resTitle: $('#resTitle'),
    resMsg: $('#resMsg'), resBest: $('#resBest'), review: $('#review'),
    kioskReturn: $('#kioskReturn'), kioskSecs: $('#kioskSecs'), kioskBar: $('#kioskBar'), kioskStay: $('#kioskStay'),
    modal: $('#modal'), modalTitle: $('#modalTitle'), modalBody: $('#modalBody'), modalClose: $('#modalClose')
  };

  /* ── preferencias ───────────────────────────────────────── */
  function loadPrefs() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE) || '{}');
      if (typeof d.best === 'number') state.best = d.best;
      if (typeof d.sound === 'boolean') state.sound = d.sound;
    } catch (e) { /* almacenamiento no disponible */ }
  }
  function savePrefs() {
    try { localStorage.setItem(STORE, JSON.stringify({ best: state.best, sound: state.sound })); } catch (e) {}
  }

  /* ── sonido ─────────────────────────────────────────────── */
  var actx = null;
  function beep(kind) {
    if (!state.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      var t = actx.currentTime;
      var seq = kind === 'ok' ? [[587, 0], [880, 0.085]] : kind === 'bad' ? [[233, 0], [175, 0.1]] : [[520, 0]];
      seq.forEach(function (s) {
        var o = actx.createOscillator(), g = actx.createGain(), at = t + s[1];
        o.type = 'sine';
        o.frequency.setValueAtTime(s[0], at);
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(0.10, at + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.26);
        o.connect(g);
        g.connect(actx.destination);
        o.start(at);
        o.stop(at + 0.3);
      });
    } catch (e) {}
  }

  /* ── utilidades ─────────────────────────────────────────── */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(i) { return TOTAL > 1 ? (i / (TOTAL - 1)) * 100 : 0; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function show(name) {
    [el.intro, el.quiz, el.result].forEach(function (s) { s.classList.remove('is-active'); });
    name.classList.add('is-active');
    var inQuiz = name === el.quiz;
    el.hudScore.hidden = !inQuiz;
    el.hudCount.hidden = !inQuiz;
    el.restart.hidden = !inQuiz;
    if (name !== el.result) stopKioskReturn();
    if (!inQuiz) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── modo kiosco ────────────────────────────────────────── */
  var retTimer = null, retLeft = 0, idleTimer = null;

  function enableKiosk() {
    document.body.classList.add('kiosk');
    document.title = 'Quiz del Museo Aeronáutico · Modo kiosco';

    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'btnFull';
    b.className = 'icon-btn';
    b.title = 'Pantalla completa';
    b.setAttribute('aria-label', 'Alternar pantalla completa');
    b.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-full"/></svg>';
    b.addEventListener('click', toggleFullscreen);
    el.sound.parentNode.insertBefore(b, el.sound);

    document.addEventListener('pointerdown', onActivity, true);
    document.addEventListener('keydown', onActivity, true);
    document.addEventListener('wheel', onActivity, { passive: true });
    document.addEventListener('fullscreenchange', paintFullscreenBtn);

    if (el.kioskStay) {
      el.kioskStay.addEventListener('click', function () {
        stopKioskReturn();
        toast('Cuenta atrás detenida');
      });
    }

    $$('[data-kiosk]').forEach(function (b) { b.textContent = 'Salir del modo kiosco'; });
  }

  function toggleFullscreen() {
    var d = document;
    var active = d.fullscreenElement || d.webkitFullscreenElement;
    if (!active) {
      var r = d.documentElement;
      var req = r.requestFullscreen || r.webkitRequestFullscreen;
      if (req) req.call(r);
    } else {
      var exit = d.exitFullscreen || d.webkitExitFullscreen;
      if (exit) exit.call(d);
    }
  }

  function paintFullscreenBtn() {
    var btn = $('#btnFull');
    if (!btn) return;
    var active = document.fullscreenElement || document.webkitFullscreenElement;
    btn.querySelector('use').setAttribute('href', active ? '#i-collapse' : '#i-full');
    btn.title = active ? 'Salir de pantalla completa' : 'Pantalla completa';
  }

  function onActivity() {
    armIdle();
    if (retTimer) stopKioskReturn();
  }

  function armIdle() {
    if (!KIOSK) return;
    clearTimeout(idleTimer);
    if (!state.started) return;
    idleTimer = setTimeout(toIntro, KIOSK_IDLE);
  }

  function toIntro() {
    stopKioskReturn();
    clearTimeout(idleTimer);
    state.started = false;
    show(el.intro);
    paintBest();
  }

  function startKioskReturn() {
    if (!KIOSK || !el.kioskReturn) return;
    retLeft = KIOSK_RETURN;
    el.kioskReturn.hidden = false;
    el.kioskSecs.textContent = retLeft;
    el.kioskBar.style.width = '100%';
    clearInterval(retTimer);
    retTimer = setInterval(function () {
      retLeft--;
      el.kioskSecs.textContent = Math.max(retLeft, 0);
      el.kioskBar.style.width = Math.max(retLeft / KIOSK_RETURN, 0) * 100 + '%';
      if (retLeft <= 0) toIntro();
    }, 1000);
  }

  function stopKioskReturn() {
    if (retTimer) { clearInterval(retTimer); retTimer = null; }
    if (el.kioskReturn) el.kioskReturn.hidden = true;
  }

  /* ── galería lateral ────────────────────────────────────── */
  function buildThumbs() {
    el.thumbs.innerHTML = '';
    DATA.galeria.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.label = g.titulo;
      b.title = g.titulo + ' · ' + g.sub;
      b.innerHTML = '<img src="' + g.src + '" alt="' + g.alt + '" loading="lazy">';
      b.addEventListener('click', function () { openLightbox(g.src, g.titulo, g.sub); });
      el.thumbs.appendChild(b);
    });
  }

  /* ── barra de progreso ──────────────────────────────────── */
  function buildRail() {
    $$('.wp', el.rail).forEach(function (n) { n.remove(); });
    for (var i = 0; i < TOTAL; i++) {
      var d = document.createElement('span');
      d.className = 'wp';
      d.style.left = pct(i) + '%';
      el.rail.appendChild(d);
    }
  }
  function paintRail() {
    var p = pct(state.idx);
    el.railPlane.style.left = p + '%';
    el.railFill.style.width = p + '%';
    $$('.wp', el.rail).forEach(function (d, i) {
      d.classList.toggle('is-done', i < state.idx);
      d.classList.toggle('is-now', i === state.idx);
    });
    var qi = state.order[state.idx];
    var zona = Q[qi].zona;
    el.trackZona.textContent = DATA.meta.zonas[zona];
    el.trackCount.textContent = pad(state.idx + 1) + ' / ' + TOTAL;
    el.hudCountVal.textContent = pad(state.idx + 1);
    el.scoreVal.textContent = score();

    $$('.mm__zone').forEach(function (g) {
      g.classList.toggle('is-now', +g.dataset.zona === zona);
    });
    var c = zoneCenter(zona);
    el.mmMarker.setAttribute('transform', 'translate(' + (c[0] - 36) + ',' + (c[1] - 25) + ')');
  }

  function score() {
    return state.answers.reduce(function (n, a) { return n + (a && a.ok ? 1 : 0); }, 0);
  }

  /* ── centros de zona en el minimapa (120×84) ────────────── */
  function zoneCenter(z) {
    return [[36, 25], [87, 25], [40, 59], [91, 59]][z] || [36, 25];
  }

  /* ── pintar una pregunta ────────────────────────────────── */
  function render() {
    var qi = state.order[state.idx];
    var q = Q[qi];
    var ans = state.answers[qi];

    el.qKicker.textContent = 'Pregunta ' + (state.idx + 1);
    el.qZona.textContent = DATA.meta.zonas[q.zona];
    el.qText.textContent = q.pregunta;

    /* opciones */
    el.options.innerHTML = '';
    state.opts[qi].forEach(function (optIdx, pos) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (pos % 2 === 0 ? ' opt--warm' : '');
      b.dataset.pos = pos;
      b.innerHTML =
        '<span class="opt__letter">' + LETRAS[pos] + '</span>' +
        '<span class="opt__txt"></span>' +
        '<svg class="opt__mark" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg>';
      b.querySelector('.opt__txt').textContent = q.opciones[optIdx];
      b.addEventListener('click', function () { answer(pos); });
      el.options.appendChild(b);
    });

    /* imagen */
    el.mediaImg.src = q.img.src;
    el.mediaImg.alt = q.img.alt;
    el.mediaCap.textContent = q.img.cap;

    el.media.classList.toggle('is-locked', !ans);

    /* estado de respuesta */
    if (ans) {
      markOptions(qi, ans);
      paintFeedback(qi, ans, true);
      el.next.disabled = false;
      el.prev.disabled = false;
    } else {
      el.feedback.className = 'feedback';
      el.next.disabled = true;
      el.prev.disabled = state.idx === 0;
    }

    el.next.innerHTML = (state.idx === TOTAL - 1 ? 'Ver resultados' : 'Siguiente') +
      ' <svg viewBox="0 0 24 24"><use href="#i-' + (state.idx === TOTAL - 1 ? 'check' : 'right') + '"/></svg>';

    paintRail();
  }

  function markOptions(qi, ans) {
    var q = Q[qi];
    $$('.opt', el.options).forEach(function (b) {
      var optIdx = state.opts[qi][+b.dataset.pos];
      b.disabled = true;
      if (optIdx === q.correcta) {
        b.classList.add('is-correct');
        b.querySelector('use').setAttribute('href', '#i-check');
      } else if (+b.dataset.pos === ans.picked) {
        b.classList.add('is-wrong');
        b.querySelector('use').setAttribute('href', '#i-cross');
      } else {
        b.classList.add('is-dim');
      }
    });
  }

  function paintFeedback(qi, ans, silent) {
    var q = Q[qi];
    var correcta = q.opciones[q.correcta];
    el.feedback.className = 'feedback is-on ' + (ans.ok ? 'is-ok' : 'is-bad');
    el.fbIcon.querySelector('use').setAttribute('href', ans.ok ? '#i-check' : '#i-cross');
    el.fbTitle.textContent = ans.ok ? '¡Correcto!' : 'Casi…';
    el.fbText.textContent = (ans.ok ? '' : 'La respuesta correcta es ' + correcta + '. ') + q.hecho;
    if (!silent) { /* sin desplazamiento forzado */ }
  }

  /* ── responder ──────────────────────────────────────────── */
  function answer(pos) {
    var qi = state.order[state.idx];
    if (state.answers[qi]) return;
    var q = Q[qi];
    var optIdx = state.opts[qi][pos];
    var ok = optIdx === q.correcta;

    state.answers[qi] = { picked: pos, ok: ok, text: q.opciones[optIdx] };

    markOptions(qi, state.answers[qi]);
    paintFeedback(qi, state.answers[qi]);
    el.media.classList.remove('is-locked');
    el.next.disabled = false;
    beep(ok ? 'ok' : 'bad');
    paintRail();

    var btn = $('.opt[data-pos="' + pos + '"]', el.options);
    if (btn) btn.classList.add('is-picked');
  }

  function go(delta) {
    var n = state.idx + delta;
    if (n < 0) return;
    if (n >= TOTAL) { finish(); return; }
    state.idx = n;
    render();
    beep('nav');
  }

  /* ── arranque del juego ─────────────────────────────────── */
  function startGame() {
    state.order = shuffle(Q.map(function (_, i) { return i; })).slice(0, POR_PARTIDA);
    state.opts = Q.map(function (q) {
      return shuffle(q.opciones.map(function (_, i) { return i; }));
    });
    state.answers = Q.map(function () { return null; });
    state.idx = 0;
    state.started = true;
    stopKioskReturn();
    buildRail();
    show(el.quiz);
    render();
    el.intro.blur && el.intro.blur();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    armIdle();
    beep('nav');
  }

  /* ── resultados ─────────────────────────────────────────── */
  function ranks(p) {
    if (p >= 1) return ['As de la aviación', 'Doce de doce. Conoces el museo hangar por hangar: podrías guiar la visita tú mismo.'];
    if (p >= 0.83) return ['Piloto de exhibición', 'Excelente vuelo. Dominas la historia del hangar y de los aviones que lo habitan.'];
    if (p >= 0.66) return ['Aprendiz de hangar', 'Buen recorrido: hay unas cuantas fichas técnicas que aún esperan por ti.'];
    if (p >= 0.4) return ['Pasajero curioso', 'Vas tomando altura. Vuelve al hangar de 1920 y a la sala de pioneros.'];
    return ['Pasajero en tierra', 'Toca repasar la bitácora y despegar de nuevo: Maracay tiene mucha historia que contar.'];
  }

  function finish() {
    var s = score();
    var p = s / TOTAL;
    if (s > state.best) { state.best = s; savePrefs(); }

    el.resScore.textContent = s;
    var r = 56, c = 2 * Math.PI * r;
    el.resRing.setAttribute('stroke-dasharray', c.toFixed(1));
    el.resRing.style.transition = 'none';
    el.resRing.style.strokeDashoffset = c.toFixed(1);
    el.resRing.style.stroke = p >= 0.66 ? 'var(--ok)' : p >= 0.4 ? 'var(--orange)' : 'var(--bad)';
    void el.resRing.getBoundingClientRect();
    el.resRing.style.transition = '';
    requestAnimationFrame(function () {
      el.resRing.style.strokeDashoffset = (c * (1 - Math.max(p, 0.02))).toFixed(1);
    });

    var rk = ranks(p);
    el.resTitle.textContent = rk[0];
    el.resMsg.textContent = rk[1];
    el.resBest.textContent = 'Mejor resultado guardado · ' + state.best + ' / ' + TOTAL;

    el.review.innerHTML = '';
    state.order.forEach(function (qi, i) {
      var q = Q[qi];
      var a = state.answers[qi];
      var li = document.createElement('li');
      if (!a || !a.ok) li.className = 'is-bad';
      var ico = (a && a.ok) ? '#i-check' : '#i-cross';
      li.innerHTML =
        '<span class="review__n">' + pad(i + 1) + '</span>' +
        '<span><span class="review__q">' + q.pregunta + '</span>' +
        '<span class="review__a">' +
        (a && a.ok ? 'Tu respuesta: <b>' + a.text + '</b>' : 'Correcta: <b>' + q.opciones[q.correcta] + '</b>') +
        '</span></span>' +
        '<svg class="review__ico" viewBox="0 0 24 24" aria-hidden="true"><use href="' + ico + '"/></svg>';
      el.review.appendChild(li);
    });

    show(el.result);
    beep(p >= 0.66 ? 'ok' : 'bad');
    armIdle();
    startKioskReturn();
  }

  /* ── modales ────────────────────────────────────────────── */
  function openModal(title, html) {
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = html;
    el.modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    el.modalClose.focus();
  }
  function closeModal() {
    el.modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openLightbox(src, titulo, sub) {
    openModal(titulo, '<img src="' + src + '" alt="' + (titulo + ' · ' + sub) + '">' +
      '<p style="margin-top:12px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#93b0c8">' + sub + ' · Museo Aeronáutico de Maracay</p>');
  }

  function openMap() {
    var zona = state.started ? Q[state.order[state.idx]].zona : 0;
    var zonas = DATA.meta.zonas;
    var boxes = [
      { x: 26, y: 34, w: 150, h: 92 },
      { x: 200, y: 34, w: 130, h: 92 },
      { x: 26, y: 152, w: 180, h: 96 },
      { x: 230, y: 152, w: 100, h: 96 }
    ];
    var svg = '<svg viewBox="0 0 400 290" aria-label="Plano esquemático del museo">' +
      '<rect x="4" y="4" width="392" height="282" rx="16" fill="rgba(4,16,29,.5)" stroke="rgba(127,196,240,.3)"/>' +
      '<path d="M-10 264 L410 264" stroke="rgba(127,196,240,.3)" stroke-width="9" stroke-dasharray="26 16"/>' +
      '<text x="20" y="282" class="mmlabel" font-size="8" fill="rgba(127,196,240,.75)">Av. 19 de Abril</text>' +
      boxes.map(function (b, i) {
        return '<g class="mmshape ' + (i === zona ? 'is-now' : '') + '">' +
          '<rect class="mmzone ' + (i === zona ? 'is-now' : '') + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="10"/>' +
          '<text class="mmlabel" x="' + (b.x + 12) + '" y="' + (b.y + 22) + '">' + zonas[i] + '</text>' +
          '</g>';
      }).join('') +
      '<circle cx="' + (boxes[zona].x + boxes[zona].w / 2) + '" cy="' + (boxes[zona].y + boxes[zona].h / 2) + '" r="5" fill="#fff"/>' +
      '<text x="20" y="26" class="mmlabel" fill="#7fc4f0">Plano esquemático · no a escala</text>' +
      '</svg>';

    var legend = zonas.map(function (z, i) {
      return '<li class="' + (i === zona ? 'is-now' : '') + '"><b>' + (i + 1) + '</b>' + z + '</li>';
    }).join('');

    openModal('Mapa del museo',
      '<div class="bigmap"><div>' + svg + '</div>' +
      '<div><ul class="legend">' + legend + '</ul>' +
      '<p class="modal__note">El recorrido del quiz pasa por las cuatro zonas del conjunto: el hangar de 1920, las salas de exhibición, el patio de aeronaves y el Salón de la Fama (inaugurado en 1976).</p></div></div>');
  }

  function openCredits() {
    var list = DATA.creditos.map(function (c) {
      return '<li><span class="c-n">' + c.n + '</span><span class="c-l">' + c.lic + '</span>' +
        '<span class="c-a">' + c.autor + '</span>' +
        '<a href="' + c.url + '" target="_blank" rel="noopener">Commons / Wikipedia ↗</a></li>';
    }).join('');
    openModal('Créditos y fuentes',
      '<p style="margin-bottom:14px">Fotografías del <b>Museo Aeronáutico Coronel (Av) Luis Hernán Paredes</b> obtenidas de Wikimedia Commons bajo licencias libres. Los datos históricos provienen de la enciclopedia libre.</p>' +
      '<ul class="credlist">' + list + '</ul>' +
      '<p class="modal__note">Proyecto demostrativo sin fines comerciales. Las imágenes conservan la autoría y licencia indicadas; si reutilizas el material, atribuye a sus autores.</p>');
  }

  /* ── aviso flotante ─────────────────────────────────────── */
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('is-on'); });
    setTimeout(function () {
      t.classList.remove('is-on');
      setTimeout(function () { t.remove(); }, 320);
    }, 2600);
  }

  function share() {
    var s = score();
    var txt = 'Hice ' + s + '/' + TOTAL + ' en el Quiz del Museo Aeronáutico de Maracay ✈️ ¿Te animas?';
    if (navigator.share) {
      navigator.share({ title: 'Quiz del Museo Aeronáutico', text: txt }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        toast('Resultado copiado al portapapeles');
      }, function () { toast(txt); });
    } else {
      toast(txt);
    }
  }

  /* ── récord en portada ──────────────────────────────────── */
  function paintBest() {
    if (state.best > 0) {
      var p = Math.round((state.best / TOTAL) * 100);
      el.bestLine.textContent = 'Tu mejor resultado: ' + state.best + ' / ' + TOTAL + ' · ' + p + '% de aciertos';
    } else {
      el.bestLine.textContent = '12 preguntas · puedes repetirlo las veces que quieras';
    }
  }

  /* ── eventos ────────────────────────────────────────────── */
  function bind() {
    $('#btnStart').addEventListener('click', startGame);
    $('#btnStartMap').addEventListener('click', openMap);
    $('#btnAgain').addEventListener('click', startGame);
    $('#btnShare').addEventListener('click', share);
    $('#btnMap').addEventListener('click', openMap);
    $('#btnCredits').addEventListener('click', openCredits);
    $('#btnCredits2').addEventListener('click', openCredits);
    $('#miniMap').addEventListener('click', openMap);
    $('#btnRestart').addEventListener('click', function () { startGame(); });
    $('#brandHome').addEventListener('click', function (e) {
      e.preventDefault();
      show(el.intro);
      paintBest();
    });
    el.prev.addEventListener('click', function () { go(-1); });
    el.next.addEventListener('click', function () { go(+1); });
    el.mediaZoom.addEventListener('click', function () {
      var q = Q[state.order[state.idx]];
      openLightbox(q.img.src, q.img.cap, DATA.meta.zonas[q.zona]);
    });
    el.modalClose.addEventListener('click', closeModal);
    el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });

    el.sound.addEventListener('click', function () {
      state.sound = !state.sound;
      el.sound.setAttribute('aria-pressed', String(state.sound));
      el.sound.querySelector('use').setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
      savePrefs();
      beep('nav');
    });

    $$('[data-kiosk]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var url = location.pathname + (KIOSK ? '' : '?kiosco=1');
        location.href = url;
      });
    });

    document.addEventListener('keydown', function (e) {
      if (el.modal.classList.contains('is-open')) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
        return;
      }
      if (!el.quiz.classList.contains('is-active')) {
        if (e.key === 'Enter' && el.intro.classList.contains('is-active')) { e.preventDefault(); startGame(); }
        return;
      }
      var k = e.key.toLowerCase();
      if (k === 'arrowright') { e.preventDefault(); go(+1); }
      else if (k === 'arrowleft') { e.preventDefault(); go(-1); }
      else if (k === 'enter') { e.preventDefault(); if (!el.next.disabled) go(+1); }
      else if (['1', '2', '3', '4'].indexOf(k) > -1) { pickByIndex(+k - 1); }
      else if (['a', 'b', 'c', 'd'].indexOf(k) > -1) { pickByIndex('abcd'.indexOf(k)); }
    });
  }

  function pickByIndex(pos) {
    var btn = $('.opt[data-pos="' + pos + '"]', el.options);
    if (btn && !btn.disabled) btn.click();
  }

  /* ── init ───────────────────────────────────────────────── */
  function init() {
    loadPrefs();
    el.hudTotal.textContent = TOTAL;
    el.sound.setAttribute('aria-pressed', String(state.sound));
    el.sound.querySelector('use').setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
    buildThumbs();
    buildRail();
    paintBest();
    bind();
    if (KIOSK) enableKiosk();
    show(el.intro);
    demoMode();
    window.__QUIZ_OK = true;   // el motor arrancó: lo comprueba el centinela del HTML
  }

  /* Modos de demostración (?auto=quiz | quiz-answered | result).
     Útiles para capturas de pantalla y para presentar el quiz en kiosco. */
  function demoMode() {
    var params = new URLSearchParams(location.search);
    var auto = params.get('auto');
    if (!auto) return;
    startGame();
    if (auto === 'quiz-answered') {
      answer(1);
    } else if (auto === 'result') {
      // simula una partida de 9/12 para revisar la pantalla de resultados
      state.answers = Q.map(function () { return null; });
      state.order.forEach(function (qi, i) {
        var q = Q[qi];
        state.answers[qi] = {
          picked: state.opts[qi].indexOf(q.correcta),
          ok: i % 4 !== 3,
          text: q.opciones[q.correcta]
        };
      });
      finish();
    }
    var modal = params.get('modal');
    if (modal === 'map') openMap();
    if (modal === 'credits') openCredits();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
