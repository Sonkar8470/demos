/* Page behaviour shared by the demo sites: menu, gallery, price list with cart, booking steps. */
window.app = (() => {
  const {$, $$, money, esc} = kit;
  const dur = m => (m >= 60 ? Math.floor(m / 60) + ' hr ' : '') + (m % 60 ? m % 60 + ' min' : '');
  $('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#links').classList.toggle('open'));
  $('#links').onclick = () => { $('#links').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); };
  const today = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()];
  if ($('#hrs')) $('#hrs').innerHTML = kit.hoursRows(SITE.hours).map(r => `<dt class="${r[0] === today ? 'now' : ''}">${r[0]}</dt><dd class="${r[0] === today ? 'now' : ''}">${r[1]}</dd>`).join('');
  if (SITE.showMap && $('#mp')) $('#mp').innerHTML = `<iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed"></iframe>`;

  const radios = (el, name, list, val) => $(el).innerHTML = list.map(([v, t]) => `<label><input type="radio" name="${name}" id="${name}-${v}" value="${v}" ${v === val ? 'checked' : ''}><span>${t}</span></label>`).join('');
  const options = (el, list) => $(el).innerHTML = list.map(o => Array.isArray(o) ? `<option value="${esc(o[0])}">${esc(o[1])}</option>` : `<option>${esc(o)}</option>`).join('');
  const cards = (el, list, pick) => { $(el).innerHTML = list.map((c, i) => `<button type="button" data-i="${i}"><span class="p"><img src="img/${c[0]}.jpg" alt="" loading="lazy"></span><b>${c[1]}</b><span class="d">${c[2]}</span>${c[3] ? `<span class="f">${c[3]}</span>` : ''}</button>`).join(''); $(el).onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); }; };

  function gallery(pics) {
    const lb = $('#lb'); let cur = 0;
    $('#grid').innerHTML = pics.map((p, i) => `<button type="button" data-i="${i}" aria-label="View: ${p[1]}"><img src="img/${p[0]}.jpg" alt="${p[1]}" loading="lazy"></button>`).join('');
    const view = i => { cur = (i + pics.length) % pics.length; $('img', lb).src = `img/${pics[cur][0]}.jpg`; $('img', lb).alt = pics[cur][1]; };
    $('#grid').onclick = e => { const b = e.target.closest('button'); if (b) { view(+b.dataset.i); lb.showModal(); } };
    lb.onclick = e => { const d = e.target.dataset.d; if (d === '0' || e.target === lb) lb.close(); else if (d) view(cur + +d); };
    lb.onkeydown = e => { if (e.key === 'ArrowRight') view(cur + 1); if (e.key === 'ArrowLeft') view(cur - 1); };
  }

  /* Price list + picker sharing one cart. SITE.menu: {Group: [[name, price, minutes, {from, qty, note}]]}
     o.allowed(name) hides services; o.change() runs after every change. */
  function cart(o = {}) {
    const M = SITE.menu, G = Object.keys(M), sel = new Map(); let tab = G[0];
    const key = (g, s) => g + ': ' + s[0], find = k => { const g = k.split(': ')[0]; return [g, (M[g] || []).find(s => key(g, s) === k)]; };
    const ok = s => !o.allowed || o.allowed(s[0]), price = s => (s[3]?.from ? 'From ' : '') + money(s[1]) + (s[3]?.qty ? ' a ' + s[3].qty : '');
    const items = () => [...sel].map(([k, n]) => { const [g, s] = find(k); return {k, g, s, n, sum: s[1] * n, name: s[0] + (s[3]?.qty ? ` × ${n}` : '')}; });
    if ($('#tabs')) $('#tabs').innerHTML = G.map(g => `<button role="tab" type="button" data-g="${g}">${g}</button>`).join('');
    options('#bg', G);
    function draw() {
      $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.g === tab)); $('#bg').value = tab;
      const sub = s => [s[2] ? dur(s[2]) : '', s[3]?.note || ''].filter(Boolean).join('. ');
      if ($('#list')) $('#list').innerHTML = M[tab].map(s => { const k = key(tab, s), on = sel.has(k); return `<li><span><b>${s[0]}</b><small>${sub(s)}</small></span><span class="m">${price(s)}</span><button type="button" class="add" data-k="${esc(k)}" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${esc(s[0])}">${on ? 'Added' : 'Add'}</button></li>`; }).join('');
      $('#pk').innerHTML = M[tab].filter(ok).map((s, i) => { const k = key(tab, s), on = sel.has(k); return `<label><input type="checkbox" id="p-${G.indexOf(tab)}-${i}" value="${esc(k)}" ${on ? 'checked' : ''}><span>${s[0]}<small>${sub(s)}</small></span><span>${price(s)}</span>${on && s[3]?.qty ? `<span class="qty">How many? <button type="button" data-q="-1" data-k="${esc(k)}" aria-label="Fewer">−</button><b>${sel.get(k)}</b><button type="button" data-q="1" data-k="${esc(k)}" aria-label="More">+</button></span>` : ''}</label>`; }).join('');
      const n = sel.size; if ($('#cb')) $('#cb').innerHTML = n ? `<b>${n} added.</b> ${api.label()}${api.time() ? ', about ' + dur(api.time()) : ''}` : 'Nothing added yet.';
      if (n) $('#e1').textContent = ''; o.change?.();
    }
    const toggle = k => { sel.has(k) ? sel.delete(k) : sel.set(k, 1); draw(); };
    if ($('#tabs')) $('#tabs').onclick = e => { if (e.target.dataset.g) api.tab(e.target.dataset.g); };
    $('#bg').onchange = e => api.tab(e.target.value);
    if ($('#list')) $('#list').onclick = e => { const k = e.target.dataset.k; if (k) { toggle(k); $$('#list .add').find(b => b.dataset.k === k).focus(); } };
    $('#pk').onchange = e => { const i = e.target.id; toggle(e.target.value); $('#' + i)?.focus(); };
    $('#pk').onclick = e => { const q = e.target.dataset.q; if (!q) return; e.preventDefault(); const k = e.target.dataset.k; sel.set(k, Math.min(32, Math.max(1, sel.get(k) + +q))); draw(); $$('#pk [data-q]').find(b => b.dataset.k === k && b.dataset.q === q)?.focus(); };
    const api = {items, draw, dur, total: () => items().reduce((a, i) => a + i.sum, 0), from: () => items().some(i => i.s[3]?.from), time: () => items().reduce((a, i) => a + (i.s[2] || 0) * i.n, 0), label: () => (api.from() ? 'From ' : '') + money(api.total()),
      tab: g => { if (M[g]) { tab = g; draw(); } }, add: k => { sel.set(k, sel.get(k) || 1); draw(); }, clear: () => { sel.clear(); draw(); }, prune: () => { [...sel.keys()].forEach(k => ok(find(k)[1]) || sel.delete(k)); draw(); },
      check: () => { $('#e1').textContent = sel.size ? '' : o.empty || 'Choose at least one service.'; return !!sel.size; },
      lines: () => items().map(i => `<li><span>${esc(i.name)}<small>${i.g}</small></span><span>${(i.s[3]?.from ? 'From ' : '') + money(i.sum)}</span></li>`).join(''), text: () => items().map(i => i.name + (G.length > 1 && o.showGroup ? ` (${i.g})` : '')).join(', '),
      save: () => [...sel], load: a => { (a || []).forEach(([k, n]) => { try { if (find(k)[1]) sel.set(k, n); } catch {} }); draw(); }};
    return api;
  }

  /* Summary box beside the booking form */
  const sum = (lines, label, total, note) => { $('#sl').innerHTML = lines || '<li>Nothing chosen yet</li>'; $('#tl').textContent = label; $('#tt').textContent = total; $('#tm').textContent = note || ''; };

  /* Booking steps. o: kind, w (kit.when), h (kit.who), checks[], rows(), done(), save(), load(d) */
  function steps(o) {
    let step = 0; const panes = $$('.pane'), last = panes.length - 1;
    function show(n) {
      step = n; panes.forEach((p, i) => p.hidden = i !== n); $$('#st li').forEach((l, i) => { l.className = i === n ? 'on' : i < n ? 'done' : ''; });
      $('#bk0').style.visibility = n ? '' : 'hidden'; $('#nx').hidden = n === last; $('#go').hidden = n !== last;
      if (n === last) $('#rv').innerHTML = [...o.rows().filter(r => r[1]), ['When', o.w.get().text], ['Name', o.h.get().name], ['Mobile', o.h.get().phone]].map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
    }
    const next = () => { if (o.checks[step]()) { show(step + 1); $('#st').scrollIntoView({block: 'nearest'}); } };
    $('#nx').onclick = next; $('#bk0').onclick = () => show(step - 1);
    $('#bf').addEventListener('keydown', e => { if (e.key === 'Enter' && step < last && e.target.tagName === 'INPUT') { e.preventDefault(); next(); } });
    kit.form($('#bf'), {kind: o.kind, when: o.w, who: o.h, rows: o.rows, check: () => { const i = o.checks.findIndex(c => !c()); if (i >= 0) show(i); return i < 0; }, done: () => { o.done(); show(0); }});
    /* keep a half-filled form if the page updates */
    const hot = window.claude?.hot, snap = () => ({n: $('#k-name').value, p: $('#k-phone').value, x: o.save?.()});
    const start = d => { if (d?.n) $('#k-name').value = d.n; if (d?.p) $('#k-phone').value = d.p; o.load?.(d?.x); show(0); };
    hot?.snapshot?.(snap); hot?.ready ? hot.ready(start) : start(hot?.data);
    return {show, go: n => { show(n); $('#book').scrollIntoView(); }};
  }
  return {radios, options, cards, gallery, cart, sum, steps, dur};
})();
