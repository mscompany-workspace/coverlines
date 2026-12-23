/* Coverlines — header/footer condivisi + interazioni
   Modifica QUI il menu o il footer: vale per tutte le pagine. */
(function () {
  // Link di invito / recupero password ricevuti via email: portano alla home
  // con un token nell'indirizzo. Li dirottiamo sul pannello, che sa gestirli.
  if (/(invite_token|recovery_token|confirmation_token|email_change_token)=/.test(location.hash)
      && location.pathname.indexOf('/admin') !== 0) {
    location.replace('/admin/' + location.hash);
    return;
  }
  var headerHTML = `
<div class="strip">
  <div class="wrap"><span><b>Produzione 100% Made in Italy</b></span></div>
</div>
<header class="nav">
  <div class="wrap">
    <a href="index.html" class="brand" aria-label="Coverlines — home">
      <img class="brand-logo" src="coverlines-logo.png" alt="">
    </a>
    <nav aria-label="Principale">
      <ul class="menu" id="menu">
        <li class="has-drop">
          <a href="prodotti.html" class="drop-btn" data-nav="prodotti">Prodotti
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <ul class="drop">
            <li><a href="zanzariere.html"><span class="ico">&#9638;</span> Zanzariere</a></li>
            <li><a href="tapparelle.html"><span class="ico">&#8801;</span> Tapparelle</a></li>
            <li><a href="frangisole.html"><span class="ico">&#10934;</span> Frangisole</a></li>
            <li><a href="cassonetti.html"><span class="ico">&#9636;</span> Cassonetti coibentati</a></li>
            <li><a href="complementi.html"><span class="ico">&#9707;</span> Complementi d'arredo</a></li>
            <li><a href="automazioni.html"><span class="ico">&#9881;</span> Automazioni</a></li>
            <li><a href="accessori.html"><span class="ico">&#9881;</span> Accessori tapparelle</a></li>
          </ul>
        </li>
        <li><a href="contatti.html" data-nav="contatti">Contatti</a></li>
        <li><a href="faq.html" data-nav="faq">FAQ</a></li>
        <li><a href="https://shop.coverlines.it" target="_blank" rel="noopener">Shop <span class="ext">&#8599;</span></a></li>
        <li class="has-drop">
          <button class="drop-btn" aria-haspopup="true" aria-expanded="false">Download
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <ul class="drop">
            <li><a href="catalogo-coverlines.pdf" download><span class="ico">&#8595;</span> Scarica catalogo Coverlines</a></li>
            <li><a href="catalogo-accessori.pdf" download><span class="ico">&#8595;</span> Scarica catalogo accessori</a></li>
          </ul>
        </li>
      </ul>
    </nav>
    <button class="search-btn" id="search-btn" type="button" aria-label="Cerca un prodotto" title="Cerca un prodotto">
      <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    <a href="diventa-rivenditore.html" class="nav-cta">Diventa rivenditore</a>
    <button class="burger" id="burger" aria-label="Apri menu" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;

  var footerHTML = `
<footer class="ft">
  <div class="wrap">
    <div class="ft-top">
      <div class="ft-brand">
        <div class="brand"><img class="brand-logo" src="coverlines-logo-white.png" alt="Coverlines"></div>
        <p>Soluzioni Made in Italy per schermatura, protezione e isolamento. Qualità produttiva e supporto concreto al mercato B2B.</p>
        <span class="ft-made">&#9733; 100% MADE IN ITALY</span>
      </div>
      <div class="ft-col">
        <h4>Prodotti</h4>
        <ul>
          <li><a href="zanzariere.html">Zanzariere</a></li>
          <li><a href="tapparelle.html">Tapparelle</a></li>
          <li><a href="frangisole.html">Frangisole</a></li>
          <li><a href="cassonetti.html">Cassonetti e pretelai</a></li>
          <li><a href="complementi.html">Complementi d'arredo</a></li>
          <li><a href="automazioni.html">Automazioni</a></li>
          <li><a href="accessori.html">Accessori tapparelle</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h4>Servizio Clienti</h4>
        <ul>
          <li><a href="zanzariere.html">Guida zanzariere</a></li>
          <li><a href="tapparelle.html">Guida tapparelle</a></li>
          <li><a href="frangisole.html">Guida frangisole</a></li>
          <li><a href="cassonetti.html">Guida cassonetti</a></li>
          <li><a href="prodotti.html">Guida automazioni</a></li>
          <li><a href="faq.html">FAQ</a></li>
          <li><a href="contatti.html">Contatti</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h4>Professionisti</h4>
        <ul>
          <li><a href="diventa-rivenditore.html">Diventa Rivenditore</a></li>
          <li><a href="https://shop.coverlines.it" target="_blank" rel="noopener">Shop <span class="ext">&#8599;</span></a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h4>Privacy</h4>
        <ul>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Cookie policy</a></li>
        </ul>
      </div>
    </div>
    <div class="ft-bottom">
      <span class="mono">&copy; 2026 Coverlines S.r.l. &mdash; P.IVA IT06816591215</span>
      <span class="mono">Schermatura &middot; Protezione &middot; Isolamento</span>
    </div>
  </div>
</footer>`;

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.innerHTML = headerHTML;
  if (f) f.innerHTML = footerHTML;

  // active nav highlight
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var map = {
    'prodotti.html': 'prodotti', 'zanzariere.html': 'prodotti', 'tapparelle.html': 'prodotti',
    'frangisole.html': 'prodotti', 'cassonetti.html': 'prodotti', 'complementi.html': 'prodotti',
    'automazioni.html': 'prodotti', 'accessori.html': 'prodotti',
    'contatti.html': 'contatti', 'faq.html': 'faq'
  };
  var key = map[page];
  if (key) { var el = document.querySelector('[data-nav="' + key + '"]'); if (el) el.classList.add('active'); }

  // mobile menu toggle
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('show');
      burger.setAttribute('aria-expanded', open);
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('show'); burger.setAttribute('aria-expanded', false); });
    });
  }

  // hero: tapparella avvolgibile (home only)
  var sh = document.getElementById('shutter');
  if (sh) {
    var inner = document.createElement('div');
    inner.className = 'shutter-inner';
    for (var i = 0; i < 26; i++) {
      var d = document.createElement('div');
      d.className = 'shutter-slat';
      inner.appendChild(d);
    }
    sh.appendChild(inner);
    var bar = document.createElement('div');
    bar.className = 'shutter-bar';
    sh.appendChild(bar);
  }




  // ---------- HERO VIDEO: avvia solo il video visibile (desktop o mobile) ----------
  (function(){
    var vids = document.querySelectorAll('.hero-media .hv');
    if (!vids.length) return;
    var mq = window.matchMedia('(max-width:780px)');
    function sync(){
      vids.forEach(function(v){
        var mobile = v.classList.contains('hv-mobile');
        var show = mobile === mq.matches;
        if (show) {
          if (v.preload === 'none') v.preload = 'auto';
          if (v.readyState === 0) v.load();
          var pr = v.play(); if (pr && pr.catch) pr.catch(function(){});
        } else { v.pause(); }
      });
    }
    sync();
    (mq.addEventListener ? mq.addEventListener('change', sync) : mq.addListener(sync));
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) sync(); });
  })();

  // ---------- RICERCA PRODOTTI (lente nell'intestazione) ----------
  (function () {
    var btn = document.getElementById('search-btn'); if (!btn) return;
    var CATS = [['zanzariere','Zanzariere'],['tapparelle','Tapparelle'],['frangisole','Frangisole'],
                ['cassonetti','Cassonetti coibentati'],['automazioni','Automazioni'],['accessori','Accessori tapparelle']];
    var ov, input, res, indice = null, caricamento = null, attivo = -1, risultati = [];

    var norm = function (t) {
      return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[×x]/g, 'x');
    };
    var escH = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
    var evid = function (testo, parole) {
      var out = escH(testo);
      parole.forEach(function (w) {
        if (w.length < 2) return;
        var re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
        out = out.replace(re, '<mark>$1</mark>');
      });
      return out;
    };

    function costruisci() {
      ov = document.createElement('div');
      ov.className = 'search-ov';
      ov.innerHTML =
        '<div class="search-box" role="dialog" aria-modal="true" aria-label="Cerca un prodotto">' +
          '<div class="search-head">' +
            '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
            '<input type="search" class="search-in" placeholder="Cerca un prodotto, un modello, una misura…" autocomplete="off" spellcheck="false" aria-label="Cerca">' +
            '<button type="button" class="search-close" aria-label="Chiudi">Esc</button>' +
          '</div>' +
          '<div class="search-res" role="listbox"></div>' +
          '<div class="search-foot"><span>&uarr;&darr; per scorrere</span><span>Invio per aprire</span><span>Esc per chiudere</span></div>' +
        '</div>';
      document.body.appendChild(ov);
      input = ov.querySelector('.search-in');
      res = ov.querySelector('.search-res');
      ov.addEventListener('click', function (e) { if (e.target === ov) chiudi(); });
      ov.querySelector('.search-close').addEventListener('click', chiudi);
      input.addEventListener('input', function () { cerca(input.value); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); muovi(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); muovi(-1); }
        else if (e.key === 'Enter') { var a = res.querySelector('.sr-item.on') || res.querySelector('.sr-item'); if (a) location.href = a.getAttribute('href'); }
      });
      mostraCategorie();
    }

    function mostraCategorie() {
      attivo = -1; risultati = [];
      res.innerHTML = '<p class="sr-hint">Scrivi il nome di un prodotto, un modello (es. Plissè, Evotwin) o una misura (es. 13x55). Oppure scegli una categoria:</p>' +
        '<div class="sr-cats">' + CATS.map(function (c) { return '<a href="' + c[0] + '.html">' + c[1] + '</a>'; }).join('') + '</div>';
    }

    function carica() {
      if (indice || caricamento) return caricamento;
      caricamento = fetch('ricerca.json').then(function (r) { return r.json(); }).then(function (j) {
        indice = j.map(function (p) {
          p._t = norm(p.t + ' ' + p.n); p._c = norm(p.cn); p._d = norm(p.d + ' ' + p.k); return p;
        });
        return indice;
      }).catch(function () { indice = []; });
      return caricamento;
    }

    function cerca(q) {
      var parole = norm(q).split(/\s+/).filter(Boolean);
      if (!parole.length) { mostraCategorie(); return; }
      carica().then(function () {
        risultati = indice.map(function (p) {
          var punti = 0;
          for (var i = 0; i < parole.length; i++) {
            var w = parole[i];
            if (p._t.indexOf(w) > -1) punti += 4;
            else if (p._c.indexOf(w) > -1) punti += 2;
            else if (p._d.indexOf(w) > -1) punti += 1;
            else return null;
          }
          var intera = parole.join(' ');
          if (p._t.indexOf(intera) > -1) punti += 3;
          var nomeN = norm(p.n);
          if (nomeN && nomeN === intera) punti += 8;            // il nome commerciale è esattamente quello cercato
          else if (nomeN && nomeN.indexOf(intera) === 0) punti += 4; // ...o inizia così
          return { p: p, punti: punti };
        }).filter(Boolean).sort(function (a, b) { return b.punti - a.punti || a.p.t.localeCompare(b.p.t, 'it'); }).slice(0, 30);
        attivo = -1;
        if (!risultati.length) {
          res.innerHTML = '<p class="sr-hint">Nessun prodotto trovato per &ldquo;' + escH(q) + '&rdquo;.<br>Prova con un termine diverso o <a href="contatti.html">scrivici</a>: ti aiutiamo noi.</p>';
          return;
        }
        var raw = String(q).trim().split(/\s+/);
        res.innerHTML = risultati.map(function (r) {
          var p = r.p;
          return '<a class="sr-item" href="' + escH(p.u) + '" role="option">' +
            '<span class="sr-img">' + (p.i ? '<img src="' + escH(p.i) + '" alt="" loading="lazy">' : '') + '</span>' +
            '<span class="sr-txt"><b>' + evid(p.t, raw) + '</b><small>' + escH(p.cn) + (p.n && norm(p.n) !== norm(p.t) ? ' &middot; ' + evid(p.n, raw) : '') + '</small></span>' +
            '<span class="sr-go">&rarr;</span></a>';
        }).join('') + '<p class="sr-count">' + risultati.length + (risultati.length === 1 ? ' prodotto trovato' : ' prodotti trovati') + '</p>';
      });
    }

    function muovi(d) {
      var items = res.querySelectorAll('.sr-item'); if (!items.length) return;
      attivo = (attivo + d + items.length) % items.length;
      items.forEach(function (el, i) { el.classList.toggle('on', i === attivo); });
      items[attivo].scrollIntoView({ block: 'nearest' });
    }

    function apri() {
      if (!ov) costruisci();
      ov.classList.add('open'); document.body.classList.add('search-open');
      carica();
      setTimeout(function () { input.focus(); input.select(); }, 30);
    }
    function chiudi() {
      if (!ov) return;
      ov.classList.remove('open'); document.body.classList.remove('search-open');
      btn.focus();
    }

    btn.addEventListener('click', apri);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov && ov.classList.contains('open')) { chiudi(); return; }
      var inCampo = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !inCampo)) { e.preventDefault(); apri(); }
    });
  })();

  // FAQ accordion (any page with .faq-q)
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.parentElement, ans = item.querySelector('.faq-a'), isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
    });
  });
})();
