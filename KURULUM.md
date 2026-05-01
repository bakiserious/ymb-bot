# 📱 YMB WhatsApp Botu — Kurulum Rehberi
### Twilio + Claude (Anthropic) Entegrasyonu

---

## 🔧 Gereksinimler

| Araç | Nereden? |
|------|----------|
| Node.js 18+ | nodejs.org |
| Twilio hesabı | twilio.com |
| Anthropic API Key | console.anthropic.com |
| ngrok (test için) | ngrok.com |

---

## 📦 Adım 1 — Kurulum

```bash
# Projeyi kopyalayın
git clone https://github.com/sizin-repo/ymb-bot.git
cd ymb-bot

# Bağımlılıkları yükleyin
npm install

# .env dosyasını oluşturun
cp .env.example .env
```

`.env` dosyasını açın ve bilgilerinizi girin:

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx
PORT=3000
```

---

## 🔑 Adım 2 — Twilio Ayarları

### A) Twilio Sandbox Aktivasyonu (Test)
1. [Twilio Console](https://console.twilio.com) → Messaging → Try it out → Send a WhatsApp message
2. Sandbox numarasına WhatsApp'tan `join <kelime>` gönderin
3. Bağlantı onaylanacak

### B) Webhook URL Ayarı
1. Messaging → Settings → WhatsApp Sandbox Settings
2. "When a message comes in" alanına:
   ```
   https://SIZIN-DOMAIN.com/webhook/whatsapp
   ```
3. HTTP Method: `POST` seçin
4. Kaydedin ✅

---

## 🌍 Adım 3 — Sunucuyu Çalıştırın

### Geliştirme (Yerel Test)
```bash
# Sunucuyu başlatın
npm run dev

# Yeni terminal — ngrok ile dışarıya açın
ngrok http 3000
```

ngrok size şöyle bir URL verir:
```
https://abc123.ngrok.io
```

Twilio webhook'una şunu girin:
```
https://abc123.ngrok.io/webhook/whatsapp
```

### Production (Canlı)
```bash
# PM2 ile kalıcı çalıştırma
npm install -g pm2
pm2 start server.js --name ymb-bot
pm2 save
pm2 startup
```

---

## 💬 Adım 4 — Test Edin

WhatsApp'tan Twilio sandbox numarasına mesaj gönderin:

| Mesaj | Beklenen Yanıt |
|-------|---------------|
| `merhaba` | Ana menü |
| `1` | Belge nedir açıklaması |
| `3` | Gerekli belgeler listesi |
| `yerlilik oranı` | Hesaplama açıklaması |

---

## 🚀 Production'a Geçiş

Gerçek bir WhatsApp Business numarası için:

1. **Meta Business hesabı** açın → business.facebook.com
2. **WhatsApp Business API** başvurusu yapın
3. Twilio Console'da **Sender** ekleyin → onaylı numara
4. `.env` dosyasında `TWILIO_WHATSAPP_NUMBER` güncelleyin

---

## 📊 Durum Kontrolü

```bash
# API sağlık kontrolü
curl http://localhost:3000/health

# Yanıt:
# {"status":"✅ Çalışıyor","aktivOturum":0,"zaman":"2026-05-01T..."}
```

---

## 🛠️ Sorun Giderme

| Sorun | Çözüm |
|-------|-------|
| 401 Unauthorized | Twilio kimlik bilgilerini kontrol edin |
| Bot yanıt vermiyor | ngrok URL'ini Twilio'ya doğru girdiğinizden emin olun |
| Anthropic hatası | API key geçerliliğini kontrol edin |
| Geç yanıt | Model olarak `claude-haiku` kullanın (zaten ayarlı) |

---

## 📁 Proje Yapısı

```
ymb-whatsapp-bot/
├── server.js          ← Ana sunucu + webhook
├── package.json       ← Bağımlılıklar
├── .env               ← API anahtarları (git'e ekleme!)
├── .env.example       ← Örnek env şablonu
└── KURULUM.md         ← Bu dosya
```

---

> ⚠️ **Not:** `.env` dosyasını asla GitHub'a yüklemeyin. `.gitignore` dosyanıza ekleyin.
