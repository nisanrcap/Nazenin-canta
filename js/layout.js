/* ==========================================================
   js/layout.js  -  Header ve footer'in TEK TANIM yeri
   Her sayfada <div id="site-header"></div> ve <div id="site-footer"></div>
   yer tutucuları vardır; bu dosya onların yerine asıl HTML'i koyar.
   Menüyü ya da footer'ı değiştirmek için sadece bu dosyayı düzenle.
   ÖNEMLİ: Sayfada custom.js'ten ÖNCE yüklenmeli (menü düğmesi, header
   küçülmesi gibi Wish kodları header HTML'i sayfada hazır olunca çalışır).
   ========================================================== */
(function () {
	'use strict';
	var yil = new Date().getFullYear();

	var HEADER = `
	<!-- Header -->

	<header class="header">
		<div class="header_inner d-flex flex-row align-items-center justify-content-start">
			<div class="logo"><a href="index.html">Nazenin</a></div>
			<nav class="main_nav" aria-label="Ana menü">
				<ul>
					<li><a href="index.html">Ana Sayfa</a></li>
					<li class="has-sub">
						<a href="urunler.html">Ürünlerimiz</a>
						<ul class="submenu">
							<li><a href="urunler.html?kategori=omuz">Omuz Çantaları</a></li>
							<li><a href="urunler.html?kategori=el">El Çantaları</a></li>
							<li><a href="urunler.html?kategori=sirt">Sırt Çantaları</a></li>
							<li><a href="urunler.html?kategori=cuzdan">Cüzdanlar</a></li>
						</ul>
					</li>
					<li><a href="duyurular.html">Duyurular</a></li>
					<li><a href="hakkimizda.html">Hakkımızda</a></li>
					<li><a href="misyon-vizyon.html">Misyon-Vizyon</a></li>
					<li><a href="rakamlarla-nazenin.html">Rakamlarla Nazenin</a></li>
					<li><a href="iletisim.html">İletişim</a></li>
				</ul>
			</nav>
			<div class="header_content ml-auto">
				<div class="shopping">
					<!-- Sepetim -->
					<a href="sepet.html" aria-label="Sepetim">
						<div class="cart">
							<img src="images/shopping-bag.svg" alt="">
						</div>
					</a>
					<!-- Yönetici girişi -->
					<a href="admin/giris.html" aria-label="Yönetici girişi">
						<div class="avatar">
							<img src="images/avatar.svg" alt="">
						</div>
					</a>
				</div>
			</div>

			<!-- Mobil menü düğmesi: SİLME, 991px altında menü sadece bununla açılır -->
			<div class="burger_container d-flex flex-column align-items-center justify-content-around menu_mm" role="button" aria-label="Menüyü aç"><div></div><div></div><div></div></div>
		</div>
	</header>

	<!-- Mobil menü paneli: SİLME, aynı menü bağlantıları burada da olmalı -->

	<div class="menu d-flex flex-column align-items-end justify-content-start text-right menu_mm trans_400">
		<div class="menu_close_container"><div class="menu_close"><div></div><div></div></div></div>
		<div class="logo menu_mm"><a href="index.html">Nazenin</a></div>
		<nav class="menu_nav" aria-label="Mobil menü">
			<ul class="menu_mm">
				<li class="menu_mm"><a href="index.html">Ana Sayfa</a></li>
				<li class="menu_mm"><a href="urunler.html">Ürünlerimiz</a>
					<ul class="menu_mm">
						<li class="menu_mm"><a href="urunler.html?kategori=omuz">Omuz Çantaları</a></li>
						<li class="menu_mm"><a href="urunler.html?kategori=el">El Çantaları</a></li>
						<li class="menu_mm"><a href="urunler.html?kategori=sirt">Sırt Çantaları</a></li>
						<li class="menu_mm"><a href="urunler.html?kategori=cuzdan">Cüzdanlar</a></li>
					</ul>
				</li>
				<li class="menu_mm"><a href="duyurular.html">Duyurular</a></li>
				<li class="menu_mm"><a href="hakkimizda.html">Hakkımızda</a></li>
				<li class="menu_mm"><a href="misyon-vizyon.html">Misyon-Vizyon</a></li>
				<li class="menu_mm"><a href="rakamlarla-nazenin.html">Rakamlarla Nazenin</a></li>
				<li class="menu_mm"><a href="iletisim.html">İletişim</a></li>
			</ul>
		</nav>
	</div>
`;

	var FOOTER = `
	<!-- Footer -->

	<footer class="footer">
		<div class="container">
			<div class="row">

				<!-- 1. Sütun: logo, kısa tanıtım, sosyal medya -->
				<div class="col-lg-5 footer_col">
					<div class="footer_logo"><a href="index.html">Nazenin</a></div>
					<p class="footer_about">Nazenin, Gebze'deki atölyesinde omuz, el ve sırt çantaları ile clutch modelleri tasarlayıp el emeğiyle üretir. Günlük hayatın içinde uzun yıllar yanınızda kalacak çantalar sunuyoruz.</p>
					<div class="footer_social">
						<ul>
							<li><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa fa-instagram" aria-hidden="true"></i></a></li>
							<li><a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa fa-facebook" aria-hidden="true"></i></a></li>
							<li><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X (Twitter)"><i class="fa fa-twitter" aria-hidden="true"></i></a></li>
							<li><a href="https://www.pinterest.com/" target="_blank" rel="noopener" aria-label="Pinterest"><i class="fa fa-pinterest-p" aria-hidden="true"></i></a></li>
						</ul>
					</div>
				</div>

				<!-- 2. Sütun: sayfa bağlantıları (Birimlerimiz yok) -->
				<div class="col-sm-6 col-lg-3 footer_col">
					<h3 class="footer_title">Sayfalar</h3>
					<nav class="footer_nav" aria-label="Alt menü">
						<ul>
							<li><a href="index.html">Ana Sayfa</a></li>
							<li><a href="urunler.html">Ürünlerimiz</a></li>
							<li><a href="duyurular.html">Duyurular</a></li>
							<li><a href="hakkimizda.html">Hakkımızda</a></li>
							<li><a href="misyon-vizyon.html">Misyon-Vizyon</a></li>
							<li><a href="rakamlarla-nazenin.html">Rakamlarla Nazenin</a></li>
							<li><a href="iletisim.html">İletişim</a></li>
						</ul>
					</nav>
				</div>

				<!-- 3. Sütun: adres, telefon, e-posta, çalışma saatleri -->
				<div class="col-sm-6 col-lg-4 footer_col">
					<h3 class="footer_title">İletişim</h3>
					<ul class="footer_contact">
						<li><i class="fa fa-map-marker" aria-hidden="true"></i><span>Gebze / Kocaeli</span></li>
						<li><i class="fa fa-phone" aria-hidden="true"></i><a href="tel:+902620000000">+90 262 000 00 00</a></li>
						<li><i class="fa fa-envelope-o" aria-hidden="true"></i><a href="mailto:info@nazenincanta.com">info@nazenincanta.com</a></li>
						<li><i class="fa fa-clock-o" aria-hidden="true"></i><span>Hafta içi 09.00–18.00</span></li>
					</ul>
				</div>
			</div>

			<!-- Alt şerit: tasarımcı bilgisi + telif -->
			<div class="footer_bottom">
				<p class="footer_designer">Web sitesi tasarımı: <strong>Nisanur ÇAP – 241307061</strong> · Kocaeli Üniversitesi, Bilişim Sistemleri Mühendisliği Web Tasarımı</p>
				<div class="copyright"><!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. -->
&copy;${yil} Nazenin Çanta. Tüm hakları saklıdır. | Şablon: Wish, <a href="https://colorlib.com" target="_blank" rel="noopener">Colorlib</a> (CC BY 3.0). Bu site bir ders projesidir, ürünler ve marka kurgusaldır.
<!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --></div>
			</div>
		</div>
	</footer>
`;

	function yerlestir(id, html) {
		var el = document.getElementById(id);
		if (el) { el.outerHTML = html; }
	}
	yerlestir('site-header', HEADER);
	yerlestir('site-footer', FOOTER);

	/* Bulunulan sayfayı menüde işaretle (aktif sayfa) */
	var dosya = window.location.pathname.split('/').pop() || 'index.html';
	var bagli = document.querySelectorAll('.main_nav > ul > li > a, .menu_nav > ul > li > a');
	for (var i = 0; i < bagli.length; i++) {
		if (bagli[i].getAttribute('href').split('?')[0] === dosya) {
			bagli[i].classList.add('active');
			bagli[i].setAttribute('aria-current', 'page');
		}
	}
})();

(function () {
	// 1. Ekrana Gelince Artan Sayaçlar
	const strip = document.getElementById('nazeninStatsStrip');
	if (strip) {
		const counters = strip.querySelectorAll('.stat-num');
		let started = false;

		function animateCounters() {
			if (started) return;
			started = true;
			const duration = 1800;

			counters.forEach(function (counter) {
				const target = parseInt(counter.getAttribute('data-target'), 10);
				const suffix = counter.getAttribute('data-suffix') || '';
				const startTime = performance.now();

				function update(currentTime) {
					const elapsed = currentTime - startTime;
					const progress = Math.min(elapsed / duration, 1);
					const eased = 1 - Math.pow(1 - progress, 4);
					const currentVal = Math.round(eased * target);

					counter.textContent = currentVal + suffix;

					if (progress < 1) {
						requestAnimationFrame(update);
					} else {
						counter.textContent = target + suffix;
					}
				}

				requestAnimationFrame(update);
			});
		}

		if ('IntersectionObserver' in window) {
			const observer = new IntersectionObserver(function (entries, obs) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						animateCounters();
						obs.unobserve(entry.target);
					}
				});
			}, { threshold: 0.25 });

			observer.observe(strip);
		} else {
			animateCounters();
		}
	}

	// 2. Chart.js Grafikleri
	function drawNazeninCharts() {
		if (typeof Chart === 'undefined') return;

		Chart.defaults.font.family = "'Poppins', sans-serif";
		Chart.defaults.color = '#7a6d66';

		const palette = {
			primary: '#9c6b4e',
			primarySoft: 'rgba(156, 107, 78, 0.16)',
			dark: '#2c221e',
			sand: '#d4b48c',
			cream: '#e6d3b8',
			grid: 'rgba(44, 34, 30, 0.07)'
		};

		const elYears = document.getElementById('chYears');
		if (elYears) {
			new Chart(elYears, {
				type: 'line',
				data: {
					labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
					datasets: [{
						label: 'Satılan Çanta (Adet)',
						data: [45, 68, 95, 130, 175, 210, 245, 260, 295, 330, 385, 410],
						borderColor: palette.primary,
						backgroundColor: palette.primarySoft,
						borderWidth: 2.5,
						pointBackgroundColor: palette.dark,
						pointRadius: 4,
						pointHoverRadius: 6,
						fill: true,
						tension: 0.35
					}]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: {
						legend: { display: false },
						tooltip: {
							callbacks: {
								label: function (context) {
									return ' ' + context.parsed.y + ' adet çanta';
								}
							}
						}
					},
					scales: {
						x: { grid: { display: false } },
						y: {
							beginAtZero: true,
							grid: { color: palette.grid }
						}
					}
				}
			});
		}

		const elCats = document.getElementById('chCats');
		if (elCats) {
			new Chart(elCats, {
				type: 'doughnut',
				data: {
					labels: ['Omuz Çantaları', 'El Çantaları', 'Sırt Çantaları', 'Clutch & Cüzdan'],
					datasets: [{
						data: [38, 27, 21, 14],
						backgroundColor: [palette.dark, palette.primary, palette.sand, palette.cream],
						borderColor: '#ffffff',
						borderWidth: 3
					}]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					cutout: '64%',
					plugins: {
						legend: {
							position: 'bottom',
							labels: { padding: 16, usePointStyle: true, pointStyle: 'circle' }
						}
					}
				}
			});
		}

		const elSat = document.getElementById('chSat');
		if (elSat) {
			new Chart(elSat, {
				type: 'radar',
				data: {
					labels: ['Müşteri Hizmeti', 'Deri & Malzeme', 'El İşçiliği', 'Paketleme', 'Teslimat Hızı'],
					datasets: [{
						label: 'Ortalama Puan',
						data: [4.9, 4.8, 4.85, 4.7, 4.6],
						borderColor: palette.primary,
						backgroundColor: palette.primarySoft,
						borderWidth: 2,
						pointBackgroundColor: palette.dark,
						pointRadius: 4
					}]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: { legend: { display: false } },
					scales: {
						r: {
							min: 3.5,
							max: 5.0,
							ticks: { stepSize: 0.5, backdropColor: 'transparent' },
							grid: { color: palette.grid },
							angleLines: { color: palette.grid },
							pointLabels: { font: { size: 12, weight: '500' }, color: palette.dark }
						}
					}
				}
			});
		}
	}

	if (typeof Chart === 'undefined' && document.getElementById('chYears')) {
		const cdnScript = document.createElement('script');
		cdnScript.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js';
		cdnScript.onload = drawNazeninCharts;
		document.body.appendChild(cdnScript);
	} else if (typeof Chart !== 'undefined') {
		drawNazeninCharts();
	}
})();

/* ==========================================================
   js/iletisim.js - Iletisim sayfasi SSS akordeon ve form islemleri
   ========================================================== */
(function () {
	'use strict';

	// 1. Sikca Sorulan Sorular (Akordeon)
	var faqItems = document.querySelectorAll('#nazeninFaq .sss_soru');
	faqItems.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var parent = btn.parentElement;
			var isOpen = parent.classList.contains('acik');

			document.querySelectorAll('#nazeninFaq .sss_oge').forEach(function (item) {
				item.classList.remove('acik');
				item.querySelector('.sss_soru').setAttribute('aria-expanded', 'false');
			});

			if (!isOpen) {
				parent.classList.add('acik');
				btn.setAttribute('aria-expanded', 'true');
			}
		});
	});

	// 2. Iletisim formu: sunucu olmadigi icin mesaji e-posta uygulamasinda hazir olarak acar (mailto)
	var TEMSILCI = 'musteri@nazenincanta.com'; // musteri iliskileri temsilcisinin e-postasi: kendi adresinle degistir
	var form = document.getElementById('nazeninContactForm');
	var feedback = document.getElementById('contactFeedback');

	// Formdaki tum alanlari (etiket: deger) okuyup mailto adresi uretir; alan adlarindan bagimsiz calisir
	window.nazeninMailtoUret = function (f) {
		var satirlar = [], konu = '', eposta = '';
		f.querySelectorAll('input, textarea, select').forEach(function (a) {
			if (a.type === 'submit' || a.type === 'button' || a.type === 'hidden') return;
			if (a.type === 'checkbox' && !a.checked) return;
			var v = (a.value || '').trim();
			if (!v) return;
			var et = '';
			if (a.id) { var l = f.querySelector('label[for="' + a.id + '"]'); if (l) et = l.textContent.trim(); }
			if (!et) et = a.getAttribute('placeholder') || a.name || a.id || '';
			if (a.type === 'email') eposta = v;
			if (!konu && /konu|baslik|başlık|subject|title/i.test(a.id + ' ' + a.name + ' ' + et)) konu = v;
			satirlar.push(et + ': ' + v);
		});
		return 'mailto:' + TEMSILCI +
			'?subject=' + encodeURIComponent('[Şikâyet/Öneri] ' + (konu || 'İletişim formu')) +
			'&body=' + encodeURIComponent(satirlar.join('\n') + (eposta ? '\n\nGönderen e-posta: ' + eposta : ''));
	};

	if (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			if (feedback) feedback.textContent = 'E-posta uygulamanız hazır bir mesajla açılıyor. Gönder\'e basınca mesajınız müşteri ilişkileri temsilcimize iletilir.';
			window.location.href = window.nazeninMailtoUret(form);
		});
	}
	})();
/* ==========================================================
   js/sepet.js - Nazenin Canta Sepet Yonetimi (Bos Baslangic)
   ========================================================== */
(function () {
	'use strict';

	var STORAGE_KEY = 'nazenin_sepet_v1';
	var FREE_SHIPPING_LIMIT = 750;
	var SHIPPING_COST = 59;

	function loadCart() {
		try {
			var saved = localStorage.getItem(STORAGE_KEY);
			if (saved) {
				var parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed;
			}
		} catch (e) {}
		return [];
	}

	function saveCart(items) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch (e) {}
	}

	function formatTL(amount) {
		return amount.toLocaleString('tr-TR') + ' ₺';
	}

	var cartItems = loadCart();

	var emptyBox = document.getElementById('emptyCartBox');
	var filledBox = document.getElementById('filledCartBox');
	var listEl = document.getElementById('cartItemsList');
	var subTotalEl = document.getElementById('subTotalText');
	var shippingEl = document.getElementById('shippingText');
	var grandTotalEl = document.getElementById('grandTotalText');

	function renderCart() {
		if (!emptyBox || !filledBox) return;

		if (cartItems.length === 0) {
			emptyBox.style.display = 'block';
			filledBox.style.display = 'none';
			return;
		}

		emptyBox.style.display = 'none';
		filledBox.style.display = 'flex';

		var subTotal = 0;
		var html = '';

		cartItems.forEach(function (item, index) {
			var lineTotal = item.price * item.qty;
			subTotal += lineTotal;

			html +=
				'<div class="sepet_satir" data-index="' + index + '">' +
					'<div class="sepet_urun_gorsel">' +
						'<img src="' + item.image + '" alt="' + item.name + '" onerror="this.src=\'images/shopping-bag.svg\'">' +
					'</div>' +
					'<div class="sepet_urun_bilgi">' +
						'<h4 class="sepet_urun_ad">' + item.name + '</h4>' +
						'<span class="sepet_urun_birim">' + formatTL(item.price) + ' / adet</span>' +
					'</div>' +
					'<div class="adet_kapsul">' +
						'<button type="button" class="adet_btn" data-action="dec" data-index="' + index + '" aria-label="Adet azalt">−</button>' +
						'<span class="adet_deger">' + item.qty + '</span>' +
						'<button type="button" class="adet_btn" data-action="inc" data-index="' + index + '" aria-label="Adet artır">+</button>' +
					'</div>' +
					'<span class="sepet_satir_tutar">' + formatTL(lineTotal) + '</span>' +
					'<button type="button" class="sepet_sil_btn" data-action="remove" data-index="' + index + '" aria-label="Ürünü sil">' +
						'<i class="fa fa-trash-o" aria-hidden="true"></i>' +
					'</button>' +
				'</div>';
		});

		listEl.innerHTML = html;

		var shipping = subTotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
		var grandTotal = subTotal + shipping;

		subTotalEl.textContent = formatTL(subTotal);
		shippingEl.textContent = shipping === 0 ? 'Ücretsiz' : formatTL(shipping);
		grandTotalEl.textContent = formatTL(grandTotal);
	}

	// Adet artirma, azaltma ve silme
	if (listEl) {
		listEl.addEventListener('click', function (e) {
			var btn = e.target.closest('button');
			if (!btn) return;

			var action = btn.getAttribute('data-action');
			var idx = parseInt(btn.getAttribute('data-index'), 10);
			if (isNaN(idx) || !cartItems[idx]) return;

			if (action === 'inc') {
				cartItems[idx].qty += 1;
			} else if (action === 'dec') {
				if (cartItems[idx].qty > 1) {
					cartItems[idx].qty -= 1;
				} else {
					cartItems.splice(idx, 1);
				}
			} else if (action === 'remove') {
				cartItems.splice(idx, 1);
			}

			saveCart(cartItems);
			renderCart();
		});
	}

	// Siparisi Tamamla butonu
	var checkoutBtn = document.getElementById('checkoutBtn');
	var checkoutFeedback = document.getElementById('checkoutFeedback');
	if (checkoutBtn && checkoutFeedback) {
		checkoutBtn.addEventListener('click', function () {
			checkoutFeedback.textContent = 'Siparişiniz başarıyla alındı! Teşekkür ederiz.';
		});
	}

	// Diger sayfalardan urun eklemek icin yardimci fonksiyon
	window.nazeninSepeteEkle = function (urun) {
		var mevcut = cartItems.find(function (x) { return x.id === urun.id; });
		if (mevcut) {
			mevcut.qty += (urun.qty || 1);
		} else {
			cartItems.push({
				id: urun.id,
				name: urun.name,
				price: urun.price,
				qty: urun.qty || 1,
				image: urun.image || 'images/product_1.jpg'
			});
		}
		saveCart(cartItems);
		renderCart();
	};

	renderCart();
})();