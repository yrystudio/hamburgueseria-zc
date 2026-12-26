/* Hamburguesería ZC, carta, idiomas y horario.
   Para cambiar un precio o un plato basta con editar CARTA (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo), null = cerrado, se puede pasar de medianoche ---------- */
  var HORARIO = {
    1: null, 2: null, 3: ['17:00', '00:00'], 4: ['17:00', '00:00'],
    5: ['17:00', '01:00'], 6: ['17:00', '01:00'], 0: ['17:00', '00:00']
  };

  /* ---------- INGREDIENTES (se traducen solos) ---------- */
  var ING = {
    kebab: ['carne de kebab', 'kebab meat', 'viande kebab', 'Kebabfleisch'],
    tp: ['carne de ternera o de pollo', 'beef or chicken patty', 'steak de bœuf ou de poulet', 'Rind- oder Hähnchen-Patty'],
    pollo: ['pollo', 'chicken', 'poulet', 'Hähnchen'],
    polloD: ['pollo desmenuzado', 'shredded chicken', 'poulet effiloché', 'gezupftes Hähnchen'],
    lomo: ['lomo', 'pork loin', 'filet de porc', 'Schweinelende'],
    jamon: ['jamón', 'ham', 'jambon', 'Schinken'],
    salch: ['salchicha', 'sausage', 'saucisse', 'Würstchen'],
    salch2: ['dos salchichas', 'two sausages', 'deux saucisses', 'zwei Würstchen'],
    salchF: ['salchicha de falafel', 'falafel sausage', 'saucisse de falafel', 'Falafel-Wurst'],
    falafel: ['falafel', 'falafel', 'falafel', 'Falafel'],
    ceb: ['cebolla', 'onion', 'oignon', 'Zwiebel'],
    ceb2: ['dos cebollas', 'two kinds of onion', 'deux oignons', 'zweierlei Zwiebeln'],
    cebF: ['cebolla frita', 'crispy onion', 'oignon frit', 'Röstzwiebeln'],
    cebC: ['cebolla caramelizada', 'caramelised onion', 'oignon caramélisé', 'karamellisierte Zwiebeln'],
    aritos: ['aros de cebolla', 'onion rings', 'rondelles d’oignon', 'Zwiebelringe'],
    lech: ['lechuga', 'lettuce', 'laitue', 'Salat'],
    ensal: ['ensalada', 'salad', 'salade', 'Salat'],
    col: ['col', 'cabbage', 'chou', 'Kohl'],
    tomate: ['tomate', 'tomato', 'tomate', 'Tomate'],
    pina: ['piña', 'pineapple', 'ananas', 'Ananas'],
    granada: ['granada', 'pomegranate', 'grenade', 'Granatapfel'],
    guind: ['guindilla', 'chilli', 'piment', 'Chili'],
    huevo: ['huevo', 'egg', 'œuf', 'Ei'],
    bacon: ['bacón', 'bacon', 'bacon', 'Speck'],
    queso: ['queso', 'cheese', 'fromage', 'Käse'],
    qrall: ['queso rallado', 'grated cheese', 'fromage râpé', 'geriebener Käse'],
    feta: ['queso feta', 'feta cheese', 'feta', 'Feta'],
    yog: ['salsa de yogur', 'yoghurt sauce', 'sauce yaourt', 'Joghurtsoße'],
    salsas: ['salsas', 'sauces', 'sauces', 'Soßen'],
    ket: ['kétchup', 'ketchup', 'ketchup', 'Ketchup'],
    most: ['mostaza', 'mustard', 'moutarde', 'Senf'],
    mechada: ['carne mechada', 'shredded beef', 'bœuf effiloché', 'gezupftes Rindfleisch'],
    mechP: ['mechada o pollo', 'shredded beef or chicken', 'bœuf effiloché ou poulet', 'Pulled Beef oder Hähnchen'],
    platano: ['plátano', 'banana', 'banane', 'Banane'],
    splat: ['salsa de plátano', 'banana sauce', 'sauce banane', 'Bananensoße'],
    qblanco: ['queso blanco', 'white cheese', 'fromage blanc', 'Weißkäse'],
    soja: ['carne de soja', 'soy patty', 'steak de soja', 'Soja-Patty'],
    kebabS: ['carne de kebab de soja', 'soy kebab meat', 'kebab de soja', 'Soja-Kebab'],
    salchV: ['salchicha vegetal', 'plant-based sausage', 'saucisse végétale', 'vegane Wurst'],
    u4: ['4 unidades', '4 pieces', '4 pièces', '4 Stück'],
    u5: ['5 unidades', '5 pieces', '5 pièces', '5 Stück'],
    u6: ['6 unidades', '6 pieces', '6 pièces', '6 Stück'],
    u8: ['8 unidades', '8 pieces', '8 pièces', '8 Stück']
  };

  /* ---------- CARTA ----------
     [nombre, precio, ingredientes (claves de ING) o texto en 4 idiomas, ½ ración], IGIC incluido */
  var CARTA = [
    { id: 'hamb', n: ['Hamburguesas', 'Burgers', 'Burgers', 'Burger'], it: [
      ['Normal', 4.20, 'tp ceb lech tomate queso salsas'],
      ['Especial', 4.50, 'tp ceb lech tomate queso huevo bacon salsas'],
      ['Kebab', 4.50, 'kebab ceb lech tomate queso salsas'],
      ['Tropical', 4.50, 'tp ceb lech tomate pina queso salsas'],
      ['Kebab especial', 4.80, 'kebab ceb lech tomate queso huevo bacon salsas'],
      ['ZC', 4.90, 'tp mechada cebC huevo queso salsas'],
      ['Plátano', 6.90, 'tp ceb cebF platano qblanco huevo splat']
    ] },
    { id: 'keb', n: ['Kebab dürüm', 'Kebab dürüm', 'Kebab dürüm', 'Kebab Dürüm'], it: [
      ['Dürüm normal', 5.50, 'kebab ceb lech col tomate guind yog'],
      ['Dürüm especial', 5.80, 'kebab ceb lech col tomate huevo queso guind yog'],
      ['Dürüm ZC', 5.90, 'kebab ceb lech col tomate feta guind yog'],
      ['Dürüm súper ZC', 6.20, 'kebab ceb granada feta lech col tomate']
    ] },
    { id: 'papas', n: ['Papas', 'Loaded fries', 'Frites garnies', 'Loaded Fries'], s: ['ración, ½ ración', 'portion, half', 'portion, demi', 'Portion, halbe'], it: [
      ['Locas', 4.20, 'salsas', 2.90],
      ['Mixtas', 5.20, 'jamon queso salsas', 3.50],
      ['Especiales', 6.20, 'jamon queso mechP salsas', 4.20],
      ['ZC', 7.40, 'jamon queso kebab pollo salch salsas', 4.70],
      ['Súper ZC', 8.20, 'jamon queso kebab mechada lomo huevo salch salsas', 5.20]
    ] },
    { id: 'cro', n: ['Croissants', 'Croissants', 'Croissants', 'Croissants'], it: [
      ['Mixto', 3.40, 'jamon queso'],
      ['Pollo', 4.40, 'pollo ceb lech tomate queso salsas'],
      ['Mechada', 4.40, 'mechada ceb lech tomate queso salsas'],
      ['Lomo', 4.40, 'lomo ceb lech tomate queso salsas'],
      ['Pollo especial', 4.60, 'pollo ceb lech tomate queso huevo bacon salsas'],
      ['Mechada especial', 4.60, 'mechada ceb lech tomate queso huevo bacon salsas'],
      ['Lomo especial', 4.60, 'lomo lech tomate queso huevo bacon salsas'],
      ['ZC', 4.80, 'kebab ceb lech tomate queso salsas'],
      ['ZC especial', 5.10, 'kebab ceb lech tomate queso huevo bacon salsas'],
      ['Súper ZC', 6.50, 'pollo lomo kebab ceb lech tomate queso huevo bacon salsas']
    ] },
    { id: 'per', n: ['Perritos', 'Hot dogs', 'Hot-dogs', 'Hotdogs'], it: [
      ['Normal', 2.50, 'ceb salsas'],
      ['Especial', 2.70, 'cebF qrall salsas'],
      ['ZC', 2.90, 'ceb2 jamon qrall salsas'],
      ['Súper ZC', 3.50, 'ceb kebab qrall salsas']
    ] },
    { id: 'veg', n: ['Vegetal', 'Plant-based', 'Végétal', 'Vegetarisch'], it: [
      ['Empanadillas al curry', 3.50, 'u5'],
      ['Rollitos de primavera', 3.50, 'u5'],
      ['Bolitas de pollo vegetal', 3.20, 'u8'],
      ['Perrito vegetal normal', 3.10, 'salchV ceb salsas'],
      ['Perrito vegetal especial', 3.30, 'salchV cebF qrall salsas'],
      ['Hamburguesa vegetal normal', 4.70, 'soja ceb lech tomate queso salsas'],
      ['Hamburguesa vegetal especial', 4.90, 'soja ceb lech tomate queso huevo bacon salsas'],
      ['Hamburguesa vegetal tropical', 4.90, 'soja pina ceb lech tomate queso salsas'],
      ['Dürüm vegetal', 5.90, 'kebabS granada ceb lech col tomate guind']
    ] },
    { id: 'otros', n: ['Otros', 'Sides', 'À grignoter', 'Beilagen'], it: [
      ['Nuggets de pollo', 4.20, 'u8'],
      ['½ nuggets de pollo', 2.40, 'u4'],
      ['Tequeños de queso blanco o chocolate', 5.40, 'u6'],
      ['Aritos de cebolla', 3.50, 'u8']
    ] },
    { id: 'post', n: ['Postres caseros', 'Homemade desserts', 'Desserts maison', 'Hausgemachte Desserts'], it: [
      ['Polvito uruguayo', 3.50, ''],
      ['Tarta de limón', 3.50, ''],
      ['Tarta de Oreo', 3.50, ''],
      ['Tarta de Lotus', 3.50, ''],
      ['Tarta de queso', 3.50, ''],
      ['Bounty', 3.50, ''],
      ['Maracuyá', 3.50, ''],
      ['Kinder Bueno', 3.50, '']
    ] },
    { id: 'beb', n: ['Bebidas', 'Drinks', 'Boissons', 'Getränke'], it: [
      ['Agua', 1.00, ''],
      ['Estrella Galicia', 1.20, ''],
      ['Jugos', 1.30, ''],
      ['Dorada', 1.40, ''],
      ['Radler limón', 1.40, ''],
      ['Refrescos de lata', 1.50, '']
    ] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    es: {},
    en: { rTop: 'Review', nCarta: 'Menu', nRes: 'Reviews', nDonde: 'Find us', tag: 'Burgers, Kebab, Loaded fries', h1a: 'Burgers, kebabs and loaded fries', h1b: 'in La Laguna', ph: 'Search the menu…', vacio: 'No dish matches that name.', lead: 'Burgers, kebab dürüm, croissants, baguettes, hot dogs, loaded fries and plant-based options. Eat in or take away, from 5 pm.', bCarta: 'See the menu', bLlegar: 'Directions', bLlamar: 'Call', bUber: 'Order delivery on Uber Eats', cCap: 'Our menu', cT: 'The menu', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', rT: 'Did you enjoy it?', rD: 'Your opinion helps us a lot. Leave us a Google review, it only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dCap: 'See you soon', dT: 'Find us', telD: 'Call and order to pick up', hT: 'Opening hours', abierto: 'Open now, until ', cerrado: 'Closed now', abre: 'opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { rTop: 'Avis', nCarta: 'Carte', nRes: 'Avis', nDonde: 'Nous trouver', tag: 'Burgers, Kebab, Frites garnies', h1a: 'Burgers, kebabs et frites garnies', h1b: 'à La Laguna', ph: 'Chercher dans la carte…', vacio: 'Aucun plat ne correspond.', lead: 'Burgers, kebab dürüm, croissants, sandwichs, hot-dogs, frites garnies et options végétales. Sur place ou à emporter, dès 17 h.', bCarta: 'Voir la carte', bLlegar: 'Itinéraire', bLlamar: 'Appeler', bUber: 'Livraison avec Uber Eats', cCap: 'Notre carte', cT: 'La carte', nota: 'Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', rT: 'Vous avez aimé ?', rD: 'Votre avis nous aide beaucoup. Laissez-nous un avis sur Google, cela ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dCap: 'À bientôt', dT: 'Nous trouver', telD: 'Appelez pour commander à emporter', hT: 'Horaires', abierto: 'Ouvert, jusqu’à ', cerrado: 'Fermé', abre: 'ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { rTop: 'Bewerten', nCarta: 'Speisekarte', nRes: 'Bewertungen', nDonde: 'Anfahrt', tag: 'Burger, Kebab, Loaded Fries', h1a: 'Burger, Kebab und Loaded Fries', h1b: 'in La Laguna', ph: 'Speisekarte durchsuchen…', vacio: 'Kein Gericht gefunden.', lead: 'Burger, Kebab Dürüm, Croissants, Baguettes, Hotdogs, Loaded Fries und vegetarische Gerichte. Vor Ort oder zum Mitnehmen, ab 17 Uhr.', bCarta: 'Speisekarte ansehen', bLlegar: 'Route', bLlamar: 'Anrufen', bUber: 'Lieferung über Uber Eats', cCap: 'Unsere Karte', cT: 'Speisekarte', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen jedes Gerichts.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Ihre Meinung hilft uns sehr. Hinterlassen Sie uns eine Google-Bewertung, es dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dCap: 'Bis bald', dT: 'Anfahrt', telD: 'Anrufen und zum Abholen bestellen', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet, bis ', cerrado: 'Jetzt geschlossen', abre: 'öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { ph: 'Busca en la carta…', abierto: 'Abierto ahora, hasta las ', cerrado: 'Cerrado ahora', abre: 'abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = 'es';
  try { L = localStorage.getItem('zc-lang') || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }
  var li = function () { return LANGS.indexOf(L); };
  var tx = function (k) { return (T[L] && T[L][k] !== undefined) ? T[L][k] : ES[k]; };
  var eur = function (n) { return n.toFixed(2).replace('.', L === 'en' ? '.' : ',') + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mins = function (s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; };

  var ORIG = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { ORIG[el.dataset.i] = el.textContent; });

  function textos() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.dataset.i; el.textContent = (L !== 'es' && T[L][k]) ? T[L][k] : ORIG[k];
    });
    $('#buscar').placeholder = tx('ph');
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
  }

  function desc(v) {
    if (!v) return '';
    if (Array.isArray(v)) return v[li()];
    var d = v.split(' ').map(function (k) { return ING[k] ? ING[k][li()] : k; });
    var y = [' y ', ' and ', ' et ', ' und '][li()];
    var s = d.length > 1 ? d.slice(0, -1).join(', ') + y + d[d.length - 1] : d[0];
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }

  function carta() {
    $('#tabs').innerHTML = CARTA.map(function (c, i) { return '<button data-c="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.n[li()]) + '</button>'; }).join('');
    $('#menu').innerHTML = CARTA.map(function (c) {
      return '<div class="cat" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + (c.s ? ' <small>' + esc(c.s[li()]) + '</small>' : '') + '</h3><div class="items">' +
        c.it.map(function (x) {
          var d = desc(x[2]);
          return '<div class="it"><div><b>' + esc(x[0]) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div><span class="prs"><span class="pr">' + eur(x[1]) + '</span>' + (x[3] ? '<span class="pr m">' + eur(x[3]) + '</span>' : '') + '</span></div>';
        }).join('') + '</div>' + (c.x ? '<p class="xtra">' + esc(c.x[li()]) + '</p>' : '') + '</div>';
    }).join('');
  }

  function horario() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), orden = [1, 2, 3, 4, 5, 6, 0];
    $('#hor').innerHTML = orden.map(function (k) {
      var h = HORARIO[k];
      return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' ' + ({ es: 'a', en: 'to', fr: 'à', de: 'bis' })[L] + ' ' + h[1] : tx('closed')) + '</td></tr>';
    }).join('');
    var est = $('#estado'), msg, hoy = HORARIO[d], ayer = HORARIO[(d + 6) % 7], abierto = false, hasta = '';
    if (ayer && mins(ayer[1]) < mins(ayer[0]) && m < mins(ayer[1])) { abierto = true; hasta = ayer[1]; }
    if (hoy && m >= mins(hoy[0]) && (mins(hoy[1]) < mins(hoy[0]) || m < mins(hoy[1]))) { abierto = true; hasta = hoy[1]; }
    if (abierto) { est.classList.add('abierto'); msg = tx('abierto') + hasta; }
    else {
      est.classList.remove('abierto'); msg = tx('cerrado');
      if (hoy && m < mins(hoy[0])) msg += ', ' + tx('abre') + tx('hoy') + hoy[0];
      else for (var i = 1; i <= 7; i++) { var k = (d + i) % 7; if (HORARIO[k]) { msg += ', ' + tx('abre') + tx('dia')[k].toLowerCase() + ' ' + HORARIO[k][0]; break; } }
    }
    est.querySelector('span').textContent = msg;
  }

  function filtrar() {
    var q = $('#buscar').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), n = 0;
    document.querySelectorAll('#menu .cat').forEach(function (c) {
      var v = 0;
      c.querySelectorAll('.it').forEach(function (it) {
        var t = it.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        var ok = !q || t.indexOf(q) >= 0; it.style.display = ok ? '' : 'none'; if (ok) v++;
      });
      c.style.display = v ? '' : 'none'; n += v;
    });
    $('#vacio').style.display = n ? 'none' : 'block';
  }
  $('#buscar').addEventListener('input', filtrar);

  function todo() { textos(); carta(); horario(); filtrar(); }
  todo();
  setInterval(horario, 60000);

  document.querySelector('.langs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    L = b.dataset.l; try { localStorage.setItem('zc-lang', L); } catch (er) { }
    todo();
  });

  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var el = document.getElementById('c-' + b.dataset.c);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () {
    var act = CARTA[0].id;
    CARTA.forEach(function (c) { var el = document.getElementById('c-' + c.id); if (el && el.getBoundingClientRect().top < 160) act = c.id; });
    $('#tabs').querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.c === act;
      if (on && b.getAttribute('aria-pressed') !== 'true') b.scrollIntoView({ block: 'nearest', inline: 'center' });
      b.setAttribute('aria-pressed', String(on));
    });
  }, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('on'); });

  $('#y').textContent = new Date().getFullYear();
})();
