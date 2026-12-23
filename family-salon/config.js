/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678".
   Left empty, WhatsApp asks the visitor to choose a chat.
   hours: 0 = Sunday ... 6 = Saturday. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'family-v2', name: 'Kesh & Co. Salon', bookWord: 'Book now',
  phone: '+91 00000 00000', wa: '',
  address: 'Shop 2, Sample Complex, Station Road, Ulhasnagar 4', mapQuery: 'Station Road, Ulhasnagar 4', showMap: false,
  hours: {0: ['08:00','21:00'], 1: ['09:00','21:30'], 2: null, 3: ['09:00','21:30'], 4: ['09:00','21:30'], 5: ['09:00','21:30'], 6: ['08:00','21:30']},
  slotMins: 60, homeExtra: 200,
  // [service, price, minutes, 'from' if the price depends on hair length]
  menu: {
    Women: [['Haircut and blow-dry', 450, 45], ['Hair spa', 900, 60], ['Root touch-up', 1100, 75], ['Global colour', 2500, 120, 'from'], ['Keratin treatment', 4000, 180, 'from'], ['Clean-up', 500, 40], ['Fruit facial', 900, 60], ['Party make-up', 2500, 75]],
    Men: [['Haircut', 150, 30], ['Beard trim and shape', 80, 20], ['Haircut and beard', 210, 45], ['Hair colour', 500, 45], ['Head massage', 150, 20], ['Hair spa', 600, 45], ['Clean-up', 400, 40], ['Shave', 70, 15]],
    Kids: [['Boys haircut, under 10', 120, 25], ['Girls haircut, under 10', 200, 30], ['First haircut (mundan)', 500, 45]]
  },
  stylists: ['Anyone available', 'Barber and beard specialist', 'Cut and colour specialist', "Children's stylist"]
};
