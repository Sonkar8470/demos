/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'ladies-v2', name: 'Roop Beauty Salon', bookWord: 'Book visit',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: 'Shop 7, Sample Apartments, Ganesh Nagar, Dombivli West', mapQuery: 'Ganesh Nagar, Dombivli West',
  hours: {0: ['10:00','18:00'], 1: null, 2: ['10:30','20:30'], 3: ['10:30','20:30'], 4: ['10:30','20:30'], 5: ['10:30','20:30'], 6: ['10:00','20:30']},
  slotMins: 60,
  // [service, price, minutes, {from: true}]
  menu: {
    'Hair': [['Haircut', 400, 40], ['Blow-dry and styling', 350, 30], ['Hair spa', 900, 60], ['Root touch-up', 1100, 75], ['Global colour', 2500, 120, {from: true}], ['Smoothening', 4500, 240, {from: true}]],
    'Face': [['Eyebrow threading', 50, 10], ['Upper lip threading', 30, 5], ['Clean-up', 500, 40], ['Fruit facial', 900, 60], ['Gold facial', 1500, 75], ['Bleach', 350, 30]],
    'Waxing': [['Full arms', 350, 30], ['Full legs', 550, 45], ['Underarms', 150, 10], ['Full body', 1800, 120]],
    'Nails': [['Manicure', 450, 40], ['Pedicure', 600, 50], ['Gel polish', 700, 45], ['Mehendi, both hands', 700, 60]],
    'Make-up': [['Party make-up', 2500, 75], ['Saree draping', 500, 30], ['Bridal make-up', 12000, 180, {from: true}]]
  },
  classes: [['Basic hair cutting', '4 weeks. Eight cuts, sectioning and blow-dry', 6000], ['Threading and waxing', '2 weeks. Shapes, hygiene and speed', 3000], ['Self make-up', '3 days. Day, office and wedding-guest looks', 2500]]
};
