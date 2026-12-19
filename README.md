# Natybos — Parque Natural San Juan

Sitio de una página para el camping y parque natural Natybos, km 58,5 de la Ruta 9 sur, camino a
Fuerte Bulnes, Punta Arenas (natybos.cl).

Está construido sobre la **plantilla EcoSphere de Framer** (https://ecosphere.framer.website/): misma
estructura de secciones, misma familia de componentes y el mismo lenguaje — serif editorial, verde
bosque sobre papel cálido, etiquetas de sección con hoja, tarjetas redondeadas, imágenes recortadas en
forma orgánica, botones pastilla con la flecha separada y filas numeradas.

Demo estática, sin build. Se abre `index.html` o se sube tal cual a cualquier hosting.

## Archivos

```
index.html            versión en español (contenido, SEO, JSON-LD, Open Graph)
en/index.html         versión en inglés de todo el sitio
css/styles.css        estilos y tokens
js/app.js             calculadora, modales, galería, mapa, puntero y ambiente
assets/img/           fotos optimizadas (.webp), logo y favicons
assets/img/galeria/   copias optimizadas de la galería sin fin
robots.txt            indexación
sitemap.xml           mapa del sitio
README.md             este archivo
PROMPTS-ACTIVIDADES.md  prompts por si hay que generar fotos
imagenes-mas/         originales que envió el cliente (no se publican)
variante-editorial/   versión anterior (no se publica)
demo-preview/         capturas de control (no se publica)
```

Las imágenes originales (`.webp`/`.jpg` en la raíz y en `imagenes-mas/`) se conservan sin tocar; las
de `assets/img/` son copias recomprimidas en **WebP** (~3,7 MB entre todas) más un `.jpg` de respaldo
para Open Graph (`rio-panorama.jpg`).

## Secciones

1. **Hero** — “Camping junto al río San Juan”, foto panorámica a sangre y datos duros (km, tiempo,
   fogón).
2. **El parque** — presentación + cuatro tarjetas: km 58,5, 1 h 10, puesta de sol 22:20 y los cinco
   espacios.
3. **Qué incluye** — cinco filas con icono: camping, picnic, cabañas, quincho, río y senderos.
4. **Galería sin fin** — quince fotos (las originales del parque + las nuevas de `imagenes-mas`)
   pasan en bucle horizontal, a distinto ancho según su proporción, sin recortes. Se pausa al pasar
   el mouse y se puede **arrastrar** con el mouse o el dedo (clic sostenido). El panorama del hero no
   se repite acá. Las copias optimizadas viven en `assets/img/galeria/`.
5. **El parque en fotos** — tres tarjetas con imagen, texto y un bloque de datos destacado (panel
   verde bosque con íconos dorados) al pie.
6. **Panoramas** — kayak, pesca deportiva, caminata, fotografía, aves y bosque, en una banda verde
   bosque (misma base que "Qué incluye") con texto crema, números dorados 01–05 y fotos 3:4. Se
   presentan como **lo que se puede hacer desde Natybos, campamento base**, no como servicios del
   parque: cada ficha es foto + número + título + "Ver panorama" y abre un **modal** (`<dialog>`) con
   la foto grande, la descripción del panorama, un recuadro con "Desde aquí", "A qué distancia
   estás", "Los beneficios de acampar aquí" o "Qué puedes hacer desde aquí", el dato práctico y el
   link a WhatsApp. Todo el texto usa español de Chile (tú, sin voseo). Se cierra con la X, con Escape o clickeando afuera. Al pie hay un solo
   llamado general. El precio de kayak salió de la lista (pendiente de confirmar si el parque lo
   ofrece); el kayak se coordina con prestadores de la zona. Las imágenes se llaman `act-kayak.jpg`,
   `act-pesca.jpg`, `act-caminata.jpg`, `act-fotografia.jpg` y `act-aves.jpg`.
7. **Precios** — carta tipográfica en dos columnas, con una sola foto a la izquierda (cabaña, mesa
   y asadero) centrada. Las dos fotos apiladas anteriores hacían una columna demasiado larga y
   angostaban la carta; se volvió a una sola foto y la carta recuperó ancho. en dos columnas (sin tarjetas), agrupada por espacio, con una
   franja final para consultar el total.
8. **Reserva** — los cuatro pasos como **línea de tiempo horizontal** (círculos numerados unidos por
   un filete), y abajo una foto y la calculadora. En el celular la línea de tiempo pasa a vertical. y la calculadora “Armá tu estadía”, que arma el total y el mensaje
   de WhatsApp.
9. **Cita** — la frase de marca sobre una foto del río, sin atribuirla a ninguna persona.
10. **Cómo llegar** — simulación vectorial del viaje desde Punta Arenas: el mapa dibuja la pampa, el
   Estrecho, Monte Tarn, el río San Juan con su puente y el km 58,5. El recorrido corre en **bucle**
   automático al entrar en pantalla: 9 s de viaje, 1,8 s de espera y arranca de nuevo; se detiene si
   el mapa sale de la vista. El botón **Recorrer** lo reinicia. Abajo van el kilometraje, el tiempo y
   una frase por tramo.
11. **Dudas** — seis preguntas a la izquierda y la respuesta en el panel de la derecha.
12. **Cierre** — “Ven a encender el fuego” con la foto de fondo y el botón.
13. **Pie** — wordmark grande, chips de navegación y datos de contacto.

### La simulación de la ruta (datos reales)

El mapa **no es un dibujo libre**: está proyectado en Mercator a partir de OpenStreetMap.

| Dato | Fuente | Valor |
| --- | --- | --- |
| Ruta y distancia | OSRM sobre la red OSM | **58,43 km** Punta Arenas → Natybos |
| Natybos | OSM, camp_site | -53,6438109, -70,9547270 |
| Punta Arenas | OSM, city | -53,1625688, -70,9078220 |
| Fuerte Bulnes | OSM, attraction | -53,6303260, -70,9171695 |
| Bahía Mansa | OSM, hamlet | -53,6072991, -70,9335985 |
| Monte Tarn | OSM, peak | -53,7519926, -71,0235352 |
| Faro San Isidro | OSM, lighthouse | -53,7852196, -70,9745595 |
| Costa del Estrecho | OSM, natural=coastline | 387 puntos simplificados |
| Río San Juan | OSM, waterway=river | 301 puntos simplificados |

La distancia calculada (58,43 km) coincide con el “km 58,5” que declara el cliente: los puntos son
los reales, no una aproximación.

**El mapa va girado, con el norte a la izquierda.** La ruta es un corredor norte-sur: para que entre a
ancho completo hay que rotar la proyección 90°, que conserva todas las distancias y ángulos entre
puntos. Está declarado en el texto de la sección y en la brújula del mapa. Si en algún momento se
prefiere el norte arriba, hay que aceptar un mapa vertical.

Para regenerarlo: el `viewBox` es `0 0 4013 1440`. Si se cambia el recorte geográfico hay que volver a
proyectar (Mercator, norte a la izquierda) y actualizar los `left/top` de cada `.pin`, que son
porcentajes exactos sobre esa proyección. Los puntos no se mueven a mano.

En el celular el mapa queda más ancho que la pantalla y se puede arrastrar; durante la animación se
desplaza solo para seguir a la hoja viajera.

## Cómo editar

### WhatsApp
Buscar `56988290452` en `index.html` (botones) y en `js/app.js` (mensaje de la calculadora).

### Precios
Dos lugares que deben quedar sincronizados:

- `index.html`, sección `<section class="prices">`: la carta visible (`.price-group li`).
- `js/app.js`, objeto `PRICES`: lo que usa la calculadora para el total y el mensaje.

Si cambia uno y no el otro, la carta y el total dicen cosas distintas.

### Fotos
Reemplazar el archivo en `assets/img/` con el mismo nombre, o cambiar el `src`.

### Textos
La versión en español está en `index.html` (español de Chile, trato de "tú", sin voseo). La inglesa
está en `en/index.html` y se mantiene en paralelo: si se cambia un texto hay que repetirlo en el otro
archivo. Los textos dinámicos (calculadora, etapas del mapa) salen de `js/app.js` y cambian según el
`lang` del documento.

## Lo que hay que confirmar antes de publicar

Todo el contenido salió del análisis del 11 de diciembre de 2026. Estos puntos están escritos como
referencia y **deben validarse con el cliente**:

1. **Precios**: todos los valores (camping, niño, casa rodante, leña, picnic, cabañas, ropa de cama,
   quincho) son de referencia 2026–27 y así están rotulados en la página. El kayak ya no tiene precio
   (se presenta como panorama, coordinado aparte).
2. **Capacidades del quincho** (20 y 60 personas) y si el quincho grande ya se inauguró.
3. **Cantidad de cabañas y camas** por cabaña.
4. **Horario**: se usó “de 9 a 21 h”, todo el año.
5. **Distancias** a Monte Tarn, Bahía Mansa, Faro San Isidro, Fuerte Bulnes: aproximadas.
6. **Respuestas de las dudas**: mascotas, señal, estado del ripio y permiso de pesca.
7. **WhatsApp** `+56 9 8829 0452` y el enlace real de la página de Facebook.
8. **Datos legales**: Sociedad Comercial Natybos SpA, RUT 77.505.864-1.

## Lo que no está

- **Tour virtual 360** del quincho y las cabañas: no hay capturas. Se puede sumar después con
  Matterport o un visor propio.
- **Reserva con pago en línea**: la calculadora arma el mensaje de WhatsApp; el cobro del abono se
  sigue haciendo a mano. Si quieren link de pago, se conecta acá.
- **Video**: no existe material filmado del parque.

## Modo demo

La propuesta está en **Vercel** (demo para el cliente), no en el dominio final. Para que no se
indexe mientras es propuesta, las dos páginas llevan:

```html
<meta name="robots" content="noindex,nofollow">
```

y `robots.txt` tiene `Disallow: /` con el sitemap comentado.

Al pasar a producción en `natybos.cl` hay que:

1. Quitar las dos etiquetas `noindex,nofollow`.
2. En `robots.txt`, borrar el `Disallow` y descomentar el `Sitemap`.
3. Enviar `sitemap.xml` en Google Search Console.

## Publicación

Para subir a producción alcanza con:

```
index.html
en/
robots.txt
sitemap.xml
css/
js/
assets/img/
```

**No** hace falta subir `imagenes-mas/`, `demo-preview/`, `variante-editorial/`, `README.md` ni las
fotos sueltas de la raíz. El ZIP `natybos-produccion.zip` ya tiene esa selección (con
`rio-panorama.jpg` incluido porque es la imagen de Open Graph).

Pasos sugeridos:

1. Subir el contenido a la raíz del hosting de `natybos.cl`.
2. Verificar que `https://natybos.cl/` resuelva con HTTPS (el `canonical`, el `og:url` y el sitemap
   apuntan a esa URL con `www` no; si el dominio se usa con `www`, actualizar esas tres referencias).
3. En Google Search Console: agregar la propiedad y enviar `sitemap.xml`.
4. Probar en el celular: imágenes, modal de panoramas, calculadora, mapa en bucle y enlaces de
   WhatsApp.
5. Si se cambia cualquier archivo de `css/` o `js/`, subir la versión del query (`?v=6`) para evitar
   caché vieja.

La versión en inglés vive en `/en/` y se enlaza con el selector **ES / EN** del encabezado. Ambas
páginas tienen `hreflang` recíprocos y el sitemap declara los dos idiomas.

## Verificación

Control de diseño en 1440, 768 y 390 px: **0 fallos**, sin desborde horizontal, un solo `h1`, todas
las imágenes con texto alternativo y contraste AA en el texto corrido.

La plantilla usa a propósito recursos que la guía de estilo de la agencia evita (etiquetas pequeñas
en mayúsculas sobre los títulos, filas numeradas, líneas divisorias finas, tarjetas con icono, nav en
pastilla flotante y fondo crema). Se conservaron porque son el lenguaje de la plantilla que pidió el
cliente, y se declararon como excepciones al control (`--allow`), no se ocultaron.

### Fotos de actividades

Las cinco fotos de la sección Actividades son las que el cliente dejó en `imagenes-mas/`:

```
kayac.webp  →  assets/img/act-kayak.jpg
pesca deportiva.webp  →  assets/img/act-pesca.jpg
treking.webp  →  assets/img/act-caminata.jpg
fotografia.webp  →  assets/img/act-fotografia.jpg
aves.webp  →  assets/img/act-aves.jpg
```

Son verticales 3:4 (la de caminata es 4:5 y se recorta apenas). Los prompts quedaron en
`PROMPTS-ACTIVIDADES.md` por si hay que generar variantes.

### Fotografía: sin recortes

Las fotos son el contenido, no el relleno. **Ninguna imagen del parque se recorta**: cada contenedor
tiene la misma proporción que el archivo, así que se ve el encuadre completo.

| Foto | Proporción | Dónde |
| --- | --- | --- |
| `rio-panorama` | 3:1 | hero, galería sin fin y franja del panel de preguntas |
| `rio-amanecer` | 4:3 | blob de "El parque" y fondo de la cita |
| `rio-reflejo` | 4:3 | foto superpuesta y galería sin fin |
| `carpa-asadero` | 3:4 | blob de "Qué incluye" |
| `rio-piedras` | 3:4 | galería sin fin y tarjeta |
| `quincho-fuego` | 3:4 | tarjeta |
| `sitio-camping` | 3:4 | tarjeta |

Solo dos imágenes van como **fondo** (`object-fit: cover`): la de la cita y la del cierre. Ahí el
recorte es correcto porque el texto va encima y la foto es atmósfera, no el sujeto.

Si se reemplaza una foto por otra de distinta proporción, hay que actualizar el `aspect-ratio` de su
contenedor (`.hero-photo`, `.blob`, `.card-img`, `.faq-photo` o `.photo-band`); si no, vuelve a
recortar. Las tarjetas de fotos no llevan altura fija: la imagen manda.

La banda de fotos es una fila justificada: una horizontal de 4:3 y una vertical de 3:4 con la misma
altura, sin `object-fit`, así que el par entra completo.

### Bandas de color

Las secciones alternan tres fondos planos, sin degradés:

| Fondo | Token | Dónde |
| --- | --- | --- |
| Papel | `--bg` `#F8F5EA` | hero, El parque, fotos, reserva, ruta, cierre |
| Papel profundo | `--bg-alt` `#F1EDDC` | Qué incluye, Precios, Dudas |
| Verde claro | `--bg-green` `#E9F0DB` | Cita |

Se aplica con las clases `band-alt` y `band-green` en el `<section>`. El aire arriba y abajo de cada
banda viene del `padding-block` que comparten todas las secciones (`clamp(3rem, 4.4vw, 4.5rem)`), así
que si se agrega una sección nueva alcanza con darle una de las clases.



### Marca y favicon

El logo que envió el cliente (dos chevrones verdes, archivo original en
`assets/img/logo-natybos.webp`) se usa en:

- **Encabezado**: `assets/img/logo-mark.png` (versión transparente, 160 px) antes de la palabra
  Natybos.
- **Pie**: el mismo `logo-mark.png` arriba del wordmark grande.
- **Favicon**: `favicon-32.png`, `favicon-192.png`, `favicon.ico` y `apple-touch-icon.png`, sobre un
  cuadrado crema redondeado para que se lea igual en pestañas claras y oscuras.
- **Puntero del mouse**: el cursor propio (solo en computadora, con puntero fino) lleva el logo en
  lugar de la hoja.
- **Mapa**: el marcador que avanza por la ruta es un círculo crema con el logo adentro (reemplaza a
  la hoja).

Si se cambia el logo, alcanza con reemplazar esos PNG (mismo nombre y tamaño) y listo.

### Firma del pie

El pie firma como propuesta de diseño de **Agencia Patagoniacoach** (Franco Gallardo S., CEO ·
agenciapatagoniacoach.cl · +56 9 9568 4198 · fgallardo@agenciapatagoniacoach.cl), en una línea discreta del pie
(`.footer-agency`), con el logo chico y los mismos tonos crema/verde del sitio con el logo de la agencia (`assets/img/agencia-patagoniacoach.webp`) sobre chip
blanco. Está en `index.html` y `en/index.html`; los enlaces usan `tel:` y `mailto:`.

### Ambiente: agua, viento, hojas y luces

Todo el decorado ambiental es puro CSS/SVG, sin librerías, y se apaga con "reducir movimiento"
(como el resto):

| Elemento | Cómo se ve | Clase |
| --- | --- | --- |
| Luces | Manchas de luz verde/ámbar que se desplazan lento en cada sección | `.ambient .glow` |
| Hojas | Hojas del sprite que flotan y giran | `.mq-leaf` |
| Partículas | Motas que suben desde abajo, con fade | `.mote` |
| Viento | Líneas curvas que se dibujan y borran | `.wind path` |
| Velo de color | Gradiente suave en las bandas alternas | `.band-alt.has-ambient::before` |

Las secciones con decorado llevan la clase `.has-ambient`; el contenido (`.wrap`) queda por encima y
los gradientes viven en pseudo-elementos, así las superficies siguen siendo de color plano. Si se
quiere apagar solo una parte, se saca el bloque `.ambient` correspondiente del HTML.

### Por qué hay pocas tarjetas

La plantilla usa tarjetas en dos lugares: las cuatro cifras verdes de “El parque” y las tres fotos de
“El parque en fotos”. Todo lo demás es texto sobre el fondo: la carta de precios, los pasos de la
reserva, las preguntas y los datos del mapa van con líneas finas y espacio, no con cajas.

Se probó una versión más editorial (ensayo de fotos, cifras asimétricas, listas con filetes y
encabezados a la izquierda) y se descartó por decisión del cliente: la página volvió a esta versión.

Las advertencias que quedan son deliberadas: el crema cálido es el de la plantilla y el color del
coirón de Magallanes; y no hay video porque no existe material del parque.
