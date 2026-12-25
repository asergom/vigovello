// Mapa base: OpenFreeMap (datos de OpenStreetMap) dibujado solo con mar, tierra y calles finas.
// Sale del estilo «positron», el mismo que usan las otras webs, y solo se cambian colores y nombres.
window.VVMapa = (function () {
  'use strict';
  const MAR = '#b9d8de', TIERRA = '#f6f6f3', VERDE = '#ebeee6', CALLE = '#dfe1dc', LETRA = '#5b6f75';
  const COLORES = {
    background: ['background-color', TIERRA],
    water: ['fill-color', MAR],
    waterway: ['line-color', MAR],
    park: ['fill-color', VERDE],
    landcover_wood: ['fill-color', VERDE],
    landuse_residential: ['fill-color', TIERRA],
    building: ['fill-color', '#eeefeb'],
    road_area_pier: ['fill-color', TIERRA],
    road_pier: ['line-color', TIERRA],
    highway_path: ['line-color', '#e9ebe6'],
    highway_minor: ['line-color', CALLE],
    'highway-name-minor': ['text-color', LETRA],
    'highway-name-major': ['text-color', LETRA],
    label_other: ['text-color', LETRA]
  };
  const FUERA = /shield|boundary|airport|label_country|label_state|label_city|label_town|water_name|casing|railway|aeroway/;

  // De lejos, solo mar, tierra y calles finas; los nombres de las calles salen al acercarse
  function estilo(base, idioma) {
    base.layers = base.layers.filter((l) => !FUERA.test(l.id));
    base.layers.forEach((l) => {
      if (l.type === 'symbol') l.minzoom = Math.max(l.minzoom || 0, 15);
      if (l.id === 'building') { l.minzoom = 15; l.paint = Object.assign({}, l.paint, { 'fill-outline-color': '#e2e4de' }); }
      if (l.id === 'label_other') { l.layout['text-transform'] = 'none'; l.layout['text-letter-spacing'] = 0; }
      const c = COLORES[l.id];
      if (c) l.paint = Object.assign({}, l.paint, { [c[0]]: c[1] });
      else if (/^(highway|tunnel|road)/.test(l.id) && l.type === 'line') l.paint = Object.assign({}, l.paint, { 'line-color': CALLE });
      if (l.type === 'symbol' && l.layout && l.layout['text-field']) l.layout['text-field'] = nombre(idioma);
    });
    return base;
  }
  const nombre = (idioma) => ['coalesce', ['get', 'name:' + idioma], ['get', 'name']];

  function idioma(mapa, i) {
    mapa.getStyle().layers.forEach((l) => {
      if (l.type === 'symbol' && l.layout && l.layout['text-field']) mapa.setLayoutProperty(l.id, 'text-field', nombre(i));
    });
  }
  return { estilo, idioma };
})();
