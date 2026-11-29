// Otelin değişmeyen bilgileri. Bilinmeyen bilgi UYDURULMAZ: null bırakılır, otelden istenir.
export const SITE = {
  name: 'Hotel Novano',
  domain: 'https://hotelnovano.com',
  phone: '+90 212 517 06 60',
  phoneHref: 'tel:+902125170660',
  wa: '902125170660',
  email: 'info@hotelnovano.com',
  street: 'Akbıyık Caddesi No:74',
  district: 'Sultanahmet',
  county: 'Fatih',
  city: 'İstanbul',
  country: 'TR',
  roomCount: 18,
  renovated: 2010,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Novano%2C%20Ak%C4%B1y%C4%B1k%20Caddesi%2074%2C%20Sultanahmet%2C%20%C4%B0stanbul',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.9528301795767!2d28.97644527551377!3d41.00440561966421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9bd23e33b79%3A0x9c1f62dd62db2226!2sHotel%20Novano!5e0!3m2!1sen!2str!4v1744033504036!5m2!1sen!2str',
  tripadvisor: 'https://www.tripadvisor.com/Hotel_Review-g293974-d1830548-Reviews-Hotel_Novano-Istanbul.html',
  // Canlı rezervasyon motoru (ör. Elektraweb) bağlanınca adresi buraya yazın; buton otomatik görünür.
  bookingEngineUrl: null,
  // Otel tarafından teyit edilecek bilgiler (null = sitede genel ifade kullanılır)
  checkIn: null,
  checkOut: null,
  legalName: null,
};

// Odalar: kapasite ve yatak bilgisi eski sitedeki oda adları ve fotoğraflardan alındı.
// "confirm: true" olanlar otelden teyit edilecek.
export const ROOMS = [
  { id: 'french',  cap: 2, beds: [['double', 1]], imgs: [3,1,2,6,4,5,7].map(i => `french-${i}`) },
  { id: 'twin',    cap: 2, beds: [['single', 2]], imgs: [1,2,3,4,5,6].map(i => `twin-${i}`) },
  { id: 'triple',  cap: 3, beds: [['single', 3]], imgs: [1,2,3,4,5].map(i => `triple-${i}`), confirm: true },
  { id: 'economy', cap: 2, beds: [['double', 1]], imgs: [1,2,3,4].map(i => `economy-${i}`), confirm: true },
  { id: 'single',  cap: 1, beds: [['single', 1]], imgs: [] },
];

// Eski sitede tüm oda sayfalarında listelenen olanaklar
export const AMENITIES = ['wifi', 'ac', 'tv', 'safe', 'dryer', 'blackout', 'phone', 'shower', 'toiletries', 'towels', 'slippers', 'wardrobe', 'power', 'nosmoking'];
// Eski sitede listelenen otel hizmetleri
export const SERVICES = ['reception', 'concierge', 'cleaning', 'luggage', 'wakeup', 'exchange', 'transfer', 'laundry', 'roomservice', 'parking'];

// Mesafeler: eski sitenin "Location" sayfasından (metre)
export const DISTANCES = [
  ['hagia', 400], ['bluemosque', 400], ['cistern', 400], ['hippodrome', 400],
  ['theodosius', 500], ['topkapi', 1000], ['grandbazaar', 1300], ['spicebazaar', 1600],
  ['galata', 2600], ['taksim', 4500], ['ist', 42000], ['saw', 45000],
];

export const LANGS = ['tr', 'en', 'de', 'ru'];
export const DEFAULT_LANG = 'en';

export const SLUGS = {
  tr: { home: '', rooms: 'odalar', location: 'konum-ulasim', concierge: 'konsiyerj', info: 'bilmeniz-gerekenler', gallery: 'galeri', contact: 'rezervasyon-iletisim', privacy: 'kvkk-gizlilik',
        room: { french: 'fransiz-yatakli-oda', twin: 'iki-yatakli-oda', triple: 'uc-kisilik-oda', economy: 'ekonomik-oda', single: 'tek-kisilik-oda' } },
  en: { home: '', rooms: 'rooms', location: 'location', concierge: 'concierge', info: 'good-to-know', gallery: 'gallery', contact: 'booking-contact', privacy: 'privacy',
        room: { french: 'french-bed-room', twin: 'twin-room', triple: 'triple-room', economy: 'economy-room', single: 'single-room' } },
  de: { home: '', rooms: 'zimmer', location: 'lage-anreise', concierge: 'concierge', info: 'gut-zu-wissen', gallery: 'galerie', contact: 'buchung-kontakt', privacy: 'datenschutz',
        room: { french: 'doppelzimmer-franzoesisches-bett', twin: 'zweibettzimmer', triple: 'dreibettzimmer', economy: 'economy-zimmer', single: 'einzelzimmer' } },
  ru: { home: '', rooms: 'nomera', location: 'raspolozhenie', concierge: 'konsierzh', info: 'polezno-znat', gallery: 'galereya', contact: 'bronirovanie', privacy: 'konfidencialnost',
        room: { french: 'nomer-s-francuzskoj-krovatyu', twin: 'dvuhmestnyj-twin', triple: 'trehmestnyj-nomer', economy: 'ekonom-nomer', single: 'odnomestnyj-nomer' } },
};

export const PAGES = ['home', 'rooms', 'location', 'concierge', 'info', 'gallery', 'contact', 'privacy'];

// Galeri grupları
export const GALLERY = {
  hotel: ['facade', 'facade-2', 'terrace', 'terrace-2', 'entrance', 'stairs', 'night-facade'],
  breakfast: ['breakfast', 'breakfast-2', 'breakfast-3'],
};

// Ayasofya fotoğrafı: Wikimedia Commons, "Œil de verre", CC BY-SA 4.0
export const CREDITS = {
  hagia: { author: 'Œil de verre', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Hagia-Sofia-2009-08-13-evening.jpg' },
};

// Cep Türkçesi: [Türkçe, Latin okunuş, Kiril okunuş] — anlamları dil dosyalarındaki `phrases` dizisinde
export const PHRASES = [
  ['Merhaba', 'mer-ha-BA', 'мерхаба'],
  ['Günaydın', 'gün-ay-DUN', 'гюнайдын'],
  ['Teşekkür ederim', 'te-shek-KÜR e-de-RIM', 'тешеккюр эдерим'],
  ['Lütfen', 'LÜT-fen', 'лютфен'],
  ['Evet / Hayır', 'e-VET / HA-yur', 'эвет / хайыр'],
  ['Ne kadar?', 'ne ka-DAR', 'не кадар?'],
  ['Hesap, lütfen', 'he-SAP, LÜT-fen', 'хесап, лютфен'],
  ['Tuvalet nerede?', 'tu-va-LET NE-re-de', 'туалет нереде?'],
  ['Affedersiniz', 'af-fe-DER-si-niz', 'аффедерсиниз'],
  ['Afiyet olsun', 'a-fi-YET ol-SUN', 'афиет олсун'],
];
