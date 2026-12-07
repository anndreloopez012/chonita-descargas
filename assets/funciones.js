'use strict';
// «Todo lo que hace Chonita»: el menú con forma de notch, el notch en vivo de la cabecera, el índice
// que sigue tu lectura y una demostración por función que se mueve sola solo mientras la ves.
(function () {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const M = window.Mascota;

  // ---------------- mascotas ----------------
  const nav = M.crear($('#mascota-nav'), { tamano: 'mini' });
  const pie = M.crear($('#mascota-pie'), { tamano: 'media', interactiva: true });
  const cierre = M.crear($('#mascota-cierre'), { tamano: 'media', interactiva: true });
  const notchMascota = M.crear($('#fx-notch-mascota'), { tamano: 'mini' });
  const miradas = [nav, pie, cierre];
  addEventListener('pointermove', (e) => {
    for (const m of miradas) {
      const c = m.contenedor.getBoundingClientRect();
      if (!c.width || c.bottom < 0 || c.top > innerHeight) continue;
      m.mirar((e.clientX - (c.left + c.width / 2)) / (innerWidth * 0.4), (e.clientY - (c.top + c.height / 2)) / (innerHeight * 0.4));
    }
  }, { passive: true });
  pie.estado('dormida');
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) setTimeout(() => { pie.estado('reposo'); pie.gesto('saludar'); }, 700);
    else pie.estado('dormida');
  }, { threshold: 0.6 }).observe($('#mascota-pie'));
  new IntersectionObserver(([e]) => { if (e.isIntersecting) cierre.gesto('saludar'); }, { threshold: 0.7 }).observe($('#mascota-cierre'));

  // ---------------- la isla (menú) ----------------
  const isla = $('#isla-nav');
  const botonIsla = $('.isla-boton', isla);
  const tocable = matchMedia('(hover: none)').matches;
  let cierreIsla = 0;
  let porMouse = false;
  function abrirIsla(si) {
    isla.classList.toggle('abierta', si);
    botonIsla.setAttribute('aria-expanded', String(si));
    if (si) nav.gesto('rebote');
  }
  if (!tocable) {
    isla.addEventListener('mouseenter', () => { clearTimeout(cierreIsla); porMouse = true; abrirIsla(true); });
    isla.addEventListener('mouseleave', () => { porMouse = false; cierreIsla = setTimeout(() => abrirIsla(false), 220); });
  }
  botonIsla.addEventListener('click', () => {
    if (porMouse && isla.classList.contains('abierta')) return;
    abrirIsla(!isla.classList.contains('abierta'));
  });
  isla.addEventListener('focusout', (e) => { if (!porMouse && !isla.contains(e.relatedTarget)) abrirIsla(false); });
  document.addEventListener('click', (e) => { if (!isla.contains(e.target)) abrirIsla(false); });
  $$('.isla-menu a').forEach((a) => a.addEventListener('click', () => abrirIsla(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirIsla(false); });

  // ---------------- aparecer al bajar ----------------
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visto');
      vigia.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.fx-detalles-lista > .revelar').forEach((n, i) => n.style.setProperty('--retraso', `${(i % 3) * 80}ms`));
  $$('.funcion > .escena').forEach((n) => n.style.setProperty('--retraso', '120ms'));
  $$('.revelar').forEach((n) => vigia.observe(n));

  // ---------------- el notch en vivo de la cabecera ----------------
  const fxNotch = $('#fx-notch');
  const fxTexto = $('#fx-notch-texto');
  const fxDer = $('#fx-notch-der');
  const fxPie = $('#fx-notch-pie');
  const ACTIVIDADES = [
    { t: 'Lista', estado: 'reposo', der: 'punto', c: 'var(--verde)', pie: 'Así se ve el notch mientras Chonita trabaja.' },
    { t: 'Escuchando…', estado: 'escuchando', der: 'ondas', c: 'var(--verde)', pie: 'Dices «Chonita…» y te escucha.', ancho: true },
    { t: '<em style="--c:var(--claude)">Claude</em> · escribiendo el resumen', estado: 'trabajando', der: 'punto', c: 'var(--claude)', pie: 'Qué hace cada IA, a la vista.', ancho: true },
    { t: '24:59', estado: 'trabajando', der: 'punto', c: 'var(--durazno)', reloj: true, pie: 'La cuenta regresiva se queda en el notch.' },
    { t: '<em style="--c:var(--rosa)">Grabando</em> · Reunión con el equipo', estado: 'escuchando', der: 'punto', c: 'var(--rosa)', pie: 'Graba, transcribe y resume tus reuniones.', ancho: true },
    { t: '<em style="--c:var(--rosa)">Sonido</em> · Spotify al 30 %', estado: 'listo', der: 'ondas', c: 'var(--rosa)', pie: 'El volumen de cada app, también por voz.', ancho: true },
    { t: '<em style="--c:var(--codex)">Correo</em> · 3 por responder', estado: 'listo', der: 'punto', c: 'var(--codex)', pie: 'Lo importante de tu correo, sin abrirlo.', ancho: true },
    { t: '<em style="--c:var(--agy)">Rutina</em> · pendientes del lunes', estado: 'hablando', der: 'punto', c: 'var(--agy)', pie: 'Tus rutinas se disparan solas.', ancho: true },
    { t: 'Hecho', estado: 'listo', der: 'punto', c: 'var(--verde)', pie: 'Y te dice cuando termina.' },
  ];
  let actividad = 0;
  let relojFx = 0;
  let segundos = 24 * 60 + 59;
  function pintarActividad(a) {
    fxNotch.classList.toggle('ancho', Boolean(a.ancho));
    fxTexto.classList.toggle('reloj', Boolean(a.reloj));
    fxTexto.innerHTML = a.t;
    fxDer.className = `fx-notch-der${a.der === 'ondas' ? ' ondas' : ''}`;
    fxDer.style.setProperty('--c', a.c);
    fxDer.innerHTML = a.der === 'ondas' ? '<i></i><i></i><i></i><i></i>' : '<i></i>';
    fxPie.textContent = a.pie;
    notchMascota.estado(a.estado);
  }
  function siguienteActividad() {
    actividad = (actividad + 1) % ACTIVIDADES.length;
    const a = ACTIVIDADES[actividad];
    fxTexto.classList.add('cambia');
    setTimeout(() => {
      pintarActividad(a);
      fxTexto.classList.remove('cambia');
      clearInterval(relojFx);
      if (a.reloj) {
        relojFx = setInterval(() => {
          segundos = Math.max(0, segundos - 1);
          fxTexto.textContent = `${String(Math.floor(segundos / 60)).padStart(2, '0')}:${String(segundos % 60).padStart(2, '0')}`;
        }, 1000);
      }
    }, 260);
  }
  let cicloFx = 0;
  function moverNotch(si) {
    clearInterval(cicloFx);
    if (!si) { clearInterval(relojFx); return; }
    cicloFx = setInterval(siguienteActividad, 2800);
  }
  pintarActividad(ACTIVIDADES[0]);
  if (reducido) {
    pintarActividad({ ...ACTIVIDADES[2] });
  } else {
    new IntersectionObserver(([e]) => moverNotch(e.isIntersecting && !document.hidden), { threshold: 0.3 }).observe(fxNotch);
  }
  const hora = () => { $('#fx-hora').textContent = new Date().toLocaleTimeString('es', { hour: 'numeric', minute: '2-digit' }); };
  hora();
  setInterval(hora, 30000);

  // ---------------- índice que sigue tu lectura ----------------
  const enlaces = $$('.fx-indice a');
  const grupos = enlaces.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const pista = $('.fx-indice-pista');
  let marcado = null;
  function marcar(id) {
    if (id === marcado) return;
    marcado = id;
    for (const a of enlaces) {
      const si = a.getAttribute('href') === `#${id}`;
      if (si) {
        a.setAttribute('aria-current', 'true');
        // En el teléfono el índice se desliza para que el grupo actual quede a la vista.
        const izq = a.offsetLeft - (pista.clientWidth - a.offsetWidth) / 2;
        pista.scrollTo({ left: izq, behavior: reducido ? 'auto' : 'smooth' });
      } else a.removeAttribute('aria-current');
    }
  }
  function revisarIndice() {
    const linea = innerHeight * 0.35;
    let actual = null;
    for (const g of grupos) if (g.getBoundingClientRect().top <= linea) actual = g.id;
    if (actual) marcar(actual);
    else { marcado = null; enlaces.forEach((a) => a.removeAttribute('aria-current')); }
  }
  let pendienteIndice = false;
  addEventListener('scroll', () => {
    if (pendienteIndice) return;
    pendienteIndice = true;
    requestAnimationFrame(() => { pendienteIndice = false; revisarIndice(); });
  }, { passive: true });
  revisarIndice();

  // ---------------- las escenas ----------------
  // Cada <li> del guion es un paso. La escena lleva .ya-N por cada paso alcanzado y data-paso con
  // el actual; el CSS decide qué entra, qué sale y qué se resalta. Se mueve solo mientras se ve.
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const leer = (t) => { const [m, s] = String(t).split(':').map(Number); return (m || 0) * 60 + (s || 0); };

  class Escena {
    constructor(fig) {
      this.fig = fig;
      this.pasos = $$('.guion li', fig);
      this.i = -1;
      this.reloj = 0;
      this.resto = 0;
      this.desde = 0;
      this.activa = false;
      this.cronos = [];
      this.tecleos = [];
      // la barra de avance, un segmento por paso
      const barra = document.createElement('div');
      barra.className = 'guion-barra';
      barra.setAttribute('aria-hidden', 'true');
      barra.innerHTML = this.pasos.map(() => '<i></i>').join('');
      $('.guion-caja', fig).prepend(barra);
      this.segmentos = $$('i', barra);
      // lo que se escribe solo guarda su texto completo
      this.teclean = $$('[data-teclea]', fig).map((n) => {
        const texto = n.textContent;
        n.innerHTML = '<span class="t-ya"></span><span class="t-falta"></span>';
        return { n, texto, paso: Number(n.dataset.teclea), ya: $('.t-ya', n), falta: $('.t-falta', n) };
      });
      this.relojes = $$('[data-reloj]', fig).map((n) => ({ n, inicio: leer(n.dataset.reloj), paso: Number(n.dataset.relojDesde || 0), sube: n.dataset.relojDir === 'sube' }));
      // mascotas dentro de la demo
      this.mascotas = $$('[data-mascota]', fig).map((n) => M.crear(n, { tamano: n.dataset.mascota }));
      this.limpiar();
    }

    limpiar() {
      clearTimeout(this.reloj);
      this.cronos.forEach(clearInterval);
      this.tecleos.forEach(clearInterval);
      this.cronos = [];
      this.tecleos = [];
      for (const c of [...this.fig.classList]) if (/^ya-\d+$/.test(c)) this.fig.classList.remove(c);
      delete this.fig.dataset.paso;
      this.i = -1;
      for (const t of this.teclean) { t.ya.textContent = ''; t.falta.textContent = t.texto; t.n.classList.remove('tecleando'); }
      for (const r of this.relojes) { r.actual = r.inicio; r.n.textContent = fmt(r.inicio); }
      this.pasos.forEach((li) => li.classList.remove('actual'));
      this.segmentos.forEach((s) => s.classList.remove('hecho', 'ahora'));
    }

    ir(i) {
      this.i = i;
      this.fig.dataset.paso = String(i);
      for (let k = 0; k <= i; k++) this.fig.classList.add(`ya-${k}`);
      this.pasos.forEach((li, k) => li.classList.toggle('actual', k === i));
      const ms = Number(this.pasos[i].dataset.ms) || 2800;
      this.segmentos.forEach((s, k) => {
        s.classList.toggle('hecho', k < i);
        s.classList.remove('ahora');
        if (k === i) { s.style.setProperty('--ms', `${ms}ms`); void s.offsetWidth; s.classList.add('ahora'); }
      });
      for (const t of this.teclean) if (t.paso === i) this.teclear(t);
      for (const r of this.relojes) if (r.paso === i) this.contar(r);
      this.alPaso(i);
      this.resto = ms;
      this.programar();
    }

    programar() {
      clearTimeout(this.reloj);
      if (!this.activa) return;
      this.desde = performance.now();
      this.reloj = setTimeout(() => this.siguiente(), this.resto);
    }

    siguiente() {
      if (this.i + 1 < this.pasos.length) { this.ir(this.i + 1); return; }
      // vuelve a empezar con un fundido corto
      this.fig.classList.add('reinicia');
      this.reloj = setTimeout(() => {
        this.limpiar();
        this.fig.classList.remove('reinicia');
        requestAnimationFrame(() => requestAnimationFrame(() => { if (this.activa) this.ir(0); }));
      }, 420);
    }

    teclear(t) {
      let k = 0;
      t.n.classList.add('tecleando');
      const id = setInterval(() => {
        k += 1;
        t.ya.textContent = t.texto.slice(0, k);
        t.falta.textContent = t.texto.slice(k);
        if (k >= t.texto.length) { clearInterval(id); setTimeout(() => t.n.classList.remove('tecleando'), 600); }
      }, Math.max(18, Math.min(42, 1400 / t.texto.length)));
      this.tecleos.push(id);
    }

    contar(r) {
      const id = setInterval(() => {
        if (!this.activa) return;
        r.actual = r.sube ? r.actual + 1 : Math.max(0, r.actual - 1);
        r.n.textContent = fmt(r.actual);
      }, 1000);
      this.cronos.push(id);
    }

    alPaso(i) {
      const demo = this.fig.dataset.demo;
      const [a, b] = this.mascotas;
      if (demo === 'formas') {
        if (i === 1) a && a.gesto('rebote');
        if (i === 3) { b && b.estado('reposo'); b && b.gesto('saludar'); }
      } else if (demo === 'personajes') {
        if (i === 0 || i === 6) a && a.gesto('saludar');
      } else if (demo === 'manos') {
        a && a.estado(['escuchando', 'trabajando', 'pensando', 'hablando'][i] || 'reposo');
      } else if (demo === 'extras') {
        a && a.estado(i >= 2 ? 'trabajando' : i === 1 ? 'listo' : 'reposo');
      } else if (demo === 'movil') {
        if (i === 1) a && a.estado('listo');
        if (i === 0) a && a.estado('reposo');
      }
    }

    encender() {
      if (this.activa) return;
      this.activa = true;
      this.fig.classList.add('activa');
      if (this.i < 0) {
        // un cuadro sin pasos y luego el primero, para que las entradas se vean
        requestAnimationFrame(() => requestAnimationFrame(() => { if (this.activa && this.i < 0) this.ir(0); }));
      } else this.programar();
    }

    apagar() {
      if (!this.activa) return;
      this.activa = false;
      this.fig.classList.remove('activa');
      clearTimeout(this.reloj);
      this.resto = Math.max(400, this.resto - (performance.now() - this.desde));
    }

    // Sin movimiento: el estado final quieto y todos los pasos como lista.
    quieta() {
      this.fig.classList.add('quieta');
      const ultimo = this.pasos.length - 1;
      this.fig.dataset.paso = String(ultimo);
      for (let k = 0; k <= ultimo; k++) this.fig.classList.add(`ya-${k}`);
      for (const t of this.teclean) { t.ya.textContent = t.texto; t.falta.textContent = ''; }
      this.pasos.forEach((li) => li.classList.add('actual'));
    }
  }

  const escenas = $$('.escena').map((f) => new Escena(f));
  if (reducido) {
    escenas.forEach((e) => e.quieta());
  } else {
    const porFigura = new Map(escenas.map((e) => [e.fig, e]));
    const vista = new IntersectionObserver((entradas) => {
      for (const en of entradas) {
        const e = porFigura.get(en.target);
        if (en.isIntersecting && !document.hidden) e.encender();
        else e.apagar();
      }
    }, { threshold: 0.45 });
    escenas.forEach((e) => vista.observe(e.fig));
    document.addEventListener('visibilitychange', () => {
      for (const e of escenas) {
        if (document.hidden) e.apagar();
        else {
          const r = e.fig.getBoundingClientRect();
          if (r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25) e.encender();
        }
      }
      if (document.hidden) moverNotch(false);
      else if (fxNotch.getBoundingClientRect().bottom > 0) moverNotch(true);
    });
  }
})();
