(() => {
  // CONFIGURAÇÃO: altere aqui o número e a mensagem do WhatsApp
  const PHONE = '5517997598787';
  const MSG = 'Olá! Encontrei vocês pelo site e gostaria de obter informações sobre os serviços.';
  const wa = (extra) => `https://wa.me/${PHONE}?text=${encodeURIComponent(extra ? `${MSG} Tenho interesse em: ${extra}.` : MSG)}`;

  document.querySelectorAll('.js-wa').forEach(a => {
    a.href = wa(a.dataset.s);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Menu mobile
  const burger = document.getElementById('burger'), menu = document.getElementById('menu');
  const toggle = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

  // Header ao rolar
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Fotos reais: se o arquivo existir em assets/images, ele aparece sozinho
  document.querySelectorAll('[data-img]').forEach(el => {
    const img = new Image();
    img.onload = () => {
      if (el.classList.contains('hero')) { el.style.backgroundImage = `url(${img.src})`; el.classList.add('has-img'); }
      else { el.style.setProperty('--img', `url(${img.src})`); el.classList.add('loaded'); }
    };
    img.src = el.dataset.img;
  });

  // Entrada suave das seções
  const items = document.querySelectorAll('.card,.diffs div,.photo,.info li,.sec h2');
  items.forEach(i => i.classList.add('rv'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add('in'));

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
