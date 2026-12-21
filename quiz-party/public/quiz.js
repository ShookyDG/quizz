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
const QMODES = { flash: "Flash quiz", prix: "Le juste prix", qui: "Qui est-ce ?", indices: "3 indices, 1 réponse", logo: "Logo quiz", br: "Battle quiz royale" };
const num = t => Number(String(t).replace(/\s/g, "").replace(",", "."));
let IND = "Napoléon|Je suis né en Corse|On me représente la main dans le gilet|J'ai perdu à Waterloo;Zinédine Zidane|Je suis né à Marseille|J'ai marqué deux têtes en finale en 1998|On m'appelle Zizou;Omar Sy|Je suis né à Trappes|J'ai joué Driss dans Intouchables|Je suis le héros de Lupin;Marie Curie|Je suis née à Varsovie|J'ai reçu deux prix Nobel|J'ai découvert le radium;Michael Jackson|Je suis né dans l'Indiana|Je portais un gant blanc|On m'appelle le Roi de la pop;Léonard de Vinci|J'écrivais à l'envers|J'ai dessiné des machines volantes|J'ai peint la Joconde;Charlie Chaplin|Je suis né à Londres|Je jouais dans des films muets|Mon personnage s'appelle Charlot;Céline Dion|Je suis née au Québec|Je suis la benjamine de 14 enfants|J'ai chanté My Heart Will Go On;Albert Einstein|Je suis né en Allemagne|J'ai reçu le prix Nobel de physique en 1921|On me doit E = mc²;Jean Dujardin|Je suis né à Rueil-Malmaison|J'ai joué OSS 117|J'ai gagné un Oscar pour The Artist;Teddy Riner|Je suis né en Guadeloupe|Je mesure plus de 2 mètres|Je suis judoka et champion olympique;Édith Piaf|Je suis née à Paris|On m'appelait la Môme|J'ai chanté La Vie en rose;Parapluie|Je suis pliable|Je protège de la pluie|Je m'ouvre au-dessus de ta tête;Brosse à dents|J'ai des poils|On me change tous les trois mois|Je suis dans la salle de bain;Réveil|Je suis souvent sur une table de nuit|J'ai des aiguilles ou des chiffres|Je sonne le matin;Frigo|Je ronronne parfois la nuit|Je garde le froid|On y range le lait;Ciseaux|J'ai deux lames|Je coupe le papier|On met les doigts dans mes anneaux;Clé|Je suis en métal|J'ai des dents|J'ouvre une serrure;Miroir|Je suis fragile|Je renvoie ton reflet|Le briser porterait malheur;Oreiller|Je suis doux|On dort dessus|Je suis rempli de plumes ou de mousse;Fourchette|Je suis en métal|J'ai des pointes|On me pique dans l'assiette;Balai|J'ai un long manche|Je ramasse la poussière|Les sorcières me chevauchent;Sablier|Je contiens du sable|Je suis en verre|Je mesure le temps;Grille-pain|Je suis dans la cuisine|Je chauffe|Je fais sauter le pain";
let LOGOS = "Nike|Nike, Inc.;Adidas|Adidas;Apple|Apple Inc.;McDonald's|McDonald's;Coca-Cola|Coca-Cola;Starbucks|Starbucks;Renault|Renault;Peugeot|Peugeot;Citroën|Citroën;Michelin|Michelin;Carrefour|Carrefour;Decathlon|Decathlon (retailer);L'Oréal|L'Oréal;Lacoste|Lacoste;Chanel|Chanel;Louis Vuitton|Louis Vuitton;Orange|Orange S.A.;Air France|Air France;SNCF|SNCF;Danone|Danone;Nestlé|Nestlé;Pepsi|Pepsi;Google|Google;Netflix|Netflix;Spotify|Spotify;Samsung|Samsung;Sony|Sony;Toyota|Toyota;Ferrari|Ferrari;Mercedes-Benz|Mercedes-Benz;BMW|BMW;Volkswagen|Volkswagen;Lego|Lego;IKEA|IKEA;Nutella|Nutella;Haribo|Haribo;Nintendo|Nintendo;Microsoft|Microsoft;Burger King|Burger King;KFC|KFC;Lidl|Lidl;Auchan|Auchan;Fnac|Fnac;Hermès|Hermès;Puma|Puma (brand);Ubisoft|Ubisoft;Amazon|Amazon (company);Visa|Visa Inc.";
const twoStage = m => m === "qui" || m === "logo";

function quizSetup() {
  choose("Quel mode ?", Object.entries(QMODES).map(([k, v]) => [v, k]), mode => {
    const themed = ["flash", "prix", "qui", "br"].includes(mode);
    const themes = () => {
      title("Choisis un ou plusieurs thèmes");
      const row = el("div", "", panel, "row"), picked = new Set(), all = Object.keys(mode === "qui" ? C : Q);
      for (const t of all) {
        const b = el("button", t, row, "theme"); b.setAttribute("aria-pressed", false);
        b.onclick = () => { picked.has(t) ? picked.delete(t) : picked.add(t); b.setAttribute("aria-pressed", picked.has(t)); ok.disabled = !picked.size; };
      }
      const ok = el("button", "Valider", panel, "mint"); ok.disabled = true; ok.onclick = () => points([...picked]);
      el("button", "Aléatoire (tous)", panel).onclick = () => points(all);
      el("button", "Retour", panel, "pink").onclick = quizSetup;
    };
    const points = list => mode === "br" ? begin(mode, list, 0) :
      choose("Partie en combien de points ?", [5, 10, 20].map(n => [n + " pts", n]), target => begin(mode, list, target), themed ? themes : quizSetup);
    themed ? themes() : points(null);
  }, quit);
}
function begin(mode, list, target) {
  if (mode === "br" && players.length < 2) { title("Il faut au moins 2 joueurs"); return quizBack(); }
  const deck = mode === "indices" ? IND.split(";").map(x => { const [a, ...clues] = x.split("|"); return { a, clues }; }) :
    mode === "logo" ? LOGOS.split(";").map(x => { const [a, page] = x.split("|"); return { a, page }; }) :
    list.flatMap(t => mode === "qui" ? C[t].map(x => { const [a, page] = x.split("|"); return { a, page, lang: page ? "en" : "fr", theme: t }; }) : Q[t][mode === "prix" ? "p" : "f"].map(x => { const [q, a, ...w] = x.split("|"); return { q, a, w, theme: t }; }));
  G = { quiz: true, mode, target, deck: shuffle(deck), n: 0, scores: {}, fails: 0, out: [] };
  if (mode === "br") for (const p of players) G.scores[p.id] = 3;
  quizRound();
}
const quizBack = () => el("button", "Retour", panel, "pink").onclick = () => { quit(); quizSetup(); };
const alive = () => players.filter(p => !G.out.includes(p.id));

async function quizRound() {
  const g = G; clearTimeout(timer); countdown(0);
  const over = g.mode === "br" ? alive().length <= 1 : Object.values(g.scores).some(s => s >= g.target);
  if (over || g.n >= g.deck.length) {
    g.stage = "end";
    let heading = "Classement final";
    if (g.mode === "br") { const w = alive().length ? alive() : players.filter(p => g.lastOut?.includes(p.id)); heading = "Vainqueur : " + (w.map(p => p.name).join(" et ") || "personne"); }
    title(heading); board(scores()); quizBack(); return publish({ out: g.out });
  }
  const item = g.deck[g.n++]; g.stage = "load";
  title("Question suivante…"); quizBack();
  let img;
  if (twoStage(g.mode)) {
    const lang = item.lang || (g.mode === "logo" ? "en" : "fr");
    const page = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/` + encodeURIComponent(item.page || item.a)).then(r => r.json()).catch(() => null);
    if (G !== g) return;
    const src = page?.thumbnail?.source;
    if (!src || (g.mode === "logo" && !/\.svg|logo/i.test(src))) return ++g.fails > 8 ? (title("Images indisponibles"), quizBack()) : quizRound();
    img = src; g.fails = 0;
  }
  Object.assign(g, { item, img, done: {}, res: {}, answers: {}, shown: 1 });
  quizStage(["flash", "br"].includes(g.mode) ? "qcm" : "type");
}
function quizStage(stage) {
  const g = G; clearTimeout(timer); g.stage = stage; const it = g.item;
  if (stage === "reveal") return quizReveal();
  title(it.q || (g.mode === "logo" ? "Quelle marque ?" : g.mode === "indices" ? "Qui ou quoi ?" : it.theme === "Géographie" ? "Quel pays a ce drapeau ?" : it.theme === "Jeux vidéo" ? "Quel personnage de jeu vidéo ?" : "Qui est-ce ?"));
  if (g.mode === "br") el("p", alive().map(p => `${p.name} ${"❤".repeat(g.scores[p.id])}`).join(" · "), panel);
  if (g.img) { const i = el("img", "", panel); i.src = g.img; i.alt = "Image à deviner"; i.style.cssText = "max-height:40vh;max-width:100%;border-radius:20px;background:#fff;padding:8px"; }
  if (g.mode === "indices") {
    const box = el("div", "", panel); const draw = () => box.replaceChildren(...it.clues.slice(0, g.shown).map((c, k) => el("p", `Indice ${k + 1} : ${c}`)));
    draw(); [5000, 10000].forEach(d => setTimeout(() => { if (G === g && g.stage === "type") { g.shown++; draw(); publish(); } }, d));
  }
  if (stage === "qcm") {
    const pool = g.mode === "qui" ? C[it.theme].map(x => x.split("|")[0]) : LOGOS.split(";").map(x => x.split("|")[0]);
    g.options = shuffle([it.a, ...(["flash", "br"].includes(g.mode) ? it.w : shuffle(pool.filter(n => n !== it.a)).slice(0, 3))]);
    el("p", "Réponds sur ton téléphone : " + g.options.join(" · "), panel);
  } else el("p", g.mode === "prix" ? "Tape un nombre sur ton téléphone." : "Tape ta réponse sur ton téléphone.", panel);
  const ms = g.mode === "indices" ? 20000 : 10000;
  g.end = Date.now() + ms; countdown(ms); quizBack();
  publish({ options: g.options, number: g.mode === "prix" });
  timer = setTimeout(() => quizStage(twoStage(g.mode) && stage === "type" ? "qcm" : "reveal"), ms);
}
function give(id, ok, points) { G.res[id] = { ok, points }; G.scores[id] = (G.scores[id] || 0) + points; }
function lose(id) {
  G.res[id] = { ok: false, points: -1 }; G.scores[id]--; (G.died ||= []).push(id);
  if (G.scores[id] <= 0) G.out.push(id);
}
function quizReveal(winner) {
  const g = G; g.stage = "reveal"; clearTimeout(timer); countdown(0);
  let info = winner || "";
  if (g.mode === "br") {
    g.died = [];
    for (const p of alive()) if (!g.done[p.id]) lose(p.id);
    g.lastOut = g.died.filter(id => g.out.includes(id));
    info = g.lastOut.length ? "Éliminé(s) : " + players.filter(p => g.lastOut.includes(p.id)).map(p => p.name).join(", ") : "";
  }
  if (g.mode === "prix") {
    const target = num(g.item.a), list = Object.entries(g.answers).map(([id, v]) => ({ id, v, gap: Math.abs(v - target) })).sort((a, b) => a.gap - b.gap);
    const exact = list.filter(x => x.gap === 0), win = exact.length ? exact : list.slice(0, 1);
    for (const x of list) win.includes(x) ? give(x.id, true, exact.length ? 2 : 1) : give(x.id, false, 0);
    info = list.map(x => `${players.find(p => p.id === x.id)?.name} : ${x.v}`).join(" · ");
  }
  title("Réponse : " + g.item.a); el("p", info, panel); board(scores()); quizBack(); publish({ out: g.out });
  timer = setTimeout(quizRound, 5000);
}
function quizAnswer(m) {
  if (m.round !== G.n || !["type", "qcm"].includes(G.stage) || G.done[m.id] || G.out.includes(m.id)) return;
  const p = players.find(x => x.id === m.id); if (!p) return;
  const mode = G.mode, a = G.item.a;
  if (mode === "prix") {
    const v = num(m.text); if (!m.text.trim() || !Number.isFinite(v)) return;
    G.answers[m.id] = v;
  }
  G.done[m.id] = true;
  if (mode === "br") { m.text === a ? G.res[m.id] = { ok: true, points: 0 } : lose(m.id); }
  else if (mode !== "prix") {
    const ok = G.stage === "qcm" ? m.text === a : close(m.text, a) || (mode === "qui" && close(m.text, a.split(" ").slice(1).join(" ") || a));
    give(m.id, ok, !ok ? 0 : mode === "indices" ? 4 - G.shown : mode === "qui" || mode === "logo" ? (G.stage === "type" ? 2 : 1) : 1);
    if (ok && mode === "flash") return quizReveal(p.name + " a été le plus rapide !");
  }
  if (alive().every(x => G.done[x.id])) return quizReveal();
  publish({ options: G.options, number: mode === "prix", out: G.out });
}

const blindAnswer = answer, blindView = playerView;
answer = m => G?.quiz ? quizAnswer(m) : blindAnswer(m);
playerView = g => { blindView(g); if (g.out?.includes(myId) && g.stage !== "end") { title("Tu es éliminé !"); el("p", "Regarde la suite sur l'écran principal.", panel); return; } const i = panel.querySelector("input"); if (i && g.number) { i.placeholder = "Un nombre (ex. 1789 ou 9.58)"; i.enterKeyHint = "send"; } };
document.querySelector('[data-mode="Quiz"]').onclick = () => solo ? $("soon").textContent = "Le Quiz se joue pour l'instant avec plusieurs écrans." : quizSetup();

// Série 2
const MORE_Q = {
"Histoire":{f:["Quelle civilisation a construit les pyramides de Gizeh ?|Les Égyptiens|Les Mayas|Les Grecs|Les Romains","Qui était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV","Qui fut assassiné à Dallas en 1963 ?|John F. Kennedy|Martin Luther King|Abraham Lincoln|Malcolm X","Qui a été brûlée à Rouen en 1431 ?|Jeanne d'Arc|Marie-Antoinette|Catherine de Médicis|Aliénor d'Aquitaine","Quel paquebot a coulé en 1912 ?|Le Titanic|Le France|Le Lusitania|Le Normandie","Qui était le chef gaulois vaincu à Alésia ?|Vercingétorix|Astérix|Clovis|Attila","Quelle ville fut ensevelie par le Vésuve ?|Pompéi|Athènes|Carthage|Troie","Qui fut le premier président des États-Unis ?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams"],p:["En quelle année Napoléon est-il sacré empereur ?|1804","En quelle année les Françaises obtiennent-elles le droit de vote ?|1944","En quelle année débute la Seconde Guerre mondiale ?|1939","En quelle année la peine de mort est-elle abolie en France ?|1981","En quelle année l'euro arrive-t-il en pièces et billets ?|2002"]},
"Géographie":{f:["Capitale du Japon ?|Tokyo|Kyoto|Osaka|Séoul","Capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador","Capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès","Quel est le plus grand pays du monde ?|Russie|Canada|Chine|États-Unis","Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Florence","Quelle mer borde Marseille ?|Méditerranée|Manche|Mer du Nord|Mer Noire","Sur quel continent est l'Égypte ?|Afrique|Asie|Europe|Océanie","Quelle chaîne sépare la France et l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges"],p:["Combien de départements compte la France, outre-mer compris ?|101","Combien de continents compte-t-on habituellement en France ?|5","Combien de pays ont une frontière terrestre avec la France métropolitaine ?|8","Combien de cantons compte la Suisse ?|26"]},
"Jeux vidéo":{f:["Quel héros porte une casquette rouge et une moustache ?|Mario|Sonic|Link|Kirby","Quelle héroïne explore des tombeaux ?|Lara Croft|Samus|Peach|Jill Valentine","Quel Pokémon est jaune et électrique ?|Pikachu|Salamèche|Carapuce|Bulbizarre","Quelle firme a créé la Switch ?|Nintendo|Sony|Sega|Microsoft","Dans quel jeu affronte-t-on des Creepers ?|Minecraft|Fortnite|Roblox|Terraria","Qui est la princesse souvent enlevée par Bowser ?|Peach|Zelda|Daisy|Harmonie","Quel studio a créé GTA ?|Rockstar|Ubisoft|Valve|Capcom","Quelle firme française a créé Assassin's Creed ?|Ubisoft|Ankama|Quantic Dream|Arkane"],p:["Année de sortie de la Game Boy au Japon ?|1989","Année de sortie de la Wii ?|2006","Combien de joueurs par équipe dans League of Legends (mode classique) ?|5","Année de sortie de la Nintendo Switch ?|2017"]},
"Culture générale":{f:["Quelle est la monnaie du Royaume-Uni ?|Livre sterling|Euro|Dollar|Franc","Qui a écrit Le Petit Prince ?|Saint-Exupéry|Jules Verne|Camus|Pagnol","Quel est l'organe qui pompe le sang ?|Le cœur|Le foie|Le poumon|Le rein","Quelle est la formule de l'eau ?|H2O|CO2|O2|NaCl","Quelle planète est surnommée la planète rouge ?|Mars|Jupiter|Vénus|Saturne","Qui a écrit Vingt mille lieues sous les mers ?|Jules Verne|Victor Hugo|Maupassant|Stendhal","Que mesure un thermomètre ?|La température|La pression|L'humidité|Le vent","Quelle abeille pond les œufs ?|La reine|L'ouvrière|Le faux bourdon|La nourrice"],p:["Combien de lettres dans l'alphabet français ?|26","Combien de minutes dans une journée ?|1440","Combien de planètes dans le système solaire ?|8","Combien de jours dans une année bissextile ?|366","Combien de pattes a une araignée ?|8"]},
"Film et série":{f:["Quel est le héros de La Reine des neiges qui est un bonhomme de neige ?|Olaf|Sven|Kristoff|Hans","Dans quelle série y a-t-il le Trône de fer ?|Game of Thrones|Vikings|The Witcher|The Crown","Quel ogre vert vit dans un marais ?|Shrek|Hulk|Sully|Fiona","Qui réalise Le Fabuleux Destin d'Amélie Poulain ?|Jean-Pierre Jeunet|Luc Besson|Claude Zidi|François Ozon","Quelle série se passe au café Central Perk ?|Friends|Seinfeld|How I Met Your Mother|Scrubs","Qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan|Yoda|Han Solo","Quel rat cuisine à Paris ?|Rémy|Stuart|Jerry|Timothée","Dans quel film entend-on « C'est cela, oui » ?|Le Père Noël est une ordure|Les Visiteurs|La Cité de la peur|Les Bronzés font du ski"],p:["Année de sortie des Visiteurs ?|1993","Année de sortie d'Intouchables ?|2011","Combien de nains accompagnent Blanche-Neige ?|7","Année de sortie du premier Toy Story ?|1995"]},
"Sport":{f:["Quel sport pratique Rafael Nadal ?|Tennis|Golf|Football|Cyclisme","Combien d'anneaux sur le drapeau olympique ?|5|4|6|7","Dans quel sport fait-on un strike ?|Bowling|Tennis|Golf|Escrime","Quel pays a inventé le judo ?|Japon|Chine|Corée|Brésil","Quelle ville a accueilli les JO d'été 2024 ?|Paris|Londres|Tokyo|Los Angeles","Quel sport utilise un volant ?|Badminton|Squash|Ping-pong|Padel","Dans quel club Zidane a-t-il fini sa carrière ?|Real Madrid|Juventus|OM|Bordeaux","Quel sport se joue avec un palet ?|Hockey sur glace|Curling seul|Polo|Cricket"],p:["Combien de joueurs dans une équipe de football sur le terrain ?|11","Combien de joueurs dans une équipe de handball sur le terrain ?|7","Combien de joueurs par équipe au volley sur le terrain ?|6","Longueur d'une piscine olympique, en mètres ?|50"]},
"Musique":{f:["Qui chante Papaoutai ?|Stromae|Gims|Soprano|Orelsan","Qui chantait La Vie en rose ?|Édith Piaf|Dalida|Barbara|France Gall","De quel groupe Freddie Mercury était-il le chanteur ?|Queen|The Police|U2|Genesis","Quel duo français porte des casques de robots ?|Daft Punk|Justice|Air|Cassius","Qui chante Alexandrie Alexandra ?|Claude François|Joe Dassin|Sardou|Delpech","Quel instrument joue un batteur ?|La batterie|La basse|Le clavier|La guitare","Qui a composé Les Quatre Saisons ?|Vivaldi|Mozart|Debussy|Haendel","Qui chante Djadja ?|Aya Nakamura|Angèle|Louane|Vitaa"],p:["Combien de notes dans la gamme, de do à si ?|7","Combien de cordes a une basse classique ?|4","Combien de musiciens dans un quatuor ?|4","En quelle année est mort Claude François ?|1978"]},
"Record ou fait insolite":{f:["Quel est le plus grand désert chaud du monde ?|Sahara|Gobi|Kalahari|Atacama","Quel est le plus grand oiseau actuel ?|Autruche|Albatros|Condor|Émeu","Quel animal dort debout ?|Le cheval|Le chat|Le chien|Le lapin","Quel pays a la forme d'un long ruban entre Andes et Pacifique ?|Chili|Pérou|Équateur|Argentine","Quel est le plus petit État du monde ?|Vatican|Monaco|Nauru|Saint-Marin","De quelle couleur est la peau de l'ours polaire ?|Noire|Blanche|Rose|Grise","Quelle est la plus grande île du monde ?|Groenland|Madagascar|Bornéo|Islande","Quel mammifère pond des œufs ?|L'ornithorynque|Le koala|Le castor|La loutre"],p:["Combien d'estomacs ou compartiments gastriques a une vache ?|4","Année d'inauguration de la tour Eiffel ?|1889","Combien de bras a une pieuvre ?|8","Hauteur de l'Everest, en mètres (à la dizaine) ?|8850"]},
"Logique et réflexion":{f:["Suite : 3, 6, 9, 12, ... ?|15|14|18|16","Suite : 100, 90, 81, 73, ... ?|66|65|64|67","Quel intrus ?|Carotte|Pomme|Banane|Cerise","Si hier était lundi, quel jour sera demain ?|Mercredi|Mardi|Jeudi|Dimanche","Le fils de mon père qui n'est pas mon frère, c'est... ?|Moi|Mon oncle|Mon cousin|Mon neveu","Suite : J, F, M, A, M, ... ?|J|S|A|D","Main est à gant ce que pied est à... ?|Chaussette|Chapeau|Bague|Écharpe","Combien de fois peut-on retirer 5 de 25 ?|Une fois|Cinq fois|Quatre fois|Jamais"],p:["Combien fait 7 × 8 + 6 ?|62","La moitié de 2 plus 2 ?|3","Un nénuphar double chaque jour et couvre l'étang en 48 jours. Jours pour la moitié ?|47","Combien de carrés de toutes tailles sur une grille 2 × 2 ?|5","Suite : 2, 3, 5, 7, 11, ... ?|13"]}
};
for (const [t, v] of Object.entries(MORE_Q)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }
const MORE_C = {
"Histoire":["Jeanne d'Arc","Abraham Lincoln","Gandhi","Marie-Antoinette","Jules César"],
"Culture générale":["Louis Pasteur","Salvador Dalí","Frida Kahlo","Stephen Hawking","Coco Chanel"],
"Film et série":["Jean Dujardin","Tom Hanks","Dany Boon","Scarlett Johansson","Charlie Chaplin","Jean Reno"],
"Sport":["Lionel Messi","Cristiano Ronaldo","Tony Parker","Antoine Dupont","Serena Williams","Michael Jordan"],
"Musique":["Taylor Swift","Charles Aznavour","Édith Piaf","Bob Marley","Angèle","Elvis Presley"]
};
for (const [t, v] of Object.entries(MORE_C)) C[t].push(...v);

// Série 3 — flash : question|bonne|3 fausses ; prix : question|nombre
const S3 = {
"Histoire":{f:["Qui a découvert la pénicilline ?|Fleming|Pasteur|Koch|Curie","Quel roi avait six épouses ?|Henri VIII|Louis XV|Charles Quint|Richard III","Quel empire avait pour capitale Constantinople ?|Byzantin|Perse|Mongol|Aztèque","Qui a inventé l'imprimerie à caractères mobiles en Europe ?|Gutenberg|Galilée|Newton|Edison","Quel explorateur a donné son nom à un détroit au sud du Chili ?|Magellan|Cook|Colomb|Cartier","Quel roi de France fut guillotiné en 1793 ?|Louis XVI|Louis XV|Louis XVIII|Charles X","Comment appelait-on le roi en Égypte antique ?|Pharaon|Tsar|Sultan|Shogun"],p:["En quelle année a lieu l'appel du 18 juin ?|1940","En quelle année l'esclavage est-il définitivement aboli en France ?|1848","En quelle année débute la Révolution russe ?|1917","En quelle année débute la Première Guerre mondiale ?|1914"]},
"Géographie":{f:["Capitale de l'Espagne ?|Madrid|Barcelone|Séville|Valence","Capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra","Capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya","Capitale de la Suisse (ville fédérale) ?|Berne|Genève|Zurich|Lausanne","Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne","Dans quel pays se trouve le Taj Mahal ?|Inde|Pakistan|Iran|Népal","Quelle île française a Ajaccio pour grande ville ?|La Corse|La Réunion|La Martinique|Mayotte","Quel pays a pour capitale Oslo ?|Norvège|Suède|Finlande|Danemark"],p:["Combien de pays composent le Royaume-Uni (nations) ?|4","Combien de pays d'Amérique du Sud sont indépendants ?|12","Combien d'étoiles sur le drapeau de l'Union européenne ?|12","Combien de provinces compte le Canada (hors territoires) ?|10"]},
"Jeux vidéo":{f:["Quel jeu culte a des fantômes nommés Blinky et Clyde ?|Pac-Man|Tetris|Frogger|Pong","Qui est le méchant principal de la série Zelda ?|Ganon|Bowser|Eggman|Sephiroth","Qui est l'ennemi de Sonic ?|Dr Eggman|Bowser|Ganon|Wario","Dans quel jeu y a-t-il un Battle Royale avec construction ?|Fortnite|Tetris|FIFA|Myst","Quelle console de Microsoft ?|Xbox|Wii|Dreamcast|PlayStation","Dans quel jeu dirige-t-on la vie de personnages appelés Sims ?|Les Sims|Civilization|SimCity 2000 seul|Spore","Quel héros de Halo est en armure verte ?|Master Chief|Doom Slayer|Samus|Kratos"],p:["Année de sortie de Minecraft en version 1.0 ?|2011","Combien de pièces différentes dans Tetris ?|7","Année de sortie de la PlayStation 2 au Japon ?|2000","Combien de pièces d'or donnent une vie dans Super Mario Bros ?|100"]},
"Culture générale":{f:["Quel est le plus grand organe du corps humain ?|La peau|Le foie|Le cerveau|L'intestin","Qui a formulé la théorie de la relativité ?|Einstein|Newton|Darwin|Tesla","Quelle langue a le plus de locuteurs natifs ?|Mandarin|Anglais|Espagnol|Hindi","Qui a écrit Roméo et Juliette ?|Shakespeare|Molière|Racine|Goethe","Quel métal est liquide à température ambiante ?|Le mercure|Le fer|Le plomb|L'aluminium","Comment appelle-t-on le petit de la vache ?|Le veau|Le poulain|L'agneau|Le faon","Quel est le fruit du chêne ?|Le gland|La châtaigne|La noix|La faîne"],p:["Combien de cases sur un échiquier ?|64","Combien de secondes dans une heure ?|3600","Combien de chromosomes dans une cellule humaine classique ?|46","Combien de signes du zodiaque ?|12"]},
"Film et série":{f:["Quelle série met en scène la famille Simpson ?|Les Simpson|Futurama|South Park|Family Guy","Qui incarne Iron Man au cinéma ?|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo","Quel film met en scène des dinosaures clonés ?|Jurassic Park|King Kong|Godzilla|Avatar","Sur quelle planète vivent les Na'vi ?|Pandora|Tatooine|Arrakis|Krypton","Dans quelle série française Omar Sy joue-t-il Assane Diop ?|Lupin|Braquo|Engrenages|HPI","Qui réalise Pulp Fiction ?|Tarantino|Scorsese|Coppola|Kubrick","Quel est le nom du cow-boy de Toy Story ?|Woody|Buzz|Rex|Zig-Zag"],p:["Année de sortie du Grand Bleu ?|1988","Année de sortie du premier Avatar ?|2009","Combien de films dans la trilogie originale Star Wars ?|3","Combien de saisons compte Breaking Bad ?|5"]},
"Sport":{f:["Quel sport pratique Tony Parker ?|Basket|Handball|Football|Volley","Dans quel sport s'illustre Antoine Dupont ?|Rugby|Football|Athlétisme|Judo","Quel pays a remporté la Coupe du monde de foot 2022 ?|Argentine|France|Brésil|Croatie","Quel est le tournoi de tennis sur gazon du Grand Chelem ?|Wimbledon|Roland-Garros|US Open|Open d'Australie","Quel sport utilise des clubs et des trous ?|Golf|Cricket|Baseball|Polo","Dans quel sport porte-t-on un kimono et des ceintures ?|Judo|Boxe|Escrime|Lutte"],p:["Combien de trous sur un parcours de golf classique ?|18","Durée réglementaire d'un match de football, en minutes ?|90","Combien de joueurs de basket par équipe sur le terrain ?|5","Année des JO d'hiver d'Albertville ?|1992"]},
"Musique":{f:["Qui est surnommé le Roi de la pop ?|Michael Jackson|Elvis|Prince|Bowie","Qui est surnommé le King du rock ?|Elvis Presley|Chuck Berry|Mick Jagger|Lennon","De quelle ville viennent les Beatles ?|Liverpool|Londres|Manchester|Leeds","Qui chante Formidable ?|Stromae|Vianney|Julien Doré|Calogero","Quel instrument a six cordes le plus souvent ?|La guitare|Le violon|Le banjo|La contrebasse","Qui chantait L'Aigle noir ?|Barbara|Piaf|Dalida|Sheila","Quelle chanteuse québécoise a gagné l'Eurovision 1988 ?|Céline Dion|Isabelle Boulay|Lynda Lemay|Garou"],p:["Année de la mort de Johnny Hallyday ?|2017","Combien de lignes sur une portée musicale ?|5","Année de la mort d'Édith Piaf ?|1963","Combien de musiciens dans un trio ?|3"]},
"Record ou fait insolite":{f:["Quel est le plus long fleuve de France ?|La Loire|La Seine|Le Rhône|La Garonne","Quel oiseau peut voler en arrière ?|Le colibri|Le moineau|L'aigle|La mouette","Quel est le plus grand musée de France en fréquentation ?|Le Louvre|Orsay|Pompidou|Quai Branly","Quel animal est connu pour changer de couleur ?|Le caméléon|La grenouille rousse|Le lézard vert|L'iguane","Chez quelle espèce le mâle porte les petits ?|L'hippocampe|Le dauphin|Le kangourou|Le manchot","Quel est le plus profond lac du monde ?|Le Baïkal|Le Tanganyika|Le lac Supérieur|Le Léman"],p:["Combien de cœurs a une pieuvre ?|3","Combien de marches compte environ le Mont-Saint-Michel jusqu'à l'abbaye (à la cinquantaine) ?|350","Combien de bosses a un dromadaire ?|1","Année d'ouverture du tunnel sous la Manche ?|1994"]},
"Logique et réflexion":{f:["Suite : 1, 3, 9, 27, ... ?|81|54|36|72","Suite : 20, 17, 14, 11, ... ?|8|9|7|10","Quel intrus ?|Triangle|Cube|Sphère|Cylindre","Plus j'ai de gardiens, moins je suis gardé. Je suis...|Un secret|Une prison|Un trésor|Un château","Qu'est-ce qui monte et ne redescend jamais ?|L'âge|La fumée seule|La marée|Le soleil","Paul est plus grand que Léa, Léa plus grande que Tom. Qui est le plus petit ?|Tom|Léa|Paul|Impossible à dire"],p:["Combien fait 12 × 12 ?|144","Suite : 1, 8, 27, 64, ... ?|125","Trois amis se serrent tous la main une fois. Combien de poignées de main ?|3","Un quart de 200 ?|50"]}
};
for (const [t, v] of Object.entries(S3)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }

// Série 4
const S4 = {
"Histoire":{f:["Qui fut sacré roi des Francs et se convertit au christianisme ?|Clovis|Pépin le Bref|Dagobert|Mérovée","Quel navigateur portugais a atteint l'Inde par le Cap ?|Vasco de Gama|Magellan|Colomb|Cabral","Qui a peint La Liberté guidant le peuple ?|Delacroix|David|Courbet|Ingres","Quel cardinal fut ministre de Louis XIII ?|Richelieu|Mazarin|Fleury|Retz","Quelle guerre opposa le Nord et le Sud des États-Unis ?|La guerre de Sécession|La guerre d'Indépendance|La guerre de Corée|La guerre froide","Qui fut la première femme élue à l'Académie française ?|Marguerite Yourcenar|Simone de Beauvoir|Colette|George Sand"],p:["En quelle année est tombé le mur de Berlin ?|1989","En quelle année Charlemagne est-il couronné empereur ?|800","En quelle année a lieu le débarquement en Normandie ?|1944","En quelle année Louis XIV est-il mort ?|1715"]},
"Géographie":{f:["Capitale de l'Argentine ?|Buenos Aires|Santiago|Lima|Montevideo","Capitale de la Grèce ?|Athènes|Thessalonique|Sparte|Patras","Capitale de l'Égypte ?|Le Caire|Alexandrie|Louxor|Gizeh","Dans quel pays se trouve la ville de Marrakech ?|Maroc|Tunisie|Algérie|Égypte","Quel désert couvre une grande partie de la Mongolie ?|Gobi|Sahara|Namib|Atacama","Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Messine|Bosphore|Ormuz"],p:["Combien d'océans compte-t-on généralement ?|5","Combien de Länder compte l'Allemagne ?|16","Altitude du Kilimandjaro, en mètres (à la centaine) ?|5900"]},
"Jeux vidéo":{f:["Quel personnage rose aspire ses ennemis ?|Kirby|Jigglypuff|Peach|Yoshi","Quel est le dinosaure vert compagnon de Mario ?|Yoshi|Koopa|Rex|Birdo","Dans Pokémon, quel objet sert à capturer ?|La Poké Ball|Le Pokédex|La Baie|La Potion","Quel jeu de Riot est un jeu de tir tactique ?|Valorant|Overwatch|Apex|Halo","Quel héros de God of War ?|Kratos|Geralt|Ezio|Dante","Quel est le métier de Mario à l'origine le plus connu ?|Plombier|Boulanger|Maçon|Pompier"],p:["Année de sortie de Fortnite ?|2017","Année de sortie de Tetris (création en URSS) ?|1984","Combien de personnages jouables dans Mario Kart sur Super Nintendo ?|8","Année de sortie de GTA V ?|2013"]},
"Culture générale":{f:["Quel est le symbole chimique du fer ?|Fe|Fr|F|Ir","Qui a écrit L'Étranger ?|Camus|Sartre|Gide|Proust","Quelle planète a les anneaux les plus visibles ?|Saturne|Mars|Vénus|Mercure","Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le baht","Qui a écrit les fables « Le Corbeau et le Renard » ?|La Fontaine|Perrault|Molière|Voltaire","Quel organe filtre le sang pour produire l'urine ?|Le rein|La rate|Le cœur|L'estomac"],p:["Combien de cartes dans un jeu de tarot ?|78","Combien de couleurs dans l'arc-en-ciel traditionnel ?|7","Combien de pions par joueur au début d'une partie d'échecs (toutes pièces) ?|16","Combien de semaines dans une année ?|52"]},
"Film et série":{f:["Quel est le nom du robot compacteur de Pixar ?|WALL-E|R2-D2|Baymax|Bender","Qui réalise Inception ?|Christopher Nolan|Ridley Scott|James Cameron|Denis Villeneuve","Quelle série se déroule à Hawkins ?|Stranger Things|Riverdale|Dark|Twin Peaks","Qui joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Sophie Marceau|Eva Green","Quel acteur joue dans La Grande Vadrouille avec Bourvil ?|Louis de Funès|Fernandel|Jean Gabin|Belmondo","Quel film raconte l'histoire d'un clown-poisson disparu ?|Le Monde de Nemo|Gang de requins|Ponyo|Luca"],p:["Année de sortie de La Boum ?|1980","Année de sortie d'E.T. ?|1982","Combien de films dans la trilogie du Seigneur des anneaux ?|3","Année de sortie de La Reine des neiges ?|2013"]},
"Sport":{f:["Dans quel sport fait-on un ippon ?|Judo|Boxe|Escrime|Tir","Quel sprinteur est surnommé l'éclair ?|Usain Bolt|Carl Lewis|Yohan Blake|Justin Gatlin","Quel club de foot joue au Vélodrome ?|Marseille|Lyon|Paris|Lille","Quelle course automobile dure une journée dans la Sarthe ?|Les 24 Heures du Mans|Le Dakar|Monte-Carlo|Indy 500","Quel sport pratique Florent Manaudou ?|Natation|Athlétisme|Aviron|Voile","Quel art martial coréen est olympique ?|Taekwondo|Karaté|Kung-fu|Aïkido"],p:["Tous les combien d'années ont lieu les JO d'été ?|4","Combien de joueurs dans une équipe de rugby à XIII ?|13","Année des JO de Barcelone ?|1992","Combien de points vaut un essai au rugby à XV ?|5"]},
"Musique":{f:["Qui chante Je veux ?|Zaz|Louane|Indila|Camille","Quel chanteur belge chantait Ne me quitte pas ?|Jacques Brel|Adamo|Arno|Stromae","Quel groupe français chante L'Aventurier ?|Indochine|Téléphone|Noir Désir|Trust","Quelle chanteuse interprète Rolling in the Deep ?|Adele|Duffy|Amy Winehouse|Sia","Quel instrument est associé à Louis Armstrong ?|La trompette|Le piano|Le violon|La flûte","Qui a composé La Flûte enchantée ?|Mozart|Verdi|Wagner|Rossini"],p:["Combien de cordes a un ukulélé classique ?|4","Année de la mort de Freddie Mercury ?|1991","Combien de membres dans le groupe ABBA ?|4","Année de sortie de l'album Thriller ?|1982"]},
"Record ou fait insolite":{f:["Quel animal terrestre est le plus lourd ?|L'éléphant d'Afrique|L'hippopotame|Le rhinocéros|La girafe","Quel pays est devenu le plus peuplé du monde ?|Inde|États-Unis|Indonésie|Russie","Quel oiseau ne vole pas mais nage très bien ?|Le manchot|La mouette|Le canard|Le cygne","Quel animal produit la soie ?|Le ver à soie|L'abeille|La fourmi|L'escargot","Quel est le plus grand poisson ?|Le requin-baleine|Le requin blanc|Le thon|L'espadon","Quelle plante carnivore se referme sur les insectes ?|La dionée|Le cactus|La fougère|Le lierre"],p:["Combien de pattes a un insecte ?|6","Combien de paires de côtes a un humain en général ?|12","Année du premier vol du Concorde ?|1969","Année du premier homme dans l'espace ?|1961"]},
"Logique et réflexion":{f:["Suite : 5, 10, 20, 40, ... ?|80|60|70|100","Suite : A, C, E, G, ... ?|I|H|J|K","Quel intrus ?|Marteau|Violon|Flûte|Piano","Qu'est-ce qui a des dents mais ne mange pas ?|Un peigne|Un chien|Une porte|Une chaise","Plus on m'enlève, plus je grandis. Je suis...|Un trou|Une ombre|Une dette|Un nuage","Demain de la veille d'aujourd'hui, c'est...|Aujourd'hui|Hier|Demain|Après-demain"],p:["Combien fait 9 × 9 - 1 ?|80","Suite : 64, 32, 16, 8, ... ?|4","Combien de faces a un cube ?|6","Une douzaine et demie, combien d'unités ?|18"]}
};
for (const [t, v] of Object.entries(S4)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }

// Série 5
const S5 = {
"Histoire":{f:["Quel roi a fait de Versailles le siège de la cour ?|Louis XIV|Henri IV|Louis XIII|François Ier","Quelle civilisation a bâti Chichén Itzá ?|Les Mayas|Les Incas|Les Grecs|Les Khmers","Qui dirigeait l'URSS à la chute du mur de Berlin ?|Gorbatchev|Staline|Brejnev|Lénine","Quel empereur a donné son nom au code civil français de 1804 ?|Napoléon|Auguste|Constantin|Charlemagne","Qui fut le premier homme à marcher sur la Lune ?|Neil Armstrong|Buzz Aldrin|Youri Gagarine|Michael Collins"],p:["En quelle année François Mitterrand est-il élu président ?|1981","En quelle année Jeanne d'Arc délivre-t-elle Orléans ?|1429","En quelle année débute la Ve République ?|1958"]},
"Géographie":{f:["Capitale de la Russie ?|Moscou|Saint-Pétersbourg|Kiev|Minsk","Capitale de la Chine ?|Pékin|Shanghai|Hong Kong|Canton","Capitale de la Belgique ?|Bruxelles|Anvers|Liège|Bruges","Dans quelle ville est la statue de la Liberté ?|New York|Washington|Boston|Chicago","Quel pays a pour capitale Dakar ?|Sénégal|Mali|Côte d'Ivoire|Guinée"],p:["Combien de pays voisins a la Suisse ?|5","Combien d'émirats composent les Émirats arabes unis ?|7"]},
"Jeux vidéo":{f:["Quel est le nom du plombier vert ?|Luigi|Waluigi|Wario|Toad","Quel jeu de football est édité par Konami ?|eFootball|EA Sports FC|Rocket League|Football Manager","Dans quel jeu incarne-t-on Geralt de Riv ?|The Witcher|Skyrim|Dark Souls|Diablo","Quel personnage de Nintendo est un gorille à cravate ?|Donkey Kong|King Kong|Diddy|Bowser","Quel jeu mêle voitures et football ?|Rocket League|Gran Turismo|Forza|Need for Speed"],p:["Année de sortie de la Nintendo 64 au Japon ?|1996","Année de sortie de la première Xbox ?|2001","Combien de joueurs par équipe dans Valorant ?|5"]},
"Culture générale":{f:["Quelle est la capitale mondiale surnommée la Ville Lumière ?|Paris|Londres|Rome|Las Vegas","Quel gaz respirons-nous pour vivre ?|L'oxygène|L'azote|L'hélium|Le méthane","Qui a écrit Le Comte de Monte-Cristo ?|Dumas|Hugo|Balzac|Flaubert","Quelle est la plus grosse planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus","Comment appelle-t-on un polygone à cinq côtés ?|Pentagone|Hexagone|Octogone|Quadrilatère"],p:["Combien d'années dans un siècle et demi ?|150","Combien de grammes dans une livre en France (usage courant) ?|500","Combien de degrés dans un angle droit ?|90"]},
"Film et série":{f:["Quel sorcier est le directeur de Poudlard ?|Dumbledore|Rogue|Voldemort|Hagrid","Dans quel film une voiture voyage dans le temps ?|Retour vers le futur|Cars|Taxi|Drive","Qui a réalisé Le Grand Bleu ?|Luc Besson|Gérard Pirès|Francis Veber|Claude Lelouch","Quelle série suit des braqueurs aux masques de Dalí ?|La Casa de Papel|Narcos|Lupin|Ozark","Quel est le nom du génie dans Aladdin ?|Génie|Iago|Jafar|Abu"],p:["Année de sortie de Matrix ?|1999","Année de sortie de Jurassic Park ?|1993","Combien de films dans la trilogie Retour vers le futur ?|3"]},
"Sport":{f:["Quel sport se joue à Wimbledon ?|Tennis|Cricket|Rugby|Polo","Quel pays a organisé la Coupe du monde de foot 1998 ?|France|Brésil|Italie|Allemagne","Quelle discipline pratique Renaud Lavillenie ?|Saut à la perche|Saut en hauteur|Javelot|Décathlon","Dans quel sport parle-t-on de « home run » ?|Baseball|Basket|Golf|Handball","Quel sport se pratique sur un tatami ?|Judo|Natation|Ski|Aviron"],p:["Combien d'épreuves compte le décathlon ?|10","Combien d'épreuves compte un triathlon ?|3","Longueur d'un terrain de tennis, en mètres (arrondie) ?|24"]},
"Musique":{f:["Qui chante Je l'aime à mourir ?|Francis Cabrel|Voulzy|Souchon|Goldman","Quel groupe chantait Hey Jude ?|Les Beatles|Les Rolling Stones|Queen|Les Who","Qui chante Alors on danse ?|Stromae|David Guetta|Gims|Soprano","Quel DJ français a sorti Titanium ?|David Guetta|Bob Sinclar|Kungs|DJ Snake",],p:["Combien de saisons dans l'œuvre de Vivaldi ?|4","Année de la mort de Bob Marley ?|1981","Combien de musiciens dans un duo ?|2"]},
"Record ou fait insolite":{f:["Quel est le plus grand continent ?|L'Asie|L'Afrique|L'Europe|L'Amérique","Quel animal a la plus longue trompe ?|L'éléphant|Le tapir|Le fourmilier|Le moustique","Quel animal peut régénérer un membre ?|L'axolotl|Le chat|Le pigeon|Le lapin","Quel est l'os le plus long du corps humain ?|Le fémur|Le tibia|L'humérus|La colonne","Quel arbre fait partie des plus hauts du monde ?|Le séquoia|L'olivier|Le pommier|Le saule"],p:["Année de l'ouverture du canal de Suez ?|1869","Combien de minutes met environ la lumière du Soleil pour atteindre la Terre ?|8"]},
"Logique et réflexion":{f:["Suite : 2, 6, 12, 20, ... ?|30|28|24|32","Suite : 81, 27, 9, 3, ... ?|1|0|2|6","Quel intrus : 3, 7, 11, 15, 18 ?|18|15|11|7","Qu'est-ce qui a un col mais pas de tête ?|Une bouteille|Un chapeau|Un soulier|Un gant","Si tous les chats sont des animaux et Félix est un chat, Félix est...|Un animal|Un chien|Rien|On ne sait pas"],p:["Combien fait 25 × 4 ?|100","Suite : 1, 2, 6, 24, ... ?|120","Combien de fois le chiffre 1 apparaît-il de 1 à 20 ?|12"]}
};
for (const [t, v] of Object.entries(S5)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }
const C5 = {
"Histoire":["Charlemagne","François Mitterrand"],
"Culture générale":["Isaac Newton","Ernest Hemingway"],
"Film et série":["Keanu Reeves","Sophie Marceau","Johnny Depp","Emma Watson"],
"Sport":["Antoine Griezmann","Roger Federer","Simone Biles"],
"Musique":["David Guetta","Adele","Rihanna"]
};
for (const [t, v] of Object.entries(C5)) C[t].push(...v);

// Série 6
const S6 = {
"Histoire":{f:["Quel général carthaginois a franchi les Alpes avec des éléphants ?|Hannibal|Scipion|Attila|Spartacus","Quel esclave gladiateur a mené une révolte contre Rome ?|Spartacus|Maximus|Brutus|Néron","Quel roi de France fut vainqueur à Marignan ?|François Ier|Louis XII|Henri II|Charles VIII","Quelle famille dirigeait Florence à la Renaissance ?|Les Médicis|Les Borgia|Les Sforza|Les Habsbourg","Qui était la reine de France guillotinée en 1793 ?|Marie-Antoinette|Catherine de Médicis|Anne d'Autriche|Joséphine"],p:["En quelle année est signé l'édit de Nantes ?|1598","En quelle année Napoléon est-il vaincu à Waterloo ?|1815","En quelle année Guillaume le Conquérant gagne-t-il à Hastings ?|1066"]},
"Géographie":{f:["Capitale de l'Italie ?|Rome|Milan|Naples|Turin","Capitale de l'Allemagne ?|Berlin|Munich|Hambourg|Francfort","Capitale du Pérou ?|Lima|Cuzco|Quito|La Paz","Quel pays a pour capitale Bangkok ?|Thaïlande|Vietnam|Cambodge|Laos","Quelle ville est célèbre pour ses canaux et ses gondoles ?|Venise|Florence|Bruges|Amsterdam"],p:["Combien de pays ont une frontière avec la Belgique ?|4","Combien d'îles principales forment le Japon ?|4","Combien de fuseaux de 15 degrés fait le tour du globe ?|24"]},
"Jeux vidéo":{f:["Quel jeu met en scène un hérisson bleu ?|Sonic|Crash|Spyro|Rayman","Quel héros français sans bras ni jambes ?|Rayman|Titeuf|Spyro|Klonoa","Quel jeu de Mojang est fait de blocs ?|Minecraft|Roblox|Lego Island|Tetris","Dans Mario Kart, quel objet fait glisser ?|La banane|L'étoile|Le champignon|La fleur","Quel renard est l'ami de Sonic ?|Tails|Knuckles|Shadow|Fox"],p:["Année de sortie de Pokémon Rouge et Vert au Japon ?|1996","Année de sortie de Pac-Man ?|1980","Combien de boutons colorés d'action sur une manette PlayStation (symboles) ?|4"]},
"Culture générale":{f:["Quel est le symbole chimique de l'argent ?|Ag|Au|Ar|Al","Qui a écrit Germinal ?|Zola|Balzac|Hugo|Maupassant","Qui a sculpté Le Penseur ?|Rodin|Michel-Ange|Claudel|Bartholdi","Quel est le féminin de « cerf » ?|La biche|La chevrette|La daine|La laie","Comment s'appelle le petit du cheval ?|Le poulain|Le veau|L'ânon|Le faon"],p:["Combien de faces a un dé classique ?|6","Combien de jours compte le mois de septembre ?|30","Combien de lettres compte le mot « anticonstitutionnellement » ?|25"]},
"Film et série":{f:["Quel est le nom du chien d'Obélix ?|Idéfix|Milou|Rantanplan|Pluto","Quel est le chien de Tintin ?|Milou|Idéfix|Bill|Snoopy","Qui joue Forrest Gump ?|Tom Hanks|Tom Cruise|Robin Williams|Bruce Willis","Quel super-héros est Bruce Wayne ?|Batman|Superman|Flash|Spider-Man","Quelle série française suit une agence d'acteurs ?|Dix pour cent|HPI|Engrenages|Plus belle la vie"],p:["Année de sortie d'Amélie Poulain ?|2001","Année de sortie du film Les Choristes ?|2004","Combien de saisons compte Game of Thrones ?|8"]},
"Sport":{f:["Quel sport pratique Kylian Mbappé ?|Football|Rugby|Basket|Athlétisme","Quelle nageuse française fut championne olympique en 2004 sur 400 m nage libre ?|Laure Manaudou|Camille Muffat|Coralie Balmy|Charlotte Bonnet","Quel sport se pratique avec un fleuret ?|Escrime|Tir à l'arc|Golf|Hockey","Quelle course cycliste finit souvent sur les Champs-Élysées ?|Tour de France|Giro|Vuelta|Paris-Roubaix","Dans quel sport fait-on des paniers ?|Basket|Volley|Handball|Tennis"],p:["Combien de sets faut-il gagner pour remporter Roland-Garros chez les hommes ?|3","Année de la deuxième étoile de l'équipe de France de foot ?|2018","Combien de cartons jaunes entraînent l'expulsion dans un match de foot ?|2"]},
"Musique":{f:["Qui chante La Bohème ?|Aznavour|Brel|Bécaud|Brassens","Qui chante Les Champs-Élysées ?|Joe Dassin|Claude François|Sardou|Dutronc","Quelle famille d'instruments inclut la trompette ?|Les cuivres|Les cordes|Les bois|Les percussions","Qui chante Balance ton quoi ?|Angèle|Louane|Juliette Armanet|Clara Luciani","Qui a composé La Lettre à Élise ?|Beethoven|Chopin|Mozart|Liszt"],p:["Combien de touches noires par octave sur un piano ?|5","Année de sortie de la chanson Alors on danse ?|2009","Combien de cordes a un violoncelle ?|4"]},
"Record ou fait insolite":{f:["Quel est le plus grand félin ?|Le tigre|Le lion|Le jaguar|Le puma","Quel animal est réputé pour sa mémoire et sa trompe ?|L'éléphant|Le tapir|Le morse|Le rhinocéros","Quel oiseau peut tourner la tête à environ 270 degrés ?|La chouette|Le pigeon|Le perroquet|Le paon","Quel métal précieux sert aux médailles de champion ?|L'or|Le bronze|Le cuivre|Le zinc","Quel est le plus petit os du corps humain ?|L'étrier|La rotule|La clavicule|Le coccyx"],p:["Combien de dents de lait compte un enfant ?|20","Année du naufrage du Titanic ?|1912","Combien de ventricules a le cœur humain ?|2"]},
"Logique et réflexion":{f:["Suite : 4, 9, 16, 25, ... ?|36|30|35|49","Suite : Z, Y, X, W, ... ?|V|U|T|S","Qu'est-ce qui a des aiguilles mais ne coud pas ?|Une horloge|Une couturière|Un balai|Un peigne","Qu'est-ce qui se casse dès qu'on le nomme ?|Le silence|Le verre|Le secret gardé|La glace","Quel intrus : lundi, mardi, avril, jeudi ?|Avril|Lundi|Mardi|Jeudi"],p:["Combien fait la moitié de 1000 moins 1 ?|499","Suite : 7, 14, 28, 56, ... ?|112","Combien de côtés ont ensemble un triangle et un carré ?|7"]}
};
for (const [t, v] of Object.entries(S6)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }

// Série 7
const S7 = {
"Histoire":{f:["Quel roi de France est surnommé « le Bon Roi » et associé à la poule au pot ?|Henri IV|Saint Louis|Louis XII|François Ier","Quelle civilisation écrivait en hiéroglyphes au bord du Nil ?|Égyptienne|Sumérienne|Grecque|Romaine","Qui a dirigé l'Allemagne nazie ?|Hitler|Mussolini|Franco|Staline","Quel savant grec a crié « Eurêka » ?|Archimède|Pythagore|Socrate|Euclide"],p:["En quelle année Louis XVI est-il exécuté ?|1793","En quelle année est signé le traité de Versailles ?|1919","En quelle année a lieu la révolte étudiante en France dite « de Mai » ?|1968"]},
"Géographie":{f:["Capitale de la Suède ?|Stockholm|Oslo|Helsinki|Copenhague","Capitale de l'Autriche ?|Vienne|Salzbourg|Berne|Prague","Capitale de l'Irlande ?|Dublin|Belfast|Cork|Édimbourg","Quel pays a pour capitale Varsovie ?|Pologne|Hongrie|Roumanie|Bulgarie","Quelle ville française est surnommée la Ville rose ?|Toulouse|Albi|Nîmes|Perpignan"],p:["Combien de pays scandinaves au sens strict ?|3","Combien de départements compte la Bretagne administrative ?|4"]},
"Jeux vidéo":{f:["Quel jeu Nintendo permet de vivre sur une île avec des animaux ?|Animal Crossing|Splatoon|Pikmin|Kirby","Dans quel jeu lance-t-on des oiseaux sur des cochons ?|Angry Birds|Candy Crush|Fruit Ninja|Snake","Quel héros porte une capuche dans Assassin's Creed II ?|Ezio|Altaïr seul|Connor|Bayek","Quelle entreprise a créé la Mega Drive ?|Sega|Sony|Atari|Nintendo","Dans quel jeu y a-t-il des Pikmin ?|Pikmin|Zelda|Metroid|Star Fox"],p:["Année de sortie de la PlayStation 4 ?|2013","Année de sortie d'Animal Crossing New Horizons ?|2020","Combien de joueurs maximum dans Mario Kart 8 en ligne ?|12"]},
"Culture générale":{f:["Quel est le symbole chimique du carbone ?|C|Ca|Co|Cr","Qui a écrit Notre-Dame de Paris ?|Victor Hugo|Dumas|Zola|Stendhal","Quelle couleur obtient-on avec bleu et jaune en peinture ?|Vert|Orange|Violet|Marron","Quel instrument sert à voir les étoiles ?|Le télescope|Le microscope|Le stéthoscope|Le baromètre","Quel est le contraire de « nocturne » ?|Diurne|Matinal|Lunaire|Solaire"],p:["Combien de cartes reçoit chaque joueur à la belote ?|8","Combien de centimètres dans un mètre ?|100","Combien de mois ont 31 jours ?|7"]},
"Film et série":{f:["Quel est le métier d'Indiana Jones ?|Archéologue|Pilote|Détective|Médecin","Qui joue le rôle principal dans The Artist ?|Jean Dujardin|Omar Sy|Romain Duris|Guillaume Canet","Quel film met en scène un parrain nommé Vito Corleone ?|Le Parrain|Scarface|Heat|Casino","Quelle série se déroule dans un hôpital avec Meredith Grey ?|Grey's Anatomy|Dr House|Urgences|Scrubs","Quel personnage dit habiter « sous l'océan » dans un ananas ?|Bob l'éponge|Patrick|Nemo|Sébastien"],p:["Année de sortie du Roi lion (dessin animé) ?|1994","Année de sortie de Bienvenue chez les Ch'tis ?|2008","Combien de saisons compte Stranger Things ?|5"]},
"Sport":{f:["Quel sport pratiquait Laura Flessel ?|L'escrime|Le judo|Le tir|La boxe","Quel pays est le berceau du sumo ?|Japon|Chine|Mongolie|Corée","Dans quel sport utilise-t-on un guidon et des pédales ?|Cyclisme|Aviron|Ski|Équitation","Quel sport collectif se joue dans l'eau ?|Water-polo|Handball|Hockey|Netball","Quel maillot récompense le meilleur grimpeur du Tour ?|À pois|Vert|Blanc|Jaune"],p:["Combien de joueurs par équipe au water-polo dans l'eau ?|7","Année des JO de Londres les plus récents ?|2012","Combien de points vaut un panier à longue distance au basket ?|3"]},
"Musique":{f:["Quel chanteur est connu pour Sarbacane ?|Francis Cabrel|Alain Souchon|Renaud|Bashung","Quelle chanteuse chante Moi Lolita ?|Alizée|Lorie|Priscilla|Jenifer","Quel groupe chante We Will Rock You ?|Queen|AC/DC|Kiss|Muse","Quel instrument joue un violoniste ?|Le violon|La viole de gambe|La harpe|La guitare","Qui chante Bella ?|Gims|Soprano|Black M|Dadju"],p:["Année de la mort de Daniel Balavoine ?|1986","Année de la première victoire d'ABBA à l'Eurovision ?|1974","Combien de temps dans une mesure à quatre quatre ?|4"]},
"Record ou fait insolite":{f:["Quel animal est le plus lent parmi ceux-ci ?|Le paresseux|La tortue de course|Le chat|Le lièvre","Quel insecte fabrique du miel ?|L'abeille|La guêpe|La mouche|La fourmi","Quel est le plus grand reptile actuel ?|Le crocodile marin|Le python|Le varan|La tortue luth","Quel animal a une poche pour porter son petit ?|Le kangourou|Le lapin|Le singe|Le cheval","Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter"],p:["Combien de pattes a une fourmi ?|6","Année d'invention officielle du World Wide Web (proposition) ?|1989","Combien de lunes a la Terre ?|1"]},
"Logique et réflexion":{f:["Suite : 1, 2, 4, 7, 11, ... ?|16|15|14|18","Quel intrus : 2, 4, 6, 9, 10 ?|9|2|6|10","Qu'est-ce qui a un pied mais ne marche pas ?|Un champignon|Un chien|Un enfant|Un canard","Si A est avant B et C est avant A, qui est premier ?|C|A|B|Impossible","Suite : lundi, mercredi, vendredi, ... ?|Dimanche|Samedi|Mardi|Jeudi"],p:["Combien fait 1000 ÷ 8 ?|125","Suite : 2, 5, 11, 23, ... ?|47","Combien de diagonales a un carré ?|2"]}
};
for (const [t, v] of Object.entries(S7)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }

// Série 8
const S8 = {
"Histoire":{f:["Quel peuple a fondé la ville de Carthage ?|Les Phéniciens|Les Romains|Les Grecs|Les Égyptiens","Qui fut Premier ministre britannique pendant l'essentiel de la Seconde Guerre mondiale ?|Churchill|Chamberlain|Attlee|Thatcher","Quel roi a signé l'édit de Nantes ?|Henri IV|Louis XIV|Henri III|Charles IX","Quelle muraille protégeait la Chine au nord ?|La Grande Muraille|Le mur d'Hadrien|La ligne Maginot|Le mur de l'Atlantique"],p:["En quelle année débute la construction du mur de Berlin ?|1961","En quelle année l'abolition des privilèges est-elle votée en France ?|1789"]},
"Géographie":{f:["Capitale de Cuba ?|La Havane|Santiago|Kingston|Caracas","Capitale de la Tunisie ?|Tunis|Sfax|Sousse|Alger","Quel pays a pour capitale Nairobi ?|Kenya|Tanzanie|Ouganda|Éthiopie","Quel est le plus grand pays d'Amérique du Sud ?|Brésil|Argentine|Pérou|Colombie"],p:["Combien de pays composent le Benelux ?|3","Combien de pays bordent la Manche ?|2"]},
"Jeux vidéo":{f:["Quelle chasseuse de primes est l'héroïne de Metroid ?|Samus|Peach|Lara|Aloy","Qui est l'héroïne de Horizon Zero Dawn ?|Aloy|Ellie|Samus|Jill","Quel jeu de Valve utilise des portails ?|Portal|Half-Life|Dota|Left 4 Dead","Quel personnage jaune mange des pastilles ?|Pac-Man|Pikachu|Homer|Wario"],p:["Année de sortie de The Legend of Zelda au Japon ?|1986","Année de sortie de la PlayStation 5 ?|2020"]},
"Culture générale":{f:["Quel est le symbole chimique du sodium ?|Na|So|S|Sn","Qui a écrit Candide ?|Voltaire|Rousseau|Diderot|Montesquieu","Qui a peint Les Tournesols ?|Van Gogh|Monet|Renoir|Cézanne","Comment appelle-t-on la peur des araignées ?|Arachnophobie|Claustrophobie|Agoraphobie|Acrophobie"],p:["Combien de millimètres dans un mètre ?|1000","Combien d'années compte un millénaire ?|1000"]},
"Film et série":{f:["Quelle fée accompagne Peter Pan ?|Clochette|Marraine|Morgane|Flora","Quel film suit un panda qui fait du kung-fu ?|Kung Fu Panda|Madagascar|Zootopie|Rio","Qui joue Jack dans Titanic ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp","Quelle série met en scène le roi Arthur d'Alexandre Astier ?|Kaamelott|Merlin|Vikings|Hero Corp"],p:["Année de sortie de Shrek ?|2001","Année de sortie de Gladiator ?|2000"]},
"Sport":{f:["Quel sport pratique Novak Djokovic ?|Tennis|Football|Ski|Natation","Dans quel sport dit-on « échec et mat » ?|Les échecs|Les dames|Le go|Le bridge","Quel sport se pratique sur un green ?|Golf|Tennis|Rugby|Hockey","Quelle nation est surnommée les All Blacks au rugby ?|Nouvelle-Zélande|Australie|Afrique du Sud|Fidji"],p:["Année des JO d'été de Pékin ?|2008","Combien de joueurs par équipe au baseball en défense ?|9"]},
"Musique":{f:["Qui chante Ella, elle l'a ?|France Gall|Jeanne Mas|Mylène Farmer|Lio","Qui chante Foule sentimentale ?|Alain Souchon|Voulzy|Cabrel|Renaud","Quel groupe chante Africa ?|Toto|Queen|Europe|a-ha","Quel instrument a des pédales et de grands tuyaux ?|L'orgue|La harpe|L'accordéon|Le tuba"],p:["Année de sortie de la chanson Papaoutai ?|2013","Combien de cordes a une contrebasse le plus souvent ?|4"]},
"Record ou fait insolite":{f:["Quelle est la plus petite planète du système solaire ?|Mercure|Mars|Vénus|Neptune","Quel animal a des empreintes digitales très proches des nôtres ?|Le koala|Le chat|Le cheval|Le dauphin","Quel oiseau pond les plus gros œufs ?|L'autruche|L'aigle|Le cygne|L'oie","Quel est le métal le plus léger ?|Le lithium|L'aluminium|Le fer|Le titane"],p:["Année du premier Tour de France ?|1903","Combien de pattes a un crabe, pinces comprises ?|10"]},
"Logique et réflexion":{f:["Suite : 10, 9, 7, 4, ... ?|0|1|2|3","Qu'est-ce qui a des villes mais pas de maisons ?|Une carte|Un livre|Un désert|Un rêve","Quel intrus : carré, cercle, triangle, cube ?|Cube|Carré|Cercle|Triangle","Qu'est-ce qui est plein de trous mais retient l'eau ?|Une éponge|Un filet|Une passoire|Un seau"],p:["Combien fait 6 × 6 × 6 ?|216","Suite : 3, 4, 7, 11, 18, ... ?|29"]}
};
for (const [t, v] of Object.entries(S8)) { Q[t].f.push(...v.f); Q[t].p.push(...v.p); }
const C8 = {
"Géographie":["Christophe Colomb","Marco Polo","Jacques-Yves Cousteau","Thomas Pesquet"],
"Jeux vidéo":["Satoru Iwata","Markus Persson","Gabe Newell"],
"Record ou fait insolite":["Neil Armstrong","Youri Gagarine","Philippe Croizon"],
"Logique et réflexion":["Blaise Pascal","René Descartes","Garry Kasparov","Alan Turing"]
};
for (const [t, v] of Object.entries(C8)) (C[t] ||= []).push(...v);

// Qui est-ce : catégories spéciales (format « nom » ou « nom|page Wikipédia anglaise »)
C["Jeux vidéo"] = "Mario|Mario;Luigi|Luigi;Link|Link (The Legend of Zelda);Zelda|Princess Zelda;Sonic|Sonic the Hedgehog;Pikachu|Pikachu;Kirby|Kirby (character);Donkey Kong|Donkey Kong (character);Yoshi|Yoshi;Bowser|Bowser (character);Princesse Peach|Princess Peach;Lara Croft|Lara Croft;Master Chief|Master Chief (Halo);Kratos|Kratos (God of War);Crash Bandicoot|Crash Bandicoot (character);Samus Aran|Samus Aran;Ryu|Ryu (Street Fighter);Steve|Steve (Minecraft);Creeper|Creeper (Minecraft);Ezio|Ezio Auditore;Geralt de Riv|Geralt of Rivia;Cloud|Cloud Strife;Sora|Sora (Kingdom Hearts);Rayman|Rayman (character);Wario|Wario;Toad|Toad (Mario);Tails|Miles \"Tails\" Prower;Knuckles|Knuckles the Echidna;Dr Eggman|Doctor Eggman;Ganondorf|Ganon;Mega Man|Mega Man (character);Spyro|Spyro (character);Isabelle|Isabelle (Animal Crossing);Ellie|Ellie (The Last of Us);Aloy|Aloy;Solid Snake|Solid Snake;Sans|Sans (Undertale);Mewtwo|Mewtwo;Dracaufeu|Charizard;Bulbizarre|Bulbasaur;Rondoudou|Jigglypuff;Fox McCloud|Fox McCloud;Captain Falcon|Captain Falcon;Marth|Marth".split(";");
C["Géographie"] = "France;Italie;Espagne;Allemagne;Royaume-Uni;États-Unis;Canada;Japon;Chine;Brésil;Argentine;Mexique;Portugal;Belgique;Suisse;Pays-Bas;Suède;Norvège;Danemark;Finlande;Irlande;Pologne;Grèce;Turquie;Russie;Inde;Corée du Sud;Australie;Nouvelle-Zélande;Afrique du Sud;Maroc;Algérie;Tunisie;Sénégal;Côte d'Ivoire;Égypte;Cuba;Autriche;Ukraine;Jamaïque;Pérou;Colombie;Chili;Arabie saoudite;Thaïlande;Vietnam".split(";").map(n => n + "|Flag of " + ({ "Royaume-Uni": "the United Kingdom", "États-Unis": "the United States", "Pays-Bas": "the Netherlands", "Italie": "Italy", "Espagne": "Spain", "Allemagne": "Germany", "Japon": "Japan", "Chine": "China", "Brésil": "Brazil", "Argentine": "Argentina", "Mexique": "Mexico", "Belgique": "Belgium", "Suisse": "Switzerland", "Suède": "Sweden", "Norvège": "Norway", "Danemark": "Denmark", "Finlande": "Finland", "Irlande": "Ireland", "Pologne": "Poland", "Grèce": "Greece", "Turquie": "Turkey", "Russie": "Russia", "Inde": "India", "Corée du Sud": "South Korea", "Australie": "Australia", "Nouvelle-Zélande": "New Zealand", "Afrique du Sud": "South Africa", "Maroc": "Morocco", "Algérie": "Algeria", "Tunisie": "Tunisia", "Sénégal": "Senegal", "Côte d'Ivoire": "Ivory Coast", "Égypte": "Egypt", "Autriche": "Austria", "Ukraine": "Ukraine", "Jamaïque": "Jamaica", "Pérou": "Peru", "Colombie": "Colombia", "Chili": "Chile", "Arabie saoudite": "Saudi Arabia", "Thaïlande": "Thailand" }[n] || n));
C["Film et série"].push(..."Mickey Mouse|Mickey Mouse;Bugs Bunny|Bugs Bunny;Homer Simpson|Homer Simpson;Shrek|Shrek (character);Astérix|Asterix;Tintin|Tintin (character);Elsa|Elsa (Frozen);Simba|Simba;Woody|Woody (Toy Story);Buzz l'Éclair|Buzz Lightyear;Bob l'éponge|SpongeBob SquarePants (character);Dark Vador|Darth Vader;Yoda|Yoda;Harry Potter|Harry Potter (character);Spider-Man|Spider-Man;Batman|Batman;Superman|Superman;Jack Sparrow|Jack Sparrow;Gandalf|Gandalf;Scooby-Doo|Scooby-Doo (character);Tom|Tom Cat;Jerry|Jerry Mouse;Donald Duck|Donald Duck;Olaf|Olaf (Frozen);Stitch|Stitch (Lilo & Stitch);Naruto|Naruto Uzumaki;Son Goku|Goku;Luffy|Monkey D. Luffy;Pinocchio|Pinocchio;Baloo|Baloo".split(";"));

// 3 indices : suite
IND += ";Victor Hugo|Je suis né à Besançon|J'ai écrit Les Misérables|J'ai été exilé à Guernesey;Molière|Je suis né à Paris en 1622|J'étais comédien et auteur|J'ai écrit Le Malade imaginaire;Louis de Funès|Je suis né à Courbevoie|Je jouais souvent des colériques|J'ai joué dans La Grande Vadrouille;Brigitte Bardot|Je suis née à Paris|J'ai été une icône du cinéma des années 60|On m'appelle BB;Coluche|Je suis né à Paris|J'étais humoriste|J'ai fondé les Restos du Cœur;Johnny Hallyday|Je suis né à Paris|On m'appelait l'idole des jeunes|J'ai chanté Allumer le feu;Jeanne d'Arc|Je viens de Domrémy|J'entendais des voix|J'ai libéré Orléans;Cléopâtre|Je suis une reine d'Égypte|Je suis morte en 30 av. J.-C.|J'ai aimé Jules César et Marc Antoine;Christophe Colomb|Je suis né à Gênes|J'ai navigué avec trois caravelles|J'ai atteint l'Amérique en 1492;Pablo Picasso|Je suis né à Malaga|J'ai peint Guernica|Je suis le père du cubisme;Mozart|Je suis né à Salzbourg|J'étais un enfant prodige|J'ai composé La Flûte enchantée;Lionel Messi|Je suis né à Rosario|J'ai longtemps joué à Barcelone|J'ai gagné la Coupe du monde 2022;Usain Bolt|Je suis né en Jamaïque|Je suis le plus rapide du monde|Je détiens le record du 100 m;Serena Williams|Je suis américaine|J'ai gagné 23 titres du Grand Chelem|Je joue au tennis comme ma sœur Venus;Harry Potter|Je porte des lunettes rondes|J'ai une cicatrice sur le front|Je vais à Poudlard;Mickey Mouse|Je suis né en 1928|J'ai de grandes oreilles rondes|Je suis la mascotte de Disney;Astérix|Je suis un petit guerrier|Je vis dans un village gaulois|Mon meilleur ami est Obélix;Pikachu|Je viens du Japon|J'ai une queue en forme d'éclair|Je suis un Pokémon jaune;Père Noël|Je porte du rouge|Je voyage en traîneau|Je passe par la cheminée;Bouilloire|Je chauffe de l'eau|Je siffle parfois|Je prépare le thé;Aspirateur|Je fais du bruit|J'avale la poussière|J'ai un long tuyau;Lunettes|Je me porte sur le nez|J'aide à mieux voir|J'ai deux verres;Casque|Je protège la tête|On me met à vélo|Je suis rigide;Valise|Je pars en voyage|J'ai des roulettes|On me remplit de vêtements;Boussole|J'ai une aiguille|Je pointe vers le nord|Les marins m'utilisent;Thermomètre|Je donne un chiffre|Je mesure la chaleur|On me met sous la langue;Calculatrice|J'ai des touches|Je suis dans le cartable|Je fais les calculs;Cintre|Je suis en forme de triangle|On me trouve dans l'armoire|Je porte les vêtements;Bougie|Je fonds|Je donne une lumière douce|On souffle sur moi pour mon anniversaire;Marteau|J'ai une tête et un manche|Je frappe|Je plante des clous;Tournevis|J'ai une pointe|Je tourne|Je visse;Peigne|J'ai des dents|Je démêle|Je suis dans la salle de bain;Casserole|J'ai un manche|Je vais sur le feu|Je cuis les pâtes;Cartable|Je suis sur le dos|Je contiens des cahiers|Je vais à l'école;Télécommande|J'ai des boutons|Je suis souvent perdue dans le canapé|Je change les chaînes;Ballon|Je rebondis|Je suis gonflé|On me tape du pied;Savon|Je glisse|Je sens bon|Je lave les mains;Escabeau|Je suis pliable|J'ai des marches|Je t'aide à atteindre en haut;Sèche-cheveux|Je souffle de l'air chaud|Je suis dans la salle de bain|Je sèche les cheveux";
// Logo quiz : suite
LOGOS += ";Zara|Zara (retailer);H&M|H&M;Uniqlo|Uniqlo;Gucci|Gucci;Prada|Prada;Dior|Christian Dior SE;Cartier|Cartier (jeweler);Rolex|Rolex;Swatch|Swatch;Audi|Audi;Fiat|Fiat Automobiles;Opel|Opel;Ford|Ford Motor Company;Honda|Honda;Nissan|Nissan;Tesla|Tesla, Inc.;Porsche|Porsche;Lamborghini|Lamborghini;TotalEnergies|TotalEnergies;Shell|Shell plc;Intersport|Intersport;Leroy Merlin|Leroy Merlin;Darty|Darty;Castorama|Castorama;Monoprix|Monoprix;Intermarché|Intermarché;Picard|Picard Surgelés;Kinder|Kinder Chocolate;Ferrero|Ferrero SpA;Milka|Milka;Oreo|Oreo;Bonne Maman|Bonne Maman;Évian|Evian (brand);Perrier|Perrier;Fanta|Fanta;Sprite|Sprite (soft drink);Red Bull|Red Bull;Heineken|Heineken;Facebook|Facebook;Instagram|Instagram;TikTok|TikTok;YouTube|YouTube;WhatsApp|WhatsApp;Snapchat|Snapchat;LinkedIn|LinkedIn;Uber|Uber;Airbnb|Airbnb;PayPal|PayPal;Intel|Intel;Nvidia|Nvidia;Adobe|Adobe Inc.;Canon|Canon Inc.;Panasonic|Panasonic;LG|LG Electronics;Xiaomi|Xiaomi;Huawei|Huawei;Philips|Philips;Bic|Société Bic;EDF|Électricité de France;La Poste|La Poste (France);Crédit Agricole|Crédit Agricole;BNP Paribas|BNP Paribas;Société Générale|Société Générale;Canal+|Canal+;TF1|TF1;Airbus|Airbus;Boeing|Boeing;Lufthansa|Lufthansa;Ryanair|Ryanair;Pizza Hut|Pizza Hut;Subway|Subway (restaurant);Quick|Quick (restaurant);Pringles|Pringles";
const dedupe = l => [...new Map(l.split(";").map(x => [x.split("|")[0], x])).values()].join(";");
IND = dedupe(IND); LOGOS = dedupe(LOGOS);

// Nouveaux thèmes (questions flash : question|bonne|3 fausses ; juste prix : question|nombre ; célébrités : nom ou nom|page Wikipédia anglaise)
function addTheme(t, f, p, c) { Q[t] = { f: f.trim().split("\n"), p: p.trim().split("\n") }; if (c) C[t] = c.trim().split("\n"); }
addTheme("Sciences et nature", `
Quel est le plus gros organe interne du corps humain ?|Le foie|Le cœur|Le rein|La rate
Quel gaz les plantes rejettent-elles en faisant la photosynthèse ?|L'oxygène|Le dioxyde de carbone|L'azote|L'hydrogène
Comment s'appelle le passage de l'état liquide à l'état gazeux ?|L'évaporation|La fusion|La condensation|La solidification
Quel scientifique est associé à la chute d'une pomme et à la gravité ?|Newton|Einstein|Galilée|Darwin
Quel animal est le plus rapide en piqué ?|Le faucon pèlerin|L'aigle royal|Le colibri|Le martinet
Quel organe sert à respirer ?|Les poumons|Le foie|L'estomac|Le cœur
Quelle couche de gaz protège la Terre des UV ?|La couche d'ozone|La stratosphère froide|L'ionosphère|La magnétosphère
Quelle unité mesure une force ?|Le newton|Le watt|Le joule|Le pascal
Quel arbre produit des glands ?|Le chêne|Le hêtre|Le pin|Le bouleau
Quel est le symbole chimique de l'oxygène ?|O|Ox|Og|Oy
Quel scientifique a mis au point le vaccin contre la rage ?|Pasteur|Fleming|Koch|Jenner
Que mange un herbivore ?|Des plantes|De la viande|Des insectes|Des poissons
`, `
Quelle est la vitesse de la lumière en km/s, arrondie à la dizaine de milliers ?|300000
Quelle est la température normale du corps humain en °C ?|37
Combien de lunes a la planète Mars ?|2
Combien d'os compte une main humaine, poignet compris ?|27
Combien d'heures met la Terre à tourner sur elle-même ?|24
Quel pourcentage d'eau contient le corps d'un adulte, environ ?|60
Combien de cavités compte le cœur humain ?|4
`, `
Albert Einstein
Marie Curie
Isaac Newton
Charles Darwin
Louis Pasteur
Nikola Tesla
Stephen Hawking
Galilée
Thomas Pesquet
Jacques-Yves Cousteau
Neil Armstrong
`);
addTheme("Art et culture", `
Qui a peint La Nuit étoilée ?|Van Gogh|Monet|Munch|Gauguin
Qui a peint Le Cri ?|Munch|Dalí|Klimt|Magritte
Dans quel musée est exposée la Joconde ?|Le Louvre|Orsay|Le Prado|Les Offices
Qui a écrit Les Fleurs du mal ?|Baudelaire|Rimbaud|Verlaine|Hugo
Qui a écrit Le Rouge et le Noir ?|Stendhal|Balzac|Flaubert|Zola
Qui a écrit Madame Bovary ?|Flaubert|Zola|Maupassant|Proust
Quel mouvement artistique est lié à Claude Monet ?|L'impressionnisme|Le cubisme|Le surréalisme|Le romantisme
Qui a sculpté le David de Florence ?|Michel-Ange|Rodin|Donatello|Le Bernin
Quel peintre est célèbre pour ses montres molles ?|Dalí|Picasso|Miró|Magritte
Qui a écrit La Gloire de mon père ?|Pagnol|Giono|Daudet|Camus
Qui a écrit 1984 ?|Orwell|Huxley|Bradbury|Asimov
Qui a écrit Hamlet ?|Shakespeare|Marlowe|Molière|Dickens
Quel architecte a conçu la pyramide du Louvre ?|Ieoh Ming Pei|Le Corbusier|Gaudí|Eiffel
Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Séville|Valence
`, `
En quelle année est mort Vincent van Gogh ?|1890
En quelle année la pyramide du Louvre est-elle inaugurée ?|1989
En quelle année est né Victor Hugo ?|1802
Combien de tomes compte À la recherche du temps perdu ?|7
Combien d'actes compte une tragédie classique ?|5
`, `
Léonard de Vinci
Claude Monet
Vincent van Gogh
Pablo Picasso
Frida Kahlo
Salvador Dalí
Michel-Ange
Victor Hugo
Molière
Auguste Rodin
Gustave Eiffel
Coco Chanel
`);
addTheme("Pop culture", `
Quel groupe de K-pop chante Dynamite ?|BTS|Blackpink|Twice|EXO
Quel super-héros est le dieu du tonnerre ?|Thor|Hulk|Iron Man|Loki
Quelle application a pour logo un fantôme ?|Snapchat|Instagram|TikTok|WhatsApp
Qui doit détruire l'Anneau unique ?|Frodon|Gandalf|Aragorn|Legolas
Quelle chanteuse a fait la tournée The Eras Tour ?|Taylor Swift|Beyoncé|Adele|Dua Lipa
Quel est le vrai nom de Spider-Man ?|Peter Parker|Bruce Wayne|Tony Stark|Clark Kent
Quel est le vrai nom de Batman ?|Bruce Wayne|Peter Parker|Clark Kent|Barry Allen
Quelle saga suit Katniss Everdeen ?|Hunger Games|Divergente|Twilight|Le Labyrinthe
Quel personnage de Star Wars dit « Je suis ton père » ?|Dark Vador|Yoda|Palpatine|Obi-Wan
Quel film réunit pour la première fois les Avengers ?|Avengers|Iron Man|Thor|Captain America
Quel jeune sorcier vit sous l'escalier chez les Dursley ?|Harry Potter|Ron Weasley|Neville|Drago
`, `
En quelle année sort le premier film Avengers ?|2012
En quelle année sort Star Wars : Le Réveil de la Force ?|2015
En quelle année Facebook est-il créé ?|2004
En quelle année YouTube est-il lancé ?|2005
En quelle année sort le premier iPhone ?|2007
`, `
Taylor Swift
Beyoncé
Rihanna
Billie Eilish
Zendaya
Timothée Chalamet
Tom Holland
Robert Downey Jr.
Squeezie
`);
addTheme("Football", `
Quel pays a remporté le plus de Coupes du monde ?|Brésil|Allemagne|Italie|Argentine
Quel joueur détient le plus de Ballons d'or ?|Lionel Messi|Cristiano Ronaldo|Michel Platini|Johan Cruyff
Quel club joue au Camp Nou ?|FC Barcelone|Real Madrid|Atlético de Madrid|Valence
Quel club joue à Anfield ?|Liverpool|Manchester United|Arsenal|Chelsea
Quel club français a gagné la Ligue des champions en 1993 ?|Marseille|PSG|Lyon|Monaco
Quel joueur a donné un coup de tête à Materazzi en 2006 ?|Zidane|Henry|Ribéry|Thuram
Quel pays co-organise la Coupe du monde 2026 avec le Mexique et le Canada ?|États-Unis|Brésil|Espagne|Japon
Quelle sélection est surnommée la Seleção ?|Le Brésil|L'Argentine|Le Portugal|L'Espagne
Quel pays a gagné l'Euro 2016 ?|Le Portugal|La France|L'Allemagne|L'Italie
Quel joueur a marqué un triplé en finale du Mondial 2022 ?|Kylian Mbappé|Lionel Messi|Antoine Griezmann|Olivier Giroud
Quel club est surnommé Les Gones ?|Lyon|Saint-Étienne|Lille|Nice
Quel club est surnommé Les Verts ?|Saint-Étienne|Lyon|Nantes|Rennes
Quel stade accueille le Real Madrid ?|Santiago-Bernabéu|Camp Nou|San Siro|Allianz Arena
Quel joueur est surnommé La Pulga ?|Messi|Neymar|Agüero|Di María
`, `
Combien de joueurs sont sur le terrain au total pendant un match de foot ?|22
En quelle année a lieu la première Coupe du monde ?|1930
Combien de Coupes du monde la France a-t-elle gagnées à ce jour ?|2
Quelle est la durée d'une mi-temps en minutes ?|45
Combien de Ballons d'or pour Cristiano Ronaldo ?|5
Combien de buts la France marque-t-elle en finale du Mondial 1998 ?|3
`, `
Kylian Mbappé
Lionel Messi
Cristiano Ronaldo
Zinédine Zidane
Antoine Griezmann
Neymar
Thierry Henry
Éric Cantona
Michel Platini
Pelé
Diego Maradona
Karim Benzema
N'Golo Kanté
Paul Pogba
Didier Deschamps
Erling Haaland
Mohamed Salah
Ronaldinho
`);
addTheme("Formule 1", `
Quel pilote a 7 titres mondiaux comme Lewis Hamilton ?|Michael Schumacher|Alain Prost|Ayrton Senna|Sebastian Vettel
Quelle écurie italienne est toute de rouge vêtue ?|Ferrari|McLaren|Red Bull|Alpine
Quel circuit accueille le Grand Prix de Monaco ?|Monte-Carlo|Monza|Spa|Silverstone
Quel pilote brésilien est mort à Imola en 1994 ?|Ayrton Senna|Nelson Piquet|Rubens Barrichello|Emerson Fittipaldi
Quel pilote néerlandais a gagné ses titres sur Red Bull ?|Max Verstappen|Jos Verstappen|Robin Frijns|Nyck de Vries
Quel drapeau annonce la fin d'une course ?|À damier|Jaune|Bleu|Rouge
Quel Français est quadruple champion du monde de F1 ?|Alain Prost|Jean Alesi|Romain Grosjean|Pierre Gasly
Quelle écurie est connue pour sa couleur papaye ?|McLaren|Ferrari|Williams|Aston Martin
Sur quel circuit s'est couru le GP de France de 2018 à 2022 ?|Paul-Ricard|Magny-Cours|Le Mans|Reims
Avec quelle écurie Schumacher a-t-il gagné ses titres de 2000 à 2004 ?|Ferrari|Benetton|Mercedes|Williams
Quel pilote finlandais est surnommé Iceman ?|Kimi Räikkönen|Mika Häkkinen|Valtteri Bottas|Keke Rosberg
Comment appelle-t-on l'arrêt aux stands pour changer de pneus ?|Le pit stop|Le drift|Le restart|Le pole
Que gagne le pilote le plus rapide des qualifications ?|La pole position|Le meilleur tour|Le podium|Le drapeau
`, `
Combien de points rapporte une victoire en Grand Prix depuis 2010 ?|25
Combien de pilotes y a-t-il habituellement sur une grille de F1 ?|20
Combien de titres mondiaux compte Michael Schumacher ?|7
Combien de tours compte le Grand Prix de Monaco ?|78
En quelle année est organisé le premier championnat du monde de F1 ?|1950
`, `
Lewis Hamilton
Max Verstappen
Michael Schumacher
Ayrton Senna
Alain Prost
Sebastian Vettel
Fernando Alonso
Charles Leclerc
Pierre Gasly
Esteban Ocon
Kimi Räikkönen
Niki Lauda
`);
addTheme("Manga", `
Quel est le héros de One Piece ?|Luffy|Zoro|Sanji|Ace
Quel ninja rêve de devenir Hokage ?|Naruto|Sasuke|Kakashi|Itachi
Quel manga suit les aventures de Son Goku ?|Dragon Ball|Naruto|Bleach|One Piece
Dans L'Attaque des Titans, quel héros veut exterminer les Titans ?|Eren Jäger|Levi|Armin|Mikasa
Quel manga met en scène un carnet qui tue ?|Death Note|Bleach|Fairy Tail|Tokyo Ghoul
Qui a créé Dragon Ball ?|Akira Toriyama|Eiichiro Oda|Masashi Kishimoto|Hajime Isayama
Qui a créé One Piece ?|Eiichiro Oda|Akira Toriyama|Tite Kubo|Hiromu Arakawa
Comment s'appelle le studio de Hayao Miyazaki ?|Ghibli|Toei|Madhouse|Pierrot
Quel film de Miyazaki a pour héroïne Chihiro ?|Le Voyage de Chihiro|Princesse Mononoké|Ponyo|Mon voisin Totoro
Comment s'appelle le frère d'Edward Elric ?|Alphonse|Roy|Winry|Scar
Dans My Hero Academia, comment s'appelle le héros principal ?|Izuku Midoriya|Katsuki Bakugo|Shoto Todoroki|Tenya Iida
Dans Demon Slayer, comment s'appelle le héros ?|Tanjiro|Zenitsu|Inosuke|Giyu
Quel manga parle de volley-ball ?|Haikyū!!|Slam Dunk|Kuroko's Basket|Captain Tsubasa
Quel manga parle de basket-ball ?|Slam Dunk|Haikyū!!|Prince du tennis|Blue Lock
`, `
Combien de boules de cristal faut-il pour invoquer Shenron ?|7
Combien de membres compte l'équipe 7 de Naruto, avec Kakashi ?|4
En quelle année paraît le premier chapitre de One Piece ?|1997
Combien de volumes compte Dragon Ball dans son édition originale ?|42
`, `
Naruto|Naruto Uzumaki
Sasuke|Sasuke Uchiha
Luffy|Monkey D. Luffy
Zoro|Roronoa Zoro
Son Goku|Goku
Vegeta|Vegeta
Light Yagami|Light Yagami
Eren Jäger|Eren Yeager
Levi|Levi Ackerman
Tanjiro|Tanjiro Kamado
Totoro|Totoro
Conan Edogawa|Conan Edogawa
Edward Elric|Edward Elric
Deku|Izuku Midoriya
Ichigo|Ichigo Kurosaki
Gon|Gon Freecss
`);
addTheme("Télé et émissions françaises", `
Quelle émission de télé-réalité enferme des candidats dans une maison ?|Loft Story|Koh-Lanta|Top Chef|Danse avec les stars
Quel animateur présente Koh-Lanta ?|Denis Brogniart|Nagui|Arthur|Karine Le Marchand
Quel animateur est associé à Fort Boyard ?|Olivier Minne|Denis Brogniart|Nagui|Laurent Ruquier
Qui présente Les 12 coups de midi ?|Jean-Luc Reichmann|Nagui|Julien Courbet|Christophe Dechavanne
Qui présente Questions pour un champion depuis 2016 ?|Samuel Étienne|Julien Lepers|Nagui|Alexandre Astier
Quel animateur présente N'oubliez pas les paroles ?|Nagui|Cyril Hanouna|Arthur|Laurent Ruquier
Quelle chaîne a pour logo un grand 1 ?|TF1|France 2|M6|Canal+
Quelle chaîne diffusait Les Guignols de l'info ?|Canal+|TF1|M6|France 3
Dans quelle émission les fauteuils rouges se retournent-ils ?|The Voice|Star Academy|Nouvelle Star|La France a un incroyable talent
Quelle série policière met en scène le commissaire Navarro ?|Navarro|Julie Lescaut|Joséphine ange gardien|Alice Nevers
Quel feuilleton se déroule à Marseille, au Mistral ?|Plus belle la vie|Demain nous appartient|Un si grand soleil|Les Feux de l'amour
Qui présentait On n'est pas couché de 2006 à 2020 ?|Laurent Ruquier|Thierry Ardisson|Michel Drucker|Frédéric Taddeï
Quelle émission jeunesse était animée par Dorothée ?|Club Dorothée|Les Minikeums|Salut les Musclés|Récré A2
`, `
En quelle année a lieu la première saison de Loft Story ?|2001
En quelle année a lieu la première saison de Star Academy ?|2001
En quelle année Canal+ est-elle créée ?|1984
En quelle année M6 est-elle lancée ?|1987
`, `
Nagui
Jean-Luc Reichmann
Denis Brogniart
Cyril Hanouna
Laurent Ruquier
Michel Drucker
Stéphane Bern
Karine Le Marchand
Julien Lepers
Thierry Ardisson
Patrick Sébastien
Sophie Davant
Christophe Dechavanne
Jean-Pierre Foucault
Mimie Mathy
Michel Cymes
Nikos Aliagas
Karine Ferri
`);
addTheme("Enfance et années 90", `
Quelle console portable de Nintendo est sortie en 1989 ?|La Game Boy|La Wii|La DS|La Switch
Quel jouet électronique de 1996 demandait d'être nourri et soigné ?|Le Tamagotchi|Le Rubik's Cube|Le Yo-yo|Le Bakugan
Quelle marque de cartes à collectionner met en scène Pikachu ?|Pokémon|Magic|Panini|Topps
Quel cube coloré a été inventé par Ernő Rubik ?|Le Rubik's Cube|Le Tangram|Le Sudoku|Le Lego
Quel est le Pokémon de feu de départ de la première génération ?|Salamèche|Carapuce|Bulbizarre|Pikachu
Quel jeu de société fait deviner un personnage avec des questions fermées ?|Qui est-ce ?|Cluedo|Monopoly|Pictionary
Quel sportif joue dans Space Jam ?|Michael Jordan|Shaquille O'Neal|Magic Johnson|Kobe Bryant
Quelle chanson lance la carrière de Britney Spears en 1998 ?|...Baby One More Time|Toxic|Oops!... I Did It Again|Circus
Quelle console de Sega a pour mascotte Sonic ?|La Mega Drive|La Game Boy|La Super Nintendo|La PlayStation
Quel jeu de 1996 a pour héroïne Lara Croft ?|Tomb Raider|Resident Evil|Final Fantasy VII|Crash Bandicoot
Quelle série d'animation met en scène la famille Simpson, apparue en 1989 ?|Les Simpson|Futurama|South Park|Les Griffin
Quel groupe de filles chantait Wannabe en 1996 ?|Spice Girls|Destiny's Child|All Saints|Sugababes
`, `
En quelle année la PlayStation sort-elle en France ?|1995
En quelle année le Tamagotchi sort-il au Japon ?|1996
En quelle année les premiers jeux Pokémon sortent-ils en France ?|1999
En quelle année Les Simpson débutent-ils à la télévision américaine ?|1989
`, `
Bart Simpson|Bart Simpson
Mickey Mouse|Mickey Mouse
Pikachu|Pikachu
Sonic|Sonic the Hedgehog
Mario|Mario
Lara Croft|Lara Croft
Buzz l'Éclair|Buzz Lightyear
Woody|Woody (Toy Story)
Simba|Simba
`);

// Série 2 des nouveaux thèmes
function more(t, f, p) { Q[t].f.push(...f.trim().split("\n").filter(Boolean)); Q[t].p.push(...p.trim().split("\n").filter(Boolean)); }
more("Sciences et nature", `
Quel est le plus grand désert froid du monde ?|L'Antarctique|Le Gobi|Le Sahara|L'Arctique
Quel animal est le seul mammifère capable de voler vraiment ?|La chauve-souris|L'écureuil volant|Le colugo|Le lémur
Quelle partie de l'œil capte la lumière ?|La rétine|La cornée|L'iris|Le cristallin
Quel gaz représente environ 78 % de l'air ?|L'azote|L'oxygène|Le dioxyde de carbone|L'argon
Comment s'appelle la science qui étudie les insectes ?|L'entomologie|L'ornithologie|L'ichtyologie|La botanique
Quelle planète a la Grande Tache rouge ?|Jupiter|Mars|Saturne|Neptune
Quel scientifique a découvert la radioactivité naturelle en 1896 ?|Becquerel|Curie|Rutherford|Bohr
Quel est le plus long fleuve d'Afrique ?|Le Nil|Le Congo|Le Niger|Le Zambèze
Quel animal marin a huit bras ?|La pieuvre|Le calmar|La seiche|Le nautile
Quel organe produit l'insuline ?|Le pancréas|Le foie|Le rein|La rate
Quelle roche est formée à partir de magma refroidi ?|Le granit|Le calcaire|Le grès|L'ardoise
Quel est le métal liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc
`, `
Combien de chromosomes un humain a-t-il dans chaque cellule ?|46
Quel est le point d'ébullition de l'eau en degrés Celsius ?|100
Combien de dents un adulte a-t-il, dents de sagesse comprises ?|32
Combien de planètes rocheuses compte le système solaire ?|4
Combien de litres de sang contient un adulte, environ ?|5
`);
more("Art et culture", `
Qui a peint Les Demoiselles d'Avignon ?|Picasso|Matisse|Braque|Cézanne
Qui a peint Impression, soleil levant ?|Monet|Renoir|Degas|Pissarro
Qui a écrit Les Trois Mousquetaires ?|Alexandre Dumas|Victor Hugo|Jules Verne|Balzac
Qui a écrit L'Avare ?|Molière|Racine|Corneille|Marivaux
Dans quelle ville se trouve le musée du Prado ?|Madrid|Barcelone|Lisbonne|Séville
Dans quelle ville se trouve le musée de l'Ermitage ?|Saint-Pétersbourg|Moscou|Kiev|Varsovie
Qui a peint La Jeune Fille à la perle ?|Vermeer|Rembrandt|Van Eyck|Rubens
Qui a écrit Cyrano de Bergerac ?|Edmond Rostand|Molière|Victor Hugo|Alfred de Musset
Quel écrivain a créé Sherlock Holmes ?|Arthur Conan Doyle|Agatha Christie|Edgar Poe|Dickens
Quelle statue new-yorkaise a été offerte par la France ?|La statue de la Liberté|Le Penseur|La Pietà|Le David
`, `
En quelle année la Joconde est-elle volée au Louvre ?|1911
Combien de pièces compte l'œuvre de Molière, environ (à la dizaine) ?|30
En quelle année est inaugurée la tour Eiffel ?|1889
Combien de symphonies compte l'œuvre de Beethoven ?|9
`);
more("Pop culture", `
Quel est le nom du célèbre sorcier de Poudlard au chapeau pointu et à la barbe blanche ?|Dumbledore|Gandalf|Merlin|Saroumane
Quelle série met en scène Eleven et le Monde à l'envers ?|Stranger Things|Dark|Riverdale|Black Mirror
Quel film Pixar met en scène des émotions dans la tête d'une fille ?|Vice-versa|Soul|Luca|Coco
Quel chanteur est connu pour Shape of You ?|Ed Sheeran|Justin Bieber|Shawn Mendes|Sam Smith
Quelle franchise a pour mascotte un plombier moustachu ?|Super Mario|Sonic|Zelda|Pokémon
Quel réseau social est célèbre pour ses stories éphémères et son logo d'appareil photo ?|Instagram|Facebook|LinkedIn|Reddit
Quel acteur joue Iron Man ?|Robert Downey Jr.|Chris Evans|Mark Ruffalo|Chris Pratt
Quel film met en scène Jack et Rose sur un paquebot ?|Titanic|Pearl Harbor|Avatar|Gladiator
Quelle chanteuse a sorti l'album Lemonade ?|Beyoncé|Rihanna|Adele|Lady Gaga
Quelle plateforme de streaming a produit Squid Game ?|Netflix|Disney+|Prime Video|Apple TV+
Quel est le nom du royaume dans La Reine des neiges ?|Arendelle|Narnia|Agrabah|Atlantis
`, `
En quelle année sort le premier film Harry Potter ?|2001
En quelle année Instagram est-il lancé ?|2010
En quelle année Netflix lance-t-il son service de streaming aux États-Unis ?|2007
En quelle année sort Avatar de James Cameron ?|2009
`);
more("Football", `
Quel joueur français a marqué en finale du Mondial 2018 à 19 ans ?|Kylian Mbappé|Antoine Griezmann|Paul Pogba|Ousmane Dembélé
Quel pays a gagné la Coupe du monde 2010 ?|Espagne|Pays-Bas|Allemagne|Uruguay
Quel pays a gagné la Coupe du monde 2014 ?|Allemagne|Argentine|Brésil|Pays-Bas
Quel club italien est surnommé les Rossoneri ?|L'AC Milan|La Juventus|L'Inter|Naples
Dans quel pays joue le club du Bayern ?|Allemagne|Autriche|Suisse|Belgique
Quel gardien français était capitaine des Bleus champions du monde 2018 ?|Hugo Lloris|Fabien Barthez|Steve Mandanda|Mike Maignan
Quel joueur est surnommé CR7 ?|Cristiano Ronaldo|Kylian Mbappé|Karim Benzema|Neymar
Quel entraîneur a mené la France au titre mondial 2018 ?|Didier Deschamps|Aimé Jacquet|Raymond Domenech|Laurent Blanc
Quel pays a Maradona comme icône ?|Argentine|Brésil|Uruguay|Colombie
Quel trophée récompense le meilleur joueur du monde chaque année ?|Le Ballon d'or|Le Soulier d'or|Le Gant d'or|La Coupe d'or
`, `
Combien de Coupes du monde le Brésil a-t-il gagnées ?|5
En quelle année la France remporte-t-elle l'Euro à domicile pour la première fois ?|1984
En quelle année a lieu la Coupe du monde en Russie ?|2018
`);
more("Formule 1", `
Quelle écurie de F1 a pour couleur le bleu avec un taureau rouge ?|Red Bull|Alpine|Williams|Haas
Quel pilote espagnol est double champion du monde en 2005 et 2006 ?|Fernando Alonso|Carlos Sainz|Pedro de la Rosa|Jaime Alguersuari
Quel pilote monégasque pilote pour Ferrari ?|Charles Leclerc|Jules Bianchi|Louis Chiron|Esteban Ocon
Quel est le nom de l'équipe allemande dont les voitures sont argentées ?|Mercedes|Audi|Porsche|BMW
Quel pilote français a gagné le GP de Monza 2020 ?|Pierre Gasly|Esteban Ocon|Romain Grosjean|Jean Alesi
Quel pilote a la réputation d'être le Professeur ?|Alain Prost|Ayrton Senna|Niki Lauda|Nigel Mansell
Dans quel pays se trouve le circuit de Spa-Francorchamps ?|En Belgique|En Allemagne|En Italie|En France
Quel circuit italien est surnommé le Temple de la vitesse ?|Monza|Imola|Mugello|Monaco
Quel dispositif réduit la traînée sur l'aileron arrière en F1 ?|Le DRS|Le KERS|L'ERS|Le halo
Quel élément protège la tête des pilotes depuis 2018 ?|Le halo|Le DRS|Le casque seul|La cellule
`, `
En quelle année Michael Schumacher gagne-t-il son premier titre mondial ?|1994
Combien de titres mondiaux compte Lewis Hamilton ?|7
En quelle année Ayrton Senna meurt-il ?|1994
`);
more("Manga", `
Quel est le nom du chat qui est le compagnon de Sailor Moon ?|Luna|Artémis|Diana|Chi
Quel pirate a mangé le fruit du Gum-Gum ?|Luffy|Zoro|Sanji|Usopp
Qui est le rival de Naruto ?|Sasuke|Kakashi|Gaara|Shikamaru
Quel studio a produit Le Voyage de Chihiro ?|Ghibli|Toei Animation|Bones|Madhouse
Quel est le Pokémon de Sacha ?|Pikachu|Évoli|Salamèche|Mewtwo
Quel manga parle d'un garçon qui devient roi des pirates ?|One Piece|Fairy Tail|Dragon Ball|Fullmetal Alchemist
Qui est l'auteur de Naruto ?|Masashi Kishimoto|Eiichiro Oda|Akira Toriyama|Tite Kubo
Comment appelle-t-on les bandes dessinées japonaises ?|Des mangas|Des comics|Des webtoons|Des tankōbons
Comment s'appelle le protagoniste de Fullmetal Alchemist qui a perdu un bras et une jambe ?|Edward Elric|Alphonse Elric|Roy Mustang|Van Hohenheim
`, `
Combien de saisons compte Death Note (anime) ?|1
Combien de membres de la bande de Luffy au tout début : Luffy, Zoro, Nami, Usopp et Sanji ?|5
Combien de tomes compte Death Note ?|12
`);
more("Télé et émissions françaises", `
Quelle émission de cuisine a pour juré Philippe Etchebest ?|Top Chef|Le Meilleur Pâtissier|Master Chef|Cauchemar en cuisine
Quel jeu de TF1 propose des « coups » à midi ?|Les 12 Coups de midi|Tout le monde veut prendre sa place|Slam|Question pour un champion
Quelle émission scientifique présente Frédéric Courant ?|C'est pas sorcier|E=M6|Science Grand Format|Les carnets de Julie
Quelle chaîne diffusait La Nouvelle Star ?|M6|TF1|France 2|W9
`, `
En quelle année la première émission Fort Boyard est-elle diffusée ?|1990
En quelle année TF1 est-elle privatisée ?|1987
En quelle année naît Arte ?|1992
`);
more("Enfance et années 90", `
Quel groupe a chanté Aserejé en 2002 ?|Las Ketchup|Shakira|Ricky Martin|Chayanne
Quel bonbon est célèbre pour son ourson gélifié ?|Haribo|Carambar|Mentos|Chupa Chups
Quelle poupée est célèbre pour son compagnon Ken ?|Barbie|Polly Pocket|Bratz|Sindy
Quelle série met en scène Zack et Kelly au lycée de Bayside ?|Sauvés par le gong|Beverly Hills|Dawson|Malcolm
Quelle mascotte de Nintendo est un plombier ?|Mario|Link|Kirby|Pikachu
Quel héros de dessin animé est une éponge jaune ?|Bob l'éponge|Patrick|Carlo|Sandy
`, `
En quelle année Bob l'éponge est-il diffusé pour la première fois ?|1999
En quelle année sort le film Toy Story ?|1995
En quelle année Pokémon arrive-t-il à la télévision américaine ?|1998
En quelle année sort la PlayStation au Japon ?|1994
`);

// Série 3 des nouveaux thèmes
more("Sciences et nature", `
Quelle planète est surnommée la planète bleue ?|La Terre|Neptune|Uranus|Vénus
Comment appelle-t-on un animal qui mange de tout ?|Omnivore|Carnivore|Herbivore|Insectivore
Dans quelle galaxie se trouve la Terre ?|La Voie lactée|Andromède|Le Triangle|Magellan
Quelle vitamine fabrique notre peau grâce au soleil ?|La vitamine D|La vitamine C|La vitamine A|La vitamine B12
Comment s'appelle la transformation d'une chenille en papillon ?|La métamorphose|La mue|La photosynthèse|La germination
Quel métal est attiré par un aimant ?|Le fer|L'or|Le cuivre|L'aluminium
Quelle planète est la plus éloignée du Soleil ?|Neptune|Uranus|Saturne|Mars
Quel est le plus grand volcan actif d'Europe ?|L'Etna|Le Vésuve|Le Stromboli|Le Teide
De quelle couleur est le sang d'une pieuvre ?|Bleu|Rouge|Vert|Transparent
Quel animal hiberne en hiver et pèse très lourd ?|L'ours|Le loup|Le cerf|Le renard
`, `
Combien de côtes compte un humain, au total ?|24
À quelle altitude se situe la limite de l'espace en km ?|100
Quel est le numéro atomique de l'oxygène ?|8
Quel âge a la Terre, en milliards d'années (à un chiffre après la virgule) ?|4.5
`);
more("Art et culture", `
Qui a peint Guernica ?|Picasso|Dalí|Miró|Goya
Qui a peint Les Nymphéas ?|Monet|Manet|Renoir|Seurat
Qui a écrit L'Assommoir ?|Zola|Balzac|Flaubert|Maupassant
Qui a composé le Boléro ?|Ravel|Debussy|Satie|Fauré
Qui a composé Clair de lune ?|Debussy|Ravel|Chopin|Satie
Quel auteur a créé Arsène Lupin ?|Maurice Leblanc|Gaston Leroux|Georges Simenon|Jules Verne
Quel auteur a créé le commissaire Maigret ?|Georges Simenon|Agatha Christie|Maurice Leblanc|Jules Verne
Dans quelle ville se trouve la galerie des Offices ?|Florence|Rome|Venise|Milan
Quel peintre s'est coupé l'oreille ?|Van Gogh|Gauguin|Munch|Cézanne
Quel architecte a conçu la Sagrada Família ?|Gaudí|Le Corbusier|Niemeyer|Foster
Quel dramaturge a écrit Le Cid ?|Corneille|Racine|Molière|Hugo
`, `
En quelle année meurt Victor Hugo ?|1885
En quelle année est publié Les Misérables ?|1862
En quelle année naît Pablo Picasso ?|1881
En quelle année le Louvre devient-il un musée ?|1793
`);
more("Pop culture", `
Quel chanteur a sorti Blinding Lights ?|The Weeknd|Drake|Post Malone|Bruno Mars
Quelle chanteuse est surnommée la reine de la pop ?|Madonna|Britney Spears|Lady Gaga|Beyoncé
Quel film Disney met en scène le robot Baymax ?|Les Nouveaux Héros|Raiponce|Zootopie|Vaiana
Quelle chanteuse joue dans A Star Is Born ?|Lady Gaga|Adele|Rihanna|Dua Lipa
Qui a réalisé Jurassic Park ?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott
Quel super-héros lance des toiles ?|Spider-Man|Batman|Flash|Aquaman
Quel héros Marvel devient vert quand il se met en colère ?|Hulk|Thor|Vision|Ant-Man
`, `
En quelle année sort Black Panther ?|2018
En quelle année sort Avengers: Endgame ?|2019
En quelle année sort le premier Spider-Man de Sam Raimi ?|2002
`);
more("Football", `
Qui est le meilleur buteur de l'histoire de la Coupe du monde ?|Miroslav Klose|Pelé|Ronaldo|Just Fontaine
Qui a marqué 13 buts en une seule Coupe du monde en 1958 ?|Just Fontaine|Pelé|Gerd Müller|Eusébio
Quelle équipe a battu la France en finale de l'Euro 2016 ?|Le Portugal|L'Allemagne|L'Espagne|L'Italie
Quel club a gagné le plus de Ligues des champions ?|Le Real Madrid|Le Milan AC|Liverpool|Le Bayern
Quel est le stade du PSG ?|Le Parc des Princes|Le Stade de France|Le Vélodrome|Le Groupama Stadium
Quel est le stade de l'Olympique lyonnais ?|Le Groupama Stadium|Le Parc des Princes|Le Vélodrome|Le Matmut Atlantique
Quelle équipe a gagné la CAN 2023 ?|La Côte d'Ivoire|Le Nigeria|Le Sénégal|Le Maroc
Quel joueur allemand est surnommé Le Kaiser ?|Franz Beckenbauer|Gerd Müller|Lothar Matthäus|Oliver Kahn
Quel joueur est surnommé O Rei ?|Pelé|Maradona|Garrincha|Zico
Quel gardien a remporté le Ballon d'or ?|Lev Yachine|Gianluigi Buffon|Manuel Neuer|Oliver Kahn
Quel club joue à Old Trafford ?|Manchester United|Manchester City|Liverpool|Everton
Quel pays a gagné la Coupe du monde 2006 ?|Italie|France|Allemagne|Portugal
`, `
Combien de buts Just Fontaine marque-t-il en 1958 ?|13
Combien de Coupes du monde l'Allemagne a-t-elle gagnées ?|4
En quelle année Zidane remporte-t-il le Ballon d'or ?|1998
`);
more("Formule 1", `
Quel pilote a gagné le plus de Grands Prix en carrière ?|Lewis Hamilton|Michael Schumacher|Sebastian Vettel|Alain Prost
Quel circuit accueille le Grand Prix du Japon ?|Suzuka|Fuji|Motegi|Okayama
Quelle couleur de drapeau signale un danger ?|Jaune|Bleu|Blanc|Vert
De quelle écurie Alpine est-elle le nouveau nom ?|Renault|Lotus|Toro Rosso|Tyrrell
Quel pilote a gagné son premier titre en 2008 avec McLaren ?|Lewis Hamilton|Fernando Alonso|Jenson Button|Kimi Räikkönen
Quel pilote autrichien a survécu à un accident au Nürburgring en 1976 ?|Niki Lauda|Jochen Rindt|Gerhard Berger|Alexander Wurz
Quelle écurie est basée à Maranello ?|Ferrari|Alfa Romeo|Maserati|Lamborghini
Quelle écurie est basée à Woking ?|McLaren|Williams|Red Bull|Mercedes
`, `
Combien de Grands Prix Alain Prost a-t-il gagnés ?|51
Combien de Grands Prix Ayrton Senna a-t-il gagnés ?|41
En quelle année Lewis Hamilton gagne-t-il son premier titre mondial ?|2008
Combien de points rapporte une deuxième place au barème actuel ?|18
`);
more("Manga", `
Comment s'appelle le chat noir de Kiki la petite sorcière ?|Jiji|Luna|Totoro|Calcifer
Quel démon du feu vit dans Le Château ambulant ?|Calcifer|Jiji|Totoro|Ponyo
Quel manga a pour héros Yugi ?|Yu-Gi-Oh!|Naruto|Bleach|Beyblade
Dans quel pays est né le manga ?|Au Japon|En Chine|En Corée|Aux États-Unis
Dans quel manga les ninjas utilisent-ils le chakra ?|Naruto|Bleach|Dragon Ball|One Piece
Qui est le scénariste de Death Note ?|Tsugumi Ohba|Masashi Kishimoto|Hajime Isayama|Hiromu Arakawa
Qui a réalisé Akira ?|Katsuhiro Otomo|Akira Toriyama|Hayao Miyazaki|Mamoru Oshii
Quel personnage de Dragon Ball est le prince des Saiyans ?|Vegeta|Piccolo|Gohan|Trunks
Quel manga parle de football ?|Captain Tsubasa|Haikyū!!|Slam Dunk|Hajime no Ippo
Quel manga suit un lycéen devenu faucheur d'âmes ?|Bleach|Naruto|Fairy Tail|Black Clover
`, `
Combien de volumes compte Naruto ?|72
En quelle année sort Le Voyage de Chihiro au Japon ?|2001
En quelle année sort le film Akira ?|1988
`);
more("Télé et émissions françaises", `
Quelle chaîne diffuse Des chiffres et des lettres ?|France 3|TF1|M6|France 5
Quel animateur a présenté Intervilles pendant des années ?|Guy Lux|Jacques Martin|Jean-Pierre Foucault|Léon Zitrone
Quelle émission cherche l'amour pour des agriculteurs ?|L'amour est dans le pré|Bachelor|Koh-Lanta|Mariés au premier regard
Quelle chaîne diffusait Plus belle la vie à l'origine ?|France 3|TF1|M6|Canal+
Quel cabaret télévisé a été animé par Patrick Sébastien ?|Le Plus Grand Cabaret du monde|Le Grand Show|Vivement dimanche|Les Enfants de la télé
`, `
En quelle année Intervilles est-elle diffusée pour la première fois ?|1962
En quelle année The Voice France débute-t-elle ?|2012
En quelle année Koh-Lanta France débute-t-elle ?|2001
En quelle année L'amour est dans le pré débute-t-elle ?|2005
`);
more("Enfance et années 90", `
Quelle série d'animation a pour héros Sacha ?|Pokémon|Digimon|Beyblade|Yu-Gi-Oh!
Quel groupe a chanté Barbie Girl en 1997 ?|Aqua|Vengaboys|Eiffel 65|Spice Girls
Quel groupe a chanté Blue (Da Ba Dee) ?|Eiffel 65|Aqua|Vengaboys|Alice DJ
Quel film de 1990 met en scène un garçon seul à la maison ?|Maman, j'ai raté l'avion|Mrs. Doubtfire|Jumanji|Casper
Quel film de 1997 oppose des extraterrestres à des agents en costume noir ?|Men in Black|X-Files|Independence Day|Matrix
Quel film de 1995 met en scène Robin Williams dans un jeu de plateau ?|Jumanji|Casper|Hook|Flubber
Quelle série met en scène Will Smith à Bel-Air ?|Le Prince de Bel-Air|Sauvés par le gong|Les Années collège|Malcolm
Quel groupe a chanté Everybody (Backstreet's Back) ?|Backstreet Boys|NSYNC|Take That|Boyzone
`, `
En quelle année sort Jumanji ?|1995
En quelle année sort Men in Black ?|1997
En quelle année sort Maman, j'ai raté l'avion ?|1990
En quelle année la Super Nintendo sort-elle en Europe ?|1992
`);
// Série 4 des nouveaux thèmes
more("Sciences et nature", `
Comment appelle-t-on les animaux sans colonne vertébrale ?|Les invertébrés|Les mammifères|Les reptiles|Les amphibiens
Quel organe est protégé par la boîte crânienne ?|Le cerveau|Le cœur|Les poumons|Le foie
Quel phénomène de la lumière provoque l'arc-en-ciel ?|La réfraction|Le magnétisme|L'érosion|La marée
Quel instrument mesure les séismes ?|Le sismographe|Le baromètre|Le thermomètre|L'anémomètre
Quel instrument mesure la vitesse du vent ?|L'anémomètre|Le baromètre|Le sismographe|L'hygromètre
Quelle est la formule du sel de table ?|NaCl|H2O|CO2|KCl
Quel scientifique a proposé la théorie de l'évolution par sélection naturelle ?|Darwin|Mendel|Pasteur|Lamarck
Quelle partie de la plante absorbe l'eau du sol ?|Les racines|Les feuilles|Les fleurs|La tige
Quel gaz est le principal responsable du réchauffement climatique d'origine humaine ?|Le dioxyde de carbone|L'oxygène|L'azote|L'hélium
`, `
Combien de pattes a un homard ?|10
À quelle température l'eau gèle-t-elle, en °C ?|0
Combien de dents a un chat adulte ?|30
Quelle est la profondeur de la fosse des Mariannes en mètres, arrondie au millier ?|11000
`);
more("Art et culture", `
Qui a peint Les Ménines ?|Vélasquez|Goya|El Greco|Murillo
Qui a peint La Naissance de Vénus ?|Botticelli|Raphaël|Titien|Léonard de Vinci
Qui a peint Le Baiser, tableau doré ?|Klimt|Schiele|Munch|Kandinsky
Qui a composé La Marseillaise ?|Rouget de Lisle|Berlioz|Lully|Gounod
Qui a écrit Le Père Goriot ?|Balzac|Zola|Hugo|Flaubert
Qui a écrit L'Écume des jours ?|Boris Vian|Sartre|Queneau|Prévert
Qui a écrit La Peste ?|Camus|Sartre|Gide|Malraux
Quel écrivain a écrit Don Quichotte ?|Cervantès|Lope de Vega|Borges|García Márquez
Qui est l'auteur présumé de L'Odyssée ?|Homère|Virgile|Sophocle|Ovide
Quel musée de Bilbao a été conçu par Frank Gehry ?|Le Guggenheim|Le Prado|Le Reina Sofía|Le Thyssen
Quel peintre est célèbre pour ses danseuses ?|Degas|Monet|Cézanne|Gauguin
Quelle célèbre statue du Louvre est sans bras ?|La Vénus de Milo|La Victoire de Samothrace|Le Penseur|David
`, `
En quelle année est publié Le Petit Prince ?|1943
En quelle année naît Mozart ?|1756
En quelle année est publié Madame Bovary ?|1857
En quelle année meurt Léonard de Vinci ?|1519
`);
more("Pop culture", `
Quel chanteur est surnommé The Boss ?|Bruce Springsteen|Bob Dylan|Elton John|Billy Joel
Qui chante Bad Guy ?|Billie Eilish|Dua Lipa|Ariana Grande|Halsey
Qui chante Shake It Off ?|Taylor Swift|Katy Perry|Selena Gomez|Demi Lovato
Qui chante Umbrella ?|Rihanna|Beyoncé|Shakira|Kesha
Quelle saga met en scène Bella et Edward ?|Twilight|Hunger Games|Divergente|Harry Potter
Quel héros Marvel est un milliardaire en armure ?|Iron Man|Captain America|Thor|Black Panther
Quel réseau social a un logo bleu avec un « f » blanc ?|Facebook|X|LinkedIn|Pinterest
`, `
En quelle année TikTok est-il lancé à l'international ?|2017
En quelle année sort le premier Fast and Furious ?|2001
En quelle année sort le film Barbie de Greta Gerwig ?|2023
`);
more("Football", `
Quel pays a gagné l'Euro 2020, disputé en 2021 ?|L'Italie|L'Angleterre|La France|L'Espagne
Quel Français a gagné le Ballon d'or 2022 ?|Karim Benzema|Kylian Mbappé|Antoine Griezmann|Raphaël Varane
Quel entraîneur est surnommé The Special One ?|José Mourinho|Pep Guardiola|Carlo Ancelotti|Arsène Wenger
Quel entraîneur français a dirigé Arsenal pendant 22 ans ?|Arsène Wenger|Didier Deschamps|Zinédine Zidane|Claude Puel
Quel club anglais est surnommé les Red Devils ?|Manchester United|Liverpool|Arsenal|Nottingham Forest
Quel club italien est surnommé La Vieille Dame ?|La Juventus|L'AC Milan|La Roma|Naples
Quel pays a gagné la Coupe du monde 1966 ?|L'Angleterre|L'Allemagne|Le Brésil|L'Italie
Quelle couleur de carton signifie une expulsion ?|Rouge|Jaune|Bleu|Vert
Quel joueur est l'auteur de la « main de Dieu » en 1986 ?|Maradona|Pelé|Zico|Platini
Combien de minutes dure une prolongation au total ?|30|15|20|45
`, `
Combien de buts Messi marque-t-il en finale du Mondial 2022, hors tirs au but ?|2
En quelle année Maradona marque-t-il la « main de Dieu » ?|1986
Combien d'équipes participent à la Coupe du monde 2026 ?|48
`);
more("Formule 1", `
Quelle couleur de drapeau signale à un pilote qu'il va être doublé ?|Bleu|Jaune|Vert|Rouge
Quel pilote est surnommé El Nano ?|Fernando Alonso|Carlos Sainz|Felipe Massa|Rubens Barrichello
Quel pilote britannique est champion du monde 2009 avec Brawn ?|Jenson Button|Lewis Hamilton|Damon Hill|Nigel Mansell
Dans quel pays se trouve le circuit d'Interlagos ?|Au Brésil|En Argentine|Au Mexique|En Colombie
Qui est le père de Max Verstappen, ancien pilote de F1 ?|Jos Verstappen|Jan Verstappen|Hans Verstappen|Piet Verstappen
Quel Français a gagné le GP de Monaco en 1996 ?|Olivier Panis|Jean Alesi|Alain Prost|Jacques Laffite
Quelle est la couleur des pneus tendres ?|Rouge|Jaune|Blanc|Bleu
`, `
Combien d'écuries compte la grille de F1 en 2025 ?|10
Combien de courses compte le calendrier 2024 ?|24
En quelle année Alain Prost est-il champion du monde pour la première fois ?|1985
`);
more("Manga", `
Comment s'appelle l'école des héros dans My Hero Academia ?|UA|Konoha|Shiganshina|Poudlard
Comment s'appelle le village de Naruto ?|Konoha|Suna|Kiri|Iwa
Qui est l'auteur de Fullmetal Alchemist ?|Hiromu Arakawa|Masashi Kishimoto|Tite Kubo|Eiichiro Oda
Qui est l'auteur de L'Attaque des Titans ?|Hajime Isayama|Hiromu Arakawa|Tsugumi Ohba|Gosho Aoyama
Qui est l'auteur de Détective Conan ?|Gosho Aoyama|Eiichiro Oda|Akira Toriyama|Rumiko Takahashi
Comment s'appelle le renard à neuf queues scellé en Naruto ?|Kurama|Gaara|Shukaku|Itachi
Quel manga de boxe met en scène le jeune Ippo ?|Hajime no Ippo|Captain Tsubasa|Haikyū!!|Slam Dunk
`, `
Combien de queues possède Kurama ?|9
En quelle année sort Princesse Mononoké au Japon ?|1997
Combien de Chevaliers d'or compte Saint Seiya ?|12
`);
more("Télé et émissions françaises", `
Quelle émission culinaire de M6 est animée par Stéphane Rotenberg ?|Top Chef|Masterchef|Le Meilleur Pâtissier|Cauchemar en cuisine
Quel présentateur est surnommé PPDA ?|Patrick Poivre d'Arvor|Jean-Pierre Pernaut|Claire Chazal|Gilles Bouleau
Quelle chaîne diffuse Thalassa ?|France 3|TF1|M6|Arte
Qui présente Attention à la marche ! ?|Jean-Luc Reichmann|Nagui|Julien Courbet|Laurent Ruquier
Qui présente Taratata ?|Nagui|Michel Drucker|Patrick Sébastien|Laurent Boyer
Qui a présenté Les Enfants de la télé ?|Arthur|Nagui|Cyril Hanouna|Michel Drucker
Quelle chaîne a lancé Star Academy en 2001 ?|TF1|M6|France 2|Canal+
Quelle chaîne a lancé Loft Story en 2001 ?|M6|TF1|Canal+|France 2
`, `
En quelle année Les Guignols de l'info débutent-ils ?|1988
En quelle année Plus belle la vie démarre-t-elle ?|2004
En quelle année Top Chef débute-t-il ?|2010
`);
more("Enfance et années 90", `
Quel Pokémon évolue en Raichu ?|Pikachu|Pichu|Évoli|Salamèche
Quel film de 1991 met en scène un Peter Pan adulte ?|Hook|Jumanji|Casper|Hocus Pocus
Quel film de 1994 met en scène Jim Carrey avec un masque vert ?|The Mask|Ace Ventura|Dumb and Dumber|Menteur menteur
Quel groupe féminin a chanté Say My Name ?|Destiny's Child|TLC|Spice Girls|All Saints
Quel boys band a chanté Back for Good ?|Take That|Boyzone|Westlife|East 17
Quel groupe a lancé le tube Macarena ?|Los del Río|Ricky Martin|Enrique Iglesias|Chayanne
Quel jeu de 1998 met en scène Link sur Nintendo 64 ?|Ocarina of Time|Majora's Mask|The Wind Waker|Twilight Princess
Quel jeu de 1996 met Mario en 3D sur Nintendo 64 ?|Super Mario 64|Mario Kart 64|Paper Mario|Mario Party
`, `
En quelle année sort le film Hook ?|1991
En quelle année sort le film The Mask ?|1994
En quelle année sort Super Mario 64 au Japon ?|1996
En quelle année la série Friends débute-t-elle ?|1994
`);
// Série 5 : juste prix et « Qui est-ce ? »
function addC(t, list) { C[t] = (C[t] || []).concat(list.trim().split("\n")); }
more("Sciences et nature", ``, `
Combien d'humains vivent sur Terre, en milliards (arrondi au milliard) ?|8
Combien de jours la Terre met-elle pour faire le tour du Soleil ?|365
Combien d'éléments compte le tableau périodique ?|118
Quelle est la distance Terre-Lune en milliers de km, arrondie à la centaine ?|400
Combien de degrés compte un angle plat ?|180
`);
more("Art et culture", ``, `
En quelle année est inauguré l'Opéra Garnier ?|1875
Combien de vers compte un sonnet ?|14
Combien de cordes compte une harpe de concert ?|47
En quelle année ouvre le Centre Pompidou ?|1977
En quelle année naît Claude Monet ?|1840
`);
more("Pop culture", ``, `
Combien de films compte la saga principale Star Wars, épisodes I à IX ?|9
En quelle année sort La Communauté de l'anneau ?|2001
En quelle année sort Joker avec Joaquin Phoenix ?|2019
En quelle année débute la série Game of Thrones ?|2011
En quelle année sort Spider-Man: No Way Home ?|2021
`);
more("Football", ``, `
Combien de Ligues des champions le Real Madrid a-t-il gagnées ?|15
Combien de Coupes du monde l'Argentine a-t-elle gagnées ?|3
En quelle année la France gagne-t-elle sa deuxième Coupe du monde ?|2018
En quelle année la Ligue des champions remplace-t-elle la Coupe des clubs champions ?|1992
Combien de remplacements sont autorisés par match depuis 2022 ?|5
`);
more("Formule 1", ``, `
Quelle est la longueur du circuit de Monaco en mètres, arrondie à la centaine ?|3300
En quelle année Lewis Hamilton débute-t-il en F1 ?|2007
Combien de Grands Prix a gagnés Michael Schumacher ?|91
En quelle année les premières voitures Ferrari sont-elles construites ?|1947
`);
more("Manga", ``, `
En quelle année débute l'anime Dragon Ball Z au Japon ?|1989
En quelle année paraît le premier chapitre de Naruto ?|1999
En quelle année paraît le premier chapitre de Death Note ?|2003
`);
more("Télé et émissions françaises", ``, `
En quelle année débute Questions pour un champion ?|1988
En quelle année débutent Les 12 coups de midi ?|2010
En quelle année débute Danse avec les stars sur TF1 ?|2011
`);
more("Enfance et années 90", ``, `
En quelle année sortent Pokémon Or et Argent au Japon ?|1999
En quelle année sort la Nintendo 64 en Europe ?|1997
En quelle année sort le film Spice World ?|1997
En quelle année sort ...Baby One More Time de Britney Spears ?|1998
`);
addC("Sciences et nature", `
Alexander Fleming
Gregor Mendel
Archimède
Aristote
Hubert Reeves
Claudie Haigneré
Jean-Louis Étienne
Yann Arthus-Bertrand
Jane Goodall
David Attenborough
`);
addC("Art et culture", `
Rembrandt
Johannes Vermeer
Édouard Manet
Henri Matisse
Paul Cézanne
Edgar Degas
Auguste Renoir
Marcel Proust
Jules Verne
Alexandre Dumas
Charles Baudelaire
Wolfgang Amadeus Mozart
Ludwig van Beethoven
Jean-Sébastien Bach
`);
addC("Pop culture", `
Lady Gaga
Ed Sheeran
Dua Lipa
Ariana Grande
Shakira
Justin Bieber
Harry Styles
Tom Cruise
Margot Robbie
Ryan Gosling
`);
addC("Football", `
Kevin De Bruyne
Luka Modrić
Robert Lewandowski
Lamine Yamal
Vinícius Júnior
Jude Bellingham
Ousmane Dembélé
Olivier Giroud
Raphaël Varane
Hugo Lloris
Marcel Desailly
Lilian Thuram
Franck Ribéry
David Beckham
Zlatan Ibrahimović
Paolo Maldini
`);
addC("Formule 1", `
Jenson Button
Nigel Mansell
Mika Häkkinen
Sergio Pérez
Lando Norris
George Russell
Carlos Sainz Jr.
Valtteri Bottas
Daniel Ricciardo
Jean Alesi
Romain Grosjean
Olivier Panis
Nico Rosberg
Jacques Villeneuve
`);
addC("Manga", `
Nami|Nami (One Piece)
Sanji|Sanji (One Piece)
Usopp|Usopp
Piccolo|Piccolo (Dragon Ball)
Gohan|Gohan
Kakashi|Kakashi Hatake
Itachi|Itachi Uchiha
Mikasa|Mikasa Ackerman
Natsu|Natsu Dragneel
Saitama|Saitama (One-Punch Man)
Sakura|Sakura Haruno
Hinata|Hinata Hyuga
`);
addC("Télé et émissions françaises", `
Camille Combal
Laurent Delahousse
Anne-Sophie Lapix
Léa Salamé
Pascal Praud
Faustine Bollaert
Évelyne Dhéliat
Claire Chazal
Patrick Poivre d'Arvor
Jean-Pierre Pernaut
Julien Courbet
Éric Antoine
Philippe Etchebest
Cyril Lignac
`);
addC("Enfance et années 90", `
Dorothée
Sacha|Ash Ketchum
Titeuf|Titeuf
Barbie|Barbie
Winnie l'ourson|Winnie-the-Pooh
Peter Pan|Peter Pan
Mowgli|Mowgli
Scooby-Doo|Scooby-Doo (character)
`);
addC("Record ou fait insolite", `
Usain Bolt
Michael Phelps
Armand Duplantis
Mike Horn
Jeanne Calment
Robert Wadlow
Sergueï Bouvka
`);
addC("Logique et réflexion", `
Évariste Galois
Pythagore
Euclide
Ada Lovelace
Cédric Villani
Pierre de Fermat
Leonhard Euler
`);
// Série 6
more("Télé et émissions françaises", `
Quelle chaîne diffuse Envoyé spécial ?|France 2|TF1|M6|Arte
Qui présente Mask Singer en France ?|Camille Combal|Nagui|Cyril Hanouna|Laurent Ruquier
Quel personnage de Fort Boyard est un vieux gardien à la longue barbe ?|Le père Fouras|Passe-Partout|Passe-Muraille|Barbe-Rousse
Que doivent récupérer les candidats de Fort Boyard dans les cellules ?|Des clés|Des pièces|Des bijoux|Des étoiles
Quel feuilleton de TF1 se déroule à Sète ?|Demain nous appartient|Plus belle la vie|Un si grand soleil|Les Mystères de l'amour
Quel feuilleton de France 2 se déroule à Montpellier ?|Un si grand soleil|Demain nous appartient|Plus belle la vie|Les Mystères de l'amour
Qui a présenté Qui veut gagner des millions ? en France ?|Jean-Pierre Foucault|Nagui|Arthur|Julien Lepers
`, ``);
more("Enfance et années 90", `
Quel jouet à fourrure parlant a fait fureur en 1998 ?|Le Furby|Le Tamagotchi|Le Gigapet|Le Bop It
Quel film Disney de 1999 met en scène un homme élevé par des singes ?|Tarzan|Mulan|Hercule|Pocahontas
Quel film Pixar de 1998 met en scène des insectes ?|1001 pattes|Toy Story 2|Monstres & Cie|Le Monde de Nemo
Quel film de 1999 met en scène un enfant qui voit des morts ?|Sixième Sens|Matrix|Fight Club|American Beauty
Quelle console de Sega sort en 1998 au Japon ?|La Dreamcast|La Saturn|La Mega Drive|La Game Gear
Quel groupe a chanté Mmmbop en 1997 ?|Hanson|Backstreet Boys|Aqua|Boyzone
Quelle chanteuse a sorti Genie in a Bottle en 1999 ?|Christina Aguilera|Britney Spears|Jessica Simpson|Mandy Moore
`, ``);
more("Pop culture", `
Quel acteur joue Thor dans les films Marvel ?|Chris Hemsworth|Chris Evans|Chris Pratt|Liam Hemsworth
Quel acteur joue le Joker dans The Dark Knight ?|Heath Ledger|Joaquin Phoenix|Jared Leto|Jack Nicholson
Quel film est connu pour la réplique « Je suis le roi du monde ! » ?|Titanic|Avatar|Gladiator|Braveheart
Quelle chanteuse a sorti l'album 1989 ?|Taylor Swift|Lorde|Adele|Katy Perry
Quelle franchise a pour héros Ethan Hunt ?|Mission impossible|Jason Bourne|James Bond|Die Hard
Quel chanteur a lancé Gangnam Style ?|Psy|BTS|G-Dragon|Rain
Quel acteur joue Neo dans Matrix ?|Keanu Reeves|Brad Pitt|Tom Cruise|Hugh Jackman
`, ``);
more("Formule 1", `
Quel pilote a gagné cinq titres consécutifs de 2000 à 2004 ?|Michael Schumacher|Mika Häkkinen|Fernando Alonso|Kimi Räikkönen
Quel circuit accueille le GP d'Abou Dabi ?|Yas Marina|Losail|Sakhir|Jeddah
Quel pilote gagne le titre 2021 au dernier tour du dernier Grand Prix ?|Max Verstappen|Lewis Hamilton|Charles Leclerc|Sergio Pérez
Quel pilote gagne son septième titre mondial en 2020 ?|Lewis Hamilton|Valtteri Bottas|Max Verstappen|Sebastian Vettel
Quel pilote a gagné quatre titres avec Red Bull de 2010 à 2013 ?|Sebastian Vettel|Mark Webber|Daniel Ricciardo|Max Verstappen
Quelle écurie est surnommée les Flèches d'argent ?|Mercedes|Ferrari|McLaren|Williams
Dans quel pays se déroule le Grand Prix de Silverstone ?|Royaume-Uni|Irlande|Italie|Allemagne
`, ``);
more("Manga", `
Quel manga suit Gon, qui cherche son père ?|Hunter x Hunter|Naruto|Bleach|YuYu Hakusho
Quel manga met en scène un héros qui bat tous ses ennemis d'un seul coup de poing ?|One-Punch Man|Mob Psycho 100|Dr. Stone|Black Clover
Qui a créé Sailor Moon ?|Naoko Takeuchi|Rumiko Takahashi|Akira Toriyama|Hiromu Arakawa
Qui a créé Ranma ½ et Inuyasha ?|Rumiko Takahashi|Naoko Takeuchi|CLAMP|Osamu Tezuka
Qui est surnommé le dieu du manga ?|Osamu Tezuka|Akira Toriyama|Hayao Miyazaki|Eiichiro Oda
Quel chat robot vient du futur pour aider Nobita ?|Doraemon|Totoro|Pikachu|Meowth
Quel héros de Fairy Tail a les cheveux roses ?|Natsu|Gray|Erza|Lucy
Quel vieux maître apprend le Kamehameha à Goku ?|Tortue Géniale|Maître Karin|Kaio|Piccolo
`, ``);
// Série 7 : juste prix
more("Sciences et nature", ``, `
Combien de planètes du système solaire n'ont aucune lune ?|2
Quelle est la circonférence de la Terre en km, arrondie au millier ?|40000
Quelle est la masse d'un litre d'eau en grammes ?|1000
Quel est le numéro atomique du carbone ?|6
Quelle est la vitesse du son dans l'air en m/s, arrondie à la dizaine ?|340
Combien de jours dure une année sur Mars, arrondi à la dizaine ?|690
`);
more("Art et culture", ``, `
En quelle année est publié Germinal ?|1885
En quelle année naît Vincent van Gogh ?|1853
En quelle année est publié Les Trois Mousquetaires ?|1844
En quelle année naît Molière ?|1622
En quelle année ouvre le musée d'Orsay ?|1986
`);
more("Pop culture", ``, `
En quelle année sort The Dark Knight ?|2008
En quelle année sort Le Retour du roi ?|2003
En quelle année Spotify est-il lancé ?|2008
En quelle année sort le premier épisode de Stranger Things ?|2016
En quelle année sort Inception ?|2010
En quelle année sort Matrix ?|1999
`);
more("Football", ``, `
Combien de buts Ronaldo, le Brésilien, a-t-il marqués en Coupes du monde ?|15
En quelle année a lieu la première Coupe du monde féminine ?|1991
Combien de clubs compte la Ligue 1 ?|18
En quelle année Zidane prend-il sa retraite internationale pour la dernière fois ?|2006
Combien de fois la France a-t-elle disputé une finale de Coupe du monde ?|4
`);
more("Formule 1", ``, `
En quelle année Ayrton Senna gagne-t-il son premier titre ?|1988
Combien de titres mondiaux compte Juan Manuel Fangio ?|5
En quelle année Max Verstappen gagne-t-il son premier titre mondial ?|2021
Combien de titres mondiaux compte Sebastian Vettel ?|4
`);
more("Manga", ``, `
Combien d'épisodes compte l'anime Death Note ?|37
Combien de saisons compte L'Attaque des Titans ?|4
Combien de volumes compte Fullmetal Alchemist ?|27
Combien d'épisodes compte Fullmetal Alchemist: Brotherhood ?|64
En quelle année paraît le premier chapitre de My Hero Academia ?|2014
`);
more("Télé et émissions françaises", ``, `
En quelle année débute The Voice Kids France ?|2014
En quelle année débute Le Meilleur Pâtissier ?|2012
En quelle année débute Mask Singer en France ?|2019
En quelle année débute Demain nous appartient ?|2017
`);
more("Enfance et années 90", ``, `
En quelle année sort la Game Boy Color ?|1998
En quelle année sort le Tamagotchi en Europe ?|1997
En quelle année sort Pokémon Jaune au Japon ?|1998
En quelle année sort le jeu Tomb Raider ?|1996
`);
// Série 8 : flash quiz et juste prix, tous thèmes
more("Histoire", `
Quelle guerre a opposé la France et l'Angleterre de 1337 à 1453 ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre des Deux-Roses
Quel pharaon est célèbre pour son masque funéraire en or ?|Toutânkhamon|Ramsès II|Khéops|Akhenaton
Quel chef des Huns était surnommé le fléau de Dieu ?|Attila|Gengis Khan|Hannibal|Alaric
Quel traité a mis fin à la Première Guerre mondiale avec l'Allemagne en 1919 ?|Le traité de Versailles|Le traité de Rome|Le traité de Vienne|Le traité de Tordesillas
Quel président a fait abolir la peine de mort en France en 1981 ?|François Mitterrand|Valéry Giscard d'Estaing|Georges Pompidou|Jacques Chirac
`, `
En quelle année Rome est-elle fondée selon la légende, avant J.-C. ?|753
En quelle année débute la guerre de Cent Ans ?|1337
En quelle année est signé le traité de Rome créant la CEE ?|1957
`);
more("Géographie", `
Quel pays est le plus peuplé d'Europe, hors Russie ?|L'Allemagne|La France|L'Italie|L'Espagne
Quel est le plus haut sommet d'Afrique ?|Le Kilimandjaro|Le mont Kenya|Le mont Stanley|L'Atlas
Quel océan borde la côte ouest de la France ?|L'Atlantique|Le Pacifique|L'océan Indien|L'Arctique
Quelle mer sépare l'Europe de l'Afrique ?|La Méditerranée|La Baltique|La mer Rouge|La mer Noire
Quelle est la plus grande île de la Méditerranée ?|La Sicile|La Sardaigne|La Corse|Chypre
`, `
Combien de pays compte l'Afrique, reconnus par l'ONU ?|54
Quelle est la superficie de la France métropolitaine en milliers de km², arrondie à la dizaine ?|550
Combien de fuseaux horaires la Russie compte-t-elle ?|11
`);
more("Jeux vidéo", `
Quel jeu de combat met en scène Scorpion et Sub-Zero ?|Mortal Kombat|Street Fighter|Tekken|Soulcalibur
Quelle franchise suit Sora dans des mondes Disney ?|Kingdom Hearts|Final Fantasy|Dragon Quest|Persona
Quel éditeur est à l'origine de Call of Duty ?|Activision|Electronic Arts|Ubisoft|Valve
Quel jeu de ferme met en scène un fermier qui reprend la ferme de son grand-père ?|Stardew Valley|Minecraft|Terraria|Animal Crossing
Comment s'appelle le royaume de Zelda ?|Hyrule|Termina|Narnia|Azeroth
`, `
En quelle année sort Zelda: Ocarina of Time ?|1998
En quelle année sort Half-Life ?|1998
En quelle année sort The Last of Us ?|2013
`);
more("Culture générale", `
Qui est crédité de l'invention du téléphone ?|Graham Bell|Edison|Tesla|Marconi
Qui a mis au point l'ampoule électrique commercialisée ?|Edison|Tesla|Bell|Volta
Quel est le livre le plus vendu au monde ?|La Bible|Le Petit Prince|Don Quichotte|Harry Potter
Quelle est la première lettre de l'alphabet grec ?|Alpha|Bêta|Oméga|Delta
Quelle chaîne de montagnes est la plus haute du monde ?|L'Himalaya|Les Alpes|Les Andes|Les Rocheuses
`, `
Combien de lettres compte l'alphabet grec ?|24
Combien de cases blanches compte un échiquier ?|32
Combien de secondes compte une journée ?|86400
`);
more("Film et série", `
Qui a réalisé Le Parrain ?|Francis Ford Coppola|Martin Scorsese|Brian De Palma|Sergio Leone
Quel acteur joue Indiana Jones ?|Harrison Ford|Tom Selleck|Kurt Russell|Mel Gibson
Qui joue Hermione Granger ?|Emma Watson|Emma Stone|Keira Knightley|Daisy Ridley
Quelle actrice joue Katniss Everdeen ?|Jennifer Lawrence|Emma Stone|Scarlett Johansson|Kristen Stewart
Quel film de 2011 est réalisé par Nakache et Toledano ?|Intouchables|Bienvenue chez les Ch'tis|Le Dîner de cons|La Haine
`, `
En quelle année sort Le Parrain ?|1972
En quelle année sort Pulp Fiction ?|1994
Combien de films compte la saga Pirates des Caraïbes, jusqu'en 2017 ?|5
En quelle année sort Les Bronzés ?|1978
`);
more("Sport", `
Quel pays a inventé le rugby ?|L'Angleterre|La France|La Nouvelle-Zélande|L'Écosse
Quel nageur américain a gagné 23 médailles d'or olympiques ?|Michael Phelps|Mark Spitz|Ryan Lochte|Caeleb Dressel
Quel sport pratique Simone Biles ?|La gymnastique|L'athlétisme|La natation|Le judo
Quel Français a gagné le Tour de France 1985 ?|Bernard Hinault|Laurent Fignon|Bernard Thévenet|Jean-François Bernard
Quelle ville a accueilli les JO d'été 2016 ?|Rio de Janeiro|Londres|Tokyo|Pékin
`, `
Combien de médailles d'or la France gagne-t-elle à Paris 2024 ?|16
Quelle est la longueur d'un terrain de football en mètres, environ ?|105
Combien de sets maximum dans un match masculin de Grand Chelem ?|5
`);
more("Musique", `
Quel groupe français a chanté Around the World ?|Daft Punk|Justice|Air|Phoenix
Qui a composé Le Lac des cygnes ?|Tchaïkovski|Stravinsky|Prokofiev|Rachmaninov
Quel groupe a chanté Bohemian Rhapsody ?|Queen|Les Beatles|Led Zeppelin|Pink Floyd
Qui a chanté Je t'aime... moi non plus avec Jane Birkin ?|Serge Gainsbourg|Johnny Hallyday|Alain Delon|Daniel Balavoine
`, `
Combien de symphonies numérotées Mozart a-t-il composées ?|41
En quelle année John Lennon est-il assassiné ?|1980
En quelle année meurt Elvis Presley ?|1977
`);
more("Record ou fait insolite", `
Quel est le plus grand lac d'eau douce du monde par superficie ?|Le lac Supérieur|Le Baïkal|Le lac Victoria|Le lac Michigan
Quel est le plus grand pays d'Afrique par superficie ?|L'Algérie|Le Soudan|La RDC|La Libye
Quel animal a le cou le plus long ?|La girafe|L'autruche|Le cygne|Le chameau
Quel pays compte le plus de volcans actifs ?|L'Indonésie|Le Japon|L'Islande|Le Chili
`, `
Quelle est la profondeur du lac Baïkal en mètres, arrondie à la centaine ?|1600
Combien de tonnes pèse un éléphant d'Afrique mâle adulte, environ ?|6
`);
more("Logique et réflexion", `
Suite : 2, 3, 5, 9, 17, ... ?|33|31|34|35
Si 3 chats attrapent 3 souris en 3 minutes, combien de chats pour 100 souris en 100 minutes ?|3|100|33|1
Combien d'animaux de chaque espèce Moïse a-t-il emmenés dans l'arche ?|Aucun, c'était Noé|2|7|1
Une horloge sonne 6 coups en 5 secondes. Combien de secondes pour 12 coups ?|11|10|12|9
Je t'appartiens mais les autres m'utilisent plus que toi. Qui suis-je ?|Ton prénom|Ton argent|Ton temps|Ta voiture
`, `
Combien fait 17 × 6 ?|102
Suite : 1, 11, 21, 1211, 111221, ... ?|312211
Combien d'arêtes a un cube ?|12
Combien de sommets a un cube ?|8
`);
more("Sciences et nature", `
Quel est l'animal le plus lourd de tous les temps ?|La baleine bleue|Le diplodocus|L'éléphant|Le mégalodon
Quelle planète tourne presque couchée sur le côté ?|Uranus|Neptune|Saturne|Vénus
Quel scientifique a inventé le paratonnerre ?|Benjamin Franklin|Edison|Volta|Ampère
`, `
Combien de planètes du système solaire ont des anneaux ?|4
`);
more("Art et culture", `
Quel artiste a peint les boîtes de soupe Campbell's ?|Andy Warhol|Roy Lichtenstein|Basquiat|Keith Haring
Qui a écrit Le Horla ?|Maupassant|Zola|Flaubert|Daudet
Qui a composé Carmen ?|Bizet|Offenbach|Gounod|Massenet
`, `
En quelle année naît Beethoven ?|1770
En quelle année est publié 1984 ?|1949
`);
more("Pop culture", `
Quelle actrice joue Wonder Woman en 2017 ?|Gal Gadot|Margot Robbie|Brie Larson|Scarlett Johansson
Quel film met en scène le pilote Maverick ?|Top Gun|Days of Thunder|Cocktail|Rain Man
`, `
En quelle année sort Wonder Woman avec Gal Gadot ?|2017
En quelle année sort Top Gun: Maverick ?|2022
`);
more("Football", `
Quel joueur gagne le Ballon d'or 2018 ?|Luka Modrić|Cristiano Ronaldo|Lionel Messi|Kylian Mbappé
Quel club est surnommé Los Merengues ?|Le Real Madrid|Le FC Barcelone|L'Atlético|Valence
Quelle sélection est surnommée La Roja ?|L'Espagne|L'Argentine|L'Uruguay|Le Chili
Quelle sélection est surnommée L'Albiceleste ?|L'Argentine|L'Espagne|Le Brésil|L'Uruguay
`, `
Combien de Ballons d'or Michel Platini a-t-il gagnés ?|3
`);
more("Formule 1", `
Quel pilote est champion du monde en 1992 avec Williams ?|Nigel Mansell|Ayrton Senna|Alain Prost|Nelson Piquet
Quel pilote britannique est champion du monde en 1996 ?|Damon Hill|Nigel Mansell|David Coulthard|Eddie Irvine
`, `
Combien de titres mondiaux Ayrton Senna a-t-il gagnés ?|3
En quelle année Alain Prost gagne-t-il son dernier titre ?|1993
`);
more("Manga", `
Comment s'appelle le frère aîné de Sasuke ?|Itachi|Kakashi|Shisui|Naruto
Comment s'appelle la transformation blonde des Saiyans ?|Super Saiyan|Kaioken|Fusion|Ultra Instinct
`, ``);
// Série 9
more("Télé et émissions françaises", `
Quelle émission est animée par Nikos Aliagas depuis des années ?|The Voice|Koh-Lanta|Top Chef|Fort Boyard
Qui présente C à vous ?|Anne-Élisabeth Lemoine|Caroline Roux|Léa Salamé|Laurent Delahousse
Qui présente Cauchemar en cuisine en France ?|Philippe Etchebest|Cyril Lignac|Gordon Ramsay|Thierry Marx
Quel animateur présentait Sacrée Soirée ?|Jean-Pierre Foucault|Michel Drucker|Patrick Sabatier|Jacques Martin
Quel animateur présentait Champs-Élysées ?|Michel Drucker|Jean-Pierre Foucault|Patrick Sébastien|Nagui
Quel présentateur est associé à Des chiffres et des lettres ?|Patrice Laffont|Jean-Pierre Foucault|Julien Lepers|Armand Jammot
`, `
En quelle année débute C dans l'air ?|2001
En quelle année débute Capital sur M6 ?|1991
En quelle année débute Thalassa ?|1975
`);
more("Enfance et années 90", `
Quel acteur se déguise en nounou dans Madame Doubtfire ?|Robin Williams|Jim Carrey|Eddie Murphy|Steve Martin
Quel film Disney de 1992 met en scène un tapis volant ?|Aladdin|Le Roi lion|La Belle et la Bête|Pocahontas
Quel film Disney de 1991 met en scène une jeune femme et une bête ?|La Belle et la Bête|Aladdin|La Petite Sirène|Mulan
Quel film Disney de 1989 a pour héroïne Ariel ?|La Petite Sirène|Aladdin|Blanche-Neige|Cendrillon
`, `
En quelle année sort Aladdin, le dessin animé Disney ?|1992
En quelle année sort La Belle et la Bête, le dessin animé Disney ?|1991
En quelle année sort La Petite Sirène, le dessin animé Disney ?|1989
`);
more("Manga", ``, `
Combien d'épisodes compte Dragon Ball Z ?|291
Combien de volumes compte Slam Dunk ?|31
Combien de volumes compte Bleach ?|74
Combien de volumes compte L'Attaque des Titans ?|34
Combien d'épisodes compte Cowboy Bebop ?|26
`);
more("Formule 1", `
Quelle écurie Ayrton Senna rejoint-il en 1988 ?|McLaren|Lotus|Williams|Toleman
Qui est le premier champion du monde de F1, en 1950 ?|Giuseppe Farina|Juan Manuel Fangio|Alberto Ascari|Stirling Moss
Quel pilote argentin a gagné cinq titres dans les années 1950 ?|Juan Manuel Fangio|Carlos Reutemann|José Froilán González|Gastón Mazzacane
Quel circuit accueille le GP d'Espagne près de Barcelone ?|Montmeló|Jerez|Valence|Estoril
`, `
Combien de titres mondiaux compte Niki Lauda ?|3
Combien de titres mondiaux compte Jackie Stewart ?|3
En quelle année Niki Lauda a-t-il son grave accident au Nürburgring ?|1976
`);
more("Pop culture", `
Quelle chanteuse est surnommée Queen Bey ?|Beyoncé|Rihanna|Nicki Minaj|Cardi B
Quel super-héros a un bouclier étoilé ?|Captain America|Iron Man|Thor|Black Widow
Quel groupe a chanté Believer ?|Imagine Dragons|Coldplay|OneRepublic|Maroon 5
Qui joue Jon Snow dans Game of Thrones ?|Kit Harington|Sean Bean|Richard Madden|Liam Cunningham
Quelle série suit des survivants d'un crash aérien sur une île ?|Lost|Prison Break|24|Heroes
`, `
En quelle année sort Avengers: Infinity War ?|2018
En quelle année débute la série Lost ?|2004
En quelle année sort le premier film Twilight ?|2008
`);
more("Sciences et nature", `
Quel est le plus grand mammifère terrestre ?|L'éléphant d'Afrique|Le rhinocéros blanc|L'hippopotame|La girafe
Quel organe produit la bile ?|Le foie|Le pancréas|La rate|Le rein
Quel est le premier élément du tableau périodique ?|L'hydrogène|L'hélium|Le lithium|Le carbone
`, ``);
more("Art et culture", `
Qui a peint La Cène ?|Léonard de Vinci|Michel-Ange|Raphaël|Botticelli
Qui a écrit Phèdre ?|Racine|Corneille|Molière|Marivaux
Qui a écrit Le Bourgeois gentilhomme ?|Molière|Racine|Voltaire|Beaumarchais
`, `
En quelle année naît Marcel Proust ?|1871
En quelle année naît Édith Piaf ?|1915
`);
more("Football", `
Quel club est surnommé Les Canaris ?|Nantes|Lorient|Sochaux|Lens
Quel club est surnommé Les Dogues ?|Lille|Lens|Nice|Rennes
Quel est le stade de l'Olympique de Marseille ?|Le Vélodrome|Le Parc des Princes|La Beaujoire|Gerland
`, `
En quelle année le PSG est-il fondé ?|1970
Combien de titres de champion de France consécutifs l'OL a-t-il gagnés à partir de 2002 ?|7
`);
// Supprime les questions en double (même énoncé), sauf les « intrus »
(function () {
  const seen = new Set();
  for (const t in Q) for (const k of ["f", "p"]) Q[t][k] = Q[t][k].filter(x => { const q = x.split("|")[0]; if (q.startsWith("Quel intrus") ) return true; if (seen.has(q)) return false; seen.add(q); return true; });
})();
for (const t in C) C[t] = [...new Set(C[t])];
