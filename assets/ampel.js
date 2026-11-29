/* Kapazitäts-Ampel: liest daten/ampel.txt und zeichnet die Tabelle.
   Die Datei wird am Handy direkt auf GitHub bearbeitet – hier muss nichts geändert werden. */
(function () {
  var box = document.getElementById('ampel');
  if (!box) return;

  var REPO = 'boehle-biz/reha-nachsorge-weserbergland';

  var STATUS = {
    gruen: { klasse: 'gruen', text: 'Freie Kapazität', kurz: 'frei' },
    gelb:  { klasse: 'gelb',  text: 'Begrenzt – bitte anrufen', kurz: 'begrenzt' },
    rot:   { klasse: 'rot',   text: 'Derzeit keine Aufnahme', kurz: 'voll' }
  };

  function normFarbe(s) {
    s = (s || '').toLowerCase().trim()
      .replace('ü', 'ue').replace('grün', 'gruen');
    if (s.indexOf('gr') === 0) return 'gruen';
    if (s.indexOf('ge') === 0 || s.indexOf('or') === 0) return 'gelb';
    if (s.indexOf('ro') === 0) return 'rot';
    return null;
  }

  function parse(txt) {
    var d = { stand: '', hinweis: '', wg: null, wgHinweis: '', gebiete: [], leistungen: [] };
    var akt = null;
    txt.split(/\r?\n/).forEach(function (zeile) {
      zeile = zeile.trim();
      if (!zeile || zeile.charAt(0) === '#') return;
      var g = zeile.match(/^\[(.+)\]$/);
      if (g) { akt = { name: g[1].trim(), werte: {} }; d.gebiete.push(akt); return; }
      var i = zeile.indexOf(':');
      if (i < 0) return;
      var k = zeile.slice(0, i).trim(), v = zeile.slice(i + 1).trim();
      if (!akt && /^stand$/i.test(k)) { d.stand = v; return; }
      if (!akt && /^hinweis$/i.test(k)) { d.hinweis = v; return; }
      if (!akt && /^intensivpflege-wg$/i.test(k)) { d.wg = normFarbe(v); return; }
      if (!akt && /^wg-hinweis$/i.test(k)) { d.wgHinweis = v; return; }
      if (akt) {
        akt.werte[k] = normFarbe(v);
        if (d.leistungen.indexOf(k) < 0) d.leistungen.push(k);
      }
    });
    return d;
  }

  function datum(s) {
    var m = (s || '').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function zelle(farbe, leistung) {
    var lab = ' data-label="' + esc(leistung) + '"';
    var st = STATUS[farbe];
    if (!st) return '<td class="ampel-zelle unbekannt"' + lab + '><span class="punkt"></span><span>bitte anrufen</span></td>';
    return '<td class="ampel-zelle ' + st.klasse + '"' + lab + '><span class="punkt" aria-hidden="true"></span>' +
           '<span>' + st.kurz + '</span><span class="sr-only"> – ' + st.text + '</span></td>';
  }

  function render(d, seit) {
    var h = '';
    var datumText = seit || d.stand;
    h += '<p class="ampel-stand">' + (datumText ? 'Unverändert seit <strong>' + esc(datumText) + '</strong>' : '') + '</p>';
    if (d.hinweis) h += '<p class="ampel-hinweis">' + esc(d.hinweis) + '</p>';

    h += '<div class="tabelle-scroll"><table class="ampel-tabelle"><thead><tr><th scope="col">Gebiet</th>';
    d.leistungen.forEach(function (l) { h += '<th scope="col">' + esc(l) + '</th>'; });
    h += '</tr></thead><tbody>';
    d.gebiete.forEach(function (g) {
      h += '<tr><th scope="row">' + esc(g.name) + '</th>';
      d.leistungen.forEach(function (l) { h += zelle(g.werte[l], l); });
      h += '</tr>';
    });
    h += '</tbody></table></div>';

    h += '<ul class="ampel-legende">' +
      '<li><span class="punkt gruen"></span> Freie Kapazität</li>' +
      '<li><span class="punkt gelb"></span> Begrenzt – bitte kurz anrufen</li>' +
      '<li><span class="punkt rot"></span> Derzeit keine Aufnahme möglich</li></ul>';
    box.innerHTML = h;

    var wgBox = document.getElementById('ampel-wg');
    if (wgBox && d.wg) {
      var st = STATUS[d.wg];
      var wgText = { gruen: 'Plätze frei', gelb: 'Wenige Plätze – bitte anrufen', rot: 'Derzeit kein Platz frei' }[d.wg];
      wgBox.innerHTML = '<div class="wg-zeile ' + st.klasse + '"><span class="punkt gross" aria-hidden="true"></span>' +
        '<div><strong>' + wgText + '</strong>' + (d.wgHinweis ? '<br><span>' + esc(d.wgHinweis) + '</span>' : '') + '</div></div>';
      wgBox.hidden = false;
      var wgSec = document.getElementById('wg-bereich'); if (wgSec) wgSec.hidden = false;
    }
  }

  function aenderungsdatum() {
    // Datum der letzten Änderung an daten/ampel.txt automatisch von GitHub holen
    return fetch('https://api.github.com/repos/' + REPO + '/commits?path=daten/ampel.txt&per_page=1')
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (j) {
        if (!j.length) return '';
        var t = new Date(j[0].commit.committer.date);
        return t.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
      })
      .catch(function () { return ''; });
  }

  fetch('daten/ampel.txt?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (t) {
      var d = parse(t);
      if (!d.gebiete.length) throw new Error('leer');
      render(d, '');
      aenderungsdatum().then(function (seit) { if (seit) render(d, seit); });
    })
    .catch(function () {
      box.innerHTML = '<p class="ampel-hinweis warn">Die Kapazitäts-Übersicht kann gerade nicht geladen werden. ' +
        'Bitte rufen Sie uns an: <a href="tel:+4955311273534">05531 / 127 35 34</a></p>';
    });
})();
