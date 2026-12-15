# Tour travel luxury

- `scripts/content.mjs` contains both language variants, contact details, route names and destination copy. Keep Romanian and English changes in sync. The Romanian home page is `/`, and English pages are under `/en/`.
- `scripts/render.mjs` is a dependency-free build-time renderer. It writes all pages and copies `public/` to the `dist/` publish directory. Edit source files, not `dist/`.
- `public/site.js` handles the itinerary form, contact dialog, destination filtering and opt-in music. Keep the site readable without JavaScript and never load the audio before the visitor requests it.
- `public/forms.html` registers the `flight-inquiry` form with Netlify. Keep its input names in sync with the posted fields. An inquiry is a quote request only; do not imply live inventory, payment or a confirmed reservation.
- `public/styles.css` defines the responsive black-and-gold theme. Use existing custom properties and leave text legible over photography. Destination images in `public/img/` are illustrative and delivered through Netlify Image CDN.
- Do not invent agency policies, reviews, fares, office information or route availability. Do not collect payment or passport details in inquiries.
