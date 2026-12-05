/* Site: duyuru kartlarini veriden cizer ve ayrinti penceresini (modal) acar.
   Kullanim: <div class="row" id="duyuruKartlar" data-limit="5" data-daha-fazla="1"></div>
   data-limit yoksa tum duyurular listelenir. */
(function () {
  var kap = document.getElementById('duyuruKartlar');
  if (!kap) return;
  var limit = parseInt(kap.getAttribute('data-limit'), 10) || 0;
  var dahaFazla = kap.getAttribute('data-daha-fazla') === '1';
  var liste = duyurulariSirala(DUYURULAR);
  var gosterilen = limit ? liste.slice(0, limit) : liste;

  var h = gosterilen.map(function (d) {
    return '<div class="col-md-6 col-lg-4"><button type="button" class="duyuru_kart" data-id="' + kacis(d.id) + '">' +
      '<span class="duyuru_resim"><img src="' + kacis(d.resim) + '" alt=""></span>' +
      '<span class="duyuru_icerik">' +
        '<span class="duyuru_tarih">' + kacis(trTarih(d.tarih)) + '</span>' +
        '<span class="duyuru_baslik">' + kacis(d.baslik) + '</span>' +
        '<span class="duyuru_detay">Ayrıntılar →</span>' +
      '</span></button></div>';
  }).join('');

  if (dahaFazla) {
    h += '<div class="col-md-6 col-lg-4"><a class="duyuru_daha_fazla" href="duyurular.html"><span>Daha fazla duyuru</span><span class="duyuru_daha_ok" aria-hidden="true">→</span></a></div>';
  }
  kap.innerHTML = h || '<div class="col text-center"><p>Henüz duyuru yok.</p></div>';

  // Karta tıklayınca modal'ı doldur ve aç
  kap.addEventListener('click', function (e) {
    var k = e.target.closest('.duyuru_kart');
    if (!k) return;
    var d = DUYURULAR.filter(function (x) { return x.id === k.getAttribute('data-id'); })[0];
    if (!d) return;
    $('#duyuruBaslik').text(d.baslik);
    $('#duyuruTarih').text(trTarih(d.tarih));
    $('#duyuruResim').attr('src', d.resim).attr('alt', '');
    $('#duyuruMetin').text(d.metin);
    var ekler = $('#duyuruEkler').empty();
    (d.ekler || []).forEach(function (x) {
      var a = $('<a class="duyuru_ek" rel="noopener"></a>').attr('href', x.url).text(x.ad);
      if (/^data:/.test(x.url)) a.attr('download', x.ad); else a.attr('target', '_blank');
      ekler.append(a);
    });
    $('#duyuruModal').modal('show');
  });
})();
