// Idiomas de la web. Todo el texto visible sale de aquí o del campo "textos"
// de cada foto, para que nunca se mezclen idiomas.
(function () {
  'use strict';

  // Banderas simplificadas en SVG (las banderas son de dominio público).
  let nBandera = 0;
  const BANDERAS = {
    es: () => '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
    gl: () => '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><polygon points="0,0 5,0 30,16.7 30,20 25,20 0,3.3" fill="#009AD8"/></svg>',
    en: () => {
      const id = 'uj' + (++nBandera);
      return '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<clipPath id="' + id + '"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>' +
        '<rect width="60" height="30" fill="#012169"/>' +
        '<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>' +
        '<path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#' + id + ')" stroke="#C8102E" stroke-width="4"/>' +
        '<path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>' +
        '<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>';
    },
    pt: () => '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#DA291C"/><rect width="12" height="20" fill="#046A38"/><circle cx="12" cy="10" r="4" fill="#FFE000"/><circle cx="12" cy="10" r="2.2" fill="#DA291C"/></svg>',
    fr: () => '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#002654"/><rect x="20" width="10" height="20" fill="#CE1126"/></svg>'
  };

  const IDIOMAS = [
    { code: 'es', nombre: 'Español' },
    { code: 'gl', nombre: 'Galego' },
    { code: 'en', nombre: 'English' },
    { code: 'pt', nombre: 'Português' },
    { code: 'fr', nombre: 'Français' }
  ];

  const T = {
    es: {
      ver_todas: 'Ver todas', antes: 'Hasta 1899', antes_de: 'Antes de 1900', en_lugares: 'en', de: 'de', sin_mapa: 'Tu navegador no puede mostrar el mapa.',
      buscar: 'Buscar', buscar_pista: 'Calle, lugar o foto', sin_resultados: (q) => 'No hay nada con «' + q + '»',
      ver_mapa: 'Mapa', pasear: 'Pasear', grupo_lugares: 'Lugares', grupo_fotos: 'Fotos', ver_hoy: 'Ver cómo está hoy',
      cerca: 'Cerca de mí', cerca_error: 'No se pudo saber dónde estás. Revisa el permiso de ubicación del navegador.',
      cerca_lejos: 'Estás lejos de Vigo: aquí solo hay fotos de la ciudad y la ría.', cerca_aqui: 'Estás aquí',
      titulo_pagina: 'VigoVello · El Vigo de antes en el mapa',
      meta_desc: 'Mapa de fotografías históricas de Vigo: recorre la ciudad de antes calle a calle.',
      subtitulo: 'La ciudad de antes, en su sitio',
      epoca: 'Época', todas: 'Todas', sin_fecha: 'Sin fecha',
      decada: (d) => 'Años ' + d,
      acerca: 'Acerca de', idioma: 'Idioma',
      foto: 'foto', fotos: 'fotos', lugar: 'lugar', lugares: 'lugares',
      fotografia: 'fotografía', fotografias: 'fotografías',
      error_carga: 'No se pudieron cargar las fotos',
      mapa_aria: 'Mapa de Vigo con fotografías históricas',
      cerrar: 'Cerrar', anterior: 'Foto anterior', siguiente: 'Foto siguiente',
      lugar_sin_nombre: 'Lugar sin nombre', sin_titulo: 'Sin título',
      imagen_pendiente: 'Imagen pendiente',
      no_carga: 'No se pudo cargar', no_carga_det: 'La imagen no está disponible en su web de origen',
      ub_sin_confirmar: 'Ubicación sin confirmar · situada de forma orientativa',
      ub_aproximada: 'Ubicación aproximada',
      ub_sin_corta: 'ubicación sin confirmar',
      proponer: 'Proponer ubicación', proponer_otra: 'Proponer otra ubicación',
      ver_original: 'Ver en su web original',
      autor_desconocido: 'Autor desconocido',
      lic_PD: 'Dominio público', lic_PDM: 'Dominio público (Public Domain Mark)', lic_VER: 'Licencia: ver la ficha de origen',
      hacia: 'h.', cerca_de: 'Cerca de',
      est_nota: 'Fecha aproximada, propuesta por VigoVello según nuestro mejor criterio',
      est_motivo: {
        serie: 'por el editor de la postal y su parecido con otras de fecha conocida',
        editor: 'por el editor de la postal y su forma de imprimirla',
        numero: 'por el número que le puso su editor, junto a otras de fecha conocida',
        sin_dividir: 'el reverso de la postal es del modelo anterior a 1906',
        matasellos: 'por el matasellos, que parece de 1907',
        misma: 'es la misma imagen que otra foto con fecha',
        comparada: 'por los edificios y el puerto, comparados con otras fotos con fecha',
        tranvia: 'ya hay tranvía eléctrico, que empezó en 1914',
        sin_tranvia: 'aún no hay vías de tranvía, que llegaron en 1914',
        nautico: 'ya está el edificio del Náutico, de 1945',
        hospital: 'ya está el hospital, inaugurado en 1955',
        cine: 'el cine Royalty abrió a finales de 1916',
        escuela: 'la escuela nocturna ya funcionaba en los años diez y en 1930 se homenajeó a su directora',
        navarra: 'el crucero llevó ese nombre desde la Guerra Civil hasta los años cincuenta',
        jose_antonio: 'la calle llevó ese nombre desde la Guerra Civil',
        hotel: 'otra postal de los mismos hoteles es de hacia 1910',
        barco: 'es una postal hecha para los barcos de la Mala Real Inglesa',
        escuadra_rusa: 'la escuadra rusa del Báltico paró en Vigo en octubre de 1904',
        autor: 'por la época en que trabajó su autor',
        virgen: 'la imagen se inauguró en 1930, y la postal es posterior',
        templo: 'el templo se construyó entre 1932 y 1937, y la postal es posterior',
        coleccion: 'por el tipo de placa y la época de la colección'
      },
      proponer_fecha: 'Proponer otra fecha', fecha_titulo: '¿De qué año es esta foto?', fecha_anio: 'Año', fecha_comentario: '¿Cómo lo sabes? (opcional)',
      prop_clic: (t) => 'Haz clic en el mapa donde crees que se tomó «' + t + '».',
      prop_marcado: 'Punto marcado. Puedes hacer clic en otro sitio para cambiarlo.',
      prop_comentario: 'Comentario (opcional): ¿qué te hace pensar que es aquí?',
      prop_nota: 'Se abrirá GitHub para enviar la propuesta (hace falta una cuenta gratuita). La revisaremos antes de cambiar el mapa.',
      cancelar: 'Cancelar', enviar: 'Enviar propuesta',
      ley_conocida: 'Ubicación conocida', ley_sin: 'Sin confirmar',
      acerca_titulo: 'Acerca de VigoVello',
      acerca_html:
        '<p>Un mapa de fotografías históricas de Vigo, inspirado en <a href="https://www.oldnyc.org" target="_blank" rel="noopener">OldNYC</a>. Cada foto del mapa es un lugar: púlsala para ver las imágenes tomadas allí.</p>' +
        '<p>VigoVello es un visor: carga las imágenes desde la web donde están alojadas y solo guarda copia de alguna que ya es de dominio público. Junto a cada foto se indican su procedencia, su autor (si se conoce) y su licencia. Solo se usan imágenes de dominio público o con una licencia que permite mostrarlas en una web sin ánimo de lucro.</p>' +
        '<p>Los lugares con el nombre en cursiva o con un punto hueco no tienen una ubicación confirmada. Si sabes dónde se tomaron sus fotos, usa «Proponer ubicación» en la foto. También puedes <a id="enlace-repo" href="#" target="_blank" rel="noopener">colaborar en el proyecto</a>.</p>' +
        '<p>Las fechas con asterisco, como «Cerca de 1910*», no vienen del archivo: las proponemos nosotros comparando la foto con otras que sí tienen fecha. Si sabes el año, usa «Proponer otra fecha».</p>'
    },
    gl: {
      ver_todas: 'Ver todas', antes: 'Ata 1899', antes_de: 'Antes de 1900', en_lugares: 'en', de: 'de', sin_mapa: 'O teu navegador non pode mostrar o mapa.',
      buscar: 'Buscar', buscar_pista: 'Rúa, lugar ou foto', sin_resultados: (q) => 'Non hai nada con «' + q + '»',
      ver_mapa: 'Mapa', pasear: 'Pasear', grupo_lugares: 'Lugares', grupo_fotos: 'Fotos', ver_hoy: 'Ver como está hoxe',
      cerca: 'Preto de min', cerca_error: 'Non se puido saber onde estás. Revisa o permiso de localización do navegador.',
      cerca_lejos: 'Estás lonxe de Vigo: aquí só hai fotos da cidade e da ría.', cerca_aqui: 'Estás aquí',
      titulo_pagina: 'VigoVello · O Vigo de antes no mapa',
      meta_desc: 'Mapa de fotografías históricas de Vigo: percorre a cidade de antes rúa a rúa.',
      subtitulo: 'A cidade de antes, no seu sitio',
      epoca: 'Época', todas: 'Todas', sin_fecha: 'Sen data',
      decada: (d) => 'Anos ' + d,
      acerca: 'Acerca de', idioma: 'Idioma',
      foto: 'foto', fotos: 'fotos', lugar: 'lugar', lugares: 'lugares',
      fotografia: 'fotografía', fotografias: 'fotografías',
      error_carga: 'Non se puideron cargar as fotos',
      mapa_aria: 'Mapa de Vigo con fotografías históricas',
      cerrar: 'Pechar', anterior: 'Foto anterior', siguiente: 'Foto seguinte',
      lugar_sin_nombre: 'Lugar sen nome', sin_titulo: 'Sen título',
      imagen_pendiente: 'Imaxe pendente',
      no_carga: 'Non se puido cargar', no_carga_det: 'A imaxe non está dispoñible na súa web de orixe',
      ub_sin_confirmar: 'Localización sen confirmar · situada de xeito orientativo',
      ub_aproximada: 'Localización aproximada',
      ub_sin_corta: 'localización sen confirmar',
      proponer: 'Propoñer localización', proponer_otra: 'Propoñer outra localización',
      ver_original: 'Ver na súa web orixinal',
      autor_desconocido: 'Autor descoñecido',
      lic_PD: 'Dominio público', lic_PDM: 'Dominio público (Public Domain Mark)', lic_VER: 'Licenza: ver a ficha de orixe',
      hacia: 'c.', cerca_de: 'Cerca de',
      est_nota: 'Data aproximada, proposta por VigoVello segundo o noso mellor criterio',
      est_motivo: {
        serie: 'polo editor da postal e o seu parecido con outras de data coñecida',
        editor: 'polo editor da postal e a súa forma de imprimila',
        numero: 'polo número que lle puxo o seu editor, xunto a outras de data coñecida',
        sin_dividir: 'o reverso da postal é do modelo anterior a 1906',
        matasellos: 'polo cuño, que parece de 1907',
        misma: 'é a mesma imaxe ca outra foto con data',
        comparada: 'polos edificios e o porto, comparados con outras fotos con data',
        tranvia: 'xa hai tranvía eléctrico, que comezou en 1914',
        sin_tranvia: 'aínda non hai vías de tranvía, que chegaron en 1914',
        nautico: 'xa está o edificio do Náutico, de 1945',
        hospital: 'xa está o hospital, inaugurado en 1955',
        cine: 'o cine Royalty abriu a finais de 1916',
        escuela: 'a escola nocturna xa funcionaba nos anos dez e en 1930 homenaxeouse a súa directora',
        navarra: 'o cruceiro levou ese nome desde a Guerra Civil ata os anos cincuenta',
        jose_antonio: 'a rúa levou ese nome desde a Guerra Civil',
        hotel: 'outra postal dos mesmos hoteis é de cara a 1910',
        barco: 'é unha postal feita para os barcos da Mala Real Inglesa',
        escuadra_rusa: 'a escuadra rusa do Báltico parou en Vigo en outubro de 1904',
        autor: 'pola época en que traballou o seu autor',
        virgen: 'a imaxe inaugurouse en 1930, e a postal é posterior',
        templo: 'o templo construíuse entre 1932 e 1937, e a postal é posterior',
        coleccion: 'polo tipo de placa e a época da colección'
      },
      proponer_fecha: 'Propoñer outra data', fecha_titulo: 'De que ano é esta foto?', fecha_anio: 'Ano', fecha_comentario: 'Como o sabes? (opcional)',
      prop_clic: (t) => 'Fai clic no mapa onde cres que se tomou «' + t + '».',
      prop_marcado: 'Punto marcado. Podes facer clic noutro sitio para cambialo.',
      prop_comentario: 'Comentario (opcional): que che fai pensar que é aquí?',
      prop_nota: 'Abrirase GitHub para enviar a proposta (cómpre unha conta gratuíta). Revisarémola antes de cambiar o mapa.',
      cancelar: 'Cancelar', enviar: 'Enviar proposta',
      ley_conocida: 'Localización coñecida', ley_sin: 'Sen confirmar',
      acerca_titulo: 'Acerca de VigoVello',
      acerca_html:
        '<p>Un mapa de fotografías históricas de Vigo, inspirado en <a href="https://www.oldnyc.org" target="_blank" rel="noopener">OldNYC</a>. Cada foto do mapa é un lugar: prémea para ver as imaxes tomadas alí.</p>' +
        '<p>VigoVello é un visor: carga as imaxes dende a web onde están aloxadas e só garda copia dalgunha que xa é de dominio público. Xunto a cada foto indícanse a súa procedencia, o seu autor (se se coñece) e a súa licenza. Só se usan imaxes de dominio público ou cunha licenza que permite amosalas nunha web sen ánimo de lucro.</p>' +
        '<p>Os lugares co nome en cursiva ou cun punto oco non teñen unha localización confirmada. Se sabes onde se tomaron as súas fotos, usa «Propoñer localización» na foto. Tamén podes <a id="enlace-repo" href="#" target="_blank" rel="noopener">colaborar no proxecto</a>.</p>' +
        '<p>As datas con asterisco, como «Cerca de 1910*», non veñen do arquivo: propoñémolas nós comparando a foto con outras que si teñen data. Se sabes o ano, usa «Propoñer outra data».</p>'
    },
    en: {
      ver_todas: 'Show all', antes: 'Pre-1900', antes_de: 'Before 1900', en_lugares: 'in', de: 'of', sin_mapa: 'Your browser cannot display the map.',
      buscar: 'Search', buscar_pista: 'Street, place or photo', sin_resultados: (q) => 'Nothing found for “' + q + '”',
      grupo_lugares: 'Places', grupo_fotos: 'Photos', ver_mapa: 'Map', pasear: 'Stroll', ver_hoy: 'See it today',
      cerca: 'Near me', cerca_error: 'Your location could not be found. Check the browser’s location permission.',
      cerca_lejos: 'You are far from Vigo: there are only photos of the city and the ria here.', cerca_aqui: 'You are here',
      titulo_pagina: 'VigoVello · Old Vigo on the map',
      meta_desc: 'A map of historical photographs of Vigo: explore the old city street by street.',
      subtitulo: 'The city of old, in its place',
      epoca: 'Period', todas: 'All', sin_fecha: 'Undated',
      decada: (d) => d + 's',
      acerca: 'About', idioma: 'Language',
      foto: 'photo', fotos: 'photos', lugar: 'place', lugares: 'places',
      fotografia: 'photograph', fotografias: 'photographs',
      error_carga: 'The photos could not be loaded',
      mapa_aria: 'Map of Vigo with historical photographs',
      cerrar: 'Close', anterior: 'Previous photo', siguiente: 'Next photo',
      lugar_sin_nombre: 'Unnamed place', sin_titulo: 'Untitled',
      imagen_pendiente: 'Image pending',
      no_carga: 'Could not load', no_carga_det: 'The image is not available on its source website',
      ub_sin_confirmar: 'Location unconfirmed · placed approximately',
      ub_aproximada: 'Approximate location',
      ub_sin_corta: 'location unconfirmed',
      proponer: 'Suggest a location', proponer_otra: 'Suggest another location',
      ver_original: 'View on its original website',
      autor_desconocido: 'Unknown author',
      lic_PD: 'Public domain', lic_PDM: 'Public domain (Public Domain Mark)', lic_VER: 'Licence: see the source page',
      hacia: 'c.', cerca_de: 'Around',
      est_nota: 'Approximate date, our own best estimate at VigoVello',
      est_motivo: {
        serie: 'based on the postcard’s publisher and its likeness to others of known date',
        editor: 'based on the postcard’s publisher and how it was printed',
        numero: 'based on its publisher’s number, next to others of known date',
        sin_dividir: 'the back of the postcard is the type used before 1906',
        matasellos: 'based on the postmark, which looks like 1907',
        misma: 'it is the same image as another dated photo',
        comparada: 'based on the buildings and the port, compared with other dated photos',
        tranvia: 'the electric tram is there, and it began in 1914',
        sin_tranvia: 'there are no tram tracks yet; they came in 1914',
        nautico: 'the Yacht Club building, from 1945, is there',
        hospital: 'the hospital, opened in 1955, is there',
        cine: 'the Royalty cinema opened in late 1916',
        escuela: 'the night school was already running in the 1910s, and its director was honoured in 1930',
        navarra: 'the cruiser bore that name from the Civil War until the 1950s',
        jose_antonio: 'the street bore that name from the Civil War onwards',
        hotel: 'another postcard of the same hotels is from around 1910',
        barco: 'it is a postcard made for Royal Mail Steam Packet ships',
        escuadra_rusa: 'the Russian Baltic fleet called at Vigo in October 1904',
        autor: 'based on the years when its author was working',
        virgen: 'the statue was unveiled in 1930, and the postcard is later',
        templo: 'the church was built between 1932 and 1937, and the postcard is later',
        coleccion: 'based on the type of plate and the period of the collection'
      },
      proponer_fecha: 'Suggest another date', fecha_titulo: 'What year is this photo from?', fecha_anio: 'Year', fecha_comentario: 'How do you know? (optional)',
      prop_clic: (t) => 'Click on the map where you think “' + t + '” was taken.',
      prop_marcado: 'Point marked. You can click elsewhere to change it.',
      prop_comentario: 'Comment (optional): what makes you think it was here?',
      prop_nota: 'GitHub will open so you can send the suggestion (a free account is needed). We will review it before changing the map.',
      cancelar: 'Cancel', enviar: 'Send suggestion',
      ley_conocida: 'Known location', ley_sin: 'Unconfirmed',
      acerca_titulo: 'About VigoVello',
      acerca_html:
        '<p>A map of historical photographs of Vigo, inspired by <a href="https://www.oldnyc.org" target="_blank" rel="noopener">OldNYC</a>. Each photo on the map is a place: click it to see the images taken there.</p>' +
        '<p>VigoVello is a viewer: it loads images from the websites that host them and only keeps a copy of a few that are already in the public domain. Each photo is shown with its source, its author (if known) and its licence. Only images in the public domain, or whose licence allows them to be shown on a non-profit website, are used.</p>' +
        '<p>Places with their name in italics or a hollow dot do not have a confirmed location. If you know where their photos were taken, use “Suggest a location” on the photo. You can also <a id="enlace-repo" href="#" target="_blank" rel="noopener">contribute to the project</a>.</p>' +
        '<p>Dates with an asterisk, such as “Around 1910*”, do not come from the archive: we estimate them by comparing the photo with others that are dated. If you know the year, use “Suggest another date”.</p>'
    },
    pt: {
      ver_todas: 'Ver todas', antes: 'Até 1899', antes_de: 'Antes de 1900', en_lugares: 'em', de: 'de', sin_mapa: 'O seu navegador não consegue mostrar o mapa.',
      buscar: 'Procurar', buscar_pista: 'Rua, local ou foto', sin_resultados: (q) => 'Não há nada com «' + q + '»',
      grupo_lugares: 'Locais', grupo_fotos: 'Fotos', ver_mapa: 'Mapa', pasear: 'Passear', ver_hoy: 'Ver como está hoje',
      cerca: 'Perto de mim', cerca_error: 'Não foi possível saber onde está. Verifique a permissão de localização do navegador.',
      cerca_lejos: 'Está longe de Vigo: aqui só há fotos da cidade e da ria.', cerca_aqui: 'Está aqui',
      titulo_pagina: 'VigoVello · A Vigo de antigamente no mapa',
      meta_desc: 'Mapa de fotografias históricas de Vigo: percorra a cidade de antigamente rua a rua.',
      subtitulo: 'A cidade de antigamente, no seu lugar',
      epoca: 'Época', todas: 'Todas', sin_fecha: 'Sem data',
      decada: (d) => 'Anos ' + d,
      acerca: 'Sobre', idioma: 'Idioma',
      foto: 'foto', fotos: 'fotos', lugar: 'local', lugares: 'locais',
      fotografia: 'fotografia', fotografias: 'fotografias',
      error_carga: 'Não foi possível carregar as fotos',
      mapa_aria: 'Mapa de Vigo com fotografias históricas',
      cerrar: 'Fechar', anterior: 'Foto anterior', siguiente: 'Foto seguinte',
      lugar_sin_nombre: 'Local sem nome', sin_titulo: 'Sem título',
      imagen_pendiente: 'Imagem pendente',
      no_carga: 'Não foi possível carregar', no_carga_det: 'A imagem não está disponível no seu site de origem',
      ub_sin_confirmar: 'Localização por confirmar · situada de forma aproximada',
      ub_aproximada: 'Localização aproximada',
      ub_sin_corta: 'localização por confirmar',
      proponer: 'Sugerir localização', proponer_otra: 'Sugerir outra localização',
      ver_original: 'Ver no site original',
      autor_desconocido: 'Autor desconhecido',
      lic_PD: 'Domínio público', lic_PDM: 'Domínio público (Public Domain Mark)', lic_VER: 'Licença: ver a página de origem',
      hacia: 'c.', cerca_de: 'Cerca de',
      est_nota: 'Data aproximada, proposta pelo VigoVello segundo o nosso melhor critério',
      est_motivo: {
        serie: 'pelo editor do postal e pela semelhança com outros de data conhecida',
        editor: 'pelo editor do postal e pela forma como foi impresso',
        numero: 'pelo número dado pelo editor, a par de outros de data conhecida',
        sin_dividir: 'o verso do postal é do modelo anterior a 1906',
        matasellos: 'pelo carimbo, que parece de 1907',
        misma: 'é a mesma imagem que outra foto com data',
        comparada: 'pelos edifícios e pelo porto, comparados com outras fotos com data',
        tranvia: 'já há elétrico, que começou em 1914',
        sin_tranvia: 'ainda não há carris de elétrico, que chegaram em 1914',
        nautico: 'já está o edifício do Clube Náutico, de 1945',
        hospital: 'já está o hospital, inaugurado em 1955',
        cine: 'o cinema Royalty abriu no final de 1916',
        escuela: 'a escola noturna já funcionava nos anos dez e em 1930 a sua diretora foi homenageada',
        navarra: 'o cruzador teve esse nome desde a Guerra Civil até aos anos cinquenta',
        jose_antonio: 'a rua teve esse nome a partir da Guerra Civil',
        hotel: 'outro postal dos mesmos hotéis é de cerca de 1910',
        barco: 'é um postal feito para os navios da Mala Real Inglesa',
        escuadra_rusa: 'a esquadra russa do Báltico parou em Vigo em outubro de 1904',
        autor: 'pela época em que o autor trabalhou',
        virgen: 'a imagem foi inaugurada em 1930, e o postal é posterior',
        templo: 'o templo foi construído entre 1932 e 1937, e o postal é posterior',
        coleccion: 'pelo tipo de placa e pela época da coleção'
      },
      proponer_fecha: 'Sugerir outra data', fecha_titulo: 'De que ano é esta foto?', fecha_anio: 'Ano', fecha_comentario: 'Como sabe? (opcional)',
      prop_clic: (t) => 'Clique no mapa onde acha que foi tirada «' + t + '».',
      prop_marcado: 'Ponto marcado. Pode clicar noutro sítio para o alterar.',
      prop_comentario: 'Comentário (opcional): o que o leva a pensar que é aqui?',
      prop_nota: 'O GitHub vai abrir para enviar a sugestão (é preciso uma conta gratuita). Vamos revê-la antes de alterar o mapa.',
      cancelar: 'Cancelar', enviar: 'Enviar sugestão',
      ley_conocida: 'Localização conhecida', ley_sin: 'Por confirmar',
      acerca_titulo: 'Sobre o VigoVello',
      acerca_html:
        '<p>Um mapa de fotografias históricas de Vigo, inspirado no <a href="https://www.oldnyc.org" target="_blank" rel="noopener">OldNYC</a>. Cada foto do mapa é um local: clique nela para ver as imagens tiradas ali.</p>' +
        '<p>O VigoVello é um visualizador: carrega as imagens a partir dos sites onde estão alojadas e só guarda cópia de algumas que já são de domínio público. Junto a cada foto indicam-se a sua origem, o seu autor (se for conhecido) e a sua licença. Só se usam imagens de domínio público ou com uma licença que permite mostrá-las num site sem fins lucrativos.</p>' +
        '<p>Os lugares com o nome em itálico ou com um ponto oco não têm localização confirmada. Se sabe onde foram tiradas as fotos, use «Sugerir localização» na foto. Também pode <a id="enlace-repo" href="#" target="_blank" rel="noopener">colaborar no projeto</a>.</p>' +
        '<p>As datas com asterisco, como «Cerca de 1910*», não vêm do arquivo: somos nós que as propomos, comparando a foto com outras que têm data. Se souber o ano, use «Sugerir outra data».</p>'
    },
    fr: {
      ver_todas: 'Tout voir', antes: 'Avant 1900', antes_de: 'Avant 1900', en_lugares: 'dans', de: 'sur', sin_mapa: 'Votre navigateur ne peut pas afficher la carte.',
      buscar: 'Rechercher', buscar_pista: 'Rue, lieu ou photo', sin_resultados: (q) => 'Aucun résultat pour « ' + q + ' »',
      grupo_lugares: 'Lieux', grupo_fotos: 'Photos', ver_mapa: 'Carte', pasear: 'Se promener', ver_hoy: 'Voir aujourd’hui',
      cerca: 'Près de moi', cerca_error: 'Impossible de savoir où vous êtes. Vérifiez l’autorisation de localisation du navigateur.',
      cerca_lejos: 'Vous êtes loin de Vigo : il n’y a ici que des photos de la ville et de la ria.', cerca_aqui: 'Vous êtes ici',
      titulo_pagina: 'VigoVello · Le Vigo d’autrefois sur la carte',
      meta_desc: 'Carte de photographies historiques de Vigo : parcourez la ville d’autrefois rue par rue.',
      subtitulo: 'La ville d’autrefois, à sa place',
      epoca: 'Époque', todas: 'Toutes', sin_fecha: 'Sans date',
      decada: (d) => 'Années ' + d,
      acerca: 'À propos', idioma: 'Langue',
      foto: 'photo', fotos: 'photos', lugar: 'lieu', lugares: 'lieux',
      fotografia: 'photographie', fotografias: 'photographies',
      error_carga: 'Impossible de charger les photos',
      mapa_aria: 'Carte de Vigo avec des photographies historiques',
      cerrar: 'Fermer', anterior: 'Photo précédente', siguiente: 'Photo suivante',
      lugar_sin_nombre: 'Lieu sans nom', sin_titulo: 'Sans titre',
      imagen_pendiente: 'Image à venir',
      no_carga: 'Chargement impossible', no_carga_det: 'L’image n’est pas disponible sur son site d’origine',
      ub_sin_confirmar: 'Emplacement non confirmé · placé à titre indicatif',
      ub_aproximada: 'Emplacement approximatif',
      ub_sin_corta: 'emplacement non confirmé',
      proponer: 'Proposer un emplacement', proponer_otra: 'Proposer un autre emplacement',
      ver_original: 'Voir sur le site d’origine',
      autor_desconocido: 'Auteur inconnu',
      lic_PD: 'Domaine public', lic_PDM: 'Domaine public (Public Domain Mark)', lic_VER: 'Licence : voir la page d’origine',
      hacia: 'v.', cerca_de: 'Vers',
      est_nota: 'Date approximative, proposée par VigoVello selon notre meilleure estimation',
      est_motivo: {
        serie: 'd’après l’éditeur de la carte et sa ressemblance avec d’autres de date connue',
        editor: 'd’après l’éditeur de la carte et son impression',
        numero: 'd’après le numéro donné par l’éditeur, proche d’autres de date connue',
        sin_dividir: 'le dos de la carte est du modèle antérieur à 1906',
        matasellos: 'd’après le cachet postal, qui semble de 1907',
        misma: 'c’est la même image qu’une autre photo datée',
        comparada: 'd’après les bâtiments et le port, comparés à d’autres photos datées',
        tranvia: 'le tramway électrique, lancé en 1914, est déjà là',
        sin_tranvia: 'pas encore de rails de tramway, arrivés en 1914',
        nautico: 'le bâtiment du Club nautique, de 1945, est déjà là',
        hospital: 'l’hôpital, inauguré en 1955, est déjà là',
        cine: 'le cinéma Royalty a ouvert fin 1916',
        escuela: 'l’école du soir fonctionnait déjà dans les années 1910 et sa directrice a reçu un hommage en 1930',
        navarra: 'le croiseur a porté ce nom de la guerre civile aux années 1950',
        jose_antonio: 'la rue a porté ce nom à partir de la guerre civile',
        hotel: 'une autre carte des mêmes hôtels date d’environ 1910',
        barco: 'c’est une carte faite pour les navires de la Royal Mail',
        escuadra_rusa: 'la flotte russe de la Baltique a fait escale à Vigo en octobre 1904',
        autor: 'd’après l’époque où son auteur a travaillé',
        virgen: 'la statue a été inaugurée en 1930, et la carte est postérieure',
        templo: 'l’église a été construite entre 1932 et 1937, et la carte est postérieure',
        coleccion: 'd’après le type de plaque et l’époque de la collection'
      },
      proponer_fecha: 'Proposer une autre date', fecha_titulo: 'De quelle année date cette photo ?', fecha_anio: 'Année', fecha_comentario: 'Comment le savez-vous ? (facultatif)',
      prop_clic: (t) => 'Cliquez sur la carte là où vous pensez que « ' + t + ' » a été prise.',
      prop_marcado: 'Point placé. Vous pouvez cliquer ailleurs pour le déplacer.',
      prop_comentario: 'Commentaire (facultatif) : qu’est-ce qui vous fait penser que c’est ici ?',
      prop_nota: 'GitHub va s’ouvrir pour envoyer la proposition (un compte gratuit est nécessaire). Nous la vérifierons avant de modifier la carte.',
      cancelar: 'Annuler', enviar: 'Envoyer la proposition',
      ley_conocida: 'Emplacement connu', ley_sin: 'Non confirmé',
      acerca_titulo: 'À propos de VigoVello',
      acerca_html:
        '<p>Une carte de photographies historiques de Vigo, inspirée d’<a href="https://www.oldnyc.org" target="_blank" rel="noopener">OldNYC</a>. Chaque photo de la carte est un lieu : cliquez dessus pour voir les images prises à cet endroit.</p>' +
        '<p>VigoVello est une visionneuse : elle charge les images depuis les sites qui les hébergent et ne garde une copie que de quelques-unes, déjà dans le domaine public. À côté de chaque photo figurent sa provenance, son auteur (s’il est connu) et sa licence. Seules sont utilisées des images du domaine public ou dont la licence permet de les montrer sur un site à but non lucratif.</p>' +
        '<p>Les lieux dont le nom est en italique ou marqués d’un point creux n’ont pas d’emplacement confirmé. Si vous savez où leurs photos ont été prises, utilisez « Proposer un emplacement » sur la photo. Vous pouvez aussi <a id="enlace-repo" href="#" target="_blank" rel="noopener">contribuer au projet</a>.</p>' +
        '<p>Les dates avec astérisque, comme « Vers 1910* », ne viennent pas des archives : nous les proposons en comparant la photo avec d’autres qui sont datées. Si vous connaissez l’année, utilisez « Proposer une autre date ».</p>'
    }
  };

  // Nombres de lugar genéricos. Los topónimos oficiales (Porta do Sol, O Berbés…) no se traducen.
  const LUGARES = {
    'Campo de Granada': { es: 'Campo de Granada', gl: 'Campo de Granada', en: 'Campo de Granada', pt: 'Campo de Granada', fr: 'Campo de Granada' },
    'Vigo (sin ubicar)': { es: 'Vigo (sin ubicar)', gl: 'Vigo (sen localizar)', en: 'Vigo (not located)', pt: 'Vigo (sem localização)', fr: 'Vigo (non localisé)' },
    'Ría de Vigo': { es: 'Ría de Vigo', gl: 'Ría de Vigo', en: 'Vigo estuary', pt: 'Ria de Vigo', fr: 'Ria de Vigo' },
    'Puerto de Vigo': { es: 'Puerto de Vigo', gl: 'Porto de Vigo', en: 'Port of Vigo', pt: 'Porto de Vigo', fr: 'Port de Vigo' },
    'Antigua playa del Areal': { es: 'Antigua playa del Areal', gl: 'Antiga praia do Areal', en: 'Former Areal beach', pt: 'Antiga praia do Areal', fr: 'Ancienne plage de l’Areal' },
    'Casa de Caridad': { es: 'Casa de Caridad', gl: 'Casa de Caridade', en: 'Charity House', pt: 'Casa de Caridade', fr: 'Maison de charité' },
    'Escuela Obrera': { es: 'Escuela Obrera', gl: 'Escola Obreira', en: 'Workers’ School', pt: 'Escola Operária', fr: 'École ouvrière' },
    'Vista general': { es: 'Vista general', gl: 'Vista xeral', en: 'General view', pt: 'Vista geral', fr: 'Vue générale' },
    'Vista general desde el Castro': { es: 'Vista general desde el Castro', gl: 'Vista xeral dende o Castro', en: 'General view from O Castro', pt: 'Vista geral do Castro', fr: 'Vue générale depuis le Castro' },
    'Muelle de Trasatlánticos': { es: 'Muelle de Trasatlánticos', gl: 'Peirao de Transatlánticos', en: 'Ocean liner pier', pt: 'Cais dos Transatlânticos', fr: 'Quai des transatlantiques' },
    'Teatro García Barbón': { es: 'Teatro García Barbón', gl: 'Teatro García Barbón', en: 'García Barbón Theatre', pt: 'Teatro García Barbón', fr: 'Théâtre García Barbón' },
    'Estación de ferrocarril': { es: 'Estación de ferrocarril', gl: 'Estación de ferrocarril', en: 'Railway station', pt: 'Estação ferroviária', fr: 'Gare ferroviaire' },
    'Teatro Tamberlik': { es: 'Teatro Tamberlik', gl: 'Teatro Tamberlik', en: 'Tamberlik Theatre', pt: 'Teatro Tamberlik', fr: 'Théâtre Tamberlik' },
    'Teatro Rosalía': { es: 'Teatro Rosalía', gl: 'Teatro Rosalía', en: 'Rosalía Theatre', pt: 'Teatro Rosalía', fr: 'Théâtre Rosalía' },
    'Estrecho de Rande': { es: 'Estrecho de Rande', gl: 'Estreito de Rande', en: 'Rande Strait', pt: 'Estreito de Rande', fr: 'Détroit de Rande' },
    'Muelle del Comercio': { es: 'Muelle del Comercio', gl: 'Peirao do Comercio', en: 'Comercio pier', pt: 'Cais do Comércio', fr: 'Quai du Commerce' },
    'Xardíns de Elduayen': { es: 'Jardines de Elduayen', gl: 'Xardíns de Elduayen', en: 'Elduayen Gardens', pt: 'Jardins de Elduayen', fr: 'Jardins d’Elduayen' },
    'Concatedral de Santa María': { es: 'Concatedral de Santa María', gl: 'Concatedral de Santa María', en: 'Co-cathedral of Santa María', pt: 'Concatedral de Santa María', fr: 'Cocathédrale Santa María' },
    'Monte da Guía': { es: 'Monte de la Guía', gl: 'Monte da Guía', en: 'A Guía hill', pt: 'Monte da Guía', fr: 'Mont de la Guía' },
    'Illa de Toralla': { es: 'Isla de Toralla', gl: 'Illa de Toralla', en: 'Toralla Island', pt: 'Ilha de Toralla', fr: 'Île de Toralla' },
    'Illa de San Simón': { es: 'Isla de San Simón', gl: 'Illa de San Simón', en: 'San Simón Island', pt: 'Ilha de San Simón', fr: 'Île de San Simón' },
    'Pavillón de As Travesas': { es: 'Pabellón de As Travesas', gl: 'Pavillón de As Travesas', en: 'As Travesas sports hall', pt: 'Pavilhão de As Travesas', fr: 'Palais des sports d’As Travesas' },
    'Campo de Coia': { es: 'Campo de Coia', gl: 'Campo de Coia', en: 'Coia ground', pt: 'Campo de Coia', fr: 'Terrain de Coia' },
    'Balaídos': { es: 'Balaídos', gl: 'Balaídos', en: 'Balaídos', pt: 'Balaídos', fr: 'Balaídos' },
    'Real Club Náutico': { es: 'Real Club Náutico', gl: 'Real Club Náutico', en: 'Royal Yacht Club', pt: 'Real Clube Náutico', fr: 'Real Club Náutico' },
    'Casco Vello': { es: 'Casco Vello', gl: 'Casco Vello', en: 'Old Town (Casco Vello)', pt: 'Casco Vello (centro histórico)', fr: 'Vieille ville (Casco Vello)' },
    'Monte do Castro': { es: 'Monte do Castro', gl: 'Monte do Castro', en: 'O Castro hill', pt: 'Monte do Castro', fr: 'Colline du Castro' },
    'Illas Cíes': { es: 'Islas Cíes', gl: 'Illas Cíes', en: 'Cíes Islands', pt: 'Ilhas Cíes', fr: 'Îles Cíes' },
    'Praia de Samil': { es: 'Playa de Samil', gl: 'Praia de Samil', en: 'Samil beach', pt: 'Praia de Samil', fr: 'Plage de Samil' },
    'Aeropuerto de Peinador': { es: 'Aeropuerto de Peinador', gl: 'Aeroporto de Peinador', en: 'Peinador airport', pt: 'Aeroporto de Peinador', fr: 'Aéroport de Peinador' },
    'Zoo da Madroa': { es: 'Zoo de A Madroa', gl: 'Zoo da Madroa', en: 'A Madroa zoo', pt: 'Zoo da Madroa', fr: 'Zoo d’A Madroa' },
    'Praza de América': { es: 'Plaza de América', gl: 'Praza de América', en: 'Praza de América', pt: 'Praza de América', fr: 'Praza de América' },
    'Hospital Xeral': { es: 'Hospital Xeral', gl: 'Hospital Xeral', en: 'Hospital Xeral', pt: 'Hospital Xeral', fr: 'Hôpital Xeral' },
    'Rúa de Urzáiz': { es: 'Calle de Urzáiz', gl: 'Rúa de Urzáiz', en: 'Rúa de Urzáiz', pt: 'Rua de Urzáiz', fr: 'Rue Urzáiz' },
    'Rúa de García Barbón': { es: 'Calle de García Barbón', gl: 'Rúa de García Barbón', en: 'Rúa de García Barbón', pt: 'Rua de García Barbón', fr: 'Rue García Barbón' },
    'Rúa do Marqués de Valladares': { es: 'Calle del Marqués de Valladares', gl: 'Rúa do Marqués de Valladares', en: 'Rúa do Marqués de Valladares', pt: 'Rua do Marqués de Valladares', fr: 'Rue du Marqués de Valladares' },
    'Igrexa de Santiago': { es: 'Iglesia de Santiago', gl: 'Igrexa de Santiago', en: 'Church of Santiago', pt: 'Igreja de Santiago', fr: 'Église de Santiago' },
    'Seminario Maior': { es: 'Seminario Mayor', gl: 'Seminario Maior', en: 'Major Seminary', pt: 'Seminário Maior', fr: 'Grand séminaire' },
    'Pazo da Pastora': { es: 'Pazo de A Pastora', gl: 'Pazo da Pastora', en: 'A Pastora manor house', pt: 'Paço da Pastora', fr: 'Manoir d’A Pastora' },
    'Convento de San Francisco': { es: 'Convento de San Francisco', gl: 'Convento de San Francisco', en: 'Convent of San Francisco', pt: 'Convento de San Francisco', fr: 'Couvent de San Francisco' },
    'Edificio de la Mala Real Inglesa': { es: 'Edificio de la Mala Real Inglesa', gl: 'Edificio da Mala Real Inglesa', en: 'Royal Mail Lines building', pt: 'Edifício da Mala Real Inglesa', fr: 'Immeuble de la Royal Mail' },
    'Playas de Vigo': { es: 'Playas de Vigo', gl: 'Praias de Vigo', en: 'Vigo beaches', pt: 'Praias de Vigo', fr: 'Plages de Vigo' },
    'Fondo de la ría': { es: 'Fondo de la ría', gl: 'Fondo da ría', en: 'Head of the estuary', pt: 'Fundo da ria', fr: 'Fond de la ria' },
    'Estación de Redondela': { es: 'Estación de Redondela', gl: 'Estación de Redondela', en: 'Redondela station', pt: 'Estação de Redondela', fr: 'Gare de Redondela' },
    'Praia de Cesantes': { es: 'Playa de Cesantes', gl: 'Praia de Cesantes', en: 'Cesantes beach', pt: 'Praia de Cesantes', fr: 'Plage de Cesantes' },
    'Ría de Aldán': { es: 'Ría de Aldán', gl: 'Ría de Aldán', en: 'Aldán inlet', pt: 'Ria de Aldán', fr: 'Ria d’Aldán' },
    'Praia América': { es: 'Playa América', gl: 'Praia América', en: 'Praia América', pt: 'Praia América', fr: 'Playa América' },
    'Templo Votivo do Mar': { es: 'Templo Votivo del Mar', gl: 'Templo Votivo do Mar', en: 'Votive Temple of the Sea', pt: 'Templo Votivo do Mar', fr: 'Temple votif de la Mer' },
    'Praia de Patos': { es: 'Playa de Patos', gl: 'Praia de Patos', en: 'Patos beach', pt: 'Praia de Patos', fr: 'Plage de Patos' },
    'Castelo de Monterreal': { es: 'Castillo de Monterreal', gl: 'Castelo de Monterreal', en: 'Monterreal Castle', pt: 'Castelo de Monterreal', fr: 'Château de Monterreal' },
    'Praia da Concheira': { es: 'Playa de A Concheira', gl: 'Praia da Concheira', en: 'A Concheira beach', pt: 'Praia da Concheira', fr: 'Plage d’A Concheira' },
    'Virxe da Rocha': { es: 'Virgen de la Roca', gl: 'Virxe da Rocha', en: 'Virgin of the Rock', pt: 'Virgem da Rocha', fr: 'Vierge de la Roche' },
    'Castelo de Soutomaior': { es: 'Castillo de Soutomaior', gl: 'Castelo de Soutomaior', en: 'Soutomaior Castle', pt: 'Castelo de Soutomaior', fr: 'Château de Soutomaior' },
    'Camino de Circunvalación': { es: 'Camino de Circunvalación', gl: 'Camiño de Circunvalación', en: 'Circunvalación road', pt: 'Caminho de Circunvalación', fr: 'Chemin de Circunvalación' },
    'Ensenada de San Simón': { es: 'Ensenada de San Simón', gl: 'Enseada de San Simón', en: 'San Simón cove', pt: 'Enseada de San Simón', fr: 'Anse de San Simón' },
    'Rúa de Luis Taboada': { es: 'Calle de Luis Taboada', gl: 'Rúa de Luis Taboada', en: 'Rúa de Luis Taboada', pt: 'Rua de Luis Taboada', fr: 'Rue Luis Taboada' },
    'Praia de San Sebastián': { es: 'Playa de San Sebastián', gl: 'Praia de San Sebastián', en: 'San Sebastián beach', pt: 'Praia de San Sebastián', fr: 'Plage de San Sebastián' },
    'Escola de Artes e Oficios': { es: 'Escuela de Artes y Oficios', gl: 'Escola de Artes e Oficios', en: 'School of Arts and Crafts', pt: 'Escola de Artes e Ofícios', fr: 'École des Arts et Métiers' },
    'Banco de Vigo': { es: 'Banco de Vigo', gl: 'Banco de Vigo', en: 'Bank of Vigo', pt: 'Banco de Vigo', fr: 'Banque de Vigo' },
    'Río Lagares en Sárdoma': { es: 'Río Lagares en Sárdoma', gl: 'Río Lagares en Sárdoma', en: 'River Lagares at Sárdoma', pt: 'Rio Lagares em Sárdoma', fr: 'Le Lagares à Sárdoma' },
    'Praia da Foz': { es: 'Playa de la Foz', gl: 'Praia da Foz', en: 'A Foz beach', pt: 'Praia da Foz', fr: 'Plage de la Foz' },
    'Camiño de San Xoán': { es: 'Camino de San Juan', gl: 'Camiño de San Xoán', en: 'San Xoán road', pt: 'Caminho de San Xoán', fr: 'Chemin de San Xoán' },
    'Vigo desde el mar': { es: 'Vigo desde el mar', gl: 'Vigo desde o mar', en: 'Vigo from the sea', pt: 'Vigo visto do mar', fr: 'Vigo vu de la mer' },
    'Puerto pesquero': { es: 'Puerto pesquero', gl: 'Porto pesqueiro', en: 'Fishing port', pt: 'Porto de pesca', fr: 'Port de pêche' },
    'Ladera del Castro': { es: 'Ladera del Castro', gl: 'Ladeira do Castro', en: 'O Castro hillside', pt: 'Encosta do Castro', fr: 'Versant du Castro' },
    'Antigua ribera de Coia': { es: 'Antigua ribera de Coia', gl: 'Antiga ribeira de Coia', en: 'Old Coia shoreline', pt: 'Antiga ribeira de Coia', fr: 'Ancien rivage de Coia' },
    'Vigo rural (zona orientativa)': { es: 'Vigo rural (zona orientativa)', gl: 'Vigo rural (zona orientativa)', en: 'Rural Vigo (approximate area)', pt: 'Vigo rural (zona orientativa)', fr: 'Vigo rural (zone indicative)' },
    'Panificadora de Vigo': { es: 'Panificadora de Vigo', gl: 'Panificadora de Vigo', en: 'Vigo Panificadora (bread factory)', pt: 'Panificadora de Vigo', fr: 'Panificadora de Vigo (boulangerie industrielle)' },
    'Casa del Pueblo': { es: 'Casa del Pueblo', gl: 'Casa do Pobo', en: 'Casa del Pueblo (workers’ centre)', pt: 'Casa do Povo', fr: 'Maison du peuple' },
    'Parque de Las Cabañas': { es: 'Parque de Las Cabañas', gl: 'Parque das Cabanas', en: 'Las Cabañas park', pt: 'Parque de Las Cabañas', fr: 'Parc de Las Cabañas' },
    'Cemiterio de Pereiró': { es: 'Cementerio de Pereiró', gl: 'Cemiterio de Pereiró', en: 'Pereiró cemetery', pt: 'Cemitério de Pereiró', fr: 'Cimetière de Pereiró' },
    'Campo del Relleno': { es: 'Campo del Relleno', gl: 'Campo do Recheo', en: 'El Relleno ground', pt: 'Campo do Relleno', fr: 'Terrain du Relleno' }
  };

  const CLAVE = 'vigovello-idioma';
  function inicial() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && T[q]) return q;
    try { const g = localStorage.getItem(CLAVE); if (g && T[g]) return g; } catch (e) {}
    for (const l of navigator.languages || [navigator.language || '']) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (T[c]) return c;
    }
    return 'es';
  }

  let actual = inicial();
  const oyentes = [];

  window.I18N = {
    idiomas: IDIOMAS,
    bandera: (c) => BANDERAS[c](),
    get idioma() { return actual; },
    t(clave, ...args) {
      const v = (T[actual] && T[actual][clave]) ?? T.es[clave];
      return typeof v === 'function' ? v(...args) : v;
    },
    lugar(nombre) { return (LUGARES[nombre] && LUGARES[nombre][actual]) || nombre; },
    licencia(codigo) {
      if (!codigo) return '';
      const k = 'lic_' + codigo;
      return T[actual][k] || codigo;
    },
    plural(n, uno, varios) { return n + ' ' + (n === 1 ? this.t(uno) : this.t(varios)); },
    cambiar(c) {
      if (!T[c] || c === actual) return;
      actual = c;
      try { localStorage.setItem(CLAVE, c); } catch (e) {}
      oyentes.forEach((f) => f(c));
    },
    alCambiar(f) { oyentes.push(f); }
  };
})();
