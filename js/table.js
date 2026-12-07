/* The table. Objects open into sheets; nothing else navigates.
   No framework: one file, plain DOM. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ORDER = ['letter', 'noticed', 'options', 'posts', 'messages', 'month', 'measure', 'notes'];
  const NAMES = { letter: 'the letter', noticed: 'what I found', options: 'five ways to grow', posts: 'two posts', messages: 'three drafts', month: 'the first 30 days', measure: "how we'd know", notes: 'sources and unknowns' };

  /* ---------- the five options ----------
     Qualitative placement, no scores.
     ev: what kind of evidence ArrAI's own pages give (0 case pages show it, 1 indirect only, 2 nothing yet)
     t:  when we'd know enough to decide (0 this month, 1 month two, 2 not tested)
     hours/hl: founder time in month one, summed from the tasks in the 30-day plan */
  const EVB = ['case pages show it', 'indirect only', 'nothing yet'];
  const TB = ['this month', 'month two', 'not tested yet'];
  const OPTIONS = [
    { id: 'expansion', name: 'Expansion inside the clients you have', short: 'expansion', ev0: 0, t: 0, hl: '4 h 25', verdict: 'prioritise', vk: 'start',
      why: 'Two relationships grew well past the first job: Claritas from a contract register to seven tools, the construction-tech platform to six. That is a reason to investigate, not proof. Pages don\'t show revenue, and repeat work may have come from those clients\' own circumstances. Five conversations would show whether a next job can be found on purpose.',
      ev: [['six of 21 case pages come from two client relationships', 'depth6'], ['Claritas: one register in July, seven tools by September', 'claritas7'], ['Kimia: "phase two scoped"', 'kimia']],
      unknown: 'Which clients are active and happy, who suggested Claritas\'s second tool, and how each extra piece was priced.',
      learn: 'By week 4. The signal is a conversation that names a specific next job and who owns it.',
      founders: '4 h 25 between you: the 45-minute shortlist call together, and five conversations of about 35 minutes each, booking included. I prepare everything around them.',
      complexity: 'Low. One-pagers and conversations. Nothing to build or buy.',
      commercial: 'The closest of the five to paid work: people who already pay you, asked about a problem next to the one you solved.',
      next: 'Pick five accounts together in week one, write a "what we built, what we\'d look at next" page for each, and book the conversations.' },
    { id: 'partners', name: 'The agency partner you already work through', short: 'agency partner', ev0: 0, t: 0, hl: '30 min', verdict: 'test in parallel', vk: 'next',
      why: 'Three pages say the work came "through its agency partner". They don\'t say whether that is one agency or three. Partner-routed is also different from an agency being the client: Lumina hired you directly, so it isn\'t counted here.',
      ev: [['three partner-routed pages', 'agency3'], ['Lumina is a client, not a referral', 'lumina']],
      unknown: 'How many partners there are, what they turn away, and what the work pays after your time.',
      learn: 'A first answer after the week-3 call. Whether to approach new agencies is a month-two decision.',
      founders: '30 minutes: one call, by whichever of you knows them. The plan puts it with Rahul; swap freely.',
      complexity: 'Medium. Terms, minimum job size, who owns the client.',
      commercial: 'Real, but it may rest on one relationship. That\'s why it\'s one conversation this month, not a channel.',
      next: 'The call in week three. Ask what they turn away, and ask about post 2, which is their client\'s story.' },
    { id: 'content', name: 'Founder posts from real work', short: 'founder posts', ev0: 2, t: 1, hl: '50 min', verdict: 'test in parallel', vk: 'along',
      why: 'No page credits a post with bringing work. Posting more often won\'t create pipeline on its own. What posts can do is show expertise only you have, which is why both drafts come from your case pages.',
      ev: [['buyer posts get 7 to 17 reactions today', 'social'], ['what makes a reader trust a vendor', 'edelman']],
      unknown: 'Whether anyone who could buy, rather than builders and job-seekers, starts writing to you.',
      learn: 'Month two at the earliest. Two posts can\'t show a pattern. Asking "how did you hear about us?" on every first call is what eventually can.',
      founders: '50 minutes: 20 minutes each to edit and publish your post, and 10 for Rahul to ask the.garage\'s founder first.',
      complexity: 'Low for me. The hard part is your voice, and the drafts have to earn it.',
      commercial: 'Indirect. It can make referrals and client conversations easier; it doesn\'t produce deals by itself.',
      next: 'Edit both posts in week one; each goes out once the client side says yes. In week four, decide on a rhythm from how the drafts went, not from reactions.' },
    { id: 'outbound', name: 'Outbound, measured before it grows', short: 'outbound', ev0: 1, t: 1, hl: '45 min', verdict: 'hold volume', vk: 'audit',
      why: 'You\'ve built an outbound system already. No case page credits it, and the only numbers I can see are Aementum\'s, undated. More volume needs four things first: the cost per meeting, mail that lands, a known conversion rate, and time to take the calls.',
      ev: [['ArrAI has its own outbound system', 'outboundExists'], ['13K emails, 18 meetings, date unknown', 'aementum'], ['spam complaints under 0.1%', 'google']],
      unknown: 'Every current number: sends, replies, meetings, complaints, cost, by segment.',
      learn: 'A baseline this month from whatever Rahul chooses to show. Testing any change is month two.',
      founders: '45 minutes from Rahul: a read-only walkthrough of whatever he chooses to show.',
      complexity: 'Medium. Deliverability, list quality and clean data all matter.',
      commercial: 'Unknown until the baseline. It could be the biggest lever or the smallest.',
      next: 'The walkthrough in week one, then a one-page baseline that says what is measured and what isn\'t. No extra volume.' },
    { id: 'contracts', name: 'Focused offers, starting with supplier contracts', short: 'focused offers', ev0: 1, t: 2, hl: 'none', verdict: 'don\'t pursue yet', vk: 'leave',
      why: 'The /contracts page exists, but no case page credits it, and its one proof point, Claritas, is a consultancy while the page targets manufacturers.',
      ev: [['one contracts case, at a consultancy', 'claritas7'], ['/contracts aims at manufacturers and OEMs', 'contracts']],
      unknown: 'What would need validating: whether /contracts has started any conversations, whether manufacturers feel the renewal problem the way Claritas did, and whether a consultancy\'s result convinces them.',
      learn: 'Not tested this month.',
      founders: 'None this month.',
      complexity: 'High. A new segment, a new message, and proof that doesn\'t match the buyer yet.',
      commercial: 'Clear pain, but the proof doesn\'t match the target buyer.',
      next: 'Nothing this month beyond one question in week one: how has /contracts done? If it has started real conversations, it moves up.' }
  ];

  function chartSVG(svg, big) {
    const W = big ? 560 : 300, H = big ? 400 : 170;
    const P = big ? { l: 120, r: 10, t: 10, b: 44 } : { l: 8, r: 8, t: 34, b: 8 };
    const cw = (W - P.l - P.r) / 3, ch = (H - P.t - P.b) / 3;
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect class="cell" x="${P.l + c * cw + 2}" y="${P.t + r * ch + 2}" width="${cw - 4}" height="${ch - 4}" rx="${big ? 8 : 5}"/>`;
    if (big) {
      EVB.forEach((t, r) => { const y = P.t + r * ch + ch / 2; const w = t.split(' '); s += `<text class="ax hand" x="${P.l - 10}" y="${y - (w.length > 2 ? 4 : -5)}" text-anchor="end">${esc(w.slice(0, 2).join(' '))}</text>`; if (w.length > 2) s += `<text class="ax hand" x="${P.l - 10}" y="${y + 16}" text-anchor="end">${esc(w.slice(2).join(' '))}</text>`; });
      TB.forEach((t, c) => { s += `<text class="ax hand" x="${P.l + c * cw + cw / 2}" y="${H - P.b + 22}" text-anchor="middle">${esc(t)}</text>`; });
      s += `<text class="ax ax-h hand" x="${P.l - 10}" y="${H - 6}" text-anchor="end">evidence &#8593;</text><text class="ax ax-h hand" x="${W - P.r}" y="${H - 6}" text-anchor="end">when we'd know enough to decide</text>`;
    }
    const seen = {};
    OPTIONS.forEach((o) => {
      const key = o.ev0 + '-' + o.t, k = seen[key] = (seen[key] || 0) + 1;
      const cx = P.l + o.t * cw + (big ? 26 : 12), cy = P.t + o.ev0 * ch + (big ? (k === 1 ? ch * .34 : ch * .7) : (k === 1 ? ch * .34 : ch * .72));
      if (big) {
        s += `<g class="bub v-${o.vk}" data-id="${o.id}" tabindex="0" role="button" aria-label="${esc(o.name)}: evidence ${EVB[o.ev0]}, decide ${TB[o.t]}. ${o.verdict}">`;
        s += `<circle cx="${cx}" cy="${cy}" r="10"/>`;
        s += `<text class="bl hand" x="${cx + 18}" y="${cy - 1}">${esc(o.short)}</text>`;
        s += `<text class="bv hand" x="${cx + 18}" y="${cy + 16}">${o.verdict}</text></g>`;
      } else {
        s += `<circle class="v-${o.vk}" cx="${cx}" cy="${cy}" r="5"/><text x="${cx + 9}" y="${cy + 4}">${esc(o.short)}</text>`;
      }
    });
    svg.innerHTML = s;
  }
  chartSVG($('.mini-chart'), false);

  function optCard(id) {
    const o = OPTIONS.find((x) => x.id === id);
    const card = $('.opt-card');
    if (!card) return;
    $$('#opt-chart .bub').forEach((b) => b.classList.toggle('sel', b.dataset.id === id));
    card.innerHTML = `
      <p class="oc-verdict hand v-${o.vk}">${esc(o.verdict)}</p>
      <h2>${esc(o.name)}</h2>
      <p class="oc-place hand">evidence: ${EVB[o.ev0]} &middot; decide: ${TB[o.t]} &middot; founder time: ${esc(o.hl)}</p>
      <dl>
        <dt class="hand">why</dt><dd>${esc(o.why)}</dd>
        <dt class="hand">evidence</dt><dd><ul class="oc-ev">${o.ev.map(([t, k]) => `<li><button class="ev" data-ev="${k}">${esc(t)}</button></li>`).join('')}</ul></dd>
        <dt class="hand">what we don't know</dt><dd class="unk">${esc(o.unknown)}</dd>
        <dt class="hand">time to learn</dt><dd>${esc(o.learn)}</dd>
        <dt class="hand">your involvement</dt><dd>${esc(o.founders)}</dd>
        <dt class="hand">how hard to run</dt><dd>${esc(o.complexity)}</dd>
        <dt class="hand">commercial relevance</dt><dd>${esc(o.commercial)}</dd>
        <dt class="hand">what I'd do next</dt><dd>${esc(o.next)}</dd>
      </dl>`;
    $$('.ov').forEach((v) => { v.hidden = v.dataset.ov !== id; });
    if (!gbDefer) say('opt_' + id);
  }
  let gbDefer = false;

  function initOptions(root) {
    chartSVG($('#opt-chart', root), true);
    $$('#opt-chart .bub', root).forEach((b) => {
      b.addEventListener('click', () => { optCard(b.dataset.id); if (innerWidth <= 900) $('.opt-card', root).scrollIntoView({ block: 'start', behavior: reduce() ? 'auto' : 'smooth' }); });
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); optCard(b.dataset.id); } });
    });
    optCard('expansion');
  }

  /* ---------- small pieces ---------- */
  function initTabs(root) {
    const tabs = $$('[role=tab]', root);
    const sel = (t) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.dataset.tab, root).hidden = !on; });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => sel(t));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; sel(n); n.focus(); }
      });
    });
    sel(tabs[0]);
  }
  function initGap(root) {
    const v = $('#g-value', root), w = $('#g-win', root), m = $('#g-meet', root), out = $('.gap-out', root);
    const num = (el) => { const x = Number(String(el.value).replace(/[^0-9.]/g, '')); return Number.isFinite(x) && x > 0 ? x : null; };
    const fmt = (x) => x < 10 ? x.toFixed(1).replace(/\.0$/, '') : Math.round(x).toLocaleString('en-US');
    const run = () => {
      const val = num(v), win = num(w), meet = num(m);
      if (!val) { out.textContent = 'Type your average project value to see the arithmetic.'; return; }
      const projects = 70000 / val;
      let s = `$70,000 a month ÷ $${Math.round(val).toLocaleString('en-US')} = about ${fmt(projects)} new projects a month.`;
      if (win && win <= 10) {
        const props = projects / (win / 10);
        s += ` Winning ${fmt(win)} in 10 means about ${fmt(props)} proposals a month.`;
        if (meet && meet <= 10) s += ` And at ${fmt(meet)} in 10 meetings becoming a proposal, about ${fmt(props / (meet / 10))} first meetings a month.`;
        else s += ' Add the meeting rate to see how many first meetings that takes.';
      } else s += ' Add your win rate to see how many proposals that takes.';
      out.textContent = s;
    };
    [v, w, m].forEach((el) => el.addEventListener('input', run));
  }

  /* ---------- evidence slips ---------- */
  const slip = $('#slip');
  let slipFor = null;
  function showSlip(btn) {
    const e = window.EVIDENCE[btn.dataset.ev];
    if (!e) return;
    if (slipFor === btn && !slip.hidden) { hideSlip(); return; }
    slipFor = btn;
    slip.innerHTML = `<span class="tag t-${e.kind}">${esc(e.label)}</span><p>${esc(e.text)}</p><p class="src">${esc(e.src)}</p><button class="slip-x hand" type="button">close</button>`;
    slip.hidden = false;
    const r = btn.getBoundingClientRect(), sw = Math.min(360, innerWidth - 24);
    slip.style.width = sw + 'px';
    let left = Math.min(Math.max(12, r.left + r.width / 2 - sw / 2), innerWidth - sw - 12);
    slip.style.left = left + 'px';
    const h = slip.offsetHeight;
    const below = r.bottom + 10 + h < innerHeight;
    slip.style.top = (below ? r.bottom + 10 : Math.max(12, r.top - h - 10)) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    slip.querySelector('.slip-x').addEventListener('click', () => { hideSlip(); btn.focus(); });
  }
  function hideSlip() { if (slipFor) slipFor.setAttribute('aria-expanded', 'false'); slip.hidden = true; slipFor = null; }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.ev');
    if (b) { e.preventDefault(); e.stopPropagation(); showSlip(b); return; }
    if (!slip.hidden && !slip.contains(e.target)) hideSlip();
  });
  $('.sheet-scroll').addEventListener('scroll', hideSlip, { passive: true });
  addEventListener('resize', hideSlip);

  /* ---------- the guide: one line per context, never the same line twice ---------- */
  const LINES = {
    table: 'My short version: before adding channels, find out why two clients kept giving you more work.',
    letter: 'If I\'m wrong about one thing here, I\'d bet it\'s how much time you two actually have.',
    noticed: 'Your pages say "rollout pending" and "the builder ended the workstream". That honesty is worth more than another logo.',
    options: 'Expansion and the partner have the same kind of evidence. Expansion goes first because five conversations tell us more than one.',
    opt_expansion: 'What I can\'t see is who suggested Claritas\'s second tool. That answer decides how repeatable this is.',
    opt_content: 'Two posts won\'t prove anything about pipeline. They\'ll show whether drafts from your own work sound like you.',
    opt_partners: 'Three pages could be one person\'s goodwill. I\'d ask before building a channel on it.',
    opt_outbound: 'More volume before we know the cost per meeting just makes the unknowns bigger.',
    opt_contracts: 'The proof is a consultancy and the page targets manufacturers. That gap is the problem.',
    posts: 'One post names a problem people will recognise. The other shows a hard job done carefully.',
    messages: 'Each message asks for one small thing. The first yes should be easy.',
    month: 'Your share is about eight and a half hours between you. If that\'s too much, outbound goes first.',
    measure: 'I\'d rather stop something in week four than defend it in month three.',
    notes: 'Every line in both posts traces to a sentence on your pages. The ledgers show which lines are mine.',
    back_letter: 'If a claim in there feels thin, the polaroids show where it came from.',
    back_noticed: 'The open question from those pages: was Claritas luck or a method?',
    back_options: 'If a placement looks wrong to you, the last column says what would move it.',
    back_posts: 'Before either goes out, the client in it should hear about it from you.',
    back_messages: 'The partner message may matter most. Nobody has measured that channel yet.',
    back_month: 'Week four is a real decision point. Something on that sheet should probably stop.',
    back_measure: 'One habit matters more than any dashboard: ask every new lead how they heard about you.',
    back_notes: 'That\'s all of it. Tell me which assumption breaks first.'
  };
  const guide = $('#guide'), gbText = $('.gb-text', guide);
  const FACE = $('.guide-face', guide).outerHTML;
  function say(key, still) {
    const line = LINES[key];
    if (!line) return;
    gbText.textContent = line;
    const inl = $('.guide-inline span');
    if (inl) inl.textContent = line;
    if (!reduce() && !still) {
      [$('.guide-bubble', guide), $('.guide-inline')].forEach((el) => el && el.animate([{ transform: 'scale(.94)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }));
    }
  }
  say('table', true);

  /* ---------- open / close ---------- */
  const stage = $('#stage'), wrap = $('.sheet-wrap'), host = $('.sheet-host'), scroller = $('.sheet-scroll');
  let current = null, opener = null;

  function build(id) {
    const t = $('#t-' + id);
    host.innerHTML = '';
    host.append(t.content.cloneNode(true));
    const art = host.firstElementChild;
    const i = ORDER.indexOf(id), nx = ORDER[i + 1];
    const foot = document.createElement('nav');
    foot.className = 'sheet-foot hand';
    foot.setAttribute('aria-label', 'Table');
    foot.innerHTML = `<button type="button" data-close>back to the table</button>${nx ? `<a href="#${nx}">next on the table: ${NAMES[nx]}</a>` : '<a href="#letter">back to the letter</a>'}`;
    host.append(foot);
    if (id === 'options') { gbDefer = true; initOptions(art); gbDefer = false; }
    if (id === 'messages') initTabs(art);
    if (id === 'measure') initGap(art);
    stage.dataset.sheet = id;
    const gi = document.createElement('p');
    gi.className = 'guide-inline hand';
    gi.innerHTML = FACE + '<span></span>';
    art.prepend(gi);
    say(id);
  }

  function open(id, fromHash) {
    if (!ORDER.includes(id)) return;
    hideSlip();
    const obj = $(`.obj[data-open="${id}"]`);
    if (!current) opener = obj || document.activeElement;
    const already = !!current;
    current = id;
    build(id);
    stage.hidden = false;
    document.body.classList.add('reading');
    $$('.obj').forEach((o) => o.classList.toggle('lifted', o === obj));
    scroller.scrollTop = 0;
    if (!fromHash) history.replaceState(null, '', '#' + id);
    // FLIP: grow from the object on the table
    if (!already && obj && !reduce() && getComputedStyle(obj).display !== 'none') {
      const a = obj.getBoundingClientRect(), b = wrap.getBoundingClientRect();
      const sx = a.width / b.width, sy = a.height / b.height;
      wrap.animate([
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${sx}, ${sy})`, opacity: 0.4, transformOrigin: '0 0' },
        { transform: 'none', opacity: 1, transformOrigin: '0 0' }
      ], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
      $('.scrim').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    } else if (already && !reduce()) {
      host.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    }
    $('#table').setAttribute('aria-hidden', 'true');
    $('#table').inert = true;
    setTimeout(() => (host.querySelector('h1') || scroller).focus({ preventScroll: true }), already ? 0 : 60);
    const h1 = host.querySelector('h1'); if (h1) h1.tabIndex = -1;
  }

  function close() {
    if (!current) return;
    hideSlip();
    const obj = $(`.obj[data-open="${current}"]`);
    const done = () => {
      stage.hidden = true; host.innerHTML = '';
      document.body.classList.remove('reading');
      $$('.obj').forEach((o) => o.classList.remove('lifted'));
      $('#table').removeAttribute('aria-hidden'); $('#table').inert = false;
      (obj || opener || $('.o-letter')).focus({ preventScroll: true });
    };
    say('back_' + current);
    current = null;
    history.replaceState(null, '', location.pathname + location.search);
    if (obj && !reduce() && getComputedStyle(obj).display !== 'none') {
      const a = obj.getBoundingClientRect(), b = wrap.getBoundingClientRect();
      const anim = wrap.animate([
        { transform: 'none', opacity: 1, transformOrigin: '0 0' },
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0, transformOrigin: '0 0' }
      ], { duration: 260, easing: 'cubic-bezier(.4,0,.6,1)' });
      $('.scrim').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
      let fin = false;
      const once = () => { if (!fin) { fin = true; done(); } };
      anim.onfinish = once;
      setTimeout(once, 420);
    } else done();
  }

  $$('.obj').forEach((o) => o.addEventListener('click', () => open(o.dataset.open)));
  stage.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { e.preventDefault(); close(); return; }
    const a = e.target.closest('a[href^="#"]');
    if (a) { e.preventDefault(); open(a.getAttribute('href').slice(1)); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (!slip.hidden) { const f = slipFor; hideSlip(); f && f.focus(); } else if (current) close(); return; }
    if (e.key === 'Tab' && current) { // keep focus inside the open sheet
      const f = $$('button, a[href], input, textarea, select, [tabindex="0"]', wrap).filter((x) => !x.closest('[hidden]') && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const fromHash = () => { const id = location.hash.slice(1); if (ORDER.includes(id)) open(id, true); else if (current) close(); };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
