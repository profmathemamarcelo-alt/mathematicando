(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var ids = Object.keys(LISTAS);
  var id = ids.indexOf(q.get('lista')) >= 0 ? q.get('lista') : ids[0];
  var L = LISTAS[id];
  // ref: mesmo padrão do site (yt-..., ig-..., tt-...). Só letras, números e hífen.
  var ref = (q.get('ref') || 'direto').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'direto';
  var rede = { yt: 'YouTube', ig: 'Instagram', tt: 'TikTok', hub: 'Site' }[ref.split('-')[0]] || 'Outra';

  $('titulo').textContent = L.titulo;
  $('sub').textContent = L.sub;
  document.title = L.titulo + ' · Lista gratuita · Mathematicando';
  document.querySelectorAll('.pdf').forEach(function (a) { a.href = L.pdf; });
  if (!L.teste) $('teste').hidden = true;

  function evento(nome) {
    try { goatcounter.count({ path: 'lista-' + id + '-' + nome + '-' + rede.toLowerCase(), title: 'Lista ' + id + ': ' + nome + ' (' + rede + ')', event: true }); } catch (e) { }
  }
  $('sem').addEventListener('click', function () { evento('sem-email'); });
  $('baixar').addEventListener('click', function () { evento('com-email'); });

  function erro(t, campo) { $('erro').textContent = t; $('erro').hidden = false; if (campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); } }
  function pronto(t, m) {
    $('msgt').textContent = t; $('msg').textContent = m;
    $('pedido').hidden = true; $('pronto').hidden = false; $('pronto').focus();
  }

  $('f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var email = $('email').value.trim();
    $('erro').hidden = true; $('email').removeAttribute('aria-invalid'); $('aceito').removeAttribute('aria-invalid');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return erro('Confira o e-mail. Exemplo: nome@email.com', $('email'));
    if (!$('aceito').checked) return erro('Para guardar seu e-mail, preciso que você marque o aceite. Se preferir, baixe a lista sem deixar e-mail.', $('aceito'));
    var b = $('enviar'); b.disabled = true; b.textContent = 'Enviando…';
    var corpo = new URLSearchParams({ acao: 'entrar', email: email, concurso: $('concurso').value.trim(), lista: id, rede: rede, ref: ref, aceite: 'sim', termo: $('termo').textContent, site: $('site').value });
    enviar(corpo).then(function () {
      pronto('Tudo certo! Sua lista está aqui.', 'Seu e-mail foi guardado. Você pode sair quando quiser.');
    }, function () {
      pronto('Sua lista está aqui.', 'Não consegui confirmar o registro do seu e-mail, mas você pode baixar a lista normalmente.');
    });
  });

  $('alts').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var bs = $('alts').querySelectorAll('button');
    bs.forEach(function (x) { x.disabled = true; x.style.color = 'inherit'; if (x.dataset.c) x.className = 'certa'; });
    if (!b.dataset.c) b.className = 'errada';
    $('res').innerHTML = '<p><b>' + (b.dataset.c ? 'Isso! ' : 'A resposta é C. ') + '</b>De R$ 100, o preço sobe para R$ 125. Os 20% de queda são calculados sobre R$ 125, ou seja, R$ 25. Ele volta a R$ 100.</p>';
  });
})();
