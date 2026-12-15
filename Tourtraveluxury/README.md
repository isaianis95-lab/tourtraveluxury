# Tour travel luxury

A Romanian and English site for a Romanian commercial flight ticket agency founded in 2023. Visitors can explore destinations, read booking information, contact the agency and submit an itinerary for a personalised quote. A submitted inquiry is not a reservation, payment or issued ticket.

The site uses Node.js to render static pages, plain CSS and JavaScript for the interface, Netlify Forms for flight inquiries, and Netlify Image CDN for responsive images. It does not require application credentials or an airline inventory connection. The site is in Romanian at `/` and English at `/en/`.

## Run locally

With Node.js 22 or later and the Netlify CLI installed:

```sh
npm run build
netlify dev --port 8889
```

Open `http://localhost:8889`. Re-run `npm run build` after editing the site to regenerate `dist/`. Check actual form delivery on a deployed site with form detection enabled; submissions are recorded under the `flight-inquiry` form in Netlify.
