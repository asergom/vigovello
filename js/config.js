// Ajustes generales de la web. Cambia aquí lo que necesites.
window.CONFIG = {
  // Centro y zoom inicial del mapa (Vigo centro)
  centro: [42.2360, -8.7230],
  zoom: 15,
  zoomMin: 12,
  zoomMax: 19,

  // Fichero con las fotos
  datos: 'data/fotos.json',

  // Enlace al repositorio de GitHub (para el botón "Colabora")
  repo: 'https://github.com/asergom/vigovello',

  // Mapa de la web: OpenFreeMap (datos de OpenStreetMap). Los colores se cambian en js/mapa.js.
  mapaEstilo: 'https://tiles.openfreemap.org/styles/positron',

  // Foto que representa a cada lugar en el mapa (id en data/fotos.json).
  // Si un lugar no tiene ninguna aquí, se usa su fotografía más antigua.
  // Primera foto que se ve al entrar en la web
  paseoInicio: 'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581358-ent0', // Xardíns de Elduayen, 1970
  portadas: [
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579703-ent0', // Ría de Vigo
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577607-ent0', // O Berbés
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577576-ent0', // Puerto de Vigo
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579689-ent0', // Alameda (Praza de Compostela)
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577624-ent0', // Rúa de Policarpo Sanz
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581367-ent0', // Vista general desde el Castro
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579643-ent0', // Porta do Sol
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577606-ent0', // Monte do Castro
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577589-ent0', // Rúa do Príncipe
    'commons-187041329', // A Laxe
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581391-ent0', // Real Club Náutico
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581392-ent0', // Praia de Samil
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579647-ent0', // Rúa de Colón
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581389-ent0', // Muelle de Trasatlánticos
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577614-ent0', // Bouzas
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577643-ent0', // Muelle del Comercio
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581029-ent0', // Illa de San Simón
    'commons-195936153', // Teatro García Barbón
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579707-ent0', // O Areal
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577631-ent0', // Teis
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581383-ent0', // Illas Cíes
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-580993-ent0', // Monte da Guía
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577599-ent0', // Paseo de Alfonso XII
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581358-ent0', // Xardíns de Elduayen
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581036-ent0', // Praza de España
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581040-ent0', // Castrelos
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577615-ent0', // Avenida de Montero Ríos
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577640-ent0', // Rúa Velázquez Moreno
    'commons-197160994', // Rúa de Cánovas del Castillo
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-579660-ent0', // Praza da Constitución
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577623-ent0', // O Guixar
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-577646-ent0', // Rúa de Carral
    'europeana-s-lod-oai-galiciana-bibliotecadegalicia-xunta-es-581033-ent0', // Praza da Princesa
  ],

  // Solo para editor.html. Teselas del mapa base. OpenStreetMap estándar; el gris se aplica por CSS.
  teselas: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  atribucion: '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
};
