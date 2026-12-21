# Restaurante Infanta (nombre por confirmar)

Landing de una página con reservas, textos legales y 404. Solo en español. Sin backend: todo el contenido está en el código.

## Ver en local

```bash
npm install
npm run dev                        # desarrollo
npm run build && npm run preview   # como en Vercel: cabeceras, CSP, rutas y 404 (http://127.0.0.1:4321)
```

## Dónde se rellena cada dato

| Dato | Archivo |
|---|---|
| Nombre, contacto, WhatsApp, horario, dominio, reparto, redes, titular, GA4 | `src/content/site.ts` |
| Carta (nombre, descripción, precios por tapa/media/ración, alérgenos) | `src/content/menu.ts` |
| Bebidas | `src/content/drinks.ts` |
| Fotos, especialidades, historia, opciones alimentarias, eventos, reseñas y puntuaciones | `src/content/home.ts` |
| Textos de la interfaz | `src/content/texts.ts` |
| Textos legales (borrador, pendiente de revisión) | `src/content/legal.ts` |
| Colores y tipografías | `src/index.css` |

`null` significa «falta» y muestra un marcador en la web. `false` significa «no lo tiene o está en espera» y oculta el elemento.
`npm run build` avisa de cuántos datos siguen en `null`.

Las fotos van en WebP, ajustadas al tamaño en que se ven, dentro de `src/assets/`, y en los archivos de datos se referencian con
`new URL('../assets/foto.webp', import.meta.url).href` (salen con nombre único y caché larga). Las tipografías (Montserrat y EB Garamond, libres) se alojan en el proyecto, no en Google Fonts.

`node scripts/imagenes.mjs` genera el logo, el favicon y la imagen para redes a partir de los originales.

El material original (logo, carta, fotos) va en `material/`, que no se sube a git.

En espera, ocultos con `false`: pedir a domicilio, eventos, puntuaciones de Google/TripAdvisor/TheFork y distintivo de TripAdvisor.

## Antes de publicar

- [ ] `npm run build` sin datos pendientes.
- [ ] El restaurante confirma que es sin lactosa y da los alérgenos de cada plato.
- [ ] Dominio principal en `site.origin` y, en `vercel.json`, redirección 308 del resto (con/sin www y `*.vercel.app`).
- [ ] Clave de Web3Forms puesta y reserva de prueba recibida en el correo (mirar también spam).
- [ ] En Web3Forms: reducir la conservación de envíos (por defecto 3 años; mínimo 7 días) y firmar su acuerdo de encargado del tratamiento.
- [ ] Iconos de alérgenos definitivos cuando haya alérgenos por plato (ahora son números).
- [ ] Textos legales revisados. El mapa y el motor de reservas pueden crear cookies de terceros en `/reservar` sin pasar por el aviso: confirmarlo con quien revise.
- [ ] Todo guardado en git; desplegar solo lo guardado y con confirmación.
- [ ] En la web publicada: formulario de reserva, mapa, analítica y 404 funcionan, y la consola no muestra bloqueos de CSP.

## Reservas

Formulario propio en `/reservar`, sin servidor: lo reenvía por correo [Web3Forms](https://docs.web3forms.com/).
Para activarlo, el restaurante pide una clave en web3forms.com con el email donde quiere recibir las reservas y se pega en
`site.bookingFormKey`. La clave es pública por diseño.

Las horas salen de `site.hours` (cada media hora, hasta 30 minutos antes del cierre). Los festivos no se calculan.

## Añadir una ruta

Añadirla en `src/content/routes.ts`, en `src/App.tsx`, su título en `texts.ts` y su reescritura en `vercel.json`.
