// Sons, musiques, volume, QR code, infos et effets visuels
const isHost = role !== "player";
let vol = Number(store("vol") ?? 0.7), muted = false, unlocked = false, lastGm = null;
const tracks = { menu: new Audio("quiz-time.mp3"), count: new Audio("quiz-countdown.mp3"), fan: new Audio("victory-fanfare.mp3") };
tracks.menu.loop = tracks.count.loop = true;

// ---- Effets sonores (générés, sans fichier)
let ctx;
function tone(f, d, type = "sine", v = .3, at = 0) {
  if (!isHost || muted || !vol) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v * vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d);
  } catch {}
}
const sfx = {
  ding: () => { tone(880, .25, "triangle"); tone(1320, .4, "triangle", .3, .12); },
  buzz: () => { tone(160, .45, "sawtooth", .25); tone(120, .45, "sawtooth", .25, .05); },
  tick: () => tone(2200, .03, "square", .12),
  beep: () => tone(700, .12, "sine", .3),
  click: () => tone(1000, .04, "triangle", .12),
  bonus: () => [523, 659, 784, 1047].forEach((f, k) => tone(f, .18, "triangle", .25, k * .08))
};
function wheelTicks() {
  const n = Math.max(20, Math.round((G.rot - (wheelTicks.last || 0)) / (360 / 19))); wheelTicks.last = G.rot;
  for (let j = 1; j <= n; j++) setTimeout(sfx.tick, 3000 * (1 - Math.pow(1 - j / n, 1 / 3)));
}

// ---- Effets visuels
el("style", `.confetti{position:fixed;top:-20px;z-index:7;pointer-events:none;font-size:26px;animation:fall linear forwards}
@keyframes fall{to{translate:var(--dx) 110vh;rotate:720deg}}
@keyframes shk{20%,60%{translate:-14px}40%,80%{translate:14px}}
body.shake{animation:shk .5s}
@keyframes pulse{50%{scale:1.3}}
#clock.urgent{background:var(--pink);color:#fff;animation:pulse .5s infinite}
#play>h2,#play>.chip{animation:pop .35s ease-out}
button:not(:disabled):hover{filter:brightness(1.08)}
#tools{position:fixed;z-index:6;left:12px;bottom:12px;display:flex;gap:8px}
#tools button,#infoBtn{font-size:16px;padding:8px 12px;border-radius:12px;box-shadow:0 4px 0 var(--ink)}
#infoBtn{position:fixed;z-index:6;top:12px;left:110px}
.modal{position:fixed;inset:0;z-index:9;background:#1d1250ee;display:grid;place-items:center;padding:20px;overflow:auto}
.modal>div{max-width:640px;text-align:left;display:flex;flex-direction:column;gap:12px;align-items:center}
.modal h2{text-align:center}.modal p{width:100%}
@media(prefers-reduced-motion:reduce){.confetti,body.shake,#clock.urgent{animation:none}}`, document.head);
function confetti(n = 40) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  for (let k = 0; k < n; k++) {
    const c = el("span", rnd(["🎉", "⭐", "🟡", "🟣", "🟢", "🔴", "✨"]), document.body, "confetti");
    c.style.cssText = `left:${Math.random() * 100}vw;--dx:${Math.random() * 200 - 100}px;animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .6}s`;
    setTimeout(() => c.remove(), 5000);
  }
}
const shake = () => { document.body.classList.add("shake"); setTimeout(() => document.body.classList.remove("shake"), 500); };

// ---- Règles
const RULES = {
  shotgun: ["Shotgun (Blindtest)", "Écoute l'extrait. 10 s pour taper le titre : +2 points. Puis 10 s de QCM : +1 point. Seul le premier à répondre juste marque. Une mauvaise réponse retire 1 point. Premier à 5, 10 ou 20 points."],
  novoice: ["No voice (Blindtest)", "Seule la musique est jouée, sans voix. 10 s pour taper le titre (+2), puis 10 s de QCM (+1). Une mauvaise réponse retire 1 point. Une partie dure 10 chansons."],
  flash: ["Flash quiz", "Question à QCM, 10 s. Seul le premier à répondre juste gagne 1 point. Premier à 5, 10 ou 20 points."],
  prix: ["Le juste prix", "Devine un nombre (date, prix, poids…) en 10 s. Le nombre exact rapporte 2 points, sinon le plus proche gagne 1 point."],
  qui: ["Qui est-ce ?", "Trouve la célébrité sur la photo. 10 s pour taper son nom (+2), puis 10 s de QCM (+1)."],
  indices: ["3 indices, 1 réponse", "3 indices arrivent toutes les 5 s. Après le dernier indice, il te reste 10 s (20 s au total) pour trouver la personnalité ou l'objet du quotidien. Plus tu trouves tôt, plus tu gagnes : 3, 2 ou 1 point."],
  logo: ["Logo quiz", "Retrouve la marque d'après son logo. 10 s pour taper le nom (+2), puis 10 s de QCM (+1)."],
  br: ["Battle quiz royale", "Chacun a 3 vies. QCM de 10 s : une mauvaise réponse ou pas de réponse retire 1 vie. À 0 vie, tu es éliminé. Le dernier survivant gagne."],
  party: ["Quiz Party", "À ton tour, tourne la roue. Elle donne un type de question (Quiz, Juste prix, Blindtest : QCM ; Logo quiz, 3 indices : saisie), 10 s pour répondre (20 s pour les 3 indices : un indice toutes les 5 s, puis 10 s après le dernier). Un écran de 4 s annonce le type et la catégorie de la question. Chaque bonne réponse remplit un morceau de ton camembert. Case Bonus : Casino (+2 si tu as bon), Nope (change de question), Dictateur (choisis le type), 2 bonus maximum, puis tu relances. Case Malus : Tête en l'air (-1), La victime (tu donnes 1 morceau à un joueur au hasard), Le fainéant (tu passes 2 tours). Camembert plein : finale de 2 questions Quiz, tout juste pour gagner. Une erreur : tu retentes à ton prochain tour."]
};
function modal(title, ...nodes) {
  const m = el("div", "", document.body, "modal"), box = el("div", "", m);
  m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); el("h2", title, box);
  box.append(...nodes); const close = el("button", "Fermer", box, "pink");
  const off = () => { m.remove(); document.removeEventListener("keydown", esc); }, esc = e => e.key === "Escape" && off();
  close.onclick = off; m.onclick = e => e.target === m && off(); document.addEventListener("keydown", esc); close.focus();
}
function showInfo() {
  const keep = el("p", "☀ Ton écran reste allumé pendant la partie (si ton navigateur l'autorise).");
  const key = isHost ? (G ? (G.party ? "party" : G.mode) : null) : lastGm;
  const list = key && RULES[key] ? [RULES[key]] : Object.values(RULES);
  modal(key && RULES[key] ? "Règles" : "Règles des jeux", keep, ...list.map(([t, d]) => { const p = el("p", ""); el("strong", t + " : ", p); p.append(d); return p; }));
}
function showQR() {
  if (typeof room === "undefined" || !room) return modal("QR code", el("p", "Lance un jeu en mode plusieurs écrans pour afficher le QR code."));
  const url = `${location.origin}/?room=${room}`, box = el("div", ""); box.style.cssText = "background:#fff;padding:16px;border-radius:20px";
  new QRCode(box, { text: url, width: 280, height: 280 });
  const a = el("a", url); a.href = url; a.target = "_blank";
  modal("Scannez pour rejoindre", box, a);
}

// ---- Interface
if (isHost) {
  const tools = el("div", "", document.body); tools.id = "tools";
  const volBtn = el("button", "🔊 Volume", tools);
  volBtn.onclick = () => {
    const r = el("input", ""); r.type = "range"; r.min = 0; r.max = 100; r.value = vol * 100; r.setAttribute("aria-label", "Volume"); r.style.cssText = "width:min(320px,80vw);padding:0";
    const lab = el("p", Math.round(vol * 100) + " %"); lab.style.textAlign = "center";
    r.oninput = () => { vol = r.value / 100; store("vol", vol); lab.textContent = r.value + " %"; };
    const mb = el("button", muted ? "Réactiver le son" : "Couper le son"); mb.onclick = () => { muted = !muted; mb.textContent = muted ? "Réactiver le son" : "Couper le son"; };
    modal("Volume du jeu", r, lab, mb);
  };
  el("button", "▦ QR code", tools).onclick = showQR;
  el("button", "ℹ Infos", tools).onclick = showInfo;
  document.addEventListener("click", e => e.target.closest?.("button") && sfx.click(), true);
} else {
  el("button", "ℹ Infos", document.body).id = "infoBtn"; document.getElementById("infoBtn").onclick = showInfo;
  const f0 = flash; flash = (ok, pts) => { f0(ok, pts); navigator.vibrate?.(ok ? 80 : [150, 60, 150]); };
}
// Saisie mobile (iPhone) : ne jamais reconstruire l'écran pendant qu'on tape, et configurer les champs pour iOS
let typingStep = "";
const pv0 = playerView;
playerView = g => {
  lastGm = g.gm; const step = g.round + g.stage + g.cur;
  if (document.activeElement?.matches?.("#play input") && step === typingStep) return;
  typingStep = step; pv0(g);
};
new MutationObserver(() => document.querySelectorAll("#play input:not([data-ok])").forEach(i => {
  i.dataset.ok = 1; i.type = "text"; i.setAttribute("autocapitalize", "off"); i.setAttribute("autocorrect", "off"); i.spellcheck = false;
  i.enterKeyHint = "send"; i.addEventListener("touchend", () => setTimeout(() => i.focus(), 0));
})).observe(document.body, { childList: true, subtree: true });
el("style", "#play input{font-size:20px;-webkit-user-select:text;user-select:text;-webkit-appearance:none;touch-action:manipulation;pointer-events:auto}", document.head);
const r0 = render; render = m => { if (m.type === "state" && !m.game) lastGm = null; r0(m); };
const pub0 = publish; publish = x => pub0({ gm: G?.party ? "party" : G?.mode, ...x });
document.addEventListener("pointerdown", () => { unlocked = true; if (ctx?.state === "suspended") ctx.resume(); }, { once: true });

// ---- Chef d'orchestre (écran principal)
let cur = null, prevG, prevStage, lastClock;
function setTrack(k, restart) {
  if (cur === k && !restart) return;
  if (cur) tracks[cur].pause();
  cur = k; if (!k) return;
  if (restart) tracks[k].currentTime = 0;
  if (unlocked) tracks[k].play().catch(() => {});
}
function want() {
  if (muted) return null;
  if (!G) return "menu";
  const s = G.stage;
  if (s === "end" || s === "reveal") return "fan";
  if (s === "type" || s === "qcm") return !G.quiz || G.q?.type === "blind" ? null : "count";
  return "menu";
}
if (isHost) setInterval(() => {
  tracks.menu.volume = tracks.count.volume = vol * .5; tracks.fan.volume = vol * .9; audio.volume = vol;
  const s = G?.stage, k = want(), isQ = x => x === "type" || x === "qcm";
  if (G !== prevG) { prevG = G; prevStage = undefined; wheelTicks.last = G?.rot || 0; }
  const changed = s !== prevStage;
  setTrack(k, changed && (k === "fan" || (k === "count" && !isQ(prevStage))));
  if (cur && unlocked && tracks[cur].paused && !tracks[cur].ended && k === cur) tracks[cur].play().catch(() => {});
  if (changed && G) {
    if (s === "reveal") { const r = Object.values(G.res || {}); if (r.some(x => x.ok)) { sfx.ding(); confetti(30); } else { sfx.buzz(); shake(); } }
    else if (s === "end") { sfx.bonus(); confetti(120); }
    else if (s === "spinning") wheelTicks();
    else if (s === "intro") sfx.bonus();
    else if (s === "info" && /Bonus/.test(document.querySelector("#play h2")?.textContent || "")) sfx.bonus();
  }
  prevStage = s;
  const left = clock.hidden ? 0 : Number(clock.textContent) || 0;
  clock.classList.toggle("urgent", left > 0 && left <= 3);
  if (left !== lastClock) { lastClock = left; if (left > 0 && left <= 3) sfx.beep(); }
}, 120);

// ---- Écran toujours allumé (écran principal et téléphones)
// 1) API native Screen Wake Lock  2) secours pour les anciens iPhone : mini-vidéo muette en boucle
let wakeSentinel = null, wakeVideo = null, wakeWanted = false;
async function keepAwake() {
  wakeWanted = true;
  try {
    if ("wakeLock" in navigator && document.visibilityState === "visible" && !wakeSentinel) {
      wakeSentinel = await navigator.wakeLock.request("screen");
      wakeSentinel.addEventListener("release", () => { wakeSentinel = null; });
      return;
    }
  } catch { wakeSentinel = null; }
  if (wakeSentinel || "wakeLock" in navigator && document.visibilityState !== "visible") return;
  if (!wakeVideo) {
    wakeVideo = document.createElement("video");
    wakeVideo.muted = true; wakeVideo.loop = true; wakeVideo.playsInline = true; wakeVideo.setAttribute("playsinline", ""); wakeVideo.setAttribute("aria-hidden", "true");
    wakeVideo.style.cssText = "position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none";
    for (const [src, type] of [["nosleep.mp4", "video/mp4"], ["nosleep.webm", "video/webm"]]) { const s = document.createElement("source"); s.src = src; s.type = type; wakeVideo.append(s); }
    document.body.append(wakeVideo);
  }
  if (wakeVideo.paused) wakeVideo.play().catch(() => {});
}
// Le premier toucher active le verrou (les navigateurs l'exigent pour la vidéo), puis on le garde
["pointerdown", "touchend", "click", "keydown"].forEach(ev => document.addEventListener(ev, () => { if (!wakeSentinel && (!wakeVideo || wakeVideo.paused)) keepAwake(); }, { passive: true }));
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && wakeWanted) { wakeSentinel = null; keepAwake(); } });
window.addEventListener("pageshow", () => wakeWanted && keepAwake());
setInterval(() => { if (wakeWanted && document.visibilityState === "visible" && !wakeSentinel && (!wakeVideo || wakeVideo.paused)) keepAwake(); }, 5000);
keepAwake();
