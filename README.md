# Nazenin Çanta

Kocaeli Üniversitesi – TBL303 Web Tasarımı dönem projesi. El yapımı çanta satan kurgusal bir marka için hazır şablon tabanlı, responsive web sitesi.

- **Canlı site:** https://nisanrcap.github.io/Nazenin-canta/
- **Tasarımcı:** Nisanur ÇAP – 241307061
- **Şablon:** Wish (Bootstrap 4) – şablon adı ve adresi dersin Excel listesine kayıtlıdır.

## Sayfalar
| Sayfa | Dosya |
|---|---|
| Ana sayfa (slider, yeni ürünler, duyurular) | `index.html` |
| Ürünler (kategori filtreli) / ürün detay | `urunler.html`, `urun.html?id=…` |
| Duyurular (yeniden eskiye) | `duyurular.html` |
| Hakkımızda, Misyon-Vizyon | `hakkimizda.html`, `misyon-vizyon.html` |
| Rakamlarla Nazenin (Chart.js) | `rakamlarla-nazenin.html` |
| İletişim (harita, form, SSS) | `iletisim.html` |
| Sepet | `sepet.html` |
| Yönetim paneli | `admin/giris.html` |

## Yönetim paneli
Adres: `/admin/giris.html` — demo giriş: `admin` / `nazenin2026`.
Ürün ekleme/düzenleme/silme (çoklu görsel) ve duyuru yönetimi (resim, PDF, Word eki).

> **Sınırlama:** Sunucu kodu yoktur. Veriler tarayıcının `localStorage` alanında tutulur; yapılan değişiklikler yalnızca aynı tarayıcıda görünür. Giriş denetimi gösterim amaçlıdır, gerçek güvenlik sağlamaz. Panelde “Örnek … dön” düğmesi varsayılan verileri geri yükler.

## İletişim formu
Sunucu olmadığı için form, mesajı müşteri ilişkileri temsilcisinin adresine hazır bir e-posta olarak (`mailto:`) açar. Temsilci adresi `js/layout.js` içindeki `TEMSILCI` değişkenindedir.

## Dosya yapısı
```
index.html, urunler.html, urun.html, duyurular.html, ...
admin/    giris.html, urunler.html, duyurular.html
js/       layout.js (ortak header/footer), urunler.js (ürün verisi),
          duyurular.js (duyuru verisi), *-sayfa.js (listeleme), admin.js
styles/   nazenin.css (renk/font özelleştirmeleri, şablon CSS'inden sonra yüklenir)
plugins/  chartjs, font-awesome, ... (şablondan)
```

## Notlar
- Rakamlarla Nazenin sayfasındaki sayılar ve ürün yorumlarındaki isimler örnektir (kurgusal).
- Görsellerin bir kısmı şablonun örnek görselleridir.
- Kullanılan kaynaklar: Wish şablonu, Bootstrap 4, Chart.js 4.4.1, Font Awesome 4.7, Google Fonts (Playfair Display, Poppins).
# Nazenin-canta