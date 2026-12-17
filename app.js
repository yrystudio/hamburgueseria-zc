/* Hamburguesería ZC · carta, idiomas y horario.
   Para cambiar un precio o un plato basta con editar CARTA (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo) · null = cerrado · se puede pasar de medianoche ---------- */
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
    u6: ['6 unidades', '6 pieces', '6 pièces', '6 Stück'],
    u8: ['8 unidades', '8 pieces', '8 pièces', '8 Stück']
  };

  /* ---------- CARTA ----------
     [nombre, precio, ingredientes (claves de ING) o texto en 4 idiomas] */
  var CARTA = [
    { id: 'hamb', n: ['Hamburguesas', 'Burgers', 'Burgers', 'Burger'], it: [
      ['Hamburguesa Normal', 5.70, 'tp ceb lech tomate queso salsas'],
      ['Hamburguesa Especial', 6.20, 'tp ceb lech tomate queso huevo bacon salsas'],
      ['Hamburguesa Tropical', 6.20, 'tp ceb lech tomate pina queso salsas'],
      ['Hamburguesa Kebab', 6.20, 'kebab ceb lech tomate queso salsas'],
      ['Hamburguesa Kebab Tropical', 6.20, 'kebab queso ceb tomate pina lech'],
      ['Hamburguesa Kebab Especial', 6.50, 'kebab ceb lech tomate queso huevo bacon salsas'],
      ['Hamburguesa ZC', 6.60, 'tp polloD cebC huevo queso salsas']
    ] },
    { id: 'keb', n: ['Kebab dürüm', 'Kebab dürüm', 'Kebab dürüm', 'Kebab Dürüm'], it: [
      ['Kebab Normal', 7.40, 'kebab ceb lech col tomate guind yog'],
      ['Kebab Especial', 7.80, 'kebab ceb lech col tomate huevo queso guind yog'],
      ['Kebab ZC', 7.90, 'kebab ceb lech col tomate feta guind yog'],
      ['Kebab Súper ZC', 8.30, 'kebab ceb granada feta lech col tomate guind yog']
    ], x: ['Papas dentro del kebab: +1,50 €', 'Fries inside the kebab: +€1.50', 'Frites dans le kebab : +1,50 €', 'Pommes im Kebab: +1,50 €'] },
    { id: 'cro', n: ['Croissants', 'Croissants', 'Croissants', 'Croissants'], it: [
      ['Croissant Mixto', 5.70, 'jamon queso'],
      ['Croissant Pollo', 6.40, 'pollo ceb lech tomate queso salsas'],
      ['Croissant Pollo Especial', 6.60, 'pollo ceb lech tomate queso huevo bacon salsas'],
      ['Croissant ZC', 7.00, 'kebab ceb lech tomate queso salsas'],
      ['Croissant ZC Especial', 7.30, 'kebab ceb lech tomate queso huevo bacon salsas'],
      ['Croissant Súper ZC', 9.20, 'pollo lomo kebab ceb lech tomate queso huevo bacon salsas']
    ] },
    { id: 'boc', n: ['Bocadillos', 'Baguettes', 'Sandwichs baguette', 'Baguettes'], it: [
      ['Bocadillo Mixto', 5.70, 'jamon queso'],
      ['Bocadillo Pollo', 6.40, 'pollo ceb lech tomate queso salsas'],
      ['Bocadillo Pollo Especial', 6.60, 'pollo ceb lech tomate queso huevo bacon salsas'],
      ['Bocadillo ZC', 7.00, 'kebab ceb lech tomate queso salsas'],
      ['Bocadillo ZC Especial', 7.30, 'kebab ceb lech tomate queso huevo bacon salsas'],
      ['Bocadillo Súper ZC', 9.20, 'pollo lomo kebab ceb lech tomate queso huevo bacon salsas']
    ] },
    { id: 'per', n: ['Perritos', 'Hot dogs', 'Hot-dogs', 'Hotdogs'], it: [
      ['Perrito Normal', 3.50, 'ceb salsas'],
      ['Perrito Especial', 3.80, 'cebF qrall salsas'],
      ['Perrito ZC', 4.00, 'ceb2 jamon qrall salsas'],
      ['Perrito Súper ZC', 4.80, 'ceb kebab qrall salsas'],
      ['Perrito Normal doble', 4.80, 'salch2 ket most ceb'],
      ['Perrito Especial doble', 5.10, 'salch2 ket most qrall cebF']
    ] },
    { id: 'papas', n: ['Papas', 'Loaded fries', 'Frites garnies', 'Loaded Fries'], it: [
      ['Papas Locas', 6.70, 'salsas'],
      ['Papas Mixtas', 8.10, 'jamon queso salsas'],
      ['Papas Especiales', 9.40, 'jamon queso pollo salsas'],
      ['Papas ZC', 10.90, 'jamon queso kebab pollo salch salsas'],
      ['Papas Súper ZC', 11.90, 'jamon queso pollo kebab lomo huevo salch salsas']
    ] },
    { id: 'combo', n: ['Combos', 'Combos', 'Menus combo', 'Kombis'], it: [
      ['Combo 1', 19.50, ['1 hamburguesa normal, 1 kebab normal y 1 papas locas.', '1 classic burger, 1 classic kebab and 1 loaded fries.', '1 burger classique, 1 kebab classique et 1 frites garnies.', '1 klassischer Burger, 1 klassischer Kebab und 1 Loaded Fries.']],
      ['Combo 2', 24.70, ['6 tequeños, 6 aros de cebolla, 6 nuggets y 4 de pollo crujiente.', '6 tequeños, 6 onion rings, 6 nuggets and 4 crispy chicken pieces.', '6 tequeños, 6 rondelles d’oignon, 6 nuggets et 4 poulets croustillants.', '6 Tequeños, 6 Zwiebelringe, 6 Nuggets und 4 Crispy Chicken.']],
      ['Combo 3', 16.50, ['Hamburguesa kebab, kebab dürüm normal y 8 aros de cebolla.', 'Kebab burger, classic kebab dürüm and 8 onion rings.', 'Burger kebab, kebab dürüm classique et 8 rondelles d’oignon.', 'Kebab-Burger, klassischer Kebab Dürüm und 8 Zwiebelringe.']],
      ['Combo 4', 9.80, ['Postre a elegir y 5 tequeños de chocolate.', 'Dessert of your choice and 5 chocolate tequeños.', 'Dessert au choix et 5 tequeños au chocolat.', 'Dessert nach Wahl und 5 Schoko-Tequeños.']],
      ['Combo 5', 13.50, ['5 empanadillas al curry, 5 rollitos de primavera y 8 crispy pop de pollo vegetal.', '5 curry pasties, 5 spring rolls and 8 plant-based crispy chicken pops.', '5 chaussons au curry, 5 rouleaux de printemps et 8 crispy pop de poulet végétal.', '5 Curry-Teigtaschen, 5 Frühlingsrollen und 8 vegane Crispy-Chicken-Pops.']],
      ['Combo 6', 16.90, ['Perrito vegetal normal, kebab dürüm vegetal normal y bebida a elegir.', 'Plant-based hot dog, plant-based kebab dürüm and a drink of your choice.', 'Hot-dog végétal, kebab dürüm végétal et boisson au choix.', 'Veganer Hotdog, veganer Kebab Dürüm und ein Getränk nach Wahl.']]
    ] },
    { id: 'veg', n: ['Vegetal', 'Plant-based', 'Végétal', 'Vegetarisch'], it: [
      ['Hamburguesa Falafel Tropical', 6.10, ['Falafel especiado en pan con toque tropical.', 'Spiced falafel in a bun with a tropical touch.', 'Falafel épicé dans un pain, touche tropicale.', 'Gewürzter Falafel im Brötchen mit tropischer Note.']],
      ['Hamburguesa Falafel Especial', 6.60, 'falafel queso ceb tomate huevo lech'],
      ['Hamburguesa Falafel Tropical especial', 6.60, 'falafel queso ceb tomate pina lech'],
      ['Hamburguesa Falafel', 6.80, 'falafel'],
      ['Hamburguesa Falafel ZC', 8.10, 'falafel aritos huevo ensal queso'],
      ['Kebab Dürüm Falafel', 8.10, 'falafel salsas'],
      ['Kebab Falafel Especial', 8.30, ''],
      ['Kebab Falafel Tropical', 8.30, ''],
      ['Perrito Falafel Normal', 4.20, 'salchF'],
      ['Perrito Falafel Especial', 4.40, 'salchF'],
      ['Falafel', 5.90, ['6 bolitas de garbanzo y especias.', '6 chickpea and spice balls.', '6 boulettes de pois chiches et épices.', '6 Kichererbsenbällchen mit Gewürzen.']]
    ] },
    { id: 'extra', n: ['Para picar y extras', 'Sides & extras', 'À grignoter et extras', 'Beilagen & Extras'], it: [
      ['Aros de cebolla', 4.90, 'u8'],
      ['Salsa de yogur', 0.70, ''],
      ['Salsa de queso', 0.70, ''],
      ['Salsa chipotle', 0.70, ''],
      ['Salsa mango picante', 0.70, ''],
      ['Golosinas', 1.40, ['Pastillas de goma.', 'Gummy sweets.', 'Bonbons gélifiés.', 'Fruchtgummis.']]
    ] },
    { id: 'post', n: ['Postre casero', 'Homemade dessert', 'Dessert maison', 'Hausgemachtes Dessert'], it: [
      ['Crema de yogur con tocino de cielo', 4.70, ['Crema de yogur suave y cremosa con tocino de cielo.', 'Smooth, creamy yoghurt cream with “tocino de cielo” egg custard.', 'Crème de yaourt onctueuse avec « tocino de cielo » (flan aux œufs).', 'Cremige Joghurtcreme mit „Tocino de cielo“ (Eierflan).']]
    ] },
    { id: 'beb', n: ['Bebidas', 'Drinks', 'Boissons', 'Getränke'], it: [
      ['Agua', 1.30, ''],
      ['Estrella Galicia', 1.60, ''],
      ['Dorada', 1.80, ''],
      ['Coca-Cola', 1.90, ''],
      ['Coca-Cola Zero', 1.90, ''],
      ['Fanta Naranja', 1.90, ''],
      ['7Up', 1.90, ''],
      ['Clipper', 1.90, ''],
      ['Aquarius Naranja', 1.90, ''],
      ['Nestea Mango Piña', 1.90, ''],
      ['Coca-Cola 1,5 L', 3.25, ''],
      ['Clipper 1,5 L', 3.25, '']
    ] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    es: {},
    en: { rTop: 'Review', nCarta: 'Menu', nRes: 'Reviews', nDonde: 'Find us', tag: 'Burgers · Kebab · Loaded fries', h1: 'Burgers, kebabs and loaded fries in La Laguna', lead: 'Burgers, kebab dürüm, croissants, baguettes, hot dogs, loaded fries and plant-based falafel options. Eat in or take away, from 5 pm.', bCarta: 'See the menu', bLlegar: 'Directions', bLlamar: 'Call', bUber: 'Order delivery on Uber Eats', cCap: 'Our menu', cT: 'The menu', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', rT: 'Did you enjoy it?', rD: 'Your opinion helps us a lot. Leave us a Google review, it only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dCap: 'See you soon', dT: 'Find us', telD: 'Call and order to pick up', hT: 'Opening hours', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { rTop: 'Avis', nCarta: 'Carte', nRes: 'Avis', nDonde: 'Nous trouver', tag: 'Burgers · Kebab · Frites garnies', h1: 'Burgers, kebabs et frites garnies à La Laguna', lead: 'Burgers, kebab dürüm, croissants, sandwichs, hot-dogs, frites garnies et options végétales au falafel. Sur place ou à emporter, dès 17 h.', bCarta: 'Voir la carte', bLlegar: 'Itinéraire', bLlamar: 'Appeler', bUber: 'Livraison avec Uber Eats', cCap: 'Notre carte', cT: 'La carte', nota: 'Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', rT: 'Vous avez aimé ?', rD: 'Votre avis nous aide beaucoup. Laissez-nous un avis sur Google, cela ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dCap: 'À bientôt', dT: 'Nous trouver', telD: 'Appelez pour commander à emporter', hT: 'Horaires', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { rTop: 'Bewerten', nCarta: 'Speisekarte', nRes: 'Bewertungen', nDonde: 'Anfahrt', tag: 'Burger · Kebab · Loaded Fries', h1: 'Burger, Kebab und Loaded Fries in La Laguna', lead: 'Burger, Kebab Dürüm, Croissants, Baguettes, Hotdogs, Loaded Fries und vegetarische Falafel-Gerichte. Vor Ort oder zum Mitnehmen, ab 17 Uhr.', bCarta: 'Speisekarte ansehen', bLlegar: 'Route', bLlamar: 'Anrufen', bUber: 'Lieferung über Uber Eats', cCap: 'Unsere Karte', cT: 'Speisekarte', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen jedes Gerichts.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Ihre Meinung hilft uns sehr. Hinterlassen Sie uns eine Google-Bewertung, es dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dCap: 'Bis bald', dT: 'Anfahrt', telD: 'Anrufen und zum Abholen bestellen', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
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
      return '<div class="cat" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + '</h3><div class="items">' +
        c.it.map(function (x) {
          var d = desc(x[2]);
          return '<div class="it"><div><b>' + esc(x[0]) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div><span class="pr">' + eur(x[1]) + '</span></div>';
        }).join('') + '</div>' + (c.x ? '<p class="xtra">' + esc(c.x[li()]) + '</p>' : '') + '</div>';
    }).join('');
  }

  function horario() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), orden = [1, 2, 3, 4, 5, 6, 0];
    $('#hor').innerHTML = orden.map(function (k) {
      var h = HORARIO[k];
      return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' – ' + h[1] : tx('closed')) + '</td></tr>';
    }).join('');
    var est = $('#estado'), msg, hoy = HORARIO[d], ayer = HORARIO[(d + 6) % 7], abierto = false, hasta = '';
    if (ayer && mins(ayer[1]) < mins(ayer[0]) && m < mins(ayer[1])) { abierto = true; hasta = ayer[1]; }
    if (hoy && m >= mins(hoy[0]) && (mins(hoy[1]) < mins(hoy[0]) || m < mins(hoy[1]))) { abierto = true; hasta = hoy[1]; }
    if (abierto) { est.classList.add('abierto'); msg = tx('abierto') + hasta; }
    else {
      est.classList.remove('abierto'); msg = tx('cerrado');
      if (hoy && m < mins(hoy[0])) msg += ' · ' + tx('abre') + tx('hoy') + hoy[0];
      else for (var i = 1; i <= 7; i++) { var k = (d + i) % 7; if (HORARIO[k]) { msg += ' · ' + tx('abre') + tx('dia')[k].toLowerCase() + ' ' + HORARIO[k][0]; break; } }
    }
    est.querySelector('span').textContent = msg;
  }

  function todo() { textos(); carta(); horario(); }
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
