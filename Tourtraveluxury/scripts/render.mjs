import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { copy, destinations, email, phone, routes, siteName, telephone } from './content.mjs';

const icons = {
  plane: '<path d="M17 21v-8l-5.5-3.5V4a1.5 1.5 0 0 1 3 0v5.5L20 13v2l-5.5-1.5V19l1.5 1.5V22l-3-1-3 1v-1.5l1.5-1.5v-5.5L6 15v-2l5.5-3.5" transform="translate(-1 -1) rotate(42 13 12)"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>', northeast: '<path d="M6 18 18 6M8 6h10v10"/>', down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16"/>',
  users: '<circle cx="10" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M17 5a3 3 0 1 1 0 6m2 3a4 4 0 0 1 2 4v2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  phone: '<path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', close: '<path d="m6 6 12 12M6 18 18 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', sound: '<path d="M4 10v4m4-9v14m4-13v12m4-15v18m4-11v4"/>',
};

const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escape = (text) => String(text).replace(/[&<>"']/g, (symbol) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[symbol]);
const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
const label = (text, name) => `<label for="${name}">${text}</label>`;
const imageUrl = (name, width) => `/.netlify/images?url=/img/${name}.webp&amp;w=${width}&amp;fm=webp&amp;q=82`;
const brand = (locale) => `<a class="brand" href="${routes[locale].home}" aria-label="${siteName}"><img src="/img/Profile-photo.jpg" width="42" height="42" alt=""><span><strong>TOUR TRAVEL</strong><small>LUXURY</small></span></a>`;
const navLinks = (locale, page) => Object.entries(routes[locale]).map(([key, href]) => `<a href="${href}"${key === page ? ' aria-current="page"' : ''}>${copy[locale].navigation[key]}</a>`).join('');

function header(locale, page) {
  const text = copy[locale];
  return `<header class="site-header"><div class="wrap header-inner">
    ${brand(locale)}
    <nav class="desktop-nav" aria-label="${text.footerNav}">${navLinks(locale, page)}</nav>
    <div class="header-actions">
      <div class="languages" role="group" aria-label="${text.languages}">${icon('globe', 16)}${['ro', 'en'].map((language) => `<a href="${routes[language][page]}" hreflang="${language}" lang="${language}" aria-label="${language === 'ro' ? 'Română' : 'English'}"${locale === language ? ' aria-current="true"' : ''}>${language.toUpperCase()}</a>`).join('')}</div>
      <a class="button outline header-cta" href="${routes[locale].home}#booking">${text.hero.button} ${icon('northeast', 15)}</a>
      <details class="mobile-nav"><summary aria-label="${text.menu}">${icon('menu', 23)}</summary><nav aria-label="${text.footerNav}">${navLinks(locale, page)}<a href="${routes[locale].home}#booking">${text.hero.button} ${icon('northeast', 15)}</a></nav></details>
    </div>
  </div></header>`;
}

function footer(locale, page) {
  const text = copy[locale];
  return `<footer class="site-footer"><div class="wrap footer-grid">
    <div>${brand(locale)}<p>${text.founded}</p></div>
    <div><p class="footer-title">${text.footerNav}</p><nav class="footer-nav" aria-label="${text.footerNav}">${navLinks(locale, page)}</nav></div>
    <div><p class="footer-title">${text.navigation.contact}</p><a href="${telephone}">${phone}</a><a href="mailto:${email}">${email}</a></div>
  </div><div class="wrap footer-bottom"><span>© ${siteName}</span><span>${text.basedIn}</span></div></footer>
  <button class="sound-toggle" type="button" hidden data-sound data-play="${text.sound.on}" data-pause="${text.sound.off}" data-error="${text.sound.error}" aria-label="${text.sound.on}" title="${text.sound.on}" aria-pressed="false">${icon('sound', 17)}<span>${text.sound.short}</span></button><span class="sr-only" id="sound-status" aria-live="polite"></span>`;
}

function booking(locale) {
  const text = copy[locale].booking;
  const field = (name, title, symbol, control) => `<div class="booking-field booking-${name}">${label(title, name)}<div class="input-shell">${icon(symbol, 17)}${control}</div></div>`;
  const tripKinds = [[text.round, 'round-trip'], [text.one, 'one-way']];
  const details = ['trip-type', 'from', 'to', 'departure', 'return', 'travellers'];
  return `<section class="wrap booking-wrap" id="booking" aria-labelledby="booking-title">
    <form id="flight-plan" class="booking" data-required="${text.required}" data-same="${text.same}" data-date="${text.dateError}">
      <div class="booking-head"><div>${eyebrow(text.tag)}<h2 id="booking-title">${text.heading}</h2></div>
        <fieldset class="trip-types"><legend class="sr-only">${text.kind}</legend>${tripKinds.map(([title, value], index) => `<label><input type="radio" name="trip-type" value="${value}"${index === 0 ? ' checked' : ''}><span>${title}</span></label>`).join('')}</fieldset>
      </div>
      <div class="booking-grid">
        ${field('from', text.from, 'plane', `<input id="from" name="from" placeholder="${text.fromHint}" maxlength="80" required>`)}
        ${field('to', text.to, 'pin', `<input id="to" name="to" placeholder="${text.toHint}" maxlength="80" required>`)}
        ${field('departure', text.departure, 'calendar', `<input id="departure" name="departure" type="date" required>`)}
        ${field('return', text.return, 'calendar', `<input id="return" name="return" type="date" required>`)}
        ${field('travellers', text.travellers, 'users', `<select id="travellers" name="travellers">${Array.from({ length: 9 }, (_, index) => `<option value="${index + 1}">${index + 1} ${index === 0 ? text.singular : text.plural}</option>`).join('')}<option value="10+">10+ ${text.plural}</option></select>${icon('chevron', 15)}`)}
        <button type="submit" class="button gold flight-submit" hidden disabled>${text.button} ${icon('arrow', 18)}</button>
      </div>
      <p class="booking-note"><span class="tiny-star" aria-hidden="true">✧</span>${text.note}</p>
      <noscript><p>${text.noScript} <a href="${telephone}">${phone}</a> · <a href="mailto:${email}">${email}</a></p></noscript>
    </form>
    <dialog class="request-dialog" id="request-dialog" aria-labelledby="request-title">
      <button class="dialog-close icon-button" type="button" aria-label="${text.close}" data-close>${icon('close', 22)}</button>
      <div id="request-content">
        ${eyebrow(text.tag)}<h2 id="request-title">${text.dialog}</h2><p id="request-summary" class="request-summary"></p><p>${text.dialogText}</p>
        <form action="/forms.html" method="post" id="flight-request" data-sending="${text.sending}" data-send="${text.send}" data-error="${text.error}">
          <input type="hidden" name="form-name" value="flight-inquiry"><input type="hidden" name="language" value="${locale}">
          ${details.map((name) => `<input type="hidden" name="${name}">`).join('')}
          <p hidden><label>Leave blank <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
          <div class="dialog-fields">
            <label>${text.name}<input name="name" autocomplete="name" maxlength="100" required></label>
            <label>${text.email}<input name="email" type="email" autocomplete="email" maxlength="150" required></label>
            <label>${text.phone}<input name="phone" type="tel" autocomplete="tel" maxlength="35"></label>
          </div>
          <p class="privacy-note">${text.privacy} <a href="${routes[locale].terms}#inquiry-information" target="_blank" rel="noopener">${text.privacyLink}</a></p>
          <p class="request-error" role="alert" id="request-error" hidden></p>
          <button class="button gold" type="submit"><span>${text.send}</span> ${icon('arrow', 18)}</button>
        </form>
      </div>
      <div id="request-success" hidden><span class="contact-icon">${icon('check', 24)}</span><h2 id="success-title" tabindex="-1">${text.success}</h2><p>${text.received}</p><button class="button gold" type="button" data-close>${text.done}</button></div>
    </dialog>
  </section>`;
}

function destinationCard(destination, locale, index, expanded) {
  const [city, country, description] = destination[locale];
  const url = `${routes[locale].home}?to=${encodeURIComponent(destination.slug)}#booking`;
  return `<article class="destination-card${expanded ? ' expanded-card' : ''}" data-region="${destination.region}">
    <a class="destination-image" href="${url}" aria-label="${copy[locale].explore.route} ${city}">
      <img src="${imageUrl(destination.slug, 460)}" srcset="${imageUrl(destination.slug, 340)} 340w, ${imageUrl(destination.slug, 460)} 460w" sizes="(max-width: 600px) 90vw, (max-width: 920px) 46vw, 380px" loading="lazy" decoding="async" width="460" height="390" alt="">
      <span class="card-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div class="card-caption"><div><p>${country}</p><h3>${city}</h3></div><span class="card-arrow">${icon('northeast', 19)}</span></div>
    </a>${expanded ? `<p class="destination-detail">${description}</p>` : ''}
  </article>`;
}

function home(locale) {
  const { hero, explore, process, callout } = copy[locale];
  return `<section class="hero" aria-labelledby="hero-title">
    <img class="hero-image" src="${imageUrl('hero', 1584)}" srcset="${imageUrl('hero', 780)} 780w, ${imageUrl('hero', 1200)} 1200w, ${imageUrl('hero', 1584)} 1584w" sizes="(max-width: 600px) 780px, 100vw" width="1584" height="672" fetchpriority="high" alt="">
    <div class="wrap hero-inner"><div class="hero-copy">
      ${eyebrow(hero.tag)}<h1 id="hero-title">${hero.heading}<br><em>${hero.accent}</em></h1>    <p class="hero-text">${hero.text}</p><a class="button gold" href="#booking">${hero.button} ${icon('arrow', 20)}</a>
    </div><span class="hero-caption" aria-hidden="true"><span></span>${hero.caption} ${icon('down', 15)}</span></div>
  </section>
  ${booking(locale)}
  <section class="wrap featured section-space" aria-labelledby="featured-title">
    <div class="section-head"><div>${eyebrow(explore.tag)}<h2 id="featured-title">${explore.heading}</h2><p>${explore.text}</p></div><a class="button outline" href="${routes[locale].destinations}">${explore.button} ${icon('northeast', 17)}</a></div>
    <div class="destination-grid">${destinations.slice(0, 3).map((item, index) => destinationCard(item, locale, index, false)).join('')}</div>
  </section>
  <section class="process section-space" aria-labelledby="process-title"><div class="wrap">
    ${eyebrow(process.tag)}<h2 id="process-title">${process.heading}</h2>
    <ol>${process.steps.map(([title, description], index) => `<li><span class="step-number">0${index + 1}</span><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol>
  </div></section>
  <section class="wrap section-space callout-wrap"><div class="callout"><div>${eyebrow(callout.tag)}<h2>${callout.heading}</h2><p>${callout.text}</p></div><a class="button outline" href="${routes[locale].contact}">${callout.button} ${icon('northeast', 17)}</a></div></section>`;
}

function subheading(tag, heading, description) {
  return `<div class="subheading">${eyebrow(tag)}<h1>${heading}</h1><p>${description}</p></div>`;
}

function destinationPage(locale) {
  const { explore } = copy[locale];
  return `<section class="wrap subpage destination-page">
    ${subheading(explore.pageTag, explore.pageHeading, explore.pageText)}
    <div class="filters" role="group" aria-label="${explore.filters}" hidden>${['all', 'europe', 'beyond'].map((filter) => `<button type="button" data-filter="${filter}" aria-pressed="${filter === 'all'}">${explore[filter]}</button>`).join('')}</div>
    <div class="destination-grid">${destinations.map((item, index) => destinationCard(item, locale, index, true)).join('')}</div>
    <p class="image-note">${explore.illustrations}</p>
  </section>`;
}

function contactPage(locale) {
  const { contact, founded } = copy[locale];
  return `<section class="wrap subpage contact-page">
    ${subheading(contact.tag, contact.heading, contact.text)}
    <div class="contact-grid">
      <a class="contact-card" href="${telephone}"><span class="contact-icon">${icon('phone', 23)}</span><div><h2>${contact.phone}</h2><p>${phone}</p></div>${icon('northeast', 20)}</a>
      <a class="contact-card" href="mailto:${email}"><span class="contact-icon">${icon('mail', 23)}</span><div><h2>${contact.email}</h2><p>${email}</p></div>${icon('northeast', 20)}</a>
    </div>
    <p class="contact-note">${icon('pin', 17)} ${founded}</p>
    <div class="callout"><h2>${contact.note}</h2><a class="button gold" href="${routes[locale].home}#booking">${contact.link} ${icon('arrow', 18)}</a></div>
  </section>`;
}

function termsPage(locale) {
  const { terms } = copy[locale];
  return `<section class="wrap subpage terms-page">
    ${subheading(terms.tag, terms.heading, terms.text)}
    <div class="terms-grid">${terms.sections.map(([heading, description], index) => `<article${index === 4 ? ' id="inquiry-information"' : ''}><span class="step-number">0${index + 1}</span><div><h2>${heading}</h2><p>${description}</p>${index === 3 ? `<a href="https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_${locale}.htm">${terms.rights} ${icon('northeast', 14)}</a>` : ''}</div></article>`).join('')}</div>
    <p class="contact-note">${terms.questions} <a href="${routes[locale].contact}">${copy[locale].navigation.contact} ${icon('northeast', 14)}</a></p>
  </section>`;
}

const pages = { home, destinations: destinationPage, terms: termsPage, contact: contactPage };

function render(locale, page) {
  const { siteDescription, navigation, skip } = copy[locale];
  const title = page === 'home' ? siteName : `${navigation[page]} | ${siteName}`;
  const pageDescription = { home: siteDescription, destinations: copy[locale].explore.pageText, contact: copy[locale].contact.text, terms: copy[locale].terms.text }[page];
  const destinationNames = Object.fromEntries(destinations.map((item) => [item.slug, item[locale][0]]));
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#11100e">
    <title>${title}</title><meta name="description" content="${escape(pageDescription)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${siteName}"><meta property="og:title" content="${title}"><meta property="og:description" content="${escape(pageDescription)}">
    <link rel="icon" href="/img/Profile-photo.jpg"><link rel="stylesheet" href="/styles.css"><script type="module" src="/site.js"></script>
    ${page === 'home' ? `<script type="application/json" id="destination-names">${JSON.stringify(destinationNames)}</script>` : ''}
  </head><body><a class="skip-link" href="#main">${skip}</a>${header(locale, page)}<main id="main" tabindex="-1">${pages[page](locale)}</main>${footer(locale, page)}</body></html>`;
}

await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
for (const [locale, paths] of Object.entries(routes)) {
  for (const [page, route] of Object.entries(paths)) {
    const output = join('dist', route, 'index.html');
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, render(locale, page));
  }
}
