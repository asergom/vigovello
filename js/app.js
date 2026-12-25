(function () {
  'use strict';

  const C = window.CONFIG;
  const I = window.I18N;
  const t = (...a) => I.t(...a);
  const $ = (id) => document.getElementById(id);
  const SIN_UBICAR = 'Vigo (sin ubicar)';   // nombre en data/fotos.json de las fotos sin lugar conocido
  const ancho = window.matchMedia('(min-width: 761px)');

  let fotos = [];           // todas las fotos
  let lugares = new Map();  // clave "lat,lng" -> { lat, lng, nombre, fotos[] }
  let pines = [];           // fotos sobre el mapa, una por lugar
  let epoca = '';           // '' (todas), 'antes', una década (1900, 1910…) o 'sin' (sin fecha)
  let lugarAbierto = null;  // clave del lugar abierto en el panel
  let fotosVisor = [];      // fotos que recorre el visor
  let indiceVisor = 0;

  // ---------- Utilidades ----------
  const clave = (lat, lng) => lat.toFixed(5) + ',' + lng.toFixed(5);
  const sinConfirmar = (f) => f.ubicacion === 'sin_confirmar';
  const epocaDe = (f) => (!f.anio ? 'sin' : f.anio < 1900 ? 'antes' : String(Math.floor(f.anio / 10) * 10));
  const nombreLugar = (l) => (l.nombre ? I.lugar(l.nombre) : t('lugar_sin_nombre'));

  // Textos de una foto en el idioma actual (con el español como respaldo)
  function txt(f) {
    const x = (f.textos && (f.textos[I.idioma] || f.textos.es)) || {};
    return { titulo: x.titulo || f.titulo || t('sin_titulo'), descripcion: x.descripcion ?? f.descripcion ?? '' };
  }

  function textoFecha(f) {
    if (f.fecha_estimada) return t('cerca_de') + ' ' + f.anio + '*';   // la proponemos nosotros, no el archivo
    if (f.anio) return (f.aproximada ? t('hacia') + ' ' : '') + f.anio;
    return t('sin_fecha');
  }

  function escapar(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // Iconos propios, dibujados al principio de index.html
  const icono = (n) => '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>';

  // En la dirección solo se guarda el lugar o la foto abierta
  function enlace(h) {
    try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) {}
  }

  // La imagen se carga directamente desde la web donde está alojada; aquí no se guarda nada.
  // Si la versión reducida falla, se prueba con el archivo original antes de rendirse.
  function ponerImagen(caja, f, grande, alFallar) {
    const fuentes = [...new Set((grande ? [f.imagen, f.miniatura, f.original] : [f.miniatura, f.imagen, f.original]).filter(Boolean))];
    const img = document.createElement('img');
    img.alt = txt(f).titulo;
    img.referrerPolicy = 'no-referrer';
    if (!grande) img.loading = 'lazy';
    img.onerror = () => {
      if (fuentes.length) { img.src = fuentes.shift(); return; }
      if (alFallar) { img.remove(); alFallar(); return; }
      const d = document.createElement('div');
      d.className = 'sin-imagen';
      d.textContent = t('no_carga') + '. ' + t('no_carga_det') + '.';
      img.replaceWith(d);
    };
    caja.prepend(img);
    if (fuentes.length) img.src = fuentes.shift(); else img.onerror();
    return img;
  }

  // Aviso breve, abajo; se quita solo
  let relojAviso = 0;
  function avisar(texto) {
    clearTimeout(relojAviso);
    $('aviso').textContent = texto;
    $('aviso').hidden = false;
    relojAviso = setTimeout(() => { $('aviso').hidden = true; }, 6000);
  }

  // ---------- Cerca de mí ----------
  // La posición solo se usa para mover el mapa: no se guarda ni se envía.
  let botonCerca = null, marcaYo = null;
  function crearBotonCerca() {
    const caja = document.createElement('div');
    caja.className = 'maplibregl-ctrl maplibregl-ctrl-group';
    botonCerca = document.createElement('button');
    botonCerca.type = 'button';
    botonCerca.className = 'boton-cerca';
    botonCerca.innerHTML = icono('cerca');
    botonCerca.addEventListener('click', irCerca);
    caja.appendChild(botonCerca);
    return caja;
  }
  function irCerca() {
    if (!navigator.geolocation) { avisar(t('cerca_error')); return; }
    botonCerca.disabled = true;
    navigator.geolocation.getCurrentPosition((p) => {
      botonCerca.disabled = false;
      const aqui = new maplibregl.LngLat(p.coords.longitude, p.coords.latitude);
      if (aqui.distanceTo(new maplibregl.LngLat(C.centro[1], C.centro[0])) > 25000) { avisar(t('cerca_lejos')); return; }
      if (!marcaYo) {
        const el = document.createElement('div');
        el.className = 'marca-yo';
        marcaYo = new maplibregl.Marker({ element: el }).setLngLat(aqui).addTo(mapa);
      }
      marcaYo.setLngLat(aqui);
      marcaYo.getElement().title = t('cerca_aqui');
      cerrarPanel();
      mapa.easeTo({ center: aqui, zoom: Math.max(mapa.getZoom(), 15.5) });
    }, () => { botonCerca.disabled = false; avisar(t('cerca_error')); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 });
  }

  // ---------- Mapa ----------
  let mapa = null;
  const estiloListo = fetch(C.mapaEstilo).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  try {
    mapa = new maplibregl.Map({
      container: 'mapa',
      style: { version: 8, sources: {}, layers: [{ id: 'fondo', type: 'background', paint: { 'background-color': '#b9d8de' } }] },
      center: [C.centro[1], C.centro[0]],
      zoom: C.zoom - 1,              // MapLibre cuenta un nivel menos que Leaflet
      minZoom: C.zoomMin - 2, maxZoom: C.zoomMax - 1,
      attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false
    });
    mapa.touchZoomRotate.disableRotation();
    mapa.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    mapa.addControl({ onAdd: crearBotonCerca, onRemove() {} }, 'bottom-right');
    if (ancho.matches) {
      mapa.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
      document.querySelector('.maplibregl-ctrl-zoom-in').innerHTML = icono('mas');
      document.querySelector('.maplibregl-ctrl-zoom-out').innerHTML = icono('menos');
    }
    estiloListo
      .then((e) => mapa.setStyle(VVMapa.estilo(e, I.idioma), { diff: false }))
      .catch((e) => console.error('Error cargando el mapa base', e));
    // En pantallas pequeñas los créditos del mapa se pliegan en su botón a los 5 segundos
    if (!ancho.matches) setTimeout(() => {
      const c = document.querySelector('.maplibregl-ctrl-attrib');
      if (c) { c.classList.remove('maplibregl-compact-show'); c.removeAttribute('open'); }
    }, 5000);
    mapa.on('zoom', repartir);
    mapa.on('click', marcarPropuesta);
  } catch (e) {
    console.error(e);
    $('mapa').innerHTML = '<p class="mapa-aviso">' + escapar(t('sin_mapa')) + '</p>';
  }

  // ---------- Textos fijos de la página ----------
  function aplicarTextos() {
    document.documentElement.lang = I.idioma;
    document.title = t('titulo_pagina');
    $('buscar-texto').placeholder = t('buscar_pista');
    $('buscar-texto').setAttribute('aria-label', t('buscar'));
    if (botonCerca) { botonCerca.title = t('cerca'); botonCerca.setAttribute('aria-label', t('cerca')); }
    document.querySelector('meta[name="description"]').content = t('meta_desc');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $('acerca-cuerpo').innerHTML = t('acerca_html');
    $('enlace-repo').href = C.repo;
    $('idioma-nombre').textContent = I.idiomas.find((l) => l.code === I.idioma).nombre;
  }
  I.idiomas.forEach((l) => {
    const o = new Option(l.nombre, l.code);
    o.lang = l.code;
    $('sel-idioma').add(o);
  });
  $('sel-idioma').value = I.idioma;
  $('sel-idioma').addEventListener('change', (e) => I.cambiar(e.target.value));

  I.alCambiar(() => {
    aplicarTextos();
    pintar();
    if (mapa && mapa.isStyleLoaded()) VVMapa.idioma(mapa, I.idioma);
    if (lugarAbierto && lugares.has(lugarAbierto)) abrirLugar(lugarAbierto, true);
    if (propuesta) $('propuesta-texto').textContent = propuesta.latlng ? t('prop_marcado') : t('prop_clic', txt(propuesta.foto).titulo);
  });
  aplicarTextos();

  // ---------- Datos ----------
  fetch(C.datos)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((datos) => {
      fotos = (datos.fotos || datos).filter((f) => typeof f.lat === 'number' && typeof f.lng === 'number');
      pintar();
      leerEnlace();
      if (!lugarAbierto && !$('visor').open) pasear();
    })
    .catch((e) => {
      $('contador').textContent = t('error_carga');
      console.error('Error cargando', C.datos, e);
    });

  // ---------- Línea del tiempo ----------
  function pintarTiempo() {
    const n = {};
    fotos.forEach((f) => { const e = epocaDe(f); n[e] = (n[e] || 0) + 1; });
    const claves = ['antes'];
    const ultima = Math.max(1900, ...Object.keys(n).map(Number).filter(Boolean));
    for (let d = 1900; d <= ultima; d += 10) claves.push(String(d));

    // Diez rayas por década, una por año (hasta 1899, una cada cinco años)
    const porAnio = {};
    fotos.forEach((f) => { if (f.anio) { const a = f.anio < 1900 ? 'v' + Math.min(9, Math.max(0, Math.floor((f.anio - 1850) / 5))) : f.anio; porAnio[a] = (porAnio[a] || 0) + 1; } });
    const tope = Math.sqrt(Math.max(1, ...Object.values(porAnio)));
    const rayas = (k) => Array.from({ length: 10 }, (_, i) => {
      const c = porAnio[k === 'antes' ? 'v' + i : +k + i] || 0;
      return '<u style="--h:' + (Math.sqrt(c) / tope).toFixed(3) + '"></u>';
    }).join('');

    const caja = $('barras');
    const foco = caja.contains(document.activeElement) ? document.activeElement.dataset.epoca : null;
    caja.innerHTML = '';
    caja.setAttribute('aria-label', t('epoca'));
    claves.forEach((k) => {
      const b = document.createElement('button');
      const total = n[k] || 0;
      b.type = 'button';
      b.className = 'barra';
      b.dataset.epoca = k;
      b.setAttribute('aria-pressed', String(epoca === k));
      b.setAttribute('aria-label', (k === 'antes' ? t('antes_de') : t('decada', k)) + ': ' + I.plural(total, 'foto', 'fotos'));
      b.innerHTML = '<i>' + rayas(k) + '</i><span>' + (k === 'antes' ? escapar(t('antes')) : k) + '</span>';
      b.addEventListener('click', () => elegirEpoca(epoca === k ? '' : k));
      caja.appendChild(b);
      if (foco === k) b.focus();
    });

    const s = $('btn-sin-fecha');
    s.hidden = !n.sin;
    s.textContent = t('sin_fecha') + ' ' + (n.sin || 0);
    s.setAttribute('aria-pressed', String(epoca === 'sin'));
    $('btn-todas').hidden = !epoca;
  }

  function elegirEpoca(e) {
    epoca = e;
    cerrarPanel();
    pintar();
  }
  $('btn-todas').addEventListener('click', () => elegirEpoca(''));
  $('btn-sin-fecha').addEventListener('click', () => elegirEpoca(epoca === 'sin' ? '' : 'sin'));

  // ---------- Lugares ----------
  function pintar() {
    const lista = epoca ? fotos.filter((f) => epocaDe(f) === epoca) : fotos;
    lugares = new Map();
    lista.forEach((f) => {
      const k = clave(f.lat, f.lng);
      if (!lugares.has(k)) lugares.set(k, { lat: f.lat, lng: f.lng, nombre: '', fotos: [] });
      const l = lugares.get(k);
      l.fotos.push(f);
      if (!l.nombre && f.lugar) l.nombre = f.lugar;
    });
    lugares.forEach((l) => {
      l.fotos.sort((a, b) => (a.anio || 9999) - (b.anio || 9999));
      l.sinConfirmar = l.fotos.every(sinConfirmar);
    });
    $('contador').textContent = I.plural(lista.length, 'foto', 'fotos') + ' ' + t('en_lugares') + ' ' + I.plural(lugares.size, 'lugar', 'lugares');
    pintarTiempo();
    pintarPines();
  }

  // La foto que representa al lugar: mejor una fotografía que un grabado o una pintura.
  // Si no carga, se prueba con la siguiente (tres como mucho).
  function ponerPortada(p) {
    const elegida = (f) => C.portadas.includes(f.id);
    const dibujo = (f) => /\((grabado|pintura|ilustración|escultura)/i.test(f.titulo || '');
    const lista = p.l.fotos.slice().sort((a, b) => elegida(b) - elegida(a) || dibujo(a) - dibujo(b)).slice(0, 3);
    (function probar() {
      const f = lista.shift();
      if (f) ponerImagen(p.el.firstChild, f, false, probar).alt = '';
      else { p.sinFoto = true; repartir(); }   // ninguna carga: se queda como punto
    })();
  }

  function pintarPines() {
    pines.forEach((p) => p.marcador.remove());
    pines = [];
    if (!mapa) return;
    lugares.forEach((l, k) => {
      const el = document.createElement('button');
      const n = l.fotos.length;
      const nombre = nombreLugar(l);
      el.type = 'button';
      el.className = 'pin pin-punto' + (l.sinConfirmar ? ' pin-duda' : '') + (k === lugarAbierto ? ' pin-abierto' : '');
      const monton = l.nombre === SIN_UBICAR;
      if (monton) { el.classList.replace('pin-punto', 'pin-monton'); }
      el.title = nombre;
      el.innerHTML = '<span class="pin-foto"></span><span class="pin-nombre">' + escapar(nombre) + (n > 1 ? ' <span class="pin-num">' + n + '</span>' : '') + '</span>';
      if (n >= 30) el.classList.add('pin-mayor');
      el.addEventListener('click', (e) => { e.stopPropagation(); if (!propuesta) abrirLugar(k); });
      const marcador = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([l.lng, l.lat]).addTo(mapa);
      el.setAttribute('aria-label', nombre + ', ' + I.plural(n, 'foto', 'fotos') + (l.sinConfirmar ? ', ' + t('ub_sin_corta') : ''));
      pines.push({ k, l, el, marcador, monton, grande: false });
      if (monton) el.style.zIndex = 3;
    });
    pines.sort((a, b) => b.l.fotos.length - a.l.fotos.length);
    repartir();
  }

  // Se ven como foto los lugares que caben sin taparse; el resto, como punto hasta acercar el mapa.
  // Las que no tienen lugar conocido van juntas en un círculo con su número.
  // Tienen preferencia los lugares confirmados con más fotos.
  function repartir() {
    if (!pines.length) return;
    const media = ancho.matches ? 48 : 38;   // mitad del ancho de una foto (--pin en web.css)
    const escala = 512 * Math.pow(2, mapa.getZoom());
    const puestos = [];
    const libre = (a) => puestos.every((b) =>
      Math.abs(a.x - b.x) >= a.lado + b.lado || a.y - a.arriba >= b.y + b.abajo || b.y - b.arriba >= a.y + a.abajo);
    const orden = pines.slice().sort((a, b) => b.monton - a.monton ||
      (b.k === lugarAbierto) - (a.k === lugarAbierto) || a.l.sinConfirmar - b.l.sinConfirmar || b.l.fotos.length - a.l.fotos.length);
    orden.forEach((p) => {
      const m = maplibregl.MercatorCoordinate.fromLngLat([p.l.lng, p.l.lat]);
      const medio = media * (p.l.fotos.length >= 30 ? 1.4 : 1);
      const caja = { x: m.x * escala, y: m.y * escala, lado: medio + 9, arriba: medio * .67 + 22, abajo: medio * .67 + 26 };
      if (p.monton) { puestos.push(Object.assign(caja, { lado: 34, arriba: 24, abajo: 58 })); return; }
      const cabe = !p.sinFoto && libre(caja);
      if (cabe) puestos.push(caja);
      // Un punto que quedaría debajo de una foto o de su nombre se guarda hasta acercar el mapa
      p.el.style.visibility = cabe || puestos.every((b) => Math.abs(caja.x - b.x) > b.lado + 6 || caja.y < b.y - b.arriba - 6 || caja.y > b.y + b.abajo + 10) ? '' : 'hidden';
      if (cabe === p.grande) return;
      p.grande = cabe;
      p.el.classList.toggle('pin-punto', !cabe);
      p.el.style.zIndex = cabe ? 2 : 1;
      if (cabe && !p.el.querySelector('img')) ponerPortada(p);
    });
  }

  // ---------- Panel de un lugar ----------
  function abrirLugar(k, sinMover) {
    const l = lugares.get(k);
    if (!l) return;
    lugarAbierto = k;
    pines.forEach((p) => p.el.classList.toggle('pin-abierto', p.k === k));
    if (mapa) repartir();
    $('panel-titulo').textContent = nombreLugar(l);
    const anios = l.fotos.map((f) => f.anio).filter(Boolean);
    const de = Math.min(...anios), a = Math.max(...anios);
    $('panel-resumen').textContent = [
      I.plural(l.fotos.length, 'fotografia', 'fotografias'),
      anios.length ? (de === a ? de : de + '–' + a) : '',
      l.sinConfirmar ? t('ub_sin_corta') : ''
    ].filter(Boolean).join(', ');

    const ul = $('panel-galeria');
    ul.innerHTML = '';
    l.fotos.forEach((f, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'foto';
      b.innerHTML = '<span class="anio">' + escapar(textoFecha(f)) + '</span>';
      const img = ponerImagen(b, f, false);
      img.addEventListener('load', () => {
        const r = img.naturalWidth / img.naturalHeight;
        li.style.setProperty('--r', Math.min(2.6, Math.max(.6, r)).toFixed(3));
      });
      b.addEventListener('click', () => abrirVisor(l.fotos, i));
      li.appendChild(b);
      ul.appendChild(li);
    });

    VVColor.de(l.fotos.find((f) => C.portadas.includes(f.id)) || l.fotos[0]).then((c) => { if (lugarAbierto === k) VVColor.poner($('panel'), c); });
    $('panel').inert = false;
    $('panel').scrollTop = 0;
    document.body.classList.add('con-panel');
    if (sinMover) return;
    enlace('lugar=' + k);
    centrar(l);
  }

  // Deja el lugar en la parte del mapa que no tapa el panel
  function centrar(l, zoom) {
    if (!mapa) return;
    const dx = ancho.matches ? -230 : 0;
    const dy = ancho.matches ? 0 : -innerHeight * .26;
    mapa.easeTo({ center: [l.lng, l.lat], offset: [dx, dy], zoom: Math.max(mapa.getZoom(), zoom || 0) });
  }

  function cerrarPanel() {
    if (!lugarAbierto) return;
    $('panel').inert = true;
    document.body.classList.remove('con-panel');
    lugarAbierto = null;
    pines.forEach((p) => p.el.classList.remove('pin-abierto'));
    enlace('');
  }
  $('panel-cerrar').addEventListener('click', cerrarPanel);

  // En el móvil, el panel también se cierra arrastrando su cabecera hacia abajo
  (function () {
    const cab = $('panel-cab'), panel = $('panel');
    let y0 = null, t0 = 0, dy = 0;
    cab.addEventListener('touchstart', (e) => { if (!ancho.matches) { y0 = e.touches[0].clientY; t0 = e.timeStamp; dy = 0; } }, { passive: true });
    cab.addEventListener('touchmove', (e) => {
      if (y0 === null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      if (dy) e.preventDefault();
      panel.style.transition = 'none';
      panel.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: false });
    const fin = (e) => {
      if (y0 === null) return;
      y0 = null;
      panel.style.transition = panel.style.transform = '';
      if (dy > 100 || (dy > 12 && dy / (e.timeStamp - t0) > .5)) cerrarPanel();
    };
    cab.addEventListener('touchend', fin);
    cab.addEventListener('touchcancel', fin);
  })();

  // ---------- Visor ----------
  let paseando = false;     // el visor abierto como portada, de lugar en lugar
  function abrirVisor(lista, i, paseo) {
    paseando = !!paseo;
    $('visor').classList.toggle('paseo', paseando);
    $('visor-foto').classList.toggle('llena', paseando);
    fotosVisor = lista;
    indiceVisor = i;
    if (!$('visor').open) $('visor').showModal();
    $('visor-titulo').focus({ preventScroll: true });
    mostrarFoto();
  }

  // El paseo: una foto por lugar, y cada vez el lugar más cercano que falte por ver.
  // Quedan fuera las que no se pueden recortar por su licencia (sin obras derivadas), las de lugar sin confirmar
  // y los recortes de revista de fotos/, que son pequeños y se ven mal en grande.
  let paseo = [];
  function prepararPaseo() {
    const dibujo = (f) => /\((grabado|pintura|ilustración|escultura)/i.test(f.titulo || '');
    const valor = (f) => (f.anio && !f.fecha_estimada ? 2 : 0) + (C.portadas.includes(f.id) ? 1 : 0);   // mejor si el archivo da el año
    const grupos = new Map();
    fotos.forEach((f) => {
      if (!f.imagen || sinConfirmar(f) || dibujo(f) || /ND/.test(f.licencia || '') || /^ia-/.test(f.id)) return;
      const k = clave(f.lat, f.lng), ya = grupos.get(k);
      if (!ya || valor(f) > valor(ya)) grupos.set(k, f);
    });
    const quedan = [...grupos.values()];
    const primera = quedan.findIndex((f) => f.id === C.paseoInicio);
    let f = quedan.splice(Math.max(0, primera), 1)[0];
    paseo = [];
    while (f) {
      paseo.push(f);
      let mejor = -1, d = Infinity;
      quedan.forEach((x, i) => { const e = (x.lat - f.lat) ** 2 + ((x.lng - f.lng) * .74) ** 2; if (e < d) { d = e; mejor = i; } });
      f = mejor < 0 ? null : quedan.splice(mejor, 1)[0];
    }
  }
  function pasear() {
    if (!paseo.length) prepararPaseo();
    if (paseo.length) abrirVisor(paseo, Math.max(0, paseo.indexOf(ultimaPaseo)), true);
  }
  let ultimaPaseo = null;
  $('btn-pasear').addEventListener('click', () => { cerrarPanel(); pasear(); });
  // Al salir del paseo, el mapa se queda en el lugar de la última foto
  $('visor-mapa').addEventListener('click', () => {
    const f = fotosVisor[indiceVisor];
    if (paseando && f && mapa) mapa.jumpTo({ center: [f.lng, f.lat], zoom: Math.max(mapa.getZoom(), 14) });
  });
  const precargar = (f) => { if (f && paseando && f.imagen) { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = f.imagen; } };

  // Todas las fotos, año a año, con el de esta foto marcado
  const ANIO0 = 1860, ANIO1 = 1983;
  function pintarRegla(f) {
    const n = {};
    fotos.forEach((x) => { if (x.anio) n[x.anio] = (n[x.anio] || 0) + 1; });
    const max = Math.sqrt(Math.max(1, ...Object.values(n)));
    let s = '';
    for (let y = ANIO0; y < ANIO1; y++) {
      const mio = f.anio === y;
      const h = mio ? 40 : Math.max(2, Math.sqrt(n[y] || 0) / max * 34);
      s += '<rect x="' + ((y - ANIO0) / (ANIO1 - ANIO0) * 342).toFixed(1) + '" y="' + (40 - h).toFixed(1) + '" width="' + (mio ? 2.6 : 1.5) + '" height="' + h.toFixed(1) + '"' + (mio ? ' class="mio"' : '') + '/>';
    }
    $('visor-regla').innerHTML = s;
  }

  // Dónde está el lugar en la costa (img/ria.png: centro y zoom fijos)
  function pintarRia(f) {
    if (!window.maplibregl) { $('visor-ria').classList.add('fuera'); return; }
    const m = maplibregl.MercatorCoordinate, esc = 512 * Math.pow(2, 11.9);
    const c = m.fromLngLat([-8.727, 42.237]), p = m.fromLngLat([f.lng, f.lat]);
    const x = 171 + (p.x - c.x) * esc, y = 60 + (p.y - c.y) * esc;
    const cabe = x > 4 && x < 338 && y > 4 && y < 116;
    $('visor-ria').classList.toggle('fuera', !cabe);
    $('visor-ria').firstChild.style.cssText = 'left:' + x / 3.42 + '%;top:' + y / 1.2 + '%';
  }

  function mostrarFoto() {
    const f = fotosVisor[indiceVisor];
    const x = txt(f);
    $('visor-imagen').innerHTML = '';
    ponerImagen($('visor-imagen'), f, true);
    $('visor').scrollTop = 0;
    // La fecha propuesta por nosotros lleva «Cerca de» encima, un asterisco y, debajo, el motivo
    if (f.fecha_estimada) $('visor-anio').innerHTML = '<small>' + escapar(t('cerca_de')) + ' </small>' + f.anio + '<sup>*</sup>';
    else $('visor-anio').textContent = textoFecha(f);
    $('visor-anio').classList.toggle('larga', !f.fecha_estimada && textoFecha(f).length > 4);
    const motivo = f.fecha_estimada && t('est_motivo')[f.fecha_estimada];
    $('visor-estimada').hidden = !f.fecha_estimada;
    $('visor-estimada').textContent = f.fecha_estimada ? '* ' + t('est_nota') + (motivo ? ': ' + motivo : '') + '.' : '';
    $('visor-titulo').textContent = x.titulo;
    $('visor-desc').textContent = x.descripcion;
    $('visor-desc').hidden = !x.descripcion;

    const aviso = f.ubicacion === 'sin_confirmar' ? t('ub_sin_confirmar') : f.ubicacion === 'aproximada' ? t('ub_aproximada') : '';
    $('visor-lugar').innerHTML = [f.lugar && I.lugar(f.lugar) !== x.titulo ? '<strong>' + escapar(I.lugar(f.lugar)) + '</strong>' : '', escapar(aviso)].filter(Boolean).join('<br>');
    // Google Street View en ese punto. Solo si el lugar se conoce, aunque sea aproximado.
    $('visor-hoy').hidden = sinConfirmar(f);
    $('visor-hoy').href = 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' + f.lat + ',' + f.lng;

    $('btn-proponer').firstChild.textContent = sinConfirmar(f) ? t('proponer') : t('proponer_otra');

    const partes = [escapar(f.autor || t('autor_desconocido'))];
    if (f.fuente) partes.push(f.url_fuente
      ? '<a href="' + escapar(f.url_fuente) + '" target="_blank" rel="noopener">' + escapar(f.fuente) + '</a>'
      : escapar(f.fuente));
    if (f.licencia) partes.push(escapar(I.licencia(f.licencia)));
    $('visor-credito').innerHTML = partes.join('. ') + '.';

    const origen = f.url_fuente || f.imagen;
    $('visor-origen').hidden = !origen;
    if (origen) $('visor-origen').href = origen;

    pintarRegla(f);
    pintarRia(f);
    VVColor.de(f).then((c) => { if (fotosVisor[indiceVisor] === f) VVColor.poner($('visor'), c); });
    precargar(fotosVisor[(indiceVisor + 1) % fotosVisor.length]);

    const varias = fotosVisor.length > 1;
    document.querySelector('.visor-ant').hidden = !varias;
    document.querySelector('.visor-sig').hidden = !varias;
    $('visor-posicion').hidden = !varias || paseando;
    $('visor-posicion').textContent = (indiceVisor + 1) + ' ' + t('de') + ' ' + fotosVisor.length;
    if (f.id && !paseando) enlace('foto=' + encodeURIComponent(f.id));
  }

  function moverVisor(d) {
    if (fotosVisor.length < 2) return;
    indiceVisor = (indiceVisor + d + fotosVisor.length) % fotosVisor.length;
    $('visor-foto').classList.toggle('llena', paseando);
    mostrarFoto();
  }
  document.querySelector('.visor-ant').addEventListener('click', () => moverVisor(-1));
  document.querySelector('.visor-sig').addEventListener('click', () => moverVisor(1));
  $('visor').addEventListener('close', () => {
    if (paseando) { ultimaPaseo = fotosVisor[indiceVisor]; paseando = false; }
    enlace(lugarAbierto ? 'lugar=' + lugarAbierto : '');
  });
  $('visor').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') moverVisor(-1);
    if (e.key === 'ArrowRight') moverVisor(1);
  });

  // Tocar la foto la enseña entera o a toda la pantalla
  $('visor-imagen').addEventListener('click', () => $('visor-foto').classList.toggle('llena'));

  // Deslizar con el dedo sobre la foto para pasar a otra
  (function () {
    const z = $('visor-foto');
    let x0 = null, y0 = 0;
    z.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    z.addEventListener('touchend', (e) => {
      if (x0 === null || (window.visualViewport && visualViewport.scale > 1.05)) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) moverVisor(dx < 0 ? 1 : -1);
    });
  })();

  $('btn-acerca').addEventListener('click', () => $('acerca').showModal());
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-cerrar]')) d.close();
  }));

  // ---------- Buscador ----------
  const llano = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let hallados = [], elegido = 0;

  function buscar() {
    const palabras = llano($('buscar-texto').value).split(/\s+/).filter(Boolean);
    const vale = (texto) => palabras.every((p) => texto.includes(p));
    // Los lugares se buscan por su nombre en el idioma elegido y por el original
    const porLugar = new Map();
    fotos.forEach((f) => {
      const k = clave(f.lat, f.lng);
      if (!porLugar.has(k)) porLugar.set(k, { nombres: new Set(), n: 0 });
      const l = porLugar.get(k);
      l.n++;
      if (f.lugar) l.nombres.add(f.lugar);
    });
    const sitios = [];
    porLugar.forEach((l, k) => l.nombres.forEach((nombre) => {
      if (vale(llano(I.lugar(nombre) + ' ' + nombre))) sitios.push({ k, texto: I.lugar(nombre), dato: I.plural(l.n, 'foto', 'fotos'), n: l.n });
    }));
    sitios.sort((a, b) => (palabras.length ? llano(b.texto).startsWith(palabras[0]) - llano(a.texto).startsWith(palabras[0]) : 0) || b.n - a.n);
    const sueltas = !palabras.length ? [] : fotos
      .filter((f) => { const x = txt(f); return vale(llano(x.titulo + ' ' + x.descripcion + ' ' + (f.autor || '') + ' ' + (f.anio || ''))); })
      .slice(0, 40).map((f) => ({ f, texto: txt(f).titulo, dato: textoFecha(f) }));
    hallados = sitios.concat(sueltas);
    elegido = 0;

    const ul = $('buscar-lista');
    ul.innerHTML = '';
    const linea = (clase, texto, rol) => {
      const li = document.createElement('li');
      li.className = clase;
      li.setAttribute('role', rol);
      li.textContent = texto;
      ul.appendChild(li);
      return li;
    };
    hallados.forEach((h, i) => {
      if (i === 0 && sitios.length) linea('buscar-grupo', t('grupo_lugares'), 'presentation');
      if (i === sitios.length) linea('buscar-grupo', t('grupo_fotos'), 'presentation');
      const li = linea('buscar-opcion', h.texto, 'option');
      li.id = 'hallado-' + i;
      const s = document.createElement('span');
      s.textContent = h.dato;
      li.appendChild(s);
      li.addEventListener('click', () => irA(i));
    });
    if (!hallados.length) linea('buscar-nada', t('sin_resultados', $('buscar-texto').value.trim()), 'presentation');
    ul.scrollTop = 0;
    marcarElegido();
  }

  function marcarElegido() {
    document.querySelectorAll('.buscar-opcion').forEach((li, i) => li.setAttribute('aria-selected', String(i === elegido)));
    const li = $('hallado-' + elegido);
    if (li) { $('buscar-texto').setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
    else $('buscar-texto').removeAttribute('aria-activedescendant');
  }

  function irA(i) {
    const h = hallados[i];
    if (!h) return;
    $('buscador').close();
    abrirEn(h.f ? clave(h.f.lat, h.f.lng) : h.k, h.f);
  }

  $('btn-buscar').addEventListener('click', () => {
    $('buscar-texto').value = '';
    $('buscador').showModal();
    buscar();
    $('buscar-texto').focus();
  });
  $('buscar-texto').addEventListener('input', buscar);
  $('buscar-texto').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); irA(elegido); }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    elegido = Math.max(0, Math.min(hallados.length - 1, elegido + (e.key === 'ArrowDown' ? 1 : -1)));
    marcarElegido();
  });

  // ---------- Propuestas de ubicación ----------
  // El visitante marca un punto y se abre una propuesta (issue) en GitHub para validarla.
  // El texto de la propuesta va siempre en español: lo leen los responsables del proyecto.
  let propuesta = null; // { foto, latlng, marcador }

  function iniciarPropuesta() {
    const f = fotosVisor[indiceVisor];
    $('visor').close();
    cerrarPanel();
    propuesta = { foto: f, latlng: null, marcador: null };
    $('propuesta-texto').textContent = t('prop_clic', txt(f).titulo);
    $('propuesta-detalle').hidden = true;
    $('propuesta-enviar').disabled = true;
    $('propuesta').hidden = false;
    document.body.classList.add('proponiendo');
  }

  function terminarPropuesta() {
    if (propuesta && propuesta.marcador) propuesta.marcador.remove();
    propuesta = null;
    $('propuesta').hidden = true;
    $('propuesta-comentario').value = '';
    document.body.classList.remove('proponiendo');
  }

  function marcarPropuesta(e) {
    if (!propuesta) return;
    propuesta.latlng = { lat: +e.lngLat.lat.toFixed(6), lng: +e.lngLat.lng.toFixed(6) };
    if (!propuesta.marcador) {
      const el = document.createElement('div');
      el.className = 'marca-propuesta';
      propuesta.marcador = new maplibregl.Marker({ element: el }).setLngLat(e.lngLat).addTo(mapa);
    }
    propuesta.marcador.setLngLat(e.lngLat);
    $('propuesta-texto').textContent = t('prop_marcado');
    $('propuesta-detalle').hidden = false;
    $('propuesta-enviar').disabled = false;
  }

  function enviarPropuesta() {
    if (!propuesta || !propuesta.latlng) return;
    const f = propuesta.foto, p = propuesta.latlng;
    const cuerpo = [
      '**Foto:** ' + (f.titulo || '') + ' (`' + f.id + '`)',
      '**Ubicación actual:** ' + f.lat + ', ' + f.lng + (f.ubicacion === 'sin_confirmar' ? ' (sin confirmar)' : ''),
      '**Ubicación propuesta:** ' + p.lat + ', ' + p.lng,
      '',
      'Ver en el mapa: https://www.openstreetmap.org/?mlat=' + p.lat + '&mlon=' + p.lng + '#map=18/' + p.lat + '/' + p.lng,
      'Foto en VigoVello: ' + location.origin + location.pathname + '#foto=' + encodeURIComponent(f.id),
      f.url_fuente ? 'Ficha original: ' + f.url_fuente : '',
      'Idioma del visitante: ' + I.idioma,
      '',
      '**Comentario:**',
      $('propuesta-comentario').value.trim() || '(sin comentario)'
    ].join('\n');
    const url = C.repo + '/issues/new?title=' + encodeURIComponent('Ubicación: ' + (f.titulo || f.id)) +
      '&body=' + encodeURIComponent(cuerpo);
    window.open(url, '_blank', 'noopener');
    terminarPropuesta();
  }

  // ---------- Propuestas de fecha ----------
  let fotoFecha = null;
  $('btn-fecha').addEventListener('click', () => {
    fotoFecha = fotosVisor[indiceVisor];
    $('fecha-foto').textContent = txt(fotoFecha).titulo + '. ' + textoFecha(fotoFecha);
    $('fecha-form').reset();
    $('fecha').showModal();
    $('fecha-anio').focus();
  });
  $('fecha-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = fotoFecha, a = $('fecha-anio').value;
    const cuerpo = [
      '**Foto:** ' + (f.titulo || '') + ' (`' + f.id + '`)',
      '**Fecha actual:** ' + (f.anio || 'sin fecha') + (f.fecha_estimada ? ' (propuesta por VigoVello)' : f.aproximada ? ' (aproximada)' : ''),
      '**Fecha propuesta:** ' + a,
      '',
      'Foto en VigoVello: ' + location.origin + location.pathname + '#foto=' + encodeURIComponent(f.id),
      f.url_fuente ? 'Ficha original: ' + f.url_fuente : '',
      'Idioma del visitante: ' + I.idioma,
      '',
      '**Comentario:**',
      $('fecha-comentario').value.trim() || '(sin comentario)'
    ].join('\n');
    window.open(C.repo + '/issues/new?title=' + encodeURIComponent('Fecha: ' + (f.titulo || f.id)) +
      '&body=' + encodeURIComponent(cuerpo), '_blank', 'noopener');
    $('fecha').close();
  });

  $('btn-proponer').addEventListener('click', iniciarPropuesta);
  $('propuesta-enviar').addEventListener('click', enviarPropuesta);
  $('propuesta-cancelar').addEventListener('click', terminarPropuesta);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (propuesta) terminarPropuesta();
    else cerrarPanel();
  });

  // ---------- Medidas que dependen de la pantalla ----------
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--alto-tiempo', $('tiempo').offsetHeight + 'px');
  }).observe($('tiempo'));
  ancho.addEventListener('change', () => { if (mapa) repartir(); });

  // ---------- Enlaces directos (#lugar=… / #foto=…) ----------
  window.addEventListener('hashchange', () => { if (fotos.length) leerEnlace(); });
  function leerEnlace() {
    let h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    const id = h.startsWith('foto=') ? h.slice(5) : null;
    const f = id && fotos.find((x) => String(x.id) === id);
    const k = f ? clave(f.lat, f.lng) : h.startsWith('lugar=') ? h.slice(6) : null;
    if (k) abrirEn(k, f);
  }

  // Abre un lugar y, si se indica, una de sus fotos, aunque haya una década elegida
  function abrirEn(k, f) {
    if (epoca) { epoca = ''; pintar(); }
    const l = lugares.get(k);
    if (!l) return;
    abrirLugar(k, true);
    enlace('lugar=' + k);
    centrar(l, 15);
    if (f) abrirVisor(l.fotos, l.fotos.indexOf(f));
  }
})();
