(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var EMAIL = 'lucas2907.office@gmail.com';
  var $ = function (id) { return d.getElementById(id); };
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- tema claro ou escuro ---------- */
  var botaoTema = $('tema'), corTopo = d.querySelector('meta[name="theme-color"]');
  function aplicarTema(t, guardar) {
    html.dataset.tema = t;
    botaoTema.setAttribute('aria-label', t === 'escuro' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
    corTopo.setAttribute('content', t === 'escuro' ? '#0b0b0b' : '#f1efec');
    if (guardar) { try { localStorage.setItem('tema', t); } catch (e) {} }
  }
  aplicarTema(html.dataset.tema === 'escuro' ? 'escuro' : 'claro', false);
  botaoTema.addEventListener('click', function () { aplicarTema(html.dataset.tema === 'escuro' ? 'claro' : 'escuro', true); });
  /* sem escolha guardada, acompanha o aparelho */
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
    var t = null;
    try { t = localStorage.getItem('tema'); } catch (er) {}
    if (!t) aplicarTema(e.matches ? 'claro' : 'escuro', false);
  });

  /* ---------- menu em tela cheia ---------- */
  var nav = $('nav'), burger = $('burger');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    d.body.classList.toggle('menu-aberto', open);
    d.body.classList.toggle('travado', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  matchMedia('(min-width: 1081px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });

  /* ---------- seção atual no menu ---------- */
  if ('IntersectionObserver' in window) {
    var links = {};
    [].forEach.call(nav.querySelectorAll('a'), function (a) { links[a.hash.slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { links[en.target.id].classList.toggle('on', en.isIntersecting); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { if ($(id)) obs.observe($(id)); });
  }

  /* ---------- banner: luz de palco que acende a arte por onde o mouse passa ---------- */
  var palco = $('palco'), tinta = palco && palco.querySelector('.tinta');
  /* sem mouse (celular), a arte fica toda acesa */
  if (tinta && !matchMedia('(hover: hover)').matches) palco.classList.add('acesa');
  else if (tinta && !calmo) {
    var casa = { x: 72, y: 48 }; /* a mão na guitarra */
    var tam = function () { return Math.max(260, palco.getBoundingClientRect().width * .26); };
    var alvo = { x: casa.x, y: casa.y, r: tam() };
    var p1 = { x: casa.x, y: casa.y, r: 0 }, p2 = { x: casa.x, y: casa.y, r: 0 };
    var rodando = false;
    var passo = function () {
      p1.x += (alvo.x - p1.x) * .18; p1.y += (alvo.y - p1.y) * .18; p1.r += (alvo.r - p1.r) * .07;
      p2.x += (p1.x - p2.x) * .05; p2.y += (p1.y - p2.y) * .05; p2.r += (alvo.r * .8 - p2.r) * .04;
      palco.style.setProperty('--x', p1.x + '%'); palco.style.setProperty('--y', p1.y + '%'); palco.style.setProperty('--r', p1.r + 'px');
      palco.style.setProperty('--x2', p2.x + '%'); palco.style.setProperty('--y2', p2.y + '%'); palco.style.setProperty('--r2', p2.r + 'px');
      if (Math.abs(alvo.x - p2.x) < .05 && Math.abs(alvo.y - p2.y) < .05 && Math.abs(alvo.r - p1.r) < .5 && Math.abs(alvo.r * .8 - p2.r) < .5) { rodando = false; return; }
      requestAnimationFrame(passo);
    };
    var animar = function () { if (!rodando) { rodando = true; requestAnimationFrame(passo); } };
    var banner = $('inicio');
    banner.addEventListener('pointermove', function (e) {
      var r = palco.getBoundingClientRect();
      alvo.x = (e.clientX - r.left) / r.width * 100;
      alvo.y = (e.clientY - r.top) / r.height * 100;
      alvo.r = Math.max(180, r.width * .16);
      animar();
    });
    banner.addEventListener('pointerleave', function () { alvo.x = casa.x; alvo.y = casa.y; alvo.r = tam(); animar(); });
    addEventListener('resize', function () { if (alvo.x === casa.x) { alvo.r = tam(); animar(); } });
    animar();
  }

  /* ---------- projetos: imagem e texto andam em sentidos opostos ---------- */
  var projetos = d.querySelectorAll('.projeto');
  if (projetos.length && !calmo) {
    var largo = matchMedia('(min-width: 1081px)'), pedido = false;
    var mover = function () {
      pedido = false;
      var vh = innerHeight;
      [].forEach.call(projetos, function (p) {
        var r = p.getBoundingClientRect();
        var prog = largo.matches && r.bottom > 0 && r.top < vh ? ((vh / 2) - (r.top + r.height / 2)) / vh : 0;
        var y = (prog * 48).toFixed(1);
        p.querySelector('.tela').style.transform = prog ? 'translateY(' + (-y) + 'px)' : '';
        p.querySelector('.texto').style.transform = prog ? 'translateY(' + y + 'px)' : '';
      });
    };
    var agendar = function () { if (!pedido) { pedido = true; requestAnimationFrame(mover); } };
    addEventListener('scroll', agendar, { passive: true });
    addEventListener('resize', agendar);
    mover();
  }

  /* ---------- formulário de contato ---------- */
  var form = $('form'), status = $('status');
  var f = { nome: $('f-nome'), email: $('f-email'), assunto: $('f-assunto'), msg: $('f-msg') };
  var errs = { nome: $('e-nome'), email: $('e-email'), msg: $('e-msg') };
  function setErr(key, text) {
    errs[key].textContent = text;
    if (text) f[key].setAttribute('aria-invalid', 'true'); else f[key].removeAttribute('aria-invalid');
    return !text;
  }
  var checks = {
    nome: function () { return setErr('nome', f.nome.value.trim().length < 2 ? 'Informe seu nome' : ''); },
    email: function () { return setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? '' : 'Informe um e-mail válido, como nome@exemplo.com'); },
    msg: function () { return setErr('msg', f.msg.value.trim().length < 10 ? 'Escreva pelo menos 10 caracteres' : ''); }
  };
  Object.keys(checks).forEach(function (k) {
    f[k].addEventListener('input', function () { if (f[k].getAttribute('aria-invalid')) checks[k](); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ruins = Object.keys(checks).filter(function (k) { return !checks[k](); });
    if (ruins.length) {
      status.textContent = 'Corrija os campos destacados e tente de novo';
      f[ruins[0]].focus();
      return;
    }
    var assunto = 'Contato pelo portfólio: ' + f.assunto.value;
    var corpo = 'Nome: ' + f.nome.value.trim() + '\nE-mail: ' + f.email.value.trim() + '\n\n' + f.msg.value.trim();
    status.textContent = 'Se o aplicativo de e-mail não abrir, escreva para ' + EMAIL;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  });
})();
