/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'branches-v2', name: 'Aaina Salons', bookWord: 'Book visit',
  phone: '+91 00000 00000', wa: '',
  address: 'Kalyan West, Kalyan East and Ambernath East', mapQuery: 'Ambernath East',
  hours: {0: ['09:00','21:00'], 1: ['10:00','21:00'], 2: ['10:00','21:00'], 3: ['10:00','21:00'], 4: ['10:00','21:00'], 5: ['10:00','21:00'], 6: ['09:00','21:00']},
  slotMins: 60,
  stations: ['Thane','Kalva','Mumbra','Diva','Kopar','Dombivli','Thakurli','Kalyan','Vithalwadi','Ulhasnagar','Ambernath','Badlapur'],
  // no: services this branch does not offer
  branches: [
    {id: 'kw', name: 'Kalyan West', at: 'Kalyan', address: 'Ground floor, Sample Mall, near Khadakpada Circle', walk: '10 minutes by auto from the station', phone: '+91 00000 00001', hours: {0: ['09:00','21:30'], 1: ['10:00','21:30'], 2: ['10:00','21:30'], 3: ['10:00','21:30'], 4: ['10:00','21:30'], 5: ['10:00','21:30'], 6: ['09:00','21:30']}, no: []},
    {id: 'ke', name: 'Kalyan East', at: 'Kalyan', address: 'Shop 11, Sample Nagar, Pune Link Road', walk: '5 minutes by auto from the station', phone: '+91 00000 00002', hours: {0: ['09:00','20:00'], 1: null, 2: ['10:00','20:30'], 3: ['10:00','20:30'], 4: ['10:00','20:30'], 5: ['10:00','20:30'], 6: ['09:00','20:30']}, no: ['Keratin treatment', 'Bridal make-up']},
    {id: 'am', name: 'Ambernath East', at: 'Ambernath', address: 'Shop 3, Sample Corner, Shiv Mandir Road', walk: '12 minutes on foot from the station', phone: '+91 00000 00003', hours: {0: ['09:00','21:00'], 1: ['10:00','21:00'], 2: null, 3: ['10:00','21:00'], 4: ['10:00','21:00'], 5: ['10:00','21:00'], 6: ['09:00','21:00']}, no: ['Keratin treatment']}
  ],
  menu: {
    'Hair': [['Haircut, men', 250, 30], ['Haircut, women', 550, 45], ['Hair spa', 1000, 60], ['Hair colour', 1200, 90, {from: true}], ['Keratin treatment', 4500, 180, {from: true}]],
    'Grooming and skin': [['Beard styling', 150, 20], ['Facial', 1100, 60], ['Manicure and pedicure', 950, 75]],
    'Occasions': [['Party make-up', 3000, 75], ['Bridal make-up', 14000, 180, {from: true}]]
  }
};
