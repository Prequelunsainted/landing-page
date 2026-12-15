(function () {
  'use strict';
  var d = document;
  var EMAIL = 'lucas2907.office@gmail.com';
  var $ = function (id) { return d.getElementById(id); };

  /* ---------- menu ---------- */
  var nav = $('nav'), burger = $('burger');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* ---------- seção atual no menu ---------- */
  if ('IntersectionObserver' in window) {
    var links = {};
    [].forEach.call(nav.querySelectorAll('a'), function (a) { links[a.hash.slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { links[en.target.id].classList.toggle('on', en.isIntersecting); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { if ($(id)) obs.observe($(id)); });
  }

  /* ---------- mapa: passar o mouse ou tocar mostra o município ---------- */
  var lista = window.MUNICIPIOS || [];
  if (lista.length) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = d.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-204.66 -130.27 1409.32 1088.13'); /* limites da imagem de satélite */
    svg.setAttribute('aria-hidden', 'true');
    var leitura = $('leitura'), capital, atual;
    var mostrar = function (p) {
      if (p === atual) return;
      if (atual) atual.classList.remove('on');
      atual = p;
      p.classList.add('on');
      var m = lista[p.dataset.i];
      leitura.firstElementChild.textContent = m[0];
      leitura.lastElementChild.textContent = m[1].toLocaleString('pt-BR') + ' habitantes';
    };
    lista.forEach(function (m, i) {
      var p = d.createElementNS(NS, 'path');
      p.setAttribute('d', m[2]);
      p.dataset.i = i;
      svg.appendChild(p);
      if (m[0] === 'Porto Velho') capital = p;
    });
    svg.addEventListener('pointerover', function (e) { if (e.target.dataset.i) mostrar(e.target); });
    svg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') mostrar(capital); });
    $('cena').appendChild(svg);
    mostrar(capital);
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
