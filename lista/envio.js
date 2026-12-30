/* Envio ao Apps Script. Só dá certo se o servidor responder {"ok":true}. */
function enviar(corpo) {
  if (!ENDPOINT) return Promise.reject(new Error('sem endpoint'));
  var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 15000);
  return fetch(ENDPOINT, { method: 'POST', body: corpo, signal: c.signal })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j || j.ok !== true) throw new Error('recusado'); })
    .finally(function () { clearTimeout(t); });
}
