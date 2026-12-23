/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'coaching-v2', name: 'Ekagra Commerce Classes', bookWord: 'Demo class',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: '2nd floor, Sample Arcade, near the station, Ulhasnagar 3', mapQuery: 'Ulhasnagar railway station',
  hours: {0: null, 1: ['07:00','21:00'], 2: ['07:00','21:00'], 3: ['07:00','21:00'], 4: ['07:00','21:00'], 5: ['07:00','21:00'], 6: ['07:00','18:00']},
  slotMins: 120,
  courses: [
    {id: '11', img: 'c11', name: '11th Commerce', fee: 24000, months: 10, subjects: 'Accounts, Economics, OCM, Maths, SP'},
    {id: '12', img: 'c12', name: '12th Commerce', fee: 28000, months: 9, subjects: 'All board subjects with a full test series'},
    {id: 'ca', img: 'ca', name: 'CA Foundation', fee: 42000, months: 6, subjects: 'Accounting, Law, Quantitative Aptitude, Economics'},
    {id: 'cma', img: 'cma', name: 'CMA Foundation', fee: 32000, months: 6, subjects: 'Law, Accounting, Maths and Statistics, Economics'},
    {id: 'cs', img: 'cs', name: 'CS (CSEET)', fee: 18000, months: 4, subjects: 'Communication, Legal Aptitude, Economics, Current Affairs'}
  ],
  // days: 1 = Monday ... 6 = Saturday
  batches: [
    {c: '11', name: 'Morning', days: [1,2,3,4,5], from: '07:30', to: '09:30', seats: 12},
    {c: '11', name: 'Evening', days: [1,3,5], from: '17:00', to: '20:00', seats: 6},
    {c: '12', name: 'Morning', days: [1,2,3,4,5,6], from: '07:00', to: '09:00', seats: 4},
    {c: '12', name: 'Evening', days: [2,4,6], from: '15:00', to: '18:00', seats: 15},
    {c: 'ca', name: 'Day', days: [1,2,3,4,5], from: '11:00', to: '14:00', seats: 9},
    {c: 'ca', name: 'Weekend', days: [6], from: '09:00', to: '17:00', seats: 18},
    {c: 'cma', name: 'Evening', days: [1,2,4,5], from: '18:30', to: '20:30', seats: 11},
    {c: 'cs', name: 'Afternoon', days: [1,3,5], from: '14:00', to: '16:00', seats: 14}
  ]
};
