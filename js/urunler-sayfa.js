/* urunler.html: kartlari ve kategori filtre dugmelerini cizer (?kategori=omuz) */
(function () {
  var secili = parametre('kategori');
  if (!KATEGORILER[secili]) secili = 'hepsi';

  var filtre = document.getElementById('urunFiltre');
  var liste = document.getElementById('urunListe');
  var baslik = document.getElementById('urunBaslik');
  if (!filtre || !liste) return;

  function ciz() {
    // Dugmeler
    var d = '<a href="urunler.html" class="filtre_dugme' + (secili === 'hepsi' ? ' aktif' : '') + '" data-k="hepsi">Tümü</a>';
    Object.keys(KATEGORILER).forEach(function (k) {
      d += '<a href="urunler.html?kategori=' + k + '" class="filtre_dugme' + (secili === k ? ' aktif' : '') + '" data-k="' + k + '">' + kacis(KATEGORILER[k].ad) + '</a>';
    });
    filtre.innerHTML = d;

    // Kartlar
    var h = '';
    URUNLER.forEach(function (u) {
      if (secili !== 'hepsi' && u.kategori !== secili) return;
      h += '<div class="col-sm-6 col-lg-3"><a class="urun_kart" href="urun.html?id=' + encodeURIComponent(u.id) + '">' +
        '<span class="urun_kart_resim"><img src="' + kacis(u.gorseller[0]) + '" alt="' + kacis(u.ad) + '"></span>' +
        '<span class="urun_kart_icerik">' +
        '<span class="urun_kart_tur">' + kacis(KATEGORILER[u.kategori].tekil) + '</span>' +
        '<span class="urun_kart_ad">' + kacis(u.ad) + '</span>' +
        '<span class="urun_kart_yildiz">' + yildizlar(u.yildiz) + '</span>' +
        '<span class="urun_kart_fiyat">' + trFiyat(u.fiyat) + '</span>' +
        '</span></a></div>';
    });
    liste.innerHTML = h || '<div class="col text-center"><p>Bu kategoride henüz ürün yok.</p></div>';
    baslik.textContent = secili === 'hepsi' ? 'ürünlerimiz' : KATEGORILER[secili].ad.toLowerCase();
    document.title = (secili === 'hepsi' ? 'Ürünlerimiz' : KATEGORILER[secili].ad) + ' | Nazenin Çanta';
  }

  // Sayfa yenilenmeden filtrele
  filtre.addEventListener('click', function (e) {
    var a = e.target.closest('a.filtre_dugme');
    if (!a) return;
    e.preventDefault();
    secili = a.getAttribute('data-k');
    history.replaceState(null, '', a.getAttribute('href'));
    ciz();
  });
  ciz();
})();
