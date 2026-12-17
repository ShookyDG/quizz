const THEMES = {
  "Dessins animés (1990 à aujourd'hui)": ["Jason Paige|Pokémon Theme|Pokémon","SpongeBob|SpongeBob SquarePants Theme|Bob l'éponge","Bowling for Soup|Today Is Gonna Be a Great Day|Phinéas et Ferb","Miraculous|Miraculous|Miraculous","PAW Patrol|PAW Patrol|La Pat' Patrouille","DuckTales|DuckTales|La Bande à Picsou","FLOW|GO!!!|Naruto","Hiroshi Kitadani|We Are|One Piece"],
  "Disney et Pixar": ["Idina Menzel|Let It Go|La Reine des neiges","Elton John|Circle of Life|Le Roi lion","Randy Newman|You've Got a Friend in Me|Toy Story","Auli'i Cravalho|How Far I'll Go|Vaiana","Miguel|Remember Me|Coco","Will Smith|Friend Like Me|Aladdin","Michael Giacchino|Married Life|Là-haut|i","Samuel E. Wright|Under the Sea|La Petite Sirène"],
  "Films et séries": ["John Williams|Hedwig's Theme|Harry Potter|i","Ramin Djawadi|Main Title|Game of Thrones|i","The Rembrandts|I'll Be There for You|Friends","Hans Zimmer|He's a Pirate|Pirates des Caraïbes|i","Celine Dion|My Heart Will Go On|Titanic","Survivor|Eye of the Tiger|Rocky","Ray Parker Jr.|Ghostbusters|SOS Fantômes","John Williams|Imperial March|Star Wars|i"],
  "Chanson internationale": ["Ed Sheeran|Shape of You","The Weeknd|Blinding Lights","Adele|Rolling in the Deep","Bruno Mars|Uptown Funk","Nirvana|Smells Like Teen Spirit","ABBA|Dancing Queen","Queen|Don't Stop Me Now","Luis Fonsi|Despacito"],
  "Chanson actuelle": ["Rosé|APT","HUNTR/X|Golden","Alex Warren|Ordinary","Lady Gaga|Die With a Smile","Billie Eilish|Birds of a Feather","Sabrina Carpenter|Espresso","Olivia Dean|Man I Need","Santa|Popcorn salé"],
  "Jeux vidéo": ["|Super Mario Bros|Super Mario|i","|Legend of Zelda|Zelda|i","Jeremy Soule|Dragonborn|Skyrim|i","C418|Sweden|Minecraft|i","|Green Hill Zone|Sonic|i","Toby Fox|Megalovania|Undertale|i","|Tetris|Tetris|i","|Pac-Man|Pac-Man|i"],
  "Années 80": ["a-ha|Take On Me","Michael Jackson|Billie Jean","Europe|The Final Countdown","Toto|Africa","Cyndi Lauper|Girls Just Want to Have Fun","Desireless|Voyage voyage","Queen|I Want to Break Free","Indochine|L'aventurier"],
  "Années 2000": ["Outkast|Hey Ya","Shakira|Whenever Wherever","The White Stripes|Seven Nation Army","Beyoncé|Crazy in Love","Gnarls Barkley|Crazy","Rihanna|Umbrella","Coldplay|Viva la Vida","Black Eyed Peas|I Gotta Feeling"],
  "Chanson française": ["Joe Dassin|Les Champs-Élysées","Claude François|Alexandrie Alexandra","Michel Sardou|Les lacs du Connemara","Jean-Jacques Goldman|Quand la musique est bonne","Stromae|Alors on danse","France Gall|Ella elle l'a","Téléphone|Un autre monde","Angèle|Balance ton quoi"]
};
const MODES = { shotgun: "Shotgun", novoice: "No voice" };
const el = (tag, text, parent, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; parent?.append(e); return e; };
const panel = el("section", "", document.body); panel.id = "play"; panel.hidden = true;
const audio = new Audio();
const clock = el("div", "", document.body); clock.id = "clock"; clock.hidden = true;
const side = el("aside", "", document.body); side.hidden = true;
el("style", `.theme{font-size:20px;background:#fff}.theme[aria-pressed=true]{background:var(--mint);outline:4px solid #fff}
#clock{position:fixed;z-index:3;top:10px;left:50%;translate:-50%;min-width:64px;padding:4px 14px;border-radius:99px;background:var(--sun);color:var(--ink);font:44px 'Lilita One',sans-serif}
aside{position:fixed;top:80px;right:8px;bottom:8px;width:200px;overflow:auto;display:flex;flex-direction:column;gap:8px}
aside .chip{font-size:18px;padding:6px 8px;overflow-wrap:anywhere}
body.scored{padding-right:220px}
@media(max-width:600px){aside{width:104px}aside .chip{font-size:14px}body.scored{padding-right:118px;padding-left:10px}}
#leave{position:fixed;z-index:2;top:12px;left:12px;font-size:18px;padding:10px 14px}
.flash{position:fixed;inset:0;z-index:5;display:grid;place-content:center;font:52px 'Lilita One',sans-serif;pointer-events:none;animation:pop .5s ease-out}
.good{background:#10a86ee8}.bad{background:#d9264be8;animation:shake .5s}
@keyframes pop{from{scale:.2;rotate:-12deg;opacity:0}70%{scale:1.15}}
@keyframes shake{20%,60%{translate:-24px}40%,80%{translate:24px}}
@media(prefers-reduced-motion:reduce){.flash{animation:none}}`, document.head);
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\(.*?\)|\[.*?\]| - .*/g, "").replace(/[^a-z0-9]/g, "");
const close = (a, b) => {
  a = norm(a); b = norm(b);
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) row = row.reduce((n, _, j) => (j ? n.push(Math.min(n[j-1] + 1, row[j] + 1, row[j-1] + (a[i-1] !== b[j-1]))) : n.push(i), n), []);
  return row[b.length] <= (b.length > 8 ? 2 : b.length > 4 ? 1 : 0);
};
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

let G = null, players = [], timer;
const itunes = term => new Promise(done => {
  const cb = "it" + random(8), s = document.createElement("script");
  const end = r => { clearTimeout(t); delete window[cb]; s.remove(); done(r); };
  const t = setTimeout(() => end([]), 6000);
  window[cb] = d => end(d.results || []); s.onerror = () => end([]);
  s.src = `https://itunes.apple.com/search?media=music&entity=song&limit=15&country=FR&term=${encodeURIComponent(term)}&callback=${cb}`;
  document.head.append(s);
});
async function preview(song, karaoke) {
  karaoke = karaoke && !song.inst;
  const list = await itunes(`${song.artist} ${song.track}${karaoke ? " karaoke" : ""}`);
  return list.find(r => r.previewUrl && norm(r.trackName).includes(norm(song.track)) &&
    (!karaoke || /karaok|instrumental/i.test(`${r.trackName} ${r.artistName} ${r.collectionName}`)))?.previewUrl;
}

function title(t) { panel.replaceChildren(); el("h2", t, panel); show("play"); }
function choose(label, items, pick, back = setup) {
  title(label); const row = el("div", "", panel, "row");
  for (const [text, value] of items) el("button", text, row).onclick = () => pick(value);
  el("button", "Retour", panel, "pink").onclick = back;
}
const backButton = () => el("button", "Retour", panel, "pink").onclick = () => { quit(); setup(); };
function pickThemes(done) {
  title("Choisis un ou plusieurs thèmes");
  const row = el("div", "", panel, "row"), picked = new Set();
  const buttons = Object.keys(THEMES).map(t => {
    const b = el("button", t, row, "theme"); b.setAttribute("aria-pressed", false);
    b.onclick = () => { picked.has(t) ? picked.delete(t) : picked.add(t); b.setAttribute("aria-pressed", picked.has(t)); ok.disabled = !picked.size; };
    return b;
  });
  const ok = el("button", "Valider", panel, "mint"); ok.disabled = true; ok.onclick = () => done([...picked]);
  el("button", "Aléatoire (tous)", panel).onclick = () => done(Object.keys(THEMES));
  el("button", "Retour", panel, "pink").onclick = setup;
}
function quit() { clearTimeout(timer); audio.pause(); G = null; countdown(0); board(); send({ type: "game", game: null }); show("menu"); }
function setup() {
  choose("Quel mode ?", Object.entries(MODES).map(([k, v]) => [v, k]), mode => {
    const themes = () => pickThemes(chosen => {
      const deck = chosen.flatMap(theme => THEMES[theme].map(x => { const [artist, track, answer, inst] = x.split("|"); return { theme, artist, track, title: answer || track, inst }; }));
      const all = deck;
      const start = target => { G = { mode, target, deck: shuffle(deck), all, n: 0, fails: 0, scores: {} }; audio.play().catch(() => {}); round(); };
      mode === "shotgun" ? choose("Partie en combien de points ?", [5, 10, 20].map(n => [n + " pts", n]), start, themes) : start(10);
    });
    themes();
  }, quit);
}

async function round() {
  const g = G; clearTimeout(timer); audio.pause();
  if (g.mode === "shotgun" ? Object.values(g.scores).some(s => s >= g.target) : g.n >= Math.min(g.target, g.deck.length)) return finish();
  const song = g.deck[g.n++ % g.deck.length];
  countdown(0); title("Chargement…"); backButton();
  let url;
  url = await preview(song, g.mode === "novoice");
  if (G !== g) return;
  if (!url) return ++g.fails > g.deck.length ? choose("Aucun extrait trouvé", [], null) : round();
  g.fails = 0; g.song = song; g.done = {}; g.res = {};
  audio.src = url;
  stage("type");
  audio.play().catch(() => el("button", "Lancer le son", panel, "mint").onclick = () => audio.play());
}
const scores = () => players.map(p => ({ name: p.name, color: p.color, score: G.scores[p.id] || 0 })).sort((a, b) => b.score - a.score);
function board(list) {
  side.hidden = !list; document.body.classList.toggle("scored", !!list);
  if (list) side.replaceChildren(el("h3", "Scores"), ...list.map(p => chip({ name: `${p.name} ${p.score}`, color: p.color })));
}
let ticking;
function countdown(ms) {
  clearInterval(ticking);
  const end = Date.now() + ms;
  const run = () => { const left = Math.ceil((end - Date.now()) / 1000); clock.hidden = left <= 0; clock.textContent = left; if (left <= 0) clearInterval(ticking); };
  run(); if (ms > 0) ticking = setInterval(run, 200);
}
function flash(ok, points) {
  const f = el("div", `${ok ? "✔ Bravo !" : "✖ Raté !"} ${points > 0 ? "+" : ""}${points}`, document.body, ok ? "flash good" : "flash bad");
  setTimeout(() => f.remove(), 1600);
}
function publish(extra) { board(scores()); send({ type: "game", game: { round: G.n, stage: G.stage, done: G.done, res: G.res, scores: scores(), left: G.end - Date.now(), ...extra } }); }

function stage(name, winner) {
  clearTimeout(timer); G.stage = name;
  if (name === "type" || name === "qcm") {
    if (name === "qcm") G.options = shuffle([G.song.title, ...shuffle([...new Set(G.all.filter(s => s.theme === G.song.theme).map(s => s.title))].filter(t => t !== G.song.title)).slice(0, 3)]);
    title(name === "type" ? "Écoutez bien !" : "Le QCM est sur vos téléphones !");
    G.end = Date.now() + 10000;
    el("p", "Chanson : donne le titre. Film, série, dessin animé ou jeu : donne son nom.", panel); countdown(10000); backButton();
    publish(name === "qcm" ? { options: G.options } : {});
    timer = setTimeout(() => stage(name === "type" ? "qcm" : "reveal"), 10000);
  } else {
    audio.pause();
    title(G.song.title);
    el("p", `${G.song.track} ${G.song.artist}`.trim() === G.song.title ? "" : [G.song.track, G.song.artist].filter(Boolean).join(" · "), panel);
    if (winner) el("p", winner, panel);
    countdown(0); backButton(); publish();
    timer = setTimeout(round, 5000);
  }
}
function answer(m) {
  if (!G || m.round !== G.n || !["type", "qcm"].includes(G.stage) || G.done[m.id]) return;
  const p = players.find(x => x.id === m.id); if (!p) return;
  const ok = G.stage === "qcm" ? m.text === G.song.title : close(m.text, G.song.title);
  const points = G.stage === "type" ? 2 : 1;
  G.scores[m.id] = (G.scores[m.id] || 0) + (ok ? points : -1);
  G.done[m.id] = true;
  G.res[m.id] = { ok, points: ok ? points : -1 };
  if (ok && G.mode === "shotgun") return stage("reveal", `${p.name} gagne ${points} pt${points > 1 ? "s" : ""} !`);
  if (players.every(x => G.done[x.id])) return stage("reveal");
  publish(G.stage === "qcm" ? { options: G.options } : {});
}
function finish() {
  title("Classement final"); countdown(0); publish({ stage: "end" });
  backButton();
}

let seen = "", clocked = "", flashed = 0;
function playerView(g) {
  board(g.scores);
  const step = g.round + g.stage, result = g.res?.[myId];
  if (step !== clocked) { clocked = step; countdown(["type", "qcm"].includes(g.stage) ? g.left : 0); }
  if (result && flashed !== g.round) { flashed = g.round; flash(result.ok, result.points); }
  const locked = !!g.done?.[myId], key = `${g.round}${g.stage}${locked}`;
  if (key === seen) return show("play");
  seen = key;
  const reply = text => text.trim() && send({ type: "answer", round: g.round, text });
  if (locked) return title("Réponse envoyée !");
  if (g.stage === "type") {
    title("Ta réponse ?");
    const i = el("input", "", panel); i.setAttribute("aria-label", "Titre, film, série ou jeu"); i.autocomplete = "off";
    const b = el("button", "Envoyer", panel, "mint");
    b.onclick = () => { reply(i.value); i.select(); };
    i.onkeydown = e => e.key === "Enter" && b.click();
  } else if (g.stage === "qcm") {
    title("Choisis !");
    for (const o of g.options) el("button", o, panel).onclick = () => reply(o);
  } else title(g.stage === "end" ? "Partie terminée !" : "Regarde l'écran !");
}

const base = render;
render = msg => {
  if (msg.type === "answer") return answer(msg);
  players = msg.players;
  if (role === "host") { const stay = G || !panel.hidden; base(msg); if (stay) show("play"); }
  else if (me && msg.phase === "menu" && msg.game) playerView(msg.game);
  else { seen = clocked = ""; flashed = 0; if (role === "player") { board(); countdown(0); } base(msg); }
};
document.querySelector('[data-mode="Blindtest"]').onclick = () => solo ? $("soon").textContent = "Le Blindtest se joue pour l'instant avec plusieurs écrans." : setup();
if (role === "host") send({ type: "game", game: null });
if (role === "host") ws.addEventListener("open", () => send({ type: "game", game: null }), { once: true });

if (role === "player") {
  const b = el("button", "Retour", document.body); b.id = "leave";
  b.onclick = () => { send({ type: "leave" }); me = null; store("me", "null"); seen = clocked = ""; board(); countdown(0); show("join"); };
} else {
  const b = el("button", "Retour", $("lobby"), "pink");
  b.onclick = () => { if (ws) { ws.onclose = null; ws.close(); } show("home"); };
}
