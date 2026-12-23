/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'bridal-v2', name: 'Shringar Bridal Studio', bookWord: 'Book trial',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: '1st floor, Sample Heights, Shiv Mandir Road, Ambernath East', mapQuery: 'Shiv Mandir Road, Ambernath East',
  hours: {0: ['10:00','18:00'], 1: null, 2: ['11:00','20:00'], 3: ['11:00','20:00'], 4: ['11:00','20:00'], 5: ['11:00','20:00'], 6: ['11:00','20:00']},
  slotMins: 90,
  trial: 1500, perGuest: 1200, travel: 1500, comboOff: 10,   // comboOff: % off for 3 or more functions
  // day: days before (-) or after (+) the wedding
  functions: [
    {id: 'mehendi', name: 'Mehendi', price: 5000, look: 'Dewy skin, open waves and fresh flowers', day: -2},
    {id: 'haldi', name: 'Haldi', price: 3500, look: 'Light make-up that lasts through the haldi', day: -1},
    {id: 'sangeet', name: 'Sangeet', price: 7000, look: 'Shimmer eyes and hair that stays put', day: -1},
    {id: 'wedding', name: 'Wedding', price: 15000, look: 'Full bridal make-up, draping and jewellery', day: 0},
    {id: 'reception', name: 'Reception', price: 10000, look: 'A bold lip, new hairstyle and saree', day: 1}
  ],
  countdown: [[90, 'Make-up trial and skin check'], [60, 'First facial. Final look decided'], [30, 'Hair spa and colour'], [10, 'Last facial. No new products now'], [3, 'Waxing, manicure and pedicure'], [0, 'We arrive three hours before']]
};
