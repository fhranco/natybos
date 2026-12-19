# Prompts · fotos de Actividades

Cinco imágenes verticales **3:4** (1200 × 1600) para reemplazar los archivos
`act-kayak.jpg`, `act-pesca.jpg`, `act-caminata.jpg`, `act-fotografia.jpg` y `act-aves.jpg`
en `assets/img/`.

## Cómo usarlos

1. Generá con la **misma semilla / estilo** y, si el modelo lo permite, usá una de las fotos del
   parque (`rio-amanecer.jpg` o `rio-reflejo.jpg`) como **referencia de estilo** para que la luz y el
   color coincidan con el resto del sitio.
2. Pedí **3:4 vertical** (Midjourney: `--ar 3:4 --style raw --v 6`; Flux/DALL·E: indicar
   "vertical 3:4").
3. **Evitá primeros planos de caras**: a los modelos les cuesta. Mejor gente de espaldas, de lejos o
   en movimiento.
4. Sumá al final el bloque de estilo común y el bloque negativo.

## Bloque de estilo común (agregar a todos)

```
documentary photograph, southern Chile, Patagonia, lenga forest and clear river, natural late-afternoon light, muted greens and warm sunlight, 35mm, shallow depth of field, realistic, vertical 3:4, no text, no logo, no watermark
```

## Bloque negativo (para modelos que lo aceptan)

```
no text, no logo, no watermark, no cartoon, no illustration, no 3D render, no oversaturated colors, extra fingers, distorted hands, deformed faces, helmets with logos, modern city skyline
```

---

## 1 · Kayak

```
A person paddling a blue kayak on a calm, clear Patagonian river, seen from the riverbank in a three-quarter view, lenga forest along both banks, wooden picnic tables and a brick asadero on a grassy shore in the background, late afternoon golden light, reflections on the water, documentary photograph, 35mm, shallow depth of field, vertical 3:4
```

*Qué debe verse:* remo y chaleco, agua quieta, árboles nativos, mesas y asadero del parque.
*Archivo:* `act-kayak.jpg`

## 2 · Pesca deportiva

```
An angler in waders fly-fishing on a clear Patagonian river, standing in shallow water, casting a line, lenga forest and a small bridge in the distance, early morning light with mist on the water, documentary photograph, 35mm, shallow depth of field, vertical 3:4
```

*Qué debe verse:* caña y línea en el aire, agua clara, bosque y puente al fondo.
*Alternativa:* pescador con red y trucha en las manos, plano medio, sin mostrar la cara.
*Archivo:* `act-pesca.jpg`

## 3 · Caminata

```
Two hikers with backpacks walking a trail through a lenga forest in Patagonia, dappled sunlight on the path, a mountain in the distance, seen from behind, documentary photograph, 35mm, shallow depth of field, vertical 3:4
```

*Qué debe verse:* sendero de tierra entre lengas, luz filtrada, montaña al fondo.
*Archivo:* `act-caminata.jpg`

## 4 · Fotografía

```
A person holding a camera, photographing a river at sunset, seen from behind, golden hour, low sun over the water, silhouette of lenga trees, Patagonia, documentary photograph, 35mm, vertical 3:4
```

*Qué debe verse:* cámara en mano, contraluz, reflejo del atardecer.
*Alternativa:* trípode junto a la ribera al amanecer, sin persona.
*Archivo:* `act-fotografia.jpg`

## 5 · Aves y bosque

```
An Andean condor soaring above a Patagonian river valley, lenga forest below, clear sky, late afternoon light, wildlife documentary photograph, sharp feather detail, vertical 3:4
```

*Qué debe verse:* cóndor planeando sobre el valle del río.
*Alternativa (más cercana):* dos caiquenes en la orilla de piedras del río, bosque de lenga detrás,
luz de mañana, foto de fauna.
*Archivo:* `act-aves.jpg`

---

## Texto alternativo sugerido

Si querés que ajuste los `alt` de las imágenes cuando las reemplaces:

- Kayak: *"Kayak en el río San Juan, entre el bosque de lenga."*
- Pesca: *"Pesca deportiva en el río San Juan, con la caña al atardecer."*
- Caminata: *"Caminata por el bosque del parque, rumbo a Monte Tarn."*
- Fotografía: *"Fotografía del atardecer sobre el río San Juan."*
- Aves: *"Aves de la ribera y el bosque de lenga del parque."*
