/* Leyenda de alérgenos (14 alérgenos de la UE). Rellena #alergenos y se traduce con <html lang>. */
(function () {
  var L = ['es', 'en', 'fr', 'de'];
  var A = [
    ['g', 'Gluten', 'Gluten', 'Gluten', 'Gluten'], ['cr', 'Crustáceos', 'Crustaceans', 'Crustacés', 'Krebstiere'], ['h', 'Huevo', 'Egg', 'Œuf', 'Ei'],
    ['pe', 'Pescado', 'Fish', 'Poisson', 'Fisch'], ['ca', 'Cacahuetes', 'Peanuts', 'Arachides', 'Erdnüsse'], ['so2', 'Soja', 'Soy', 'Soja', 'Soja'],
    ['l', 'Leche', 'Milk', 'Lait', 'Milch'], ['fr', 'Frutos de cáscara', 'Tree nuts', 'Fruits à coque', 'Schalenfrüchte'], ['ap', 'Apio', 'Celery', 'Céleri', 'Sellerie'],
    ['mo', 'Mostaza', 'Mustard', 'Moutarde', 'Senf'], ['se', 'Sésamo', 'Sesame', 'Sésame', 'Sesam'], ['so', 'Sulfitos', 'Sulphites', 'Sulfites', 'Sulfite'],
    ['al', 'Altramuces', 'Lupin', 'Lupin', 'Lupinen'], ['m', 'Moluscos', 'Molluscs', 'Mollusques', 'Weichtiere']
  ];
  var TIT = ['Alérgenos', 'Allergens', 'Allergènes', 'Allergene'];
  var el = document.getElementById('alergenos'); if (!el) return;
  var base = el.getAttribute('data-ruta') || '';
  function pinta() {
    var i = L.indexOf((document.documentElement.lang || 'es').slice(0, 2)); if (i < 0) i = 0;
    el.innerHTML = '<h4>' + TIT[i] + '</h4><div class="alg-gr">' + A.map(function (a) {
      var u = base + 'img/al/' + a[0] + '.png';
      return '<span><i style="-webkit-mask-image:url(' + u + ');mask-image:url(' + u + ')"></i><small>' + a[i + 1] + '</small></span>';
    }).join('') + '</div>';
  }
  pinta();
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
