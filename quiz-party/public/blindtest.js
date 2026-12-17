const THEMES = {
  "Années 80": ["a-ha|Take On Me","Michael Jackson|Billie Jean","Europe|The Final Countdown","Toto|Africa","Cyndi Lauper|Girls Just Want to Have Fun","Desireless|Voyage voyage","Queen|I Want to Break Free","Indochine|L'aventurier"],
  "Années 2000": ["Outkast|Hey Ya","Shakira|Whenever Wherever","The White Stripes|Seven Nation Army","Beyoncé|Crazy in Love","Gnarls Barkley|Crazy","Rihanna|Umbrella","Coldplay|Viva la Vida","Black Eyed Peas|I Gotta Feeling"],
  "Chanson française": ["Joe Dassin|Les Champs-Élysées","Claude François|Alexandrie Alexandra","Michel Sardou|Les lacs du Connemara","Jean-Jacques Goldman|Quand la musique est bonne","Stromae|Alors on danse","France Gall|Ella elle l'a","Téléphone|Un autre monde","Angèle|Balance ton quoi"]
};
const MODES = { shotgun: "Shotgun", novoice: "No voice" };
const el = (tag, text, parent, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; parent?.append(e); return e; };
const panel = el("section", "", document.body); panel.id = "play"; panel.hidden = true;
const audio = new Audio();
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
  const list = await itunes(`${song.artist} ${song.title}${karaoke ? " karaoke" : ""}`);
  return list.find(r => r.previewUrl && norm(r.trackName).includes(norm(song.title)) &&
    (!karaoke || /karaok|instrumental/i.test(`${r.trackName} ${r.artistName} ${r.collectionName}`)))?.previewUrl;
}

function title(t) { panel.replaceChildren(); el("h2", t, panel); show("play"); }
function choose(label, items, pick, back = setup) {
  title(label); const row = el("div", "", panel, "row");
  for (const [text, value] of items) el("button", text, row).onclick = () => pick(value);
  el("button", "Retour", panel, "pink").onclick = back;
}
const backButton = () => el("button", "Retour", panel, "pink").onclick = () => { quit(); setup(); };
function countdown(ms) {
  const end = Date.now() + ms, t = el("h2", "", panel);
  const run = () => { t.textContent = Math.max(0, Math.ceil((end - Date.now()) / 1000)) + " s"; if (t.isConnected && Date.now() < end) setTimeout(run, 200); };
  run();
}
function quit() { clearTimeout(timer); audio.pause(); G = null; send({ type: "game", game: null }); show("menu"); }

function setup() {
  choose("Quel mode ?", Object.entries(MODES).map(([k, v]) => [v, k]), mode => {
    const themes = () => choose("Quel thème ?", [["Aléatoire", "*"], ...Object.keys(THEMES).map(t => [t, t])], theme => {
      const deck = Object.entries(THEMES).filter(([t]) => theme === "*" || t === theme).flatMap(([, l]) => l.map(x => { const [artist, title] = x.split("|"); return { artist, title }; }));
      const all = deck.map(s => s.title);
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
  title("Chargement…"); backButton();
  let url;
  url = await preview(song, g.mode === "novoice");
  if (G !== g) return;
  if (!url) return ++g.fails > g.deck.length ? choose("Aucun extrait trouvé", [], null) : round();
  g.fails = 0; g.song = song; g.done = {};
  audio.src = url;
  stage("type");
  audio.play().catch(() => el("button", "Lancer le son", panel, "mint").onclick = () => audio.play());
}
const scores = () => players.map(p => ({ ...p, score: G.scores[p.id] || 0 })).sort((a, b) => b.score - a.score);
function board() { const row = el("div", "", panel, "row"); for (const p of scores()) row.append(chip({ name: `${p.name} : ${p.score}`, color: p.color })); }
function publish(extra) { send({ type: "game", game: { round: G.n, stage: G.stage, done: G.done, left: G.end - Date.now(), ...extra } }); }

function stage(name, winner) {
  clearTimeout(timer); G.stage = name;
  if (name === "type" || name === "qcm") {
    if (name === "qcm") G.options = shuffle([G.song.title, ...shuffle([...new Set(G.all)].filter(t => t !== G.song.title)).slice(0, 3)]);
    title(name === "type" ? "Écoutez bien !" : "Le QCM est sur vos téléphones !");
    G.end = Date.now() + 10000;
    countdown(10000); board(); backButton();
    publish(name === "qcm" ? { options: G.options } : {});
    timer = setTimeout(() => stage(name === "type" ? "qcm" : "reveal"), 10000);
  } else {
    audio.pause();
    title(`${G.song.title}, de ${G.song.artist}`);
    if (winner) el("p", winner, panel);
    board(); backButton(); publish();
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
  if (ok && G.mode === "shotgun") return stage("reveal", `${p.name} gagne ${points} pt${points > 1 ? "s" : ""} !`);
  if (players.every(x => G.done[x.id])) return stage("reveal");
  publish(G.stage === "qcm" ? { options: G.options } : {});
}
function finish() {
  title("Classement final"); board(); publish({ stage: "end" });
  backButton();
}

let seen = "";
function playerView(g) {
  const locked = !!g.done?.[myId], key = `${g.round}${g.stage}${locked}`;
  if (key === seen) return show("play");
  seen = key;
  const reply = text => text.trim() && send({ type: "answer", round: g.round, text });
  if (locked) return title("Réponse envoyée !");
  if (g.stage === "type") {
    title("Le titre ?");
    const i = el("input", "", panel); i.setAttribute("aria-label", "Titre de la chanson"); i.autocomplete = "off";
    const b = el("button", "Envoyer", panel, "mint");
    b.onclick = () => { reply(i.value); i.select(); };
    i.onkeydown = e => e.key === "Enter" && b.click();
    countdown(g.left);
  } else if (g.stage === "qcm") {
    title("Choisis !");
    for (const o of g.options) el("button", o, panel).onclick = () => reply(o);
    countdown(g.left);
  } else title(g.stage === "end" ? "Partie terminée !" : "Regarde l'écran !");
}

const base = render;
render = msg => {
  if (msg.type === "answer") return answer(msg);
  players = msg.players;
  if (role === "host") { const current = G; base(msg); if (current) show("play"); }
  else if (me && msg.phase === "menu" && msg.game) playerView(msg.game);
  else { seen = ""; base(msg); }
};
document.querySelector('[data-mode="Blindtest"]').onclick = () => solo ? $("soon").textContent = "Le Blindtest se joue pour l'instant avec plusieurs écrans." : setup();
if (role === "host") send({ type: "game", game: null });
if (role === "host") ws.addEventListener("open", () => send({ type: "game", game: null }), { once: true });
