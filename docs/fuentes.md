# Fuentes

Qué archivos y webs se han mirado, con qué resultado y cómo se llega a ellos. No se repite una fuente revisada salvo que haya algo nuevo.

## Revisadas

| Fuente | Resultado |
|---|---|
| Wikimedia Commons (categorías de Vigo, revistas ilustradas, Flickr Commons, etiquetas de dominio público) | 122 imágenes en el mapa. Se importan con `scripts/importar_commons.py`. El 24/12/2026 su buscador rechazó casi todas las consultas desde la sesión (demasiadas peticiones). El 25/12/2026, igual. Subir fotos desde la sesión no es posible, ni con cuenta: Wikimedia bloqueó ese día los servidores de Claude hasta 2031. |
| Galiciana, a través de Europeana | 270 postales en el mapa. |
| Rijksmuseum, a través de Europeana (8/11/2026) | 6 grabados en el mapa. Falta el enlace de una postal (`CANDIDATAS.md`, 7). Descartados mapas, sátiras, alegorías y objetos. |
| ETH Zúrich (E-Pics) | Fotos de 1896, 1898 y 1934 a través de Commons. Tres por aclarar (`CANDIDATAS.md`, 2). |
| Nationaal Archief | Una foto del Mundial 82. Se puede enlazar con `https://service.archief.nl/gaf/api/file/v1/default/<fileuuid>` (el número sale en el código de la ficha), así que no hace falta subirla a Commons. Falta aclarar el partido (`CANDIDATAS.md`, 1). El buscador de la web no funciona desde la sesión. |
| Royal Museums Greenwich (31/10/2026) | 12 fichas. Falta la dirección de las imágenes: pide crear un usuario. |
| PK Porthcurno (31/10/2026) | Parcial. 2 fotos preparadas. Desde la sesión solo se abren las fichas cuyo enlace pasa el usuario. |
| Internet Archive (23/12/2026) | 2 imágenes en el mapa y 3 dudosas (`CANDIDATAS.md`, 9), todas de libros de viajes. Mirados: Hartley 1911, Wigram 1906, Wood 1910, «The Story of Santiago» 1912, Meakin 1909, Bell 1922, búsquedas de imágenes con «Vigo» y las postales Tuck de la Newberry. Taboada (1840): sin mirar sus láminas. El 24/12/2026 se repitió la búsqueda con otras palabras: solo medallas de Rande, un cuadro de 1930 y dos postales de 1968 con derechos; nada publicable. Más tarde, esa noche, se encontró cómo leer los libros desde la sesión: el texto en `https://archive.org/stream/<ID>/<ID>_djvu.txt`, las páginas en `https://iiif.archive.org/iiif/3/<ID>/manifest.json` y la búsqueda dentro de todos los libros en `https://archive.org/services/search/beta/page_production/` (`service_backend=fts`, muy lenta). Mirados los pies de foto con «Vigo» de unos 735 libros de viajes de 1890 a 1932: 2 fotos nuevas de J. Harris Stone (*The English Illustrated Magazine*, noviembre de 1910) preparadas en la segunda tanda; 10 de Calvert (1911) y otras, en `CANDIDATAS.md`, 12. Leídos también los textos de 1.650 revistas: los tomos de *Blanco y Negro* de 1892 a 1908 dan 29 fotos y pinturas preparadas en la segunda tanda (las de autor dudoso, en `CANDIDATAS.md`, 12); *Mundo Gráfico* (1911-1938) tiene bastantes de Vigo, pero casi todas de Pacheco y otros autores con derechos vivos. Sin fotos de Vigo útiles: Murguía «Galicia» (1888), Rada «Viaje de SS. MM. y AA.» (1860), Grandmontagne (1922), Insua (1889), revista *Galicia* de Montevideo (1929-1930). *La Ilustración Española y Americana* (1869-1900, unos 60 volúmenes con texto) y *La Ilustración Artística*: 18 grabados en la segunda tanda y 3 dudas en `CANDIDATAS.md`, 12. Ojo: el nombre del archivo de texto no siempre coincide con el identificador; hay que mirarlo en `https://archive.org/metadata/<ID>`. |
| Internet Archive, revistas y libros (24/12/2026) | Vistas las 23 páginas que faltaban. Sirven 14 imágenes de Vigo, de 1872 a 1926 (publicadas): *Illustrated London News* 23/3/1872 y 24/1/1874, *The Graphic* 21/2/1874, *The Navy and Army Illustrated* 3/6/1899 (A. Debenham), *Caras y Caretas* 149, 313, 427, 467 y 1445, y Jousset 1912 (Hauser y Menet). No se encontró la imagen, o no muestra Vigo: *Illustrated London News* 1887, 1904 y 1929, y *Caras y Caretas* 325, 343, 394, 405, 1554 (retratos de jugadores del Celta), 1558, 1679 y 1738. *Mundo Gráfico* (52 números con fotos de Pacheco): no entran, murió en 1954. Unos 3.000 libros de viajes leídos: nada más. |
| Biblioteca Nacional de España, a través de Europeana (23/12/2026) | 129 fichas con «Vigo»: 6 en el mapa; el resto, en `CANDIDATAS.md`, 10. Su web rechaza programas (y su `robots.txt` lo pide): no insistir. Las imágenes se enlazan con `https://bdh-rd.bne.es/pdf.raw?query=id:<número>&page=1&jpeg=true`; el usuario confirmó que se ven. |
| Galiciana, Arquivo Dixital, a través de Europeana (24/12/2026) | 229 fichas con «Vigo» miradas; 204 preparadas: 79 aéreas (1961–1977), 52 de h. 1960, 51 de Loty (h. 1928) y 22 postales. CC BY-NC-ND 4.0: necesita el sí del usuario para esta fuente. Si se le piden muchas imágenes seguidas, contesta con una página de control en vez de la foto; la web usa entonces la copia de 400 px de Europeana. |
| Royal Museums Greenwich, a través de Europeana (24/12/2026) | 9 grabados y dibujos preparados, con la copia de 400 px de Europeana. Las fotos de los años 30 no están en Europeana. |
| Biblioteca Virtual del Patrimonio Bibliográfico, a través de Europeana (24/12/2026) | 8 fotos de Siorty (junio de 1957, archivo de Camilo José Cela), CC BY 4.0, preparadas. |
| Museos de Estonia, Marinmuseum y archivo Leijer (Suecia), Real Academia de la Historia, Biblioteca Digital de Castilla y León, a través de Europeana (24/12/2026) | 11 imágenes libres preparadas. |
| Memòria Digital de Catalunya, a través de Europeana (24/12/2026) | 2 fotos de Joaquim Morelló preparadas; otras 7 ya estaban en el mapa por Commons. Dudosas en `CANDIDATAS.md`, 11. |
| CSIC (Simurg), a través de Europeana (24/12/2026) | Solo dudosas: Ksado, Lladó y otros (`CANDIDATAS.md`, 11). |
| Library of Congress | No accesible desde la sesión; sin resultados. |
| Flickr, Finna, Gallica, Openverse, DigitaltMuseum, Atopo, Centro Português de Fotografia, E-Pics, Nationaal Archief, Nasjonalbiblioteket (24/12/2026) | No se abren desde la sesión o no dan resultados útiles. No insistir. |
| Alrededores de Vigo en Galiciana, Arquivo Dixital, BNE y Memòria Digital de Catalunya, a través de Europeana (24/12/2026) | 157 fotos preparadas en la segunda tanda: Baiona 67, Redondela 39, Nigrán 23, Cangas y Moaña 16, Arcade, Soutomaior y O Porriño 10, y 2 de Vigo. Quedan agotadas para Vigo y la ría. |
| Imperial War Museums, Historic England, The National Archives, docutren, Museo del Ferrocarril, IGN, Biblioteca Virtual de Defensa, Biblioteca Municipal de Angers, Trove, Digital NZ, Metropolitan Museum (24/12/2026) | No se abren desde la sesión: hace falta que el usuario permita la web. Lo que interesa de cada una, en `CANDIDATAS.md`, 12. |
| Fotografía Patrimonial de Chile, «Vigo» (1913) | Todos los derechos reservados: descartada. |

| Centro Português de Fotografia, en [Digitarq](https://digitarq.arquivos.pt/) (25/12/2026) | Unas 240 fichas de Vigo y alrededores miradas; 96 publicadas el 25/12/2026 (47 de Aurélio da Paz dos Reis, h. 1900). CC BY-SA 4.0, según el visor de cada foto. Se busca en `/api/docs/search?query=…` (diez resultados por página), el número de archivo sale en `/api/rdigital/<id de la ficha>` y la imagen se enlaza con `/rdigital/dissemination?fileId=<número>`: es un JPEG aunque diga TIFF, y carga desde la web. Las de Pontevedra ciudad, Santiago y A Coruña no entran. |
| Biblioteca Virtual de Defensa y Biblioteca Municipal de Angers (25/12/2026) | Permitidas en la sesión, pero sus webs rechazan los programas. No insistir. |

| Instituto Geográfico Nacional, ortofotos históricas (25/12/2026) | 28 vistas aéreas de Vigo y la ría del vuelo americano de 1956-1957, publicadas el 25/12/2026. CC BY 4.0 scne.es, según su propio servicio. Se enlazan con `https://www.ign.es/wms/pnoa-historico` (capa `AMS_1956-1957`): la dirección lleva las coordenadas del recorte y devuelve un JPEG fijo, que carga desde la web. Las capas de 1973-1986 y 1981-1986 salieron vacías en Vigo a la primera; sin volver a probar. El vuelo de 1945-1946, sin probar. |
| Library of Congress (25/12/2026) | Ya se abre. Una decena de búsquedas: casi todo es Vigo de Indiana. Un grabado alemán de Rande de 1702, publicado. |
| Digitarq, otros archivos portugueses (25/12/2026) | Buscado «Vigo», «Baiona», «Redondela», «Cangas» y otras: 1.312 fichas. Fuera del Centro Português de Fotografia apenas hay fotos de Vigo; 2 fotos más de este centro (J. Viana Jorge, 1946 y 1973), publicadas. |
| Europeana, búsquedas en otros idiomas (25/12/2026) | 2.981 fichas repasadas por título: nada libre nuevo. Hay unas 300 del Museo Etnolóxico de Ribadavia, varias de Vigo, con todos los derechos reservados. |

## Sin revisar

Búsqueda en paralelo del 25/12/2026 (66 imágenes publicadas; dudosas en `CANDIDATAS.md`, 15):

- **Internet Archive:** *Revista del Centro Gallego* de Montevideo (1917-1927), *Mundo Gráfico* (1916-1923), *Illustrated London News* (1904) y libros antiguos. Hecho.
- **Flickr:** solo la asociación Ponte...nas ondas! tiene fotos de Vigo con licencia libre. El resto, con todos los derechos.
- **Biblioteca Nacional de Noruega:** nada de Vigo seguro. **E-Pics (ETH)** y **Nationaal Archief:** el buscador usa otra dirección que no se abre desde la sesión. **DigitaltMuseum:** rechaza programas.
- **Instituto Geográfico Nacional:** de los demás años no hay imagen enlazable. Los negativos sueltos de la Fototeca tienen otras condiciones.
- **Leventhal Map Center:** nada de Vigo. **Deutsche Digitale Bibliothek:** no deja entrar a programas (tiene al menos «Vigo, Stadtansicht mit Hafen»). **Biblioteca Nacional de Australia:** bloqueada. **photos.com:** vende copias, no se ha mirado.
- **Sin abrir todavía:** fototeca del IPCE (Wunderlich, CC BY-NC-ND 2.5; murió en 1975), Simurg (CSIC), Consello da Cultura Galega, Arquivo Municipal de Lisboa y Hemeroteca de Lisboa (*Ilustração Portuguesa*, 1915 y 1920-1923).

Las webs que aún no se abren desde la sesión: `CANDIDATAS.md`, 12.

## Colecciones localizadas

### Probablemente utilizables (licencia abierta o dominio público por antigüedad)

| Colección | Qué hay | Derechos | Cómo seguir |
|---|---|---|---|
| [ETH-Bibliothek Zürich, E-Pics Bildarchiv](https://e-pics3.ethz.ch/en/home_en/) | De aquí salen las fotos de 1896, 1898 y 1934 que ya están en el mapa. Su serie de diapositivas «Dia 247» tiene más fotos de Vigo. | CC BY-SA 4.0 en las fichas comprobadas. | Buscar «Vigo» en E-Pics y comprobar la licencia de cada ficha. |
| [Postales de Eugenio Krapf en Commons](https://commons.wikimedia.org/wiki/Category:Postcards_published_by_Eugenio_Krapf) | Postales del editor y fotógrafo vigués Eugenio Krapf, hacia 1900. | Muy probablemente dominio público: tienen más de 100 años y el autor murió hace más de 80. | Revisar la ficha de cada postal. |
| Colección Seoane Prado (en Commons) | De aquí sale la vista desde el Castro (fotógrafo Thoman, 1920–1940). | La foto comprobada está marcada como dominio público (Public Domain Mark). | Buscar en Commons «Colección Seoane Prado» o «Thoman» para ver si hay más fotos de Vigo. |
| [Biblioteca Digital Hispánica (BNE)](https://bdh.bne.es/) | Postales y fotografías antiguas. | La BNE [permite el uso comercial gratuito](https://www.bne.es/es/noticias/0430-bne-permitira-uso-comercial-gratuito-imagenes-digitalizadas-obras-dominio-publico) de sus imágenes digitalizadas de obras en dominio público. | Buscar «Vigo» y quedarse con las que la ficha marque como dominio público. |
| Álbum «Recuerdo de Vigo», Hauser y Menet (Biblioteca de Galicia) | 20 postales de principios del siglo XX: Príncipe, Urzáiz, Berbés, Bouzas, Castro, Paseo de Alfonso, una conservera… Lo describe [este artículo de VigoÉ](https://www.vigoe.es/vigo/mas-vigo/un-album-de-vistas-de-vigo-de-hace-un-siglo/). | Por su antigüedad, probablemente dominio público. Hay que confirmarlo en la ficha de Galiciana. | Buscarlo en [Galiciana](https://biblioteca.galiciana.gal/) y comprobar sus condiciones de uso. |

### Con derechos o sin licencia clara: pedir permiso antes de usar

| Colección | Qué hay | Problema |
|---|---|---|
| [Fondo da Asociación da Prensa de Vigo](https://atopo.depo.gal/) (Deputación de Pontevedra, buscador Atopo) | 509 fotos, diapositivas y postales de la segunda mitad del siglo XX, más de 300 de Ángel Llanos. | Algunos medios dicen que son «de dominio público», pero se refieren a que se pueden consultar gratis. Son fotos recientes con autor conocido, así que casi seguro tienen derechos. Habría que pedir permiso a la Deputación. |
| [Fondos gráficos de la Deputación de Pontevedra](https://arquivos.depo.gal/es/fondos-graficos) | Unas 6.600 postales digitalizadas. | La web solo indica «Copyright © Deputación de Pontevedra», sin licencia abierta. Las postales muy antiguas pueden ser de dominio público, pero hay que confirmarlo. |
| [Postais históricas municipais (Concello de Vigo)](https://postaishistoricasmunicipais.vigo.org/es/) | Colección municipal de postales históricas. | 1.762 postales; 616 fechadas antes de 1925. Condiciones (leídas el 25/12/2026): uso sin fines comerciales, para investigación, educación y disfrute personal; el autor de la foto puede conservar derechos. Aceptadas por el usuario para las libres por antigüedad. **Revisada el 25/12/2026: publicadas 316**; el 26/12/2026, 9 más, buscadas por hitos en los textos de las 1.762 fichas (quedan las demás posteriores a 1925, sin mirar una a una, y las apartadas en `CANDIDATAS.md`, 16). |
| Archivo Pacheco (Concello de Vigo) | El gran archivo fotográfico de Vigo. | Derechos del Concello. Solo con permiso o con una licencia libre explícita. |
| [Oldpik](https://oldpik.com/es/lugar/europa-espana-galicia-pontevedra-vigo) | 34 fotos antiguas de Vigo (1870–1972). | Es un agregador sin licencia ni fuente original. No usar salvo que se localice el original con licencia libre. |

## Pedir permiso

| Fuente | Contacto | Notas |
|---|---|---|
| Royal Museums Greenwich (fotos de Vigo de los años 30) | `CANDIDATAS.md`, apartado 5 | Uso gratuito no comercial con condiciones; solo falta resolver cómo enlazar las imágenes. |
| Archivo Pacheco | Concello de Vigo | El gran archivo visual de la ciudad. Claude puede redactar el correo de solicitud. Algunas fotos del Archivo Pacheco ya están en Commons con CC BY-SA 4.0. |
| [Postales de la Deputación de Pontevedra](https://arquivos.depo.gal/es/fondos-graficos) (unas 6.600) | Servizo de Patrimonio Documental e Bibliográfico | La web solo indica «Copyright © Deputación de Pontevedra». |
| Fondo de la Asociación de la Prensa de Vigo (509 fotos, más de 300 de Ángel Llanos) | Deputación de Pontevedra ([Atopo](https://atopo.depo.gal/)) | Fotos de la segunda mitad del siglo XX con autores conocidos. |

## Acceso desde una sesión de Claude

La conexión de la sesión solo llega a las webs permitidas en su entorno. Antes de buscar en una fuente se comprueba si está permitida; si no, se pide permiso para añadirla. No se rodea el bloqueo por otra vía.
