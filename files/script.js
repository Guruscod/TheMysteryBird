/* =========================================================
   The Mystery Bird - shared script (runs on every page)
   Every feature checks that its elements exist first, so
   one file safely serves index, services, about and contact.
   ========================================================= */

/* ===== CONFIGURATION: EDIT THESE BEFORE PUBLISHING ===== */
const CONFIG = {
  // REPLACE: international format, digits only (no +, spaces or hyphens). Example: 233201234567
  whatsappNumber: '233542972305',
  // REPLACE: used for the phone link on the Contact page
  phoneTel: '+233542972305',
  greeting: 'Hello The Mystery Bird, I would like to enquire about your services. Please assist me.',
  customPrintMessage: 'Hello The Mystery Bird, I would like to request a custom design or printing service. Please share the options, costs and timing.',
  // Add full URLs to switch the footer social links on
  social: { facebook: '', instagram: '', tiktok: '' },
  // Services shown in "Popular Services" on the home page (use ids from SERVICES)
  popular: ['passport', 'birth-cert', 'ds160', 'schengen-application', 'flights', 'document-printing']
};

/* ===== SERVICE DATA: edit or add services here ===== */
const CATEGORIES = {
  docs: 'Government Documents',
  us: 'Visa & Immigration',
  schengen: 'Schengen Visa',
  travel: 'Travel & Opportunities',
  print: 'Design & Printing',
  other: 'Other Services'
};

// Each record: id, name, cat, desc, keywords (synonyms), msg (WhatsApp message)
function svc(id, name, cat, desc, keywords) {
  return {
    id, name, cat, desc, keywords,
    msg: 'Hello The Mystery Bird, I would like to enquire about ' + name + '. Please provide the requirements, fees, and estimated processing time.'
  };
}

const SERVICES = [
  svc('passport', 'Online passport application assistance', 'docs', 'Help with preparing an online passport application.', 'passport ghana passport renew renewal travel document'),
  svc('birth-cert', 'Birth certificate applications', 'docs', 'Help applying for a birth certificate.', 'birth certificate registry born'),
  svc('death-cert', 'Death certificate applications', 'docs', 'Help applying for a death certificate.', 'death certificate deceased registry'),
  svc('affidavit', 'Affidavit assistance', 'docs', 'Help with preparing an affidavit.', 'affidavit sworn statement oath court declaration'),
  svc('drivers-licence', "Driver's licence application assistance", 'docs', "Help with a driver's licence application.", 'driver driving license licence dvla'),
  svc('momo-sim', 'MTN MoMo agent SIM registration', 'docs', 'Help with MTN MoMo agent SIM registration.', 'mtn momo mobile money agent sim registration telecom'),
  svc('gazette-change-name', 'Gazette: change of name', 'docs', 'Gazette assistance for a change of name.', 'gazette change name publication deed poll'),
  svc('gazette-correct-name', 'Gazette: correction of name', 'docs', 'Gazette assistance for correcting a name.', 'gazette correct correction name spelling'),
  svc('gazette-correct-pob', 'Gazette: correction of place of birth', 'docs', 'Gazette assistance for correcting a place of birth.', 'gazette correct correction place birth pob'),
  svc('gazette-confirm-pob', 'Gazette: confirmation of place of birth', 'docs', 'Gazette assistance for confirming a place of birth.', 'gazette confirm confirmation place birth pob'),
  svc('gazette-chief', 'Gazette: Chief or Queen Mother related services', 'docs', 'Gazette-related services for a Chief or Queen Mother.', 'gazette chief queen mother traditional enstool'),
  svc('gazette-marriage-officer', 'Gazette: appointment of marriage officer', 'docs', 'Gazette assistance for appointing a marriage officer.', 'gazette marriage officer wedding registrar'),
  svc('gazette-worship', 'Gazette: public place of worship related services', 'docs', 'Gazette-related services for a public place of worship.', 'gazette church mosque worship religious'),
  svc('ds160', 'DS-160 application assistance', 'us', 'Help preparing the DS-160 online nonimmigrant visa form.', 'ds160 ds 160 us usa america american visa nonimmigrant form'),
  svc('ds260', 'DS-260 application assistance', 'us', 'Help preparing the DS-260 immigrant visa form.', 'ds260 ds 260 us usa america american immigrant visa form'),
  svc('us-immigration', 'US immigration visa assistance', 'us', 'Assistance with US immigration visa applications.', 'us usa america american immigration immigrant visa green card'),
  svc('early-appointment', 'Early appointment booking assistance for all visa categories (subject to availability and rules)', 'us', 'Help booking visa appointments where available.', 'early appointment booking visa interview embassy slot us usa'),
  svc('us-citizen', 'US citizen services', 'us', 'Assistance with services for US citizens.', 'us usa america american citizen services consular'),
  svc('us-passport', 'US passport applications (new and renewal)', 'us', 'Help with new and renewal US passport applications.', 'us usa america american passport new renewal renew'),
  svc('crba', 'Consular Report of Birth Abroad (CRBA) assistance for eligible children', 'us', 'Help with CRBA applications for eligible children.', 'crba consular report birth abroad child children us usa american citizenship'),
  svc('schengen-application', 'Schengen visa application assistance', 'schengen', 'Help preparing a Schengen visa application.', 'schengen europe european visa application tourist'),
  svc('schengen-appointment', 'Schengen visa appointment booking assistance', 'schengen', 'Help booking a Schengen visa appointment.', 'schengen europe european visa appointment booking slot'),
  svc('flights', 'Flight reservations and booking assistance', 'travel', 'Help reserving and booking flights.', 'flight flights plane air ticket airline reservation booking'),
  svc('hotels', 'Hotel reservations', 'travel', 'Help reserving hotels.', 'hotel hotels accommodation lodging room reservation stay'),
  svc('travel-services', 'Travel services', 'travel', 'General travel arrangements and support.', 'travel trip tour holiday vacation'),
  svc('work-abroad', 'Work abroad guidance and application assistance', 'travel', 'Guidance and application help for working abroad. No job is promised.', 'work abroad job employment overseas migrate career'),
  svc('study-abroad', 'Study abroad guidance and application assistance', 'travel', 'Guidance and application help for studying abroad. No admission is promised.', 'study abroad school university college student admission scholarship'),
  svc('graphic-design', 'Graphic design', 'print', 'Custom graphic design work.', 'graphic design logo artwork brand creative poster'),
  svc('flyer-design', 'Flyer design', 'print', 'Flyer design for events and businesses.', 'flyer flyers leaflet handbill design'),
  svc('banner-printing', 'Banner printing', 'print', 'Banner printing in custom sizes.', 'banner banners signage billboard print printing'),
  svc('tshirt-printing', 'T-shirt printing', 'print', 'Printing on T-shirts.', 'tshirt t-shirt shirt shirts tee clothing print printing'),
  svc('photocopying', 'Photocopying', 'print', 'Photocopying services.', 'photocopy photocopying copy copies xerox'),
  svc('document-printing', 'Document printing', 'print', 'Printing for documents.', 'document documents print printing paper a4'),
  svc('general-printing', 'General printing services', 'print', 'Other printing services on request.', 'general print printing services'),
  svc('general-enquiry', 'General enquiry', 'other', 'Ask about any related service not listed.', 'general enquiry inquiry other help question not listed')
];

/* ===== Helpers ===== */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = id => SERVICES.find(s => s.id === id);

// Build a WhatsApp URL from the configured number. Message is URL-encoded.
function waUrl(message) {
  return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
}
function numberIsPlaceholder() { return /X/i.test(CONFIG.whatsappNumber); }

function norm(text) { return String(text).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
function words(text) { return norm(text).split(' ').filter(Boolean); }

function scrollToEl(el) {
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

/* ===== 1. WhatsApp links (every [data-wa] link uses the one configured number) ===== */
function initWhatsAppLinks() {
  $$('[data-wa]').forEach(a => {
    const key = a.getAttribute('data-wa');
    let msg = CONFIG.greeting;
    if (key === 'custom-print') msg = CONFIG.customPrintMessage;
    else if (byId(key)) msg = byId(key).msg;
    a.href = waUrl(msg);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
  if (numberIsPlaceholder()) {
    console.warn('The Mystery Bird: set CONFIG.whatsappNumber in script.js before publishing.');
  }
}

/* ===== 2. Mobile navigation & dropdown ===== */
function initNav() {
  const toggle = $('#navToggle');
  const nav = $('#siteNav');
  if (!toggle || !nav) return;
  const icon = $('i', toggle);

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));

  const dropBtn = $('.dropdown-btn', nav);
  const dropdown = $('.dropdown', nav);
  function setDrop(open) {
    if (!dropBtn || !dropdown) return;
    dropdown.classList.toggle('is-open', open);
    dropBtn.setAttribute('aria-expanded', String(open));
  }
  if (dropBtn) dropBtn.addEventListener('click', () => setDrop(dropBtn.getAttribute('aria-expanded') !== 'true'));

  // Close menus after choosing a link
  $$('a', nav).forEach(a => a.addEventListener('click', () => { setOpen(false); setDrop(false); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setOpen(false); setDrop(false); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.has-dropdown')) setDrop(false);
    if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setOpen(false);
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => setOpen(false));
}

/* ===== 3. Accessible accordions (directory groups and FAQ) ===== */
function setAccordion(btn, open) {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (!panel) return;
  btn.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}
function initAccordions() {
  $$('.acc-btn').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) panel.hidden = btn.getAttribute('aria-expanded') !== 'true';
    btn.addEventListener('click', () => setAccordion(btn, btn.getAttribute('aria-expanded') !== 'true'));
  });
}

/* ===== 4. Service directory: enquiry buttons, search and filters ===== */
function initDirectory() {
  // Add an Enquire link and an anchor id to each directory item
  $$('.svc-list li[data-id]').forEach(li => {
    const s = byId(li.dataset.id);
    if (!s) return;
    li.id = 'svc-' + s.id;
    const span = document.createElement('span');
    span.textContent = li.textContent;
    li.textContent = '';
    span.className = 'svc-name';
    const a = document.createElement('a');
    a.className = 'btn-sm';
    a.href = waUrl(s.msg);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Enquire';
    a.setAttribute('aria-label', 'Enquire on WhatsApp about ' + s.name);
    li.append(span, a);
  });

  const input = $('#serviceSearch');
  const status = $('#searchStatus');
  const results = $('#searchResults');
  if (!input || !results) return; // Home page uses a plain search form instead

  const chips = $$('.chip[data-filter]');
  const state = { q: '', cat: 'all' };

  function matches(s) {
    if (state.cat !== 'all' && s.cat !== state.cat) return false;
    const tokens = words(state.q);
    if (!tokens.length) return true;
    const hay = words([s.name, s.desc, s.keywords, CATEGORIES[s.cat]].join(' '));
    // Every typed word must match the start of a word in the service text
    return tokens.every(t => hay.some(h => h.startsWith(t)));
  }

  function renderResults(list) {
    results.textContent = '';
    list.forEach(s => {
      const li = document.createElement('li');
      li.className = 'result';
      const info = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = s.name;
      const small = document.createElement('small');
      small.textContent = CATEGORIES[s.cat] + ' - ' + s.desc;
      info.append(strong, small);

      const actions = document.createElement('div');
      actions.className = 'result-actions';
      const view = document.createElement('a');
      view.className = 'link-arrow';
      view.href = '#svc-' + s.id;
      view.textContent = 'View details';
      view.addEventListener('click', e => { e.preventDefault(); goToService(s.id); });
      const enq = document.createElement('a');
      enq.className = 'btn-sm';
      enq.href = waUrl(s.msg);
      enq.target = '_blank';
      enq.rel = 'noopener noreferrer';
      enq.textContent = 'Enquire';
      enq.setAttribute('aria-label', 'Enquire on WhatsApp about ' + s.name);
      actions.append(view, enq);
      li.append(info, actions);
      results.append(li);
    });
  }

  function apply() {
    const active = state.q.trim() !== '' || state.cat !== 'all';
    const list = SERVICES.filter(matches);
    const ids = new Set(list.map(s => s.id));

    // Update the directory below
    $$('.svc-list li[data-id]').forEach(li => { li.hidden = !ids.has(li.dataset.id); });
    $$('.acc-panel h4').forEach(h => {
      const ul = h.nextElementSibling;
      h.hidden = !!ul && !$$('li:not([hidden])', ul).length;
    });
    $$('.group').forEach(g => {
      const any = $$('li:not([hidden])', g).length > 0;
      g.hidden = !any;
      if (any && active) setAccordion($('.acc-btn', g), true);
    });

    // Update results list and live status
    results.hidden = !active || !list.length;
    if (active) renderResults(list);
    if (!active) status.textContent = '';
    else if (!list.length) {
      status.textContent = '';
      const msg = document.createElement('span');
      msg.textContent = 'No services match your search. Try another word or category, or ';
      const a = document.createElement('a');
      a.href = waUrl(CONFIG.greeting);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'send us a general enquiry on WhatsApp';
      status.append(msg, a, document.createTextNode('.'));
    } else {
      status.textContent = list.length + (list.length === 1 ? ' service found' : ' services found');
    }
  }

  function setFilter(cat) {
    state.cat = CATEGORIES[cat] || cat === 'all' ? cat : 'all';
    chips.forEach(c => {
      const on = c.dataset.filter === state.cat;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = input.value; apply(); }, 120);
  });
  chips.forEach(c => c.addEventListener('click', () => { setFilter(c.dataset.filter); apply(); }));

  // Read ?q= and ?cat= (sent from the home page search)
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const cat = params.get('cat');
  if (q) { input.value = q.slice(0, 80); state.q = input.value; }
  if (cat) setFilter(cat);
  apply();
  if (q || cat) { const sec = $('#search'); if (sec) setTimeout(() => scrollToEl(sec), 50); }
}

// Open the group containing a service, scroll to it and highlight it
function goToService(id) {
  const li = document.getElementById('svc-' + id);
  if (!li) return;
  const group = li.closest('.group');
  if (group) { group.hidden = false; setAccordion($('.acc-btn', group), true); }
  li.hidden = false;
  scrollToEl(li);
  li.classList.add('is-highlight');
  setTimeout(() => li.classList.remove('is-highlight'), 2500);
}

/* ===== 5. Hash links (open the target group / privacy notice) ===== */
function openHashTarget() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  if (el.classList.contains('group')) {
    el.hidden = false;
    setAccordion($('.acc-btn', el), true);
    scrollToEl(el);
  } else if (el.tagName === 'DETAILS') {
    el.open = true;
  } else if (el.id === 'faq') {
    const first = $('.acc-btn', el);
    if (first) setAccordion(first, true);
  }
}
function initSmoothLinks() {
  const clean = p => p.replace(/index\.html$/, '').replace(/\/$/, '');
  $$('a[href*="#"]').forEach(a => {
    a.addEventListener('click', e => {
      if (!a.hash || a.getAttribute('href') === '#') return;
      if (clean(a.pathname) !== clean(window.location.pathname)) return; // different page: normal navigation
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, '', a.hash);
      openHashTarget();
      scrollToEl(target);
    });
  });
  window.addEventListener('hashchange', openHashTarget);
  openHashTarget();
}

/* ===== 6. Popular services (home page) ===== */
function initPopular() {
  const grid = $('#popularGrid');
  if (!grid) return;
  CONFIG.popular.map(byId).filter(Boolean).forEach(s => {
    const card = document.createElement('article');
    card.className = 'card';
    const tag = document.createElement('small');
    tag.textContent = CATEGORIES[s.cat];
    const h3 = document.createElement('h3');
    h3.textContent = s.name;
    const p = document.createElement('p');
    p.textContent = s.desc;
    const a = document.createElement('a');
    a.className = 'btn-sm';
    a.href = waUrl(s.msg);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Enquire on WhatsApp';
    a.setAttribute('aria-label', 'Enquire on WhatsApp about ' + s.name);
    card.append(tag, h3, p, a);
    grid.append(card);
  });
}

/* ===== 7. Contact form: validate, then build a WhatsApp message ===== */
function initForm() {
  const form = $('#enquiryForm');
  if (!form) return;
  const cat = $('#fCat'), service = $('#fService'), statusEl = $('#formStatus');

  Object.keys(CATEGORIES).forEach(k => {
    const o = document.createElement('option');
    o.value = k;
    o.textContent = CATEGORIES[k];
    cat.append(o);
  });
  cat.addEventListener('change', () => {
    service.textContent = '';
    const first = document.createElement('option');
    first.value = '';
    first.textContent = cat.value ? 'Select a service' : 'Select a category first';
    service.append(first);
    SERVICES.filter(s => s.cat === cat.value).forEach(s => {
      const o = document.createElement('option');
      o.value = s.id;
      o.textContent = s.name;
      service.append(o);
    });
  });

  function setError(field, errId, message) {
    const err = document.getElementById(errId);
    err.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }
  const fName = $('#fName'), fContact = $('#fContact'), fMsg = $('#fMsg');

  form.addEventListener('submit', e => {
    e.preventDefault();
    statusEl.textContent = '';
    const contact = fContact.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = contact.replace(/\D/g, '').length >= 7 && /^[+\d\s()-]+$/.test(contact);
    const checks = [
      setError(fName, 'eName', fName.value.trim().length < 2 ? 'Enter your full name.' : ''),
      setError(fContact, 'eContact', isEmail || isPhone ? '' : 'Enter a valid phone number or email address.'),
      setError(cat, 'eCat', cat.value ? '' : 'Choose a service category.'),
      setError(service, 'eService', service.value ? '' : 'Choose the service you need.')
    ];
    if (checks.includes(false)) {
      statusEl.style.color = '#B00020';
      statusEl.textContent = 'Please fix the errors above and try again.';
      const bad = $('[aria-invalid="true"]', form);
      if (bad) bad.focus();
      return;
    }
    if (numberIsPlaceholder()) {
      statusEl.style.color = '#B00020';
      statusEl.textContent = 'The business WhatsApp number has not been set yet. Please call or email us instead.';
      return;
    }
    const s = byId(service.value);
    let msg = 'Hello The Mystery Bird, my name is ' + fName.value.trim() + '. I would like to enquire about ' + s.name +
      ' (' + CATEGORIES[s.cat] + '). You can reach me on ' + contact + '.';
    if (fMsg.value.trim()) msg += ' Note: ' + fMsg.value.trim();
    msg += ' Please provide the requirements, fees, and estimated processing time.';

    const url = waUrl(msg);
    window.open(url, '_blank', 'noopener');
    statusEl.style.color = '';
    statusEl.textContent = 'Opening WhatsApp. Your message is ready to send there. Nothing has been sent yet. ';
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'WhatsApp did not open? Use this link.';
    statusEl.append(a);
  });
}

/* ===== 8. Small UI bits: year, back-to-top, phone, social links ===== */
function initMisc() {
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const phone = $('#phoneLink');
  if (phone) phone.href = 'tel:' + CONFIG.phoneTel;

  $$('[data-social]').forEach(a => {
    const url = CONFIG.social[a.dataset.social];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    else {
      a.setAttribute('aria-disabled', 'true');
      a.title = 'Link not added yet';
      a.addEventListener('click', e => e.preventDefault());
    }
  });

  const top = $('#toTop');
  if (top) {
    const onScroll = () => { top.hidden = window.scrollY < 600; };
    window.addEventListener('scroll', onScroll, { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    onScroll();
  }
}

/* ===== Start ===== */
document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initNav();
  initAccordions();
  initDirectory();
  initPopular();
  initForm();
  initMisc();
  initSmoothLinks();
});
