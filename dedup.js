// Detalle de producto sin información repetida (igual criterio en todos los catálogos):
// la barra de arriba muestra el nombre del catálogo, y abajo solo queda lo que no se dijo ya
// en el título, el precio, las cápsulas o los recuadros.
(function () {
  var D = document, det = D.getElementById('detail');
  if (!det) return;
  var nav = D.querySelector('nav h1');
  var catName = nav ? nav.textContent.replace(/\s+/g, ' ').trim() : '';
  var norm = function (s) { return String(s || '').toLowerCase().replace(/usd|\s|[·.,]/g, '').replace(/\/+/g, '/'); };
  // ¿aparece "needle" dentro de "hay" sin pegarse a otro número? ($3 no debe coincidir con $35)
  var has = function (hay, needle) {
    if (!needle) return false;
    var i = hay.indexOf(needle);
    while (i !== -1) {
      var a = hay.charAt(i - 1), b = hay.charAt(i + needle.length);
      if (!/[0-9]/.test(b) && !(/[0-9]/.test(a) && /^[0-9]/.test(needle))) return true;
      i = hay.indexOf(needle, i + 1);
    }
    return false;
  };
  var num = function (s) { var m = String(s).replace(/,/g, '').match(/[0-9]+(\.[0-9]+)?/); return m ? Number(m[0]) : null; };
  function run() {
    var pg = det.querySelector('.page');
    if (!pg || pg.getAttribute('data-dd')) return;
    pg.setAttribute('data-dd', '1');
    var h2 = pg.querySelector('h2'), bp = pg.querySelector('.bp');
    var pt = pg.querySelector('.pt');
    if (!pt && h2) pt = [].filter.call(pg.querySelectorAll('span'), function (x) { return !x.children.length && x.textContent.trim() === h2.textContent.trim(); })[0];
    if (pt && catName) pt.textContent = catName;
    // Catálogo de motos: mismo esquema con otras etiquetas
    if (!pg.querySelector('.stats')) {
      var h3 = [].filter.call(pg.querySelectorAll('h3'), function (x) { return /ficha/i.test(x.textContent); })[0];
      if (h3) {
        h3.parentNode.classList.add('spec');
        var g = h3.parentNode.previousElementSibling;
        if (g && g.children.length && g.children[0].children.length === 2) {
          g.classList.add('stats');
          [].forEach.call(g.children, function (x) { x.children[0].outerHTML = '<b style="' + x.children[0].getAttribute('style') + '">' + x.children[0].innerHTML + '</b>'; x.children[1].outerHTML = '<i style="font-style:normal;' + x.children[1].getAttribute('style') + '">' + x.children[1].innerHTML + '</i>'; });
        }
      }
      if (!bp && h2) bp = h2.nextElementSibling;
    }
    var title = norm(h2 && h2.textContent), priceN = bp ? num(bp.textContent) : null;
    var chips = [].map.call(pg.querySelectorAll('.chips .chip'), function (c) { return getComputedStyle(c).display === 'none' ? '' : norm(c.textContent); }).join('|');
    var shown = [];
    var stats = pg.querySelector('.stats');
    if (stats) {
      [].slice.call(stats.children).forEach(function (s) {
        var b = s.querySelector('b'), i = s.querySelector('i');
        var v = norm(b && b.textContent), l = norm(i && i.textContent);
        var dup = !v || v === '—' || v === title || has(chips, v) ||
          (/^\$/.test(v) && priceN != null && num(v) === priceN);
        if (dup) s.remove(); else shown.push([v, l]);
      });
      var n = stats.children.length;
      if (!n) stats.remove(); else if (n < 3) stats.style.gridTemplateColumns = 'repeat(' + n + ',minmax(0,1fr))';
    }
    var spec = pg.querySelector('.spec');
    if (spec) {
      [].slice.call(spec.querySelectorAll('div')).forEach(function (row) {
        var c = row.children; if (c.length < 2) return;
        var k = norm(c[0].textContent), v = norm(c[1].textContent);
        var dup = k === 'marca' || k === 'proveedor' || !v || has(title, v) || has(chips, v) ||
          (/^\$/.test(v) && priceN != null && num(v) === priceN);
        if (!dup) for (var j = 0; j < shown.length; j++) {
          var sv = shown[j][0], sl = shown[j][1];
          if (k === sl || v === sv || v === sv + sl) { dup = true; break; }
        }
        // valor formado solo por datos ya mostrados (p. ej. "5.12 kWh / 100 Ah")
        if (!dup && v.indexOf('/') > 0) dup = v.split('/').every(function (p) { return p && (has(chips, p) || shown.some(function (x) { return x[0].length > 1 && has(p, x[0]); })); });
        if (!dup && /^\$/.test(v)) for (var m = 0; m < shown.length; m++) if (num(shown[m][0]) === num(v) && /^\$/.test(shown[m][0])) dup = true;
        if (!dup && /^\$/.test(v) && has(chips, '$' + num(v))) dup = true;
        if (dup) row.remove();
      });
      if (!spec.querySelector('div')) spec.remove();
    }
  }
  new MutationObserver(run).observe(det, { childList: true, subtree: true });
  run();
})();
