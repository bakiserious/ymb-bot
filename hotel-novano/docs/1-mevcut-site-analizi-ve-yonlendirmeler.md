# Hotel Novano — Mevcut site analizi ve "eski sayfa → yeni yer" listesi

Analiz tarihi: 29 Kasım 2026 · Kaynak: https://hotelnovano.com (canlı site taranarak)

## 1. Mevcut sitenin sayfaları

| Eski adres | Başlık | İçerik özeti | Durum |
|---|---|---|---|
| `/` , `/index.html` | Hotel Novano – Unique Boutique class hotel… | Karşılama metni, oda listesi, hizmet ikonları, konum kartları, müsaitlik formu | Yalnızca İngilizce |
| `/about.html` | About Us | "Greetings From Istanbul" metni (2010 renovasyonu, Osmanlı + modern tasarım) | Dil bilgisi hataları var |
| `/services.html` | Our Services | Resepsiyon, Wi-Fi, günlük temizlik, kasa, konsiyerj, döviz, havalimanı taksisi | Stok fotoğraflar |
| `/location.html` | Our Location | 12 yere mesafe listesi + Ayasofya, Sultanahmet Camii, Topkapı tarih metinleri | Wikipedia benzeri uzun metin |
| `/contact.html` | Contact Us | Adres, telefon, e-posta | — |
| `/gallery.html` | Photo Gallery | 30 fotoğraf + 3 video | — |
| `/french-bed-room.html` | French Bed Room | Ortak oda metni + 21 olanak | Görsel: `room/french/1-7` |
| `/twin-bed-room.html` | Twin Bed Room | Aynı ortak metin | Görsel: `room/twin/1-6` |
| `/triple-room.html` | **Başlığı "Economic Room"** | Aynı ortak metin | ⚠ Başlık yanlış; 13 "premiumseaview" fotoğrafı |
| `/economic-room.html` | **Başlığı "Triple Room"** | Aynı ortak metin | ⚠ Başlık yanlış; 6 "seaview" fotoğrafı |
| `/single-room.html` | Single room | Aynı ortak metin | ⚠ 5 fotoğrafın hepsi sunucuda bozuk (0 bayt) |
| `/weather-detail.html` | — | Boş sayfa (0 bayt) | Kırık |

**Diğer bulgular**
- Sitenin tamamı tek dilli (İngilizce); Türkçe, Rusça, Almanca yok.
- Meta açıklamada "tramvay durağına 50 metre" yazıyor; adres ile çelişiyor, yeni sitede kullanılmadı (otelden teyit istenecek).
- Hakkımızda metninde "four star City Hotel" ifadesi var; yıldız sınıfı belgesi teyit edilmeden yeni sitede kullanılmadı.
- Rezervasyon butonu `https://hotelnovano.rezervasyonal.com/` adresine gidiyor (mevcut motor).
- Sayfaya gömülü bir Google Maps API anahtarı açıkta duruyor; yeni sitede API anahtarı kullanılmıyor.
- "Oda" sayfalarının hepsinde aynı açıklama metni var; yeni sitede her odaya ayrı metin yazıldı.

## 2. Fotoğraf envanteri ve kullanım kararı

| Klasör (eski site) | Adet / boyut | Ne gösteriyor | Yeni sitede |
|---|---|---|---|
| `gallery/b/1,2,3,4.jpeg` | 4 × 800×600 | Akbıyık Caddesi cephesi ve ön teras | ✅ Kullanıldı (galeri, iletişim) |
| `gallery/b/8,9,10.jpeg` | 3 × 800×600 | **Taş tonozlu kahvaltı salonu** | ✅ Tünel animasyonunun başlangıcı, "Otel" bölümü |
| `gallery/b/11.jpeg` | 800×600 | Giriş holü ve merdiven | ✅ Galeri |
| `about.jpg` | 512×768 | Giriş kapısı ve NOVANO tabelası | ✅ Galeri |
| `gallery/b/7.mp4` | 1280×720 video | Gece ışıklı cephe | ✅ "Sokak ışıklandığında" bölümü (8 sn, sessiz, döngü) |
| `room/french/1-7` | 7 × 1024×768 | Fransız yataklı oda | ✅ |
| `room/twin/1-6` | 6 × 1024×768 | İki yataklı oda | ✅ |
| `gallery/b/trp1-5` | 5 × 800×600 | Çatı katı, 3 tek yatak | ✅ Üç kişilik oda |
| `gallery/b/eko1-4` | 4 × 800×600 | Küçük çift kişilik oda | ✅ Ekonomik oda |
| `room/single/1-5` | — | **Dosyalar bozuk** | ❌ Tek kişilik oda için fotoğraf yok |
| `room/seaview/*`, `room/premiumseaview/*` | 19 foto | Koyu parke, modern, deniz/cami manzaralı odalar | ⛔ **Kullanılmadı.** Dekor Novano'nun diğer odalarıyla uyuşmuyor; başka bir otelden kalmış olabilir (sayfada "Frame Galata Hotel" alt metni de geçiyor). Otelden teyit istenecek. |
| `services/1-6.jpg` | stok | Zil, Wi-Fi, para, kasa… | ⛔ Stok görsel, hak sahipliği belirsiz |
| `lokasyon/*.jpg` | 15 foto | Ayasofya, Topkapı vb. | ⛔ Kaynağı belirsiz; yerine lisansı açık Ayasofya fotoğrafı kullanıldı |
| `logo-bb.jpg` | 862×390 | **Metalik NOVANO HOTEL tabelası** | ✅ Gerçek logo; yalnızca gri duvar arka planı temizlendi, harfler aynen korundu |

**Daha büyük orijinal arandı:** Sunucudaki en büyük sürümler yukarıdaki boyutlardır (en fazla 1024 px). Daha büyük hiçbir kopya bulunamadı; orijinaller otelden istenecek.

**Dış kaynaklı tek görsel:** Tünelin sonundaki ve ana sayfadaki Ayasofya fotoğrafı — Wikimedia Commons, "Hagia-Sofia-2009-08-13-evening.jpg", fotoğrafçı *Œil de verre*, lisans **CC BY-SA 4.0**. Sitenin alt bilgisinde atıf yazılıdır.

## 3. Eski sayfa → yeni yer (301 yönlendirme listesi)

Eski site İngilizce olduğu için eski adresler yeni sitenin **İngilizce** karşılığına yönlenir. Bu kurallar `dist/.htaccess` dosyasında hazırdır.

| Eski adres | Yeni adres (301) |
|---|---|
| `/index.html` | `/en/` |
| `/about.html` | `/en/` (ana sayfadaki "Otel" bölümü) |
| `/services.html` | `/en/good-to-know/` |
| `/location.html` | `/en/location/` |
| `/contact.html` | `/en/booking-contact/` |
| `/gallery.html` | `/en/gallery/` |
| `/weather-detail.html` | `/en/concierge/` |
| `/french-bed-room.html` | `/en/rooms/french-bed-room/` |
| `/twin-bed-room.html` | `/en/rooms/twin-room/` |
| `/triple-room.html` | `/en/rooms/triple-room/` |
| `/economic-room.html` | `/en/rooms/economy-room/` |
| `/single-room.html` | `/en/rooms/single-room/` |
| `/images/...` (eski görseller) | `/` |
| `http://` ve `www.` | `https://hotelnovano.com/...` |
| `/` (kök) | Tarayıcı diline göre `/tr/`, `/de/`, `/ru/` veya `/en/` (302, dil tercihi değişebileceği için kalıcı değil) |

## 4. Yeni sitenin sayfa haritası (her dil için)

| Sayfa | TR | EN | DE | RU |
|---|---|---|---|---|
| Ana sayfa | `/tr/` | `/en/` | `/de/` | `/ru/` |
| Odalar | `/tr/odalar/` | `/en/rooms/` | `/de/zimmer/` | `/ru/nomera/` |
| Fransız yataklı | `…/fransiz-yatakli-oda/` | `…/french-bed-room/` | `…/doppelzimmer-franzoesisches-bett/` | `…/nomer-s-francuzskoj-krovatyu/` |
| İki yataklı | `…/iki-yatakli-oda/` | `…/twin-room/` | `…/zweibettzimmer/` | `…/dvuhmestnyj-twin/` |
| Üç kişilik | `…/uc-kisilik-oda/` | `…/triple-room/` | `…/dreibettzimmer/` | `…/trehmestnyj-nomer/` |
| Ekonomik | `…/ekonomik-oda/` | `…/economy-room/` | `…/economy-zimmer/` | `…/ekonom-nomer/` |
| Tek kişilik | `…/tek-kisilik-oda/` | `…/single-room/` | `…/einzelzimmer/` | `…/odnomestnyj-nomer/` |
| Konum ve ulaşım | `/tr/konum-ulasim/` | `/en/location/` | `/de/lage-anreise/` | `/ru/raspolozhenie/` |
| Konsiyerj | `/tr/konsiyerj/` | `/en/concierge/` | `/de/concierge/` | `/ru/konsierzh/` |
| Bilmeniz gerekenler | `/tr/bilmeniz-gerekenler/` | `/en/good-to-know/` | `/de/gut-zu-wissen/` | `/ru/polezno-znat/` |
| Galeri | `/tr/galeri/` | `/en/gallery/` | `/de/galerie/` | `/ru/galereya/` |
| Rezervasyon ve iletişim | `/tr/rezervasyon-iletisim/` | `/en/booking-contact/` | `/de/buchung-kontakt/` | `/ru/bronirovanie/` |
| KVKK / gizlilik | `/tr/kvkk-gizlilik/` | `/en/privacy/` | `/de/datenschutz/` | `/ru/konfidencialnost/` |

Toplam 52 sayfa. Her sayfada `hreflang` dil eşleşmeleri, `canonical`, Open Graph etiketleri ve Google için yapılandırılmış veri (Hotel, oda sayfalarında HotelRoom, iç sayfalarda BreadcrumbList) vardır. Sahte puan veya yorum verisi **eklenmedi**.
