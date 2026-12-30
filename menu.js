// Phần dùng chung cho mọi trang
(() => {
  // Menu trên điện thoại
  const top = document.querySelector('.top'), menu = document.querySelector('.menu');
  const openMenu = (on) => {
    top.classList.toggle('open', on);
    menu.setAttribute('aria-expanded', on);
  };
  menu.addEventListener('click', () => openMenu(!top.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && top.classList.contains('open')) { openMenu(false); menu.focus(); }
  });
  document.addEventListener('click', (e) => { if (!top.contains(e.target)) openMenu(false); });

  // Đánh dấu mục đang xem trên menu
  const links = [...document.querySelectorAll('nav a')];
  links.forEach((a) => a.addEventListener('click', () => openMenu(false)));
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-40% 0px -59% 0px' });
  // Chỉ theo dõi các mục nằm trên trang này
  links.filter((a) => a.getAttribute('href').startsWith('#')).forEach((a) => seen.observe(document.querySelector(a.hash)));

  // Nút lên đầu trang: hiện khi đã cuộn qua khoảng một màn hình
  const up = document.createElement('button');
  up.type = 'button';
  up.className = 'totop';
  up.title = 'Lên đầu trang';
  up.setAttribute('aria-label', 'Lên đầu trang');
  up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7"/></svg>';
  up.addEventListener('click', () => {
    scrollTo({ top: 0 });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
  document.querySelector('.quick').before(up);
  // Trên điện thoại chỉ hiện khi khách cuộn ngược lên hoặc đã tới cuối trang, để không che chữ đang đọc
  const phone = matchMedia('(max-width:680px)');
  let lastY = scrollY, goingUp = false;
  const showUp = () => {
    if (Math.abs(scrollY - lastY) > 6) { goingUp = scrollY < lastY; lastY = scrollY; }
    const atEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 80;
    up.classList.toggle('on', scrollY > innerHeight * .8 && (!phone.matches || goingUp || atEnd));
  };
  addEventListener('scroll', showUp, { passive: true });
  addEventListener('resize', showUp);
  showUp();
})();
