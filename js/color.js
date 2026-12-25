// El color de cada pantalla sale de su foto: se mira la miniatura en pequeño y se busca el tono que más destaca.
// Las fotos en blanco y negro o en sepia no tienen tono propio: llevan el pastel de su década,
// y las que además no tienen fecha, uno de la lista SIN.
window.VVColor = (function () {
  'use strict';
  const DECADAS = { antes: 300, 1900: 145, 1910: 225, 1920: 12, 1930: 95, 1940: 260, 1950: 165, 1960: 230, 1970: 45 };
  const SIN = [205, 300, 145, 260, 30, 95, 225, 340];   // sin fecha: uno de estos, siempre el mismo para cada foto
  const guardados = new Map();
  function deDecada(f) {
    if (!f.anio) return SIN[[...String(f.id)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % SIN.length];
    // Dentro de la década, el tono se mueve un poco con el año
    return (DECADAS[f.anio < 1900 ? 'antes' : Math.floor(f.anio / 10) * 10] ?? 205) + (f.anio % 10 - 5) * 9;
  }

  function mirar(img) {
    const c = document.createElement('canvas'), L = 28;
    c.width = c.height = L;
    const x = c.getContext('2d', { willReadFrequently: true });
    const a = img.naturalWidth, h = img.naturalHeight;
    x.drawImage(img, a * .08, h * .1, a * .84, h * .78, 0, 0, L, L);
    const d = x.getImageData(0, 0, L, L).data;
    const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
    const puntos = [];
    let ma = 0, mb = 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = lin(d[i]), g = lin(d[i + 1]), b = lin(d[i + 2]);
      const l = Math.cbrt(.4122 * r + .5363 * g + .0815 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b);
      const A = 1.978 * l - 2.4286 * m + .4506 * s, B = .0259 * l + .7828 * m - .8087 * s;
      puntos.push([A, B]); ma += A; mb += B;
    }
    ma /= puntos.length; mb /= puntos.length;
    const reparto = Math.sqrt(puntos.reduce((t, [A, B]) => t + (A - ma) ** 2 + (B - mb) ** 2, 0) / puntos.length);
    if (reparto < .024) return null;                 // un solo tono: blanco y negro, sepia o azul de imprenta
    const tonos = new Array(12).fill(0);
    puntos.forEach(([A, B]) => { const cr = Math.hypot(A, B); if (cr > .035) tonos[Math.floor(((Math.atan2(B, A) * 180 / Math.PI + 360) % 360) / 30)] += cr; });
    const i = tonos.indexOf(Math.max(...tonos));
    return tonos[i] ? i * 30 + 15 : null;
  }

  function de(f) {
    if (!guardados.has(f)) guardados.set(f, new Promise((ok) => {
      const img = new Image();
      const fin = (tono) => ok(tono ?? deDecada(f));
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => { try { fin(mirar(img)); } catch (e) { fin(null); } };
      img.onerror = () => fin(null);
      setTimeout(() => fin(null), 2500);
      img.src = f.miniatura || f.imagen;
    }));
    return guardados.get(f);
  }

  return { de, poner: (el, tono) => el.style.setProperty('--tono', tono) };
})();
