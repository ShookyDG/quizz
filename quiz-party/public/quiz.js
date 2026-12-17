// flash : question|bonne réponse|3 fausses — prix : question|nombre
const Q = {
"Histoire":{f:["Qui fut le premier empereur des Français ?|Napoléon Ier|Louis XIV|Charlemagne|Napoléon III","Quel mur est tombé en 1989 ?|Le mur de Berlin|La muraille de Chine|Le mur d'Hadrien|Le mur des Lamentations","Qui a peint la chapelle Sixtine ?|Michel-Ange|Léonard de Vinci|Raphaël|Botticelli","Quelle reine d'Égypte a aimé Jules César ?|Cléopâtre|Néfertiti|Hatchepsout|Isis","Qui a mené la France libre en 1940 ?|De Gaulle|Pétain|Clemenceau|Jean Moulin","Quel peuple utilisait les drakkars ?|Les Vikings|Les Romains|Les Mayas|Les Perses"],p:["En quelle année la Bastille a-t-elle été prise ?|1789","En quelle année Christophe Colomb atteint-il l'Amérique ?|1492","En quelle année l'homme a-t-il marché sur la Lune ?|1969","En quelle année a eu lieu la bataille de Marignan ?|1515","En quelle année s'est terminée la Première Guerre mondiale ?|1918"]},
"Géographie":{f:["Capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth","Quel est le plus grand océan ?|Pacifique|Atlantique|Indien|Arctique","Capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver","Dans quel pays est le Machu Picchu ?|Pérou|Mexique|Chili|Bolivie","Quel pays a la forme d'une botte ?|Italie|Grèce|Portugal|Croatie","Quel fleuve traverse Londres ?|La Tamise|La Seine|Le Danube|Le Rhin"],p:["Altitude du mont Blanc, en mètres (arrondie à la centaine) ?|4800","Combien de pays sont membres de l'Union européenne ?|27","Combien la France métropolitaine compte-t-elle de régions ?|13","Longueur de la Loire, en km (à la dizaine) ?|1010","Combien d'États comptent les États-Unis ?|50"]},
"Jeux vidéo":{f:["Comment s'appelle le frère de Mario ?|Luigi|Wario|Toad|Yoshi","Dans Zelda, quel est le nom du héros ?|Link|Zelda|Ganon|Navi","Quel jeu fait empiler des blocs qui tombent ?|Tetris|Pac-Man|Pong|Snake","Qui a créé Minecraft ?|Notch|Miyamoto|Kojima|Gabe Newell","Quelle est la couleur de Sonic ?|Bleu|Rouge|Vert|Jaune","Quelle firme a créé la PlayStation ?|Sony|Nintendo|Sega|Microsoft"],p:["Année de sortie de Super Mario Bros au Japon ?|1985","Combien de fantômes poursuivent Pac-Man ?|4","Année de sortie de la première PlayStation au Japon ?|1994","Combien de Pokémon dans la première génération ?|151"]},
"Culture générale":{f:["Quel est le symbole chimique de l'or ?|Au|Ag|Or|Go","Qui a écrit Les Misérables ?|Victor Hugo|Zola|Balzac|Dumas","Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|Terre","Qui a peint La Joconde ?|Léonard de Vinci|Picasso|Monet|Van Gogh","Quel gaz les plantes absorbent-elles ?|Dioxyde de carbone|Oxygène|Azote|Hélium","Combien de côtés a un hexagone ?|6|5|7|8"],p:["Combien d'os compte un squelette humain adulte ?|206","Combien de dents a un adulte, sagesses comprises ?|32","À quelle température l'eau bout-elle au niveau de la mer (°C) ?|100","Combien de cartes dans un jeu classique sans jokers ?|52"]},
"Film et série":{f:["Qui a réalisé Titanic ?|James Cameron|Spielberg|Nolan|Tarantino","Dans quelle série trouve-t-on Walter White ?|Breaking Bad|Dexter|Lost|Narcos","Quel est le nom du lion dans Le Roi lion ?|Simba|Nala|Scar|Timon","Qui joue Jack Sparrow ?|Johnny Depp|Brad Pitt|Orlando Bloom|Tom Cruise","Quelle école fréquente Harry Potter ?|Poudlard|Beauxbâtons|Durmstrang|Narnia","Qui joue Driss dans Intouchables ?|Omar Sy|Jamel Debbouze|Gad Elmaleh|Dany Boon"],p:["Année de sortie de Titanic ?|1997","Combien de films dans la saga Harry Potter ?|8","Combien de saisons compte Friends ?|10","Année de sortie du premier Star Wars ?|1977"]},
"Sport":{f:["Dans quel sport marque-t-on un essai ?|Rugby|Football|Handball|Golf","Où se joue Roland-Garros ?|Paris|Londres|New York|Melbourne","Quel pays a gagné la Coupe du monde de foot 2018 ?|France|Croatie|Brésil|Allemagne","Quel sport pratique Teddy Riner ?|Judo|Boxe|Lutte|Karaté","Quelle couleur de maillot porte le leader du Tour de France ?|Jaune|Vert|Rouge|Blanc","Quel nageur français a gagné 4 ors à Paris 2024 ?|Léon Marchand|Florent Manaudou|Alain Bernard|Yannick Agnel"],p:["Combien de joueurs dans une équipe de rugby à XV ?|15","Distance d'un marathon, en mètres ?|42195","Année de la première victoire française au Mondial de foot ?|1998","Hauteur d'un panier de basket, en cm ?|305"]},
"Musique":{f:["Combien de cordes a un violon ?|4|5|6|7","Qui chantait Thriller ?|Michael Jackson|Prince|Elvis|Madonna","De quel pays vient le groupe ABBA ?|Suède|Norvège|Angleterre|Danemark","Qui a composé la 9e symphonie avec l'Ode à la joie ?|Beethoven|Mozart|Bach|Chopin","Quel chanteur est surnommé le Taulier ?|Johnny Hallyday|Sardou|Renaud|Cabrel","Quel instrument a des touches noires et blanches ?|Piano|Harpe|Flûte|Trompette"],p:["Combien de touches a un piano classique ?|88","Combien de Beatles y avait-il ?|4","Année de la mort de Michael Jackson ?|2009","Combien de cordes a une guitare classique ?|6"]},
"Record ou fait insolite":{f:["Quel est le plus grand animal actuel ?|Baleine bleue|Éléphant|Girafe|Requin-baleine","Quel est l'animal terrestre le plus rapide ?|Guépard|Lion|Antilope|Lévrier","Quel animal a trois cœurs ?|La pieuvre|Le requin|La girafe|Le ver","Quel aliment bien conservé ne se périme presque jamais ?|Le miel|Le lait|Le pain|Le beurre","Quel est le plus haut sommet au-dessus de la mer ?|Everest|K2|Kilimandjaro|Mont Blanc","Quel mammifère vole vraiment ?|La chauve-souris|L'écureuil volant|L'autruche|Le dauphin"],p:["Record du monde du 100 m d'Usain Bolt, en secondes ?|9.58","Hauteur du Burj Khalifa, en mètres ?|828","Hauteur de la tour Eiffel avec antennes, en mètres ?|330","Combien de vertèbres dans le cou d'une girafe ?|7"]},
"Logique et réflexion":{f:["Suite : 2, 4, 8, 16, ... ?|32|24|30|18","Quel mois a 28 jours ?|Tous les mois|Février seul|Aucun|Janvier","Je suis l'aîné de 3 et le plus jeune de 2 parmi 4. Ma place ?|2e|1er|3e|4e","Tu doubles le 2e d'une course. Tu es... ?|2e|1er|3e|Dernier","Suite : 1, 1, 2, 3, 5, ... ?|8|7|6|10","Qu'est-ce qui pèse le plus : 1 kg de plumes ou 1 kg de plomb ?|Pareil|Le plomb|Les plumes|On ne sait pas"],p:["Une batte et une balle coûtent 110 centimes. La batte coûte 100 de plus. Prix de la balle en centimes ?|5","Combien fait 15 × 14 ?|210","Suite : 1, 4, 9, 16, 25, ... ?|36","5 machines font 5 objets en 5 min. Minutes pour 100 machines et 100 objets ?|5"]}
};
const C = {
"Histoire":["Napoléon Ier","Charles de Gaulle","Marie Curie","Winston Churchill","Nelson Mandela","Louis XIV"],
"Culture générale":["Albert Einstein","Victor Hugo","Pablo Picasso","Simone Veil","Coluche"],
"Film et série":["Omar Sy","Leonardo DiCaprio","Marion Cotillard","Louis de Funès","Brad Pitt","Audrey Tautou"],
"Sport":["Zinédine Zidane","Kylian Mbappé","Teddy Riner","Usain Bolt","Rafael Nadal","Léon Marchand"],
"Musique":["Johnny Hallyday","Michael Jackson","Freddie Mercury","Céline Dion","Stromae","Aya Nakamura"],
"Jeux vidéo":["Shigeru Miyamoto","Hideo Kojima"]
};
const QMODES = { flash: "Flash quiz", prix: "Le juste prix", qui: "Qui est-ce ?" };
const num = t => Number(String(t).replace(/\s/g, "").replace(",", "."));

function quizSetup() {
  choose("Quel mode ?", Object.entries(QMODES).map(([k, v]) => [v, k]), mode => {
    const themes = () => {
      title("Choisis un ou plusieurs thèmes");
      const row = el("div", "", panel, "row"), picked = new Set(), all = Object.keys(mode === "qui" ? C : Q);
      for (const t of all) {
        const b = el("button", t, row, "theme"); b.setAttribute("aria-pressed", false);
        b.onclick = () => { picked.has(t) ? picked.delete(t) : picked.add(t); b.setAttribute("aria-pressed", picked.has(t)); ok.disabled = !picked.size; };
      }
      const points = list => choose("Partie en combien de points ?", [5, 10, 20].map(n => [n + " pts", n]), target => {
        const deck = list.flatMap(t => mode === "qui" ? C[t].map(a => ({ a, theme: t })) : Q[t][mode === "prix" ? "p" : "f"].map(x => { const [q, a, ...w] = x.split("|"); return { q, a, w, theme: t }; }));
        G = { quiz: true, mode, target, deck: shuffle(deck), n: 0, scores: {}, fails: 0 }; quizRound();
      }, themes);
      const ok = el("button", "Valider", panel, "mint"); ok.disabled = true; ok.onclick = () => points([...picked]);
      el("button", "Aléatoire (tous)", panel).onclick = () => points(all);
      el("button", "Retour", panel, "pink").onclick = quizSetup;
    };
    themes();
  }, quit);
}
const quizBack = () => el("button", "Retour", panel, "pink").onclick = () => { quit(); quizSetup(); };

async function quizRound() {
  const g = G; clearTimeout(timer); countdown(0);
  if (Object.values(g.scores).some(s => s >= g.target) || g.n >= g.deck.length) {
    g.stage = "end"; title("Classement final"); board(scores()); quizBack(); return publish();
  }
  const item = g.deck[g.n++];
  title("Question suivante…"); quizBack();
  let img;
  if (g.mode === "qui") {
    const page = await fetch("https://fr.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(item.a)).then(r => r.json()).catch(() => null);
    if (G !== g) return;
    if (!page?.thumbnail) return ++g.fails > 5 ? title("Photos indisponibles") || quizBack() : quizRound();
    img = page.thumbnail.source; g.fails = 0;
  }
  Object.assign(g, { item, img, done: {}, res: {}, answers: {} });
  quizStage(g.mode === "flash" ? "qcm" : "type");
}
function quizStage(stage) {
  clearTimeout(timer); G.stage = stage; const it = G.item;
  if (stage === "reveal") return quizReveal();
  title(it.q || "Qui est-ce ?");
  if (G.img) { const i = el("img", "", panel); i.src = G.img; i.alt = "Célébrité à deviner"; i.style.cssText = "max-height:40vh;max-width:100%;border-radius:20px"; }
  if (stage === "qcm") {
    const others = G.mode === "qui" ? shuffle(Object.values(C).flat().filter(n => n !== it.a)).slice(0, 3) : it.w;
    G.options = shuffle([it.a, ...others]);
    el("p", "Réponds sur ton téléphone : " + G.options.join(" · "), panel);
  } else el("p", G.mode === "prix" ? "Tape un nombre sur ton téléphone." : "Tape son nom sur ton téléphone.", panel);
  G.end = Date.now() + 10000; countdown(10000); quizBack();
  publish({ options: G.options, number: G.mode === "prix" });
  timer = setTimeout(() => quizStage(G.mode === "qui" && stage === "type" ? "qcm" : "reveal"), 10000);
}
function give(id, ok, points) { G.res[id] = { ok, points }; G.scores[id] = (G.scores[id] || 0) + points; }
function quizReveal(winner) {
  G.stage = "reveal"; clearTimeout(timer); countdown(0);
  let info = winner || "";
  if (G.mode === "prix") {
    const target = num(G.item.a), list = Object.entries(G.answers).map(([id, v]) => ({ id, v, gap: Math.abs(v - target) })).sort((a, b) => a.gap - b.gap);
    const exact = list.filter(x => x.gap === 0), win = exact.length ? exact : list.slice(0, 1);
    for (const x of list) win.includes(x) ? give(x.id, true, exact.length ? 2 : 1) : give(x.id, false, 0);
    info = list.map(x => `${players.find(p => p.id === x.id)?.name} : ${x.v}`).join(" · ");
  }
  title("Réponse : " + G.item.a); el("p", info, panel); board(scores()); quizBack(); publish();
  timer = setTimeout(quizRound, 5000);
}
function quizAnswer(m) {
  if (m.round !== G.n || !["type", "qcm"].includes(G.stage) || G.done[m.id]) return;
  const p = players.find(x => x.id === m.id); if (!p) return;
  if (G.mode === "prix") {
    const v = num(m.text); if (!m.text.trim() || !Number.isFinite(v)) return;
    G.answers[m.id] = v;
  }
  G.done[m.id] = true;
  if (G.mode !== "prix") {
    const a = G.item.a, ok = G.stage === "qcm" ? m.text === a : close(m.text, a) || close(m.text, a.split(" ").slice(1).join(" ") || a);
    give(m.id, ok, ok ? (G.mode === "qui" && G.stage === "type" ? 2 : 1) : 0);
    if (ok && G.mode === "flash") return quizReveal(p.name + " a été le plus rapide !");
  }
  if (players.every(x => G.done[x.id])) return quizReveal();
  publish({ options: G.options, number: G.mode === "prix" });
}

const blindAnswer = answer, blindView = playerView;
answer = m => G?.quiz ? quizAnswer(m) : blindAnswer(m);
playerView = g => { blindView(g); const i = panel.querySelector("input"); if (i && g.number) { i.inputMode = "decimal"; i.placeholder = "Un nombre"; } };
document.querySelector('[data-mode="Quiz"]').onclick = () => solo ? $("soon").textContent = "Le Quiz se joue pour l'instant avec plusieurs écrans." : quizSetup();
