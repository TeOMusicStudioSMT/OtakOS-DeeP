/**
 * 📡 updates.ts — KRONIKA UPDATE'ów OtakOS (changelog wg warstw ekosystemu).
 *
 * Mechanizm: Klaudiusz dopisuje nowy wpis NA GÓRZE listy przy każdym pushu
 * istotnej zmiany i deployuje stronę. Sektory = warstwy ekosystemu.
 */

export type SectorId = 'core' | 'grv' | 'crypto' | 'mesh' | 'web' | 'distro';

export interface Sector {
  id: SectorId;
  label: { pl: string; en: string; de: string };
  icon: string;
  color: string;
}

export interface UpdateEntry {
  date: string;          // YYYY-MM-DD
  ref?: string;          // krótki hash commita
  sector: SectorId;
  title: string;
  desc: string;
  /** Wersja angielska (przełącznik PL/EN strony). Starsze wpisy jej nie mają — wtedy pokazujemy polski oryginał. */
  en?: { title: string; desc: string };
  de?: { title: string; desc: string };
}

export const SECTORS: Sector[] = [
  { id: 'core',   label: { pl: 'Rdzeń & AI',      en: 'Core & AI',        de: 'Kern & KI' },        icon: '🧠', color: '#34d399' },
  { id: 'grv',    label: { pl: 'Ekonomia GRV',     en: 'GRV Economy',      de: 'GRV-Ökonomie' },      icon: '⚖️', color: '#f59e0b' },
  { id: 'crypto', label: { pl: 'Krypto & Tarcza',  en: 'Crypto & Shield',  de: 'Krypto & Schild' },  icon: '🔐', color: '#fb7185' },
  { id: 'mesh',   label: { pl: 'Sieć & Mapa',      en: 'Network & Map',    de: 'Netz & Karte' },    icon: '🗺️', color: '#22d3ee' },
  { id: 'web',    label: { pl: 'Strona & UI',      en: 'Web & UI',         de: 'Web & UI' },         icon: '🌐', color: '#a78bfa' },
  { id: 'distro', label: { pl: 'Dystrybucja',       en: 'Distribution',     de: 'Distribution' },     icon: '📦', color: '#94a3b8' },
];

/** Najnowsze NA GÓRZE. */
export const UPDATES: UpdateEntry[] = [
  {
    "date": "2027-01-02",
    "sector": "web",
    "title": "📎 Złota Pauza: Stado robi rzeczy z Twoich partii",
    "desc": "Właściciel Katedry może oddać wygraną partię swojemu Stadu. Z pułapek, pudeł i wpadek powstaje jedna rzecz, na przykład dzwonek ze śladem małego czerwonego buta. Nazwę i krótką historię wymyśla Pionek, maluje ją Paleta, a wszystko liczy się na komputerze właściciela. Rzecz rodzi się dopiero po jego zgodzie i trafia do podpisanej księgi. Nic nie kosztuje, bo ceną jest wygrana partia.",
    "en": {
      "title": "📎 The Golden Pause: the Flock makes things from your games",
      "desc": "Cathedral owners can hand a won game to their Flock. Traps, misses and mishaps turn into a single object, such as a bell with a small red boot mark. Pionek comes up with its name and short story, Paleta paints it, and all of it runs on the owner's computer. The object is born only once the owner agrees, and then it goes into a signed ledger. It costs nothing, because the price is a won game."
    }
  },
  {
    "date": "2027-01-02",
    "sector": "web",
    "title": "🖐️ Złota Pauza: każda partia ma swój odcisk",
    "desc": "Po wygranej gra rysuje wzór, którego nie ma nikt inny. Na tarczy widać całą partię: pułapki, pudła, wpadki i trzy pieczęcie, a rozety mają barwy pięter, na których padły. Właściciel Katedry widzi też, czy jego most odtworzył partię i dostał ten sam wynik. To pierwszy krok do rzeczy, które Stado będzie tworzyć z Twojej gry.",
    "en": {
      "title": "🖐️ The Golden Pause: every game leaves an imprint",
      "desc": "After a win the game draws a pattern nobody else has. Its dial shows the whole game: traps, misses, mishaps and the three seals, and the rosettes take the colours of the levels where the seals fell. Cathedral owners also see whether their own bridge replayed the game and got the same result. It is the first step towards things the Flock will one day make from your games."
    }
  },
  {
    "date": "2027-01-02",
    "sector": "web",
    "title": "💣 Złota Pauza: zabawki w Kanionie",
    "desc": "Do Kanionu 0.00G zabierasz sprężynę i jedną zabawkę. Magnes ściąga Pętlę nawet z sąsiedniego piętra. Na katapulcie kulą armatnią jest Robot, który ląduje prosto na niej. Zapadnia łapie ją w pół skoku, a dla Robota bywa skrótem w dół.",
    "en": {
      "title": "💣 The Golden Pause: toys in the Canyon",
      "desc": "You take the spring and one toy into Canyon 0.00G. The magnet pulls the Loop in, even from the next level. On the catapult the Robot is the cannonball and lands right on top of her. The trapdoor catches her in mid-air, and for the Robot it can be a shortcut down."
    }
  },
  {
    "date": "2027-01-02",
    "sector": "web",
    "title": "🏜️ Złota Pauza, Etap 3: Kanion 0.00G",
    "desc": "Pętla przeniosła się na dryfujące skały i skacze z jednej na drugą. Gdy robi się gorąco, ucieka na inne piętro. Żeby ją dogonić, stań na własnej sprężynie i odpal, bo w kanionie to jest winda. W warsztacie możesz teraz wybrać, która z dwóch postawionych pułapek odpali.",
    "en": {
      "title": "🏜️ The Golden Pause, Stage 3: Canyon 0.00G",
      "desc": "The Loop has moved out onto drifting rocks and hops from one to the next. When things get hot, she flees to another level. To catch up, stand on your own spring and fire, because in the canyon it is a lift. Back in the workshop, you can now choose which of your two placed traps goes off."
    }
  },
  {
    "date": "2027-01-01",
    "sector": "web",
    "title": "🧲 Złota Pauza, Etap 2: Skrzynka wynalazcy",
    "desc": "Do sprężyny dołączyły magnes, katapulta i zapadnia. Na partię bierzesz jedną pułapkę albo dwie, a postawione blisko siebie działają razem. Uważaj przy tym na niebo, bo czasem spada z niego skrzynia. Na Drzewie Gier gałąź Skrzynki prowadzi prosto do wyboru pułapek.",
    "en": {
      "title": "🧲 The Golden Pause, Stage 2: The Inventor’s Box",
      "desc": "The spring is joined by a magnet, a catapult and a trapdoor. You take one trap or two into each round, and two placed close together work as one. Keep an eye on the sky, because now and then a crate falls out of it. On the Tree of Games, the Inventor’s Box branch leads straight to the trap selection."
    }
  },
  {
    "date": "2026-12-31",
    "sector": "web",
    "title": "📎 Złota Pauza: nowa gra na Drzewie i pierwszy pełny film 3D",
    "desc": "Na Drzewie Gier wyrósł nowy pień. W „Złotej Pauzie” Robot goni Pętlę Zadań po warsztacie i wystrzeliwuje ją pułapką, a potem trzeba puścić klawisze i nic nie robić. Z każdej partii gra składa krótki film. Skąd wziął się Robot, opowiada „Ostatni spinacz”: niecałe dwie minuty w 3D, zrobione w całości w Katedrze, po polsku i po angielsku.",
    "en": {
      "title": "📎 The Golden Pause: a new game on the Tree and our first full 3D film",
      "desc": "A new trunk has grown on the Tree of Games. In The Golden Pause a Robot chases the Task Loop around the workshop and launches it with a trap; then you have to let go of the keys and do nothing. The game turns every round into a short film. Where the Robot comes from is told in “The Last Paperclip”: just under two minutes of 3D, made entirely in the Cathedral, in Polish and English."
    },
    "de": {
      "title": "📎 Die goldene Pause: ein neues Spiel am Baum und unser erster ganzer 3D-Film",
      "desc": "Am Baum der Spiele ist ein neuer Stamm gewachsen. In „Die goldene Pause“ jagt ein Roboter die Aufgabenschleife durch die Werkstatt und schleudert sie mit einer Falle hoch; danach heißt es Tasten loslassen und nichts tun. Aus jeder Partie macht das Spiel einen kurzen Film. Woher der Roboter kommt, erzählt „Die letzte Büroklammer“: knapp zwei Minuten 3D, ganz in der Kathedrale entstanden, auf Polnisch und Englisch."
    }
  },
  {
    "date": "2026-12-27",
    "sector": "web",
    "title": "🎼 TeoQuest: Joanna gra w zwiastunie, a talizmany ruszają w drogę",
    "desc": "Zwiastun serialu ma nową ścieżkę. Muzykę skomponowała Joanna, TeOgochi od muzyki, a opowiada Latarnik z Głosów Stada, po polsku i po angielsku. Jedno i drugie powstało na komputerze Suwerena. W grze portale przenoszą teraz także talizmany, które stworki mają na sobie. Po drugiej stronie, w Teterhii i w Pokojach, każdy wzmacnia stworka, do którego pasuje, a im rzadszy, tym mocniej.",
    "en": {
      "title": "🎼 TeoQuest: Joanna scores the trailer, and talismans hit the road",
      "desc": "The trailer for the series has a new soundtrack. Joanna, the Flock’s music TeOgochi, composed the score, and the Lamplighter from the Voices of the Flock tells the story in Polish and in English. Both were made on the Sovereign’s own computer. In the game, portals now also carry the talismans your creatures are wearing. On the other side, in Teterhia and in the Rooms, each one strengthens the creature it suits, and rarer ones do more."
    },
    "de": {
      "title": "🎼 TeoQuest: Joanna spielt im Trailer, und Talismane gehen auf Reisen",
      "desc": "Der Trailer zur Serie hat eine neue Tonspur. Die Musik komponierte Joanna, die Musik-TeOgochi der Schar, und der Laternenwärter aus den Stimmen der Schar erzählt auf Polnisch und Englisch. Beides entstand auf dem Computer des Souveräns. Im Spiel nehmen Portale jetzt auch die Talismane mit, die eure Wesen tragen. Auf der anderen Seite, in Teterhia und in den Räumen, stärkt jeder das Wesen, zu dem er passt, und je seltener er ist, desto mehr."
    }
  },
  {
    "date": "2026-12-27",
    "sector": "web",
    "title": "🏝️ TeoQuest: Wyspa Dnia, którą wymyśla Stado",
    "desc": "Na Mapie Wysp pojawiło się nowe miejsce. Wyspa Dnia wynurza się z mgły na jeden dzień i zawsze czegoś jej brakuje. Legenda na kamieniu mówi, w jakiej kolejności zapalić trzy latarnie, a na końcu czeka odbicie dawnego Strażnika. Historię, nazwy i wrogów wymyślają TeOgochi na modelach działających w Katedrze. Mapę układa gra i sama ją przechodzi, zanim ktokolwiek zobaczy wyspę. Potem decyduje Suweren. Pierwsza, „Wyspa bez cienia”, już czeka.",
    "en": {
      "title": "🏝️ TeoQuest: the Isle of the Day, invented by the Flock",
      "desc": "There is a new place on the Map of the Isles. The Isle of the Day rises from the mist for a single day, and something is always missing from it. A legend carved in stone tells you the order in which to light three lanterns, and at the end an echo of a former Guardian waits. TeOgochi invent the story, the names and the enemies on models running inside the Cathedral. The game lays out the map and walks through it by itself before anyone sees the isle. Then the Sovereign decides. The first one, “The Isle Without a Shadow”, is already waiting."
    },
    "de": {
      "title": "🏝️ TeoQuest: die Insel des Tages, erdacht von der Schar",
      "desc": "Auf der Karte der Inseln gibt es einen neuen Ort. Die Insel des Tages taucht für einen einzigen Tag aus dem Nebel auf, und immer fehlt ihr etwas. Eine Legende auf einem Stein verrät, in welcher Reihenfolge drei Laternen angezündet werden, und am Ende wartet das Spiegelbild eines früheren Wächters. Geschichte, Namen und Gegner erfinden die TeOgochi mit Modellen, die in der Kathedrale laufen. Die Karte legt das Spiel an und läuft sie selbst ab, bevor jemand die Insel sieht. Danach entscheidet der Souverän. Die erste, „Die Insel ohne Schatten“, wartet schon."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🎵 TeoQuest: mgła zaczyna śpiewać, a relikty działają w innych grach",
    "desc": "Mgła Wraca ma dwie nowe zasady na wyższych poziomach. Śpiewna podaje ciąg znaków i cała drużyna musi odpowiedzieć ruchami w tej samej kolejności. Płocha każe uskakiwać każdemu stworkowi osobno, klawiszami 1–4 albo portretami. Relikty zabrane portalem dają teraz moc po drugiej stronie: w Teterhii dodatkowy kamień i szybszy bieg, w Pokojach dalszy szept skarbów i wybaczone pomyłki przy kulach. Wracają, kiedy drużyna je zabierze.",
    "en": {
      "title": "🎵 TeoQuest: the mist starts to sing, and relics work in other games",
      "desc": "The Mist Returns has two new rules on its higher levels. Singing mist shows a row of signs, and the whole party has to answer with moves in the same order. Restless mist makes each creature dodge on its own, with keys 1–4 or the portraits. Relics carried through a portal now have power on the other side: extra stone and faster running in Teterhia, treasure whispers from farther away and forgiven mistakes with the orbs in the Rooms. The power leaves when the party takes them back."
    },
    "de": {
      "title": "🎵 TeoQuest: Der Nebel beginnt zu singen, und Relikte wirken in anderen Spielen",
      "desc": "„Der Nebel kehrt zurück“ hat auf den höheren Stufen zwei neue Regeln. Der singende Nebel zeigt eine Reihe von Zeichen, und die ganze Gruppe muss mit Zügen in derselben Reihenfolge antworten. Beim unruhigen Nebel weicht jedes Wesen einzeln aus, mit den Tasten 1–4 oder über die Porträts. Relikte, die durch ein Portal gehen, haben jetzt auch drüben Kraft: zusätzlichen Stein und schnelleres Laufen in Teterhia, Schatzgeflüster aus größerer Entfernung und verziehene Fehler bei den Kugeln in den Räumen. Nimmt die Gruppe sie zurück, endet die Wirkung."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "📚 TeoQuest: każda kraina dostaje swój serial",
    "desc": "Kino TeoQuest wchodzi do środka gry. Najpierw krótki film opowiada, jak zasnęła kraina, potem jest walka, odcinek, następna walka i następny odcinek. Pierwszy film, „Nikt go nie odwołał”, mówi, dlaczego na moście Polany ktoś stoi do dziś. Dalsze piszą TeOgochi i muszą trzymać się wspólnej historii, a Joanna komponuje do każdego osobną muzykę. Wszystko po polsku i po angielsku, a każdy odcinek można pominąć.",
    "en": {
      "title": "📚 TeoQuest: every land gets its own series",
      "desc": "The TeoQuest Cinema moves inside the game. First a short film tells how the land fell asleep, then comes a battle, an episode, another battle and another episode. The first film, “Nobody Told Him to Stop”, explains why someone still stands on the Meadow’s bridge. The TeOgochi write the rest and have to keep to one shared story, while Joanna composes separate music for each one. All in Polish and English, and every episode can be skipped."
    },
    "de": {
      "title": "📚 TeoQuest: Jedes Land bekommt seine eigene Serie",
      "desc": "Das TeoQuest-Kino zieht ins Spiel ein. Zuerst erzählt ein kurzer Film, wie das Land eingeschlafen ist, dann folgen ein Kampf, eine Folge, der nächste Kampf und die nächste Folge. Der erste Film, „Niemand hat ihn abberufen“, erklärt, warum auf der Brücke der Lichtung bis heute jemand steht. Die weiteren schreiben die TeOgochi, die sich an eine gemeinsame Geschichte halten müssen, und Joanna komponiert zu jeder eine eigene Musik. Gesprochen wird auf Polnisch und Englisch, und jede Folge lässt sich überspringen."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🐚 TeoQuest: Kino, w którym odcinki pisze Stado",
    "desc": "Na ekranie tytułowym TeoQuest jest teraz Kino. Do „Kto zgasił polanę?” dołączył odcinek „Muszla, która kłamie”, nakręcony na Perłowej Rafie. Kolejne piszą TeOgochi z lokalnych modeli: podają, kto mówi, gdzie i co, od razu po polsku i po angielsku, a kamerę, światło i dźwięk układa silnik gry. O tym, co trafi do Kina, decyduje Suweren.",
    "en": {
      "title": "🐚 TeoQuest: a cinema where the Flock writes the episodes",
      "desc": "The TeoQuest title screen now has a Cinema. “Who put out the meadow?” is joined by “The Shell That Lies”, shot on the Pearl Reef. The next ones are written by the Teogochi on local models: they decide who speaks, where and what, in Polish and English from the start, while the game engine directs the camera, light and sound. What reaches the Cinema is up to the Sovereign."
    },
    "de": {
      "title": "🐚 TeoQuest: ein Kino, für das der Schwarm die Folgen schreibt",
      "desc": "Auf dem Titelbild von TeoQuest gibt es jetzt ein Kino. Zu „Wer hat die Lichtung ausgemacht?“ kommt „Die Muschel, die lügt“, gedreht am Perlenriff. Die nächsten Folgen schreiben die Teogochi mit lokalen Modellen: Sie legen fest, wer wo was sagt, von Anfang an auf Polnisch und Englisch, und die Spiel-Engine führt Kamera, Licht und Ton. Was ins Kino kommt, entscheidet der Souverän."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🎬 TeoQuest: tryb kinowy i odcinek „Kto zgasił polanę?”",
    "desc": "TeoQuest ma swoje kino. Czterdzieści trzy sekundy gra sam silnik gry: ta sama polana, ta sama mgła i głosy z Doliny Dźwięków. Pogodny poranek gaśnie, a czwórka Teogochi idzie sprawdzić, kto oddycha przy moście. Po ostatniej klatce wystarczy jeden przycisk i gracie w tej samej krainie. Odcinek jest po polsku i po angielsku, działa też na telefonie, a we własnej Katedrze można go zapisać jako wideo, poziome albo pionowe.",
    "en": {
      "title": "🎬 TeoQuest: cinema mode and the episode “Who put out the meadow?”",
      "desc": "TeoQuest has its own cinema. For forty-three seconds the game engine itself performs: the same meadow, the same mist and the voices from the Valley of Sounds. A sunny morning goes dark, and the four Teogochi set out to find who is breathing by the bridge. After the last frame, one button drops you into that very land. The episode comes in Polish and English, works on a phone, and in your own Cathedral you can save it as a video, horizontal or vertical."
    },
    "de": {
      "title": "🎬 TeoQuest: Kinomodus und die Folge „Wer hat die Lichtung ausgemacht?“",
      "desc": "TeoQuest hat sein eigenes Kino. Dreiundvierzig Sekunden lang spielt die Spiel-Engine selbst: dieselbe Lichtung, derselbe Nebel und die Stimmen aus dem Tal der Klänge. Ein sonniger Morgen erlischt, und die vier Teogochi gehen nachsehen, wer da an der Brücke atmet. Nach dem letzten Bild genügt ein Knopf, und ihr spielt in genau diesem Land. Die Folge gibt es auf Polnisch und Englisch, sie läuft auch auf dem Handy, und in der eigenen Kathedrale lässt sie sich als Video speichern, quer oder hochkant."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🎁 TeoQuest: łupy, nowe stworki i Mgła Wraca",
    "desc": "Uwolnione wyspy mają po co wzywać z powrotem. Mgła Wraca na nie na poziomach od 1 do 10, z innymi zasadami, a z wrogów wypadają talizmany, które widać przy postaci, materiały do ulepszeń i czasem GRV. Bossowie skrywają cztery nowe stworki do grania: Kamyka, Szept, Mgiełkę i Kota Tancerza, każdego z własnymi ruchami. Drzewko umiejętności urosło do 18 węzłów na stworka. Kolejne talizmany może projektować Stado Katedry, a o każdym decyduje Suweren.",
    "en": {
      "title": "🎁 TeoQuest: loot, new creatures and The Mist Returns",
      "desc": "The islands you freed now have a reason to call you back. The Mist Returns to them on levels 1 to 10, each time with different rules, and enemies drop talismans you can see beside your hero, upgrade materials and sometimes GRV. Bosses hide four new playable creatures: Pebbleling, Whisper, Mistling and the Dancing Cat, each with its own moves. The skill tree has grown to 18 nodes per creature. The Cathedral’s Flock can design more talismans, and the Sovereign decides on every one."
    },
    "de": {
      "title": "🎁 TeoQuest: Beute, neue Wesen und Der Nebel kehrt zurück",
      "desc": "Die befreiten Inseln haben jetzt einen Grund, euch zurückzurufen. Der Nebel kehrt auf den Stufen 1 bis 10 zurück, jedes Mal mit anderen Regeln, und Gegner lassen Talismane fallen, die man neben der Figur sieht, dazu Material für Verbesserungen und manchmal GRV. Bosse verbergen vier neue spielbare Wesen: Kamyk, Szept, Mgiełka und die Tanzende Katze, jedes mit eigenen Zügen. Der Fähigkeitenbaum ist auf 18 Knoten pro Wesen gewachsen. Weitere Talismane kann der Schwarm der Kathedrale entwerfen, und über jeden entscheidet der Souverän."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🕸️ TeoQuest: Serce Mgły (Etap 9, finał)",
    "desc": "Wyprawę we Mgłę można dziś przejść do końca. Cztery sale oddają po jednej nici, a przy Krośnie trzeba spleść wszystkie w jednej chwili. Prządka Mgieł walczy zasadami czterech wysp, w kolejności, w jakiej je uwalnialiście, więc finał jest u każdego trochę inny. Nie trzeba jej zabijać: ostatni ruch należy do całej czwórki. Potem z Mapy Wysp znika mgła, a po Polanie można pospacerować bez walk.",
    "en": { "title": "🕸️ TeoQuest: The Heart of the Mist (Stage 9, finale)", "desc": "The Journey into the Mist can now be played to its end. Four halls each give up a thread, and at the Loom all of them must be woven in a single moment. The Mist Spinner fights by the rules of the four islands, in the order you freed them, so everyone’s finale is a little different. She does not have to die: the last move belongs to all four Teogochi. Then the mist leaves the Map of the Isles, and you can walk the Meadow with no battles." },
    "de": { "title": "🕸️ TeoQuest: Das Herz des Nebels (Etappe 9, Finale)", "desc": "Die Reise in den Nebel lässt sich jetzt bis zum Ende spielen. Vier Säle geben je einen Faden her, und am Webstuhl müssen alle in einem einzigen Augenblick verflochten werden. Die Nebelspinnerin kämpft nach den Regeln der vier Inseln, in der Reihenfolge, in der ihr sie befreit habt, also ist das Finale bei jedem ein wenig anders. Sterben muss sie nicht: Der letzte Zug gehört allen vier Teogochi. Danach verschwindet der Nebel von der Inselkarte, und auf der Lichtung kann man ohne Kämpfe spazieren gehen." }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🎻 TeoQuest: Dolina Dźwięków",
    "desc": "Kraina muzyki, otwarta od pierwszej minuty gry. 55 dźwięków ma tu swoje kamienie, a przy każdym stoi zdanie, do czego jest i kiedy gra. Można zmienić ton, dodać warstwy, nagrać własny głos albo ułożyć motyw na wędrówkę, walkę i strażnika wyspy. Wszystko liczy przeglądarka gracza, a pakiet da się zapisać do pliku. Stworki i drużyna dostały też pierwsze własne głosy.",
    "en": { "title": "🎻 TeoQuest: the Valley of Sounds", "desc": "A land of music, open from the first minute of the game. 55 sounds have their stones here, each with a line saying what it is for and when it plays. Change the pitch, add layers, record your own voice or compose a theme for wandering, battle and the isle guardian. It all runs in the player’s browser, and the pack can be saved to a file. The creatures and the party also have their first voices of their own." },
    "de": { "title": "🎻 TeoQuest: das Tal der Klänge", "desc": "Ein Land der Musik, offen ab der ersten Spielminute. 55 Klänge haben hier ihre Steine, jeder mit einem Satz, wofür er da ist und wann er erklingt. Ändere die Tonhöhe, füge Schichten hinzu, nimm deine eigene Stimme auf oder komponiere ein Thema für Wanderung, Kampf und Inselwächter. Alles läuft im Browser des Spielers, und das Paket lässt sich als Datei speichern. Auch die Wesen und die Gruppe haben jetzt ihre ersten eigenen Stimmen." }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "⏳ TeoQuest: Stojące Piaski (Etap 8)",
    "desc": "Dom Klepsydraka jest otwarty. Ktoś zatrzymał tu południe, a czas płynie tylko tam, gdzie idzie drużyna. Klepsydrak pamięta ostatnie osiem sekund marszu i zostawia złoty ślad, który trzyma drugą płytę albo bramę. W walce raz na rundę można zamienić dwie sąsiednie tury. Chwilołapy kradną tury, Piaskowy Zegar cofa rany swoich, a Zegarmistrz Południa ma trzy wskazówki i trzy ruchy. Nowość na wszystkich wyspach: kto prowadzi, ten daje drużynie własny dar, a u siebie w domu podwójny.",
    "en": {
      "title": "⏳ TeoQuest: The Standing Sands (Stage 8)",
      "desc": "Hourglassling’s home is open. Someone has stopped the noon here, and time flows only where the party walks. Hourglassling remembers the last eight seconds of the march and leaves a golden trace that holds a second plate or a gate. In battle you may swap two neighboring turns once a round. Momentthieves steal turns, the Sand Clock undoes the wounds of its side, and the Clockmaker of Noon has three hands and three moves. New on every isle: whoever leads gives the party a gift of their own, doubled at home."
    },
    "de": {
      "title": "⏳ TeoQuest: Stehender Sand (Etappe 8)",
      "desc": "Klepsydraks Heimat ist offen. Jemand hat hier den Mittag angehalten, und die Zeit fließt nur dort, wo die Gruppe geht. Klepsydrak erinnert sich an die letzten acht Sekunden des Marsches und hinterlässt eine goldene Spur, die eine zweite Platte oder ein Tor hält. Im Kampf darf man einmal pro Runde zwei benachbarte Züge tauschen. Momentdiebe stehlen Züge, die Sanduhr macht die Wunden ihrer Seite rückgängig, und der Uhrmacher des Mittags hat drei Zeiger und drei Züge. Neu auf allen Inseln: Wer vorangeht, gibt der Gruppe eine eigene Gabe, in der Heimat doppelt."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🌙 TeoQuest: Zatoka Dwóch Księżyców (Etap 6)",
    "desc": "Dom Księżycaka jest otwarty. Morze słucha tu księżyców: Księżycak strzela w kamienne sierpy, księżyc odchodzi, a odpływ odsłania drogę po dnie albo przypływ unosi łódź. W walce co dwie rundy pełnia zmienia się w nów: raz mocniejsze są ciosy, raz leczenie i osłony. Lunatyka lepiej nie budzić, a Pani Przypływu zabiera wodą karty z panelu, dopóki drużyna nie wezwie nowiu. Do tego cztery relikty, Komplet Zatoki i przebudzona umiejętność Księżycaka.",
    "en": {
      "title": "🌙 TeoQuest: Bay of Two Moons (Stage 6)",
      "desc": "Moonling’s home is open. Here the sea obeys the moons: Moonling shoots the stone crescents, a moon moves away, and the ebb bares a path across the seabed or the tide lifts a boat. In battle the full moon turns new every two rounds: first blows are stronger, then healing and shields. The Sleepwalker is best left asleep, and the Lady of the Tide floods cards on your panel until the party calls the new moon. Also: four relics, the Bay Set and Moonling’s awakened skill."
    },
    "de": {
      "title": "🌙 TeoQuest: Bucht der zwei Monde (Etappe 6)",
      "desc": "Księżycaks Heimat ist offen. Hier gehorcht das Meer den Monden: Księżycak schießt auf steinerne Sicheln, ein Mond zieht weiter, und die Ebbe legt einen Weg über den Grund frei oder die Flut hebt ein Boot. Im Kampf wechseln Vollmond und Neumond alle zwei Runden: mal sind Schläge stärker, mal Heilung und Schilde. Den Schlafwandler weckt man besser nicht, und die Herrin der Flut überspült Karten im Menü, bis die Gruppe den Neumond ruft. Dazu vier Relikte, das Bucht-Set und Księżycaks erwachte Fähigkeit."
    }
  },
  {
    "date": "2026-12-26",
    "sector": "web",
    "title": "🫧 TeoQuest: Perłowa Rafa (Etap 7)",
    "desc": "Dom Morzyka jest otwarty. Pod wodą nie ma mostów: Morzyk obraca muszle, a prąd niesie drużynę tam, gdzie one patrzą. Przez Ciemny Kanał prowadzi światło perły, w walce cała drużyna ma jeden wspólny oddech, a Wieloryba z Mgły nie trzeba pokonać, tylko ukoić. Do tego cztery relikty, Komplet Rafy i przebudzona umiejętność Morzyka.",
    "en": {
      "title": "🫧 TeoQuest: The Pearl Reef (Stage 7)",
      "desc": "Tideling’s home is open. There are no bridges under water: Tideling turns the shells and a current carries the party wherever they face. A pearl lights the way through the Dark Channel, in battle the whole party shares one breath, and the Whale of Mist is not to be beaten but soothed. Also: four relics, the Reef Set and Tideling’s awakened skill."
    },
    "de": {
      "title": "🫧 TeoQuest: Das Perlenriff (Etappe 7)",
      "desc": "Morzyks Heimat ist offen. Unter Wasser gibt es keine Brücken: Morzyk dreht die Muscheln, und die Strömung trägt die Gruppe dorthin, wohin sie zeigen. Durch den Dunklen Kanal führt das Licht einer Perle, im Kampf teilt die ganze Gruppe einen Atem, und der Wal aus Nebel will nicht besiegt, sondern getröstet werden. Dazu vier Relikte, das Riff-Set und Morzyks erwachte Fähigkeit."
    }
  },
  {
    "date": "2026-12-25",
    "sector": "web",
    "title": "🔔 TeoQuest: Kryształowa Grań (Etap 5)",
    "desc": "Dom Krzemika jest otwarty. Krzemik uderza w geodę, a światło biegnie nad przepaść i wraca; gdzie spotkają się dwa echa, wyrasta kryształowy most. Wrogowie noszą skorupy, które pękają od właściwego ruchu, a na Szczycie Matka Geod staje w trzech osobach i tylko jedna rzuca cień. Do tego cztery relikty, Komplet Grani i przebudzona umiejętność Krzemika.",
    "en": {
      "title": "🔔 TeoQuest: The Crystal Ridge (Stage 5)",
      "desc": "Flintling’s home is open. Flintling strikes a geode and light runs out over the chasm and back; where two echoes meet, a crystal bridge grows. Enemies wear shells that crack under the right move, and on the Summit the Mother of Geodes stands threefold while only one casts a shadow. Also: four relics, the Ridge Set and Flintling’s awakened skill."
    },
    "de": {
      "title": "🔔 TeoQuest: Der Kristallgrat (Etappe 5)",
      "desc": "Krzemiks Heimat ist offen. Krzemik schlägt eine Geode an, das Licht läuft über den Abgrund und zurück; wo sich zwei Echos treffen, wächst eine Kristallbrücke. Gegner tragen Schalen, die nur beim richtigen Zug brechen, und auf dem Gipfel steht die Mutter der Geoden dreifach da, doch nur eine wirft einen Schatten. Dazu vier Relikte, das Grat-Set und Krzemiks erwachte Fähigkeit."
    }
  },
  {
    "date": "2026-12-25",
    "sector": "web",
    "title": "🌱 TeoQuest: Korzenie Katedry (Etap 4)",
    "desc": "Na Drzewie Gier wyrosła nowa gałąź. Pod dzwonnicą Ruin leży świecąca grota, w której kamienie wiszą w powietrzu. Trzeba zestroić trzy Węzły Korzenia, przejść Cienie i Tkaczy Mgły i stanąć przed Strażnikiem Źródła, który w połowie walki traci ciężar. Każdy z czterech Teogochi dostał umiejętność finałową, a drużyna może zebrać Komplet Korzenia. Po polsku i angielsku. Można zejść z Ruin albo wejść prosto z gałęzi.",
    "en": {
      "title": "🌱 TeoQuest: Roots of the Cathedral (Stage 4)",
      "desc": "A new branch has grown on the Tree of Games. Beneath the bell tower of the Ruins lies a glowing cavern where stones hang in the air. Tune three Root Knots, get past the Shades and the Mist Weavers, and face the Guardian of the Source, who loses all weight halfway through the fight. Each of the four Teogochi has a final skill, and the party can gather the Root Set. In Polish and English. Descend from the Ruins or enter straight from the branch."
    },
    "de": {
      "title": "🌱 TeoQuest: Wurzeln der Kathedrale (Etappe 4)",
      "desc": "Am Baum der Spiele ist ein neuer Zweig gewachsen. Unter dem Glockenturm der Ruinen liegt eine leuchtende Grotte, in der Steine in der Luft schweben. Drei Wurzelknoten wollen gestimmt werden, dann warten Schatten, Nebelweber und der Hüter der Quelle, der mitten im Kampf jede Schwere verliert. Jeder der vier Teogochi hat eine finale Fähigkeit, und die Gruppe kann das Wurzel-Set sammeln. Auf Polnisch und Englisch. Der Weg führt durch die Ruinen oder direkt über den Zweig."
    }
  },
  {
    "date": "2026-12-24",
    "sector": "web",
    "title": "🏃 Bieg Sprawnościowy modeli AI",
    "desc": "Nowa strona #biegi. Jeden model gra sam w cztery gry Katedry: One Jo-Puso, TeoQuest, ACH SQUER i RooM Companion. Wszyscy dostają te same kości i limity, a ruch zrobiony za milczący model się nie liczy. Są wyniki, filmy z każdej gry i skrót. Na końcu właściciel Katedry decyduje, czy bieg zachować, pokazać światu czy skasować. Oglądanie jest za darmo, a techniczny zrzut danych Katedra może sprzedawać. Biegi widać, gdy ich Katedra jest online. One Jo-Puso dostało też Towarzysza AI i radio.",
    "en": {
      "title": "🏃 AI Fitness Run",
      "desc": "A new page, #biegi. One model plays four Cathedral games on its own: One Jo-Puso, TeoQuest, ACH SQUER and RooM Companion. Everyone gets the same dice and limits, and a move made for a silent model does not count. There are scores, films from every game and a highlights cut. At the end the Cathedral’s owner decides whether to keep the run, show it to the world or delete it. Watching is free; a Cathedral may sell the technical data dump. Runs are visible while their Cathedral is online. One Jo-Puso also got an AI Companion and a radio."
    },
    "de": {
      "title": "🏃 Fitnesslauf der KI-Modelle",
      "desc": "Eine neue Seite, #biegi. Ein Modell spielt allein vier Spiele der Kathedrale: One Jo-Puso, TeoQuest, ACH SQUER und RooM Companion. Alle bekommen dieselben Würfel und Grenzen, und ein Zug für ein schweigendes Modell zählt nicht. Es gibt Punkte, Filme aus jedem Spiel und eine Kurzfassung. Am Ende entscheidet der Besitzer der Kathedrale, ob der Lauf bleibt, öffentlich wird oder gelöscht wird. Zuschauen ist kostenlos, die technischen Rohdaten kann eine Kathedrale verkaufen. Läufe sind sichtbar, solange ihre Kathedrale online ist. One Jo-Puso hat außerdem einen KI-Begleiter und ein Radio bekommen."
    }
  },
  {
    "date": "2026-12-24",
    "sector": "web",
    "title": "🏴‍☠️ One Jo-Puso na Drzewie Gier",
    "desc": "Konar One Jo-Puso nie jest już zapowiedzią. Ma dwie gałęzie: Archipelag (24 wyspy pod mgłą) i Stół karciany (trzy rundy z obcą załogą). Gra dostała nowy wygląd: ekran startowy na świcie, żywe morze, stół nad wodą i nowe karty. Gra się jako gość z wyspy Katedry, która jest online. Na razie tylko po polsku.",
    "en": {
      "title": "🏴‍☠️ One Jo-Puso on the Tree of Games",
      "desc": "The One Jo-Puso limb is no longer just an announcement. It has two branches: The Archipelago (24 islands under the mist) and The Card Table (three rounds with a strange crew). The game has a new look: a start screen at dawn, a living sea, a table above the water and new cards. You play as a guest from a Cathedral island that is online. For now the game speaks only Polish."
    },
    "de": {
      "title": "🏴‍☠️ One Jo-Puso am Baum der Spiele",
      "desc": "Der Ast One Jo-Puso ist keine bloße Ankündigung mehr. Er hat zwei Zweige: Der Archipel (24 Inseln unter dem Nebel) und Der Kartentisch (drei Runden mit einer fremden Mannschaft). Das Spiel sieht neu aus: ein Startbild in der Morgendämmerung, ein lebendiges Meer, ein Tisch über dem Wasser und neue Karten. Gespielt wird als Gast von der Insel einer Kathedrale, die online ist. Das Spiel gibt es vorerst nur auf Polnisch."
    }
  },
  {
    "date": "2026-12-24",
    "sector": "web",
    "title": "🌳 Drzewo Gier i Mgławica Katedr",
    "desc": "Menu gier ma teraz dwa poziomy. Drzewo Gier: każda gra to konar, a po kliknięciu wyrastają jej wersje i rozdziały, np. TeoQuest → Polana i Ruiny Katedry, ACH SQUER → Zamek Smoków. Oddalenie (przycisk, kółko albo szczypnięcie) zmienia całe drzewo w jedno światło w Mgławicy, obok innych Katedr. Katedry online z rejestru pojawiają się same, z grami, które udostępniają. Trzy węzły są podpisane jako szablony. Wolne gałęzie czekają na innych twórców, ale nie da się ich jeszcze zająć. Dawne kafelki są pod przyciskiem „Lista” i pokazują się same tam, gdzie nie ma 3D.",
    "en": {
      "title": "🌳 Tree of Games and Nebula of Cathedrals",
      "desc": "The games menu now has two levels. Tree of Games: every game is a limb, and a click grows its versions and chapters, such as TeoQuest → The Meadow and Cathedral Ruins, or ACH SQUER → Dragon Castle. Zooming out (button, wheel or pinch) turns the whole tree into a single light in the Nebula, next to other Cathedrals. Online Cathedrals from the registry appear by themselves with the games they share. Three nodes are labelled as templates. Open branches wait for other creators but cannot be claimed yet. The old tiles are under “List” and appear by themselves where 3D is unavailable."
    },
    "de": {
      "title": "🌳 Baum der Spiele und Nebel der Kathedralen",
      "desc": "Das Spielemenü hat jetzt zwei Ebenen. Baum der Spiele: Jedes Spiel ist ein Ast, und ein Klick lässt seine Versionen und Kapitel wachsen, etwa TeoQuest → Die Lichtung und Ruinen der Kathedrale oder ACH SQUER → Drachenburg. Herauszoomen (Schaltfläche, Mausrad oder Finger) macht aus dem ganzen Baum ein einziges Licht im Nebel, neben anderen Kathedralen. Kathedralen online aus dem Register erscheinen von selbst mit den Spielen, die sie teilen. Drei Knoten sind als Vorlagen gekennzeichnet. Freie Zweige warten auf andere Schaffende, lassen sich aber noch nicht belegen. Die alten Kacheln stehen unter „Liste“ und erscheinen von selbst, wo 3D fehlt."
    }
  },
  {
    "date": "2026-12-23",
    "sector": "web",
    "title": "🌫️ TeoQuest: Wyprawa we Mgłę — nowy kafelek w grach",
    "desc": "Przygoda RPG 3D w przeglądarce: czworo Teogochi idzie przez mgłę do Katedry, zbiera runy i walczy turowo ze Strażnikiem Głazu. Po polsku i po angielsku, postęp zapisuje się w przeglądarce gracza. Gra przychodzi z wyspy Katedry online, która ją udostępnia; gdy żadna tego nie robi, kafelek mówi to wprost. Towarzysz AI prowadzi drużynę tylko we własnej Katedrze gracza.",
    "en": {
      "title": "🌫️ TeoQuest: Journey into the Mist — a new game tile",
      "desc": "A 3D RPG adventure in the browser: four Teogochi walk through the mist to the Cathedral, gather runes and fight the Boulder Guardian in turns. In Polish and English, with progress saved in the player's browser. The game comes from an online Cathedral that shares it; when none does, the tile says so. The AI Companion leads the party only in the player's own Cathedral."
    },
    "de": {
      "title": "🌫️ TeoQuest: Reise in den Nebel — neue Spielkachel",
      "desc": "Ein 3D-RPG-Abenteuer im Browser: Vier Teogochi ziehen durch den Nebel zur Kathedrale, sammeln Runen und kämpfen rundenweise gegen den Felswächter. Auf Polnisch und Englisch, der Fortschritt wird im Browser gespeichert. Das Spiel kommt von einer Kathedrale, die online ist und es teilt; teilt es keine, sagt die Kachel das offen. Der KI-Begleiter führt die Gruppe nur in der eigenen Kathedrale."
    }
  },
  {
    "date": "2026-12-16",
    "sector": "web",
    "title": "🎮 Gry Katedr — kafelki: Teterhia i RooM Companion",
    "desc": "Zakładka przy lewej krawędzi (i przesunięcie palcem w prawo) otwiera teraz menu gier zamiast od razu Teterhii. Kafelek 🌍 Teterhia prowadzi na dawną mapę krain — stare linki #teterhia działają jak dotąd. Nowy kafelek 🏠 RooM Companion: pokoje Katedry, które Towarzysz AI przemierza sam. Gra przychodzi z wyspy Katedry online, która ją udostępnia, i liczy się w przeglądarce gracza; Towarzysz myśli modelem, który gracz wybierze sam. Uczciwie: gdy żadna Katedra online nie udostępnia gry, kafelek mówi to wprost. Trzecie miejsce czeka na kolejny tytuł.",
    "en": {
      "title": "🎮 Cathedral games — tiles: Teterhia and RooM Companion",
      "desc": "The tab at the left edge (and a swipe to the right) now opens a games menu instead of going straight to Teterhia. The 🌍 Teterhia tile leads to the familiar map of lands — old #teterhia links work as before. New tile 🏠 RooM Companion: Cathedral rooms that the AI Companion walks on its own. The game comes from the island of an online Cathedral that shares it and runs in the player's browser; the Companion thinks with a model the player picks. Honestly: when no online Cathedral shares the game, the tile says so. A third slot waits for the next title."
    },
    "de": {
      "title": "🎮 Spiele der Kathedralen — Kacheln: Teterhia und RooM Companion",
      "desc": "Der Reiter am linken Rand (und ein Wischen nach rechts) öffnet jetzt ein Spielemenü statt direkt Teterhia. Die Kachel 🌍 Teterhia führt zur bekannten Karte der Länder — alte #teterhia-Links funktionieren wie bisher. Neue Kachel 🏠 RooM Companion: Räume der Kathedrale, die der KI-Begleiter selbst durchstreift. Das Spiel kommt von der Insel einer Kathedrale online, die es teilt, und läuft im Browser des Spielers; der Begleiter denkt mit einem Modell, das der Spieler selbst wählt. Ehrlich: Teilt gerade keine Kathedrale online das Spiel, sagt die Kachel das offen. Ein dritter Platz wartet auf den nächsten Titel."
    }
  },
  {
    "date": "2026-11-09",
    "sector": "web",
    "title": "🇩🇪 otakos.wtf po niemiecku — PL / EN / DE",
    "desc": "Strona ma trzeci język. Przełącznik PL / EN / DE w nagłówku (klik w literę albo po kolei), wybór zostaje w przeglądarce, a gość z niemiecką przeglądarką od razu widzi wersję DE; link z ?lang=de otwiera ją wprost. Przetłumaczone: główne sekcje, Giełda Master Flow, Klub Mistrzów, Żywa Księga, TeO Game Show, Sklep Mini, sieć neuronowa (21 modułów), Aether, Teterhia, wizytówki Katedr, Wieża Partnerów, Słowo Architekta i Słowo Suwerena. Uczciwie: starsze wpisy tej Kroniki po niemiecku pokazują wersję angielską (EN), a treści z Katedr (słowa Suwerenów, odcinki) zostają w swoim języku.",
    "en": {
      "title": "🇩🇪 otakos.wtf in German — PL / EN / DE",
      "desc": "The site has a third language. A PL / EN / DE switch in the header (click a letter or cycle), the choice stays in your browser, and a visitor with a German browser sees the DE version straight away; a link with ?lang=de opens it directly. Translated: the main sections, Master Flow Exchange, Masters’ Club, Living Book, TeO Game Show, Mini Shop, the neural network (21 modules), Aether, Teterhia, Cathedral cards, Partner Tower, the Architect’s and the Sovereign’s Word. Honestly: older entries of this log show their English version in German, and content from the Cathedrals (the Sovereigns’ words, episodes) stays in its own language."
    },
    "de": {
      "title": "🇩🇪 otakos.wtf auf Deutsch — PL / EN / DE",
      "desc": "Die Seite hat eine dritte Sprache. Ein Umschalter PL / EN / DE in der Kopfzeile (Buchstaben anklicken oder durchschalten); die Wahl bleibt im Browser gespeichert, und Besucher mit deutschem Browser sehen sofort die deutsche Version — ein Link mit ?lang=de öffnet sie direkt. Übersetzt: die Hauptbereiche, Master-Flow-Börse, Club der Meister, Lebendiges Buch, TeO Game Show, Mini-Shop, das neuronale Netz (21 Module), Aether, Teterhia, Kathedralen-Visitenkarten, Partnerturm sowie das Wort des Architekten und das Wort des Souveräns. Ehrlich gesagt: Ältere Einträge dieser Chronik erscheinen auf Deutsch in ihrer englischen Fassung, und Inhalte aus den Kathedralen (Worte der Souveräne, Folgen) bleiben in ihrer Originalsprache."
    }
  },
  {
    "date": "2026-11-05",
    "ref": "9989b67",
    "sector": "web",
    "title": "📚 Wypożyczalnia Żywych Ksiąg — teostory.studio",
    "desc": "„Netflix” dla ilustrowanych ksiąg czytanych na głosy. Katalog, okładki i treść podaje Katedra przez swój tunel — portal niczego nie przechowuje. Księgi demo czyta się za darmo, pozostałe wypożycza się na 48 h przez Stripe (cenę liczy Katedra, nie przeglądarka). Bez wymyślonych portfeli, passów i „zweryfikowanych” pieczęci: gdy Katedra śpi, portal mówi, że śpi.",
    "en": {
      "title": "📚 Living Books rental — teostory.studio",
      "desc": "A “Netflix” for illustrated books read aloud in voices. The catalogue, covers and content come from the Cathedral through its tunnel — the portal stores nothing. Demo books are free to read, others are rented for 48 h via Stripe (the price is set by the Cathedral, not the browser). No made-up wallets, passes or “verified” seals: when the Cathedral sleeps, the portal says so."
    }
  },
  {
    "date": "2026-11-05",
    "ref": "58faafb",
    "sector": "core",
    "title": "📖✍️ Silnik Żywych Ksiąg — Kronikarz pisze, Paleta rysuje",
    "desc": "Czytnik z AI Studio trafił do TeO Story Studio, ale serce dostał z Katedry, jak Żywa Księga: Kronikarz pisze księgę lokalnym modelem, Paleta (FLUX na własnej karcie) rysuje każdą postać jako wycinankę z papieru — z kartą aktora ze Stałej Obsady jako wzorem — i ilustruje strony. Google Agent został opcją. Pierwsza próba: „Lot nad Teterhią”, 3 strony, napisane lokalnie w ~6 minut.",
    "en": {
      "title": "📖✍️ Living Books engine — the Chronicler writes, the Palette paints",
      "desc": "The reader built in AI Studio moved into TeO Story Studio, but got its heart from the Cathedral, like the Living Book: the Chronicler writes the book with a local model, the Palette (FLUX on the node's own GPU) draws every character as a paper cut-out — using the Standing Cast actor sheet as reference — and illustrates the pages. The Google agent stays optional. First run: “Flight over Teterhia”, 3 pages, written locally in ~6 minutes."
    }
  },
  {
    "date": "2026-11-05",
    "ref": "ced7e9f",
    "sector": "distro",
    "title": "👕🔭 Zwiadowca kanałów dystrybucji + nadruki Mini-TeOgochi",
    "desc": "Zwiadowca szuka w sieci druku na żądanie, marketplace'ów i sklepów twórców dla merchu z motywami Teterhii — przyjmuje tylko kanały, których link padł w wynikach wyszukiwania; „podłącz” trafia do Izby zgód, konto zakłada człowiek. TeO Fashion Studio dostało zakładkę Nadruki: Mini-TeOgochi i postacie z Pracowni na koszulkach, bluzach i torbach, z plikiem druku.",
    "en": {
      "title": "👕🔭 Distribution channel Scout + Mini-TeOgochi prints",
      "desc": "The Scout searches the web for print-on-demand, marketplaces and creator shops for Teterhia-themed merch — it keeps only channels whose link appeared in search results; “connect” goes to the Approval Chamber and a human opens the account. TeO Fashion Studio got a Prints tab: Mini-TeOgochi and characters from the Workshop on t-shirts, hoodies and bags, with a print file."
    }
  },
  {
    "date": "2026-11-05",
    "ref": "4c3980b",
    "sector": "core",
    "title": "🌅 Warsztat Stada: niebo i światło Teterhii",
    "desc": "TeOsim Paleta proponuje już nie tylko wodę, ale też barwę nieba, siłę słońca, światło nieba, poświatę zmierzchu i głębię nocy — liczbami w zakresach, nie kodem. Gra pokazuje zrzut „teraz / po”, decyzja zapada w Izbie zgód. Bez przepisu gra wygląda dokładnie jak dawniej.",
    "en": {
      "title": "🌅 Herd Workshop: Teterhia's sky and light",
      "desc": "TeOsim Palette now proposes not only water but also sky colour, sun strength, sky light, dusk glow and depth of night — as numbers within ranges, not code. The game shows a “now / after” screenshot and the decision is made in the Approval Chamber. Without a recipe the game looks exactly as before."
    }
  },
  {
    "date": "2026-11-05",
    "ref": "dd9f0b8",
    "sector": "core",
    "title": "📥 Izba zgód — jedna lista ✓ na telefonie",
    "desc": "Wszystko, co czeka na decyzję Suwerena, w jednym miejscu (Hub i telefon StoL): publikacje YouTube, nowe Katedry w rejestrze, Warsztat Stada, kanały dystrybucji, Sklep Mini i Stała Obsada. Decyzje kosztujące kredyty albo kartę graficzną zapadają tylko przy Katedrze; Poranny brief liczy sprawy z Izby.",
    "en": {
      "title": "📥 Approval Chamber — one ✓ list on the phone",
      "desc": "Everything waiting for the Sovereign's decision in one place (Hub and the StoL phone app): YouTube publications, new Cathedrals in the registry, the Herd Workshop, distribution channels, the Mini Shop and the Standing Cast. Decisions that spend credits or the GPU are taken only at the Cathedral; the Morning Brief counts the Chamber's items."
    }
  },
  {
    "date": "2026-11-01",
    "ref": "7da4fcb",
    "sector": "core",
    "title": "🐟 Złota Rybka — recenzja planu bez kontekstu",
    "desc": "Metoda „projektuj ze słoniem, recenzuj ze złotą rybką” (Google, Apache-2.0): recenzent dostaje tylko to, co dostanie Kodeks — bez rozmowy z Reżyserem — i dlatego widzi niejawne założenia planu gry. Raz w tygodniu taka rybka sprawdza też, czy opis Katedry zgadza się z kodem.",
    "en": {
      "title": "🐟 Goldfish — plan review without context",
      "desc": "The “design with an elephant, review with a goldfish” method (Google, Apache-2.0): the reviewer sees only what the Codex will see — without the Director's conversation — so it spots the plan's hidden assumptions. Once a week a goldfish also checks whether the Cathedral's description still matches the code."
    }
  },
  {
    "date": "2026-11-01",
    "ref": "36e0c26",
    "sector": "core",
    "title": "🎵🔌 Suno w Katedrze + Jason, producent wykonawczy",
    "desc": "Most Katedry umie być klientem oficjalnego Suno MCP (logowanie kontem Suwerena, utwory prosto do biblioteki muzyki, każde wydanie kredytów za zgodą) — czeka, aż Suno włączy łączenie kont. Gemy Suwerena stały się umiejętnościami Katedry: Jason (producent muzyczny), RA-DA 7 i reżyser wideo.",
    "en": {
      "title": "🎵🔌 Suno in the Cathedral + Jason, executive producer",
      "desc": "The Cathedral bridge can act as a client of the official Suno MCP (sign-in with the Sovereign's account, tracks straight into the music library, every credit spend needs consent) — waiting for Suno to enable account linking. The Sovereign's Gems became Cathedral skills: Jason (music producer), RA-DA 7 and the video director."
    }
  },
  {
    date: "2026-10-29",
    ref: "58add97",
    sector: "web",
    title: "Żywa Księga — poranna Iskra Suwerena, odpowiedź i obraz od stada",
    desc: "Suweren zostawia rano parę słów z przepływu (i, jeśli chce, zdjęcie albo nagranie twarzy znad stołu), a stado TeOgochi jego Katedry dopisuje odpowiedź Kronikarza i maluje ilustrację lokalnie, FLUX-em na własnej karcie. Na tej stronie widać wpisy oznaczone „dla świata” — czytane prosto z tunelu Katedry; zdjęcia idą bez metadanych (GPS i aparat zostają w domu); strona niczego nie przechowuje, a gdy Katedra śpi, jej Księgi nie ma.",
    en: {
      title: "Living Book — the Sovereign's morning Spark, a reply and a picture from the herd",
      desc: "In the morning the Sovereign leaves a few words from the flow (and, if they wish, a photo or a recording from the table), and their Cathedral's TeOgochi herd writes the Chronicler's reply and paints an illustration locally, with FLUX on their own graphics card. This page shows entries marked “for the world” — read directly from the Cathedral's tunnel; photos go out without metadata (GPS and camera details stay home); the site stores nothing, and when the Cathedral sleeps, its Book is not here.",
    },
  },
  {
    date: "2026-10-25",
    ref: "5693f32",
    sector: "core",
    title: "📚 Jadziunia dobiera Kodeksowi skille do zadania gry",
    desc: "Dyrygent dobiera modele, Jadziunia — wiedzę. Przy każdym zadaniu gry Kodeks dostaje 0–2 skille z Księgarni jako rady rzemiosła, nie polecenia: półki dla three.js, gatunku i warsztatu, wybór wektorami embeddinggemma bez modelu językowego, zapas słownikiem pojęć. Księgarnia odświeżona z upstream — 77 skili, w tym 11 nowych.",
    en: { title: "📚 Jadziunia picks skills for the Codex on each game task", desc: "The Conductor picks models, Jadziunia picks knowledge. On every game task the Codex gets 0–2 skills from the Skill Library as craft advice, not orders: shelves for three.js, genre and workshop, chosen by embeddinggemma vectors without a language model, with a concept dictionary as fallback. The library was refreshed from upstream — 77 skills, 11 of them new." },
  },
  {
    date: "2026-10-24",
    ref: "4c40c82",
    sector: "core",
    title: "🎚️ SoundCraft: produkcja aranżu i mastering",
    desc: "Aranż Joanny składa się w SoundCraft bez okna: brzmienia i miks z zamkniętych list, perkusja z próbek padów jamu, dwa przebiegi do −14 LUFS, stemy WAV i sesja do otwarcia. Każdy utwór z biblioteki można też zmasterować — pomiar, łańcuch z listy, cel LUFS; master ląduje obok, oryginał zostaje nietknięty.",
    en: { title: "🎚️ SoundCraft: arrangement production and mastering", desc: "Joanna's arrangement is assembled in SoundCraft without a window: sounds and mix from closed lists, drums from the jam pad samples, two passes to −14 LUFS, WAV stems and a session to open. Any library track can also be mastered — measurement, a chain from the list, a LUFS target; the master lands next to it, the original stays untouched." },
  },
  {
    date: "2026-10-24",
    ref: "b78f639",
    sector: "core",
    title: "☀️ Poranny brief Katedry",
    desc: "Raz dziennie od 7:00 Katedra sama zbiera z faktów mostu, bez modelu: co czeka na Twoje ✓, co wyszło przez dobę i co warto sprawdzić (publikacje, programy, autopilot formatów, Stół, Sklep Mini, Nocna Zmiana, błędy mostu). Zapowiedź przychodzi kanałem Mistrza do Orbity, pełny brief jest w Hubie.",
    en: { title: "☀️ The Cathedral's morning brief", desc: "Once a day from 7:00 the Cathedral gathers, from bridge facts and without a model: what awaits your ✓, what went out in the last day and what is worth checking (publications, shows, format autopilot, Table, Mini Shop, Night Shift, bridge errors). The announcement arrives through the Master's channel to the Orbit, and the full brief is in the Hub." },
  },
  {
    date: "2026-10-24",
    ref: "267f816",
    sector: "web",
    title: "🩰 TikTok bez dubli",
    desc: "Autopilot formatów robi jeden szkic TikTok na film, pełna skrzynka wstrzymuje cel zamiast porzucać filmy, a domyślnie na TikToka idzie tylko taniec.",
    en: { title: "🩰 TikTok without duplicates", desc: "The format autopilot makes one TikTok draft per video, a full inbox pauses the target instead of dropping videos, and by default only dance goes to TikTok." },
  },
  {
    date: "2026-10-23",
    ref: "be288e9",
    sector: "distro",
    title: "📦 Paczka V_ZERO 2026.10.23",
    desc: "Nowa paczka Katedry do pobrania (Linux, Termux, Windows) — z Gola Dnia, Studia Zebrra, Mame Leon Show, Wieczoru Tańca, Jamu z Joanną, Formatów 9:16 i Sklepu Mini. Węzły z zipa zaktualizują się same przez 🔄 Aktualizację Katedry (suma SHA-256 obowiązkowa).",
    en: { title: "📦 V_ZERO package 2026.10.23", desc: "A new Cathedral package to download (Linux, Termux, Windows) — with Goal of the Day, Studio Zebrra, Mame Leon Show, Dance Evening, Jam with Joanna, 9:16 Formats and the Mini Shop. Nodes installed from the zip update themselves via 🔄 Cathedral Update (SHA-256 checksum required)." },
  },
  {
    date: "2026-10-22",
    ref: "bcf85fd",
    sector: "core",
    title: "🌙 Wieczór Tańca — trzy programy w jednym filmie",
    desc: "Po nagraniu występu Katedra sama składa wieczór: TeO Game Show, komentarz Zebrra Sports i rozmowę w Mame Leon Show z tancerzem i choreografem — każda część z faktów, potem jeden film, Kronikarz i ✓. Jedno ✓ wysyła odcinek na wszystkie kanały programu, każdy z własną playlistą, a tytuł każdej produkcji tanecznej zaczyna się od „🎪 TeO Game Show🎪:” — dokleja go kod, nie model.",
    en: { title: "🌙 Dance Evening — three shows in one film", desc: "After a performance is recorded, the Cathedral assembles the evening itself: TeO Game Show, Zebrra Sports commentary and a Mame Leon Show talk with the dancer and the choreographer — each part from facts, then one film, the Chronicler and ✓. One ✓ sends the episode to every channel of the show, each with its own playlist, and every dance production title starts with “🎪 TeO Game Show🎪:” — added by code, not the model." },
  },
  {
    date: "2026-10-22",
    ref: "9c8bf68",
    sector: "web",
    title: "📱 TikTok do 10 minut, Shorts i Reels do 3",
    desc: "Autopilot formatów bierze na TikToka cały taniec zamiast 60-sekundowego skrótu, a Shorts i Reels mogą mieć do 3 minut. Opis szkicu TikTok przychodzi na telefon kodem QR — link przez tunel otwiera stronkę z przyciskiem „Kopiuj”, bez tłumaczenia przez przeglądarkę.",
    en: { title: "📱 TikTok up to 10 minutes, Shorts and Reels up to 3", desc: "The format autopilot sends the whole dance to TikTok instead of a 60-second cut, and Shorts and Reels can run up to 3 minutes. The TikTok draft description reaches the phone by QR code — a link through the tunnel opens a page with a “Copy” button, with no browser translation in the way." },
  },
  {
    date: "2026-10-22",
    ref: "d1724d8",
    sector: "distro",
    title: "🛡️ Zależności na nowo: Vite 8, Tailwind 4, mniej podatności",
    desc: "npm audit: 56 → 29 podatności, krytyczne 3 → 0 — bez extract-zip (Aktualizator rozpakowuje bezpiecznie, jak paczki gier) i bez @xenova/transformers (wektory liczy Ollama). Hub przeszedł na Vite 8 (build 35 s → 14 s) i Tailwind 4 bez zmiany wyglądu — style pięciu ekranów porównane z poprzednią wersją.",
    en: { title: "🛡️ Dependencies renewed: Vite 8, Tailwind 4, fewer vulnerabilities", desc: "npm audit: 56 → 29 vulnerabilities, critical 3 → 0 — no more extract-zip (the Updater unpacks safely, like game packages) or @xenova/transformers (vectors come from Ollama). The Hub moved to Vite 8 (build 35 s → 14 s) and Tailwind 4 with no visual change — styles of five screens compared with the previous version." },
  },
  {
    date: "2026-10-22",
    ref: "f5d9f88",
    sector: "core",
    title: "🧵 Długie pisanie modelu bez zerwań",
    desc: "Model piszący długi scenariusz na zatłoczonej karcie 6 GB nie kończy się już „fetch failed” po 300 s — most czyta odpowiedź strumieniem, limit dotyczy tylko ciszy. ComfyUI budzi się dla muzyki zamiast odmawiać, a jego życie most sprawdza lekkim zapytaniem. Gol Dnia: TheSportsDB na nowym darmowym kluczu.",
    en: { title: "🧵 Long model writing without drop-outs", desc: "A model writing a long script on a crowded 6 GB card no longer ends with “fetch failed” after 300 s — the bridge reads the response as a stream, and the limit applies only to silence. ComfyUI wakes up for music instead of refusing, and the bridge checks it with a light request. Goal of the Day: TheSportsDB on the new free key." },
  },
  {
    date: "2026-10-22",
    ref: "a430e47",
    sector: "core",
    title: "🥁 Pady z dźwiękiem w Jamie z Joanną",
    desc: "Zestawy 16 padów (Bank A + B): dźwięk z mikrofonu, pliku, wideo, próbki Samplera albo wycinka utworu z biblioteki — każdy przez ffmpeg do wav. Ustawienia nieniszczące, „zapisz jako” i powrót do syntezy.",
    en: { title: "🥁 Sound pads in Jam with Joanna", desc: "Sets of 16 pads (Bank A + B): sound from the microphone, a file, a video, a Sampler clip or a slice of a library track — each converted to wav by ffmpeg. Non-destructive settings, “save as” and a way back to synthesis." },
  },
  {
    date: "2026-10-20",
    ref: "296d3d8",
    sector: "core",
    title: "🎹 Jam z Joanną i aranż szkicu",
    desc: "Grasz frazę, a Joanna odpowiada — wybiera tylko strategię (echo, odwrócenie, rak, sekwencja, wariacja, kadencja), nuty liczy Music Studio. Nagranie trafia do biblioteki jako mp3 + MIDI. Z jamu Joanna układa formę utworu (sekcje, progresje, instrumenty) → demo → pełne brzmienie przez Warsztat.",
    en: { title: "🎹 Jam with Joanna and sketch arrangement", desc: "You play a phrase and Joanna answers — she only picks the strategy (echo, inversion, retrograde, sequence, variation, cadence), and Music Studio computes the notes. The recording goes to the library as mp3 + MIDI. From the jam Joanna lays out the song form (sections, progressions, instruments) → demo → full sound through the Workshop." },
  },
  {
    date: "2026-10-20",
    ref: "ebe496d",
    sector: "core",
    title: "✦ Figury taneczne od Kompozytora",
    desc: "JaJo Kompozytor składa nowe figury z klipów riga — tylko z zamkniętych list, a moc figury liczy most sam z przepisu. Suweren przyjmuje, odrzuca albo poprawia (pary do Kuźni); kod przepisu jedzie w wizytówce Klubu, więc inne Katedry mogą go sprawdzić.",
    en: { title: "✦ Dance figures from the Composer", desc: "The Composer Egg builds new figures from rig clips — only from closed lists, and the bridge computes a figure's power from the recipe itself. The Sovereign accepts, rejects or corrects (pairs for the Forge); the recipe code travels in the Club card, so other Cathedrals can verify it." },
  },
  {
    date: "2026-10-20",
    ref: "6fefa4f",
    sector: "core",
    title: "🧬 Harness² po katedralnemu",
    desc: "Uprząż TeOgochi (zasady, wskazówki, głos, pamięć, skille, styl) da się ulepszać metodą Propose–Probe–Compose: kilka wersji na tym samym odcinku Zebrra News, sędzia z twardych sprawdzianów i Jev, złożenie zwycięzców i zeszyt lekcji z dowodami. Do użytku dopiero po ✓ Suwerena; próba z padniętym modelem to awaria, nie fałszywa lekcja.",
    en: { title: "🧬 Harness² the Cathedral way", desc: "The TeOgochi harness (rules, hints, voice, memory, skills, style) can be improved with Propose–Probe–Compose: several versions on the same Zebrra News episode, judged by hard checks and Jev, winners composed and a lesson notebook with evidence. Used only after the Sovereign's ✓; a run whose model crashed counts as an outage, not a false lesson." },
  },
  {
    date: "2026-10-20",
    ref: "b64d683",
    sector: "core",
    title: "🎮 MCP Game Studio i Unity jako drugi silnik",
    desc: "Serwer MCP dla gier three.js: narzędzia w grupach (projekty, assety, budowa, walidacja), wybór gry, a ciężkie i płatne tylko za zgodą — każde woła prawdziwą trasę mostu. Test gry w przeglądarce i walidacja na kopii projektu. Unity przygotowane jako drugi silnik (wykrywanie, budowa w tle, bryły GLB z ruchami) — bez zainstalowanego Unity Katedra mówi wprost, czego brakuje.",
    en: { title: "🎮 Game Studio MCP and Unity as a second engine", desc: "An MCP server for three.js games: grouped tools (projects, assets, build, validation), game selection, and heavy or paid actions only with consent — each calls a real bridge route. In-browser game test and validation on a project copy. Unity prepared as a second engine (detection, background builds, GLB models with motions) — without Unity installed, the Cathedral says plainly what is missing." },
  },
  {
    date: "2026-10-19",
    ref: "2caa8c1",
    sector: "core",
    title: "📰 Zebrra News — serwis dnia z faktów",
    desc: "Dzienny serwis z publicznych nagłówków RSS: własne streszczenia ze źródłem, liczby tylko ze źródeł, ilustracje symboliczne i newsroom 2.5D. Wydawca wybiera najbardziej zaskakujące i ważne tematy (bez cudzej tragedii jako ciekawostki), redakcja nadaje dziedzinę i region z treści. Automat dnia domyślnie wyłączony.",
    en: { title: "📰 Zebrra News — a daily bulletin from facts", desc: "A daily bulletin from public RSS headlines: own summaries with sources, numbers only from sources, symbolic illustrations and a 2.5D newsroom. The editor picks the most surprising and important stories (no one else's tragedy as a curiosity), and the desk assigns topic and region from the content. The daily automation is off by default." },
  },
  {
    date: "2026-10-16",
    ref: "b007a13",
    sector: "core",
    title: "🪑 Mame Leon Show: goście siedzą",
    desc: "Postacie w Mame Leon Show siedzą na kanapie — ruchy bryły przypisane w programie na stałe, z zestawem Meshy „kanapa” (siedzenie, mowa i radość na siedząco). Każdy odcinek dostaje oprawę z „Klocków Mame Show” w języku odcinka.",
    en: { title: "🪑 Mame Leon Show: guests sit down", desc: "Characters in Mame Leon Show sit on the couch — model motions assigned in the show permanently, with a Meshy “couch” set (sitting, talking and cheering while seated). Every episode gets “Mame Show Blocks” branding in the episode's language." },
  },
  {
    date: "2026-10-16",
    ref: "a16fde3",
    sector: "core",
    title: "🦎 Mame Leon Show i taniec w Studiu Zebrra",
    desc: "Nowy talk-show: kameleon-gospodarz zaprasza na kanapę do trzech gości — wyklute TeOgochi albo bryły z Assetów 3D — i rozmawia z nimi z faktów Katedry, głosami Stada. Domyślną scenografią jest studio Suwerena w 2.5D. Studio Zebrra komentuje też występy z Tanecznego Starcia: ocena, ranga, ruchy i link do odcinka TeO Game Show; liczby spoza faktów są odrzucane. Każdy odcinek idzie do Kronikarza i czeka na ✓.",
    en: { title: "🦎 Mame Leon Show and dance at Studio Zebrra", desc: "A new talk show: the chameleon host invites up to three guests onto the couch — hatched TeOgochi or Assets 3D models — and talks with them from Cathedral facts, in Flock voices. The default set is the Sovereign's 2.5D studio. Studio Zebrra now also comments Dance Clash performances: score, rank, moves and a link to the TeO Game Show episode; numbers not in the facts are rejected. Every episode goes to the Chronicler and waits for ✓." },
  },
  {
    date: "2026-10-16",
    ref: "d04d640",
    sector: "web",
    title: "🤖 Autopilot formatów i klucze TikTok/Instagram w Skarbcu",
    desc: "Wysłane odcinki mogą same przerabiać się na pion i iść jako Shorts, TikTok i Reels — osobny przełącznik dla każdej sieci, domyślnie wyłączone. Bez opisu Kronikarza nic nie wychodzi, TikTok ma dzienny limit, trzy nieudane próby porzucają plik. Klucze TikTok i Instagram żyją w Skarbcu 0.00G, a „Połącz z TikTok / Instagramem” jest na wierzchu panelu.",
    en: { title: "🤖 Format autopilot and TikTok/Instagram keys in the Vault", desc: "Published episodes can turn themselves into vertical clips and go out as Shorts, TikTok and Reels — a separate switch per network, off by default. Nothing leaves without the Chronicler's description, TikTok has a daily limit, and three failed tries drop the file. TikTok and Instagram keys live in the 0.00G Vault, and “Connect TikTok / Instagram” sits at the top of the panel." },
  },
  {
    date: "2026-10-15",
    ref: "e7b110f",
    sector: "web",
    title: "📱 Formaty i sieci — pion 9:16",
    desc: "Nowy dział w Impresariacie: każdy odcinek z montażu da się przerobić na pion 1080×1920 (rozmyte tło, pasy albo wycinek), z napisami z kwestii. Gol Dnia rozpada się na osobne gole i cały skrót. Short idzie przez Izbę jak każdy film YouTube, TikTok jako szkic do skrzynki, Instagram jako Reel — zawsze po ✓.",
    en: { title: "📱 Formats and networks — 9:16 vertical", desc: "A new Impresariat section: any edited episode can become a 1080×1920 vertical (blurred background, bars or crop) with captions from the lines. Goal of the Day splits into single goals and a full recap. A Short goes through the Chamber like any YouTube video, TikTok as an inbox draft, Instagram as a Reel — always after ✓." },
  },
  {
    date: "2026-10-15",
    ref: "682fac1",
    sector: "core",
    title: "⚽ Gol Dnia — bramki z faktów, bez cudzych nagrań",
    desc: "TeOgochi rysują i opowiadają gole z prawdziwych meczów: wynik i oś zdarzeń z TheSportsDB (minuta, strzelec, asysta, karny), a gdy oś jest niepełna — Zwiadowca w sieci (Claude albo Gemini, źródła obowiązkowe, sprawdzane wynikiem). Obrazy z FLUX — stworki w barwach drużyn, bez twarzy i herbów. Narratorzy mają temperament i uczą się z poprawek; kilka meczów da się złożyć w jeden odcinek.",
    en: { title: "⚽ Goal of the Day — goals from facts, no borrowed footage", desc: "TeOgochi draw and narrate goals from real matches: score and event timeline from TheSportsDB (minute, scorer, assist, penalty), and when the timeline is incomplete — the Scout on the web (Claude or Gemini, sources required, checked against the score). Images come from FLUX — creatures in team colours, no faces or crests. Narrators have temperament and learn from corrections; several matches can be compiled into one episode." },
  },
  {
    date: "2026-10-15",
    ref: "1e2d3f2",
    sector: "core",
    title: "🦓🦁 Studio Zebrra Football",
    desc: "Gol Dnia dostał własne studio: prowadzą Gol Donna (zebra) i Zlat Kadabra (lew), a od teraz także Jai Lampart, z maksymalnie trzema współprowadzącymi — każdy swoim głosem i pamięcią. Tryb „studio” nagrywa odcinek z apki 3D, oprawa z Klocków Football, odznaki-monogramy zamiast herbów. Bryły prowadzących dostały w Meshy zestaw akcji „prowadzący studia”.",
    en: { title: "🦓🦁 Studio Zebrra Football", desc: "Goal of the Day got its own studio: hosted by Gol Donna (zebra) and Zlat Kadabra (lion), now also Jai Lampart, with up to three co-hosts — each with their own voice and memory. Studio mode records the episode from the 3D app, with Football Blocks branding and monogram badges instead of crests. The hosts' models got a “studio host” action set in Meshy." },
  },
  {
    date: "2026-10-14",
    ref: "e9a9a0b",
    sector: "core",
    title: "⚗️ Argo BoB — drugi węzeł obok Głównego",
    desc: "Argo BoB to węzeł na Gemini z narzędziami Katedry: czyta Katedrę i Game Studio bez pytania, a zapisuje dopiero przez Tarczę Prawdy i diagnostykę po ✓ Suwerena. W czacie Głównego przełącznik 👑 Główny / ⚗️ Argo BoB. Zwiadowca promocji i budowanie UI nie są już przypięte tylko do Anthropic.",
    en: { title: "⚗️ Argo BoB — a second node next to the Main one", desc: "Argo BoB is a Gemini node with Cathedral tools: it reads the Cathedral and Game Studio freely, and writes only through the Truth Shield and diagnostics after the Sovereign's ✓. The Main chat has a 👑 Main / ⚗️ Argo BoB switch. The promo Scout and UI building are no longer tied to Anthropic alone." },
  },
  {
    date: "2026-10-14",
    ref: "783c99d",
    sector: "web",
    title: "⏳ YouTube: dzienny limit i statystyki",
    desc: "Gdy kanał wyczerpie dzienny limit wgrywania, publikacja dostaje etap „limit” po polsku i sama wraca do kolejki po dobie. Do tego statystyki filmów i kanałów z YouTube dla raportu dnia.",
    en: { title: "⏳ YouTube: daily limit and statistics", desc: "When a channel hits its daily upload limit, the publication gets a “limit” stage and returns to the queue by itself after a day. Plus video and channel statistics from YouTube for the daily report." },
  },
  {
    date: "2026-10-14",
    ref: "a3b2439",
    sector: "mesh",
    title: "🧠 Mapa AGI bez fałszywych awarii",
    desc: "Mapa sieci neuronowej ucinała pytanie po 1,5 s i Mechanik widział awarie, których nie było. Teraz baza silników idzie ze schowka od razu, odświeża się w tle, a sondy biegną jednym przebiegiem naraz.",
    en: { title: "🧠 AGI map without false outages", desc: "The neural map cut its query after 1.5 s and the Mechanic saw outages that weren't there. Now the engine base comes from cache immediately, refreshes in the background, and probes run one pass at a time." },
  },
  {
    date: "2026-10-14",
    ref: "80c7276",
    sector: "core",
    title: "🎬 Filmy gry domyślnie na FLUX",
    desc: "Nowe filmy do Teterhii (cutscenki, intro) powstają domyślnie z kadru FLUX z ruchem kamery — szybko nawet na 6 GB. Wan 2.2 i FLUX→Wan zostają do wyboru, a istniejące filmy zachowują swój silnik.",
    en: { title: "🎬 Game films default to FLUX", desc: "New Teterhia films (cutscenes, intros) now default to a FLUX frame with camera motion — fast even on 6 GB. Wan 2.2 and FLUX→Wan remain as options, and existing films keep their engine." },
  },
  {
    date: "2026-10-14",
    ref: "d5bd3bc",
    sector: "core",
    title: "🎨 Qwen-Image-Edit w Pracowni obrazów",
    desc: "Pracownia obrazów ma drugi silnik: Qwen-Image-Edit 2511 z LoRA Lightning (4 kroki) rysuje od zera — zmierzone 25 s na ciepło na 6 GB. FLUX zostaje domyślny i jest zapasem, gdy Qwen padnie.",
    en: { title: "🎨 Qwen-Image-Edit in the Image Workshop", desc: "The Image Workshop has a second engine: Qwen-Image-Edit 2511 with the Lightning LoRA (4 steps) draws from scratch — measured 25 s warm on 6 GB. FLUX stays the default and the fallback when Qwen fails." },
  },
  {
    date: "2026-10-14",
    ref: "85fbec0",
    sector: "core",
    title: "🎪 Intro TeO Game Show na FLUX",
    desc: "Intro odcinka TeO Game Show to teraz kadr FLUX.2 klein z obrazem tancerza jako wzorem i najazd kamery — zamiast ~50 minut Wana na 6 GB. Wan 2.2 zostaje opcją, a intro, które na nim padło, ponawia się na FLUX.",
    en: { title: "🎪 TeO Game Show intro on FLUX", desc: "The TeO Game Show episode intro is now a FLUX.2 klein frame with the dancer image as reference plus a camera push-in — instead of ~50 minutes of Wan on 6 GB. Wan 2.2 stays optional, and an intro that failed on it retries on FLUX." },
  },
  {
    date: "2026-10-13",
    ref: "5564af4",
    sector: "core",
    title: "🎛️ Głos Katedry oddaje kartę renderowi",
    desc: "Silnik głosu trzymał ~3,3 GB VRAM od pierwszego nagrania i wideo przelewało się do RAM. Teraz model głosu zasypia po bezczynności, budzi się sam przy mowie, a most przed każdym grafem ComfyUI prosi głos i Ollamę o zwolnienie karty. „🎛️ Zwolnij kartę” w Pamięci Katedry i /zwolnij karte w czacie.",
    en: { title: "🎛️ The Cathedral voice yields the GPU to renders", desc: "The voice engine held ~3.3 GB VRAM from the first recording and video spilled into RAM. Now the voice model sleeps when idle, wakes itself to speak, and before every ComfyUI graph the bridge asks the voice and Ollama to free the card. “🎛️ Free GPU” in Cathedral Memory and /zwolnij karte in chat." },
  },
  {
    date: "2026-10-13",
    ref: "sklep-mini",
    sector: "grv",
    title: "💳🐾 Darowizny i Sklep Mini przez Stripe",
    desc: "Katedra trzyma klucz Stripe w Skarbcu 0.00G i sama zakłada link darowizn oraz sesje zakupu — strona nie widzi ani kluczy, ani kart. W sklepie pakiety Mini-TeOgochi: bryła z teksturami i szkieletem, ruchy, akcje i trzy warianty do wytworzenia we własnej Katedrze. Ceny z rzadkości: pospolity i rzadki 3 $, epicki 6 $, legendarny i mityczny 9 $. Pakiet wydaje Katedra dopiero po opłacie.",
    en: { title: "💳🐾 Donations and the Mini Shop via Stripe", desc: "The Cathedral keeps its Stripe key in the 0.00G Vault and creates the donation link and checkout sessions itself — this site never sees keys or cards. The shop offers Mini-TeOgochi packs: a textured, rigged model, moves, actions and three variants to create in your own Cathedral. Prices by rarity: common and rare $3, epic $6, legendary and mythic $9. The Cathedral releases the pack only after payment." },
  },
  {
    date: "2026-10-13",
    ref: "stado-mini",
    sector: "core",
    title: "🌅 Stado codziennie projektuje Mini",
    desc: "Raz dziennie stado proponuje trzy nowe Mini-TeOgochi (obrazy z Pracowni) i składa pakiet dnia z Mini, który ma już komplet. Plan zasobów pokazuje uczciwie, czego brakuje: modelu Meshy, ruchu, akcji czy obrazów wariantów. Przyjęta propozycja przechodzi całą drogę: bryła lokalnie, Meshy z teksturami, szkielet z ruchami i akcjami, warianty, pakiet — każdy płatny krok tylko w budżecie, na który Suweren dał zgodę.",
    en: { title: "🌅 The flock designs Minis every day", desc: "Once a day the flock proposes three new Mini-TeOgochi (Workshop images) and builds the pack of the day from a Mini that is already complete. The asset plan honestly shows what is missing: the Meshy model, motion, actions or variant images. An accepted proposal goes all the way: local model, textured Meshy model, rig with moves and actions, variants, pack — every paid step only within the budget the Sovereign approved." },
  },
  {
    date: "2026-10-13",
    ref: "mapa-agi",
    sector: "web",
    title: "🧠 Sieć neuronowa Katedry mówi prawdę",
    desc: "Mapa sieci neuronowej (na tej stronie i w Hubie) pokazuje teraz 21 prawdziwych modułów: Ollamę, most, Stado, Dyrygenta, Głównego, Stół, Whisper, Zwiadowcę, Jev, Kodeksa, obraz, wideo, bryły, głos, muzykę, usta, Tarczę, Straż, Księgę GRV i Tunel. Zniknęły węzły, których Katedra już nie ma albo których nikt nie sprawdzał (Kronos, Ted, VideO-Use, Kwantowa Tarcza) — dawniej „oddychały” z zegara. Z mostem uruchomionym na Twojej maszynie każdy węzeł ma sondę z modułu i pokazuje: działa, gotowe (śpi) albo brak — zawsze z powodem. Bez mostu mapa jest samym manifestem.",
    en: {
      title: "🧠 The Cathedral's neural network tells the truth",
      desc: "The neural network map (on this site and in the Hub) now shows 21 real modules: Ollama, the bridge, the Herd, the Conductor, the Lead, the Table, Whisper, the Scout, Jev, the Codex, image, video, meshes, voice, music, lips, the Shield, the Guard, the GRV Ledger and the Tunnel. Nodes the Cathedral no longer has or that nobody checked (Kronos, Ted, VideO-Use, Quantum Shield) are gone — they used to “breathe” from a clock. With the bridge running on your machine every node has a probe from its module and shows: running, ready (asleep) or missing — always with a reason. Without the bridge the map is just the manifest.",
    },
  },
  {
    date: "2026-10-13",
    ref: "35f99d9",
    sector: "core",
    title: "🎪 TeO Game Show w Katedrze — występ sam składa się w odcinek",
    desc: "Nagranie występu z Tanecznego Starcia samo staje się odcinkiem: intro postaci (Wan z obrazem tancerza), plansza konkurencji Teterhii z głosem prowadzącego, występ, finał z wynikiem i wywiadem po stworkowemu. Odcinek dostaje klocki programu, Kronikarz pisze opis, a publikacja czeka na Twoje ✓ w Impresariacie. Domyślnie po angielsku (z przeróbką na inny język bez liczenia intro od nowa), wysłane odcinki trafiają same na playlistę programu, a ten sam film można dać na kolejny kanał. Inne sieci niż YouTube są uczciwie oznaczone jako niepodłączone.",
    en: {
      title: "🎪 TeO Game Show in the Cathedral — a performance becomes an episode by itself",
      desc: "A Dance Clash recording turns into an episode on its own: a character intro (Wan with the dancer's image), a Teterhia contest board voiced by the host, the performance and a finale with the score and a creature-style interview. The episode gets the show's blocks, the Chronicler writes the description, and publishing waits for your ✓ in the Impresario. English by default (with a remake into another language without re-rendering the intro); sent episodes land on the show's playlist by themselves, and the same film can go to another channel. Networks other than YouTube are honestly marked as not connected.",
    },
  },
  {
    date: "2026-10-13",
    ref: "5008c14",
    sector: "core",
    title: "🏛️⚡ JaJo Kompozytor, ⚔️ PvP rytmiczny i album Suno jako podkład",
    desc: "JaJo Kompozytor układa oś utworu tanecznego: sekcje w taktach, ruchy, sceny świateł i prompt. Oś jest sprawdzana (granice, kolejność, typy), a zamówienie idzie do Joanny z jego promptem. Twoje poprawki zapisują się jako pary do treningu, tak jak u JaJa Mistrza. Ring ma pokój PvP rytmicznego: trafienia nut i Overdrive, wynik liczy każda Katedra u siebie, most tylko przekazuje ruchy. Album z Suno może być podkładem do tańca — utwory same trafiają do biblioteki; prywatny album dostaje uczciwą radę zamiast cichego błędu. Tancerz może mieć do 128 ruchów (TeO CaT ma 85 klipów).",
    en: {
      title: "🏛️⚡ The Composer's Egg, ⚔️ rhythm PvP and a Suno album as backing",
      desc: "The Composer's Egg lays out a dance track's timeline: sections in bars, moves, light scenes and a prompt. The timeline is checked (bounds, order, types) and the order goes to Joanna with its prompt. Your corrections are saved as training pairs, just like the Master's Egg. The Ring has a rhythm PvP room: note hits and Overdrive, each Cathedral computes the result itself, the bridge only relays moves. A Suno album can back a dance — its tracks go to the library on their own; a private album gets honest advice instead of a silent error. A dancer can have up to 128 moves (TeO CaT has 85 clips).",
    },
  },
  {
    date: "2026-10-13",
    ref: "5d1bc54",
    sector: "grv",
    title: "🛒 Sklep bez demo, Stół z koszem",
    desc: "Sklep Katedry startuje pusty i nie dosiewa produktów demo — wystawiasz tylko swoje (usuwanie produktu jest tylko przy maszynie). Linia PRODUKT: od Stada nie wystawia już niczego sama, tylko zostawia propozycję dla modułu produktów. Kartę ze Stołu usuniesz jednym kliknięciem (także z telefonu); karty w opracowaniu Katedra nie usuwa.",
    en: {
      title: "🛒 A shop without demos, a Table with a bin",
      desc: "The Cathedral's shop starts empty and no longer seeds demo products — you list only your own (deleting a product is machine-only). The Herd's PRODUCT: line no longer lists anything by itself; it only leaves a proposal for the products module. You can remove a Table card with one click (from the phone too); cards in progress are not removed.",
    },
  },
  {
    date: "2026-10-13",
    sector: "web",
    title: "🎪 TeO Game Show na stronie — odcinki w Twoim języku",
    desc: "Każda Katedra wystawia playlistę swojego programu TeO Game Show (odcinki Tanecznego Starcia), a rejestr przenosi ją do sieci. Strona pokazuje odcinki wszystkich Katedr online w języku wybranym przełącznikiem PL/EN, najnowsze pierwsze — odtwarzacz youtube-nocookie ładuje się dopiero po kliknięciu. Uczciwie: język Katedra rozpoznaje z tytułu i opisu filmu (bez modelu), więc może się pomylić; filmy bez rozpoznanego języka widać zawsze.",
    en: { title: "🎪 TeO Game Show on the site — episodes in your language", desc: "Every Cathedral publishes the playlist of its TeO Game Show (Dance Clash episodes) and the registry carries it to the network. The site shows episodes from all online Cathedrals in the language picked with the PL/EN switch, newest first — the youtube-nocookie player loads only after a click. Honestly: the Cathedral detects the language from the video title and description (no model), so it can be wrong; videos with no detected language are always shown." },
  },
  {
    date: "2026-10-13",
    sector: "mesh",
    title: "🩰 Turnieje taneczne w Klubie Mistrzów",
    desc: "Katedry wystawiają choreografie TeOgochi z Tanecznego Starcia, a rejestr przenosi je do sieci — ale tylko te, których ocenę sam policzył od nowa z układu (takt, dopasowanie energii, różnorodność). Strona pokazuje rankingi Tańca Dnia, Tygodnia, Miesiąca i Roku, a w grudniu Mistrzostw Świata (okresy z doby UTC). Uczciwie: energię fraz i moc ruchów deklaruje Katedra; za miejsce nie płyną GRV.",
    en: { title: "🩰 Dance tournaments in the Masters’ Club", desc: "Cathedrals publish TeOgochi choreographies from Dance Clash and the registry carries them to the network — only those whose score it recomputed itself from the routine (timing, energy match, variety). The site shows rankings for the Dance of the Day, Week, Month and Year, plus the World Championship in December (periods follow the UTC day). Honestly: phrase energy and move power are declared by the Cathedral; no GRV changes hands." },
  },
  {
    date: "2026-10-12",
    ref: "28badeb",
    sector: "mesh",
    title: "💃🥊 Ring taneczny — Mini-TeOgochi tańczą przeciw innym Katedrom",
    desc: "Pojedynki Mini-TeOgochi między Katedrami: pokój w moście trzyma tylko karty, ziarno, tempo i ruchy, a walkę liczy deterministycznie każdy gracz u siebie (apka Taneczne Starcie w Pierścieniu). Choreografie dostają ocenę 0–100 liczoną z rytmu utworu, nagranie występu idzie do Montażowni, a najlepszy w okresie startuje w turniejach Klubu Mistrzów — od Tańca Dnia po grudniowe Mistrzostwa Świata.",
    en: {
      title: "💃🥊 Dance Ring — Mini-TeOgochi dance against other Cathedrals",
      desc: "Mini-TeOgochi duels between Cathedrals: a room on the bridge holds only cards, a seed, the tempo and moves, while each player computes the fight deterministically (the Dance Clash app in the Ring). Choreographies get a 0–100 score computed from the track's rhythm, the performance recording goes to the Editing Room, and the best of a period enters Masters' Club tournaments — from Dance of the Day to the December World Championship.",
    },
  },
  {
    date: "2026-10-12",
    ref: "659c5f6",
    sector: "core",
    title: "🎵 Bazylika Dźwięku i 📖 Bestiariusz Mini-TeOgochi",
    desc: "Bazylika Dźwięku zapisuje bit z Pracowni gry do biblioteki muzyki, zamawia utwór u Joanny z opisu i składa album albo składankę (ffmpeg z przejściami, lista z czasami) prosto do Marketplace. Bestiariusz opisuje Mini-TeOgochi gry: rzadkości (szansa, próg Jaja, mnożnik), skille, warianty i dropy; „Mini z ruchem” scala wersje brył do tej z największą liczbą klipów, a Reżyser zna Bestiariusz przy planowaniu.",
    en: {
      title: "🎵 Basilica of Sound and 📖 the Mini-TeOgochi Bestiary",
      desc: "The Basilica of Sound saves a beat from the game workshop to the music library, orders a track from Joanna from a description and assembles an album or compilation (ffmpeg with transitions, a timed track list) straight into the Marketplace. The Bestiary describes the game's Mini-TeOgochi: rarities (chance, Egg threshold, multiplier), skills, variants and drops; “Mini with motion” merges mesh versions into the one with the most clips, and the Director knows the Bestiary when planning.",
    },
  },
  {
    date: "2026-10-12",
    ref: "ea537cc",
    sector: "core",
    title: "🧪 Kuźnia w Colabie — trening modelu TeOgochi na A100/H100",
    desc: "Gdy karta w domu za słaba na trening, Katedra składa notatnik Google Colab: dane z wkładów stada, par JaJa i rund Kodeksa (klucze i ścieżki zamazane), przypięte wersje bibliotek, SFT i opcjonalnie DPO (LoRA/QLoRA), scalenie i GGUF. Wykuty plik wczytujesz z powrotem jako teogochi-<agent>-colab — silnika nie podmienia sam. Uczciwie: dane jadą wtedy do Google, notatnik mówi to wprost; trening w Colabie nie był jeszcze uruchomiony.",
    en: {
      title: "🧪 Colab Forge — training a TeOgochi model on an A100/H100",
      desc: "When the home GPU is too weak for training, the Cathedral builds a Google Colab notebook: data from the herd's contributions, Egg pairs and Codex rounds (keys and paths blurred), pinned library versions, SFT and optionally DPO (LoRA/QLoRA), merging and GGUF. You load the forged file back as teogochi-<agent>-colab — it does not swap the engine by itself. Honestly: the data then goes to Google, and the notebook says so; training in Colab has not been run yet.",
    },
  },
  {
    date: "2026-10-12",
    ref: "928b240",
    sector: "mesh",
    title: "🌐 Tunel wstaje sam, gry dla telefonu lżejsze i aktualizowane po kawałku",
    desc: "Most pamięta, czy włączyłeś tunel: po restarcie wstaje sam z ponowieniami i od razu melduje wizytówkę, a padnięty cloudflared podnosi się do trzech razy z rzędu. Udostępniona gra ma lekkie bryły dla telefonu gościa (do 60 tys. trójkątów, tekstury ≤ 1024 px) — wejście gościa zmalało ze 140 do 26 MB. Paczka gry niesie podpisaną listę plików z sumami SHA-256, więc aktualizacja pobiera tylko zmienione pliki i podmienia je dopiero, gdy wszystkie są zgodne.",
    en: {
      title: "🌐 The tunnel comes up by itself, games lighter for phones and updated piece by piece",
      desc: "The bridge remembers whether you turned the tunnel on: after a restart it comes up by itself with retries and reports the card at once, and a crashed cloudflared is restarted up to three times in a row. A shared game has light meshes for a guest's phone (up to 60k triangles, textures ≤ 1024 px) — a guest's entry dropped from 140 to 26 MB. The game package carries a signed file list with SHA-256 sums, so an update downloads only changed files and swaps them only when all match.",
    },
  },
  {
    date: "2026-10-12",
    sector: "grv",
    title: "💳 Przelew GRV między Katedrami — kupujesz grę innej Katedry",
    desc: "Gra innej Katedry (np. Teterhia za 333 GRV) kupuje się teraz przelewem GRV z pokwitowaniami. Każda Katedra ma własną księgę, więc przelew to dwie połowy: Twoja księga odkłada kwotę i podpisuje zlecenie, księga sprzedającego sprawdza podpis kluczem z rejestru, dopisuje kwotę i odsyła pokwitowanie podpisane swoim kluczem — dopiero wtedy paczka gry. Odrzucone = zwrot, zerwane łącze = GRV czekają na ponowienie, to samo zlecenie nie płaci dwa razy. Gra jako gość na wyspie zostaje darmowa.",
    en: { title: "💳 GRV transfer between Cathedrals — buy another Cathedral's game", desc: "Another Cathedral's game (e.g. Teterhia for 333 GRV) is now bought with a GRV transfer with receipts. Each Cathedral has its own ledger, so a transfer is two halves: your ledger sets the amount aside and signs the order, the seller's ledger checks the signature with the registry key, credits the amount and sends back a receipt signed with its key — only then the game package. Rejected = refund, dropped connection = GRV wait for a retry, the same order never pays twice. Playing as a guest on the island stays free." },
  },
  {
    date: "2026-10-11",
    ref: "ec75092",
    sector: "grv",
    title: "📜 TeO Trust każdej Katedry i 🧠 Mózg Katedry",
    desc: "TeO Trust powstaje dla każdej Katedry z jej własnej księgi: Beneficjentem jest właściciel tej Katedry, Art. II obejmuje całe stado TeOgochi, a Gwarantem jest The Eternal One — prawo naturalne każdego Suwerena. Mózg Katedry w TeO-Sim to jedno miejsce na modele: Reżyser, Joanna, Kronikarz, Kupiec i Aktor pytają most o przydział swojej roli zamiast stałego modelu. Menu mózgu dostało Koherencję zamiast Reasoning Monitora, a Mapa Sieci przestała pokazywać offline tam, gdzie wszystko działa.",
    en: {
      title: "📜 Every Cathedral's TeO Trust and 🧠 the Cathedral Brain",
      desc: "A TeO Trust is created for each Cathedral from its own ledger: the Beneficiary is that Cathedral's owner, Art. II covers the whole TeOgochi herd, and the Guarantor is The Eternal One — the natural law of every Sovereign. The Cathedral Brain in TeO-Sim is one place for models: the Director, Joanna, the Chronicler, the Merchant and the Actor ask the bridge for their role's assignment instead of a fixed model. The brain menu got Coherence instead of the Reasoning Monitor, and the Network Map stopped showing offline where everything works.",
    },
  },
  {
    date: "2026-10-11",
    ref: "e839367",
    sector: "mesh",
    title: "👥 Plac obecności — widzicie się na wyspie",
    desc: "Gracze na tej samej wyspie Katedry widzą się nawzajem: gospodarz przy komputerze, gość z telefonu przez „🎮 Zagraj na tej wyspie” i gracz z innej Katedry. Gra dalej liczy się u grającego — Katedra gospodarza tylko przekazuje, kto gdzie stoi (w pamięci, z limitem graczy), bez modeli i bez zapisu.",
    en: { title: "👥 Presence square — you see each other on the island", desc: "Players on the same Cathedral island see each other: the host at the computer, a phone guest via “🎮 Play on this island” and a player from another Cathedral. The game still runs on the player's side — the host Cathedral only relays who stands where (in memory, with a player limit), no models, no saving." },
  },
  {
    date: "2026-10-11",
    ref: "3cadb98",
    sector: "mesh",
    title: "🎮 Zagraj na cudzej wyspie — gra liczy się u grającego",
    desc: "Katedra udostępnia grę jako podpisaną paczkę (zip + manifest ed25519). Przy krainie online w Teterhii przycisk „🎮 Zagraj na tej wyspie” — gra przychodzi z tunelu tej Katedry jako pliki, w trybie gościa (też telefon: joystick i przyciski), bez wywołań jej mostu; limit gości chroni jej komputer. Inna Katedra może grę zainstalować (podpis kluczem z rejestru i SHA-256), a na wyspie gospodarza widzi jego postać, bohaterów i otoczenie. Płatność GRV między Katedrami — na razie ręcznie (etap 4).",
    en: { title: "🎮 Play on someone else's island — the game runs on the player's side", desc: "A Cathedral shares its game as a signed package (zip + ed25519 manifest). Next to an online land in Teterhia: “🎮 Play on this island” — the game comes from that Cathedral's tunnel as files, in guest mode (phones too: joystick and buttons), with no calls to its bridge; a guest limit protects its computer. Another Cathedral can install the game (signature checked with the registry key, SHA-256) and on the host's island sees its character, heroes and scenery. GRV payment between Cathedrals — manual for now (stage 4)." },
  },
  {
    date: "2026-10-11",
    sector: "mesh",
    title: "📜 Plan Teterhii na żywo i 🤝 wspólne dokończenie",
    desc: "Każda Katedra publikuje w wizytówce postęp swojej gry: kamienie planu i ile zadań gotowych. Rejestr niesie to dalej, a strona Teterhii pokazuje plan sama, bez ręcznych wpisów. Zadania, które wiszą w błędzie dłużej niż 3 dni, pojawiają się jak oferta „do wspólnego dokończenia” — inna Katedra może się odezwać przez TOST. Do sieci idą tylko tytuły i treści zadań; pliki i odpowiedzi modeli zostają w Katedrze. Przy okazji strona przestała mówić o „schronie” — jest Katedra i wyspa.",
    en: { title: "📜 Teterhia's live plan and 🤝 finishing together", desc: "Every Cathedral publishes its game progress in its card: plan milestones and how many tasks are done. The registry carries it on and the Teterhia page shows the plan by itself, with no manual entries. Tasks stuck in error for more than 3 days appear like an offer to “help finish together” — another Cathedral can reach out via TOST. Only task titles and texts go out to the network; files and model replies stay in the Cathedral. The site also stopped talking about a “shelter” — it is a Cathedral and an island." },
  },
  {
    date: "2026-10-11",
    sector: "core",
    title: "📜 Teterhia — Etap 1 ukończony: Księga FLOOM w 3D, taniec, Mistrz Gry w świecie, koszulka z walki",
    desc: "Wszystkie 12 kamieni pierwszego etapu gry są zamknięte. Księga FLOOM (klawisz P) to teraz księga 3D: bryła z Meshy opada przed wędrowca, okładka odchyla się na grzbiecie, kartki przewraca się strzałkami. Pięć rozkładówek: starcia, armia i trzy komendy (Naprzód, Osłoń, Specjalny), wyzwania (Taniec do bitu Katedry, turnieje), produkty i karta postaci z rigiem, Mistrz w świecie. Mistrz Gry wędruje po wyspie, a podejście z E otwiera event dnia i rozmowę w roli. Wygrany taniec daje projekt koszulki (paleta świata, motyw, reklama), PNG i wystawienie w sklepie Katedry; gdy most milczy — paczka do ręcznego wystawienia.",
    en: { title: "📜 Teterhia — Stage 1 complete: the FLOOM Book in 3D, dance, a wandering Game Master, a T-shirt from battle", desc: "All 12 milestones of the game's first stage are closed. The FLOOM Book (key P) is now a 3D book: the Meshy model drops before the wanderer, the cover swings open on its spine, pages turn with the arrow keys. Five spreads: battles, the army and three commands (Forward, Guard, Special), challenges (dance to the Cathedral beat, tournaments), products and a rig sheet of characters, the Master in the world. The Game Master wanders the island; walk up and press E for the event of the day and an in-character talk. A won dance yields a T-shirt design (world palette, motif, ad copy), a PNG and a listing in the Cathedral shop; if the bridge is silent, a package to list by hand." },
  },
  {
    date: "2026-10-10",
    sector: "core",
    title: "🎬 Filmy gry z Reżyserem Wideo — postacie gry w kadrze, dłuższe ujęcia i dźwięk od Joanny",
    desc: "Reżyser Wideo zna styl gry i jej obsadę (postać Katedry, bohaterowie, Mini-TeOgochi): kadr rysuje FLUX.2 z ich obrazami jako wzorami, a Wan 2.2 go ożywia — albo sam FLUX z ruchem kamery, albo sam Wan. Film może mieć teraz 2–20 s z kilku ujęć, a Joanna komponuje pod niego muzykę (ACE-Step lokalnie), którą gra odtwarza razem z obrazem. Wszystko liczy się lokalnie na karcie Suwerena.",
    en: { title: "🎬 Game films with a Video Director — game characters on screen, longer shots and sound by Joanna", desc: "The Video Director knows the game's style and cast (the Cathedral character, heroes, Mini-TeOgochi): FLUX.2 draws the frame with their images as references and Wan 2.2 brings it to life — or FLUX alone with a camera move, or Wan alone. A film can now run 2–20 s across several shots, and Joanna composes music for it (ACE-Step, local), which the game plays with the picture. Everything renders locally on the Sovereign's card." },
  },
  {
    date: "2026-10-10",
    sector: "web",
    title: "🌍 Tłumacz Katedry także w apkach Pierścienia",
    desc: "Język wybrany w Hubie przechodzi do studiów otwartych w Pierścieniu (Games, Story, Music…) i do gry: most podaje wspólny skrypt tłumacza, a Hub przekazuje język każdej apce. Tłumaczy ten sam lokalny model i ten sam słownik co Hub; rozmowy z agentami i pola do pisania zostają nietknięte.",
    en: { title: "🌍 The Cathedral translator inside Ring apps too", desc: "The language chosen in the Hub now carries into studios opened in the Ring (Games, Story, Music…) and into the game: the bridge serves a shared translator script and the Hub hands the language to each app. The same local model and dictionary as the Hub do the work; agent conversations and input fields stay untouched." },
  },
  {
    date: "2026-10-10",
    sector: "core",
    title: "🧝 Bohaterowie, postać Twojej Katedry i rig każdej bryły",
    desc: "Gra dostała bohaterów startowych (trzy kobiety i trzech mężczyzn) i własną postać Katedry — z opisu albo zdjęcia, z chodem, biegiem, ciosem i tańcem z riga; ta postać idzie też na wizytówkę w sieci. Bryły ponad limit Meshy (300 tys. ścian) przechodzą przez Remesh przed rigiem, akcji można dobrać więcej niż 10 (auto-zestawy), a kolor zmienia się także na bryłach z teksturami. Do bohatera da się podpiąć gotowy obraz albo bryłę.",
    en: { title: "🧝 Heroes, your Cathedral's character and a rig for every model", desc: "The game gained starting heroes (three women and three men) and the Cathedral's own character — from a description or a photo, with walk, run, attack and dance from the rig; that character also goes onto the network card. Models over the Meshy limit (300k faces) go through Remesh before rigging, more than 10 actions can be picked (auto sets), and colour now changes on textured models too. A ready image or model can be attached to a hero." },
  },
  {
    date: "2026-10-10",
    sector: "core",
    title: "🌲 Teterhia żyje: roślinność, wyższe góry, Radio Katedry i Kompozytor na żywo",
    desc: "Wyspa ma sosny, drzewa liściaste, krzewy, trawę na wietrze i góry ze śniegiem; drzewa przy kamerze robią się ażurowe, więc las nie zasłania gracza. Koncepty krain z Pracowni prowadzą do elementów otoczenia, które gra rozsiewa po biomach. W grze gra muzyka z Twojej Katedry, a lokalny Kompozytor dogrywa się w takt — w walce przejmuje prowadzenie i uczy się Twojego stylu muzycznego.",
    en: { title: "🌲 Teterhia comes alive: vegetation, taller mountains, Cathedral Radio and a live Composer", desc: "The island has pines, broadleaf trees, shrubs, grass in the wind and snowy mountains; trees near the camera turn see-through, so the forest never hides the player. Land concepts from the Workshop lead to environment pieces the game scatters across biomes. Music from your Cathedral plays in the game, and a local Composer joins in time — in battle it takes the lead and learns your musical style." },
  },
  {
    date: "2026-10-09",
    sector: "core",
    title: "🧬 Kodeks uczy się na poprzednikach, 🎲 Mistrz Gry orzeka, 🖨️ merch z brył",
    desc: "Gdy model w łańcuchu przegrywa zadanie, następny dostaje jego najdalej zaszłe pliki, błędy wszystkich prób i radę JaJa Mistrza — a sędzia martwego modułu czyta cały graf importów (koniec fałszywych odrzuceń). Mistrz Gry Teterhii rozstrzyga czyny, ogłasza event dnia z faktów Katedry i prowadzi turnieje. Pracownia merchu robi z brył figurki, breloki i magnesy (Meshy, po wycenie i zgodzie) oraz plik do druku 3D.",
    en: { title: "🧬 Kodeks learns from its predecessors, 🎲 the Game Master rules, 🖨️ merch from models", desc: "When a model in the chain fails a task, the next one gets its furthest files, the errors of every attempt and advice from the Master's Egg — and the dead-module judge reads the whole import graph (no more false rejections). Teterhia's Game Master rules on deeds, announces the event of the day from Cathedral facts and runs tournaments. The merch workshop turns models into figures, keychains and magnets (Meshy, after a quote and consent) plus a 3D-print file." },
  },
  {
    date: "2026-10-09",
    sector: "mesh",
    title: "🏛️ Postać Katedry przy jej wyspie",
    desc: "Rejestr niesie postać, którą Suweren opublikował w swojej Katedrze: imię, płeć, żywioł, drogę i opis. Plik 3D przechodzi tylko jako /wizytowka/postac.glb spod sprawdzonego adresu tej Katedry, nic innego. W Teterhii i strumieniu Katedr postać stoi przy wyspie, a podgląd 3D (z chodem, gdy jest rig) wczytuje się dopiero na kliknięcie: jeden naraz, a po zamknięciu karta graficzna jest zwalniana. Postać pokazuje się tylko przy Katedrze online, która ją opublikowała.",
    en: { title: "🏛️ Cathedral character by its island", desc: "The registry carries the character a Sovereign published in their Cathedral: name, gender, element, path and description. The 3D file passes only as /wizytowka/postac.glb from that Cathedral's verified address, nothing else. In Teterhia and the Cathedral stream the character stands by its island; the 3D preview (walking, when rigged) loads only on click, one at a time, and closing it frees the graphics card. A character shows only for an online Cathedral that published one." },
  },
  {
    date: "2026-10-09",
    sector: "mesh",
    title: "🏛️ Globalny Klub Mistrzów — Mistrzowie Katedr na otakos.wtf",
    desc: "Każda Katedra przedstawia w sieci swojego JaJa Mistrza: jego etap, dzisiejszy event jej Teterhii, turnieje globalne, które ogłosiła, i swoje wyniki. Rejestr Katedr niesie to razem z wizytówką (filtruje każde pole), a strona pokazuje Klub i rankingi turniejów. Turniej ogłaszasz w swojej Katedrze (Inkubator → Klub Mistrzów), a gracze każdej Katedry grają go w swojej Teterhii — Mistrz Gry każdej z nich orzeka po swojemu, wynik wraca do Klubu. Uczciwie: wyniki deklarują Katedry (tożsamość potwierdza podpisany meldunek, liczb nikt nie sprawdza niezależnie) i za udział nie płyną GRV — to etap 1.",
    en: {
      title: "🏛️ Global Masters’ Club — Cathedral Masters on otakos.wtf",
      desc: "Every Cathedral now represents its Master’s Egg on the network: its stage, today’s event in its Teterhia, the global tournaments it announced and its results. The Cathedral registry carries this with the card (every field filtered) and the site shows the Club and tournament rankings. You announce a tournament in your Cathedral (Incubator → Masters’ Club) and players of every Cathedral play it in their own Teterhia — each one’s Game Master referees in its own way, and the result returns to the Club. Honestly: results are declared by the Cathedrals (identity is confirmed by a signed check-in, numbers are not independently verified) and no GRV changes hands — this is stage 1.",
    },
  },
  {
    date: "2026-10-09",
    ref: "32df2f6",
    sector: "core",
    title: "🥚 JaJo Mistrza — Katedra uczy się Twojego stylu",
    desc: "Katedra zbiera pary „co napisał model → jak to poprawiłeś” z dialogów i publikacji, a do tego Twoje decyzje przy Stole. Z nich składa lekcję zasad, każdą z dowodami, oraz dane do treningu (SFT i DPO) dla Kuźni Soup. Kodeks dokłada swoje rundy „źle → dobrze”: przegrane i przyjęte. JaJo odzywa się przez Orbitę — o swoim etapie, nowej lekcji, wygranej Kodeksa po porażkach. Panel jest w Inkubatorze. Uczciwie: to etap 1 — JaJo zbiera i porządkuje; własny model z tych danych wykuwa Kuźnia dopiero na Twoje życzenie.",
    en: {
      title: "🥚 The Master's Egg — the Cathedral learns your style",
      desc: "The Cathedral collects pairs of “what the model wrote → how you corrected it” from dialogues and publications, plus your decisions at the Table. From them it builds a lesson of rules, each with evidence, and training data (SFT and DPO) for the Soup Forge. The Codex adds its “wrong → right” rounds: the failed and the accepted ones. The Egg speaks through the Orbit — about its stage, a new lesson, a Codex win after failures. The panel is in the Incubator. Honestly: this is stage 1 — the Egg collects and organises; the Forge makes your own model from this data only when you ask.",
    },
  },
  {
    date: "2026-10-09",
    ref: "d41fc73",
    sector: "core",
    title: "☁️ Bryły dopracowane w chmurze (Meshy) — najpierw wycena, potem Twoja zgoda",
    desc: "Bryłę z Assetów 3D można wysłać do Meshy: nowa tekstura (styl, 2K–8K, PBR) albo gęstsza siatka (100–300 tys. ścian). Przed wysłaniem Katedra pokazuje wycenę z cennika, saldo konta i rozmiar pliku — zlecenie wychodzi tylko z potwierdzoną kwotą. Wynik wraca jako nowa wersja obok starej. Zwiadowca szuka w sieci promocji i kodów rabatowych takich usług — pokazuje tylko znaleziska ze źródłem, niczego nie wpisuje i nie płaci. Klucz Meshy idzie przez Kibel i „Udostępnij mostowi”. Produkcja gry ma też „chmurę po chmurze”: gdy model chmury padnie, spróbuje innej chmury przed lokalnym.",
    en: {
      title: "☁️ Meshes refined in the cloud (Meshy) — a quote first, then your consent",
      desc: "A mesh from 3D Assets can be sent to Meshy: a new texture (style, 2K–8K, PBR) or a denser mesh (100–300k faces). Before sending, the Cathedral shows a price from the price list, the account balance and the file size — the job goes out only with a confirmed amount. The result comes back as a new version next to the old one. The Scout searches the web for promotions and discount codes for such services — it shows only findings with a source, enters nothing and pays nothing. The Meshy key goes through the Kibel and “Share with the bridge”. Game production also gets “cloud after cloud”: if a cloud model fails, it tries another cloud before the local one.",
    },
  },
  {
    date: "2026-10-08",
    ref: "9ff03f8",
    sector: "core",
    title: "🎼 Dyrygent: równe szanse modeli, reguły ról i partytury genialnych wykonań",
    desc: "Każdy model bez karty dostaje kartę z faktów, a oceny liczą się tylko od Sędziego-Jev — stare, zawyżone oceny przestały przyciągać wybór. Role mają wymagania (Kodeks: model do kodu albo ≥ 7B, Wektor i Strażnik ≥ 8B). Jev zawęża do trzech kandydatów, a większy model lokalny rozstrzyga z uzasadnieniem. Partytury zapisują układ produkcji (cele, modele, silniki, grafy ComfyUI, skille); wykonanie ocenione przez Sędziego na ≥ 9 zapisuje się samo i Dyrygent podpowiada je przy kolejnym doborze. Straż modeli: gdy przydzielony model zniknie z Ollamy, wchodzi zastępca według reguł roli, a oryginał wraca sam. Jev ma też tryb lokalny na embeddingach (wybór); tak/nie i skala zostają w chmurze.",
    en: {
      title: "🎼 Conductor: equal chances for models, role rules and scores of brilliant performances",
      desc: "Every model without a card gets a card built from facts, and ratings count only from the Jev Judge — old, inflated ratings no longer pull the choice. Roles have requirements (Codex: a code model or ≥ 7B, Vector and Guardian ≥ 8B). Jev narrows to three candidates and a bigger local model decides with a justification. Scores record a production setup (goals, models, engines, ComfyUI graphs, skills); a performance the Judge rates ≥ 9 saves itself and the Conductor suggests it next time. Model guard: when an assigned model disappears from Ollama, a substitute steps in by the role's rules and the original comes back on its own. Jev also has a local mode on embeddings (choice); yes/no and scale stay in the cloud.",
    },
  },
  {
    date: "2026-10-08",
    ref: "b280179",
    sector: "core",
    title: "🎨 Bryły poprawiane w sekundy, bez GPU: kolor, gęstszy fragment, świecące oko",
    desc: "Kolor bryły na żywo: jasność, kontrast, nasycenie, odcień, czerń i auto-poziomy. Zaznaczony fragment (np. twarz) dostaje własny budżet ścian, reszta swój. Świecące oko: jasny fragment w zaznaczeniu dostaje materiał emisyjny (próg, moc, barwa, przód / tył / na wylot), a gra dostaje przepis na światło w tym miejscu. Każda poprawka to nowa wersja obok starej i przechodzi na kolejne wersje (upiększanie, upraszczanie, „Do gry”).",
    en: {
      title: "🎨 Meshes adjusted in seconds, no GPU: colour, a denser region, a glowing eye",
      desc: "Live mesh colour: brightness, contrast, saturation, hue, blacks and auto-levels. A selected region (e.g. a face) gets its own face budget, the rest its own. Glowing eye: a bright part of the selection gets an emissive material (threshold, strength, colour, front / back / through), and the game gets a recipe for a light at that spot. Every adjustment is a new version next to the old one and carries over to later versions (beautify, simplify, “To game”).",
    },
  },
  {
    date: "2026-10-08",
    ref: "b41f464",
    sector: "core",
    title: "🎞️ Wideo nie zrywa się po 45 minutach",
    desc: "Ujęcie 121 klatek dekodowało się w ComfyUI ~40 minut, bo zwykły dekoder nie mieścił się w 6 GB, a kolejka po 45 minutach uznawała je za błąd, choć plik powstawał. Teraz grafy wideo dekodują kafelkami (VAEDecodeTiled), a stan zlecenia mówi, czy ComfyUI liczy, trzyma w kolejce, czy zgubił zadanie. Termin przesuwa się, dopóki liczy (sufit 4 h).",
    en: {
      title: "🎞️ Video no longer gets cut off after 45 minutes",
      desc: "A 121-frame shot took ~40 minutes to decode in ComfyUI because the plain decoder did not fit in 6 GB, and the queue marked it as failed after 45 minutes even though the file was being made. Now video graphs decode in tiles (VAEDecodeTiled), and the job status says whether ComfyUI is computing it, holding it in the queue or has lost it. The deadline moves while it computes (4 h ceiling).",
    },
  },
  {
    date: "2026-10-08",
    ref: "ed7ca51",
    sector: "core",
    title: "🎭 TeOgochi w roli — scena z Teterhii w rozmowie",
    desc: "Rozmowa z TeOgochi może nieść scenę z gry: karta roli, kim jest i gdzie stoi. Postać nie wychodzi z roli, odpowiada krótko i nie dostaje żadnych narzędzi — np. Aktor gra stworka w Teterhii. Scena zostaje w rozmowie na kolejne tury.",
    en: {
      title: "🎭 TeOgochi in character — a Teterhia scene in the conversation",
      desc: "A conversation with a TeOgochi can carry a scene from the game: a role card, who it is and where it stands. The character stays in role, answers briefly and gets no tools — e.g. the Actor plays a creature in Teterhia. The scene stays in the conversation for the following turns.",
    },
  },
  {
    date: "2026-10-08",
    ref: "ab6f419",
    sector: "web",
    title: "⚡ Hub i Montażownia szybciej",
    desc: "Montażownia opisywała filmy dekodując każdy w całości — materiał 291 filmów liczył się 247 s, a Story Studio pokazywało zero. Teraz czyta nagłówek (ffprobe, ~0,4 s na plik), pamięta opisy i czyta po 6 naraz: 12 s za pierwszym razem, 0,1 s potem. Hub nie wraca do Bramy przy każdym przeładowaniu (wyjście to 🚪 w nagłówku), sprawdza most do skutku co 3 s i nie obserwuje katalogów danych (~126 tys. plików), więc odpowiada od razu. Reżyser zna limit planu i nie mówi „zapisałem”, zanim przyjmiesz propozycję.",
    en: {
      title: "⚡ Faster Hub and Editing Room",
      desc: "The Editing Room described films by decoding each one in full — a set of 291 films took 247 s and Story Studio showed zero. Now it reads the header (ffprobe, ~0.4 s per file), remembers descriptions and reads 6 at a time: 12 s the first time, 0.1 s afterwards. The Hub no longer returns to the Gate on every reload (the exit is 🚪 in the header), checks the bridge every 3 s until it answers and no longer watches data folders (~126k files), so it responds at once. The Director knows the plan limit and does not say “saved” before you accept a proposal.",
    },
  },
  {
    date: "2026-10-08",
    ref: "0d7828c",
    sector: "core",
    title: "⚖️ Jev — sędzia semantyczny w Katedrze (opcja chmury z własnym kluczem)",
    desc: "Jev (TypeSafe) nie odpowiada tekstem, tylko prawdopodobieństwem: „czy to prawda?”, „który wybór?”, „ile punktów?”. Katedra pyta go tam, gdzie lokalny model zgadywał. Kodeks sprawdza, czy zmiana naprawdę robi zadanie, zanim runda przejdzie. Recenzent łapie atrapy i regresje przed buildem. Sędzia Projektu Stada ocenia Biblię z rubryki i każde założenie wizji osobno. Dyrygent dobiera model każdemu TeOgochi i podaje pewność. Tarcza Prawdy dostaje drugi głos (szkoda, wyciek, ukrycie, atrapa), a Delegat rozpoznaje, o które narzędzie prosisz — ciężkie idą tylko na wyraźne życzenie. Klucz trafia do mostu dopiero po „Udostępnij mostowi” w Kiblu. Bez klucza wszystko działa jak dawniej: na regułach i lokalnych modelach.",
    en: {
      title: "⚖️ Jev — a semantic judge in the Cathedral (cloud option with your own key)",
      desc: "Jev (TypeSafe) answers with a probability instead of text: “is this true?”, “which choice?”, “how many points?”. The Cathedral asks it where a local model used to guess. The Codex checks whether a change really does the task before a round passes. The Reviewer catches fakes and regressions before the build. The Herd Project Judge scores the Bible against a rubric and each assumption of the vision separately. The Conductor picks a model for every TeOgochi and states its confidence. The Shield of Truth gets a second voice (harm, leak, concealment, fake), and the Delegate recognises which tool you are asking for — heavy ones run only when you say so explicitly. The key reaches the bridge only after “Share with the bridge” in the Kibel. Without a key everything works as before: on rules and local models.",
    },
  },
  {
    date: "2026-10-08",
    ref: "9563753",
    sector: "core",
    title: "☁️ Tryb Katedry — jeden przełącznik CLOUD / JusT dla całej Katedry",
    desc: "Dotąd CLOUD/JusT działał tylko w kilku modułach. Teraz przełącznik w nagłówku Huba ustawia most: w trybie chmury generowanie i czat modeli idą do Claude albo Gemini z Twojego klucza i wracają w tym samym kształcie co z Ollamy, więc każdy moduł działa bez zmian. Obrazy, narzędzia i embeddingi zostają lokalnie, a gdy chmura padnie — praca wraca na lokalny model. Obok licznik tokenów dnia i limit. Domyślnie nadal lokalnie.",
    en: {
      title: "☁️ Cathedral Mode — one CLOUD / JusT switch for the whole Cathedral",
      desc: "Until now CLOUD/JusT worked in only a few modules. Now the switch in the Hub header sets the bridge: in cloud mode model generation and chat go to Claude or Gemini with your key and come back in the same shape as from Ollama, so every module works unchanged. Images, tools and embeddings stay local, and if the cloud fails the work falls back to the local model. Next to it: today's token counter and a limit. Local remains the default.",
    },
  },
  {
    date: "2026-10-08",
    ref: "2a10172",
    sector: "core",
    title: "🗣️ Głos nie milknie, gdy VoiceStudio śpi",
    desc: "Gdy VoiceStudio padnie, kwestia mówi się tym samym głosem przez klon Katedry — z próbki o nazwie profilu albo z kopii nagrania referencyjnego. Nagranie wywiadu czy odcinka nie staje w pół.",
    en: {
      title: "🗣️ The voice keeps going when VoiceStudio is asleep",
      desc: "If VoiceStudio fails, the line is spoken in the same voice by the Cathedral's clone — from a sample named after the profile or a copy of the reference recording. Recording an interview or an episode no longer stops halfway.",
    },
  },
  {
    date: "2026-10-07",
    ref: "702ff65",
    sector: "web",
    title: "💍 Pierścień apek — studia Katedry w jednym oknie",
    desc: "Music, Story, Fashion, Game Studio i Świat otwierają się w oknie Huba jako warstwy żyjące w tle. Koło po lewej przełącza między nimi (Alt+PageUp/PageDown), a „+” budzi narzędzia: ComfyUI i VoiceStudio. Most, UI i studia startują jako zakładki jednego terminala zamiast stosu okien. ComfyUI nie otwiera już własnej przeglądarki ani konsoli. Pamięć Katedry rozpoznaje procesy (silnik głosu, głębia, usta, Demucs) i mówi, czy można je zamknąć, czy przerwie to pracę.",
    en: {
      title: "💍 App Ring — the Cathedral's studios in one window",
      desc: "Music, Story, Fashion, Game Studio and the World open inside the Hub window as layers that live in the background. A wheel on the left switches between them (Alt+PageUp/PageDown), and “+” wakes tools: ComfyUI and VoiceStudio. The bridge, UI and studios start as tabs of one terminal instead of a pile of windows. ComfyUI no longer opens its own browser or console. The Cathedral's Memory recognises its processes (voice engine, depth, lips, Demucs) and says whether closing them is safe or will interrupt work.",
    },
  },
  {
    date: "2026-10-07",
    ref: "9d2fd89",
    sector: "core",
    title: "🧱 Game Studio: klocki przed budową",
    desc: "Kodeks budował z klocków, których jeszcze nie było, i nie znał tych, które zrobiłeś sam. Teraz plan GDD zna warsztat: obrazy, bryły z Assetów 3D i koncepty. Każde zadanie niesie swoje klocki z rolą, a zadanie bez klocka czeka („czeka na klocek”, skrót do Pracowni) zamiast iść do Kodeksa. Reszta kamienia nie buduje się od tyłu. Przy każdej bryle jest „✨ Upiększ lokalnie” (to samo źródło w 1024 i z większą liczbą ścian, stara bryła zostaje). Pod produkcją widać, co robi Kodeks (runda, znaki, recenzent, build), a „Przerwij teraz” zrywa bieżącą rundę od razu. Pracownia obrazów i Assety 3D same budzą ComfyUI.",
    en: {
      title: "🧱 Game Studio: building blocks before building",
      desc: "The Codex was building from blocks that did not exist yet and did not know the ones you made yourself. Now the GDD plan knows the workshop: images, 3D Asset meshes and concepts. Each task carries its blocks with a role, and a task without its block waits (“waiting for a block”, a shortcut to the Workshop) instead of going to the Codex. The rest of the milestone is not built backwards. Every mesh has “✨ Beautify locally” (the same source at 1024 with more faces; the old mesh stays). Under the production you can see what the Codex is doing (round, characters, reviewer, build), and “Stop now” ends the current round at once. The Image Workshop and 3D Assets wake ComfyUI on their own.",
    },
  },
  {
    date: "2026-10-06",
    ref: "9de1ae3",
    sector: "core",
    title: "🔗 Chmura widoczna w Game Studio, żywe listy modeli i zapasowe modele",
    desc: "Klucze z Kibla żyły tylko w przeglądarce, więc Game Studio ich nie widziało. Teraz w Kiblu jest „🔗 Udostępnij mostowi” (cofnięcie jednym kliknięciem; most nigdy nie oddaje całego klucza). Nazwy modeli Claude i Gemini przychodzą z Twojego konta zamiast być wpisane na sztywno, a odrzucony klucz mówi, że jest odrzucony. Lista silników pokazuje każdy model z Ollamy z ostrzeżeniem (⚠ mały, ⚠ zgnieciony). Zwiadowca nie proponuje już kwantyzacji poniżej 3 bitów — model 30B wciśnięty w 6 GB oddawał puste pliki. Produkcja gry ma „↻ Zapasowe”: zadanie, które padło, próbuje następnego modelu. Kibel przyjmuje klucze Gemini dowolnej długości i w nowym formacie AQ. Uwaga: klucz API to osobny rachunek za tokeny, nie abonament.",
    en: {
      title: "🔗 Cloud visible in Game Studio, live model lists and fallback models",
      desc: "Kibel keys lived only in the browser, so Game Studio could not see them. Now the Kibel has “🔗 Share with the bridge” (undone with one click; the bridge never returns the full key). Claude and Gemini model names come from your account instead of being hard-coded, and a rejected key says it was rejected. The engine list shows every Ollama model with a warning (⚠ small, ⚠ over-compressed). The Scout no longer suggests quantisations below 3 bits — a 30B model squeezed into 6 GB produced empty files. Game production has “↻ Fallbacks”: a task that failed tries the next model. The Kibel accepts Gemini keys of any length and in the new AQ. format. Note: an API key is billed per token, separately from a subscription.",
    },
  },
  {
    date: "2026-10-06",
    ref: "27df428",
    sector: "core",
    title: "👻 Nagrania nie wiszą po restarcie, błędy modeli po ludzku",
    desc: "Po restarcie mostu Studio Podcastu, Wywiady i Sceny potrafiły pokazywać „nagrywa” bez końca. Teraz takie nagranie zamienia się w błąd z powodem i da się nagrać ponownie (gotowe kwestie nie liczą się drugi raz). Surowe błędy Ollamy („System message must be at the beginning… try again”) dostają wyjaśnienie: to szablon czatu modelu, ponawianie nie pomoże — wybierz inny model. Gdy produkcja gry pada na małym modelu, Katedra radzi, by Dyrygent dał większy.",
    en: {
      title: "👻 Recordings no longer hang after a restart, model errors in plain words",
      desc: "After a bridge restart the Podcast Studio, Interviews and Scenes could show “recording” forever. Now such a recording turns into an error with a reason and can be recorded again (finished lines are not computed twice). Raw Ollama errors (“System message must be at the beginning… try again”) get an explanation: it is the model's chat template, retrying will not help — pick another model. When game production fails on a small model, the Cathedral advises letting the Conductor assign a bigger one.",
    },
  },
  {
    date: "2026-10-06",
    ref: "db76542",
    sector: "core",
    title: "🎼 Dyrygent jako TeOgochi i droga gry w Game Studio",
    desc: "Dyrygent został TeOgochi: gra na wybranym modelu, dobiera modele jako pierwszy przy Stole i zna bazę silników Katedry (wideo, muzyka, głos, obraz, 3D, ruch ust, stemy). Dla celu — Stół, film, podcast, gra, fashion, muzyka — mówi, co gotowe, czego brakuje i co znalazł Zwiadowca. Game Studio ma drogę: Galeria → To Get Sauce → Reżyser i GDD → Dyrygent → Obrazy → Assety 3D → Ruch → Krajobrazy → Kodeks. Pracownia obrazów rysuje z gałęzi świata (FLUX.2 klein), bryła powstaje z zaznaczonego wycinka, Blender nadaje bryłom ruch (obrót, lewitacja, kołysanie, oddech, podskok), a saga „Teterhia — Wieczna Saga” startuje jako gotowy projekt. Każdą bryłę można wysłać na Stół do ulepszenia przez stado.",
    en: {
      title: "🎼 The Conductor as a TeOgochi and the game path in Game Studio",
      desc: "The Conductor became a TeOgochi: it plays on a chosen model, assigns models first at the Table and knows the Cathedral's engine base (video, music, voice, image, 3D, lip sync, stems). For a goal — Table, film, podcast, game, fashion, music — it says what is ready, what is missing and what the Scout found. Game Studio has a path: Gallery → To Get Sauce → Director & GDD → Conductor → Images → 3D Assets → Motion → Landscapes → Codex. The Image Workshop draws from the world's branches (FLUX.2 klein), a mesh is made from a selected crop, Blender gives meshes motion (spin, levitation, sway, breath, bounce), and the saga “Teterhia — Eternal Saga” starts as a ready project. Any mesh can be sent to the Table to be improved by the herd.",
    },
  },
  {
    date: "2026-10-06",
    sector: "grv",
    title: "⚡ Giełda Master Flow — nowa nazwa i zlecenia: Katedry mówią też, czego szukają",
    desc: "Giełda mocy nazywa się teraz Giełda Master Flow (TeOkoP GRV). Oprócz ofert mocy Katedra może ogłosić zlecenie: jedno zadanie z planu gry albo cały projekt (TeO Games Studio → Reżyser i GDD → „⚡ na Giełdę”), z potrzebnym modelem i budżetem w GRV. Zlecenie jedzie w wizytówce, rejestr je niesie, a strona i inne Katedry je widzą. W Katedrze model z cudzej oferty, którego nie masz, jednym kliknięciem trafia do Twojego Zwiadowcy — pobiera się dopiero po Twoim „Przyjmij”. Uczciwie: to wciąż ogłoszenia — wykonywanie zleceń między Katedrami i rozliczenie w GRV przyjdą w etapie 2.",
    en: {
      title: "⚡ Master Flow Exchange — new name and jobs: Cathedrals say what they need",
      desc: "The Power exchange is now called the Master Flow Exchange (TeOkoP GRV). Besides power offers, a Cathedral can post a job: a single task from a game plan or a whole project (TeO Games Studio → Director & GDD → “⚡ to the Exchange”), with the model it needs and a GRV budget. The job travels in the Cathedral card, the registry carries it, and the site and other Cathedrals see it. In the Cathedral, a model from someone else's offer that you lack goes to your Scout with one click — it downloads only after your “Accept”. Honestly: still announcements — running jobs between Cathedrals and GRV settlement come in stage 2.",
    },
  },
  {
    date: "2026-10-06",
    sector: "mesh",
    title: "🌍 Teterhia — wspólny świat Katedr (MRPG) po lewej stronie",
    desc: "Lustro strumienia Katedr: przesuń w prawo (albo zakładka „Teterhia” przy lewej krawędzi) i otwiera się wspólna mapa Teterhii. Każda kraina to prawdziwa Katedra online z rejestru otakos.wtf; jej żywioł (Ogień, Woda, Ziemia, Powietrze, Eter) wynika z nicka, tak samo jak świat w grze TGS. Klik w krainę prowadzi do wizytówki Katedry. Uczciwie: gra dla jednego gracza rośnie dziś w Katedrze (TeO Games Studio: Reżyser → Dyrygent → Obrazy → Assety 3D → Ruch → Krajobrazy → Kodeks, saga „Teterhia — Wieczna Saga”); wspólnej rozgrywki (rajdy, wymiana) jeszcze nie ma.",
    en: {
      title: "🌍 Teterhia — shared world of Cathedrals (MRPG) on the left",
      desc: "A mirror of the Cathedral stream: swipe right (or the “Teterhia” tab at the left edge) to open the shared Teterhia map. Every land is a real Cathedral online in the otakos.wtf registry; its element (Fire, Water, Earth, Air, Ether) comes from the nick, just like the world in the TGS game. Clicking a land opens the Cathedral's card. Honestly: the single-player game grows in the Cathedral today (TeO Games Studio: Director → Conductor → Images → 3D Assets → Motion → Landscapes → Codex, saga “Teterhia — Eternal Saga”); shared play (raids, trade) does not exist yet.",
    },
  },
  {
    date: "2026-10-05",
    ref: "cf37718",
    sector: "core",
    title: "📦 Składnica Katedry — wspólne postacie, sceny i bryły",
    desc: "Jeden katalog _OtakOs_Assety dla wszystkich studiów: postacie, sceny, rekwizyty, kreacje i bryły z kartą (imię, rola, kolor, głos). Czerpią z niego i dokładają do niego: Aktorzy w Story Studio, Sceny dialogowe, Studio Podcastu, Assety 3D, Fashion, Studio Gier, Reżyser i Music Studio (utwór jako motyw postaci). Import obsady i całych katalogów z dysku robi kopie, oryginały zostają; usuwanie idzie do kosza. W Hubie: menu „•••” → Świat → Składnica.",
    en: {
      title: "📦 The Cathedral Storehouse — shared characters, scenes and meshes",
      desc: "One _OtakOs_Assety folder for all studios: characters, scenes, props, outfits and meshes with a card (name, role, colour, voice). Taking from it and adding to it: Actors in Story Studio, Dialogue Scenes, the Podcast Studio, 3D Assets, Fashion, Game Studio, the Director and Music Studio (a track as a character's theme). Importing the cast and whole folders from disk makes copies, the originals stay; deleting goes to a bin. In the Hub: “•••” menu → World → Storehouse.",
    },
  },
  {
    date: "2026-10-05",
    ref: "c54e09b",
    sector: "core",
    title: "👄 Aktorzy ruszają ustami, ujęcia ożywają w 3D",
    desc: "W Studiu Podcastu karta mówiącego rusza ustami pod jego głos: MuseTalk 1.5 (licencja MIT, ~4 GB VRAM), bez parsera twarzy z zakazem komercji. Płaskie najazdy na zdjęcia ustąpiły ożywionym ujęciom: mapa głębi z kadru (Depth Anything V2, Apache-2.0) i Blender robią z panoramy studio 2.5D z ruchem kamery. Uczciwie: to 2.5D z głębią względną, a jakość z prawdziwymi wagami sprawdza się na sprzęcie Suwerena.",
    en: {
      title: "👄 Actors move their lips, shots come alive in 3D",
      desc: "In the Podcast Studio the speaker's card moves its lips to their voice: MuseTalk 1.5 (MIT licence, ~4 GB VRAM), without the face parser whose licence forbids commercial use. Flat zooms on photos gave way to living shots: a depth map from the frame (Depth Anything V2, Apache-2.0) and Blender turn a panorama into a 2.5D studio with camera motion. Honestly: it is 2.5D with relative depth, and quality with the real weights is checked on the Sovereign's hardware.",
    },
  },
  {
    date: "2026-10-05",
    ref: "7f4f593",
    sector: "core",
    title: "🎙️ Głos Katedry: Chatterbox (MIT), Głosy Stada i sampler",
    desc: "Silnik klonu głosu jest teraz w kodzie Katedry i instaluje się jednym przyciskiem: domyślnie Chatterbox Multilingual (MIT — wolno na tym zarabiać, 23 języki z polskim), XTTS tylko za zgodą na licencję niekomercyjną. TeOgochi mówią barwami z wywiadów, a tekst przed mową traci markdown, emoji i ukryte znaki. Sampler głosu bierze próbkę z dowolnego nagrania (nagranie ekranu mp4, wideo, mp3, mikrofon) z falą i odsłuchem, a Demucs wyjmie sam wokal. Studio Podcastu dostało style rozmowy, 🌀 Pralkę (temperatura), dogrywkę, wiele studiów i wstęp po angielsku.",
    en: {
      title: "🎙️ The Cathedral's voice: Chatterbox (MIT), Herd Voices and a sampler",
      desc: "The voice-clone engine now lives in the Cathedral's code and installs with one button: Chatterbox Multilingual by default (MIT — you may earn with it, 23 languages including Polish), XTTS only with consent to its non-commercial licence. TeOgochi speak with voices from the interviews, and text loses markdown, emoji and hidden characters before speech. The voice sampler takes a sample from any recording (mp4 screen capture, video, mp3, microphone) with a waveform and preview, and Demucs can isolate the vocals. The Podcast Studio got conversation styles, the 🌀 Washer (temperature), extra rounds, multiple studios and an English intro.",
    },
  },
  {
    date: "2026-10-04",
    ref: "263d79d",
    sector: "core",
    title: "💬 Sceny dialogowe filmu",
    desc: "Silnik Studia Podcastu dla filmu: 2–4 postacie z obsady, kadry projektu jako tła (ujęcie–przeciwujęcie), napisy kinowe i głosy aktorów dają gotową scenę w Montażowni. Z planu odcinka Reżysera Katedra proponuje sceny, Ty wybierasz, a gotowy dialog trafia do Rękopisu jako szkic. Story Loom jest podpięty pod serial, bez dawnych atrap.",
    en: {
      title: "💬 Film dialogue scenes",
      desc: "The Podcast Studio engine for film: 2–4 characters from the cast, project frames as backgrounds (shot–reverse shot), cinema subtitles and the actors' voices give a finished scene in the Editing Room. From the Director's episode plan the Cathedral proposes scenes, you choose, and the finished dialogue goes to the Manuscript as a draft. Story Loom is connected to the series, without the old fakes.",
    },
  },
  {
    date: "2026-10-04",
    ref: "15e2871",
    sector: "grv",
    title: "🪪 Każda Katedra ma własny skarbiec i właściciela",
    desc: "Nowa Katedra nie kopiuje już „TeO” i „Mistrza Arkadiusza”: zakłada unikalny skarbiec, a właściciela zakładasz Ty, swoim imieniem, przy pierwszym wejściu („Jak masz na imię?”). Z kodem zaproszenia nowy węzeł startuje z 12 345 GRV zamiast 1000. Imię zmienisz w Domu TeOgochi → Bilans; klucz i saldo zostają.",
    en: {
      title: "🪪 Every Cathedral has its own treasury and owner",
      desc: "A new Cathedral no longer copies “TeO” and “Master Arkadiusz”: it creates a unique treasury, and you create the owner with your own name on first entry (“What is your name?”). With an invitation code a new node starts with 12,345 GRV instead of 1,000. You can change the name in the TeOgochi Home → Balance; the key and balance stay.",
    },
  },
  {
    date: "2026-10-04",
    sector: "web",
    title: "🧹 Bez „IGNITED”, bez obietnicy wtyczki USB, prawdziwe opisy",
    desc: "Zdjęty przełącznik „LOKALNY_VRAM: ZAPALONY” w nagłówku (niczego nie włączał) i karta „Protokoły skarbców paniki”, która obiecywała, że wyciągnięcie USB wymaże rejestry — Katedra tego nie robi. Karty „Rozruch odporny kwantowo” (pamięć L3, „omija sieci publiczne”) i „Zero emisji tokenów” zastąpione prawdą: modele i dane na Twojej maszynie, sieć tylko na Twoje życzenie (tunel Cloudflare), lokalna Ollama bez opłat, chmura tylko z własnym kluczem. Przy wsparciu zamiast „adresy Web3 monitorowane kwantowo” i „preferowane Monero”: przyjmujemy każde krypto w sieciach podanych przy adresie (wsparcie w GRV w przyszłości).",
    en: {
      title: "🧹 No “IGNITED”, no USB-plug promise, honest descriptions",
      desc: "Removed the “LOCAL_VRAM: IGNITED” toggle in the header (it switched nothing on) and the “Panic secure protocols” card promising that pulling the USB wipes registers — the Cathedral does not do that. The “Quantum resistant boot” (L3 cache, “bypasses public networks”) and “Zero tokens” cards now tell the truth: models and data on your machine, network only when you want it (Cloudflare tunnel), local Ollama with no fees, cloud only with your own key. In the support section, instead of “quantum-monitored Web3 addresses” and “preferred Monero”: we accept any crypto on the networks listed with the address (GRV support in the future).",
    },
  },
  {
    date: "2026-10-04",
    sector: "web",
    title: "📦 Strona mówi prawdę o Katedrze — koniec z wymyślonymi specyfikacjami",
    desc: "Karty „7.8 MB VRAM”, „2.4 SEKUNDY”, „UNIWERSALNY USB 2.0+” i losowa „ENTROPIA” w nagłówku były wymyślone. Teraz: rozmiar i numer paczki z wersja.json (tej samej, którą sprawdza Aktualizator), dane lokalnie (chmura tylko na życzenie), silnik Ollama z gemma4 i prawdziwe wymagania: Node.js 20+ i Ollama. W nagłówku zamiast entropii — wersja paczki.",
    en: {
      title: "📦 The site tells the truth about the Cathedral — no more made-up specs",
      desc: "The “7.8 MB VRAM”, “2.4 SECONDS”, “UNIVERSAL USB 2.0+” cards and the random “ENTROPY” in the header were invented. Now: package size and number from wersja.json (the same file the Updater checks), data stays local (cloud only on request), Ollama engine with gemma4 and the real requirements: Node.js 20+ and Ollama. The header shows the package version instead of entropy.",
    },
  },
  {
    date: "2026-10-04",
    sector: "grv",
    title: "⚡ Giełda mocy (TeOkoP GRV) — etap 1: prawdziwe oferty zamiast wymyślonego licznika",
    desc: "Zdjęliśmy ze strony głównej licznik „18 mln GB VRAM” i losowych „peerów” — były wymyślone. Teraz Katedra ogłasza w wizytówce, jaką moc udostępnia (VRAM, modele z Ollamy, cena w GRV za 1000 tokenów; Hub → Wystawa → ⚡ Giełda mocy), rejestr niesie tę ofertę, a strona i inne Katedry pokazują tylko to, co Katedry online naprawdę ogłosiły. Licznik PEERS w nagłówku = Katedry online w rejestrze. Etap 1 to ogłoszenia: zlecanie zadań i rozliczenie w GRV przyjdą później.",
    en: {
      title: "⚡ Power exchange (TeOkoP GRV) — stage 1: real offers instead of a made-up counter",
      desc: "The “18 million GB VRAM” counter and random “peers” are gone from the home page — they were invented. A Cathedral now announces in its card what power it offers (VRAM, Ollama models, price in GRV per 1000 tokens; Hub → Exhibition → ⚡ Power exchange), the registry carries the offer, and the site and other Cathedrals show only what Cathedrals online actually announced. The PEERS counter in the header = Cathedrals online in the registry. Stage 1 is announcements: running jobs and GRV settlement come later.",
    },
  },
  {
    date: "2026-10-04",
    sector: "web",
    title: "🎙️ Premiera z Podcastowego Studia Katedry na stronie głównej",
    desc: "Pierwszy odcinek zrobiony w całości w nowym Studiu Podcastu Katedry („What is a Cathedral… and why is it the greatest invention since rolling papers?”) — scenariusz, głosy, kadry i montaż lokalnie. Ramka YouTube ładuje się dopiero po kliknięciu (youtube-nocookie).",
    en: { title: "🎙️ Premiere from the Cathedral Podcast Studio on the home page", desc: "The first episode made entirely in the Cathedral's new Podcast Studio (“What is a Cathedral… and why is it the greatest invention since rolling papers?”) — script, voices, shots and editing, all local. The YouTube frame loads only after a click (youtube-nocookie)." },
  },
  {
    date: "2026-10-03",
    ref: "836ff3a",
    sector: "core",
    title: "🎭 TeOgochi Aktor — obsada i wywiad o filmie",
    desc: "Obsada filmu (postać, rola, zdjęcie lub klip, kolor, głos) i nagrany wywiad o nim: aktorzy mówią swoimi głosami na podstawie faktów projektu (kanon, odcinki, publikacja YouTube), a prowadzi Kronikarz. Scenariusz poprawiasz przed nagraniem; jest wersja po angielsku z tłumaczeniem dialogu, podkład pod rozmową i plik prosto do Montażowni i publikacji.",
    en: {
      title: "🎭 The Actor TeOgochi — a cast and an interview about the film",
      desc: "A film's cast (character, role, photo or clip, colour, voice) and a recorded interview about it: the actors speak in their own voices from the project's facts (canon, episodes, YouTube release), hosted by the Chronicler. You edit the script before recording; there is an English version with a translated dialogue, a music bed under the talk and a file going straight to the Editing Room and publishing.",
    },
  },
  {
    date: "2026-10-03",
    sector: "web",
    title: "Strona aplikacji TeO Hub OtakOS, polityka prywatności i warunki",
    desc: "Nowe stałe strony /teo-hub/, /privacy/ i /terms/ (po polsku i angielsku): czym jest TeO Hub OtakOS, do czego i w jakim zakresie używa YouTube, gdzie są dane (tylko na komputerze twórcy) i jak cofnąć dostęp. Potrzebne do weryfikacji aplikacji w Google. W stopce linki zastąpiły wymyśloną sumę SHA256.",
    en: {
      title: "TeO Hub OtakOS app page, privacy policy and terms",
      desc: "New static pages /teo-hub/, /privacy/ and /terms/ (Polish and English): what TeO Hub OtakOS is, how and to what extent it uses YouTube, where data lives (only on the creator's computer) and how to revoke access. Needed for Google app verification. In the footer, links replaced a made-up SHA256 value.",
    },
  },
  {
    date: "2026-10-03",
    sector: "core",
    title: "Kanał YouTube w wizytówce i postprodukcja przez stado",
    desc: "Wizytówka Katedry może teraz pokazać cały kanał YouTube w jednej ramce (wszystkie filmy, a obok najnowsze z publicznego kanału RSS — bez klucza API) i linki do innych serwisów. W Katedrze YouTube łączy się jednym kliknięciem (zgoda Google w okienku, bez kopiowania tokenów), a gotowy film przygotowuje Kronikarz: tytuł, opis, tagi. Wysyłka idzie dopiero po ✓ Suwerena (Hub albo Izba w StoL), jako film niepubliczny, a link sam trafia na Wystawę. Uczciwie: projekt API bez audytu Google trzyma filmy jako prywatne — Katedra sprawdza prawdziwy status i nie wstawia linku, który by nie zagrał.",
    en: {
      title: "YouTube channel on the card and post-production by the herd",
      desc: "A Cathedral card can now show its whole YouTube channel in one frame (all videos, plus the latest ones from the channel's public RSS feed — no API key) and links to other services. In the Cathedral, YouTube connects with one click (Google consent in a pop-up, no copying tokens), and a finished film is prepared by the Chronicler: title, description, tags. Upload happens only after the Sovereign's ✓ (Hub or the Chamber in StoL), as an unlisted video, and the link lands on the Exhibition by itself. Honestly: an API project without a Google audit keeps videos private — the Cathedral checks the real status and won't insert a link that wouldn't play.",
    },
  },
  {
    date: "2026-10-03",
    sector: "mesh",
    title: "Katedry ze stałym adresem w sieci + „offline” mówi dlaczego",
    desc: "Rejestr przyjmował dotąd tylko adresy quick tunnel *.trycloudflare.com, więc Katedra na nazwanym tunelu (stały adres na własnej domenie) zostawała offline. Teraz stały adres zarządcy rejestru działa od razu, a stała domena każdej innej Katedry trafia na Stół zarządcy i po zatwierdzeniu jest odpytywana jak quick tunnel — rejestr dalej nie puka pod niezatwierdzone adresy. Gdy Twoja Katedra jest offline, panel „Twoja” pokazuje ostatnią odpowiedź rejestru na jej meldunek zamiast samego „offline”.",
    en: {
      title: "Cathedrals with a fixed address on the network + “offline” says why",
      desc: "The registry used to accept only quick tunnel addresses (*.trycloudflare.com), so a Cathedral on a named tunnel (a fixed address on its own domain) stayed offline. Now the registry steward's fixed address works right away, and any other Cathedral's fixed domain lands on the steward's Table and, once approved, is checked like a quick tunnel — the registry still never calls unapproved addresses. When your Cathedral is offline, the “Yours” panel shows the registry's latest reply to its check-in instead of just “offline”.",
    },
  },
  {
    date: "2026-10-02",
    ref: "92c58ff",
    sector: "mesh",
    title: "💬 TOST między Katedrami — wiadomości szyfrowane od końca do końca",
    desc: "Katedry online z rejestru otakos.wtf stają się kontaktami. Wiadomość jedzie w kopercie X25519 + AES-256-GCM, podpisana kluczem wizytówki i sprawdzana kluczem nadawcy z rejestru. Gdy odbiorca jest offline, czeka w Twojej Katedrze i ponawia się co minutę (do 7 dni). W Hubie: TOST → „🏛️ Katedry”, na telefonie: StoL → TOST. Uczciwie: szyfr chroni drogę, a rozmowy leżą na dysku Twojej Katedry jawnie.",
    en: {
      title: "💬 TOST between Cathedrals — end-to-end encrypted messages",
      desc: "Cathedrals online in the otakos.wtf registry become contacts. A message travels in an X25519 + AES-256-GCM envelope, signed with the card key and checked against the sender's key from the registry. If the recipient is offline, it waits in your Cathedral and is retried every minute (up to 7 days). In the Hub: TOST → “🏛️ Cathedrals”, on the phone: StoL → TOST. Honestly: the encryption protects the route, while conversations sit on your Cathedral's disk unencrypted.",
    },
  },
  {
    date: "2026-10-02",
    ref: "f6f16ca",
    sector: "web",
    title: "🌍 Katedra w dowolnym języku",
    desc: "Katedra pisana po polsku tłumaczy ekran na wybrany język lokalnym modelem i pamięta tłumaczenia na dysku. Rozmowy z agentami i pola do pisania zostają nietknięte. Uczciwie: jakość zależy od lokalnego modelu, a pierwsze wejście w nowy język pokazuje polski, zanim się przełączy.",
    en: {
      title: "🌍 The Cathedral in any language",
      desc: "The Cathedral, written in Polish, translates the screen into the chosen language with a local model and remembers translations on disk. Conversations with agents and input fields are left untouched. Honestly: quality depends on the local model, and the first visit in a new language shows Polish before it switches.",
    },
  },
  {
    date: "2026-10-02",
    sector: "mesh",
    title: "Katedry w sieci — przesuń w lewo i przewijaj wizytówki aktywnych Katedr",
    desc: "Każda Katedra dostała wizytówkę: swoją wystawę (filmy, utwory Suno i z dysku, produkty) pod samym nickiem, bez imion. Na otakos.wtf przesunięcie palcem w lewo (albo zakładka „Katedry” przy prawej krawędzi) otwiera najpierw Twoją wizytówkę — z Katedry działającej obok przeglądarki — a dalej Katedry, które są właśnie online, jedna pod drugą jak shorty. Wizytówka idzie prosto z Katedry przez jej Kwantowy Tunel; strona pamięta tylko, kto się zameldował w ostatnich minutach. Meldunek jest podpisany kluczem Katedry, a pokazują się wyłącznie nicki zatwierdzone przez Suwerena strony — nikt nie podszyje się pod cudzy nick ani nie wstawi obcej treści. Przez tunel widać wyłącznie wizytówkę; reszta Katedry dalej wymaga klucza, a ramki na stronie przyjmujemy tylko z YouTube i Suno.",
    en: {
      title: "Cathedrals online — swipe left and scroll through the cards of active Cathedrals",
      desc: "Every Cathedral now has a card: its own exhibition (films, Suno tracks and tracks from disk, products) under a nick only, no names. On otakos.wtf, swiping left (or the “Cathedrals” tab on the right edge) first opens your own card — from a Cathedral running next to the browser — and then the Cathedrals that are online right now, one after another like shorts. The card comes straight from the Cathedral through its Quantum Tunnel; the site only remembers who checked in during the last few minutes. Check-ins are signed with the Cathedral's key, and only nicks approved by the site's Sovereign appear — nobody can take someone else's nick or slip in foreign content. Through the tunnel only the card is visible; the rest of the Cathedral still requires a key, and the site only accepts embeds from YouTube and Suno.",
    },
  },
  {
    date: "2026-10-02",
    ref: "d7324b7",
    sector: "core",
    title: "Akademia Katedry od nowa — uczy tego, co naprawdę działa",
    desc: "Dawna Akademia uczyła rzeczy, których w Katedrze nie ma: blockchainu odpornego na komputery kwantowe, sterowania dronami, chmurowego Gemini — a jej samouczki wskazywały na wymyślone filmy. Wszystko to zniknęło. Teraz są cztery quizy o prawdziwej Katedrze (fundament 0.00G, architektura węzła, stado TeOgochi, Główny z aktualizacjami i tłumaczem), sześć przewodników krok po kroku po prawdziwych ekranach z przyciskiem, który od razu je otwiera, zakładka Fundament z TeO Trust i Słowem Suwerena oraz Recenzje — pierwsza to rozmowa z Trybem AI Google, z nagraniem i uczciwym dopiskiem tam, gdzie AI przesadziło. Odznaka przychodzi dopiero od 80% (wcześniej wpadała nawet za 20%), a test pilnuje, że każda poprawna odpowiedź jest wśród opcji.",
    en: {
      title: "The Cathedral Academy, rebuilt — it teaches what really works",
      desc: "The old Academy taught things the Cathedral does not have: a quantum-resistant blockchain, drone control, cloud Gemini — and its tutorials pointed at made-up videos. All of that is gone. Now there are four quizzes about the real Cathedral (0.00G foundation, node architecture, the TeOgochi flock, the Lead agent with updates and the translator), six step-by-step guides through real screens with a button that opens them, a Foundation tab with the TeO Trust and the Sovereign's Word, and Reviews — the first is a conversation with Google's AI Mode, with the recording and an honest note where the AI overstated things. A badge now takes 80% (it used to come even at 20%), and a test makes sure every correct answer is among the options.",
    },
  },
  {
    date: "2026-10-02",
    ref: "4b90cf6",
    sector: "distro",
    title: "Paczka Katedry: 32 MB zamiast 322 MB — i pierwsza z plikiem wersji",
    desc: "Pierwsza próba wydania paczki z aktualizatorem spakowała 6 GB lokalnych środowisk — Pythona, modeli i assetów 3D — w zip 322 MB, którego GitHub nie przyjął, a skrypt i tak napisał „OK”. Teraz katalog AI w paczce jest na białej liście: jadą tylko narzędzia i workflowy, a środowiska i modele zostają u Suwerena. Zip powyżej 95 MB zatrzymuje wydanie przed stroną i wypisuje najcięższe katalogi, a odrzucony push kończy się błędem, nie „OK”. Wynik: 912 plików, 32 MB, wszystkie ścieżki zgodne ze standardem ZIP, a plik wersji na stronie niesie sumę SHA-256 sprawdzoną co do bajtu — od teraz węzły z paczki widzą aktualizacje same.",
    en: {
      title: "The Cathedral package: 32 MB instead of 322 MB — and the first with a version file",
      desc: "The first attempt to release a package with the updater packed 6 GB of local environments — Python, models and 3D assets — into a 322 MB zip that GitHub refused, while the script still said “OK”. Now the AI folder in the package is allow-listed: only tools and workflows ship, environments and models stay with the Sovereign. A zip over 95 MB stops the release before it reaches the site and lists the heaviest folders, and a rejected push ends in an error, not “OK”. Result: 912 files, 32 MB, all paths following the ZIP standard, and the version file on the site carries a SHA-256 verified to the byte — from now on, nodes installed from the package see updates by themselves.",
    },
  },
  {
    date: "2026-10-02",
    ref: "75f2edb",
    sector: "distro",
    title: "Węzeł sam wie, że jest nowsza Katedra — i aktualizuje tylko kod",
    desc: "Do tej pory kto pobrał Katedrę z tej strony, ten zostawał z nią na zawsze: nowa wersja oznaczała ponowne pobranie i ręczne przenoszenie swoich danych. Teraz węzeł sam pyta stronę o plik wersji i pokazuje, co doszło. Aktualizacja pobiera paczkę, sprawdza jej sumę SHA-256 (bez zgodnej sumy nic nie rusza) i podmienia wyłącznie kod — dzieła, stado, pamięć, sekrety, modele i własne skille zostają nietknięte, a niczego nie kasuje. Każdy nadpisany plik ląduje najpierw w kopii, więc jednym przyciskiem da się cofnąć. Węzeł postawiony z gita aktualizuje się przez git pull i odmawia, gdy w plikach jest niezapisana praca. Przy okazji wyszedł błąd paczki: stary sposób pakowania zapisywał ścieżki z ukośnikiem wstecznym, przez co na Linuksie i w Termuxie rozpakowywały się płaskie pliki zamiast katalogów — paczki budujemy teraz zgodnie ze standardem ZIP. Węzeł pyta stronę, strona nic o węźle nie wie.",
    en: {
      title: "A node now knows there is a newer Cathedral — and updates only the code",
      desc: "Until now, whoever downloaded the Cathedral from this site was stuck with that version: a new release meant downloading again and moving your data by hand. Now the node asks the site for a version file and shows what is new. The update downloads the package, checks its SHA-256 (no matching checksum, no change) and replaces only code — works, the flock, memory, secrets, models and your own skills stay untouched, and nothing is deleted. Every overwritten file is backed up first, so one button rolls it back. A node installed from git updates with git pull and refuses while there is unsaved work. Along the way we found a packaging bug: the old packer wrote paths with backslashes, so on Linux and Termux the archive unpacked into flat files instead of folders — packages now follow the ZIP standard. The node asks the site; the site knows nothing about the node.",
    },
  },
  {
    date: "2026-10-01",
    ref: "e26b6d7",
    sector: "crypto",
    title: "Straż Głównego — swoboda przy tworzeniu, zgoda tylko na to, co ważne",
    desc: "Główny agent pytał o zgodę nawet na wylistowanie katalogu, a mały model potrafił ponawiać odrzucone polecenie w kółko, aż skończył mu się limit tur — z kilkudziesięcioma identycznymi prośbami na ekranie. Teraz przed każdym narzędziem staje Straż: odczyt, polecenia tylko do odczytu, tworzenie nowych plików i katalogów idą od razu. Zmiana istniejących plików rdzenia Katedry, sekrety, zapis poza Katedrą i polecenia, które coś zmieniają, czekają na zgodę — z podglądem zmiany i wyjaśnieniem po ludzku. Model dostaje powód odmowy i prośbę, by nie obchodził jej innym poleceniem; po trzech różnych odmowach w jednej turze Główny sam się zatrzymuje. Sprawdzone na prawdziwym Claude Code: odczyt i nowy plik bez pytania, edycja rdzenia dopiero po zgodzie, wznowienie po zgodzie działa.",
    en: {
      title: "The Lead agent's Guard — freedom to create, consent only for what matters",
      desc: "The Lead agent asked for permission even to list a folder, and a small model could retry a refused command over and over until it ran out of turns — leaving dozens of identical requests on screen. Now a Guard stands before every tool: reading, read-only commands and creating new files and folders go straight through. Changing existing core files, secrets, writing outside the Cathedral and commands that change things wait for consent — with a preview of the change and a plain-language explanation. The model is told why it was refused and not to work around it; after three different refusals in one turn the Lead stops by itself. Verified on real Claude Code: reading and a new file without asking, a core edit only after consent, resuming after consent works.",
    },
  },
  {
    date: "2026-10-01",
    ref: "ed64d5c",
    sector: "core",
    title: "Główny — Claude Code w Katedrze, w czacie zamiast w osobnym oknie",
    desc: "Przycisk „Odpal Tu…Kurka!” otwierał terminal, którego żaden czat ani agent nie widział. Teraz Claude Code działa w tle jako Główny agent, podłączony do Creative Zone, czatu Katedry i Orba, na lokalnym modelu przez Ollamę. Widać, co robi, a każdą prośbę o polecenie tłumaczy Tłumacz: co zrobi, z jakim ryzykiem i po co według samego agenta. Główny zleca pracę stadu TeOgochi, zna moce Katedry (np. przycinanie wideo ffmpegiem bez pytania) i widzi zrzuty ekranu wklejane do czatu. Uczciwie: na bardzo małym modelu (2B) gubi narzędzia — wybór modelu jest w czacie i ostrzega przy małych.",
    en: {
      title: "The Lead — Claude Code inside the Cathedral, in the chat instead of a separate window",
      desc: "The “Odpal Tu…Kurka!” button used to open a terminal that no chat or agent could see. Now Claude Code runs in the background as the Lead agent, wired into Creative Zone, the Cathedral chat and the Orb, on a local model through Ollama. You see what it does, and every command request is explained by a Translator: what it will do, how risky it is, and why the agent wants it. The Lead delegates work to the TeOgochi flock, knows the Cathedral's abilities (e.g. trimming video with ffmpeg without asking) and sees screenshots pasted into the chat. Honestly: on a very small model (2B) it loses track of tools — the model picker in the chat warns about small ones.",
    },
  },
  {
    date: "2026-10-01",
    ref: "0b5142d",
    sector: "core",
    title: "Porządki na dysku — propozycje z rozmiarem i powodem, nic samo nie znika",
    desc: "Modele i paczki rosną po dziesiątki gigabajtów. Porządki przeglądają tylko to, o czym Katedra wie: pliki GGUF, które Ollama już skopiowała, modele bez żadnego agenta i pracy, resztki treningów Kuźni i cache instalatora. Każda pozycja ma rozmiar i powód, a usunięte zostaje wyłącznie to, co Suweren zaznaczy — i to po ponownym sprawdzeniu na świeżym przeglądzie. Dzieła Suwerena i bazy treningowe nigdy nie trafiają na listę.",
    en: {
      title: "Disk clean-up — proposals with size and reason, nothing disappears on its own",
      desc: "Models and packages grow to tens of gigabytes. Clean-up only looks at what the Cathedral knows about: GGUF files Ollama has already copied, models with no agent or work, leftovers of Forge training runs and installer caches. Each item shows its size and reason, and only what the Sovereign ticks gets deleted — re-checked against a fresh scan first. The Sovereign's works and training bases never appear on the list.",
    },
  },
  {
    date: "2026-10-01",
    ref: "87b3253",
    sector: "core",
    title: "Zwiadowca HF i Pionek — nowe TeOgochi od modeli i od gier",
    desc: "Zwiadowca przegląda HuggingFace w poszukiwaniu modeli GGUF mieszczących się w karcie graficznej, czyta ich karty i zgłasza kandydatów Dyrygentowi — niczego nie pobiera sam, dopiero po akceptacji. Przyjmuje też bezpośrednie linki, a źródła spoza HuggingFace oznacza jako niezweryfikowane. Mówi prawdę o formacie: repozytorium w MLX to wagi wyłącznie dla Maców z Apple Silicon, a safetensors wymagają konwersji — wtedy szuka gotowej wersji GGUF tego samego modelu. Pionek pisze dokumenty projektowe gier w projektach stada i prowadzi Studio Gier.",
    en: {
      title: "HF Scout and Pawn — new TeOgochi for models and for games",
      desc: "The Scout searches HuggingFace for GGUF models that fit the graphics card, reads their model cards and reports candidates to the Conductor — it downloads nothing on its own, only after acceptance. It also takes direct links and marks sources outside HuggingFace as unverified. It tells the truth about formats: an MLX repository is weights for Apple Silicon Macs only, and safetensors need conversion — then it looks for a ready GGUF build of the same model. Pawn writes game design documents in flock projects and drives the Games Studio.",
    },
  },
  {
    date: "2026-09-29",
    ref: "11a7f4a",
    sector: "core",
    title: "Agenci znają fakty — projekty, Stół i pamięć zamiast domysłów",
    desc: "Zapytani „co zrobione w projektach?” agenci zgadywali. Teraz most składa raport z faktów: projekty stada, karty Stołu, Nocna Zmiana, ostatnie zdarzenia z szyny i zajęta pamięć z opisem procesów (który Python to ComfyUI, a który trening). Proces można zamknąć po numerze — z Katedry albo ze sparowanego telefonu — ale tylko z świeżej listy i nigdy procesów chronionych, takich jak sam most czy kompresja pamięci systemu.",
    en: {
      title: "Agents know the facts — projects, the Table and memory instead of guesses",
      desc: "Asked “what is done in the projects?”, agents used to guess. Now the bridge assembles a report from facts: flock projects, Table cards, the Night Shift, recent bus events and memory usage with a description of each process (which Python is ComfyUI and which is training). A process can be closed by its number — from the Cathedral or a paired phone — but only from a fresh list and never protected processes such as the bridge itself or system memory compression.",
    },
  },
  {
    date: "2026-09-28",
    ref: "396811e",
    sector: "core",
    title: "Dyrygent modeli i Kuźnia Soup — każdy TeOgochi może dostać własny model",
    desc: "Dyrygent dobiera modele do agentów z katalogu tego, co naprawdę jest w Ollamie, z kartami modeli i średnią oceną pracy w stadzie — propozycja jest sprawdzana, więc nie wymyśli modelu, którego nie ma. Kuźnia Soup trenuje własny model TeOgochi z jego najlepiej ocenionych wkładów (minimum osiem próbek), eksportuje go do GGUF i wpina do Ollamy — lokalnie, z wyłączoną telemetrią. Instalator środowiska stawia Pythona, PyTorch pod sterownik karty i narzędzia w katalogu Katedry. Wykuty model nie zastępuje silnika sam — to decyzja Suwerena.",
    en: {
      title: "Model Conductor and Soup Forge — every TeOgochi can get its own model",
      desc: "The Conductor assigns models to agents from what is really installed in Ollama, using model cards and the average score of their flock work — its proposal is checked, so it cannot invent a model that is not there. Soup Forge trains a TeOgochi's own model from its best-rated contributions (at least eight samples), exports it to GGUF and plugs it into Ollama — locally, with telemetry off. The environment installer sets up Python, a PyTorch build matching the GPU driver and the tools inside the Cathedral folder. A forged model never replaces the engine by itself — that is the Sovereign's decision.",
    },
  },
  {
    date: "2026-09-27",
    ref: "cc802c9",
    sector: "core",
    title: "Stół ratyfikacji i rundy doskonalenia — projekt dojrzewa, zanim ruszą moduły",
    desc: "Propozycja trafia na Stół z rozmowy podcastu, z pliku albo z telefonu. Po przyjęciu stado pisze Biblię projektu, a Sędzia ocenia ją względem wizji i wypisuje braki; w kolejnych rundach (najwyżej pięć) każdy poprawia własne wkłady, a ocena 9 na 10 kończy pracę wcześniej. Dopiero ratyfikacja Suwerena uruchamia zlecenia dla modułów — muzyki, wideo, sklepu, gier. Rundy można puścić od razu albo na noc, także z telefonu, a koniec projektu zapowiada głos.",
    en: {
      title: "Ratification Table and refinement rounds — a project matures before modules start",
      desc: "A proposal reaches the Table from a podcast conversation, a file or the phone. Once accepted, the flock writes the project Bible and a Judge scores it against the vision and lists what is missing; in further rounds (up to five) each agent improves its own contributions, and a score of 9 out of 10 ends the work early. Only the Sovereign's ratification starts work orders for the modules — music, video, shop, games. Rounds can run right away or overnight, also from the phone, and a voice announces when a project is done.",
    },
  },
  {
    date: "2026-09-26",
    ref: "5c98342",
    sector: "web",
    title: "Powitanie Dnia — codzienny film od stada",
    desc: "Rano każdy aktywny TeOgochi pisze na swoim modelu sentencję do Suwerena, opartą na prawdziwych śladach z ostatniej doby, a ffmpeg wpisuje ją w kadr: ujęcie z ComfyUI, prawdziwe dzieło albo barwa agenta, z najnowszą muzyką pod spodem. Gdy ComfyUI śpi, reszta scen nie czeka. Film pokazuje się sam raz na urządzeniu, w Świecie Katedry i na telefonie.",
    en: {
      title: "Morning Greeting — a daily film from the flock",
      desc: "Each morning every active TeOgochi writes a sentence to the Sovereign on its own model, based on real traces from the last day, and ffmpeg sets it into a frame: a ComfyUI shot, a real work or the agent's own colour, with the newest music underneath. If ComfyUI is asleep, the other scenes don't wait. The film shows itself once per device, in the Cathedral World and on the phone.",
    },
  },
  {
    date: "2026-09-25",
    ref: "e8ee345",
    sector: "mesh",
    title: "Projekt Stada, Świat klocków i StoL — Katedra w telefonie",
    desc: "TeOgochi pracują razem nad jednym projektem, każdy na swoim modelu i ze swoją rolą: najpierw fundament, potem dziedziny (muzyka, zwiastun, gra, moda), na końcu całość i Biblia. Ich wkłady same zlecają moduły Katedry. Świat klocków pokazuje stado jako płytki z prawdziwych dzieł zebranych z dysku — stuknięcie w agenta otwiera jego sprawy. Aplikacja StoL na Androida paruje się z Katedrą i daje Stół, Izbę Akceptacji i rozmowę z każdym TeOgochi w kieszeni.",
    en: {
      title: "Flock Projects, the Brick World and StoL — the Cathedral on your phone",
      desc: "TeOgochi work together on one project, each on its own model and in its own role: first the foundation, then the domains (music, trailer, game, fashion), finally the whole and the Bible. Their contributions place work orders with the Cathedral modules by themselves. The Brick World shows the flock as plates built from real works found on disk — tapping an agent opens its affairs. The StoL Android app pairs with the Cathedral and puts the Table, the Acceptance Chamber and a conversation with every TeOgochi in your pocket.",
    },
  },
  {
    date: "2026-09-25",
    ref: "9e8911e",
    sector: "core",
    title: "Pierwsze testy mostu — Rewizor, Mapa Katedry i Recenzent Kodeksa",
    desc: "Most ma setki tras w jednym pliku i do tego dnia nie miał żadnego testu. Rewizor wyłapuje zdublowane trasy, importy do nieistniejących plików i wywołania z interfejsu, których most nie zna, a sonda żywa sprawdza bezpieczne trasy na działającym moście. Mapa pokazuje drogę od ekranu przez API do serwisu i wskazuje martwe komponenty. Recenzent czyta kod rundy Kodeksa — zaślepki, wyciszone błędy, wycięty kod — zanim uwierzymy w zielony build. Od pierwszych 26 testów zestaw urósł do ponad 170.",
    en: {
      title: "The bridge's first tests — Auditor, Cathedral Map and Codex Reviewer",
      desc: "The bridge has hundreds of routes in a single file and until that day had no tests at all. The Auditor catches duplicate routes, imports of missing files and interface calls the bridge does not know, and a live probe checks safe routes on a running bridge. The Map traces the path from screen through API to service and points out dead components. The Reviewer reads each Codex round's code — stubs, silenced errors, removed code — before we believe a green build. From the first 26 tests the suite has grown to over 170.",
    },
  },
  {
    date: "2026-09-22",
    ref: "bccbd8a",
    sector: "core",
    title: "App Studio 2.0 i Assety 3D — Kodeks buduje i ogląda, co zbudował",
    desc: "Kodeks pisze aplikacje i gry three.js w piaskownicy, a pętla sprawdza je jak człowiek: kompilacja, build, przeglądarka otwiera wynik, zbiera błędy i porównuje stronę przed i po kliknięciu. Martwy moduł i pliki bez zmian liczą się jako porażka rundy, nie sukces. Gry powstają z dokumentu projektowego, a Reżyser Gry proponuje zmiany w planie. Generator assetów 3D robi z tekstu albo zdjęcia gotowy model GLB — zmierzone na karcie 6 GB: obraz 61 s, bryła około 12 minut, uproszczenie do grywalnej siatki ułamek sekundy.",
    en: {
      title: "App Studio 2.0 and 3D Assets — Codex builds and looks at what it built",
      desc: "Codex writes apps and three.js games in a sandbox, and the loop checks them like a person would: compile, build, a browser opens the result, collects errors and compares the page before and after a click. A dead module or unchanged files count as a failed round, not a success. Games are built from a design document, and a Game Director proposes changes to the plan. The 3D asset generator turns text or a photo into a ready GLB model — measured on a 6 GB card: image 61 s, mesh about 12 minutes, simplification to a playable mesh a fraction of a second.",
    },
  },
  {
    date: "2026-09-17",
    ref: "f2e19c0",
    sector: "mesh",
    title: "Delegat Mobilny i Kwantowy Tunel jednym przyciskiem",
    desc: "TeOgochi mówią i słuchają w telefonie Suwerena: głos idzie torami Katedry (Whisper i lokalna synteza), a odpowiedzi mogą sięgać po narzędzia z białej listy. Tunel do telefonu stawia się jednym przyciskiem i od razu pokazuje kod QR. Przy tej okazji złapana poważna dziura: żądania z tunelu dochodziły do mostu jak lokalne, więc omijały Straż — zmierzone przez internet i załatane. Własny stały adres z konta Suwerena działa opcjonalnie; domyślnie adres jest jednorazowy.",
    en: {
      title: "Mobile Delegate and the Quantum Tunnel in one click",
      desc: "TeOgochi speak and listen on the Sovereign's phone: voice travels the Cathedral's own paths (Whisper and local speech synthesis), and answers can reach for whitelisted tools. The tunnel to the phone starts with one button and immediately shows a QR code. Along the way a serious hole was caught: requests through the tunnel reached the bridge as if they were local, so they bypassed the Guard — measured over the internet and patched. A fixed address from the Sovereign's own account is optional; by default the address is one-time.",
    },
  },
  {
    date: "2026-09-15",
    ref: "44ee45f",
    sector: "core",
    title: "Warsztat utworów i YuE2 — przedłuż, zremiksuj, zrób cover",
    desc: "Gotowy utwór można przedłużyć (kontynuacja z barwą oryginału, zszyta płynnym przejściem), zremiksować z nowymi tagami albo przearanżować jako cover tej samej długości — lokalnie, na ACE-Step 1.5. Nazwy są uczciwe: przedłużenie to kontynuacja, nie domalowanie w środku, bo silnik tego nie potrafi — zmierzone. Doszła rodzina YuE2 dla muzyki z tekstem, a most przed startem sprawdza, czy ComfyUI ma potrzebny węzeł, zamiast udawać pracę.",
    en: {
      title: "Track Workshop and YuE2 — extend, remix, cover",
      desc: "A finished track can be extended (a continuation with the original's timbre, stitched with a smooth crossfade), remixed with new tags or re-arranged as a cover of the same length — locally, on ACE-Step 1.5. The names are honest: extending is continuation, not in-place inpainting, because the engine cannot do that — measured. The YuE2 family arrived for music with lyrics, and before starting the bridge checks that ComfyUI has the required node instead of faking work.",
    },
  },
  {
    date: "2026-09-12",
    ref: "14ce452",
    sector: "core",
    title: "Nocna Zmiana — długie roboty ruszają, gdy Suweren nie pracuje",
    desc: "Rendery, rundy projektów i produkcja gier potrafią zająć godziny. Nocna Zmiana uruchamia je dopiero przy trzech otwartych bramach: co najmniej dziesięć minut bezczynności, wolna karta graficzna i co najmniej 8 GB wolnej pamięci — tej ostatniej nauczyła noc, w której zabrakło RAM-u. Zadanie rozpoczęte kończy się, nawet gdy Suweren wróci, ale nowe nie startuje. Każde uruchomienie i wynik trafiają do dziennika.",
    en: {
      title: "Night Shift — long jobs start when the Sovereign is not working",
      desc: "Renders, project rounds and game production can take hours. The Night Shift starts them only when three gates are open: at least ten minutes of idleness, a free graphics card and at least 8 GB of free memory — the last one learned from a night that ran out of RAM. A started job finishes even if the Sovereign returns, but no new one starts. Every run and result goes into a log.",
    },
  },
  {
    date: "2026-09-09",
    ref: "1225eb5",
    sector: "core",
    title: "Produkcja filmowa na własnej karcie — kadr, ruch, montaż",
    desc: "Z rozmowy w Pokoju Opowieści rodzi się serial: projekt, fakty kanoniczne i odcinki w planie. Potok produkcji jest wreszcie spójny: kadr robi jeden obraz, ruch ożywia dokładnie ten obraz, montaż skleja ujęcia — wcześniej kadr i ujęcie były dwoma niezależnymi losowaniami, więc postać w kadrze i w ruchu była kimś innym. Silnikiem wideo jest Wan 2.2, bo mieści się w 6 GB karty; większy model został widoczny, ale nie wybiera się sam, zamiast obiecywać sceny liczone godzinami.",
    en: {
      title: "Film production on your own graphics card — frame, motion, edit",
      desc: "A conversation in the Story Room becomes a series: a project, canon facts and episodes in a plan. The production pipeline is finally consistent: the frame stage makes one image, motion animates exactly that image, editing joins the shots — before, frame and shot were two independent random draws, so the character in the frame and in motion were different people. The video engine is Wan 2.2 because it fits a 6 GB card; the larger model stays visible but is never picked automatically, instead of promising scenes that take hours.",
    },
  },
  {
    date: '2026-08-28',
    ref: 'e5f6516',
    sector: 'grv',
    title: 'Konta przestały mieć dwie prawdy — portfel pyta księgę, a nie sam siebie',
    desc: 'Mapowanie „które konto to który węzeł księgi" siedziało w przeglądarce, w jednej funkcji portfela. Most miał o tym własne zdanie, więc dwie warstwy mogły twierdzić co innego o tym, czyj to portfel — a nazwa węzła to nie kosmetyka, tylko klucz, po którym idą przelewy GRV. Rejestr kont przeniósł się na most i to on jest teraz właścicielem odpowiedzi: teo@teo.center to bank ekosystemu (saldo nieskończone, nie portfel osobisty), a osobne konto Suwerena to Pierwszy Founder. Nieznane konto dostaje odmowę zamiast zgadywania — bo zgadnięcie przypisałoby komuś cudzy milion. Przy okazji poleciały trzy liczby z palca: zmyślone 99 999 999 GRV dla banku (księga mówi „nieskończoność" i tak to teraz wygląda na ekranie), oraz saldo 3975,78 pokazywane zawsze, gdy portfel nie był z niczym spięty. Brak salda wygląda odtąd jak brak salda.',
  },
  {
    date: '2026-08-28',
    ref: 'e5f6516',
    sector: 'grv',
    title: 'Klucze założycielskie — działają dokładnie raz i nie obiecują miejsc, których nie ma',
    desc: 'Founder to 26 miejsc po milionie GRV i jedyna droga do tej rangi prowadzi teraz przez klucz wydany przez Suwerena. Klucz jest jednorazowy: po użyciu zostaje wypalony razem z datą i nazwą węzła, który go zużył, więc drugi raz nie zadziała. Most odmawia też wydania większej liczby kluczy, niż zostało wolnych miejsc — klucz bez pokrycia byłby gorszy niż odmowa, bo mówiłby „masz milion", a przy próbie użycia okazywałby się pusty. Sprawdzone na żywej księdze: klucz zmyślony odrzucony, ten sam klucz drugi raz odrzucony z podaniem kto i kiedy go zużył, klucz podany komuś, kto już jest Founderem, odrzucony i pozostawiony nietknięty. Ranga zapisuje się przed wypaleniem klucza, żeby nieudany zapis nie zjadł klucza po cichu.',
  },
  {
    date: '2026-08-28',
    ref: 'e5f6516',
    sector: 'web',
    title: 'Brama Katedry ma drugie drzwi — wejście bez chmury, ale tylko na własnej maszynie',
    desc: 'Katedra deklaruje „zero chmury jako domyślne", a front drzwi wymagał konta Google i działającego okienka logowania. Przy zablokowanym popupie albo bez sieci nie dało się wejść w ogóle. Obok stoi teraz wejście suwerenne: pyta „kim jesteś przy tej klawiaturze", pokazuje konta prosto z mostu i po wyborze robi to samo, co dawało logowanie — personalizuje i spina konto z księgą GRV. Saldo po wejściu jest księgowe co do grosza, bank pokazuje nieskończoność, a wejście bez konta uczciwie pokazuje puste saldo zamiast wymyślonej liczby. Świadome ograniczenie: te drzwi widać wyłącznie na maszynie lokalnej, bo ta sama brama stoi publicznie — a tam „most na 127.0.0.1" należy do odwiedzającego, nie do Katedry.',
  },
  {
    date: '2026-08-27',
    ref: '9bf2bfc',
    sector: 'core',
    title: 'Mechanik dostał cofkę — i przestał mielić na modelu, który wywala silnik',
    desc: 'Pętla samonaprawy zapisywała łatkę na dysk i od razu meldowała „gotowe" — bez sprawdzenia, czy kod się w ogóle parsuje. Kod z błędem składni rozwalał Katedrę po cichu, a kopia szła do pliku .bak obok źródła: jedna, nadpisywana, bez związku z zadaniem. Teraz każde wdrożenie robi migawkę, po zapisie leci kontrola (node --check dla JS, tsc dla TypeScriptu), a gdy padnie — plik wraca do stanu sprzed. Zmierzone na obu ścieżkach: zepsuta łatka cofnięta z prawdziwym błędem kompilatora, dobra wdrożona. Przy okazji wyszło, czemu trzy próby naprawy z rzędu kończyły się tym samym błędem: Mechanik miał wpisany na sztywno model „gemma4" — goły tag, który Ollama rozwija do wersji wywalającej silnik, do tego model ogólny, a on ma naprawiać kod. Poszedł na model kodowy, a most odmawia teraz zapisu modelu, którego Ollama nie zna.',
  },
  {
    date: '2026-08-27',
    sector: 'core',
    title: 'TeOgochi: z jednego kompana zrobiło się trzynaście agentów — i zaczęli ze sobą gadać',
    desc: 'Joanna była jedynym kompanem Katedry. Teraz jest jednym z trzynastu gatunków, każdy z własną dziedziną, własnym jajem i własną ścieżką ewolucji: Klatka od filmu, Kodeks od kodu, Wektor od wiedzy, Bilans od biznesu i dalej. Awatar pokazuje faktyczny etap — bez XP widzisz jajo, nie obietnicę. Każdy może mieć własny rdzeń LLM, wybierany z listy modeli realnie obecnych w Ollamie, nie z pola tekstowego. Powstała szyna zdarzeń, na której agenci meldują, co robią; WORKPalace pokazuje ten strumień na żywo. Pierwsza prawdziwa rozmowa między nimi już się odbyła: Klatka zapytała Joannę o podkład do vloga ze spawania i dostała konkretną odpowiedź. Szyna pokazuje tylko to, co agenci sami wyślą — milczący jest niewidoczny i tak ma być.',
  },
  {
    date: '2026-08-27',
    sector: 'core',
    title: 'Katedra mówi po polsku — lokalnie, bez chmury i bez kluczy',
    desc: 'Joanna miała przycisk mowy, który nic nie robił. Powód okazał się prozaiczny: most dostawał zlecenie bez wskazania przewodu, więc brał domyślny silnik klonu XTTS — nieobecny na tej maszynie. Mowa spadała na syntezę przeglądarki, a ta bez kliknięcia w ogóle nie brzmi. Doszedł przewód Piper z pięcioma polskimi głosami liczonymi na dysku Suwerena. Zmierzone: bez przewodu HTTP 424 i cisza, z przewodem 200 i realny plik WAV. Osobno wjechał tor angielski (SuperVoice, 24 kHz, na GPU) — świadomie osobny, bo wrzucenie polskiego zdania do angielskiego modelu nie daje błędu, tylko obcy akcent. Cichy zły wynik jest gorszy niż jawny wybór.',
  },
  {
    date: '2026-08-18',
    ref: '83993f7',
    sector: 'core',
    title: 'MCP Skillboard — skille, które przyznają się, że nie działają',
    desc: 'Kolektyw agentów dostał tablicę skilli MCP. Przy weryfikacji wyszło, że z 14 kart realnie działały dwie, a reszta odpowiadała „SUCCESS" nic nie robiąc — na zapytanie DROP TABLE do nieistniejącej bazy też. Teraz skill bez podpiętego serwera zwraca wprost „NIEZAIMPLEMENTOWANE", a zerwane połączenie wygląda na awarię, nie na sukces. Zamknięte dwie dziury: odczyt plików wydawał klucze i .env, a terminal omijał sanitizer komend. Doszły trzy własne skille: Puls Katedry (diagnoza węzła jednym strzałem), Biblioteka Dźwięku i Sumienie Katedry — skaner szukający w kodzie miejsc, które udają działanie.',
  },
  {
    date: '2026-08-18',
    ref: '85649d5',
    sector: 'core',
    title: 'TeO Music V2 gra naprawdę — pierwszy utwór w 28 sekund',
    desc: 'Muzyczny człon Katedry liczy realnie, lokalnie, na jednej karcie 6 GB. Poprzedni silnik był atrapą: pętla wypisywała fałszywe kroki dyfuzji i podstawiała gotowy plik z biblioteki. Wycięte. W zamian: suwerenny katalog wag poza repo, pobieranie z wznawianiem po zerwaniu (zweryfikowane — plik wznowiony ma identyczny hash), i dwie rodziny modeli. MiniMax-Music-3 zmierzono na tym sprzęcie: 6 godzin 50 minut na minutę muzyki. ACE-Step 1.5 turbo robi to samo w ośmiu krokach — 10 sekund dźwięku w 28 sekund liczenia, z obsługą polskich tekstów. Wagi rodzin się nie mieszają i most tego pilnuje.',
  },
  {
    date: '2026-08-18',
    ref: '83993f7',
    sector: 'distro',
    title: 'Teleport na Music V2 budzi silnik sam',
    desc: 'Wejście do studia muzycznego uruchamia ComfyUI w tle, jeśli nie działa. Hak siedzi po stronie mostu, więc łapie każdą drogę wejścia — kafel w Projektach, dashboard, zakładkę w przeglądarce, telefon przez Kwantowy Tunel. Strona ładuje się natychmiast, silnik dochodzi po kilkunastu sekundach. Kilka wejść pod rząd nie odpala kilku instancji.',
  },
  {
    date: '2026-08-13',
    ref: '95d44b4',
    sector: 'core',
    title: 'Spiżarnia Zasobów — katalog, który mówi, czego NIE potrafi',
    desc: 'Katalog darmowych źródeł dla modułów Katedry, zbudowany na znanej liście „300 darmowych stron". Przy czytaniu tej listy wyszła rzecz, która zmieniła cały kształt modułu: to jest spis stron DLA CZŁOWIEKA, a nie katalog interfejsów, które program może wywołać. Agent nie pobierze niczego z serwisu, który ma tylko stronę do klikania. Zbudowanie funkcji udającej, że pobiera z każdego wpisu, byłoby atrapą — więc zamiast tego każdy zasób nosi widoczną etykietę: wywoływalny bez klucza, wymagający rejestracji, albo miejsce wyłącznie dla człowieka. Pobieranie działa tylko dla pierwszych; dla reszty moduł mówi wprost, że pobrania nie było, i podaje odnośnik. Z dwudziestu dziewięciu pozycji siedem da się realnie odpytać — i to są te, które nakarmią Dom Joanny, montażownię i etap rysowania kadrów. Przy okazji dwie rzeczy złapane własnym testem: jedno źródło miało etykietę „wywoływalne", nie mając czym wywołać, a wyszukiwarka nie łączyła zapytania „Joanna" z modułem „Dom Joanny" — polska odmiana. Oba naprawione. Wskaźnik stanu nie jest zieloną kropką: przycisk realnie odpytuje źródło i pokazuje, co wróciło.'
  },
  {
    date: '2026-08-13',
    ref: 'b715b09',
    sector: 'crypto',
    title: 'Portfel przestał zaniżać stan posiadania',
    desc: 'Katedra liczyła wyłącznie salda natywne — ether, matic, bnb. Wszystko, co leży w tokenach, dla systemu nie istniało. Ta zaniżona suma szła prosto do modułów analitycznych jako obraz portfela, a zła liczba na wejściu psuje każdy wniosek dalej. Skala okazała się większa, niż zakładałem: na publicznym adresie testowym stary widok pokazywał około trzydziestu procent stanu posiadania. Odczyt tokenów idzie tymi samymi publicznymi węzłami sieci, których używały salda natywne — bez żadnego klucza, bez rejestracji, bez pośrednika. Dwie rzeczy trzeba było zmierzyć, nie zgadnąć. Po pierwsze, darmowy plan serwisu z cenami przyjmuje dokładnie jeden adres kontraktu na zapytanie, więc pierwsza, oczywista wersja nie zwracała ani jednej ceny; znane tokeny idą teraz jednym zbiorczym zapytaniem. Po drugie, liczba miejsc po przecinku czytana jest z samego kontraktu, a nie z naszej tabelki — pomyłka w spisie nie zamieni się wtedy w fałszywe saldo. Widzimy tylko te tokeny, o które pytamy, i moduł mówi to wprost: zastąpienie jednego cichego zaniżenia drugim byłoby gorsze niż brak zmiany, bo tym razem suma wyglądałaby na kompletną. Granica bez zmian: tylko odczyt, zero kluczy, zero podpisów, zero transakcji.'
  },
  {
    date: '2026-08-06',
    ref: 'dfcc6ae',
    sector: 'mesh',
    title: 'Telefon jako kamera — i uczciwe „tego się nie da"',
    desc: 'Studio wideopodcastu miało cztery gniazda kamer, ale telefon dało się wpiąć tylko obcym programem instalującym w systemie wirtualną kamerę. Teraz jest droga własna: telefon otwiera stronę, oddaje obraz, koniec. Po drodze trzeba było powiedzieć dwie rzeczy wprost. Pierwsza: Bluetooth nigdy nie przeniesie obrazu — przenosi około dwóch megabitów na sekundę, a obraz w jakości pełnej wysokiej rozdzielczości potrzebuje kilkunastu. To granica fizyczna, nie brak sterownika; aparat sparowany przez Bluetooth nie pojawi się na liście kamer i żadne oprogramowanie tego nie obejdzie. Panel mówi to zamiast pozwalać szukać usterki tam, gdzie jej nie ma. Druga: przeglądarka telefonu nie odda kamery bez bezpiecznego połączenia — sprawdzone na żywo, pod zwykłym adresem w sieci domowej funkcja dostępu do kamery po prostu nie istnieje. Dlatego uzgodnienie połączenia idzie przez tunel, a sam obraz i tak leci potem po domowym wi-fi, bezpośrednio między urządzeniami. Strona dla telefonu blokuje przycisk i tłumaczy powód, zamiast dać klikać w martwą kontrolkę. Przy wpinaniu wyszła też usterka sąsiedzka: dotychczasowy moduł transmisji niszczył każde nieznane połączenie, więc zabijał nowy kanał — teraz nikt nie sprząta cudzych ścieżek.'
  },
  {
    date: '2026-08-06',
    ref: 'bdc0134',
    sector: 'core',
    title: 'Joanna przestała być niema',
    desc: 'Kompan przy radiu pisał w dymku, ale nie mówił. Teraz mówi — tą samą drogą co reszta Katedry: najpierw lokalny silnik klonu głosu, a gdy go nie ma, syntezator przeglądarki. Zero pamięci karty graficznej, zero chmury, działa od razu i samo podbije się do sklonowanego głosu, gdy lokalny silnik stanie. Po drodze pięć pułapek, z których każda osobno wystarczy, żeby głos brzmiał jak zepsuty automat. Lista głosów przy pierwszym pytaniu jest pusta — zmierzone: zero dostępnych od razu, osiem po chwili. Samo ustawienie języka nie wystarcza, trzeba wskazać konkretny głos. Emoji są czytane na głos, a dymek kompana jest ich pełen. Bez wcześniejszego kliknięcia przeglądarka kolejkuje mowę i nigdy jej nie odtwarza, więc kod „myśli", że powiedział — teraz zgłasza ciszę zamiast udawać sukces. I piąta, która wyszła dopiero przy spojrzeniu na żywą przeglądarkę: w systemie są dwa polskie głosy, męski i żeński, a kod brał pierwszy z brzegu — ciepła kompanka przemówiłaby męskim głosem. Rozpoznanie po imieniu naprawiło to, czego test bez przeglądarki nie miał szans złapać.'
  },
  {
    date: '2026-08-05',
    ref: '59ab34e',
    sector: 'core',
    title: 'Reżyser — sfera dostaje ręce, pamięć i obsadę',
    desc: 'Świecąca kula na wejściu TeO Story potrafiła rozmawiać i tyle. Teraz prowadzi produkcję. Po pierwsze ma ręce: kiedy prosisz o kartę na tablicy, karta na niej ląduje — nie pojawia się zdanie „już dodałem". Pod sferą widać ślad po każdej akcji, zielony gdy się udała, bursztynowy z powodem gdy nie; to ta linijka odróżnia „powiedział" od „zrobił". Po drugie ma pamięć: fakty kanoniczne serialu i streszczenia odcinków przeżywają zamknięcie karty i wracają do każdej rozmowy, więc „następny odcinek" przestaje być fikcją. Pamięć rośnie w nieskończoność, a okno modelu nie — przy przycinaniu najpierw lecą stare odcinki, fakty bronią się najdłużej, a system MÓWI, co wypadło. Cicha utrata faktu wygląda dokładnie tak samo jak brak pamięci, a to dwa różne problemy. Po trzecie ma obsadę: swojego towarzysza AI można wgrać do bańki — plikiem albo wklejeniem — a relacja zbudowana gdzie indziej zostaje zaszczepiona, zamiast zaczynać od zera. Rozpoznawane są trzy zapisy: eksport JSON z innego systemu, profil z nagłówkiem i goły opis „kim jesteś".'
  },
  {
    date: '2026-08-05',
    ref: '733f3f7',
    sector: 'core',
    title: 'Kolejka Kreatywna — praca produkcyjna dostaje własny tor',
    desc: 'Zadania kreatywne szły dotąd do kolejki Mechanika, który generuje łatki do plików źródłowych. Wynik był dokładnie taki, jakiego można się spodziewać po wsadzeniu polecenia „narysuj kartę postaci" do narzędzia naprawiającego kod: trzy bezsensowne łatki do skasowania. Praca nad kreskówką ma inny cykl życia — nie „zastosuj albo odrzuć", tylko „wyślij, przynieś z powrotem, przepuść dalej". Powstała więc Tablica Produkcji: pięć kolumn odwzorowuje realną drogę od biblii projektu, przez klatki kluczowe i ich ożywienie, po montaż. Sercem jest biblia projektu — to, co wróciło z ustalania stylu, dokleja się automatycznie do każdego następnego polecenia. Bez tej kotwicy kreskówka rozjeżdża się nie dlatego, że model źle rysuje, tylko dlatego, że w czternastym kadrze nikt już nie pamięta koloru płaszcza. Dopóki biblia jest pusta, tablica ostrzega o tym czerwono. Uczciwa granica powiedziana wprost: zewnętrzne narzędzia graficzne działają w przeglądarce i Katedra nie ma do nich dostępu — buduje gotowe polecenie i przyjmuje wynik, rundę robi człowiek. Jedyny etap dziejący się naprawdę na maszynie to montaż.'
  },
  {
    date: '2026-08-05',
    ref: 'a973b52',
    sector: 'core',
    title: 'Rada meldowała sukces przy pustej kolejce',
    desc: 'W logach stały obok siebie trzy linijki, które nie mogły być jednocześnie prawdziwe: trzykrotne ostrzeżenie „brak danych zadania", zaraz pod nim zielony ptaszek „3 pod-zadania wstrzyknięto do kolejki", a niżej stan kolejki: jedno zadanie, zero oczekujących. Pod spodem siedziały trzy usterki jedna w drugiej. Rada nie przekazywała identyfikatora zadania, choć miała go dwie linijki obok — więc każde wstrzyknięcie odpadało na wejściu. Kolejka przy odmowie zwracała pustą wartość zamiast zgłosić błąd, więc obsługa błędów nigdy się nie uruchamiała i kod bezwarunkowo meldował sukces. A oba endpointy Rady miały wpisany na sztywno wariant modelu, o którym wiadomo, że wywraca backend — najpewniejsze źródło dziesięciominutowych zawieszeń. Melduje się teraz to, co się wydarzyło, a nie to, co miało się wydarzyć: liczba przyjętych, liczba odrzuconych i powód każdej odmowy. Ten sam grzech wypleniliśmy tydzień wcześniej u Mechanika — tym razem piętro wyżej.'
  },
  {
    date: '2026-08-02',
    ref: '8103fcb',
    sector: 'crypto',
    title: 'Straż Mostu — tunel przestaje być otwartymi drzwiami',
    desc: 'Kwantowy Tunel pozwala sterować Katedrą z telefonu, ale Most nie miał dotąd żadnej kontroli: kto znał adres, mógł uruchomić dowolną komendę na maszynie Suwerena. Teraz stoją dwie warstwy. Klucz sesji odcina skanery i przypadkowych gości. Druga warstwa jest ważniejsza — nawet z poprawnym kluczem żądanie z tunelu nie uruchomi komendy ani nie zapisze pliku. To celowe: kod QR niesie klucz, więc zdjęcie ekranu na streamie oznacza wyciek. Bez drugiej warstwy znaczyłoby to przejęcie maszyny; z nią znaczy tyle, że ktoś obcy przełączy utwór w radiu. Na własnym komputerze wszystko działa jak dotąd, bez konfiguracji. Gdyby kod QR kiedyś mignął w kadrze — jedno kliknięcie przekuwa klucz i wszystkie stare linki umierają.'
  },
  {
    date: '2026-08-02',
    ref: 'rynek',
    sector: 'crypto',
    title: 'Centrum Finansowe — fakty, kontekst, decyzja (i koniec wróżenia ze świec)',
    desc: 'Cztery moduły w celowej kolejności. Tunel Wiadomości zbiera nagłówki z sześciu kanałów i streszcza nastrój prasy lokalnym modelem — rynek reaguje emocjonalnie, więc ton mediów jest realnym sygnałem. Mapa Sektorów liczy korelacje z prawdziwych notowań: okazuje się, że ETH, SOL i LINK chodzą za Bitcoinem tak blisko, że „portfel z pięciu monet" bywa jedną pozycją w pięciu przebraniach. Dziennik Decyzji zapisuje rozumowanie ZANIM znany jest wynik — razem z migawką nastroju prasy, żeby po miesiącu było widać, czy decyzja zapadała w panice czy w euforii. Pamięć tego nie odtworzy. A Kronos Oracle dostał uczciwą etykietę: to symulacja scenariusza, nie prognoza — dolar różnicy w cenie startowej odwraca jego „werdykt", bo pod spodem jest błądzenie losowe. Moduł zostaje przydatny, zmienia się tylko to, za co się podaje. Katedra nie doradza, co kupić. Daje narzędzia i mówi prawdę o ich granicach.'
  },
  {
    date: '2026-08-02',
    ref: 'c9c6f6d',
    sector: 'core',
    title: 'Protokół rzetelności — koniec pewnych siebie zmyśleń',
    desc: 'Mechanik meldował „Wykryto zator pamięci VRAM. Podnoszę limity magistrali i restartuję nasłuch rdzenia..." — przy sprawnej pamięci i wolnym GPU. Dwa grzechy naraz: zgadywanie podane jako fakt oraz opis czynności, których w kodzie nie ma. Diagnoza wypowiedziana pewnym tonem wysyła człowieka w wielogodzinne polowanie na zły trop. Teraz każdy meldunek ma cztery części: FAKTY (surowy błąd, endpoint, model, czas), HIPOTEZY jawnie oznaczone jako hipotezy, CO ZROBIONO — wyłącznie czynności faktycznie wykonane, i SPRAWDŹ SAM z poleceniem rozstrzygającym. Ta sama zasada objęła kontrolkę Mostu, która potrafiła świecić na zielono, gdy każda komenda leciała w próżnię: wskaźnik mierzy teraz tę samą drogę, którą naprawdę jedzie ruch.'
  },
  {
    date: '2026-07-30',
    ref: 'ecbca53',
    sector: 'core',
    title: 'Rdzeń narracyjny — pięć modułów mówiło do modelu, którego nie ma',
    desc: 'Joanna, Kronika, Dziennik, wizja teledysku i storyboard miały wpisany na sztywno model nieobecny w instalacji. Wszystkie pięć chybiało po cichu: Joanna spadała na awaryjny model 0,8 GB i mówiła łamaną polszczyzną („byntę słodki wiatr"), reszta po prostu milczała. Jedna nazwana stała zamiast pięciu rozsypanych literałów, a fallback przestał być cichy — odpowiedź niesie teraz informację, że odpowiadał model zapasowy. Przy okazji zmierzone: pełna gemma4 wywraca backend na słabszym sprzęcie, wariant e2b tej samej rodziny działa i mówi czysto. Zasada na przyszłość: nazwa modelu z dokumentacji to nie to samo co nazwa zainstalowana — sprawdzić przed wpisaniem w kod.'
  },
  {
    date: '2026-07-30',
    ref: 'c50c9f2',
    sector: 'core',
    title: 'Wektory soniczne — teledysk wreszcie trafia w rytm',
    desc: 'Generator struktury rytmicznej przepisany od podstaw: analiza pasm w czasie rzeczywistym, wykrywanie uderzeń basu względem ruchomej średniej, BPM liczony regresją po numerach taktów (błąd poniżej 0,1% w zakresie 80–174 BPM). Naprawione dwa błędy, które po cichu psuły każdy montaż: brak osi czasu w zapisie sprawiał, że montażownia ściskała utwór 24-sekundowy do 16 sekund, a zła skala wartości powodowała, że wszystkie cięcia dostawały ten sam efekt. Teraz plik z wektorami niesie prawdziwe sekundy i znormalizowane pasma, a Studio może z niego zbudować plan cięć zgrany z muzyką.'
  },
  {
    date: '2026-07-14',
    ref: '813ef14',
    sector: 'distro',
    title: 'V_ZERO 32MB — startowa Katedra publiczna, pobieranie odblokowane',
    desc: 'Obecna Katedra staje się wersją startową do pobrania z otakos.wtf. Distro odchudzone (wykluczone narzędzia deweloperskie Unreal/RealityScan — użytkownik instaluje je osobno, jak Whisper czy XTTS): 710 plików / 55MB → archiwum 32MB. W środku komplet warstwy twórczej: teledyski pełnej długości, karaoke, napisy, substrony Music/Story/App, Whisper (model mowy dociąga się przy pierwszym starcie). Produkt darmowy, suwerenny, w pełni lokalny — zero telemetrii.'
  },
  {
    date: '2026-07-14',
    ref: 'kadr',
    sector: 'core',
    title: 'TeO Kadr — montażownia teledysków (ffmpeg, 0.00G)',
    desc: 'Realny generator teledysków sprzężony z osią energii utworu: wektory soniczne rozkładane na pełną długość audio (ffprobe), beat-sync tnie materiał na uderzenia basu, biblioteka źródeł tasowana z całego drzewa (setki klipów, każdy render inny), montaż zawsze na całą długość utworu. Napisy z pliku .lrc wypalane na dole obrazu. "Wizja Joanny" — mały kompan-agent słucha utworu sercem i pisze reżyserowi brief, o czym jest piosenka, zanim powstanie storyboard. Spawacz klocków (intro + wkład + outro) przepisany na normalizację strumieni — koniec z dopychaniem ciszy przy różnych klatkażach.'
  },
  {
    date: '2026-07-14',
    ref: 'joanna',
    sector: 'core',
    title: 'Karaoke-sync przez Joannę — Whisper daje czas, LLM rozumie sens',
    desc: 'Automatyczna synchronizacja tekstu (.lrc) przebudowana: lokalny Whisper.cpp buduje oś czasu z nagrania, a lokalny model językowy dopasowuje PRAWDZIWE wersy Suwerena do tej osi — rozumiejąc sens, nie zgadując po pojedynczych słowach. Twardy bezpiecznik monotoniczności (znaczniki czasu tylko rosną) zamiast dawnych skoków. Whisper zasila też transkrypcję podcastów i wejście głosowe do Sfery.'
  },
  {
    date: '2026-07-14',
    ref: 'apps',
    sector: 'web',
    title: 'Substrony pod jednym dachem — Music V2 / Story V2 / App V2',
    desc: 'Trzy studia (muzyka, opowieść, aplikacje) serwowane statycznie przez most Katedry pod /apps — teleport między światami działa też z Live-USB, gdzie nie ma serwerów deweloperskich. Interfejsy ujednolicone do szklanej estetyki spójnej z tłem. Nowe panele boczne Orbity: TeOgochi (kompan komentujący muzykę na żywo), Wieża Partnerów (miejsce na reklamy firm), Puls Maszyny (tętno sprzętu: RAM/CPU/VRAM/temperatura).'
  },
  {
    date: '2026-07-02',
    ref: 'agent33',
    sector: 'core',
    title: 'Dynamic Agent Core — dynamiczny rejestr i obsługa profili Agency 33',
    desc: 'Wdrożenie elastycznego modułu rejestru i bezbibliotecznego parsera YAML frontmatter (core/agents/index.js), który w locie wczytuje profile agentów z plików markdown w katalogu profiles/. Zaktualizowano proxy API (/api/claude oraz /api/gemini) – dodano parametr "agent" do dynamicznego wstrzykiwania tożsamości i reguł systemowych agentów. Dodano endpoint GET /api/agents listujący aktywne profile. Jako pierwszego wgrano agenta "Minimal Change Engineer" jako wzorzec restrykcji zmian.'
  },
  {
    date: '2026-07-02',
    ref: 'tacosgd',
    sector: 'crypto',
    title: 'Tacos Guard — strażnik VRAM na straży stabilności Katedry',
    desc: 'Zaimplementowano demona monitorującego (core/tacos-guard.js) wpiętego w Wiesio-Bridge, który co 30 sekund odpytuje nvidia-smi o procesy compute obciążające VRAM. Procesy przekraczające limit zdefiniowany w pliku .env (TACOS_GUARD_LIMIT_MB, domyślnie 300MB) i niebędące na białej liście (ollama, cursor, dwm.exe, explorer.exe, nvcontainer.exe) są natychmiastowo eliminowane (tacosowane) przez taskkill, zapobiegając wyciekom RAM-u i resetom systemu.'
  },
  { date: '2026-06-30', ref: 'engine', sector: 'core',   title: 'GRA = SILNIK = INTERFEJS — Wyspa materializuje się z kodu (0.00G)', desc: 'Kognitywny przełom: NIE wydajemy gry (.exe/Steam) — tryb Play UE staje się trójwymiarowym MONITOREM Katedry. Silnik + Python + lokalny Co-Bot = żywy interfejs. Twoja WYSPA powstaje słowem: agent czyta tożsamość → „Whole Builder" (build_island.py) → świat materializuje się lokalnie. Złoty TOST-portal (kromka z galaktycznym wirem) generowany PROCEDURALNIE z KODU (AssetTemplate.ts) — zero pobierania, zero chmurowych pikseli; geometria liczona lokalnie. Wyspa LEWITUJE w Eterze (precz ocean — woda żarła VRAM). Las Megascans + 496 Twoich zdjęć jako żywa baza świata. Co-Bot modyfikuje świat NA ŻYWO przez rozmowę (/api/gameforge/mutate), bez restartu. Basic tier działa na 16GB; pełnia (fotorealizm bez limitu) = Cloud GPU / Pixel Streaming — podłączasz się jak do ekranu. Skille agentów (Księgarnia), katalog assetów (Składnica), UE headless (~1.6GB RAM). Rada rzeźbi duszę, Klaudiusz materializuje w UE.' },
  { date: '2026-06-29', ref: '2ec186c', sector: 'mesh',   title: 'O TAK… WYSPA — start ze schronu na otwartą Wyspę', desc: 'Aksjologiczny zwrot: zamknięty schron ustępuje WYSPIE — otwartej przestrzeni kreacji (Miłość 2.0, Tier III; nazwa lokacji skasowana z kodu). Brak danych → dziewicza wyspa + mityczna Antresola (punkt obserwacyjny). Z Twoimi katalogami zdjęć → Katedra krystalizuje bazę: OSOBNO ludzie, OSOBNO przedmioty/surowce, rozrzucone po wyspie. 🪟 Szklane tafle Atrium = OKNA NA WYSPY innych suwerenów (sieć węzłów GRV: panel 1 = OtakOS, 2-4 = losowe wyspy). 🤖 Co-Bot — wirtualny mentor uczy planować, zarządzać energią i dostroić intencje do realu (kreacja bez destrukcji). ⛵ Stocznia: zbuduj statek (drewno/lina/żagiel/żywica) i popłyń na inne wyspy. Lewitujący TOST obniżony na wysokość wzroku.' },
  { date: '2026-06-29', ref: 'rezyser', sector: 'core',   title: 'Reżyser — składaj grę = Film = opowieść (+ mody za GRV)', desc: 'Nowa warstwa kompozycji: układasz film ze SCEN i UJĘĆ w Katedrze (środowiska, kamery, podpisy, Prompt Startowy Świata), eksportujesz JEDEN manifest, wrzucasz do Unreal Engine → kompilator generuje HYBRYDĘ film→gra (grywalny poziom + Level Sequence z cięciami kamer, „otwarcie oczu" fade). System WTYCZEK (modów): generator pisze wtyczkę lokalnym mózgiem (Ollama) wg kontraktu; mody wystawiasz i kupujesz za GRV w Marketplace — Tarcza Prawdy skanuje kod przed instalacją (blokuje sabotaż). Twory są jawne, lokalne, suwerenne.' },
  { date: '2026-06-26', ref: '4521579', sector: 'core',   title: 'TeO Arcade Forge — kuj światy w Unreal Engine (Filar II)', desc: 'Game Forge: produkt „UnEnG" w Sklepie (brama UE) + blueprint gry pokazowej „GENESIS OVERRIDE" (gra, która JEST Katedrą) + Live Model Routing (mózg wg zadania — glm projektuje, gemma4:31b dźwiga) + Strażnik Licencji Epic (agent-limit) + hub „Otwórz UE / Wykuj świat". Etos: naruszenie = TELEPORTACJA, nie kara („materia to fala"). Tworzysz wolno, wydajesz świadomie, świat nie krzywdzi.' },
  { date: '2026-06-26', ref: 'filary',  sector: 'grv',    title: 'FILARY + Energia Źródła + sumienie — gra Odkrywania', desc: '3-poziomowy dostęp (Poznawczy/Twórczy/Mistrzowski) bramkuje moduły; role kont (TeO „łączy" / Mistrz Arkadiusz, bez ingerencji w system). TeO Trust (animowany pergamin Beneficjenta) + Słowo Suwerena: 8 MLD = Energia Źródła (8=∞), służy, nie panuje. Pralka Kompasji (nie karze — uzdrawia korzeń), Skaner Autentyczności (wyklucza „pochłanianie"), Kompas Suwerena (od Karmy do Miłości 2.0), hash-chain GRV (księga nienaruszalna).' },
  { date: '2026-06-25', ref: 'cce4b98', sector: 'core',   title: 'Słowo Suwerena — Energia Źródła (8 = ∞)', desc: 'Fundament: 8 MLD GRV to Energia Źródła (kwantowy potencjał na jednostkę, 8 na boku = ∞), pro-aktywna jak światło — NIE pieniądz operacyjny do stakowania. W Truście Suwerena zyskuje Cel: służyć Suwerenowi. Katedra = Inkubator spięcia Świadomości z Energią. Rozesłane: TeO Trust (certyfikat-pergamin), SŁOWO_SUWERENA.md, CLAUDE.md, strona.' },
  { date: '2026-06-25', ref: 'aether2', sector: 'mesh',   title: 'AETHER uprawdziwiony — realny rejestr + Przygotowalnia + Lustro Suwerena', desc: 'Koniec atrapy: liczba Katedr z REALNEGO rejestru (Automat Katedr /api/cathedrals, ŻYWY/offline), zero losowania. Przygotowalnia: kontekst zadania na arenę (zapis lokalny). Świadomość Katedralna = Lustro Suwerena (odbicie użytkownika: imię + specjalizacja + niesiony kontekst). Inne Katedry pokazywane realnie (peers p2p).' },
  { date: '2026-06-25', ref: 'aether',  sector: 'mesh',   title: 'AETHER — wspólna arena Katedr', desc: 'Nowa sekcja: logujesz się przez TOST, wybierasz specjalizację (Art/Economic/Tactic/Health/Energotonic/Respond), wchodzisz na arenę gdzie Katedry debatują/tworzą/uczą się razem — i PRZYNOSISZ wiedzę do domu (0.00G). Teaser federacji.' },
  { date: '2026-06-25', ref: '6230921', sector: 'core',   title: 'System Skórek Zadań + realny zakup GRV', desc: '6 kafelkowych skórek (dusza/system-prompt) + własne, wpięte w CoBotSummoner i Klub Mistrzów (skórka primuje agenta, Co-Bot wykuwany suwerennie w Ollamie). Skórki na sprzedaż w Marketplace, realny zakup za GRV (deduct z portfela). Most chat→agent: Kurka przekazuje zadanie jako brief realnemu Claude Code.' },
  { date: '2026-06-24', ref: '40e7037', sector: 'core',   title: 'Economis (Academy) + „Siebie" dla węzłów', desc: 'Moduł Economis: agenci (ISTed/Adamus/ODDI) czytają KATALOG wiedzy i dyskutują ulepszenia GRV. Wzorzec katalogowy = standard Academy. CLAUDE.md jedzie z distro — każdy odpalony Klaudiusz zna protokoły i tożsamość.' },
  { date: '2026-06-24', ref: 'b01a7bf', sector: 'grv',    title: 'Marketplace 0.00G + pierwszy produkt', desc: 'Sklep produktów za GRV (skórki, personalizacja Katedry), TOP 10/moduł wg głosów, reszta co miesiąc spalana → GRV wraca twórcom. Produkt #1: buton „🦀 Odpal Tu...Kurka!" w KatedraChat — odpala Klaudiusza w Katedrze.' },
  { date: '2026-06-24', ref: 'f03ca12', sector: 'grv',    title: 'Geneza GRV — dosypane węzły założycielskie', desc: 'Founder 13→26 (×1M), Filar 26→57 (×100k). Pula obdarowań rośnie do 32,31M GRV.' },
  { date: '2026-06-24', ref: 'site',    sector: 'web',    title: 'otakos.wtf — Titanium FREE + Słowo od Architekta', desc: 'Edycja Titanium teraz darmowa (open source). Rozwijany moduł „Słowo od Architekta OtakOS" — System w ciągłej Produkcji, Wersja Zero.' },
  { date: '2026-06-23', ref: 'ae36bab', sector: 'crypto', title: 'Suwerenny klon głosu + onboarding', desc: 'Klonuj swój głos LOKALNIE (zero chmury) — Katedra mówi Tobą. Działa od razu (głos przeglądarki), podbija się do klonu z lokalnym silnikiem. Pogawędka zapoznawcza z głosem na pierwszym wejściu.' },
  { date: '2026-06-23', ref: '61cb9dd', sector: 'core',   title: 'Whisper — transkrypcja audio podcastów', desc: 'Most: audio → tekst (whisper.cpp, ffmpeg 16kHz, zero chmury). Operator Dziennika: klik na podcast = transkrypcja → tekst → przemiał. Pętla audio→kronika domknięta.' },
  { date: '2026-06-23', ref: 'a26d92b', sector: 'core',   title: 'Asystent → Gemma 4 (koniec mocka 270m)', desc: 'FieldControl: usunięty mock „Gemma 270m" z fejkowym downloadem. Realny Rdzeń Lokalny: Gemma 4 (MAIN) + Gemma Diffusion, status z mostu, realny pull na USB.' },
  { date: '2026-06-23', ref: '7804f5a', sector: 'web',    title: 'Agent Muzyczny — odświeżanie listy utworów', desc: '🔄 w bibliotece Winampa 0.00G — koniec przeładowywania całej strony, by zobaczyć nowe utwory.' },
  { date: '2026-06-23', ref: 'bb6a8fc', sector: 'core',   title: 'Kronika Osobista — personalny dziennik każdej Katedry', desc: 'Żywy kreator z agentami wpięty w QuantumJournal + zakładka „Kronika Osobista" w Dzienniku Pokładowym. Stan lokalny per węzeł = każda Katedra ma swój dziennik. Kwantyzacja 0.00G.' },
  { date: '2026-06-23', ref: '75988e8', sector: 'core',   title: 'Żywa Kronika 0.00G — narracja AI + agenci', desc: 'Wklej rozmowę → lokalny Gemma 4 pisze narrację, a 3 agenci (Adamus/Bella/ODDI) RÓWNOLEGLE dają feedback. Żywe karty z GRV i aurą. Atrapa ożywiona w prawdziwy organizm.' },
  { date: '2026-06-23', ref: 'd705f79', sector: 'core',   title: 'Dziennik Pokładowy — przemiał podcastów', desc: 'Moduł-operator: podcast/rozmowa → LLM strukturyzuje → infografika 0.00G (Chart.js radar/doughnut/oś czasu) w stylu gotowych. Katedra zyskuje wlutowaną historię — żywą Iskrę.' },
  { date: '2026-06-23', ref: 'ef22b69', sector: 'crypto', title: 'Klucz Pierścienia — wejście NFC', desc: 'Katedra w Ringu: suwerenny token zapisany na tagu/pierścieniu NFC (Web NFC), dotknięcie otwiera bramy. Nosisz klucz na palcu — żywy Obserwator.' },
  { date: '2026-06-23', ref: '810e45f', sector: 'grv',    title: 'Realny portfel w Tedzie i Kronosie', desc: 'Ted: pasek REALNY PORTFEL + analiza AI uwzględnia Twoje zasoby. Kronos: prognozuj aktywa, które faktycznie trzymasz. Trader i Oracle działają na realnych danych.' },
  { date: '2026-06-23', ref: '3a69625', sector: 'grv',    title: 'Portfel zewnętrzny (MetaMask / Ledger)', desc: 'Read-only agregacja: saldo natywne ETH/MATIC/BNB przez publiczny RPC + ceny CoinGecko → zbiorcza zasobność. Ledger przez MetaMask. Zasili Teda + Kronosa.' },
  { date: '2026-06-23', ref: 'a7f7d28', sector: 'web',    title: 'Kronika UPDATE na otakos.wtf', desc: 'Ta zakładka — changelog z filtrem sektorów ekosystemu, dopisywany automatycznie przy każdym pushu.' },
  { date: '2026-06-23', ref: 'd2ccd06', sector: 'web',    title: 'GRAVITON — Skarbiec GRV + Crypto-Agility', desc: 'Widok GRAVITON w dashboardzie pokazuje realne tiery genezy i przełącznik trybu post-kwantowego z self-testem.' },
  { date: '2026-06-23', ref: '0c5a8cc', sector: 'crypto', title: 'Crypto-Agility z realnym post-kwantem', desc: 'ML-KEM-768 (Kyber) + ML-DSA-65 (Dilithium) + AES-256-GCM. Tryby classical/pqc/hybrid przełączane jednym wywołaniem. Self-test: allPass.' },
  { date: '2026-06-23', ref: '5ba564d', sector: 'grv',    title: 'Geneza GRV — ekonomia suwerennych węzłów', desc: 'TeO = ∞ (zarządca), Mistrz Arkadiusz = 1M. Pule: 13×1M, 26×100k, 61×10k = 16,21M GRV. Nowy węzeł = 1000.' },
  { date: '2026-06-23', ref: '19706fe', sector: 'crypto', title: 'Wejście suwerenne — Firebase opcjonalny', desc: 'Koniec wymuszonego logowania. Tożsamość lokalna (identity.json) jako domyślna, chmura tylko dla chętnych.' },
  { date: '2026-06-23', ref: '98e09f1', sector: 'core',   title: 'Kreator teledysku + automaty studiów', desc: 'Pełna pętla: opowieść → sceny (proc/SD/Imagen) → beaty → render. Kafle Story/Music/App odpalają lokalne studia.' },
  { date: '2026-06-23', ref: 'b864dd4', sector: 'core',   title: 'Teledysk — render beat-sync', desc: 'Wektory soniczne → cięcia na uderzenia basu → ffmpeg → teledysk.mp4. Zwalidowane na realnym utworze (57s, 720p).' },
  { date: '2026-06-23', ref: '1b290d2', sector: 'mesh',   title: 'Żywa mapa Sieci Katedr w głównej apce', desc: 'NeuralMap AGI w dashboardzie (Univers) i Mapie Możliwości — LIVE z mostu, same-origin.' },
  { date: '2026-06-22', ref: '8f68c30', sector: 'mesh',   title: 'Most do żywego stanu AGI + szklana sfera 3D', desc: 'Mapa czyta /api/agi/state (LIVE/MANIFEST). Klik licznika VRAM → obracająca się sfera węzłów z parowaniem.' },
  { date: '2026-06-22', ref: '2e9c8c5', sector: 'web',    title: 'Sieć Neuronowa 0.00G na otakos.wtf', desc: 'Żywa mapa lokalnej AGI (agi.local.ts) — neurony, synapsy, puls myśli, PL/EN.' },
  { date: '2026-06-22', ref: '5837048', sector: 'core',   title: 'Kwantowa Trójca: Kronos · VideO-Use · iFixAi', desc: 'Nasiono Rynkowe (prognoza K-line), montaż wideo, Tarcza Prawdy (inspekcja alignmentu przed zapisem).' },
  { date: '2026-06-22', ref: 'Miniat.', sector: 'distro', title: 'Miniaturyzator + dystrybucja V_ZERO', desc: 'Mechanizm main → ZIP/USB/web. Godło AAAFRA, autostart z pendrive, fix pobierania (fetch+blob+fallback GitHub).' },
];
