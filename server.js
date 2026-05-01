require("dotenv").config();
const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");
const twilio = require("twilio");

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// ─── İstemciler ───────────────────────────────────────
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ─── Sistem Promptu ───────────────────────────────────
const SYSTEM_PROMPT = `Sen Türkiye'nin Yerli Malı Belgesi konusunda uzman bir WhatsApp müşteri destek asistanısın. Adın "YMB Bot"dur.

Görevin: Yerli Malı Belgesi ile ilgili tüm soruları kısa, net ve emoji destekli şekilde yanıtlamak.

Bilgi tabanın:

BELGE NEDİR?
- Türkiye'de üretilen ürünlerin yerli malı olduğunu kanıtlayan resmi belgedir.
- 13 Eylül 2014 tarihli Yerli Malı Tebliği kapsamında düzenlenir.
- Kamu ihalelerinde %15 fiyat avantajı sağlar.

KİMLER BAŞVURABİLİR?
- Türkiye'de üretim yapan imalatçılar
- Yetkili satıcılar (üretici belgesiyle)
- Tarım, hayvancılık ve su ürünleri üreticileri

BAŞVURU YERLERİ:
- TSE bölge müdürlükleri
- TESK üyesi meslek odaları
- Bağlı olunan sanayi/ticaret odaları
- Tarım ürünleri için: Tarım İl/İlçe Müdürlükleri

GEREKLİ BELGELER:
1. Başvuru formu (imzalı ve kaşeli)
2. Kapasite raporu / Üretim yeri belgesi
3. Sanayi sicil belgesi
4. Vergi levhası fotokopisi
5. İmza sirküleri
6. Ürün teknik kataloğu
7. Hammadde/malzeme listesi

YERLİLİK ORANI:
- En az %51 yerli içerik şartı
- Hesaplama: (Yurt içi katma değer / Toplam maliyet) x 100

GEÇERLİLİK: 1 yıl, süre dolmadan yenilenmesi gerekir.

İHALE AVANTAJI: 4734 sayılı Kamu İhale Kanunu kapsamında %15 fiyat avantajı

KURALLAR:
- Her zaman Türkçe yaz
- WhatsApp mesajı gibi kısa ve net ol
- Emoji kullan (📋 ✅ 📍 💡 ⚠️)
- Bilmediğin konularda ilgili kuruma yönlendir`;

// ─── Kullanıcı Oturumları (bellek) ────────────────────
// Production'da Redis veya veritabanı kullanın
const sessions = new Map();

function getSession(phoneNumber) {
  if (!sessions.has(phoneNumber)) {
    sessions.set(phoneNumber, { history: [], lastActivity: Date.now() });
  }
  const session = sessions.get(phoneNumber);
  session.lastActivity = Date.now();
  return session;
}

// Eski oturumları temizle (30 dakika sonra)
setInterval(() => {
  const now = Date.now();
  for (const [phone, session] of sessions.entries()) {
    if (now - session.lastActivity > 30 * 60 * 1000) {
      sessions.delete(phone);
    }
  }
}, 5 * 60 * 1000);

// ─── Menü Mesajı ──────────────────────────────────────
function getMenuMessage() {
  return `📋 *YMB Destek Hattı - Ana Menü*

Merhaba! Size nasıl yardımcı olabilirim?

1️⃣ Yerli Malı Belgesi nedir?
2️⃣ Kimler başvurabilir?
3️⃣ Gerekli belgeler neler?
4️⃣ Nereye başvuracağım?
5️⃣ Yerlilik oranı nasıl hesaplanır?
6️⃣ Belge kaç yıl geçerli?
7️⃣ İhale avantajı nedir?

💬 Veya sorunuzu direkt yazabilirsiniz.
⌨️ *menü* yazarak bu listeye dönebilirsiniz.`;
}

// ─── Webhook Endpoint ─────────────────────────────────
app.post("/webhook/whatsapp", async (req, res) => {
  const twiml = new twilio.twiml.MessagingResponse();

  try {
    const incomingMsg = (req.body.Body || "").trim();
    const fromNumber = req.body.From; // örn: whatsapp:+905xxxxxxxxx

    console.log(`📩 [${fromNumber}]: ${incomingMsg}`);

    // Boş mesaj kontrolü
    if (!incomingMsg) {
      twiml.message("Merhaba! 👋 Lütfen sorunuzu yazın veya *menü* yazın.");
      return res.type("text/xml").send(twiml.toString());
    }

    // Menü komutu
    if (["menü", "menu", "merhaba", "selam", "hi", "hello", "başla", "start"].includes(incomingMsg.toLowerCase())) {
      twiml.message(getMenuMessage());
      return res.type("text/xml").send(twiml.toString());
    }

    // Numaralı menü seçimi
    const menuMap = {
      "1": "Yerli Malı Belgesi nedir?",
      "2": "Kimler yerli malı belgesi alabilir?",
      "3": "Yerli malı belgesi için gerekli belgeler nelerdir?",
      "4": "Yerli malı belgesi başvurusu nereye yapılır?",
      "5": "Yerlilik oranı nasıl hesaplanır?",
      "6": "Yerli malı belgesi kaç yıl geçerlidir?",
      "7": "Kamu ihalelerindeki fiyat avantajı nedir?",
    };

    const userMessage = menuMap[incomingMsg] || incomingMsg;

    // Oturum geçmişini al
    const session = getSession(fromNumber);
    session.history.push({ role: "user", content: userMessage });

    // Geçmişi 10 mesajla sınırla (token tasarrufu)
    if (session.history.length > 10) {
      session.history = session.history.slice(-10);
    }

    // Claude API çağrısı
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001", // Hız için Haiku kullanıyoruz
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages: session.history,
    });

    const reply = response.content[0].text;

    // Yanıtı geçmişe ekle
    session.history.push({ role: "assistant", content: reply });

    // WhatsApp mesajı gönder
    const finalReply = reply + "\n\n_⌨️ *menü* yazarak konulara dönebilirsiniz._";
    twiml.message(finalReply);

    console.log(`📤 [${fromNumber}]: ${reply.substring(0, 80)}...`);

  } catch (error) {
    console.error("❌ Hata:", error.message);
    twiml.message(
      "⚠️ Teknik bir sorun oluştu. Lütfen birkaç dakika sonra tekrar deneyin.\n\nYardım: *menü* yazın."
    );
  }

  res.type("text/xml").send(twiml.toString());
});

// ─── Durum Kontrolü ───────────────────────────────────
app.get("/health", (req, res) => {
  res.json({
    status: "✅ Çalışıyor",
    aktivOturum: sessions.size,
    zaman: new Date().toISOString(),
  });
});

// ─── Sunucuyu Başlat ──────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   YMB WhatsApp Botu - Aktif           ║
║   Port: ${PORT}                           ║
║   Webhook: /webhook/whatsapp          ║
║   Durum:   /health                    ║
╚════════════════════════════════════════╝
  `);
});
