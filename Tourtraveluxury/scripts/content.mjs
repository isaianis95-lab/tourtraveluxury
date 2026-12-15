export const siteName = 'Tour travel luxury';
export const phone = '+40 729 196 056';
export const telephone = 'tel:+40729196056';
export const email = 'office@luxurytourtravel.ro';

export const routes = {
  en: { home: '/en/', destinations: '/en/destinations/', terms: '/en/terms/', contact: '/en/contact/' },
  ro: { home: '/', destinations: '/destinatii/', terms: '/termeni/', contact: '/contact/' },
};

export const destinations = [
  { slug: 'paris', region: 'europe', en: ['Paris', 'France', 'See the city from the Eiffel Tower and make time for a walk along the Seine.'], ro: ['Paris', 'Franța', 'Privește orașul din Turnul Eiffel și fă-ți timp pentru o plimbare pe malul Senei.'] },
  { slug: 'rome', region: 'europe', en: ['Rome', 'Italy', 'Start at the Colosseum, then wander the piazzas and side streets of the historic centre.'], ro: ['Roma', 'Italia', 'Începe cu o vizită la Colosseum, apoi rătăcește prin piețele și străduțele centrului istoric.'] },
  { slug: 'dubai', region: 'beyond', en: ['Dubai', 'United Arab Emirates', 'Pair the skyline around Burj Khalifa with a walk through the lanes of Old Dubai.'], ro: ['Dubai', 'Emiratele Arabe Unite', 'Admiră zgârie-norii din jurul Burj Khalifa și explorează străduțele vechiului Dubai.'] },
  { slug: 'barcelona', region: 'europe', en: ['Barcelona', 'Spain', 'Take in Gaudí’s Sagrada Família, then slow down on the waterfront.'], ro: ['Barcelona', 'Spania', 'Descoperă Sagrada Família, opera lui Gaudí, apoi bucură-te de o plimbare la malul mării.'] },
  { slug: 'london', region: 'europe', en: ['London', 'United Kingdom', 'Cross Westminster Bridge for views of Big Ben and the Thames.'], ro: ['Londra', 'Regatul Unit', 'Traversează Podul Westminster pentru o priveliște spre Big Ben și Tamisa.'] },
  { slug: 'istanbul', region: 'beyond', en: ['Istanbul', 'Türkiye', 'Visit the Blue Mosque in Sultanahmet and see the city from the Bosphorus.'], ro: ['Istanbul', 'Turcia', 'Vizitează Moscheea Albastră din Sultanahmet și admiră orașul de pe Bosfor.'] },
  { slug: 'lisbon', region: 'europe', en: ['Lisbon', 'Portugal', 'Find the yellow trams and steep, tiled streets of Alfama.'], ro: ['Lisabona', 'Portugalia', 'Descoperă tramvaiele galbene și străzile abrupte din Alfama, printre fațade cu azulejos.'] },
  { slug: 'athens', region: 'europe', en: ['Athens', 'Greece', 'Head up to the Acropolis and explore the lanes of Plaka below.'], ro: ['Atena', 'Grecia', 'Urcă la Acropole, apoi descoperă străduțele din cartierul Plaka.'] },
  { slug: 'vienna', region: 'europe', en: ['Vienna', 'Austria', 'Walk past the State Opera and pause for coffee in the old town.'], ro: ['Viena', 'Austria', 'Treci pe lângă Opera de Stat și oprește-te la o cafea în centrul vechi.'] },
];

export const copy = {
  en: {
    siteDescription: 'Tour travel luxury is a Romanian agency, founded in 2023, helping travellers request quotes for commercial airline tickets.',
    navigation: { home: 'Home', destinations: 'Destinations', terms: 'Terms of Service', contact: 'Contact' },
    menu: 'Open menu', skip: 'Skip to content', languages: 'Language', footerNav: 'Explore', basedIn: 'Romania', founded: 'Romanian flight agency · Est. 2023',
    hero: { tag: 'YOUR JOURNEY STARTS HERE', heading: 'Go somewhere', accent: 'extraordinary.', text: 'Commercial flights, with a personal touch. Tell us where you want to go and we’ll help you find a ticket that fits your trip.', button: 'Plan your trip', caption: 'ABOVE THE CLOUDS' },
    booking: {
      tag: 'FLIGHT INQUIRY', heading: 'Find your flight', round: 'Round trip', one: 'One way', kind: 'Trip type', from: 'From', to: 'To', departure: 'Departure', return: 'Return', travellers: 'Travellers',
      fromHint: 'City or airport', toHint: 'City or airport', button: 'Request a quote', dateHint: 'Select a date', note: 'Request a personalised quote. No payment or instant booking.',
      dialog: 'Your flight inquiry', dialogText: 'Leave your contact details so we can follow up about your trip.', name: 'Your name', email: 'Email address', phone: 'Phone (optional)', send: 'Send inquiry', sending: 'Sending…',
      close: 'Close', done: 'Done', success: 'Inquiry received', received: 'Thank you. We’ll use the details you provided to follow up. No ticket has been booked.',
      error: 'We couldn’t send your inquiry. Try again or contact us by phone or email.', same: 'Choose a destination different from your departure city or airport.',
      dateError: 'Choose a return date on or after departure.', required: 'Please enter a city or airport.', noScript: 'To request a quote without JavaScript, call or email us.',
      privacy: 'We use your details to respond to this inquiry. Please do not share passport or payment details.', privacyLink: 'About your information', singular: 'traveller', plural: 'travellers',
    },
    explore: { tag: 'DESTINATION EDIT', heading: 'Where to next?', text: 'A few places worth putting on your list.', button: 'All destinations', pageTag: 'THE TRAVEL EDIT', pageHeading: 'Somewhere new awaits.', pageText: 'Nine ideas for your next trip, from European city breaks to skylines farther afield. These are travel ideas, not a list of available flights.', all: 'All destinations', europe: 'Europe', beyond: 'Beyond Europe', route: 'Request a flight to', filters: 'Filter destinations', illustrations: 'Destination images are illustrative.' },
    process: { tag: 'FROM IDEA TO ITINERARY', heading: 'A simpler way to fly.', steps: [['Tell us where', 'Share your route, dates and number of travellers using our flight inquiry form.'], ['Review the options', 'We follow up to discuss flight options and the fare conditions for your trip.'], ['Confirm when ready', 'Decide if the suggested itinerary works for you before confirming directly with us.']] },
    callout: { tag: 'LET’S TALK TRAVEL', heading: 'The next move is yours.', text: 'Have a route in mind or a question about a ticket? Get in touch with Tour travel luxury.', button: 'Get in touch' },
    contact: { tag: 'DIRECT CONTACT', heading: 'Let’s talk travel.', text: 'Get in touch for help with commercial airline tickets or questions about your flight inquiry.', phone: 'Call us', email: 'Email us', note: 'Already know where you want to go?', link: 'Start a flight inquiry' },
    terms: { tag: 'GOOD TO KNOW', heading: 'Terms of Service', text: 'How flight inquiries work and what to check before you confirm a ticket.', sections: [
      ['What we do', 'Tour travel luxury is a Romanian agency founded in 2023. We help travellers book tickets for commercial airline flights. We do not offer private jets or helicopter services.'],
      ['Flight inquiries and confirmation', 'Submitting a form asks for a quote. It does not reserve a seat, issue a ticket or take a payment. Flight availability and fares can change before ticketing. Review the itinerary, total price and fare conditions when you receive a quote, and wait for confirmation before treating your flight as booked.'],
      ['Baggage, changes and cancellations', 'Baggage allowances and rules for changes, cancellations and refunds depend on the airline and fare. Check the conditions that apply to your ticket before confirming. Contact us if you need help with a ticket arranged through the agency.'],
      ['Travel documents and passenger rights', 'Check document, visa and transit requirements for your trip with the relevant authorities. If a flight is disrupted, consult the airline and the European Union’s passenger rights guide for information that may apply to your itinerary.'],
      ['Your inquiry information', 'The form collects your itinerary, name, email and, if you choose, phone number. The information is stored through Netlify Forms so Tour travel luxury can review and respond to your inquiry. Do not submit card numbers or passport details. Contact the agency with questions about your information.'],
    ], rights: 'EU air passenger rights', questions: 'Questions about a booking?' },
    sound: { on: 'Play ambient music', off: 'Pause ambient music', short: 'Ambient sound', error: 'Audio unavailable' },
  },
  ro: {
    siteDescription: 'Tour travel luxury este o agenție românească, înființată în 2023, care te ajută să soliciți oferte pentru bilete de avion pe curse comerciale.',
    navigation: { home: 'Acasă', destinations: 'Destinații', terms: 'Termeni și condiții', contact: 'Contact' },
    menu: 'Deschide meniul', skip: 'Mergi la conținut', languages: 'Limbă', footerNav: 'Explorează', basedIn: 'România', founded: 'Agenție de bilete de avion din România · Din 2023',
    hero: { tag: 'CĂLĂTORIA TA ÎNCEPE AICI', heading: 'Zboară spre locuri', accent: 'extraordinare.', text: 'Zboruri comerciale, cu o abordare personală. Spune-ne unde vrei să ajungi și te ajutăm să găsești un bilet potrivit călătoriei tale.', button: 'Planifică-ți călătoria', caption: 'DEASUPRA NORILOR' },
    booking: {
      tag: 'CERERE DE ZBOR', heading: 'Găsește zborul potrivit', round: 'Dus-întors', one: 'Doar dus', kind: 'Tipul călătoriei', from: 'Plecare din', to: 'Destinație', departure: 'Data plecării', return: 'Data întoarcerii', travellers: 'Pasageri',
      fromHint: 'Oraș sau aeroport', toHint: 'Oraș sau aeroport', button: 'Cere o ofertă', dateHint: 'Alege o dată', note: 'Solicită o ofertă personalizată. Fără plată sau rezervare instantanee.',
      dialog: 'Cererea ta de zbor', dialogText: 'Lasă-ne datele de contact ca să revenim cu detalii despre călătoria ta.', name: 'Numele tău', email: 'Adresa de e-mail', phone: 'Telefon (opțional)', send: 'Trimite cererea', sending: 'Se trimite…',
      close: 'Închide', done: 'Gata', success: 'Cerere primită', received: 'Mulțumim. Te vom contacta folosind datele furnizate. Niciun bilet nu a fost rezervat.',
      error: 'Cererea nu a putut fi trimisă. Încearcă din nou sau contactează-ne prin telefon sau e-mail.', same: 'Alege o destinație diferită de orașul sau aeroportul de plecare.',
      dateError: 'Alege o dată de întoarcere egală cu sau ulterioară plecării.', required: 'Introdu un oraș sau un aeroport.', noScript: 'Pentru a cere o ofertă fără JavaScript, sună-ne sau scrie-ne un e-mail.',
      privacy: 'Folosim datele tale pentru a răspunde cererii. Nu trimite date de pașaport sau de plată.', privacyLink: 'Despre datele tale', singular: 'pasager', plural: 'pasageri',
    },
    explore: { tag: 'SELECȚIE DE DESTINAȚII', heading: 'Unde zburăm data viitoare?', text: 'Câteva locuri de pus pe lista ta.', button: 'Toate destinațiile', pageTag: 'INSPIRAȚIE DE CĂLĂTORIE', pageHeading: 'Un loc nou te așteaptă.', pageText: 'Nouă idei pentru următoarea călătorie, de la escapade europene la orașe îndepărtate. Sunt idei de călătorie, nu o listă de zboruri disponibile.', all: 'Toate destinațiile', europe: 'Europa', beyond: 'Dincolo de Europa', route: 'Cere o ofertă pentru', filters: 'Filtrează destinațiile', illustrations: 'Imaginile destinațiilor sunt ilustrative.' },
    process: { tag: 'DE LA IDEE LA ITINERAR', heading: 'Mai simplu să zbori.', steps: [['Spune-ne unde mergi', 'Trimite-ne ruta, datele și numărul de pasageri prin formularul de zbor.'], ['Analizează opțiunile', 'Te contactăm pentru a discuta opțiunile de zbor și condițiile tarifare pentru călătoria ta.'], ['Confirmă când ești gata', 'Vezi dacă itinerarul propus ți se potrivește, apoi confirmă direct cu noi.']] },
    callout: { tag: 'HAI SĂ VORBIM DESPRE CĂLĂTORII', heading: 'Tu alegi unde mergi.', text: 'Ai deja o rută în minte sau o întrebare despre un bilet? Ia legătura cu Tour travel luxury.', button: 'Contactează-ne' },
    contact: { tag: 'CONTACT DIRECT', heading: 'Hai să vorbim.', text: 'Ia legătura cu noi pentru bilete pe zboruri comerciale sau întrebări despre cererea ta.', phone: 'Sună-ne', email: 'Scrie-ne', note: 'Știi deja unde vrei să ajungi?', link: 'Trimite o cerere de zbor' },
    terms: { tag: 'BINE DE ȘTIUT', heading: 'Termeni și condiții', text: 'Cum funcționează cererile de zbor și ce să verifici înainte de a confirma un bilet.', sections: [
      ['Serviciile noastre', 'Tour travel luxury este o agenție românească înființată în 2023. Ajutăm călătorii să rezerve bilete pentru zboruri comerciale. Nu oferim zboruri cu avioane private sau elicoptere.'],
      ['Cereri de zbor și confirmare', 'Prin trimiterea formularului soliciți o ofertă. Nu rezervi un loc, nu primești un bilet și nu efectuezi o plată. Disponibilitatea și tarifele se pot schimba înainte de emitere. Verifică itinerarul, prețul total și condițiile tarifare când primești oferta și așteaptă confirmarea înainte de a considera zborul rezervat.'],
      ['Bagaje, modificări și anulări', 'Bagajele incluse și regulile privind modificările, anulările și rambursările depind de compania aeriană și de tarif. Verifică regulile biletului înainte de confirmare. Contactează-ne dacă ai nevoie de ajutor pentru un bilet rezervat prin agenție.'],
      ['Documente și drepturile pasagerilor', 'Verifică la autoritățile competente cerințele privind documentele, vizele și tranzitul. Dacă zborul este perturbat, consultă compania aeriană și ghidul Uniunii Europene privind drepturile pasagerilor pentru informații care se pot aplica itinerarului tău.'],
      ['Datele din cererea ta', 'Formularul colectează itinerarul, numele, adresa de e-mail și, opțional, numărul de telefon. Datele sunt stocate prin Netlify Forms pentru ca Tour travel luxury să poată analiza cererea și să îți răspundă. Nu trimite numere de card sau date de pașaport. Contactează agenția dacă ai întrebări despre datele tale.'],
    ], rights: 'Drepturile pasagerilor aerieni în UE', questions: 'Ai întrebări despre o rezervare?' },
    sound: { on: 'Pornește muzica ambientală', off: 'Oprește muzica ambientală', short: 'Sunet ambiental', error: 'Sunet indisponibil' },
  },
};
