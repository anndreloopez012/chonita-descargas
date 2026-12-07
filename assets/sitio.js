'use strict';
// La landing de Chonita: mascotas vivas, el menú con forma de notch, descargas al día y la demo.
(function () {
  const REPO = 'anndreloopez012/chonita-descargas';
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esperar = (ms) => new Promise((ok) => setTimeout(ok, reducido ? Math.min(ms, 30) : ms));

  // ---------------- mascotas ----------------
  const M = window.Mascota;
  const portada = M.crear($('#mascota-portada'), { tamano: 'grande', interactiva: true });
  const nav = M.crear($('#mascota-nav'), { tamano: 'mini' });
  const pie = M.crear($('#mascota-pie'), { tamano: 'media', interactiva: true });
  const confirma = M.crear($('#mascota-confirma'), { tamano: 'media' });
  pie.estado('dormida');
  confirma.estado('escuchando');
  setTimeout(() => portada.gesto('saludar'), 1300);

  // La mirada sigue al mouse (o al dedo) desde donde está cada una.
  const miradas = [portada, nav, pie, confirma];
  function mirarHacia(x, y) {
    for (const m of miradas) {
      const c = m.contenedor.getBoundingClientRect();
      if (!c.width) continue;
      const dx = (x - (c.left + c.width / 2)) / (innerWidth * 0.4);
      const dy = (y - (c.top + c.height / 2)) / (innerHeight * 0.4);
      m.mirar(dx, dy);
    }
  }
  addEventListener('pointermove', (e) => mirarHacia(e.clientX, e.clientY), { passive: true });

  // El pie se despierta cuando llegas.
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) setTimeout(() => { pie.estado('reposo'); pie.gesto('saludar'); }, 700);
    else pie.estado('dormida');
  }, { threshold: 0.6 }).observe($('#mascota-pie'));

  // ---------------- la isla (menú) ----------------
  const isla = $('#isla-nav');
  const botonIsla = $('.isla-boton', isla);
  const tocable = matchMedia('(hover: none)').matches;
  let cierre = 0;
  function abrirIsla(si) {
    isla.classList.toggle('abierta', si);
    botonIsla.setAttribute('aria-expanded', String(si));
    if (si) nav.gesto('rebote');
  }
  let porMouse = false;
  if (!tocable) {
    isla.addEventListener('mouseenter', () => { clearTimeout(cierre); porMouse = true; abrirIsla(true); });
    isla.addEventListener('mouseleave', () => { porMouse = false; cierre = setTimeout(() => abrirIsla(false), 220); });
  }
  // Con el mouse encima ya está abierta: el clic no la cierra. Con el dedo o el teclado, alterna.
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
  // Los hermanos aparecen en cascada.
  for (const grupo of $$('.tres, .bento, .lista-poderes, .garantias, .planes, .plataformas, .instalar, .acordeon, .movil-lista')) {
    $$(':scope > .revelar', grupo).forEach((n, i) => n.style.setProperty('--retraso', `${Math.min(i, 8) * 70}ms`));
  }
  $$('.revelar').forEach((n) => vigia.observe(n));

  // ---------------- el bento se mueve un momento ----------------
  // Cada caja hace su animación al entrar en pantalla (en cascada) y otra vez al pasar el mouse.
  if (!reducido) {
    const animar = (caja, retraso = 0) => {
      if (caja.dataset.animando) return;
      caja.dataset.animando = '1';
      setTimeout(() => {
        caja.classList.remove('anima');
        void caja.offsetWidth;
        caja.classList.add('anima');
        setTimeout(() => { caja.classList.remove('anima'); delete caja.dataset.animando; }, 2900);
      }, retraso);
    };
    const cajas = $$('.bento .caja');
    const vigiaBento = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        vigiaBento.unobserve(e.target);
        animar(e.target, 450 + (cajas.indexOf(e.target) % 3) * 140);
      }
    }, { threshold: 0.6 });
    cajas.forEach((c) => { vigiaBento.observe(c); c.addEventListener('mouseenter', () => animar(c)); });
  }

  // ---------------- personajes ----------------
  // Chonita es el dibujo vivo de siempre; los demás, tiras de pixel-art: 6 cuadros de reposo y 4 de saludo.
  const REPOSO = [280, 110, 110, 140, 140, 320];
  const SALUDO = [140, 140, 140, 280];
  const CUADROS = 10;
  const elencoChonita = M.crear($('#elenco-chonita'), { tamano: 'grande', interactiva: true });
  M.crear($('#actor-chonita'), { tamano: 'mini' });
  miradas.push(elencoChonita);
  const sprite = $('#elenco-sprite');
  const actores = $$('.actor');
  let actor = 'chonita';
  let cola = [];
  let reloj = 0;
  let elencoVisible = false;

  function cuadro(i) { sprite.style.backgroundPosition = `${(i / (CUADROS - 1)) * 100}% 0`; }
  function seguir() {
    clearTimeout(reloj);
    if (actor === 'chonita' || !elencoVisible || document.hidden) return;
    if (reducido) { cuadro(0); return; }
    if (!cola.length) cola = REPOSO.map((ms, i) => [i, ms]);
    const [i, ms] = cola.shift();
    cuadro(i);
    reloj = setTimeout(seguir, ms);
  }
  function elegirActor(boton) {
    const id = boton.dataset.actor;
    actores.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
    $('#elenco-nombre').textContent = $('.actor-nombre', boton).textContent;
    $('#elenco-credito').textContent = boton.dataset.credito || '';
    $('.elenco').style.setProperty('--acento', boton.style.getPropertyValue('--acento'));
    actor = id;
    const esChonita = id === 'chonita';
    $('#elenco-chonita').hidden = esChonita ? false : true;
    sprite.hidden = esChonita;
    if (esChonita) {
      clearTimeout(reloj);
      elencoChonita.gesto('saludar');
      return;
    }
    sprite.style.backgroundImage = `url("assets/personajes/${id}.webp")`;
    // Saluda dos veces al llegar y vuelve al reposo.
    cola = reducido ? [] : [...SALUDO, ...SALUDO].map((ms, i) => [6 + (i % 4), ms]);
    sprite.classList.remove('llega');
    void sprite.offsetWidth;
    sprite.classList.add('llega');
    seguir();
  }
  actores.forEach((b) => b.addEventListener('click', () => elegirActor(b)));
  sprite.addEventListener('click', () => { if (actor !== 'chonita' && !reducido) { cola = SALUDO.map((ms, i) => [6 + i, ms]); seguir(); } });
  new IntersectionObserver(([e]) => { elencoVisible = e.isIntersecting; seguir(); }, { threshold: 0.2 }).observe($('.elenco-escenario'));
  document.addEventListener('visibilitychange', seguir);

  // ---------------- qué equipo tienes ----------------
  const ua = navigator.userAgent || '';
  function archLinux() { return /aarch64|arm64|armv8|armv9/i.test(ua) ? 'linux-arm64' : 'linux-x64'; }
  function detectar() {
    const plataforma = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    // Los teléfonos no instalan la app de escritorio: se quedan con lo de siempre.
    if (/Android|iPhone|iPad|iPod/i.test(ua) || /Android|iOS/i.test(plataforma)) return '';
    if (/Win/i.test(plataforma) || /Windows/i.test(ua)) return 'win';
    if (/Mac/i.test(plataforma) || /Macintosh/i.test(ua)) {
      // El navegador no dice el chip; la tarjeta gráfica a veces sí («Intel», «AMD»).
      try {
        const gl = document.createElement('canvas').getContext('webgl');
        const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
        const tarjeta = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
        if (/Intel|AMD|Radeon/i.test(tarjeta)) return 'mac-x64';
      } catch { /* sin WebGL: se queda en chip de Apple */ }
      return 'mac-arm64';
    }
    if (/Linux|X11|CrOS/i.test(plataforma) || /Linux|X11/i.test(ua)) return archLinux();
    return '';
  }

  const NOMBRES = {
    'mac-arm64': { titulo: 'Descargar para Mac', corto: 'Para Mac', detalle: 'chip de Apple', ico: 'mac' },
    'mac-x64': { titulo: 'Descargar para Mac', corto: 'Para Mac', detalle: 'con Intel', ico: 'mac' },
    win: { titulo: 'Descargar para Windows', corto: 'Para Windows', detalle: '10 y 11', ico: 'win' },
    'linux-x64-deb': { titulo: 'Descargar para Linux', corto: 'Paquete .deb', detalle: '.deb · Debian y Ubuntu', ico: 'linux' },
    'linux-arm64-deb': { titulo: 'Descargar para Linux', corto: 'Paquete .deb', detalle: '.deb ARM · Debian y Ubuntu', ico: 'linux' },
    'linux-x64': { titulo: 'Descargar para Linux', corto: 'AppImage', detalle: 'x64 · cualquier distribución', ico: 'linux' },
    'linux-arm64': { titulo: 'Descargar para Linux', corto: 'AppImage', detalle: 'ARM · cualquier distribución', ico: 'linux' },
  };
  const ICONOS = {
    mac: '<path d="M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V16H4z"/><path d="M10 5h4v1.2a.8.8 0 0 1-.8.8h-2.4a.8.8 0 0 1-.8-.8z" class="relleno"/><path d="M2 17h20l-1 2H3z"/>',
    win: '<path d="M3 5.5 10.5 4.4v7.1H3zM12 4.2 21 3v8.5h-9zM3 13h7.5v7.1L3 19zM12 13h9v8l-9-1.2z" class="relleno"/>',
    linux: '<rect x="3" y="4.5" width="18" height="14" rx="2"/><path d="m7 9.5 3 2.5-3 2.5M12 15h5"/>',
  };
  // Tamaños de la versión que trae la página (megas), mientras llega la última.
  const RESPALDO = { 'mac-arm64': 129, 'mac-x64': 136, win: 122, 'linux-x64': 124, 'linux-x64-deb': 98, 'linux-arm64': 125, 'linux-arm64-deb': 94 };

  let equipo = detectar();
  let archivos = {};

  function pintarEquipo() {
    const familia = equipo.startsWith('linux') ? 'linux' : equipo;
    $$('.plataforma').forEach((p) => p.classList.toggle('sugerida', p.dataset.plataforma === (familia || 'mac-arm64')));
    $$('.arq').forEach((a) => a.classList.toggle('sugerida', a.dataset.arq === equipo));
    // Las órdenes de Linux llevan el archivo de tu arquitectura.
    const arm = equipo === 'linux-arm64';
    $$('[data-nombre]').forEach((n) => {
      n.dataset.nombre = n.dataset.nombre.replace(arm ? 'linux-x64' : 'linux-arm64', arm ? 'linux-arm64' : 'linux-x64');
    });
    pintarPortada();
  }

  // Botones de la portada: el de tu equipo primero y, al lado, la otra opción que más te sirve.
  function pintarPortada() {
    const principal = equipo.startsWith('linux') ? `${equipo}-deb` : (equipo || 'mac-arm64');
    const otra = equipo.startsWith('linux') ? equipo : principal === 'win' ? 'mac-arm64' : 'win';
    const p = $('#descarga-principal');
    const s = $('#descarga-secundaria');
    p.dataset.descarga = principal;
    s.dataset.descarga = otra;
    $('.ico', p).innerHTML = ICONOS[NOMBRES[principal].ico];
    $('.ico', s).innerHTML = ICONOS[NOMBRES[otra].ico];
    $('#principal-titulo').textContent = NOMBRES[principal].titulo;
    $('#principal-detalle').innerHTML = `${NOMBRES[principal].detalle} · <span data-tam="${principal}"></span>`;
    $('#secundaria-titulo').textContent = NOMBRES[otra].corto;
    $('#secundaria-detalle').innerHTML = `${NOMBRES[otra].detalle} · <span data-tam="${otra}"></span>`;
    aplicar();
  }

  // ---------------- descargas al día ----------------
  const tam = (b) => `${Math.round(b / 1048576)} MB`;
  const FALLA = `https://github.com/${REPO}/releases/latest`;
  function aplicar(version, fecha) {
    for (const a of $$('[data-descarga]')) {
      const x = archivos[a.dataset.descarga];
      a.href = x ? x.url : FALLA;
    }
    for (const n of $$('[data-tam]')) {
      const x = archivos[n.dataset.tam];
      n.textContent = x ? tam(x.tam) : '';
    }
    for (const n of $$('[data-nombre]')) {
      const x = archivos[n.dataset.nombre];
      if (x && x.nombre) n.textContent = x.nombre;
    }
    if (version) $$('[data-version]').forEach((n) => { n.textContent = version; });
    if (fecha) $$('[data-fecha]').forEach((n) => { n.textContent = ` · ${fecha}`; });
  }
  // Primero, los enlaces de la versión que trae la página.
  for (const a of $$('.plataformas [data-descarga]')) {
    const clave = a.dataset.descarga;
    archivos[clave] = { url: a.href, tam: RESPALDO[clave] * 1048576, nombre: decodeURIComponent(a.href.split('/').pop()) };
  }
  pintarEquipo();

  // Chrome dice la arquitectura de verdad; si es ARM, se cambia a la de ARM.
  if (equipo === 'linux-x64' && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['architecture'])
      .then((d) => { if (/arm/i.test(d.architecture || '')) { equipo = 'linux-arm64'; pintarEquipo(); } })
      .catch(() => {});
  }

  // Cada archivo de la versión, por su nombre.
  function claveDe(nombre) {
    if (/arm64\.dmg$/i.test(nombre)) return 'mac-arm64';
    if (/(x64|intel)\.dmg$/i.test(nombre)) return 'mac-x64';
    if (/\.exe$/i.test(nombre)) return 'win';
    if (/(amd64|x86_64|x64)\.deb$/i.test(nombre)) return 'linux-x64-deb';
    if (/(arm64|aarch64)\.deb$/i.test(nombre)) return 'linux-arm64-deb';
    if (/(x86_64|amd64|x64)\.AppImage$/i.test(nombre)) return 'linux-x64';
    if (/(arm64|aarch64)\.AppImage$/i.test(nombre)) return 'linux-arm64';
    return '';
  }

  function novedades(texto, version) {
    const lineas = String(texto || '').split('\n').map((l) => l.trim()).filter((l) => /^[-*] /.test(l));
    if (!lineas.length) return;
    const lista = $('#novedades-lista');
    lista.textContent = '';
    for (const l of lineas.slice(0, 6)) {
      const li = document.createElement('li');
      // Solo **negritas**; el resto va como texto.
      const partes = l.slice(2).split(/\*\*(.+?)\*\*/);
      partes.forEach((p, i) => {
        if (i % 2) { const b = document.createElement('b'); b.textContent = p; li.append(b); }
        else li.append(document.createTextNode(p.replace(/https?:\/\/\S+/g, (u) => u.replace(/^https?:\/\//, ''))));
      });
      lista.append(li);
    }
    $('#novedades-version').textContent = version;
  }

  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((rel) => {
      const nuevos = {};
      for (const a of rel.assets || []) {
        const clave = claveDe(a.name || '');
        if (clave) nuevos[clave] = { url: a.browser_download_url, tam: a.size, nombre: a.name };
      }
      if (!Object.keys(nuevos).length) return;
      archivos = nuevos;
      const version = String(rel.tag_name || '').replace(/^v/, '');
      const fecha = rel.published_at ? new Date(rel.published_at).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      aplicar(version, fecha);
      // Las novedades de la 3.2 ya vienen escritas en la página, con el aviso de que todavía no se publica.
      // Al publicarse la 3.2 el aviso se va solo; las de una versión más nueva salen de la publicación.
      const avisoPendiente = $('#novedades-pendiente');
      if (avisoPendiente && version && !/^3\.[01](\.|$)/.test(version)) avisoPendiente.hidden = true;
      if (version && !/^3\.[12](\.|$)/.test(version)) novedades(rel.body, version);
    })
    .catch(() => { /* se quedan los enlaces de la versión que trae la página */ });

  // ---------------- la demo ----------------
  const islaDemo = $('#demo-isla');
  const mini = M.crear($('#demo-mini'), { tamano: 'mini' });
  const grande = M.crear($('#demo-grande'), { tamano: 'media' });
  const chat = $('#demo-chat');
  const escribe = $('#demo-escribe');
  const estado = $('#demo-estado');
  const titulo = $('#demo-titulo');
  const sub = $('#demo-sub');
  const pasos = $$('.demo-pasos button');

  const IA = {
    instante: { nombre: 'al instante · sin gastar plan', c: 'var(--verde)' },
    claude: { nombre: 'Claude', c: 'var(--claude)' },
  };
  const ESCENAS = [
    {
      pide: '¿Qué tengo hoy?',
      ia: IA.instante,
      trabajo: 'Revisando tu calendario',
      responde: 'Tres cosas: la clase de las 9, la reunión con el equipo a las 11:30 y pagar la luz antes de las 6.',
    },
    {
      pide: 'Resume mis correos sin leer',
      ia: IA.claude,
      trabajo: 'Leyendo 12 correos',
      responde: 'Son 12. Dos importan: Luis espera tu firma en el contrato y Ana pregunta por la reunión del jueves. ¿Le respondo a Ana?',
      botones: ['Ahora no', 'Responder'],
    },
    {
      pide: 'Pon un temporizador de 25 minutos',
      ia: IA.instante,
      trabajo: 'Poniendo el temporizador',
      responde: 'Listo, 25 minutos. Te aviso al terminar.',
      reloj: true,
    },
    {
      pide: 'Pregunta a las tres cómo explicar qué es un agente',
      ia: null,
      trabajo: 'Preguntando a las tres',
      tres: [
        ['Claude', 'var(--claude)', 'Un asistente que no solo responde: hace los pasos por ti.'],
        ['ChatGPT', 'var(--codex)', 'Una IA con manos: entiende, decide y actúa.'],
        ['Google', 'var(--agy)', 'Como un practicante que usa tus herramientas.'],
      ],
    },
  ];

  let turno = 0;
  let actual = 0;
  let enPantalla = false;
  let pausada = false;
  const vigente = (t) => t === turno;

  function ponerEstado(texto, clase = '') {
    estado.textContent = texto;
    estado.className = `di-estado ${clase}`.trim();
  }
  function mensaje(clase, html) {
    const n = document.createElement('div');
    n.className = `msj ${clase}`;
    n.innerHTML = html;
    chat.append(n);
    while (chat.children.length > 4) chat.firstElementChild.remove();
    return n;
  }
  async function teclear(texto, t) {
    escribe.textContent = '';
    for (const ch of texto) {
      if (!vigente(t)) return false;
      escribe.textContent += ch;
      await esperar(38 + Math.random() * 40);
    }
    return true;
  }

  async function reproducir(i) {
    const t = ++turno;
    actual = i;
    const e = ESCENAS[i];
    pasos.forEach((b, k) => {
      b.setAttribute('aria-selected', String(k === i));
      // reinicia la barra de progreso
      const barra = $('i', b);
      barra.style.animation = 'none';
      void barra.offsetWidth;
      barra.style.animation = '';
    });
    // cerrada, como al principio
    islaDemo.classList.remove('abierta');
    chat.textContent = '';
    escribe.textContent = '';
    mini.estado('reposo');
    grande.estado('reposo');
    ponerEstado('Lista');
    titulo.textContent = '¿En qué te ayudo?';
    sub.textContent = 'Claude, ChatGPT y Google conectados';
    await esperar(900);
    if (!vigente(t)) return;
    // pasas el mouse por el notch
    islaDemo.classList.add('abierta');
    grande.gesto('rebote');
    await esperar(800);
    if (!vigente(t) || !(await teclear(e.pide, t))) return;
    await esperar(350);
    if (!vigente(t)) return;
    escribe.textContent = '';
    mensaje('tu', esc(e.pide));
    grande.estado('pensando');
    titulo.textContent = 'Pensando…';
    sub.textContent = !e.ia ? 'con Claude, ChatGPT y Google' : e.ia === IA.instante ? 'al instante · sin gastar plan' : `con ${e.ia.nombre}`;
    await esperar(1100);
    if (!vigente(t)) return;
    grande.estado('trabajando');
    titulo.textContent = e.trabajo;
    await esperar(1300);
    if (!vigente(t)) return;
    grande.estado('hablando');
    titulo.textContent = 'Listo';
    if (e.tres) {
      const n = document.createElement('div');
      n.className = 'tres-mini';
      n.innerHTML = e.tres.map(([nombre, c, texto]) => `<div style="--c:${c}"><b>${nombre}</b>${esc(texto)}</div>`).join('');
      chat.append(n);
    } else {
      const m = mensaje('ella', `<span class="por" style="--c:${e.ia.c}">${e.ia.nombre}</span><span class="txt"></span>`);
      const txt = $('.txt', m);
      for (const palabra of e.responde.split(' ')) {
        if (!vigente(t)) return;
        txt.textContent += (txt.textContent ? ' ' : '') + palabra;
        await esperar(55);
      }
      if (e.botones) {
        const b = document.createElement('div');
        b.className = 'msj-botones';
        b.innerHTML = `<span>${e.botones[0]}</span><span class="si">${e.botones[1]}</span>`;
        m.append(b);
      }
    }
    await esperar(500);
    if (!vigente(t)) return;
    grande.estado('listo');
    await esperar(e.reloj ? 1600 : 2600);
    if (!vigente(t)) return;
    // se cierra sola; con temporizador, la cuenta regresiva queda en el notch
    islaDemo.classList.remove('abierta');
    mini.estado(e.reloj ? 'trabajando' : 'listo');
    if (e.reloj) {
      let s = 25 * 60;
      ponerEstado('25:00', 'reloj');
      for (let k = 0; k < 4; k++) {
        await esperar(1000);
        if (!vigente(t)) return;
        s -= 1;
        ponerEstado(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, 'reloj');
      }
    } else {
      ponerEstado('Hecho');
      await esperar(1800);
    }
    if (!vigente(t)) return;
    siguiente(t);
  }
  function siguiente(t) {
    if (!vigente(t)) return;
    if (!enPantalla || pausada) { pendiente = true; return; }
    reproducir((actual + 1) % ESCENAS.length);
  }
  let pendiente = false;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  pasos.forEach((b, i) => b.addEventListener('click', () => reproducir(i)));
  // La duración de la barra se aproxima a la de cada escena.
  pasos.forEach((b, i) => b.style.setProperty('--duracion', ['10s', '12s', '13s', '9s'][i]));

  new IntersectionObserver(([e]) => {
    enPantalla = e.isIntersecting;
    if (enPantalla && turno === 0) reproducir(0);
    else if (enPantalla && pendiente) { pendiente = false; reproducir((actual + 1) % ESCENAS.length); }
  }, { threshold: 0.35 }).observe($('#pantalla'));
  document.addEventListener('visibilitychange', () => {
    pausada = document.hidden;
    if (!pausada && pendiente && enPantalla) { pendiente = false; reproducir((actual + 1) % ESCENAS.length); }
  });

  // La hora de la barra del Mac de la demo.
  const hora = () => { $('#demo-hora').textContent = new Date().toLocaleTimeString('es', { hour: 'numeric', minute: '2-digit' }); };
  hora();
  setInterval(hora, 30000);
})();
