/* Change these lines to turn the demo into a client's site.
   wa: WhatsApp number with country code, digits only, e.g. "919812345678". Empty = visitor chooses a chat.
   hours: 0 = Sunday ... 6 = Saturday. Two pairs = a lunch break. null = closed.
   showMap: set to true on your own hosting to embed the live Google Map. */
window.SITE = {
  key: 'skin-v2', name: 'Tvacha Skin Clinic', bookWord: 'Appointment',
  phone: '+91 00000 00000', wa: '', showMap: false,
  address: 'Shop 4, Sample Residency, Khadakpada Circle, Kalyan West', mapQuery: 'Khadakpada Circle, Kalyan West',
  hours: {0: null, 1: ['11:00','14:00','18:00','21:00'], 2: ['11:00','14:00','18:00','21:00'], 3: ['11:00','14:00','18:00','21:00'], 4: ['11:00','14:00','18:00','21:00'], 5: ['11:00','14:00','18:00','21:00'], 6: ['11:00','15:00']},
  slotMins: 30,
  consult: 600, followup: 300,
  fees: [['First consultation', 600], ['Follow-up within 15 days', 300], ['Chemical peel, per session', 1800], ['Laser hair reduction, per session, from', 2500], ['Mole or skin tag removal, from', 1500]],
  concerns: [
    {img: 'acne', name: 'Acne and acne marks', sees: ['Active acne and painful bumps', 'Dark marks left behind', 'Pitted scars'], first: 'Bring the creams and hair oils you use now. The doctor looks at the type of acne before choosing creams, tablets or peels.'},
    {img: 'pigment', name: 'Pigmentation and melasma', sees: ['Brown patches on the cheeks', 'Tanning', 'Uneven tone after acne'], first: 'Patches can have different causes, so the doctor examines them first. Sunscreen is part of almost every plan.'},
    {img: 'hair', name: 'Hair fall and dandruff', sees: ['Thinning at the crown or parting', 'Patchy hair loss', 'Itchy, flaky scalp'], first: 'Your scalp is checked closely. Blood tests are advised only if the doctor finds a reason.'},
    {img: 'laser', name: 'Unwanted facial hair', sees: ['Chin and upper lip hair', 'Ingrown hair', 'Shaving bumps'], first: 'Laser settings depend on your skin tone, so a small test spot comes first. Several sessions are usual.'},
    {img: 'care', name: 'Dull or ageing skin', sees: ['Fine lines', 'Open pores', 'Dryness'], first: 'You leave with a simple routine you can keep up, and procedures only if they would add something.'}
  ]
};
