/* ==========================================================
   NAZENIN - DUYURU VERISI (tek kaynak) + kalici depo (localStorage)
   Admin panelinde yapilan degisiklikler burada saklanir.
   ========================================================== */
var DUYURULAR_VARSAYILAN = [
  {
    "id": "d1",
    "baslik": "Kasım Fırsatları Başladı: Seçili Çantalarda %20 İndirim",
    "tarih": "2026-11-10",
    "resim": "images/promo_1.jpg",
    "metin": "Kasım ayı boyunca seçili omuz ve el çantalarında %20 indirim sizi bekliyor. İndirim sepette otomatik uygulanır. Kampanya stoklarla sınırlıdır ve diğer kampanyalarla birleştirilemez.",
    "ekler": [
      {
        "ad": "kampanya-sartlari.pdf",
        "url": "#"
      }
    ]
  },
  {
    "id": "d2",
    "baslik": "Yeni Sezon \"Lale\" Koleksiyonu Satışta",
    "tarih": "2026-11-03",
    "resim": "images/lalecanta.jpg",
    "metin": "İlkbahar renklerinden ilham alan Lale koleksiyonu; clutch, cüzdan ve mini çanta modelleriyle mağazamızda ve internet sitemizde. Lookbook dosyasını aşağıdaki bağlantıdan indirebilirsiniz.",
    "ekler": [
      {
        "ad": "lale-lookbook.pdf",
        "url": "#"
      },
      {
        "ad": "lale-urun-listesi.docx",
        "url": "#"
      }
    ]
  },
  {
    "id": "d3",
    "baslik": "Ücretsiz Kargo Limiti Güncellendi",
    "tarih": "2026-10-25",
    "resim": "images/kargolimiti.jpg",
    "metin": "Ekim ayı itibarıyla 750 TL ve üzeri alışverişlerde kargo ücretsizdir. Türkiye genelinde siparişler 1–3 iş günü içinde kargoya verilir.",
    "ekler": []
  },
  {
    "id": "d4",
    "baslik": "Atölye Gezisi: Çantalarımız Nasıl Üretiliyor?",
    "tarih": "2026-10-12",
    "resim": "images/yapim.jpg",
    "metin": "Üniversite öğrencileri ve tasarım meraklıları için ücretsiz atölye gezisi düzenliyoruz. Katılım için kayıt formunu doldurmanız yeterli. Kontenjan 20 kişiyle sınırlıdır.",
    "ekler": [
      {
        "ad": "atolye-kayit-formu.docx",
        "url": "#"
      }
    ]
  },
  {
    "id": "d5",
    "baslik": "Bakım Rehberi Yayında: Deri Çantanız Nasıl Temizlenir?",
    "tarih": "2026-09-28",
    "resim": "images/cantatemizleme.jpg",
    "metin": "Çantanızın ömrünü uzatmak için hazırladığımız bakım rehberinde nem, leke ve depolama konusunda pratik ipuçları bulabilirsiniz. Rehber PDF olarak indirilebilir.",
    "ekler": [
      {
        "ad": "canta-bakim-rehberi.pdf",
        "url": "#"
      }
    ]
  },
  {
    "id": "d6",
    "baslik": "Öğrencilere Özel %10 İndirim",
    "tarih": "2026-09-05",
    "resim": "images/ogrozel.jpg",
    "metin": "Geçerli öğrenci belgesi ile mağazamızdan yapılan alışverişlerde %10 indirim uygulanır. İnternet sitesinden alışverişlerde öğrenci e-posta adresinizi sipariş notuna yazmanız yeterlidir.",
    "ekler": []
  }
];

var DUYURU_ANAHTAR = 'nazenin_duyurular';
function duyurulariYukle() {
  try {
    var s = localStorage.getItem(DUYURU_ANAHTAR);
    if (s) { var d = JSON.parse(s); if (Array.isArray(d)) return d; }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DUYURULAR_VARSAYILAN));
}
function duyurulariKaydet(liste) { localStorage.setItem(DUYURU_ANAHTAR, JSON.stringify(liste)); }
function duyurulariSifirla() { try { localStorage.removeItem(DUYURU_ANAHTAR); } catch (e) {} }

/* En yeniden en eskiye sirali kopya */
function duyurulariSirala(liste) {
  return liste.slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : (a.tarih > b.tarih ? -1 : 0); });
}
var DUYURULAR = duyurulariYukle();

/* ---- Yardimcilar (urunler.js ile ortak adlar; biri yuklenmezse diger yeter) ---- */
var AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function trTarih(iso) {
  var p = String(iso).split('-');
  if (p.length !== 3) return iso;
  return parseInt(p[2], 10) + ' ' + AYLAR[parseInt(p[1], 10) - 1] + ' ' + p[0];
}
var kacis = window.kacis || function (s) {
  return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
};
