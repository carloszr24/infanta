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

En espera, ocultos con `false`: pedir a domicilio, eventos, puntuaciones de TripAdvisor/TheFork y distintivo de TripAdvisor.

Las reseñas y la nota de Google están en `home.ts` (`reviews`), copiadas del perfil el 2026-12-21: no se actualizan solas.

## Antes de darla por terminada

Publicada en https://infanta.vercel.app: **cada subida a `main` se despliega sola**. Mientras `site.origin` esté vacío,
las páginas llevan `noindex` para que Google no muestre el borrador.

- [ ] `npm run build` sin datos pendientes.
- [ ] El restaurante confirma que es sin lactosa y da los alérgenos de cada plato.
- [ ] Dominio principal en `site.origin` y, en `vercel.json`, redirección 308 del resto (con/sin www y `*.vercel.app`).
- [ ] Variables de Resend puestas en Vercel y reserva de prueba recibida (mirar también spam).
- [ ] Iconos de alérgenos definitivos cuando haya alérgenos por plato (ahora son números).
- [ ] Textos legales revisados. El mapa puede crear cookies de terceros en `/reservar` sin pasar por el aviso: confirmarlo con quien revise.
- [ ] Todo guardado en git; desplegar solo lo guardado y con confirmación.
- [ ] En la web publicada: formulario de reserva, mapa, analítica y 404 funcionan, y la consola no muestra bloqueos de CSP.

## Fotos y horarios especiales

Las fotos salen de la web anterior del restaurante (restauranteinfanta.com), guardadas en `material/web-actual/`.
`node scripts/imagenes.mjs` genera las de `src/assets/fotos`. Para cambiar una, sustituir el original y volver a ejecutarlo.

En espera y ocultos: la carta de bebidas (`drinks = false`) y los alérgenos (la leyenda aparece sola cuando los platos los
tengan en `menu.ts`). En la portada no se enseñan huecos de datos que faltan (email, WhatsApp, redes, reseñas).

Los días con horario distinto (Navidad) están en `site.specialHours`: afectan a las horas reservables y muestran
un aviso que desaparece solo cuando pasan las fechas.

## Reservas

Formulario en `/reservar` → función `api/reservar.ts` → correo con [Resend](https://resend.com/docs).
En Vercel (Settings → Environment Variables), y después volver a desplegar:

| Variable | Valor |
|---|---|
| `RESEND_API_KEY` | Clave de Resend. Secreta: nunca en el código ni en git |
| `RESERVAS_EMAIL` | Correo donde llegan las reservas |
| `RESERVAS_FROM` | Opcional: remitente de un dominio verificado en Resend |

Sin dominio verificado, Resend solo entrega al correo de la propia cuenta: hay que crearla con el correo del restaurante.
Plan gratuito: 100 correos al día y 3.000 al mes. En local, copiar `.env.example` a `.env.local`.

Las horas salen de `site.hours` (cada media hora, hasta 30 minutos antes del cierre). Los festivos no se calculan.

## Añadir una ruta

Añadirla en `src/content/routes.ts`, en `src/App.tsx`, su título en `texts.ts` y su reescritura en `vercel.json`.
