const mobileMenu = document.querySelector('.mobile-nav');
mobileMenu?.querySelector('nav')?.addEventListener('click', (event) => {
  if (event.target.closest('a')) mobileMenu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu?.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const cards = document.querySelectorAll('[data-region]');
  filters.addEventListener('click', (event) => {
    const active = event.target.closest('[data-filter]');
    if (!active) return;
    filters.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', String(button === active)));
    cards.forEach((card) => {
      card.hidden = active.dataset.filter !== 'all' && card.dataset.region !== active.dataset.filter;
    });
  });
}

const sound = document.querySelector('[data-sound]');
if (sound) {
  const status = document.querySelector('#sound-status');
  let audio;
  let loading = false;
  const setPlaying = (playing) => {
    const action = playing ? sound.dataset.pause : sound.dataset.play;
    sound.setAttribute('aria-pressed', String(playing));
    sound.setAttribute('aria-label', action);
    sound.title = action;
  };
  sound.hidden = false;
  sound.addEventListener('click', async () => {
    if (loading) return;
    if (!audio) {
      audio = new Audio('/audio/above-the-clouds.mp3');
      audio.loop = true;
      audio.volume = 0.36;
      audio.addEventListener('pause', () => setPlaying(false));
      audio.addEventListener('playing', () => setPlaying(true));
    }
    if (!audio.paused) {
      audio.pause();
      return;
    }
    loading = true;
    status.textContent = '';
    try {
      await audio.play();
    } catch {
      setPlaying(false);
      status.textContent = sound.dataset.error;
    } finally {
      loading = false;
    }
  });
  window.addEventListener('pagehide', () => audio?.pause());
}

const plan = document.querySelector('#flight-plan');
if (plan) {
  const request = document.querySelector('#flight-request');
  const modal = document.querySelector('#request-dialog');
  const summary = document.querySelector('#request-summary');
  const requestContent = document.querySelector('#request-content');
  const success = document.querySelector('#request-success');
  const error = document.querySelector('#request-error');
  const send = request.querySelector('button[type="submit"]');
  const sendText = send.querySelector('span');
  const start = plan.querySelector('.flight-submit');
  const from = plan.elements.namedItem('from');
  const to = plan.elements.namedItem('to');
  const departure = plan.elements.namedItem('departure');
  const returning = plan.elements.namedItem('return');
  const travelType = plan.elements.namedItem('trip-type');
  const travellers = plan.elements.namedItem('travellers');
  const locale = document.documentElement.lang;
  const names = JSON.parse(document.querySelector('#destination-names').textContent);
  const destination = new URLSearchParams(window.location.search).get('to');
  let sending = false;

  if (destination && Object.hasOwn(names, destination) && !to.value) to.value = names[destination];

  const localDate = (now) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const formatDate = (value) => dateLabel.format(new Date(`${value}T00:00:00Z`));
  const normalizePlace = (value) => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase(locale);

  const update = () => {
    const today = localDate(new Date());
    const oneWay = travelType.value === 'one-way';
    departure.min = today;
    returning.min = departure.value > today ? departure.value : today;
    returning.disabled = oneWay;
    returning.required = !oneWay;
    from.setCustomValidity(from.value && !from.value.trim() ? plan.dataset.required : '');
    to.setCustomValidity(to.value && !to.value.trim() ? plan.dataset.required : '');
    if (from.value.trim() && normalizePlace(from.value) === normalizePlace(to.value)) to.setCustomValidity(plan.dataset.same);
    returning.setCustomValidity(!oneWay && returning.value && returning.value < returning.min ? plan.dataset.date : '');
  };
  plan.addEventListener('change', update);
  plan.addEventListener('input', update);
  update();
  start.disabled = false;
  start.hidden = false;

  plan.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
    if (!plan.reportValidity()) return;

    const itinerary = new FormData(plan);
    for (const field of ['trip-type', 'from', 'to', 'departure', 'return', 'travellers']) {
      request.elements.namedItem(field).value = (itinerary.get(field) || '').trim();
    }
    const dates = returning.disabled ? formatDate(departure.value) : `${formatDate(departure.value)} – ${formatDate(returning.value)}`;
    summary.textContent = `${from.value.trim()} → ${to.value.trim()} · ${dates} · ${travellers.selectedOptions[0].textContent}`;
    error.hidden = true;
    success.hidden = true;
    requestContent.hidden = false;
    modal.setAttribute('aria-labelledby', 'request-title');
    modal.showModal();
    request.elements.namedItem('name').focus();
  });

  modal.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => {
    if (!sending) modal.close();
  }));
  modal.addEventListener('cancel', (event) => {
    if (sending) event.preventDefault();
  });
  modal.addEventListener('close', () => start.focus());

  request.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    send.disabled = true;
    sendText.textContent = request.dataset.sending;
    error.hidden = true;
    try {
      const response = await fetch(request.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(request)),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Submission failed');
      request.reset();
      requestContent.hidden = true;
      success.hidden = false;
      modal.setAttribute('aria-labelledby', 'success-title');
      document.querySelector('#success-title').focus();
    } catch {
      error.textContent = request.dataset.error;
      error.hidden = false;
    } finally {
      sendText.textContent = request.dataset.send;
      send.disabled = false;
      sending = false;
    }
  });
}
