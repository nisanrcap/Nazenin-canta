/* index.html "Yeni gelenler": en son eklenen 3 ürünü veriden çizer (admin'den eklenenler dahil). */
(function () {
  var kap = document.getElementById('yeniUrunler');
  if (!kap) return;
  var son = URUNLER.slice(-3).reverse();   // listenin sonundakiler en yeni eklenenlerdir
  kap.innerHTML = son.map(function (u) {
    return '<div class="col-sm-6 col-lg-4"><a class="urun_kart" href="urun.html?id=' + encodeURIComponent(u.id) + '">' +
      '<span class="urun_kart_resim"><img src="' + kacis(u.gorseller[0]) + '" alt="' + kacis(u.ad) + '"></span>' +
      '<span class="urun_kart_icerik">' +
        '<span class="urun_kart_tur">' + kacis(KATEGORILER[u.kategori] ? KATEGORILER[u.kategori].tekil : u.kategori) + '</span>' +
        '<span class="urun_kart_ad">' + kacis(u.ad) + '</span>' +
        '<span class="urun_kart_yildiz">' + yildizlar(u.yildiz) + '</span>' +
        '<span class="urun_kart_fiyat">' + trFiyat(Number(u.fiyat)) + '</span>' +
      '</span></a></div>';
  }).join('') || '<div class="col text-center"><p>Henüz ürün yok.</p></div>';
})();
