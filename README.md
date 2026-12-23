# Demo websites (9 niches)

Plain HTML, CSS and JavaScript. No build step: open any `index.html`, or upload a folder to GitHub Pages, Netlify or Vercel.

| Folder | Niche |
|---|---|
| coaching | Coaching institute |
| skin-clinic | Dermatology clinic |
| physiotherapy | Physiotherapy clinic |
| dental-clinic | Dental clinic |
| ladies-salon | Women-only salon |
| family-salon | Unisex or family salon |
| bridal-studio | Bridal studio |
| multi-branch-salon | Salon with branches |
| gym | Gym or fitness club |

## Turn a demo into a client's site

1. Copy the folder.
2. Edit `config.js`: name, phone, WhatsApp number, address, hours, services and prices. On your own hosting, `showMap: true` embeds Google Maps (not in multi-branch-salon).
3. Edit the title, headline, text and the "Demo website" line in `index.html`. Colours and fonts are at the top of the same file.
4. Replace the photos in `img/`, keeping the file names.

## Before it goes live for a paying client

- Bookings are saved only in the visitor's browser. Change `store.add()` in `kit.js` to POST to your API (Express and MongoDB, for example), and load booked slots from it.
- Remove the public "Owner view" button and put that list behind a login.
- Change the "This is a demo" note in `kit.js`.
- Check every claim on the page with the client.

Photos are from Unsplash. Do not present the people in them as the client's staff, patients or customers.
