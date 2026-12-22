/* Tarjeta de Felices Fiestas al entrar a la web.
   Se muestra una vez por dia a cada visitante y deja de aparecer sola despues del 05/01/2027.
   Para sacarla antes: borrar en index.html la linea que carga /navidad/aviso.js */
(function () {
  var FIN = Date.parse('2027-01-06T00:00:00-03:00'), CLAVE = 'aviso-navidad';
  if (Date.now() >= FIN || !window.HTMLDialogElement) return;
  if (location.hash && location.hash !== '#top') return; // vino a una seccion puntual: no interrumpir
  var hoy = new Date().toDateString();
  try { if (localStorage.getItem(CLAVE) === hoy) return; } catch (e) {}

  function abrir() {
    var css = document.createElement('style');
    css.textContent =
      '#avisoNavidad{border:0;padding:0;margin:auto;background:none;overflow:visible;max-width:none;max-height:none}' +
      '#avisoNavidad[open]{display:flex;flex-direction:column;align-items:center;gap:14px}' +
      '#avisoNavidad::backdrop{background:rgba(12,17,54,.78)}' +
      '#avisoNavidad iframe{display:block;border:0;border-radius:18px;background:#080e22;box-shadow:0 24px 80px rgba(0,0,0,.5);' +
      'height:min(82vh,780px);height:min(82svh,780px);width:min(90vw,calc(min(82vh,780px)*.56))}' +
      '#avisoNavidad button{min-height:46px;padding:10px 26px;border:1.5px solid rgba(255,255,255,.75);border-radius:999px;' +
      'background:none;color:#fff;font:700 16px/1.2 Lato,sans-serif;cursor:pointer}' +
      '#avisoNavidad button:focus-visible{outline:3px solid #F5AF0C;outline-offset:3px}';
    document.head.appendChild(css);
    var d = document.createElement('dialog');
    d.id = 'avisoNavidad';
    d.setAttribute('aria-label', 'Tarjeta de Felices Fiestas de ACoProTur');
    d.innerHTML = '<iframe src="/navidad/" title="Tarjeta de Felices Fiestas de ACoProTur"></iframe><button type="button">Entrar a la web</button>';
    document.body.appendChild(d);
    d.querySelector('button').onclick = function () { d.close(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    var scroll = document.documentElement.style.overflow;
    d.addEventListener('close', function () { document.documentElement.style.overflow = scroll; d.remove(); });
    document.documentElement.style.overflow = 'hidden';
    d.showModal();
    try { localStorage.setItem(CLAVE, hoy); } catch (e) {}
  }
  function luego() { setTimeout(abrir, 700); }
  if (document.readyState === 'complete') luego(); else addEventListener('load', luego);
})();
