// Mapa base: OpenFreeMap (datos de OpenStreetMap) con los colores pastel de VigoVello.
// Sale del estilo «positron», el mismo que usan las otras webs, y solo se cambian colores y nombres.
window.VVMapa = (function () {
  'use strict';
  const COLORES = {
    background: ['background-color', '#f3f5ee'],
    water: ['fill-color', '#b7d5de'],
    waterway: ['line-color', '#b7d5de'],
    park: ['fill-color', '#d6e6d0'],
    landcover_wood: ['fill-color', '#d6e6d0'],
    landuse_residential: ['fill-color', '#f3f0e6'],
    building: ['fill-color', '#e9e5d9'],
    road_area_pier: ['fill-color', '#f3f5ee'],
    road_pier: ['line-color', '#f3f5ee'],
    highway_path: ['line-color', '#e6e6dc'],
    highway_minor: ['line-color', '#ffffff'],
    highway_major_casing: ['line-color', '#dcdccf'],
    highway_motorway_casing: ['line-color', '#dcdccf'],
    tunnel_motorway_casing: ['line-color', '#dcdccf'],
    tunnel_motorway_inner: ['line-color', '#f3f0e6'],
    'highway-name-minor': ['text-color', '#72808a'],
    'highway-name-major': ['text-color', '#5d6f78'],
    label_other: ['text-color', '#8a9a9c'],
    water_name_point_label: ['text-color', '#3f7485'],
    water_name_line_label: ['text-color', '#3f7485']
  };
  const FUERA = /shield|boundary|airport|label_country|label_state/;

  function estilo(base, idioma) {
    base.layers = base.layers.filter((l) => !FUERA.test(l.id));
    base.layers.forEach((l) => {
      if (l.id === 'label_city' || l.id === 'label_town') l.maxzoom = 12;   // de cerca, los nombres los ponen los lugares de las fotos
      if (l.id === 'label_other') { l.layout['text-transform'] = 'none'; l.layout['text-letter-spacing'] = 0; }
      const c = COLORES[l.id];
      if (c) l.paint = Object.assign({}, l.paint, { [c[0]]: c[1] });
      if (l.id === 'building') l.paint['fill-outline-color'] = '#dcd7c8';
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
