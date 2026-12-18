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
const MORE = {"Années 80": "Jeanne Mas|Toute première fois;Images|Les démons de minuit;Gold|Capitaine abandonné;Début de Soirée|Nuit de folie;Julie Pietri|Ève lève-toi;Cookie Dingler|Femme libérée;Peter et Sloane|Besoin de rien, envie de toi;Partenaire Particulier|Partenaire particulier;Niagara|L'amour à la plage;Les Rita Mitsouko|Marcia Baïla;Mylène Farmer|Libertine;Daniel Balavoine|L'Aziza;France Gall|Babacar;Jean-Pierre Mader|Macumba;Émile et Images|Les démons de minuit;Vanessa Paradis|Joe le taxi;Kaoma|Lambada;Étienne Daho|Week-end à Rome;Alain Bashung|Gaby oh Gaby;Renaud|Morgane de toi;Francis Cabrel|L'encre de tes yeux;Johnny Hallyday|Quelque chose de Tennessee;Indochine|3e sexe;Elsa|T'en va pas;Caroline Loeb|C'est la ouate;Philippe Lavil|Il tape sur des bambous;Jean-Luc Lahaye|Femme que j'aime;Lio|Banana Split", "Années 2000": "Kyo|Dernière danse;Corneille|Parce qu'on vient de loin;Diam's|La boulette;Christophe Maé|On s'attache;Raphaël|Caravane;Amel Bent|Ma philosophie;Jenifer|J'attends l'amour;Nolwenn Leroy|Cassé;Lorie|Sur un air latino;Alizée|Moi Lolita;Yannick Noah|Les lionnes;Superbus|Butterfly;Grégoire|Toi + moi;Christophe Willem|Double Je;M. Pokora|Elle me contrôle;Sniper|Gravé dans la roche;K-Maro|Femme Like U;Tragédie|Hey Oh;Calogero|En apesanteur;Camille|Ta douleur;BB Brunes|Dis-moi;Sinik|Je réalise;Ilona Mitrecey|Un monde parfait;Magic System|Premier Gaou;Shy'm|Femme de couleur;Julien Doré|Les limites;Zazie|Rue de la paix", "Chanson française": "Édith Piaf|La Vie en rose;Charles Aznavour|La Bohème;Jacques Brel|Ne me quitte pas;Charles Trenet|La Mer;Serge Gainsbourg|La Javanaise;Françoise Hardy|Tous les garçons et les filles;Dalida|Il venait d'avoir 18 ans;Joe Dassin|L'été indien;Michel Delpech|Pour un flirt;Michel Fugain|Une belle histoire;Julien Clerc|Ma préférence;Alain Souchon|Foule sentimentale;Laurent Voulzy|Rockcollection;Francis Cabrel|Je l'aime à mourir;Michel Berger|Le paradis blanc;Véronique Sanson|Amoureuse;Renaud|Mistral gagnant;Florent Pagny|Savoir aimer;Pascal Obispo|Lucie;Patrick Bruel|Casser la voix;Céline Dion|Pour que tu m'aimes encore;Noir Désir|Le vent nous portera;Louise Attaque|J't'emmène au vent;Zaz|Je veux;Vianney|Je m'en vais;Claudio Capéo|Un homme debout;Kendji Girac|Color Gitano;Slimane|Mon amour", "Chanson internationale": "Michael Jackson|Thriller;Madonna|Like a Virgin;Whitney Houston|I Will Always Love You;The Beatles|Hey Jude;The Police|Every Breath You Take;Bon Jovi|Livin' on a Prayer;Oasis|Wonderwall;Britney Spears|Toxic;Spice Girls|Wannabe;Backstreet Boys|I Want It That Way;Eminem|Lose Yourself;Linkin Park|Numb;Amy Winehouse|Rehab;Katy Perry|Firework;Lady Gaga|Poker Face;Maroon 5|Sugar;Pharrell Williams|Happy;Mark Ronson|Uptown Funk;Imagine Dragons|Believer;Dua Lipa|Levitating;Harry Styles|As It Was;Miley Cyrus|Flowers;Sia|Chandelier;Avicii|Wake Me Up;PSY|Gangnam Style;Gotye|Somebody That I Used to Know;OneRepublic|Counting Stars;Lewis Capaldi|Someone You Loved", "Chanson actuelle": "Gims|Sois pas timide;Pierre Garnier|Ceux qu'on était;Santa|Recommence-moi;Zaho de Sagazan|La symphonie des éclairs;Slimane|Mon amour;Vianney|Call on me;Louane|Maman;Angèle|Bruxelles je t'aime;Aya Nakamura|Djadja;Stromae|L'enfer;Clara Luciani|La grenade;Juliette Armanet|Le dernier jour du disco;Hoshi|Ta marinière;Grand Corps Malade|Mesdames;Soprano|À la vie à l'amour;Tayc|Le temps;Dadju|Reine;Jul|Tchikita;Ninho|Jefe;PLK|Petrouchka;Hervé|Si bien du mal;Teddy Swims|Lose Control;Benson Boone|Beautiful Things;Hozier|Too Sweet;Chappell Roan|Good Luck, Babe!;Billie Eilish|What Was I Made For", "Disney et Pixar": "Anaïs Delva|Libérée, délivrée|La Reine des neiges;|L'histoire de la vie|Le Roi lion;|Hakuna Matata|Le Roi lion;|Je suis ton ami|Toy Story;Cerise Calixte|Le bleu lumière|Vaiana;|Ne m'oublie pas|Coco;|Prince Ali|Aladdin;|Ce rêve bleu|Aladdin;|Sous l'océan|La Petite Sirène;|Partir là-bas|La Petite Sirène;|Histoire éternelle|La Belle et la Bête;|Comme un homme|Mulan;|Réflexion|Mulan;|L'air du vent|Pocahontas;|De zéro en héros|Hercule;|Il en faut peu pour être heureux|Le Livre de la jungle;|Être un homme comme vous|Le Livre de la jungle;|Tout le monde veut devenir un cat|Les Aristochats;|Je voudrais déjà être roi|Le Roi lion;|Où est la vraie vie|Raiponce;|Toujours plus haut|La Reine des neiges;|Ne parlons pas de Bruno|Encanto", "Dessins animés (1990 à aujourd'hui)": "|Titeuf|Titeuf;|Oggy et les Cafards|Oggy et les Cafards;|Code Lyoko|Code Lyoko;|Totally Spies|Totally Spies;|Kim Possible|Kim Possible;|Winx Club|Winx Club;|Foot 2 rue|Foot 2 rue;|Wakfu|Wakfu;|Digimon|Digimon;|Beyblade|Beyblade;|Yu-Gi-Oh|Yu-Gi-Oh;|Sailor Moon|Sailor Moon;|Dragon Ball GT|Dragon Ball;|Les Zinzins de l'espace|Les Zinzins de l'espace;|Franklin|Franklin;|Martin Mystère|Martin Mystère;|Ben 10|Ben 10;|Teen Titans|Teen Titans", "Films et séries": "|Un, dos, tres|Un, dos, tres;|Plus belle la vie|Plus belle la vie;Bruno Coulais|Vois sur ton chemin|Les Choristes;Yann Tiersen|La valse d'Amélie|Amélie Poulain;|Mission Impossible|Mission impossible;John Williams|Jurassic Park|Jurassic Park;|James Bond Theme|James Bond;Vladimir Cosma|Reality|La Boum;|Stranger Things|Stranger Things;|La Casa de Papel|La Casa de Papel;Phantom Planet|California|Newport Beach;Lady Gaga|Shallow|A Star Is Born;Bill Medley|The Time of My Life|Dirty Dancing;John Travolta|You're the One That I Want|Grease;Kenny Loggins|Danger Zone|Top Gun;Coolio|Gangsta's Paradise|Esprits rebelles;|X-Files|X-Files;Alan Silvestri|Back to the Future|Retour vers le futur", "Jeux vidéo": "|Angry Birds|Angry Birds|i;|Mortal Kombat|Mortal Kombat|i;|Street Fighter|Street Fighter|i;|Final Fantasy|Final Fantasy|i;|Halo|Halo|i;|Assassin's Creed|Assassin's Creed|i;|The Last of Us|The Last of Us|i;|Kirby|Kirby|i;|Donkey Kong|Donkey Kong|i;|Mario Kart|Mario Kart|i;|Animal Crossing|Animal Crossing|i;|Uncharted|Uncharted|i;|God of War|God of War|i;|Metal Gear Solid|Metal Gear Solid|i;|Kingdom Hearts|Kingdom Hearts|i;Portal|Still Alive|Portal;|Fortnite|Fortnite|i;|Crash Bandicoot|Crash Bandicoot|i"};
for (const [t, l] of Object.entries(MORE)) THEMES[t] = [...new Map([...THEMES[t], ...l.split(";")].map(x => [x.split("|")[1], x])).values()];
const MORE2 = {"Années 80": "Jeanne Mas|En rouge et noir;Mylène Farmer|Sans contrefaçon;Indochine|Canary Bay;Téléphone|New York avec toi;Jean-Jacques Goldman|Je te donne;France Gall|Résiste;Michel Berger|La groupie du pianiste;Daniel Balavoine|Sauver l'amour;Laurent Voulzy|Belle-Île-en-Mer;Alain Souchon|La ballade de Jim;Francis Lalanne|On se retrouvera;Jackie Quartz|Juste une mise au point;Corynne Charby|Boule de flipper;Stéphanie|Ouragan;Muriel Dacq|Tropique;Raft|Yaka dansé;Patrick Hernandez|Born to Be Alive;Wham|Wake Me Up Before You Go-Go;Depeche Mode|Just Can't Get Enough;Eurythmics|Sweet Dreams", "Années 2000": "Kyo|Je cours;Calogero|Face à la mer;Christophe Maé|Belle demoiselle;Amel Bent|Ne retiens pas tes larmes;Diam's|Jeune demoiselle;Corneille|Seul au monde;Jenifer|Au soleil;Nâdiya|Et c'est parti;Leslie|Sobri;Matt Pokora|Showbiz;Lorie|Près de moi;Priscilla|Regarde-moi;Christophe Willem|Jacques a dit;Raphaël|Et dans 150 ans;BB Brunes|Le gang;Mika|Relax;Daniel Powter|Bad Day;Natasha Bedingfield|Unwritten;James Blunt|You're Beautiful;Lady Gaga|Just Dance", "Chanson française": "Édith Piaf|Non, je ne regrette rien;Charles Aznavour|Emmenez-moi;Jacques Brel|Amsterdam;Claude Nougaro|Toulouse;Gilbert Bécaud|Nathalie;Joe Dassin|Et si tu n'existais pas;Claude François|Comme d'habitude;Dalida|Paroles, paroles;Michel Polnareff|La poupée qui fait non;Nino Ferrer|Le Sud;Jacques Dutronc|Il est cinq heures, Paris s'éveille;Johnny Hallyday|Allumer le feu;Michel Sardou|La maladie d'amour;Jean Ferrat|La montagne;Georges Brassens|Les copains d'abord;Bénabar|Le dîner;Tryo|L'hymne de nos campagnes;Stromae|Formidable", "Chanson internationale": "ABBA|Mamma Mia;Queen|We Will Rock You;Michael Jackson|Beat It;Elton John|I'm Still Standing;The Rolling Stones|Satisfaction;Bob Marley|Three Little Birds;U2|With or Without You;Scorpions|Wind of Change;Coldplay|Yellow;Rihanna|Diamonds;Beyoncé|Halo;Justin Timberlake|Can't Stop the Feeling;Ed Sheeran|Perfect;Adele|Hello;The Weeknd|Starboy;Shakira|Waka Waka;Daft Punk|Get Lucky;Maroon 5|Moves Like Jagger;Alan Walker|Faded;Glass Animals|Heat Waves", "Chanson actuelle": "Angèle|Oui ou non;Gims|Spider;Aya Nakamura|Pookie;Slimane|Résister;Clara Luciani|Respire encore;Hoshi|Amour censure;Soolking|Suavemente;Naps|La kiffance;Tiakola|Meuda;Gazo|Die;Benson Boone|Mystical Magical;Tate McRae|Greedy;Dua Lipa|Houdini;Ariana Grande|We Can't Be Friends;Sabrina Carpenter|Please Please Please;Gracie Abrams|That's So True", "Disney et Pixar": "|L'amour brille sous les étoiles|Le Roi lion;|C'est la fête|La Belle et la Bête;|Je n'ai pas d'amis comme toi|Aladdin;|J'en ai rêvé|La Belle au bois dormant;|Un jour mon prince viendra|Blanche-Neige;|Supercalifragilisticexpialidocious|Mary Poppins;|Il vit en toi|Le Roi lion 2;|Le monde est à moi|La Princesse et la Grenouille;|Pour les hommes|Vaiana;|Le festin|Ratatouille", "Dessins animés (1990 à aujourd'hui)": "|Babar|Babar;|Les Minikeums|Les Minikeums;|Les Razmoket|Les Razmoket;|Arthur|Arthur;|Shaman King|Shaman King;|Monster Allergy|Monster Allergy;|Trotro|L'âne Trotro;|T'choupi|T'choupi;|Didou|Didou;|Simsala Grimm|Simsala Grimm", "Films et séries": "|Premiers baisers|Premiers baisers;|Hélène et les garçons|Hélène et les garçons;Ennio Morricone|Chi Mai|Le Professionnel;Francis Lai|Un homme et une femme|Un homme et une femme;Eric Serra|The Big Blue|Le Grand Bleu;|The Addams Family|La Famille Addams;Will Smith|Men in Black|Men in Black;Aerosmith|I Don't Want to Miss a Thing|Armageddon;Berlin|Take My Breath Away|Top Gun;Irene Cara|Flashdance|Flashdance", "Jeux vidéo": "|Candy Crush|Candy Crush|i;|Among Us|Among Us|i;|Overwatch|Overwatch|i;|Resident Evil|Resident Evil|i;|Silent Hill|Silent Hill|i;|Persona 5|Persona|i;|Hollow Knight|Hollow Knight|i;|Cuphead|Cuphead|i;|Stardew Valley|Stardew Valley|i;|The Witcher|The Witcher|i"};
for (const [t, l] of Object.entries(MORE2)) THEMES[t] = [...new Map([...THEMES[t], ...l.split(";")].map(x => [x.split("|")[1], x])).values()];
const MORE3 = {"Années 80": "Indochine|Trois nuits par semaine;Jeanne Mas|Johnny, Johnny;Mylène Farmer|Désenchantée;Francis Cabrel|Sarbacane;Michel Sardou|Musulmanes;Johnny Hallyday|L'envie;Renaud|Dès que le vent soufflera;Jean-Jacques Goldman|Envole-moi;Claude Barzotti|Le Rital;Herbert Léonard|Pour le plaisir;François Feldman|Les valses de Vienne;Patrick Bruel|Place des grands hommes;Rose Laurens|Africa;Alphaville|Big in Japan;Modern Talking|You're My Heart, You're My Soul;Rick Astley|Never Gonna Give You Up;Kim Wilde|Cambodia;Soft Cell|Tainted Love;Bananarama|Venus;Opus|Live Is Life;Phil Collins|In the Air Tonight;Nena|99 Luftballons", "Années 2000": "Kyo|Le chemin;Diam's|DJ;Jenifer|Ma révolution;Amel Bent|Nouveau français;Christophe Maé|Dingue, dingue, dingue;Julien Doré|Kiss Me Forever;Calogero|Si seulement je pouvais lui manquer;Emma Daumas|Tu seras;Lorie|La positive attitude;Tina Arena|Aller plus haut;Garou|Seul;Natasha St-Pier|Tu trouveras;Hélène Ségara|Il y a trop de gens qui t'aiment;Ridan|Ulysse;Martin Solveig|Rejection;Bob Sinclar|Love Generation;Nelly Furtado|Maneater;Avril Lavigne|Complicated;Evanescence|Bring Me to Life;Las Ketchup|The Ketchup Song;O-Zone|Dragostea Din Tei", "Chanson française": "Édith Piaf|Milord;Charles Aznavour|For me formidable;Jacques Brel|Le plat pays;Yves Montand|Les feuilles mortes;Barbara|L'aigle noir;Léo Ferré|Avec le temps;Claude François|Le lundi au soleil;Joe Dassin|Siffler sur la colline;Michel Fugain|Fais comme l'oiseau;Christophe|Aline;Hervé Vilard|Capri, c'est fini;Sylvie Vartan|La plus belle pour aller danser;France Gall|Poupée de cire, poupée de son;Jacques Dutronc|Les cactus;Michel Polnareff|Lettre à France;Serge Lama|Je suis malade;Gérard Lenorman|La ballade des gens heureux;Yves Duteil|Prendre un enfant;Nicole Croisille|Téléphone-moi;Julien Clerc|Ce n'est rien", "Chanson internationale": "The Beatles|Let It Be;Elvis Presley|Jailhouse Rock;Frank Sinatra|My Way;Aretha Franklin|Respect;Stevie Wonder|Superstition;Bee Gees|Stayin' Alive;Gloria Gaynor|I Will Survive;AC/DC|Highway to Hell;Guns N' Roses|Sweet Child o' Mine;Red Hot Chili Peppers|Californication;Green Day|Basket Case;No Doubt|Don't Speak;Cher|Believe;Ricky Martin|Livin' la Vida Loca;Robbie Williams|Angels;Kylie Minogue|Can't Get You Out of My Head", "Chanson actuelle": "Zaho de Sagazan|Aspiration;Pierre Garnier|Nous on sait;Gims|Ninao;Aya Nakamura|Copines;Angèle|Libre;Stromae|Santé;Orelsan|La quête;Bigflo & Oli|Dommage;Vianney|Pas là;Louane|Jour 1;Amir|J'ai cherché;Kendji Girac|Andalouse;Soprano|Le coach;Dadju|Jaloux;Joseph Kamel|Celui qui part;Myles Smith|Stargazing", "Disney et Pixar": "|Prince Ali reprise|Aladdin;|Gaston|La Belle et la Bête;|Pauvres âmes en perdition|La Petite Sirène;|Soyez prêtes|Le Roi lion;|L'Amérique|Oliver et Compagnie;|Fils de l'homme|Tarzan;|Toujours dans mon cœur|Tarzan;|Les cloches de Notre-Dame|Le Bossu de Notre-Dame;|Cruella|Les 101 Dalmatiens;|Chim chim cheree|Mary Poppins", "Dessins animés (1990 à aujourd'hui)": "|Bob le bricoleur|Bob le bricoleur;|Dora l'exploratrice|Dora l'exploratrice;|Petit Ours Brun|Petit Ours Brun;|Marsupilami|Marsupilami;|Cédric|Cédric;|Les Simpson|Les Simpson;|Tintin|Tintin", "Films et séries": "|The Pink Panther|La Panthère rose;|Indiana Jones|Indiana Jones;|Superman|Superman;|The Good, the Bad and the Ugly|Le Bon, la Brute et le Truand;|Breaking Bad|Breaking Bad;|The Big Bang Theory|The Big Bang Theory;|The Walking Dead|The Walking Dead;|Sherlock|Sherlock", "Jeux vidéo": "|Doom|Doom|i;|Half-Life|Half-Life|i;|League of Legends|League of Legends|i;|Red Dead Redemption|Red Dead Redemption|i;|Metroid|Metroid|i;|Fire Emblem|Fire Emblem|i;|Elden Ring|Elden Ring|i"};
for (const [t, l] of Object.entries(MORE3)) THEMES[t] = [...new Map([...THEMES[t], ...l.split(";")].map(x => [x.split("|")[1], x])).values()];
const MORE4 = {"Années 80": "Johnny Hallyday|Marie;Michel Sardou|En chantant;Francis Cabrel|La dame de Haute-Savoie;Sabrina|Boys;Desireless|John;A-ha|The Sun Always Shines on T.V.", "Années 2000": "Kyo|Contact;Christophe Maé|Mon p'tit gars;Zazie|J'envoie valser;Calogero|Yalla;Sean Paul|Temperature;Usher|Yeah!", "Chanson française": "Charles Trenet|Douce France;Bourvil|La tendresse;Joe Dassin|Le petit pain au chocolat;Alain Bashung|La nuit je mens;Daniel Balavoine|Le chanteur;Patricia Kaas|Mon mec à moi;Marc Lavoine|Elle a les yeux revolver;Pierre Bachelet|Les corons", "Chanson internationale": "Nirvana|Come as You Are;David Bowie|Heroes;Prince|Purple Rain;Tina Turner|The Best;George Michael|Careless Whisper;The Cranberries|Zombie;R.E.M.|Losing My Religion;The Killers|Mr. Brightside;Adele|Someone Like You;Ed Sheeran|Bad Habits;Kate Bush|Running Up That Hill", "Chanson actuelle": "Angèle|Ta reine;Gims|Bella;Aya Nakamura|40%;Slimane|Viens on s'aime;Vianney|Beau-papa;Louane|Avenir;Orelsan|Basique;Soolking|Dalida;Ninho|La vie qu'on mène;Jul|Bande organisée;Kendji Girac|Les yeux de la mama;Clara Luciani|Amour toujours;Hoshi|Et même après je t'aimerai;Stromae|Papaoutai;Indila|Dernière danse;Amir|On dirait", "Disney et Pixar": "|Je vais voler|Raiponce;|J'ai un rêve|Raiponce;|Le renouveau|La Reine des neiges;|En été|La Reine des neiges;|Dans un autre monde|La Reine des neiges;|Pour les hommes|Vaiana;|Humain à nouveau|La Belle et la Bête;|Bella notte|La Belle et le Clochard;|Quand on prie la bonne étoile|Pinocchio;|Siffler en travaillant|Blanche-Neige;|Bibbidi-Bobbidi-Boo|Cendrillon;|La parade des éléphants|Le Livre de la jungle", "Dessins animés (1990 à aujourd'hui)": "|Zou|Zou;|Masha et Michka|Masha et Michka;|Pyjamasques|Pyjamasques;|Chica Vampiro|Chica Vampiro;|Inazuma Eleven|Inazuma Eleven;|Fairy Tail|Fairy Tail;|Bleach|Bleach;|Demon Slayer|Demon Slayer;|South Park|South Park;|Futurama|Futurama", "Films et séries": "|Gladiator|Gladiator;|Interstellar|Interstellar;|Inception|Inception;|The Avengers|Avengers;|The Lord of the Rings|Le Seigneur des anneaux;|Narcos|Narcos;|Squid Game|Squid Game;|Peaky Blinders|Peaky Blinders;|Downton Abbey|Downton Abbey;|Rocky Gonna Fly Now|Rocky", "Jeux vidéo": "|World of Warcraft|World of Warcraft|i;|Diablo|Diablo|i;|Castlevania|Castlevania|i;|Mega Man|Mega Man|i;|Tomb Raider|Tomb Raider|i;|Grand Theft Auto|GTA|i;|Splatoon|Splatoon|i"};
for (const [t, l] of Object.entries(MORE4)) THEMES[t] = [...new Map([...THEMES[t], ...l.split(";")].map(x => [x.split("|")[1], x])).values()];
const MORE5 = {"Disney et Pixar": "|C'est ça l'amour|La Reine des neiges;|Je te cherche|La Reine des neiges 2;|Dans un autre monde|La Reine des neiges 2;|J'irai où tu iras|Frère des ours;|Au bout du rêve|La Princesse et la Grenouille;|Mes amis de l'au-delà|La Princesse et la Grenouille;|Une belle nuit|La Belle et le Clochard;|Tendre rêve|Cendrillon;|Heigh-Ho|Blanche-Neige;|Le pays imaginaire|Peter Pan;|Tu t'envoles|Peter Pan;|Aie confiance|Le Livre de la jungle;|Mon petit cœur|Dumbo;|Infiltré|Mulan;|Sauvages|Pocahontas;|Charger|Hercule;|Rien qu'un jour|Le Bossu de Notre-Dame;|Enfant de l'homme|Tarzan;|Ce n'est pas la fin|Encanto;|La famille Madrigal|Encanto;|Un poco loco|Coco;|Down to Earth|WALL-E;|Sally's Song|L'Étrange Noël de monsieur Jack", "Dessins animés (1990 à aujourd'hui)": "|Boule et Bill|Boule et Bill;|Lucky Luke|Lucky Luke;|Les Schtroumpfs|Les Schtroumpfs;|Galactik Football|Galactik Football;|Angelo la débrouille|Angelo la débrouille;|Zig et Sharko|Zig et Sharko;|Les Lapins Crétins|Les Lapins Crétins;|Simon|Simon;|Barbapapa|Barbapapa;|Maya l'abeille|Maya l'abeille;|Sam le pompier|Sam le pompier;|Caillou|Caillou;|Bluey|Bluey;|Lilo et Stitch|Lilo et Stitch;|Teletubbies|Teletubbies;|Hunter x Hunter|Hunter x Hunter;|My Hero Academia|My Hero Academia;|Jujutsu Kaisen|Jujutsu Kaisen;|L'Attaque des Titans|L'Attaque des Titans;|Death Note|Death Note;|Fullmetal Alchemist|Fullmetal Alchemist;|Gravity Falls|Gravity Falls;|Adventure Time|Adventure Time;|Scooby-Doo|Scooby-Doo;|Les Tortues Ninja|Les Tortues Ninja;|Sakura|Sakura;|Medabots|Medabots;|Zatch Bell|Zatch Bell;|Olive et Tom|Olive et Tom", "Films et séries": "|Dexter|Dexter;|Lost|Lost;|Prison Break|Prison Break;|Dr House|Dr House;|Grey's Anatomy|Grey's Anatomy;|Malcolm|Malcolm;|Buffy|Buffy;|Charmed|Charmed;|Smallville|Smallville;|Desperate Housewives|Desperate Housewives;|Westworld|Westworld;|The Witcher|The Witcher;|Vikings|Vikings;|Lupin|Lupin;|Outlander|Outlander;|Twin Peaks|Twin Peaks;|Braveheart|Braveheart;|Forrest Gump|Forrest Gump;|Le Parrain|Le Parrain;|Les Dents de la mer|Les Dents de la mer;|E.T.|E.T.;|Matrix|Matrix;|Shrek|Shrek;|Kaamelott|Kaamelott;|Les Bronzés|Les Bronzés;|Intouchables|Intouchables;|La La Land|La La Land;|Barbie|Barbie", "Jeux vidéo": "|Pokémon|Pokémon|i;|Far Cry|Far Cry|i;|Fallout|Fallout|i;|Mass Effect|Mass Effect|i;|BioShock|BioShock|i;|Bloodborne|Bloodborne|i;|Dark Souls|Dark Souls|i;|Hades|Hades|i;|Celeste|Celeste|i;|NieR|NieR|i;|Destiny|Destiny|i;|Valorant|Valorant|i;|Counter-Strike|Counter-Strike|i;|Call of Duty|Call of Duty|i;|Battlefield|Battlefield|i;|FIFA|FIFA|i;|Just Dance|Just Dance|i;|Wii Sports|Wii Sports|i;|Luigi's Mansion|Luigi's Mansion|i;|Super Smash Bros|Super Smash Bros|i;|Star Fox|Star Fox|i;|F-Zero|F-Zero|i;|EarthBound|EarthBound|i;|Chrono Trigger|Chrono Trigger|i;|Dragon Quest|Dragon Quest|i;|Monster Hunter|Monster Hunter|i;|Tekken|Tekken|i;|Soulcalibur|Soulcalibur|i;|Spyro|Spyro|i;|Rayman|Rayman|i;|The Sims|The Sims|i;|Civilization|Civilization|i"};
for (const [t, l] of Object.entries(MORE5)) THEMES[t] = [...new Map([...THEMES[t], ...l.split(";")].map(x => [x.split("|")[1], x])).values()];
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
body.phone.scored{padding:80px 12px 90px}
body.phone aside{top:auto;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));width:auto;flex-direction:row;align-items:center;overflow-x:auto}
body.phone aside h3{display:none}body.phone aside .chip{flex:none;font-size:16px}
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
  const nameOnly = !song.artist && song.track === song.title;
  return list.find(r => r.previewUrl && norm(r.trackName).includes(norm(song.track)) &&
    (!nameOnly || /soundtrack|bande originale|g[ée]n[ée]rique|theme|th[èe]me|game|anime|t[ée]l[ée]|series|s[ée]rie|enfants|children/i.test(`${r.trackName} ${r.collectionName} ${r.primaryGenreName}`)) &&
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
  const f = el("div", `${ok ? "✔ Bravo !" : "✖ Raté !"} ${points ? (points > 0 ? "+" : "") + points : ""}`, document.body, ok ? "flash good" : "flash bad");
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
  G.stage = "end"; title("Classement final"); countdown(0); publish({ stage: "end" });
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
  document.body.classList.add("phone");
  const b = el("button", "Retour", document.body); b.id = "leave";
  b.onclick = () => { send({ type: "leave" }); me = null; store("me", "null"); seen = clocked = ""; board(); countdown(0); show("join"); };
} else {
  const b = el("button", "Retour", $("lobby"), "pink");
  b.onclick = () => { if (ws) { ws.onclose = null; ws.close(); } show("home"); };
}

// Musique d'ambiance : écran principal, hors des manches
const ambiance = new Audio("musique-menu.mp3");
ambiance.loop = true; ambiance.volume = 0.35;
let muted = false;
const mute = el("button", "🔊 Musique", document.body); mute.id = "mute";
el("style", "#mute{position:fixed;z-index:2;left:12px;bottom:12px;font-size:18px;padding:10px 14px}", document.head);
function syncMusic() {
  const host = role !== "player";
  mute.hidden = !host;
  const wanted = host && !muted && (!G || G.stage === "end");
  if (!wanted) ambiance.pause();
  else if (ambiance.paused) ambiance.play().catch(() => {});
}
mute.onclick = () => { muted = !muted; mute.textContent = muted ? "🔇 Musique" : "🔊 Musique"; };
document.addEventListener("click", syncMusic);
setInterval(syncMusic, 300);
syncMusic();
