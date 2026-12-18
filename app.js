/* Ainiverse: a tiny hash router over markdown and JSON. No build step. */
const main = document.getElementById('main');
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const get = (p, kind) => fetch(p + '?v=' + Date.now()).then(r => { if (!r.ok) throw new Error(p); return kind === 'json' ? r.json() : r.text(); });

function md(text) {
  const html = marked.parse(text, { gfm: true });
  return '<article class="md">' + html.replace(/<table>/g, '<div class="tbl"><table>').replace(/<\/table>/g, '</table></div>') + '</article>';
}

async function home() {
  const { universes } = await get('data/universes.json', 'json');
  const cards = universes.map(u => `<a class="card" href="#/u/${esc(u.id)}"><span class="tag">${esc(u.status)}</span><h3>${esc(u.name)}</h3><p>${esc(u.tagline)}</p></a>`).join('');
  main.innerHTML = `<section class="hero"><h1>Ainiverse</h1>
    <p>The AI-rendered universes behind Mộng Nam's short films. Each universe has a core law, a world, its beings and a hidden thread. Every short stands on its own; together they tell one story.</p>
    <p>Its sibling, <a href="https://southocean.github.io/namiverse/">Namiverse</a>, collects the real world at its edges. Ainiverse goes one step further.</p></section>
    <div class="grid">${cards}<a class="card" href="#/characters"><span class="tag">Casting</span><h3>Characters</h3><p>Who should lead: 7 shortlisted figures, 30 checked, and how the rival channels are doing.</p></a><a class="card ghost" href="#/toolkit"><span class="tag">Template</span><h3>The next universe</h3><p>How a universe is built: the bible, the episode card, and seven ways to connect shorts.</p></a></div>`;
}

async function page(path) { main.innerHTML = md(await get(path)); }

/* In-page links: the hash belongs to the router, so scroll instead of navigating. */
function jumps() {
  main.querySelectorAll('a[href^="#"]:not([href^="#/"])').forEach(a => a.onclick = e => {
    e.preventDefault();
    document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
  });
}

async function universe(id) {
  const { universes } = await get('data/universes.json', 'json');
  const u = universes.find(x => x.id === id);
  if (!u) return notFound();
  await page(u.content);
}

const subs = n => n < 1e4 ? n.toLocaleString('en') : fmt(n);

function channel(c) {
  const list = (label, vids, base) => vids.length ? `<p class="lab">${label}</p><ul>${vids.map(v => `<li><a href="https://www.youtube.com/${base}${esc(v.id)}">${esc(v.title)}</a> <b>${fmt(v.views)}</b></li>`).join('')}</ul>` : '';
  const stats = [`${subs(c.subscribers)} subscribers`, c.longVideos && `${c.longVideos} long video${c.longVideos > 1 ? 's' : ''}`, c.median && `typical video ${fmt(c.median)}`, `latest ${fmt(c.latest)}, ${c.latestAge}`].filter(Boolean).join(' · ');
  return `<section class="chan"><h3><a href="https://www.youtube.com/@${esc(c.handle)}">${esc(c.name)}</a> <small>@${esc(c.handle)}</small></h3>
    <p class="stats">${esc(stats)}</p>${c.note ? `<p>${esc(c.note)}</p>` : ''}${list('Top long videos', c.top, 'watch?v=')}${list('Top Shorts', c.shorts, 'shorts/')}</section>`;
}

async function market() {
  const d = await get('data/market.json', 'json');
  const best = f => Math.max(...f.channels.flatMap(c => c.top.map(v => v.views)));
  const rows = d.figures.map(f => `<tr><td><a href="#${f.id}"><b>${esc(f.name)}</b></a></td><td class="n">${fmt(f.wiki)}</td><td class="n">${f.channels.length + f.small.length}</td><td class="n">${subs(Math.max(...f.channels.map(c => c.subscribers)))}</td><td class="n">${fmt(best(f))}</td></tr>`).join('');
  const figures = d.figures.map(f => `<h2 id="${f.id}">${esc(f.name)}</h2><p><strong>${esc(f.summary)}</strong></p><p>What they are doing:</p>${marked.parse(f.doing.map(x => '- ' + x).join('\n'))}<div class="chans">${f.channels.map(channel).join('')}</div>${f.small.length ? `<p class="small"><b>Also tried, with the most views we saw on one video:</b> ${f.small.map(([h, v]) => `<a href="https://www.youtube.com/@${esc(h)}">@${esc(h)}</a> ${esc(v)}`).join(' · ')}</p>` : ''}`).join('');
  main.innerHTML = `<article class="md"><p><a href="#/characters">← Characters</a> · <a href="#/characters/patterns">Who succeeds consistently, and why</a> · <a href="#/characters/studios">AI film studios</a></p><h1>Market research: who already makes these figures</h1>
    <p><em>Four famous figures and the YouTube channels where they vlog their own lives. Numbers from ${esc(d.collected)}.</em></p>
    <div class="tbl cat"><table><thead><tr><th>Figure</th><th>Wikipedia readers a year</th><th>Channels found</th><th>Most subscribers</th><th>Best long video</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p><strong>The pattern:</strong> one video can take off, but no channel here has turned a hit into a following. The topics that travel are disgust, secrets, marriage and downfall.</p>
    ${figures}<h2 id="neighbours">Same audience, different approach</h2><p>These channels do not play the figure, but they compete for the same viewers, and they are much bigger.</p><div class="chans">${d.neighbours.map(channel).join('')}</div>
    <h2 id="notes">How to read the numbers</h2><ul><li>A typical video is the middle one when a channel's long videos are ranked by views, so one hit does not distort it. It is left out where we could not work it out.</li><li>Channels were found through YouTube search, so some will be missing. New ones appear every week.</li><li>What they are doing is read from titles, thumbnails and view counts. We have not watched the videos.</li><li>Wikipedia readers: English article, December 2025 to November 2026.</li></ul></article>`;
  jumps();
}

/* Strip plot: one row per channel, one dot per video, log scale. */
async function patterns() {
  const [text, d] = await Promise.all([get('content/patterns.md'), get('data/consistency.json', 'json')]);
  main.innerHTML = md(text);
  const lo = Math.log10(400), hi = Math.log10(5e6), x = v => ((Math.log10(v) - lo) / (hi - lo) * 100).toFixed(2);
  const ticks = [1e3, 1e4, 1e5, 1e6];
  const grid = ticks.map(t => `<i class="gl" style="left:${x(t)}%"></i>`).join('');
  const rows = d.channels.map((c, i) => `<div class="sp-row"><div class="sp-name"><b>${i + 1}. <a href="https://www.youtube.com/@${esc(c.handle)}/videos">${esc(c.name)}</a></b></div><div class="sp-plot">${grid}<i class="med" style="left:${x(c.typical)}%"></i>${c.videos.map(v => { const l = esc(`${v.title}: ${fmt(v.views)} views, ${fmt(v.likes)} likes, ${fmt(v.comments)} comments`); return `<a class="dot" style="left:${x(v.views)}%" href="https://www.youtube.com/watch?v=${esc(v.id)}" aria-label="${l}" data-tip="${l}"></a>`; }).join('')}</div></div>`).join('');
  const table = d.channels.map((c, i) => `<tr><td class="n">${i + 1}</td><td>${esc(c.name)}</td><td class="n">${subs(c.subscribers)}</td><td class="n">${c.videos.length}</td><td class="n">${fmt(c.typical)}</td><td class="n">${fmt(c.weakest)}</td><td class="n">${fmt(Math.max(...c.videos.map(v => v.views)))}</td><td class="n">${c.likes100.toFixed(1)}</td></tr>`).join('');
  document.getElementById('spread').innerHTML = `<div class="spread">${rows}<div class="sp-row sp-axis"><div></div><div class="sp-plot">${ticks.map(t => `<span style="left:${x(t)}%">${fmt(t)}</span>`).join('')}</div></div></div><p class="tip" id="tip" aria-live="polite">Views per video. Point at a dot to see which video it is.</p>
    <div class="tbl cat"><table><thead><tr><th>#</th><th>Channel</th><th>Subscribers</th><th>Vlogs</th><th>Typical views</th><th>Weakest</th><th>Best</th><th>Likes per 100 views</th></tr></thead><tbody>${table}</tbody></table></div>`;
  const tip = document.getElementById('tip');
  main.querySelectorAll('.dot').forEach(a => a.onmouseenter = a.onfocus = () => { tip.textContent = a.dataset.tip; });
  jumps();
}

async function studios() {
  const [text, d] = await Promise.all([get('content/studios.md'), get('data/studios.json', 'json')]);
  main.innerHTML = md(text);
  const now = s => s.audience + s.business, next = s => s.news + s.dated, id = s => 's-' + s.name.toLowerCase().replace(/[^a-z]+/g, '-');
  const bar = v => `<span class="score"><i style="width:${v * 10}%"></i></span> <b>${v}</b>`;
  const out = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`, site = s => out(s.links[0].u, `<b>${esc(s.name)}</b>&nbsp;↗`);
  const ranked = [...d.studios].sort((a, b) => now(b) + next(b) - now(a) - next(a) || next(b) - next(a));
  document.getElementById('studio-table').innerHTML = `<div class="tbl cat"><table><thead><tr><th>#</th><th>Studio</th><th>Now</th><th>Next</th><th>Makes</th><th>Country</th></tr></thead><tbody>${ranked.map((s, i) => `<tr><td class="n">${i + 1}</td><td>${site(s)}<br><a class="more" href="#${id(s)}">Details</a></td><td class="sc">${bar(now(s))}</td><td class="sc">${bar(next(s))}</td><td>${esc(s.genre)}</td><td>${esc(s.country)}</td></tr>`).join('')}</tbody></table></div>`;
  const row = (k, v) => `<p><b>${k}:</b> ${esc(v)}</p>`;
  document.getElementById('studio-cards').innerHTML = ranked.map((s, i) => `<section class="chan" id="${id(s)}"><h3>${i + 1}. ${site(s)} <small>${esc(s.country)}</small></h3><p>${esc(s.what)}</p><p class="visit">${s.links.map(x => out(x.u, esc(x.t) + '&nbsp;↗')).join('')}</p>${row('Now', s.now)}${row('Next', s.next)}${row('Selling point', s.selling)}${row('Audience', s.viewers)}${row('Side business', s.side)}<p class="stats">Audience ${s.audience}/5 · Business ${s.business}/5 · Recent news ${s.news}/5 · Dated releases ${s.dated}/5</p><p class="stats">Sources: ${s.sources.map(x => `<a href="${esc(x.u)}">${esc(x.t)}</a>`).join(' · ')}</p></section>`).join('');
  jumps();
}

function labIndex() {
  main.innerHTML = `<section class="hero"><h1>Writing lab</h1><p>Channels we study, video by video: what they do, why it works, and what we take from it. The distilled recipe lives in the <a href="#/toolkit">Toolkit</a>.</p></section>
    <div class="grid"><a class="card" href="#/lab/tudor"><span class="tag">41 videos · 17.8M views</span><h3>Queen Elizabeth I</h3><p>Elizabeth I vlogs her own life. One character, influencer formats, Shorts that become long videos.</p></a>
    <a class="card" href="#/lab/joyrender"><span class="tag">48 Shorts · 22.8M views</span><h3>JOYRENDER</h3><p>1950s Technicolor comedy Shorts. Mythic figures in modern institutions, one sincere line each.</p></a></div>`;
}

function catalogue(title, list, cols) {
  const rows = [...list].sort((a, b) => b.views - a.views).map((s, i) =>
    `<tr><td class="n">${i + 1}</td><td><a href="https://www.youtube.com/watch?v=${esc(s.id)}">${esc(s.title)}</a></td>${cols.map(c => `<td>${c(s)}</td>`).join('')}<td class="n">${s.seconds >= 60 ? Math.floor(s.seconds / 60) + ':' + String(s.seconds % 60).padStart(2, '0') : s.seconds + 's'}</td><td class="n">${fmt(s.views)}</td><td class="n">${esc(s.date.replace('Premiered ', ''))}</td></tr>`).join('');
  return `<h3>${esc(title)}</h3><div class="tbl cat"><table><thead><tr><th>#</th><th>Title</th>${cols.map(c => `<th>${c.label}</th>`).join('')}<th>Length</th><th>Views</th><th>Posted</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

async function tudor() {
  const [text, data] = await Promise.all([get('content/lab/tudor.md'), get('data/lab/tudor.json', 'json')]);
  const kind = s => esc(s.kind); kind.label = 'Type';
  const table = `<h2 id="catalogue">Catalogue</h2><p>${esc(data.note)}</p>` + catalogue('Long videos', data.long, [kind]) + catalogue('Shorts', data.shorts, [kind]);
  main.innerHTML = md(text).replace('</article>', table + '</article>');
}

async function lab() {
  const [text, data] = await Promise.all([get('content/lab/joyrender.md'), get('data/lab/joyrender.json', 'json')]);
  const rows = [...data.shorts].sort((a, b) => b.views - a.views).map((s, i) =>
    `<tr><td class="n">${i + 1}</td><td><a href="https://www.youtube.com/shorts/${esc(s.id)}">${esc(s.title)}</a></td><td>${esc(s.franchise)}</td><td>${esc(s.format)}</td><td>${s.heart ? '<span class="h">♥</span>' : ''}</td><td class="n">${s.seconds}s</td><td class="n">${fmt(s.views)}</td><td class="n">${esc(s.date)}</td></tr>`).join('');
  const table = `<h2 id="catalogue">Catalogue</h2><p>All ${data.shorts.length} Shorts, sorted by views. ♥ marks a sincere turn. ${esc(data.note)}</p>
    <div class="tbl cat"><table><thead><tr><th>#</th><th>Title</th><th>Franchise</th><th>Format</th><th>Heart</th><th>Length</th><th>Views</th><th>Posted</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  main.innerHTML = md(text).replace('</article>', table + '</article>');
}

const TECH = [['start', 'Start here'], ['short', 'Short form'], ['long', 'Long form'], ['series', 'Making a series'], ['glumlot', 'GLUMLOT’s tips'], ['tools', 'Tools']];
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

async function technicality(id) {
  if (!TECH.some(t => t[0] === id)) return notFound();
  const [text, data] = await Promise.all([get(`content/technicality/${id}.md`), get('data/rhythm.json', 'json')]);
  const tabs = TECH.map(([k, name]) => `<a href="#/technicality/${k}"${k === id ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  main.innerHTML = `<nav class="sub" aria-label="Technicality">${tabs}</nav>` + md(text);
  jumps();
  main.querySelectorAll('.rhythm').forEach(el => {
    el.innerHTML = el.dataset.films.split(',').map(key => {
      const f = data.films[key]; let at = 0;
      const total = f.shots.reduce((a, b) => a + b, 0);
      const mid = [...f.shots].sort((a, b) => a - b)[f.shots.length >> 1];
      const bars = f.shots.map((len, i) => {
        const label = `Shot ${i + 1}, starts ${clock(at)}, lasts ${len.toFixed(1)} s`;
        const a = `<a style="flex-grow:${len}" href="https://www.youtube.com/watch?v=${esc(f.id)}&t=${Math.floor(at)}" title="${label}" aria-label="${label}"></a>`;
        at += len; return a;
      }).join('');
      return `<figure><figcaption><b>${esc(f.title)}</b> <span>${esc(f.by)} · ${f.shots.length} shots in ${clock(total)} · typical shot ${mid.toFixed(1)} s</span></figcaption><div class="strip">${bars}</div></figure>`;
    }).join('') + `<p class="note">${esc(data.note)}</p>`;
  });
}

/* One finished minute, built from the kinds of shot in it. tries = { kind id: number }. Seconds are paid seconds. */
function recipe(d, tries) {
  const rows = d.shots.map(s => ({ ...s, tries: tries[s.id], paid: s.clips * s.seconds * tries[s.id] }));
  return { rows, paid: rows.reduce((a, r) => a + r.paid, 0), cuts: rows.reduce((a, r) => a + r.cuts, 0) };
}

async function economics() {
  const [text, d] = await Promise.all([get('content/economics.md'), get('data/economics.json', 'json')]);
  main.innerHTML = md(text);
  const $ = n => '$' + (n >= 1e3 ? (Math.round(n / 100) * 100).toLocaleString('en') : n >= 20 ? Math.round(n) : n.toFixed(2));
  const num = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + ' million' : (n >= 1e3 ? Math.round(n / 1e3) * 1e3 : Math.round(n)).toLocaleString('en');
  const el = id => document.getElementById(id);
  const table = (heads, rows) => `<div class="tbl cat"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const tools = d.tools.reduce((a, t) => a + t.price, 0), usual = Object.fromEntries(d.shots.map(s => [s.id, s.tries]));

  el('calc').innerHTML = `<div class="picks"><label>Paying for video with<select id="c-p">${d.pay.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label><label>Shorts a month<select id="c-n">${[4, 8, 10, 15, 20].map(n => `<option${n === 10 ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
    ${table(['Kind of shot', 'Cuts in the film', 'Clips made', 'Length', 'Tries each', 'Paid seconds'], [...d.shots.map(s => `<tr><td><b>${esc(s.name)}</b><br><span class="why">${esc(s.why)}</span></td><td class="n">${s.cuts}</td><td class="n">${s.clips || 'none'}</td><td class="n">${s.clips ? s.seconds + ' s' : ''}</td><td class="n">${s.clips ? `<input class="try" type="number" min="1" max="60" value="${s.tries}" data-id="${s.id}" aria-label="Tries for: ${esc(s.name)}">` : ''}</td><td class="n" id="p-${s.id}">0</td></tr>`), '<tr><td><b>One 60-second Short</b></td><td class="n" id="p-cuts"></td><td class="n" id="p-clips"></td><td></td><td></td><td class="n"><b id="p-all"></b></td></tr>'])}<div id="c-out" aria-live="polite"></div>`;

  const draw = () => {
    const tries = { ...usual };
    document.querySelectorAll('.try').forEach(i => { tries[i.dataset.id] = Math.min(60, Math.max(1, Math.round(+i.value) || 1)); });
    const r = recipe(d, tries), p = d.pay.find(x => x.id === el('c-p').value), n = +el('c-n').value;
    r.rows.forEach(x => { el('p-' + x.id).textContent = x.clips ? x.paid : 0; });
    el('p-cuts').textContent = r.cuts; el('p-clips').textContent = r.rows.reduce((a, x) => a + x.clips, 0); el('p-all').textContent = r.paid;
    const fits = p.plan ? Math.floor(p.seconds / r.paid) : n, over = fits < n;
    const month = (p.plan || r.paid * n * p.sec) + tools, made = Math.min(n, fits), each = made ? month / made : 0;
    const big = (v, label) => `<div><b>${v}</b><span>${label}</span></div>`;
    const verdict = !made ? 'This plan cannot finish one Short.' : each <= d.target ? `Inside the $${d.target} target.` : each <= d.limit ? `Over the $${d.target} target, inside the $${d.limit} limit.` : `Over the $${d.limit} limit.`;
    el('c-out').innerHTML = `<div class="bigs">${made ? big($(each), 'per Short') : ''}${big($(month), 'a month, voice and music included')}${p.plan ? big(fits, 'Shorts the plan can make') : ''}${made ? big(num(each / d.rates[1] * 1000), 'views to earn it back') : ''}</div><p><b>${verdict}</b>${over && made ? ` The plan runs out after ${made}, so the cost is shared by ${made}.` : ''}</p>`;
  };
  ['c-p', 'c-n'].forEach(id => { el(id).onchange = draw; });
  document.querySelectorAll('.try').forEach(i => { i.oninput = draw; });
  draw();

  const base = recipe(d, usual).paid;
  el('pays').innerHTML = `<p>The same Short, ${base} paid seconds. Voice and music add $${tools} a month to every row.</p>` + table(['Paying with', 'A month', 'Shorts it makes', 'Video for one Short'], d.pay.map(p => `<tr><td><b>${esc(p.name)}</b></td><td class="n">${p.plan ? '$' + p.plan : 'per second'}</td><td class="n">${p.plan ? Math.floor(p.seconds / base) : 'no limit'}</td><td class="n"><b>${$(p.plan ? p.plan * base / p.seconds : base * p.sec)}</b></td></tr>`));
  el('earn').innerHTML = table(['JoyRender Short', 'Views', ...d.rates.map(r => `At $${r.toFixed(2)}`)], d.joyrender.map(([name, v]) => `<tr><td><b>${esc(name)}</b></td><td class="n">${num(v)}</td>${d.rates.map(r => `<td class="n">${$(v / 1000 * r)}</td>`).join('')}</tr>`));
  jumps();
}

function notFound() { main.innerHTML = '<article class="md"><h1>Not rendered yet</h1><p><a href="#/">Back to the universes</a></p></article>'; }

async function route() {
  const h = location.hash.replace(/^#\/?/, '');
  document.querySelectorAll('.nav a').forEach(a => a.removeAttribute('aria-current'));
  const mark = sel => { const a = document.querySelector(`.nav a[href="${sel}"]`); if (a) a.setAttribute('aria-current', 'page'); };
  try {
    if (!h) { mark('#/'); await home(); }
    else if (h.startsWith('u/')) { mark('#/'); await universe(h.slice(2)); }
    else if (h === 'workflow') { mark('#/workflow'); await page('content/workflow.md'); jumps(); }
    else if (h === 'toolkit') { mark('#/toolkit'); await page('content/toolkit.md'); }
    else if (h === 'characters') { mark('#/characters'); await page('content/characters.md'); jumps(); }
    else if (h === 'characters/studios') { mark('#/characters'); await studios(); }
    else if (h === 'characters/patterns') { mark('#/characters'); await patterns(); }
    else if (h === 'characters/market') { mark('#/characters'); await market(); }
    else if (h === 'technicality' || h.startsWith('technicality/')) { mark('#/technicality'); await technicality(h.slice(13) || 'start'); }
    else if (h === 'economics') { mark('#/economics'); await economics(); }
    else if (h === 'lab') { mark('#/lab'); labIndex(); }
    else if (h === 'lab/joyrender') { mark('#/lab'); await lab(); }
    else if (h === 'lab/tudor') { mark('#/lab'); await tudor(); }
    else notFound();
  } catch (e) { notFound(); }
  window.scrollTo(0, 0);
}

document.getElementById('theme').onclick = () => {
  const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('aiv-theme', next); } catch (e) {}
};
addEventListener('hashchange', route);
route();
