(() => {
  'use strict';
  const WHATSAPP = '221765889698';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  /* Menu mobile */
  const burger = $('.burger');
  const nav = $('.nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.textContent = open ? 'Fermer' : 'Menu';
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* Défilé des services : avance seul, s'arrête dès que le visiteur s'en sert */
  const reel = $('#reel');
  const slides = [...reel.children];
  const pauseBtn = $('#reel-pause');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = !calm;
  let held = false;
  let visible = false;
  const left = (s) => s.offsetLeft - parseFloat(getComputedStyle(reel).paddingLeft);
  const go = (step) => {
    const max = reel.scrollWidth - reel.clientWidth;
    const now = slides.reduce((best, s, i) => Math.abs(left(s) - reel.scrollLeft) < Math.abs(left(slides[best]) - reel.scrollLeft) ? i : best, 0);
    let to;
    if (step > 0) to = reel.scrollLeft >= max - 4 ? 0 : left(slides[Math.min(now + 1, slides.length - 1)]);
    else to = reel.scrollLeft <= 4 ? max : left(slides[Math.max(now - 1, 0)]);
    reel.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' });
  };
  const setPlaying = (on) => { playing = on; pauseBtn.textContent = on ? 'Pause' : 'Lecture'; };
  setPlaying(playing);
  pauseBtn.addEventListener('click', () => setPlaying(!playing));
  $('#reel-prev').addEventListener('click', () => { setPlaying(false); go(-1); });
  $('#reel-next').addEventListener('click', () => { setPlaying(false); go(1); });
  reel.addEventListener('pointerenter', () => { held = true; });
  reel.addEventListener('pointerleave', () => { held = false; });
  reel.addEventListener('touchstart', () => setPlaying(false), { passive: true });
  reel.addEventListener('focusin', () => { held = true; });
  reel.addEventListener('focusout', () => { held = false; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .4 }).observe(reel);
  setInterval(() => { if (playing && !held && visible && !document.hidden) go(1); }, 4000);

  /* Apparition douce des blocs situés sous l'écran de départ */
  if (!calm) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    $$('.reel-head, .reel, .quote .intro, .quote form, .faq-side, .faq-side + div').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); io.observe(el); }
    });
  }

  /* Une seule réponse ouverte à la fois, y compris sans <details name> */
  const answers = $$('.qa');
  answers.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) answers.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* Devis : le message se compose pendant la saisie */
  const form = $('#devis-form');
  const bubble = $('#message');
  const note = $('#note');
  const suggestions = {
    'Résidence ou villa': ['Gardiennage', 'Rondes et patrouilles 24h/7j', 'Vidéosurveillance'],
    'Bureaux ou entreprise': ['Accueil et contrôle d’accès', 'Gardiennage', 'Vidéosurveillance'],
    'Hôtel': ['Accueil et contrôle d’accès', 'Rondes et patrouilles 24h/7j'],
    'Chantier ou entrepôt': ['Gardiennage', 'Agents cynophiles', 'Rondes et patrouilles 24h/7j'],
    'Événement': ['Sécurité événementielle'],
    'Une personne': ['Protection rapprochée'],
    'Banque': ['Accueil et contrôle d’accès', 'Gardiennage', 'Vidéosurveillance', 'Agents cynophiles'],
    'Restaurant': ['Accueil et contrôle d’accès', 'Vidéosurveillance'],
    'Autre': []
  };
  const autreField = $('#autre-field');
  const autreInput = $('#autre');
  const boxes = $$('input[name="service"]', form);
  let touched = false;

  const message = () => {
    const f = new FormData(form);
    const get = (k) => String(f.get(k) || '').trim();
    const chosen = f.getAll('service');
    const lines = ['Bonjour Sama Sécurité,', 'Je souhaite un devis.', ''];
    const lieu = get('lieu') === 'Autre' ? (get('autre') || 'Autre (à préciser)') : get('lieu');
    if (lieu) lines.push(`À protéger : ${lieu}`);
    if (chosen.length) lines.push(`${chosen.length > 1 ? 'Services' : 'Service'} : ${chosen.join(', ')}`);
    if (get('ville')) lines.push(`Localité : ${get('ville')}`);
    if (get('besoin')) lines.push(`Précisions : ${get('besoin')}`);
    if (get('nom')) lines.push(`Nom : ${get('nom')}`);
    if (get('tel')) lines.push(`Téléphone : ${get('tel')}`);
    return lines.join('\n').trim();
  };
  const refresh = () => { bubble.textContent = message(); note.textContent = ''; };

  const rules = {
    nom: (v) => v.trim() ? '' : 'Indiquez votre nom ou celui de votre entreprise.',
    tel: (v) => v.replace(/\D/g, '').length >= 9 ? '' : 'Indiquez un numéro complet, par exemple 77 000 00 00.'
  };
  const check = (name) => {
    const input = form.elements[name];
    const text = rules[name](input.value);
    const err = $(`#err-${name}`);
    err.textContent = text;
    err.hidden = !text;
    input.setAttribute('aria-invalid', String(Boolean(text)));
    return !text;
  };

  form.addEventListener('input', (e) => {
    const { name, value } = e.target;
    if (name === 'service') touched = true;
    if (name === 'lieu') {
      const isAutre = value === 'Autre';
      autreField.hidden = !isAutre;
      if (isAutre) autreInput.focus();
      if (!touched && !isAutre) boxes.forEach((b) => { b.checked = suggestions[value].includes(b.value); });
    }
    if (rules[name] && e.target.getAttribute('aria-invalid') === 'true') check(name);
    refresh();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
    note.textContent = 'WhatsApp s’ouvre avec votre message. Il ne vous reste qu’à l’envoyer.';
  });
  $('#copier').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message());
      note.textContent = 'Message copié.';
    } catch {
      getSelection().selectAllChildren(bubble);
      note.textContent = 'Message sélectionné : copiez-le avec le menu de votre appareil.';
    }
  });
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => {
    touched = true;
    boxes.forEach((b) => { b.checked = b.value === a.dataset.service; });
    refresh();
  }));
  refresh();
})();
