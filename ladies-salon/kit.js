/* Booking engine shared by every demo site. Reads window.SITE from config.js.
   Requests are kept in this browser (localStorage). To go live, replace
   store.add() with a POST to your own API, e.g. Express + MongoDB. */
window.kit = (() => {
  const S = window.SITE, KEY = 'demo-requests-' + S.key;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => '₹' + Number(n).toLocaleString('en-IN');
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const clock = m => (Math.floor(m / 60) % 12 || 12) + (m % 60 ? ':' + pad(m % 60) : '') + (m >= 720 ? ' pm' : ' am');
  const nice = d => d.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short'});

  let mem = [];
  const store = {
    all() { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch { return mem; } },
    save(list) { mem = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} },
    add(r) { store.save([r, ...store.all()]); }
  };

  const waLink = text => 'https://wa.me/' + (S.wa || '') + '?text=' + encodeURIComponent(text);

  function openText(hours) {
    const now = new Date(), t = now.getHours() * 60 + now.getMinutes();
    const parts = [].concat(hours[now.getDay()] || []);
    for (let i = 0; i < parts.length; i += 2) {
      if (t < mins(parts[i])) return 'Closed now, opens ' + clock(mins(parts[i])) + ' today';
      if (t < mins(parts[i + 1])) return 'Open now, till ' + clock(mins(parts[i + 1]));
    }
    for (let k = 1; k < 8; k++) {
      const h = hours[(now.getDay() + k) % 7];
      if (h) return 'Closed now, opens ' + clock(mins(h[0])) + ' ' + (k === 1 ? 'tomorrow' : ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][(now.getDay() + k) % 7]);
    }
    return 'Closed';
  }
  const hoursRows = hours => [1,2,3,4,5,6,0].map(d => {
    const p = hours[d], n = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d];
    let s = 'Closed';
    if (p) { s = []; for (let i = 0; i < p.length; i += 2) s.push(clock(mins(p[i])) + ' to ' + clock(mins(p[i + 1]))); s = s.join(' and '); }
    return [n, s];
  });

  /* Date + time picker. opts: hours(), place() -> string that keeps slots separate per branch/doctor */
  function when(el, opts = {}) {
    const hours = opts.hours || (() => S.hours), place = opts.place || (() => '');
    let day = '', slot = '';
    el.innerHTML = `<p class="lbl">Pick a day</p><div class="chips" data-days></div><p class="lbl">Pick a time</p><div class="chips" data-slots></div><p class="err" data-err></p>`;
    const slotsFor = d => {
      const p = hours()[d.getDay()] || [], out = [], now = new Date(), step = S.slotMins || 60;
      for (let i = 0; i < p.length; i += 2) for (let m = mins(p[i]); m + step <= mins(p[i + 1]); m += step)
        if (iso(d) !== iso(now) || m > now.getHours() * 60 + now.getMinutes() + 30) out.push(m);
      return out;
    };
    function draw() {
      const days = [], d = new Date();
      for (let i = 0; days.length < 7 && i < 20; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); if (slotsFor(x).length) days.push(x); }
      if (!days.some(x => iso(x) === day)) { day = iso(days[0]); slot = ''; }
      $('[data-days]', el).innerHTML = days.map(x => `<label><input type="radio" name="day" id="d-${iso(x)}" value="${iso(x)}" ${iso(x) === day ? 'checked' : ''}><span>${x.toLocaleDateString('en-IN', {weekday: 'short'})}<small>${x.toLocaleDateString('en-IN', {day: 'numeric', month: 'short'})}</small></span></label>`).join('');
      times();
    }
    function times() {
      const d = new Date(day + 'T00:00'), taken = store.all().filter(r => r.day === day && r.place === place() && r.state !== 'Cancelled').map(r => r.slot);
      if (taken.includes(slot)) slot = '';
      $('[data-slots]', el).innerHTML = slotsFor(d).map(m => { const t = clock(m), off = taken.includes(t); return `<label><input type="radio" name="slot" id="s-${m}" value="${t}" ${off ? 'disabled aria-label="' + t + ', already booked"' : ''} ${t === slot ? 'checked' : ''}><span>${t}</span></label>`; }).join('');
    }
    el.addEventListener('change', e => {
      if (e.target.name === 'day') { day = e.target.value; slot = ''; times(); }
      if (e.target.name === 'slot') { slot = e.target.value; $('[data-err]', el).textContent = ''; }
    });
    addEventListener('kit-change', () => draw());
    draw();
    return {
      refresh: draw,
      get: () => ({day, slot, place: place(), text: slot ? nice(new Date(day + 'T00:00')) + ', ' + slot : ''}),
      check() { const ok = !!slot; $('[data-err]', el).textContent = ok ? '' : 'Pick a time to continue.'; return ok; }
    };
  }

  /* Name + mobile fields */
  function who(el, o = {}) {
    el.innerHTML = `<div class="two"><div class="field"><label for="k-name">${o.name || 'Your name'}</label><input id="k-name" autocomplete="name" maxlength="60"><p class="err" id="e-name"></p></div>
    <div class="field"><label for="k-phone">${o.phone || 'Mobile number'}</label><input id="k-phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="16" placeholder="10 digits"><p class="err" id="e-phone"></p></div></div>`;
    const n = $('#k-name'), p = $('#k-phone');
    const set = (i, msg) => { i.setAttribute('aria-invalid', !!msg); i.setAttribute('aria-describedby', 'e-' + i.id.slice(2)); $('#e-' + i.id.slice(2)).textContent = msg; return !msg; };
    return {
      check() {
        const a = set(n, n.value.trim().length > 1 ? '' : 'Enter a name.');
        const digits = p.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
        const b = set(p, /^[6-9]\d{9}$/.test(digits) ? '' : 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.');
        return a && b;
      },
      get: () => ({name: n.value.trim(), phone: p.value.trim()})
    };
  }

  function dialog(html) {
    let d = $('dialog.k');
    if (!d) { d = document.createElement('dialog'); d.className = 'k'; document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); }
    d.innerHTML = '<div class="kb">' + html + '</div>';
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    return d;
  }

  /* Wire a form. o: kind, who, when(optional), rows() -> [[label, value]], check() -> bool, done() */
  function form(f, o) {
    f.noValidate = true;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const ok = [o.check ? o.check() : true, o.when ? o.when.check() : true, o.who.check()].every(Boolean);
      if (!ok) { const bad = $('[aria-invalid=true]', f) || $$('.err', f).find(x => x.textContent); bad?.focus?.(); bad?.scrollIntoView({block: 'center'}); return; }
      const w = o.when ? o.when.get() : {}, p = o.who.get();
      const rows = [...o.rows(), ...(w.text ? [['When', w.text]] : []), ['Name', p.name], ['Mobile', p.phone]].filter(r => r[1]);
      store.add({id: Date.now(), kind: o.kind, state: 'New', day: w.day, slot: w.slot, place: w.place, name: p.name, rows});
      const msg = `Hello ${S.name}, ${o.kind.toLowerCase()} request:\n` + rows.map(r => r.join(': ')).join('\n');
      f.reset(); o.done?.(); dispatchEvent(new Event('kit-change'));
      dialog(`<h2>${esc(o.kind)} request saved</h2><p>Send it on WhatsApp so ${esc(S.name)} can confirm.</p>
        <dl>${rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
        <div class="row"><a class="btn wa" href="${esc(waLink(msg))}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn plain" data-close>Close</button></div>
        <p class="note" style="margin-top:16px">This is a demo, so the request is saved only in this browser. Open “Owner view” at the bottom of the page to see it arrive.</p>`);
    });
  }

  function owner() {
    const list = store.all();
    const d = dialog(`<h2>Owner view</h2><p>Requests made on this website, newest first.</p>
      ${list.length ? '<ul>' + list.map(r => `<li class="${r.state === 'Confirmed' ? 'done' : ''}"><b>${esc(r.kind)}: ${esc(r.name)}</b> <span>(${esc(r.state)})</span>
        <p>${r.rows.filter(x => x[0] !== 'Name').map(x => esc(x[0]) + ': ' + esc(x[1])).join('<br>')}</p>
        <div class="row">${r.state === 'New' ? `<button class="btn wa" data-set="Confirmed" data-id="${r.id}">Confirm</button>` : ''}${r.state !== 'Cancelled' ? `<button class="btn plain" data-set="Cancelled" data-id="${r.id}">Cancel</button>` : `<button class="btn plain" data-set="" data-id="${r.id}">Remove</button>`}</div></li>`).join('') + '</ul>'
      : '<p style="margin-top:18px"><b>No requests yet.</b> Fill in the form on this page and it will show up here.</p>'}
      <div class="row"><button class="btn plain" data-close>Close</button></div>`);
    $$('[data-set]', d).forEach(b => b.onclick = () => {
      const id = +b.dataset.id, s = b.dataset.set;
      store.save(s ? store.all().map(r => r.id === id ? {...r, state: s} : r) : store.all().filter(r => r.id !== id));
      dispatchEvent(new Event('kit-change')); owner();
    });
  }

  /* Fill [data-s="key"] from config, links, opening hours */
  function bind() {
    $$('[data-s]').forEach(e => e.textContent = S[e.dataset.s] ?? '');
    $$('[data-open]').forEach(e => e.textContent = openText(S.hours));
    $$('[data-hours]').forEach(e => e.innerHTML = hoursRows(S.hours).map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join(''));
    $$('[data-map]').forEach(e => { e.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.mapQuery); e.target = '_blank'; e.rel = 'noopener'; });
    $$('[data-wa]').forEach(e => { e.href = waLink(e.dataset.wa || 'Hello ' + S.name + ', I have a question.'); e.target = '_blank'; e.rel = 'noopener'; });
    $$('[data-tel]').forEach(e => e.href = 'tel:' + S.phone.replace(/[^\d+]/g, ''));
    $$('[data-owner]').forEach(e => e.onclick = owner);
  }
  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML = `<a data-tel>Call</a><a data-wa="">WhatsApp</a><a href="#book">${esc(S.bookWord || 'Book')}</a>`;
  document.body.append(bar);
  bind();
  return {$, $$, esc, money, when, who, form, dialog, openText, hoursRows, clock, mins, nice, iso, waLink, bind};
})();
