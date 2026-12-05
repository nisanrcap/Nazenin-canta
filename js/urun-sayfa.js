/* urun.html?id=...: urun detay sayfasini veriden doldurur.
   product_custom.js'ten ONCE yuklenmeli (kucuk gorsellerin tiklamasi icin). */
(function () {
  var u = urunBul(parametre('id'));
  var kap = document.getElementById('urunDetay');
  if (!kap) return;

  if (!u) {
    kap.innerHTML = '<div class="col text-center"><h1 class="product_name">Ürün bulunamadı</h1><p><a href="urunler.html">Tüm ürünlere dön</a></p></div>';
    document.title = 'Ürün bulunamadı | Nazenin Çanta';
    return;
  }

  document.title = u.ad + ' | Nazenin Çanta';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', u.aciklama.substring(0, 150));

  // Yol (breadcrumb)
  var bc = document.getElementById('urunYol');
  if (bc) bc.innerHTML = '<li><a href="index.html">Ana Sayfa</a></li><li><a href="urunler.html">Ürünlerimiz</a></li><li><a href="urunler.html?kategori=' + u.kategori + '">' + kacis(KATEGORILER[u.kategori].ad) + '</a></li><li>' + kacis(u.ad) + '</li>';

  var thumbs = u.gorseller.map(function (g, i) {
    return '<div class="product_image_thumbnail" style="background-image:url(' + kacis(g) + ')" data-image="' + kacis(g) + '" role="img" aria-label="' + kacis(u.ad) + ' görsel ' + (i + 1) + '"></div>';
  }).join('');

  var oz = u.ozellikler.map(function (o) { return '<li>' + kacis(o) + '</li>'; }).join('');

  kap.innerHTML =
    '<div class="col-lg-7"><div class="product_image">' +
      '<div class="product_image_large"><img src="' + kacis(u.gorseller[0]) + '" alt="' + kacis(u.ad) + '"></div>' +
      '<div class="product_image_thumbnails d-flex flex-row align-items-start justify-content-start">' + thumbs + '</div>' +
    '</div></div>' +
    '<div class="col-lg-5"><div class="product_content">' +
      '<h1 class="product_name">' + kacis(u.ad) + '</h1>' +
      '<div class="product_price">' + trFiyat(u.fiyat) + '</div>' +
      '<div class="urun_yildiz">' + yildizlar(u.yildiz) + '</div>' +
      '<div class="in_stock_container"><div class="in_stock ' + (u.stok ? 'in_stock_true' : '') + '"></div><span>' + (u.stok ? 'Stokta var' : 'Tükendi') + '</span></div>' +
      '<div class="product_text"><p>' + kacis(u.aciklama) + '</p></div>' +
      '<h2 class="product_features_title">Ürün özellikleri</h2>' +
      '<ul class="product_features">' + oz + '</ul>' +
      '<div class="product_quantity_container"><span>Adet</span>' +
        '<div class="product_quantity clearfix">' +
          '<input id="quantity_input" type="text" pattern="[0-9]*" value="1" aria-label="Adet">' +
          '<div class="quantity_buttons">' +
            '<div id="quantity_inc_button" class="quantity_inc quantity_control" role="button" aria-label="Arttır"><i class="fa fa-caret-up" aria-hidden="true"></i></div>' +
            '<div id="quantity_dec_button" class="quantity_dec quantity_control" role="button" aria-label="Azalt"><i class="fa fa-caret-down" aria-hidden="true"></i></div>' +
          '</div></div></div>' +
      '<div class="product_size_container"><div class="button cart_button"><a href="sepet.html">Sepete ekle</a></div></div>' +
    '</div></div>';

  // Büyük görselde gösterilen resim, küçük görseller arasında tekrar görünmesin
  var kucukler = kap.querySelectorAll('.product_image_thumbnail');
  function kucukleriGuncelle(secili) {
    for (var i = 0; i < kucukler.length; i++) {
      kucukler[i].style.display = (kucukler[i].getAttribute('data-image') === secili) ? 'none' : '';
    }
  }
  kucukleriGuncelle(u.gorseller[0]);
  Array.prototype.forEach.call(kucukler, function (k) {
    k.addEventListener('click', function () { kucukleriGuncelle(k.getAttribute('data-image')); });
  });

  // Yorumlar
  var yl = document.getElementById('yorumListe');
  if (yl) {
    if (!u.yorumlar || !u.yorumlar.length) { yl.innerHTML = '<li class="review"><p>Bu ürün için henüz yorum yok.</p></li>'; }
    else yl.innerHTML = u.yorumlar.map(function (y) {
      return '<li class="review clearfix"><div class="review_content">' +
        '<div class="review_name">' + kacis(y.ad) + '</div>' +
        '<div class="review_date">' + kacis(y.tarih) + '</div>' +
        '<div class="review_rating">' + yildizlar(y.puan) + '</div>' +
        '<div class="review_text"><p>' + kacis(y.metin) + '</p></div></div></li>';
    }).join('');
  }

  // Ayni kategorideki diger urunler
  var ben = document.getElementById('benzerListe');
  if (ben) {
    var h = '';
    URUNLER.forEach(function (x) {
      if (x.id === u.id || x.kategori !== u.kategori) return;
      h += '<div class="col-sm-6 col-lg-3"><a class="urun_kart" href="urun.html?id=' + encodeURIComponent(x.id) + '"><span class="urun_kart_resim"><img src="' + kacis(x.gorseller[0]) + '" alt="' + kacis(x.ad) + '"></span><span class="urun_kart_icerik"><span class="urun_kart_ad">' + kacis(x.ad) + '</span><span class="urun_kart_fiyat">' + trFiyat(x.fiyat) + '</span></span></a></div>';
    });
    if (!h) { var b = document.getElementById('benzerBolum'); if (b) b.style.display = 'none'; }
    ben.innerHTML = h;
  }
})();
