# Hotel Novano — Otelden istenecekler

Sitede hiçbir bilgi uydurulmadı. Aşağıdakiler gelene kadar sitede genel ve doğru ifadeler kullanılıyor ("saatler rezervasyon onayınızda yazılıdır" gibi). Bilgiler geldiğinde birkaç dakikada eklenir.

## A. Zorunlu (yayından önce)

1. **Şirket unvanı ve vergi bilgisi** — KVKK aydınlatma metninde "veri sorumlusu" olarak yazılacak. Şu an metinde `[Şirket unvanı — otel tarafından iletilecek]` yer tutucusu var.
2. **Fotoğrafların kullanım izni** — Eski sitedeki oda, cephe ve kahvaltı salonu fotoğraflarının ve gece videosunun otele ait olduğuna ya da kullanım hakkı bulunduğuna dair yazılı onay (bir e-posta yeterli). Fotoğrafçı adı varsa atıf için.
3. **Orijinal (büyük) fotoğraflar** — Eski sitedeki en büyük boyut 1024 px. Telefonda ve büyük ekranda net görünmesi için kameradan çıkan orijinal dosyalar (tercihen 2500 px ve üstü).
4. **Tek kişilik oda fotoğrafları** — Eski sitedeki dosyalar bozuk; bu odanın hiç fotoğrafı yok. Şu an sitede "fotoğraflar hazırlanıyor" yazıyor.
5. **Giriş ve çıkış saatleri** (ör. 14:00 / 12:00).
6. **Kahvaltı** — Servis saatleri, fiyata dahil mi, açık büfe mi?

## B. Teyit edilecekler

7. **"Seaview / Premium Seaview" fotoğrafları** — Eski sitede üç kişilik ve ekonomik oda sayfalarında görünen, koyu parkeli modern odalar Novano'ya mı ait? Dekor diğer odalarla uyuşmuyor ve sayfada "Frame Galata Hotel" adı geçiyor. Novano'ya ait değilse kullanılmamalı (şu an kullanılmıyor).
8. **Oda başına kapasite ve yatak tipi** — Özellikle: Üç kişilik oda = 3 tek kişilik yatak mı? Ekonomik oda = 1 çift kişilik yatak, en fazla 2 kişi mi? Hangi odalarda ilave yatak/bebek yatağı mümkün?
9. **Her oda tipinden kaç oda var** (toplam 18) ve oda büyüklükleri (m²).
10. **Asansör var mı?** Avrupalı misafirler için önemli bir bilgi.
11. **Sultanahmet tramvay durağına yürüme süresi** — Eski sitede "50 metre" yazıyor; bu, adresle uyuşmuyor. Gerçek mesafe nedir?
12. **Yıldız sınıfı** — Eski sitede "four star" yazıyor. Belgeli ise sitede ve Google verisinde gösterilebilir.
13. **Ödeme yöntemleri** (nakit, kart, hangi kartlar, ön ödeme) ve **iptal koşulları**.
14. **Havalimanı transferi** — Otel mi sağlıyor, fiyat sabit mi? (Sitede "talep üzerine" yazıyor.)
15. **Doğrudan rezervasyon avantajı** — Otel, doğrudan rezervasyona indirim, ücretsiz transfer, erken giriş gibi somut bir ayrıcalık veriyor mu? Veriyorsa "Neden doğrudan bize yazmalısınız" bölümüne eklenir. Şu an yalnızca gerçek ve doğrulanabilir avantajlar yazılı.
16. **Evcil hayvan, çocuk, otopark** politikası.
17. **Sosyal medya hesapları** (Instagram, Facebook) ve Google Business profil bağlantısı.

## C. Rezervasyon motoru

18. **Kullanılacak motor ve bağlantı bilgisi** — Eski sitede `hotelnovano.rezervasyonal.com` kullanılıyor. Elektraweb veya başka bir firmaya geçilecekse:
    - Firmanın verdiği rezervasyon sayfası adresi (URL) veya "booking widget" kodu,
    - Tarih ve kişi sayısını adres üzerinden alıp almadığı (alıyorsa sitedeki form doğrudan motora bağlanır).
    - Bağlama: `src/content/site.js` dosyasında `bookingEngineUrl` satırına adres yazılır, `node build.mjs` çalıştırılır. "Hemen online rezervasyon" butonu tüm formlarda otomatik görünür. WhatsApp ve e-posta seçenekleri kalır.

## D. Teknik erişim

19. Alan adı ve hosting paneli erişimi (yalnızca dosya yükleme için; FTP veya cPanel).
20. Sunucunun Apache (`.htaccess` destekli) olup olmadığı. Nginx ise yönlendirme kuralları ona göre çevrilir.
21. Google Search Console erişimi (site haritasını göndermek ve eski adreslerin yeni sayfalara geçişini izlemek için).
