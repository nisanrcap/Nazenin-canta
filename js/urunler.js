/* ==========================================================
   NAZENIN - URUN VERISI (tek kaynak)
   Yeni urun eklemek icin URUNLER dizisine bir blok kopyala.
   Gorsel yollari images/ klasorundeki dosyalara gore yazilir.
   ========================================================== */

var KATEGORILER = {
  omuz:  { ad: 'Omuz Çantaları', tekil: 'Omuz çantası' },
  el:    { ad: 'El Çantaları',   tekil: 'El çantası' },
  sirt:  { ad: 'Sırt Çantaları', tekil: 'Sırt çantası' },
  cuzdan:{ ad: 'Cüzdanlar',      tekil: 'Cüzdan' }
};

var URUNLER_VARSAYILAN = [
  {
    id: 'omuz-klasik', kategori: 'omuz', ad: 'Klasik Omuz Çantası', fiyat: 1450, yildiz: 5, stok: true,
    gorseller: ['images/omuz1.jpg', 'images/omuz2.jpg', 'images/omuz3.jpg'],
    aciklama: 'Hafif ve esnek dokulu suni deriden üretilen çantamız, ayarlanabilir omuz askısı sayesinde gün boyu rahat taşınır. Manyetik kapaklı ana bölmesi ve iç fermuarlı cebiyle telefon, cüzdan ve günlük eşyalarınız için yeterli alan sunar.',
    ozellikler: ['Ölçü: 28 x 20 x 9 cm', 'Ayarlanabilir omuz askısı', 'Manyetik kapak, iç fermuarlı cep', 'Su itici astar'],
    yorumlar: [
      { ad: 'Zeynep K.', tarih: '12 Kasım 2026', puan: 5, metin: 'Bir aydır her gün kullanıyorum. Askısı omzumu hiç yormuyor, iç bölmeleri de eşyalarımı düzenli tutuyor.' },
      { ad: 'Merve A.',  tarih: '3 Kasım 2026',  puan: 4, metin: 'Kargo hızlı geldi, ambalaj çok özenliydi. Biraz daha geniş olsaydı tam olacaktı.' }
    ]
  },
  {
    id: 'omuz-mini', kategori: 'omuz', ad: 'Mini Omuz Çantası', fiyat: 990, yildiz: 5, stok: true,
    gorseller: ['images/omuz2.jpg', 'images/omuz3.jpg', 'images/omuz1.jpg'],
    aciklama: 'Telefon, kartlık ve anahtar için ideal boyutta, şık bir mini omuz çantasıdır. Hafif yapısı sayesinde yürüyüşlerde ve akşam çıkışlarında yük olmaz.',
    ozellikler: ['Ölçü: 20 x 14 x 6 cm', 'Uzun ve ayarlanabilir askı', 'Mıknatıslı kapak', 'Tek iç cep'],
    yorumlar: [
      { ad: 'Elif T.', tarih: '9 Kasım 2026', puan: 5, metin: 'Tam aradığım boyuttu. Telefonum ve kartlığım rahatça sığıyor, çok hafif.' },
      { ad: 'Selin Y.', tarih: '29 Ekim 2026', puan: 5, metin: 'Rengi fotoğraftakiyle aynı geldi, dikişleri çok düzgün.' }
    ]
  },
  {
    id: 'omuz-zincir', kategori: 'omuz', ad: 'Zincir Askılı Omuz Çantası', fiyat: 1690, yildiz: 4, stok: true,
    gorseller: ['images/omuz3.jpg', 'images/omuz1.jpg', 'images/omuz2.jpg'],
    aciklama: 'Metal zincir askısıyla günlük kıyafetlere şıklık katan orta boy omuz çantasıdır. Zincir yastıklı bir şeritle desteklendiği için omuzda rahat durur.',
    ozellikler: ['Ölçü: 24 x 17 x 8 cm', 'Yastıklı metal zincir askı', '2 ana bölme', 'Fermuarlı iç cep'],
    yorumlar: [
      { ad: 'Hande S.', tarih: '15 Kasım 2026', puan: 4, metin: 'Zincir çok şık duruyor. Biraz ağır hissettiriyor ama yastığı sayesinde sorun olmuyor.' },
      { ad: 'Ayşe N.', tarih: '2 Kasım 2026', puan: 5, metin: 'Hem günlük hem akşam kullanıyorum, çok beğendim.' }
    ]
  },
  {
    id: 'el-kapakli', kategori: 'el', ad: 'Kapaklı El Çantası', fiyat: 1980, yildiz: 5, stok: true,
    gorseller: ['images/el1.jpg', 'images/el2.jpg', 'images/el3.jpg'],
    aciklama: 'Sade çizgileri ve yapılandırılmış formuyla ofisten akşam yemeğine kadar şıklığını korur. Çift saplı yapısı el çantası olarak taşınmaya uygundur, çıkarılabilir askısıyla omuza da asılabilir.',
    ozellikler: ['Ölçü: 32 x 24 x 12 cm', 'Çift saplı ve çıkarılabilir uzun askı', '2 ana bölme ve 1 fermuarlı cep', 'Metal detaylı sağlam yapı'],
    yorumlar: [
      { ad: 'Dilek M.', tarih: '10 Kasım 2026', puan: 5, metin: 'İş toplantılarına da akşam yemeğine de aynı çantayla gidiyorum. Formunu hiç bozmadı.' },
      { ad: 'Gizem B.', tarih: '27 Ekim 2026', puan: 4, metin: 'Çıkarılabilir askısı çok işime yaradı. Kapağı biraz sert, kullandıkça yumuşayacaktır.' }
    ]
  },
  {
    id: 'el-clutch', kategori: 'el', ad: 'Zarf Clutch', fiyat: 690, yildiz: 5, stok: true,
    gorseller: ['images/el2.jpg', 'images/el3.jpg', 'images/el1.jpg'],
    aciklama: 'Özel günler için tasarlanan zarf model clutch, telefon ve küçük kişisel eşyalarınızı taşımanıza yeter. İsterseniz ince zincirini takarak omuz çantası gibi kullanabilirsiniz.',
    ozellikler: ['Ölçü: 24 x 14 x 3 cm', 'Zarf kapak, mıknatıslı', 'Çıkarılabilir ince zincir', 'Saten astar'],
    yorumlar: [
      { ad: 'Cansu E.', tarih: '5 Kasım 2026', puan: 5, metin: 'Düğün için aldım, elbisemle çok uyumlu oldu. Telefonum rahatça sığdı.' },
      { ad: 'Burcu D.', tarih: '21 Ekim 2026', puan: 5, metin: 'Fiyatına göre çok kaliteli, saten astarı çok hoşuma gitti.' }
    ]
  },
  {
    id: 'sirt-sehir', kategori: 'sirt', ad: 'Şehir Sırt Çantası', fiyat: 1290, yildiz: 5, stok: true,
    gorseller: ['images/sirt1.jpg', 'images/sirt2.jpg', 'images/sirt3.jpg'],
    aciklama: 'Günlük kullanım için tasarlanmış hafif bir sırt çantasıdır. Yastıklı askıları ve geniş ana gözü sayesinde ders, iş ve kısa gezilerde rahat taşıma sağlar.',
    ozellikler: ['Ölçü: 40 x 28 x 14 cm', 'Yastıklı ayarlanabilir omuz askısı', '15" dizüstü uyumlu bölme', 'Ön fermuarlı cep ve yan su şişesi gözü'],
    yorumlar: [
      { ad: 'Burak D.', tarih: '14 Kasım 2026', puan: 5, metin: 'Dizüstü bilgisayarım rahatça sığıyor, askıları yastıklı olduğu için derse yürürken yormuyor.' },
      { ad: 'Ayşe N.', tarih: '1 Kasım 2026', puan: 5, metin: 'Hafif ama sağlam. Yan cebe su şişesi tam oturuyor.' }
    ]
  },
  {
    id: 'sirt-mini', kategori: 'sirt', ad: 'Mini Sırt Çantası', fiyat: 850, yildiz: 4, stok: true,
    gorseller: ['images/sirt2.jpg', 'images/sirt3.jpg', 'images/sirt1.jpg'],
    aciklama: 'Küçük boyutlu, şık bir sırt çantasıdır. Kısa gezilerde ve şehir içi kullanımda gerekli eşyalarınızı tek ve hafif bir çantada toplar.',
    ozellikler: ['Ölçü: 26 x 20 x 9 cm', 'Ayarlanabilir sırt askıları', 'Ön fermuarlı cep', 'Hafif, su itici kumaş'],
    yorumlar: [
      { ad: 'Ece K.', tarih: '8 Kasım 2026', puan: 4, metin: 'Şehir turlarında çok işime yarıyor, hafif ve şık.' },
      { ad: 'Melis A.', tarih: '24 Ekim 2026', puan: 4, metin: 'Boyutu tam istediğim gibi, askıları biraz daha yastıklı olabilirdi.' }
    ]
  },
  {
    id: 'cuzdan-kartlikli', kategori: 'cuzdan', ad: 'Kartlıklı Cüzdan', fiyat: 540, yildiz: 5, stok: true,
    gorseller: ['images/cuzdan1.jpg', 'images/cuzdan2.jpg', 'images/cuzdan3.jpg'],
    aciklama: 'Cüzdanımız ince yapısıyla çantanızda yer kaplamaz. Düzenli iç bölmeleri sayesinde kartlarınızı, banknotlarınızı ve bozuk paralarınızı tek yerde toplar.',
    ozellikler: ['Ölçü: 19 x 10 x 2 cm', '8 kart gözü', 'Bozuk para bölmesi (fermuarlı)', '2 banknot bölmesi ve yumuşak dokulu suni deri'],
    yorumlar: [
      { ad: 'Deniz M.', tarih: '11 Kasım 2026', puan: 5, metin: 'İnce olduğu için küçük çantama bile giriyor. Kart gözleri bol, bozuk para bölmesi çok işe yarıyor.' },
      { ad: 'Hande S.', tarih: '26 Ekim 2026', puan: 4, metin: 'Dokusu çok güzel, kalitesi fiyatına göre iyi. Banknot bölmesi biraz daha geniş olabilirdi.' }
    ]
  }
];


/* ---- Kalici depo: admin panelinde yapilan degisiklikler localStorage'da tutulur ---- */
var URUN_ANAHTAR = 'nazenin_urunler';
function urunleriYukle() {
  try {
    var s = localStorage.getItem(URUN_ANAHTAR);
    if (s) { var d = JSON.parse(s); if (Array.isArray(d)) return d; }
  } catch (e) {}
  return JSON.parse(JSON.stringify(URUNLER_VARSAYILAN));
}
function urunleriKaydet(liste) { localStorage.setItem(URUN_ANAHTAR, JSON.stringify(liste)); }
function urunleriSifirla() { try { localStorage.removeItem(URUN_ANAHTAR); } catch (e) {} }
var URUNLER = urunleriYukle();

/* ---- Yardimci fonksiyonlar ---- */
function trFiyat(n) { return n.toLocaleString('tr-TR') + ' ₺'; }
function kacis(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function yildizlar(n) {
  var h = '';
  for (var i = 0; i < 5; i++) h += '<i class="fa fa-star" aria-hidden="true"></i>';
  return '<span class="rating rating_' + n + '" role="img" aria-label="5 üzerinden ' + n + ' puan">' + h + '</span>';
}
function urunBul(id) {
  for (var i = 0; i < URUNLER.length; i++) if (URUNLER[i].id === id) return URUNLER[i];
  return null;
}
function parametre(ad) {
  var m = new RegExp('[?&]' + ad + '=([^&]*)').exec(window.location.search);
  return m ? decodeURIComponent(m[1]) : '';
}
