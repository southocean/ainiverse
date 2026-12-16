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

const TECH = [['start', 'Start here'], ['short', 'Short form'], ['long', 'Long form']];
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

async function technicality(id) {
  if (!TECH.some(t => t[0] === id)) return notFound();
  const [text, data] = await Promise.all([get(`content/technicality/${id}.md`), get('data/rhythm.json', 'json')]);
  const tabs = TECH.map(([k, name]) => `<a href="#/technicality/${k}"${k === id ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  main.innerHTML = `<nav class="sub" aria-label="Technicality">${tabs}</nav>` + md(text);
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

function notFound() { main.innerHTML = '<article class="md"><h1>Not rendered yet</h1><p><a href="#/">Back to the universes</a></p></article>'; }

async function route() {
  const h = location.hash.replace(/^#\/?/, '');
  document.querySelectorAll('.nav a').forEach(a => a.removeAttribute('aria-current'));
  const mark = sel => { const a = document.querySelector(`.nav a[href="${sel}"]`); if (a) a.setAttribute('aria-current', 'page'); };
  try {
    if (!h) { mark('#/'); await home(); }
    else if (h.startsWith('u/')) { mark('#/'); await universe(h.slice(2)); }
    else if (h === 'toolkit') { mark('#/toolkit'); await page('content/toolkit.md'); }
    else if (h === 'characters') { mark('#/characters'); await page('content/characters.md'); jumps(); }
    else if (h === 'technicality' || h.startsWith('technicality/')) { mark('#/technicality'); await technicality(h.slice(13) || 'start'); }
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
