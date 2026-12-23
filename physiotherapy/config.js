/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'physio-v2', name: 'Gati Physiotherapy', bookWord: 'Book session',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: 'Ground floor, Sample Tower, opposite the garden, Ulhasnagar 1', mapQuery: 'Ulhasnagar 1',
  hours: {0: ['09:00','12:00'], 1: ['08:00','12:00','16:00','21:00'], 2: ['08:00','12:00','16:00','21:00'], 3: ['08:00','12:00','16:00','21:00'], 4: ['08:00','12:00','16:00','21:00'], 5: ['08:00','12:00','16:00','21:00'], 6: ['08:00','12:00','16:00','21:00']},
  slotMins: 60, clinicFee: 400, homeFee: 700,
  homePincodes: ['421001','421002','421003','421004','421005'],
  parts: [
    {img: 'back', name: 'Back and neck pain', see: 'Slip disc, sciatica, cervical pain and stiffness from desk work', n: '6 to 10 sessions'},
    {img: 'knee', name: 'Knee pain', see: 'Arthritis, ligament injury and recovery after knee replacement', n: '10 to 12 sessions'},
    {img: 'shoulder', name: 'Shoulder pain', see: 'Frozen shoulder, rotator cuff strain, pain on lifting the arm', n: '8 to 12 sessions'},
    {img: 'elbow', name: 'Elbow and wrist', see: 'Tennis elbow, carpal tunnel and stiffness after plaster', n: '6 to 8 sessions'},
    {img: 'sport', name: 'Sports injuries', see: 'Sprains and muscle tears, with tests before you return to play', n: '6 to 12 sessions'},
    {img: 'rehab', name: 'After surgery or stroke', see: 'Walking, hand use and daily tasks, with the family taught to help', n: 'Planned month by month'}
  ]
};
