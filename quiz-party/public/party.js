// Quiz Party : roue, bonus, malus, camembert, finale
const KINDS = { quiz: ["🧠", "Quiz", "#2ee6a6"], prix: ["💶", "Juste prix", "#ffd23f"], blind: ["🎵", "Blindtest", "#ff4f8b"], logo: ["🏷️", "Logo quiz", "#27c4f5"], ind: ["🔍", "3 indices", "#c77dff"], bonus: ["🎁", "Bonus", "#ff6b35"], malus: ["💀", "Malus", "#444"] };
const WHEEL = [...Array(3)].flatMap(() => ["quiz", "prix", "blind", "logo", "ind", "bonus"]).concat("malus");
const BONUS = { casino: "🎰 Casino", nope: "🙅 Nope", dictateur: "👑 Dictateur" };
const MALUS = ["tete", "victime", "faineant"];
const rnd = a => a[Math.floor(Math.random() * a.length)];
const pname = id => players.find(p => p.id === id)?.name || "?";
const ang = (d, r) => [50 + r * Math.sin(d * Math.PI / 180), 50 - r * Math.cos(d * Math.PI / 180)].map(v => v.toFixed(2));

function wheelSvg() {
  const n = WHEEL.length, a = 360 / n;
  const parts = WHEEL.map((k, i) => {
    const [x0, y0] = ang(i * a, 48), [x1, y1] = ang((i + 1) * a, 48), [tx, ty] = ang((i + .5) * a, 36);
    return `<path d="M50 50L${x0} ${y0}A48 48 0 0 1 ${x1} ${y1}Z" fill="${KINDS[k][2]}" stroke="#1d1250" stroke-width=".6"/><text x="${tx}" y="${ty}" font-size="6" text-anchor="middle" dominant-baseline="central" transform="rotate(${((i + .5) * a).toFixed(1)} ${tx} ${ty})">${KINDS[k][0]}</text>`;
  }).join("");
  const d = document.createElement("div");
  d.style.cssText = "width:min(60vh,420px);position:relative";
  d.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="Roue"><g id="wheelg" style="transform-origin:50px 50px;transform:rotate(${G.rot || 0}deg)">${parts}</g><path d="M46 0H54L50 8Z" fill="#fff" stroke="#1d1250" stroke-width=".8"/></svg>`;
  return d;
}
function pie(n, total, color) {
  let s = "";
  for (let k = 0; k < total; k++) {
    const [x0, y0] = ang(k * 360 / total, 46), [x1, y1] = ang((k + 1) * 360 / total, 46);
    s += `<path d="M50 50L${x0} ${y0}A46 46 0 0 1 ${x1} ${y1}Z" fill="${k < n ? color : "rgba(255,255,255,.18)"}" stroke="#1d1250" stroke-width="1.2"/>`;
  }
  return `<svg viewBox="0 0 100 100" width="64" height="64">${s}</svg>`;
}
function pies() {
  const row = el("div", "", panel, "row");
  for (const p of players) {
    const c = el("div", "", row); c.style.cssText = "text-align:center;font-size:15px";
    c.innerHTML = pie(G.scores[p.id] || 0, G.target, /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : "#fff");
    el("div", p.name + (p.id === G.cur ? " ◀" : ""), c); el("div", (G.bonus[p.id] || []).map(b => BONUS[b].slice(0, 2)).join(" "), c);
  }
}
const partyBack = () => el("button", "Retour", panel, "pink").onclick = quit;
function pub(extra) { publish({ kind: "party", gid: G.gid, cur: G.cur, curName: pname(G.cur), bonus: G.bonus, casino: G.casino, target: G.target, fin: G.fin || 0, options: G.q?.options, intro: G.intro, ...extra }); }

function partySetup() {
  choose("Combien de morceaux de camembert ?", [5, 10, 15].map(n => [n + " morceaux", n]), target => {
    if (!players.length) { title("Aucun joueur connecté"); return partyBack(); }
    G = { quiz: true, party: true, gid: random(4), target, n: 0, scores: {}, out: [], bonus: {}, skip: {}, turn: -1, rot: 0, done: {}, res: {} };
    for (const p of players) { G.scores[p.id] = 0; G.bonus[p.id] = []; }
    audio.play().catch(() => {}); nextTurn();
  }, quit);
}
function nextTurn() {
  const g = G; clearTimeout(timer); audio.pause(); countdown(0);
  g.turn = (g.turn + 1) % players.length; const p = players[g.turn]; g.cur = p.id; g.casino = false; g.fin = 0; g.q = null; g.done = {}; g.res = {};
  g.bonus[p.id] ||= []; g.scores[p.id] ||= 0;
  if (g.skip[p.id] > 0) { g.skip[p.id]--; g.stage = "info"; g.n++; title(`${p.name} passe son tour 😴`); pies(); partyBack(); pub(); timer = setTimeout(nextTurn, 3000); return; }
  g.scores[p.id] >= g.target ? finalStart() : spinStage();
}
function spinStage(msg) {
  G.stage = "spin"; G.n++; G.casino = false; G.q = null;
  title(`${pname(G.cur)}, tourne la roue !`); if (msg) el("p", msg, panel);
  panel.append(wheelSvg()); pies(); partyBack(); pub();
}
function doSpin() {
  const g = G, i = Math.floor(Math.random() * WHEEL.length), a = 360 / WHEEL.length;
  g.stage = "spinning"; g.n++; g.rot = 360 * (Math.ceil(g.rot / 360) + 4) - (i + .5) * a; pub();
  const w = document.getElementById("wheelg"); w.getBoundingClientRect(); w.style.transition = "transform 3s cubic-bezier(.2,.8,.2,1)"; w.style.transform = `rotate(${g.rot}deg)`;
  timer = setTimeout(() => resolve(WHEEL[i]), 3300);
}
function resolve(kind) {
  const g = G, me = g.cur;
  if (KINDS[kind] && !["bonus", "malus"].includes(kind)) return startQuestion(kind);
  g.n++; g.stage = "info";
  if (kind === "bonus") {
    if (g.bonus[me].length >= 2) { timer = setTimeout(() => spinStage("Tu as déjà 2 bonus. Relance !"), 2500); return pub(); }
    const b = rnd(Object.keys(BONUS)); g.bonus[me].push(b);
    title(`🎁 Bonus : ${BONUS[b]}`); pies(); pub(); timer = setTimeout(() => spinStage("Relance la roue !"), 3000); return;
  }
  const m = rnd(MALUS); let txt;
  if (m === "tete") { g.scores[me] = Math.max(0, g.scores[me] - 1); txt = "Tête en l'air : -1 morceau !"; }
  else if (m === "victime") {
    const o = rnd(players.filter(p => p.id !== me)); 
    if (o && g.scores[me] > 0) { g.scores[me]--; g.scores[o.id] = Math.min(g.target, (g.scores[o.id] || 0) + 1); txt = `La victime : 1 morceau offert à ${o.name} !`; } else txt = "La victime : rien à donner, tu as de la chance !";
  } else { g.skip[me] = 1; txt = "Le fainéant : tu passes ce tour et le suivant !"; }
  title("💀 Malus"); el("p", txt, panel); pies(); partyBack(); pub(); timer = setTimeout(nextTurn, 3500);
}
function pickStage() { G.stage = "pick"; G.n++; title(`${pname(G.cur)} choisit le type de question 👑`); pies(); partyBack(); pub(); }

const numOpts = a => { const n = Number(a), s = Math.max(1, Math.round(Math.abs(n) / 10)); const set = new Set([n]); while (set.size < 4) { const v = n + rnd([-3, -2, -1, 1, 2, 3]) * s; if (v >= 0) set.add(Math.round(v * 100) / 100); } return shuffle([...set].map(String)); };
async function build(kind, theme) {
  theme ||= rnd(Object.keys(Q));
  if (kind === "quiz") { const [q, a, ...w] = rnd(Q[theme].f).split("|"); return { type: "quiz", text: `[${theme}] ${q}`, a, options: shuffle([a, ...w]) }; }
  if (kind === "prix") { const [q, a] = rnd(Q[theme].p).split("|"); return { type: "prix", text: `[${theme}] ${q}`, a, options: numOpts(a) }; }
  if (kind === "ind") { const [a, ...clues] = rnd(IND.split(";")).split("|"); return { type: "ind", text: "Qui ou quoi ?", a, clues }; }
  if (kind === "logo") {
    for (let k = 0; k < 6; k++) {
      const [a, pg] = rnd(LOGOS.split(";")).split("|");
      const j = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(pg)).then(r => r.json()).catch(() => null);
      if (/\.svg|logo/i.test(j?.thumbnail?.source || "")) return { type: "logo", text: "Quelle marque ?", a, img: j.thumbnail.source };
    }
  }
  if (kind === "blind") {
    const t = theme && THEMES[theme] ? theme : rnd(Object.keys(THEMES)), all = THEMES[t].map(x => x.split("|"));
    for (let k = 0; k < 5; k++) {
      const [artist, track, answer, inst] = rnd(all), title = answer || track;
      const url = await preview({ artist, track, title, inst }, false);
      if (url) return { type: "blind", text: "Quelle est cette musique ?", a: title, url, options: shuffle([title, ...shuffle([...new Set(all.map(x => x[2] || x[1]))].filter(x => x !== title)).slice(0, 3)]) };
    }
  }
  return build("quiz");
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function startQuestion(kind) {
  const g = G, theme = kind === "quiz" || kind === "prix" ? rnd(Object.keys(Q)) : kind === "blind" ? rnd(Object.keys(THEMES)) : null;
  const cat = theme || (kind === "logo" ? "Marques et logos" : "Personnalités et objets du quotidien");
  g.stage = "intro"; g.n++; g.intro = { kind, cat }; g.q = null;
  title(`${KINDS[kind][0]} ${KINDS[kind][1]}`); el("p", `Catégorie : ${cat}`, panel).style.fontSize = "32px"; el("p", `${pname(g.cur)}, à toi de jouer !`, panel);
  pies(); partyBack(); pub();
  const [q] = await Promise.all([build(kind, theme), sleep(4000)]); if (G !== g) return;
  g.intro = null; g.q = q; g.n++; g.done = {}; g.res = {}; g.shown = 1; show_q();
}
function show_q(msg) {
  const g = G, q = g.q; clearTimeout(timer); audio.pause(); g.stage = q.options ? "qcm" : "type";
  title(g.fin ? `Finale ${g.fin}/2 : ${q.text}` : q.text); el("p", `${pname(g.cur)} répond !`, panel);
  if (q.img) { const i = el("img", "", panel); i.src = q.img; i.alt = "Logo"; i.style.cssText = "max-height:36vh;max-width:100%;background:#fff;padding:8px;border-radius:20px"; }
  if (q.clues) { const box = el("div", "", panel), draw = () => box.replaceChildren(...q.clues.slice(0, g.shown).map((c, k) => el("p", `Indice ${k + 1} : ${c}`))); draw(); [5000, 10000].forEach(d => setTimeout(() => { if (G === g && g.q === q && g.stage === "type") { g.shown++; draw(); pub(); } }, d)); }
  if (q.url) { audio.src = q.url; audio.play().catch(() => el("button", "Lancer le son", panel, "mint").onclick = () => audio.play()); }
  if (q.options) el("p", q.options.join(" · "), panel);
  const ms = q.clues ? 20000 : 10000;
  g.end = Date.now() + ms; countdown(ms); pies(); partyBack(); pub();
  timer = setTimeout(() => verdict(false), ms);
}
function verdict(ok) {
  const g = G, q = g.q; clearTimeout(timer); audio.pause(); countdown(0); g.stage = "reveal";
  const gain = ok && !g.fin ? (g.casino ? 2 : 1) : 0;
  g.scores[g.cur] = Math.min(g.target, g.scores[g.cur] + gain); g.res[g.cur] = { ok, points: gain };
  title(ok ? "✔ Bonne réponse !" : "✖ Raté !"); el("p", "Réponse : " + q.a, panel); pies(); partyBack(); pub();
  if (g.fin) return timer = setTimeout(() => ok ? (g.fin === 2 ? win() : (g.fin = 2, finalQ())) : (g.fin = 0, nextTurn()), 3000);
  timer = setTimeout(nextTurn, 3500);
}
function finalStart() { G.fin = 1; G.stage = "info"; G.n++; title(`🏁 Finale pour ${pname(G.cur)} !`); el("p", "2 questions Quiz à la suite. Une erreur et il faudra attendre ton prochain tour.", panel); pies(); partyBack(); pub(); timer = setTimeout(finalQ, 3500); }
async function finalQ() { const g = G; g.stage = "load"; g.n++; g.q = await build("quiz"); if (G !== g) return; g.n++; g.done = {}; g.res = {}; show_q(); }
function win() { G.stage = "end"; G.n++; title(`🏆 ${pname(G.cur)} gagne la partie !`); pies(); partyBack(); pub(); }

function partyAnswer(m) {
  const g = G, t = m.text;
  if (m.round !== g.n || m.id !== g.cur) return;
  const has = b => g.bonus[m.id]?.includes(b), use = b => g.bonus[m.id].splice(g.bonus[m.id].indexOf(b), 1);
  if (g.stage === "spin") {
    if (t === "spin") doSpin(); else if (t === "bonus:dictateur" && has("dictateur")) { use("dictateur"); pickStage(); }
  } else if (g.stage === "pick") {
    if (t.startsWith("pick:") && ["quiz", "prix", "blind", "logo", "ind"].includes(t.slice(5))) startQuestion(t.slice(5));
  } else if (g.stage === "qcm" || g.stage === "type") {
    if (t === "bonus:casino" && has("casino") && !g.casino && !g.fin) { use("casino"); g.casino = true; return pub({ options: g.q.options }); }
    if (t === "bonus:nope" && has("nope") && !g.fin) { use("nope"); return startQuestion(g.q.type); }
    if (t.startsWith("bonus:") || g.done[m.id]) return;
    g.done[m.id] = true; const a = g.q.a;
    verdict(g.q.options ? t === a : close(t, a));
  }
}
let seen2 = "";
function partyView(g) {
  board(g.scores);
  const step = g.round + g.stage; if (step !== clocked) { clocked = step; countdown(["type", "qcm"].includes(g.stage) ? g.left : 0); }
  const r = g.res?.[myId]; if (r && flashed !== g.round) { flashed = g.round; flash(r.ok, r.points); }
  const mine = g.cur === myId, bonus = g.bonus?.[myId] || [], key = [g.gid, g.round, g.stage, g.cur, g.casino, g.done?.[myId], bonus.join()].join();
  if (key === seen2) return show("play"); seen2 = key;
  const say = t => send({ type: "answer", round: g.round, text: t });
  const btn = (t, f, c) => el("button", t, panel, c).onclick = f;
  if (g.stage === "end") title(`🏆 ${g.curName} gagne !`);
  else if (g.stage === "intro" && g.intro) { title(`${KINDS[g.intro.kind][0]} ${KINDS[g.intro.kind][1]}`); el("p", "Catégorie : " + g.intro.cat); if (mine) el("p", "Prépare-toi !"); }
  else if (g.stage === "spin" && mine) { title("À toi de jouer !"); btn("🎡 Tourner la roue", () => say("spin"), "mint"); if (bonus.includes("dictateur")) btn("👑 Dictateur", () => say("bonus:dictateur")); }
  else if (g.stage === "pick" && mine) { title("Choisis ta question"); for (const k of ["quiz", "prix", "blind", "logo", "ind"]) btn(KINDS[k][0] + " " + KINDS[k][1], () => say("pick:" + k)); }
  else if (["type", "qcm"].includes(g.stage) && mine && !g.done?.[myId]) {
    title(g.fin ? `Finale ${g.fin}/2` : "À toi !");
    if (g.options) for (const o of g.options) btn(o, () => say(o));
    else { const i = el("input", "", panel); i.autocomplete = "off"; i.setAttribute("aria-label", "Ta réponse"); const b = btn("Envoyer", () => i.value.trim() && say(i.value), "mint"); i.onkeydown = e => { if (e.key === "Enter") b(); }; }
    if (!g.fin) { if (g.casino) el("p", "🎰 Mise placée : +2 si tu as bon !"); else if (bonus.includes("casino")) btn("🎰 Miser (+2)", () => say("bonus:casino")); if (bonus.includes("nope")) btn("🙅 Nope : changer de question", () => say("bonus:nope")); }
  } else title(mine ? (g.done?.[myId] ? "Réponse envoyée !" : "Patiente…") : `Au tour de ${g.curName}`);
  if (bonus.length) el("p", "Tes bonus : " + bonus.map(b => BONUS[b]).join(" · "));
}

const quizAnswer0 = quizAnswer; quizAnswer = m => G.party ? partyAnswer(m) : quizAnswer0(m);
const playerView0 = playerView; playerView = g => g.kind === "party" ? partyView(g) : playerView0(g);
document.querySelector('[data-mode="Party"]').onclick = () => solo ? $("soon").textContent = "Le Quiz Party se joue avec plusieurs écrans." : partySetup();
