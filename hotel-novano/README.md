# Hotel Novano — web sitesi

Sultanahmet'teki 18 odalı Hotel Novano için çok dilli (TR · EN · DE · RU) web sitesi.

| Teslim | Dosya |
|---|---|
| Müşteriye gösterilecek tek dosyalık demo | `demo/hotel-novano-demo.html` (çift tıklayınca açılır, internet gerekmez; harita hariç) |
| Hostinge yüklenecek site | `dist/` klasörünün **içeriği** → sunucunun `public_html/` klasörüne |
| Eski site analizi, 301 listesi, sayfa haritası | `docs/1-mevcut-site-analizi-ve-yonlendirmeler.md` |
| Otelden istenecekler | `docs/2-otelden-istenecekler.md` |

## Görsel fikir
"Taş, meşale ışığı ve İznik mavisi". Kireçtaşı tonlu kâğıt zemin, Cormorant Garamond başlıklar, Manrope gövde metni. Çerçeveli (paspartulu) büyük fotoğraflar, masaüstünde sağ kenarda dikey "Rezervasyon / WhatsApp" sekmeleri, tam ekran menü. Mobilde altta sabit Ara · WhatsApp · Rezervasyon çubuğu.

İmza animasyonu: kahvaltı salonunun gerçek fotoğrafı ışıklı derzlerle taş bloklara ayrılıp açılır. Ardından meşale ışığında, Bizans almaşık örgüsü taş-tuğla kemerlerin altından yürünür ve tünelin sonunda Ayasofya görünür. Animasyon three.js ile gerçek 3B olarak çizilir. Taş dokuları kodla üretildiği için indirilecek doku dosyası yoktur.
- Ekran yoğunluğuna göre (en fazla 2×) keskin çizilir, yavaş cihazda çözünürlüğü kendiliğinden düşürür.
- Son kare, ana sayfa görselinin kadrajıyla birebir eşleşir ve geçiş kesintisiz olur.
- "Geç" butonu ve Esc tuşuyla atlanabilir, oturum başına bir kez oynar, "Tünelden yeniden geç" ile tekrar izlenir.
- Donanım hızlandırması olmayan cihazlarda ve "hareketi azalt" ayarında kısa bir fotoğraf geçişi oynar.

## Güncelleme
```bash
cd hotel-novano
npm install
node build.mjs          # dist/ ve demo/ yeniden üretilir
```
- Metinler: `src/content/tr.js`, `en.js`, `de.js`, `ru.js`
- Otel bilgileri, odalar, mesafeler, rezervasyon motoru adresi: `src/content/site.js`
- Tasarım: `src/styles.css` · Sayfa şablonları: `src/templates.js` · Etkileşim: `src/app.js` · Tünel: `src/tunnel.js`
- Yeni fotoğraf: `src/img/` içine `ad.webp` + `ad-sm.webp` (560 px) koyun, `src/img/meta.json` içine boyutunu yazın.

## Ölçümler (gzip açık sunucuda, Lighthouse mobil)
- Ana sayfa: Performans 90–93, Erişilebilirlik 100, En iyi uygulamalar 100, SEO 100
- İç sayfalar: Performans 95–99, Erişilebilirlik 100, SEO 100
- Yatay taşma yok (390 px ve 1440 px), konsol hatası yok.

## Gizlilik
Site hiçbir veri saklamaz, çerez ve analiz aracı kullanmaz, yazı tiplerini kendi sunucusundan yükler. Rezervasyon formu WhatsApp/e-posta mesajı hazırlar, mesajı misafirin kendi uygulaması gönderir. Google haritası yalnızca tıklanınca yüklenir.
