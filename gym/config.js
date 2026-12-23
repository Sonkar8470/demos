/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'gym', name: 'Takat Fitness Club', bookWord: 'Free trial',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: '1st and 2nd floor, Sample Trade Centre, Kalyan-Ambernath Road, Ulhasnagar 3', mapQuery: 'Ulhasnagar 3',
  hours: {0: ['07:00','12:00'], 1: ['05:30','22:30'], 2: ['05:30','22:30'], 3: ['05:30','22:30'], 4: ['05:30','22:30'], 5: ['05:30','22:30'], 6: ['05:30','22:30']},
  // times when a trainer is free to show new people around
  trialHours: {0: ['08:00','11:00'], 1: ['07:00','11:00','17:00','21:00'], 2: ['07:00','11:00','17:00','21:00'], 3: ['07:00','11:00','17:00','21:00'], 4: ['07:00','11:00','17:00','21:00'], 5: ['07:00','11:00','17:00','21:00'], 6: ['07:00','11:00','17:00','20:00']},
  slotMins: 60, joinFee: 500,
  durations: [{months: 1, off: 0}, {months: 3, off: 10}, {months: 6, off: 15}, {months: 12, off: 25}],
  // price: per month before the discount for longer plans
  plans: [
    {name: 'Gym', price: 1200, has: ['Strength and cardio floor', 'Starting workout plan', 'Locker and shower']},
    {name: 'Gym and classes', price: 1900, top: true, has: ['Everything in Gym', 'Unlimited group classes', 'Progress check every month']},
    {name: 'Personal training', price: 6500, has: ['Everything in Gym and classes', '12 one-to-one sessions a month', 'Plan adjusted every week']}
  ],
  // days: 0 = Sunday ... 6 = Saturday
  classes: [
    {name: 'Morning yoga', days: [1,3,5], at: '06:30', mins: 60, level: 'All levels', where: 'Studio'},
    {name: 'Functional training', days: [1,2,4,5], at: '07:30', mins: 45, level: 'Some experience', where: 'Turf area'},
    {name: 'Zumba', days: [2,4,6], at: '09:00', mins: 45, level: 'All levels', where: 'Studio'},
    {name: 'Women-only strength', days: [1,3,5], at: '11:00', mins: 60, level: 'Beginners welcome', where: 'Strength floor'},
    {name: 'Indoor cycling', days: [2,4,6], at: '18:30', mins: 45, level: 'All levels', where: 'Studio'},
    {name: 'Evening Zumba', days: [1,3,5], at: '19:00', mins: 45, level: 'All levels', where: 'Studio'},
    {name: 'Kickboxing', days: [2,4], at: '20:00', mins: 60, level: 'Some experience', where: 'Turf area'},
    {name: 'Weekend stretch', days: [0,6], at: '08:00', mins: 60, level: 'All levels', where: 'Studio'}
  ]
};
