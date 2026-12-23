/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'dental-v2', name: 'Battisi Dental Care', bookWord: 'Appointment',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: '1st floor, Sample Plaza, Phadke Road, Dombivli East', mapQuery: 'Phadke Road, Dombivli East',
  hours: {0: ['10:00','13:00'], 1: ['10:00','13:00','17:00','21:00'], 2: ['10:00','13:00','17:00','21:00'], 3: null, 4: ['10:00','13:00','17:00','21:00'], 5: ['10:00','13:00','17:00','21:00'], 6: ['10:00','13:00','17:00','21:00']},
  slotMins: 30,
  // [treatment, price, minutes (0 = not shown), {qty: priced per this, from: true, note}]
  menu: {
    'General care': [['Check-up and advice', 300, 0, {note: 'Every tooth and gum looked at'}], ['Digital X-ray', 200, 0, {note: 'Taken only if needed'}], ['Cleaning and polishing', 1000, 0, {note: 'Usually one sitting'}], ['Tooth-coloured filling', 1200, 0, {qty: 'tooth', note: 'For small and medium cavities'}], ['Tooth removal', 1000, 0, {qty: 'tooth', from: true, note: 'Wisdom teeth can cost more'}]],
    'Root canal and caps': [['Root canal', 4500, 0, {qty: 'tooth', note: 'One to three sittings'}], ['Ceramic cap', 6000, 0, {qty: 'tooth', note: 'Protects a weakened tooth'}], ['Dental implant', 25000, 0, {qty: 'tooth', from: true, note: 'Replaces a missing tooth'}]],
    'Smile and braces': [['Teeth whitening', 6000, 0, {note: 'After a cleaning'}], ['Metal braces', 28000, 0, {from: true, note: 'Paid monthly'}], ['Clear aligners', 60000, 0, {from: true, note: 'Paid monthly'}]],
    'Children': [['Child check-up', 200, 0, {note: 'Under 12'}], ['Fluoride application', 600, 0, {note: 'Helps prevent cavities'}], ['Milk tooth filling', 800, 0, {qty: 'tooth'}]]
  }
};
