export default {
  code: 'en', locale: 'en_GB', name: 'English', short: 'EN',
  meta: {
    home: ['Hotel Novano — Boutique hotel in Sultanahmet, Istanbul', 'An 18-room boutique hotel on Akbıyık Caddesi, Sultanahmet. 400 m from Hagia Sophia and the Blue Mosque, breakfast under a stone vault, reception open 24/7. Book directly with the hotel.'],
    rooms: ['Rooms — Hotel Novano Sultanahmet', 'French bed, twin, triple, economy and single rooms at Hotel Novano in Sultanahmet. Photos, capacity, beds and amenities for every room.'],
    location: ['Location & getting here — Hotel Novano', 'Walking distances from Hotel Novano to Hagia Sophia, the Blue Mosque and Topkapı Palace, and how to reach us from IST and SAW airports or Taksim.'],
    concierge: ['Concierge: 1, 2 and 3-day Istanbul plans — Hotel Novano', 'Ready-made walking plans for the old city, practical tips and pocket Turkish from the team at Hotel Novano, Sultanahmet.'],
    info: ['Good to know before you stay — Hotel Novano', 'Check-in and check-out, breakfast, payment, airport transfer and hotel services at Hotel Novano, Sultanahmet.'],
    gallery: ['Gallery — Hotel Novano Sultanahmet', 'The façade on Akbıyık Caddesi, the stone-vaulted breakfast room and the rooms of Hotel Novano.'],
    contact: ['Book direct & contact — Hotel Novano', 'Send a booking request straight to Hotel Novano by WhatsApp or e-mail. Akbıyık Caddesi No:74, Sultanahmet, Istanbul. +90 212 517 06 60.'],
    privacy: ['Privacy notice — Hotel Novano', 'How Hotel Novano handles the personal data you share when you contact us.'],
  },
  nav: { home: 'Home', rooms: 'Rooms', location: 'Location', concierge: 'Concierge', info: 'Good to know', gallery: 'Gallery', contact: 'Book & contact', privacy: 'Privacy',
    menu: 'Menu', close: 'Close', book: 'Book', bookLong: 'Booking request', whatsapp: 'WhatsApp', call: 'Call', language: 'Language', skipToContent: 'Skip to content' },
  intro: { skip: 'Skip', replay: 'Walk the tunnel again', c1: 'Hotel Novano · the breakfast vault', c2: 'Beneath the old stone', c3: 'Hagia Sophia · 400 m' },
  hero: {
    kicker: 'Sultanahmet · Istanbul',
    title: 'Eighteen rooms<br>at the door of history',
    sub: 'A small hotel on Akbıyık Caddesi, a few minutes on foot from Hagia Sophia and the Blue Mosque. Breakfast under a stone vault; reception awake around the clock.',
    ctaRooms: 'Find your room', ctaWa: 'Ask on WhatsApp',
  },
  bar: { title: 'Plan your stay', check: 'Show rooms' },
  story: {
    kicker: 'The house',
    title: 'Morning coffee under a stone vault',
    p1: 'Hotel Novano was fully renovated in 2010. Ottoman details — carved headboards, İznik-blue textiles, kilim rugs — meet quiet, modern comfort in each of its eighteen rooms.',
    p2: 'Breakfast is served in the building’s stone-vaulted room. Step outside and you are on Akbıyık Caddesi, with its cafés and restaurants; Hagia Sophia, the Blue Mosque and the Basilica Cistern are all about 400 metres away.',
    caption: 'The breakfast room, under the original stone vault',
    facts: [['18', 'rooms'], ['400 m', 'to Hagia Sophia'], ['24/7', 'reception']],
  },
  rooms: {
    kicker: 'Rooms', title: 'Choose by who is travelling',
    lead: 'Five room types, all with free Wi-Fi, air conditioning, a safe and a private shower. Tell us how many you are and we show the rooms that fit.',
    filter: 'Guests', all: 'All',
    fit: 'Fits your group', combo: 'For 4 or more guests we suggest combining two rooms — write to us and we will arrange rooms close to each other.',
    view: 'View room', photos: 'photos', ask: 'Ask about this room', book: 'Request this room',
    descTitle: 'About the room', amenTitle: 'In the room', servTitle: 'Hotel services', noPhotos: 'New photos of this room are on their way. Ask us on WhatsApp and we will send you pictures right away.',
    otherRooms: 'Other rooms', pending: 'Details to be confirmed by the hotel',
    items: {
      french: { name: 'French Bed Room', short: 'One generous double bed for two.', desc: 'Our classic room for couples: a wide French double bed under a carved Ottoman headboard, İznik-blue bedspread and warm lamplight. Some rooms of this type have a French window with a small iron balcony onto the street.' },
      twin:   { name: 'Twin Room', short: 'Two single beds — ideal for friends or colleagues.', desc: 'Two separate single beds, a dressing table with mirror and a flat-screen TV. A practical, bright room for two people who prefer their own bed.' },
      triple: { name: 'Triple Room', short: 'Three single beds for families or three friends.', desc: 'Three single beds in a room under the roof, with a skylight, kilim rug and space for luggage. A good base for small families or three travellers.' },
      economy:{ name: 'Economy Room', short: 'Compact and complete, the best value.', desc: 'A compact room with a double bed and everything you need after a long day in the old city: shower, air conditioning, TV and an in-room safe.' },
      single: { name: 'Single Room', short: 'For the solo traveller.', desc: 'A quiet room with a single bed for one guest — all the comforts of the larger rooms, sized for one.' },
    },
    beds: { double: n => n === 1 ? '1 double bed' : `${n} double beds`, single: n => n === 1 ? '1 single bed' : `${n} single beds` },
    cap: n => n === 1 ? 'Up to 1 guest' : `Up to ${n} guests`,
  },
  amen: { wifi: 'Free high-speed Wi-Fi', ac: 'Air conditioning', tv: 'Satellite TV (USB)', safe: 'In-room safe', dryer: 'Hair dryer', blackout: 'Blackout curtains', phone: 'Telephone', shower: 'Private shower', toiletries: 'Shampoo & soap', towels: 'Fresh towels', slippers: 'Slippers', wardrobe: 'Wardrobe', power: '220 V sockets', nosmoking: 'Non-smoking' },
  serv: { reception: '24/7 reception', concierge: 'Concierge', cleaning: 'Daily housekeeping', luggage: 'Luggage storage', wakeup: 'Wake-up call', exchange: 'Currency exchange', transfer: 'Airport transfer (on request)', laundry: 'Laundry (extra charge)', roomservice: '24/7 room service (extra charge)', parking: 'Parking (extra charge)' },
  evening: { kicker: 'Akbıyık Caddesi', title: 'When the street lights up', p: 'In the evening the façade glows and the street fills with tables. Dinner is a few steps away — and so is your room.' },
  places: { hagia: 'Hagia Sophia', bluemosque: 'Blue Mosque', cistern: 'Basilica Cistern', hippodrome: 'Hippodrome', theodosius: 'Theodosius Cistern', topkapi: 'Topkapı Palace', grandbazaar: 'Grand Bazaar', spicebazaar: 'Spice Bazaar', galata: 'Galata Tower', taksim: 'Taksim Square', ist: 'Istanbul Airport (IST)', saw: 'Sabiha Gökçen Airport (SAW)' },
  location: {
    kicker: 'Location', title: 'Everything is within walking distance',
    lead: 'Akbıyık Caddesi No:74, Sultanahmet. The great monuments of the old city are a short walk away; the airports and Taksim are an easy ride.',
    walk: m => `≈ ${m} min walk`, ride: 'by tram or taxi', fly: 'by car',
    distTitle: 'From our door', routesTitle: 'Getting here',
    routes: [
      { from: 'Istanbul Airport (IST)', km: '42 km', options: [
        ['Transfer or taxi', 'About 45–75 minutes depending on traffic. We can book a transfer for you — send us your flight number on WhatsApp.'],
        ['Public transport', 'M11 metro to Gayrettepe → M2 metro to Yenikapı → Marmaray to Sirkeci → T1 tram to Sultanahmet. Allow about 1.5 hours.'] ] },
      { from: 'Sabiha Gökçen Airport (SAW)', km: '45 km', options: [
        ['Transfer or taxi', 'About 60–90 minutes, crossing the Bosphorus. Transfer on request.'],
        ['Public transport', 'M4 metro to Ayrılık Çeşmesi → Marmaray to Sirkeci → T1 tram to Sultanahmet. Allow about 1.5 hours.'] ] },
      { from: 'Taksim', km: '4.5 km', options: [
        ['Funicular + tram', 'F1 funicular from Taksim to Kabataş, then the T1 tram to Sultanahmet. About 30 minutes.'],
        ['Taxi', 'About 20–40 minutes depending on traffic.'] ] },
    ],
    lastStep: 'From Sultanahmet tram stop it is a short walk downhill past the Blue Mosque to Akbıyık Caddesi.',
    taxiBtn: 'Show the address to a taxi driver', taxiTitle: 'For your taxi driver', taxiSay: 'Lütfen beni bu adrese götürün:', taxiTr: 'Please take me to this address', taxiClose: 'Close',
    mapLoad: 'Load Google Map', mapNote: 'The map is loaded from Google only after you click — no cookies before that.', openMaps: 'Open in Google Maps',
  },
  concierge: {
    kicker: 'Concierge', title: 'Istanbul in one, two or three days',
    lead: 'Plans our reception team gives guests every day — built around walking from the hotel. Ask us at the desk or on WhatsApp and we will adjust them to your interests.',
    dayLabel: n => `Day ${n}`,
    days: [
      { title: 'Byzantium to the Ottomans, on foot', stops: [
        ['Hagia Sophia', 'Go early, when queues are shortest. Foreign visitors use a separate, ticketed entrance to the upper gallery.'],
        ['Blue Mosque', 'Free to visit outside prayer times. Shoulders and knees covered; scarves for women are provided.'],
        ['Hippodrome', 'The Egyptian obelisk and the Serpent Column, in the square between the two.'],
        ['Basilica Cistern', 'The 6th-century underground cistern with the Medusa heads.'],
        ['Evening on Akbıyık', 'Dinner on our own street, a few steps from the hotel.'] ] },
      { title: 'The palace and the Golden Horn', stops: [
        ['Topkapı Palace', 'Allow half a day; the Harem has a separate ticket. Closed on Tuesdays.'],
        ['Gülhane Park', 'A shaded walk downhill from the palace to the water.'],
        ['Spice Bazaar & Eminönü', 'Spices, Turkish delight and the fish-sandwich boats by the Galata Bridge.'],
        ['Bosphorus by ferry', 'Public Bosphorus tours leave from Eminönü — the most beautiful way to see the city.'],
        ['Galata at sunset', 'Cross the bridge to Karaköy and climb to Galata Tower.'] ] },
      { title: 'Bazaars and two continents', stops: [
        ['Grand Bazaar', 'One of the oldest covered markets in the world. Closed on Sundays.'],
        ['Süleymaniye Mosque', 'Sinan’s masterpiece, with a terrace over the Golden Horn.'],
        ['Ferry to Kadıköy', 'Twenty minutes across to Asia with your Istanbulkart; markets and cafés on arrival.'],
        ['Back at golden hour', 'Take the ferry back at sunset to see the old city’s skyline from the sea.'] ] },
    ],
    tipsTitle: 'Practical tips',
    tips: [
      ['Istanbulkart', 'One card for tram, metro, Marmaray and ferries. Buy and top it up at station machines; several people can use the same card.'],
      ['Visiting mosques', 'Cover shoulders and knees, women cover their hair, shoes come off. Mosques close to visitors during prayers — longer at Friday noon.'],
      ['Closing days', 'Topkapı Palace: Tuesday. Grand Bazaar: Sunday. Dolmabahçe Palace: Monday.'],
      ['Taxis', 'Make sure the meter is on, or use the BiTaksi app. Reception is happy to call a taxi for you.'],
      ['Money & tipping', 'The currency is the Turkish lira (TRY). Leaving around 5–10% in restaurants is customary. Currency exchange at reception.'],
      ['Emergencies', 'Dial 112 for ambulance, police or fire — and our reception is open 24/7.'],
    ],
    phrasesTitle: 'Pocket Turkish', phrasesLead: 'Ten words that open every door.',
  },
  phrases: ['Hello', 'Good morning', 'Thank you', 'Please', 'Yes / No', 'How much is it?', 'The bill, please', 'Where is the toilet?', 'Excuse me', 'Enjoy your meal'],
  info: {
    kicker: 'Good to know', title: 'Before you arrive',
    items: [
      ['Check-in & check-out', 'Times are stated in your booking confirmation. Arriving early or leaving late? Tell us beforehand — we arrange it whenever the room allows, and you can always leave your luggage at reception.'],
      ['Breakfast', 'Breakfast is served in our stone-vaulted breakfast room. Serving hours and whether breakfast is included in your rate are shown in your confirmation.'],
      ['Payment', 'Payment options and the cancellation policy are sent with your booking confirmation. Currency exchange is available at reception.'],
      ['Airport transfer', 'We arrange transfers from Istanbul Airport (IST) and Sabiha Gökçen (SAW) on request. Send your flight details on WhatsApp and we will confirm the price.'],
      ['Reception & services', 'Reception is open 24/7. Free Wi-Fi throughout, daily housekeeping, luggage storage, wake-up calls and concierge advice. Laundry, room service and parking for an extra charge.'],
      ['Smoking', 'All rooms are non-smoking.'],
    ],
  },
  direct: {
    kicker: 'Book direct', title: 'Why write to us directly',
    items: [
      ['You talk to the hotel', 'No call centre, no intermediary: the people who will welcome you answer your message.'],
      ['Requests settled in advance', 'Early arrival, a particular room, a birthday surprise — agreed before you travel, not hoped for.'],
      ['Transfer in the same message', 'Add your flight number and we arrange the airport transfer with your booking.'],
      ['A plan before you land', 'Our concierge sends walking routes and tips tailored to your days in the city.'],
    ],
  },
  booking: {
    title: 'Booking request', lead: 'Choose your dates and room. Your request goes straight to the hotel team, who reply with availability and price.',
    checkin: 'Arrival', checkout: 'Departure', adults: 'Adults', children: 'Children', room: 'Room', anyRoom: 'Let the hotel suggest', name: 'Your name', note: 'Message (optional)', notePh: 'Flight time, special requests…',
    nights: n => n === 1 ? '1 night' : `${n} nights`,
    sendWa: 'Send via WhatsApp', sendMail: 'Send by e-mail', engine: 'Book online now',
    errDates: 'Please choose an arrival date from today and a departure date after it.', errName: 'Please enter your name.',
    privacy: 'Your request is sent from your own WhatsApp or e-mail app; this website stores nothing. See our privacy notice.',
    noteNoRoom: 'For this number of guests no single room fits — we will suggest a combination.',
    msg: d => `Hello Hotel Novano,\nI would like to request a booking:\n• Arrival: ${d.checkin}\n• Departure: ${d.checkout} (${d.nights})\n• Guests: ${d.adults} adult(s)${d.children ? `, ${d.children} child(ren)` : ''}\n• Room: ${d.room}\n• Name: ${d.name}${d.note ? `\n• Note: ${d.note}` : ''}\nThank you!`,
    subject: 'Booking request',
  },
  wa: {
    title: 'Write to us on WhatsApp', lead: 'Choose a ready message or write your own. Reception answers 24/7.',
    chips: [
      ['Availability', 'Hello Hotel Novano, I would like to ask about availability for my dates: '],
      ['Airport transfer', 'Hello Hotel Novano, I would like to book an airport transfer. My flight: '],
      ['Early check-in / late check-out', 'Hello Hotel Novano, is early check-in or late check-out possible for my booking?'],
      ['Room photos', 'Hello Hotel Novano, could you send me more photos of the rooms?'],
      ['Other question', 'Hello Hotel Novano, '],
    ],
    roomMsg: name => `Hello Hotel Novano, I am interested in the ${name}. Is it available for my dates?`,
    open: 'Open WhatsApp',
  },
  contact: { kicker: 'Book & contact', title: 'Write to the hotel', lead: 'The quickest answer comes on WhatsApp. You can also call or e-mail — reception is open day and night.', address: 'Address', phone: 'Phone', email: 'E-mail', open: 'Reception', openVal: 'Open 24 hours, every day' },
  gallery: { kicker: 'Gallery', title: 'The house, the street, the rooms', hotel: 'The hotel', breakfast: 'Breakfast room', roomsT: 'Rooms', close: 'Close', prev: 'Previous', next: 'Next' },
  footer: { tagline: 'Boutique hotel in Sultanahmet, Istanbul', credit: 'Hagia Sophia photo', rights: 'All rights reserved.', reviews: 'Guest reviews on Tripadvisor' },
  privacyPage: {
    title: 'Privacy notice',
    body: `<p>This notice explains how personal data is processed when you contact Hotel Novano through this website. It is provided under the Turkish Personal Data Protection Law No. 6698 (KVKK); guests from the European Union may also exercise the rights granted by the GDPR.</p>
<h2>Data controller</h2><p>[Company name to be provided by the hotel], Akbıyık Caddesi No:74, Sultanahmet, Fatih / İstanbul — info@hotelnovano.com — +90 212 517 06 60.</p>
<h2>What this website collects</h2><p>Nothing is stored on this website. The booking form only prepares a message; it is sent from your own WhatsApp or e-mail application, and only if you choose to send it. The website uses no analytics and no advertising cookies. Fonts are hosted on our own server. The Google map loads only after you click on it; from that moment Google’s own privacy terms apply.</p>
<h2>Data we receive from you</h2><p>When you write to us: your name, contact details (phone number or e-mail), travel dates, number of guests and anything you include in your message.</p>
<h2>Why we process it</h2><p>To answer your request, to prepare and carry out your booking and stay, and to meet our legal obligations as an accommodation business (for example guest registration required by Turkish law). Legal bases: KVKK art. 5(2)(c) – establishment and performance of a contract, art. 5(2)(ç) – legal obligation, art. 5(2)(f) – legitimate interest.</p>
<h2>Transfers</h2><p>Messages sent via WhatsApp are carried by WhatsApp (Meta) and e-mails by our e-mail provider, whose servers may be located abroad. Data is shared with public authorities only where the law requires it.</p>
<h2>How long we keep it</h2><p>For as long as needed to answer your request and complete your stay, and afterwards for the periods required by law.</p>
<h2>Your rights</h2><p>Under article 11 of the KVKK you may ask whether your data is processed, request information, correction or deletion, object to processing and claim compensation for unlawful processing. Write to info@hotelnovano.com.</p>`,
  },
  common: { more: 'Read more', back: 'Back', allRooms: 'All rooms', seeAll: 'See all', from: 'From', km: 'km', minutes: 'min', guestsN: n => n === 1 ? '1 guest' : `${n} guests` },
};
