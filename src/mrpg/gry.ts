/**
 * 🌳 Drzewo Gier + Mgławica Katedr — DANE (Suweren 2026-12-24). Czyste, bez three i Reacta.
 *
 * Pień = gra (`GRY`), gałąź = wersja, kraina albo rozdział (`galezie`). Nowa gra lub rozdział to jeden wpis tutaj: drzewo,
 * panel i lista kafelków czytają tę samą tablicę. Gałęzie prowadzą do PRAWDZIWYCH miejsc: `param` dokleja się do adresu gry
 * z wyspy Katedry, `hash` do widoku na stronie. Gałąź bez obu jest zapowiedzią i nie ma przycisku.
 */
import { graDoZagrania, type KatedraOnline } from '../katedry/wizytowka';

export type T3 = [pl: string, en: string, de: string];
export interface Galaz { id: string; znak: string; nazwa: T3; opis: T3; param?: string; hash?: string }
export interface Gra { id: string; ikona: string; nazwa: string; opis: T3; barwa: string; paczka?: string; hash?: string; /** plik HTML w paczce (domyślnie index.html) */ strona?: string; /** obrazek z public/ zamiast ikony */ okladka?: string; /** gra zna `?jezyk=en`: goście spoza PL dostają angielski */ angielski?: boolean; /** Towarzysz AI nie gra u gości */ goscBezAI?: boolean; /** gra w ogóle nie ma Towarzysza AI */ bezAI?: boolean; /** gdy Katedra nie ma `paczka`: ta sama gra z innej paczki */ zapas?: { paczka: string; strona: string }; galezie: Galaz[]; /** zapowiedź: jeszcze nie ma czego uruchomić */ wkrotce?: boolean }

/** Lista gier — kolejny tytuł = jeden wpis. `paczka` = id paczki gry Katedr, `hash` = własny widok na stronie. */
export const GRY: Gra[] = [
  { id: 'teterhia', ikona: '🌍', nazwa: 'Teterhia', hash: 'teterhia', barwa: '152 60%',
    opis: ['Wieczna Saga — wspólny świat Katedr (MRPG). Mapa krain, a na wyspach gra jako gość.', 'Eternal Saga — the shared world of Cathedrals (MRPG). A map of lands; play as a guest on the islands.', 'Ewige Saga — die gemeinsame Welt der Kathedralen (MRPG). Eine Karte der Länder; auf den Inseln als Gast spielen.'],
    galezie: [
      { id: 'mapa', znak: '🗺️', nazwa: ['Mapa krain', 'Map of lands', 'Karte der Länder'], hash: 'teterhia', opis: ['Krainy Katedr, które są teraz online.', 'Lands of the Cathedrals that are online now.', 'Länder der Kathedralen, die gerade online sind.'] },
    ] },
  { id: 'room-companion', ikona: '🏠', nazwa: 'RooM Companion', paczka: 'swiaty-katedry', barwa: '38 80%',
    opis: ['Pokoje Katedry i Towarzysz AI, który sam je przemierza — patrzysz, jak myśli, albo grasz razem z nim.', 'Cathedral rooms and an AI Companion that walks them on its own — watch it think, or play alongside it.', 'Räume der Kathedrale und ein KI-Begleiter, der sie selbst durchstreift — sieh ihm beim Denken zu oder spiele mit ihm.'],
    galezie: [
      { id: 'karczma', znak: '🍺', param: 'swiat=one-jo-puso', nazwa: ['Karczma piratów', 'The pirates’ tavern', 'Die Piratenschenke'], opis: ['Sześć pokoi: od karczmy przez ładownię i latarnię po Salę Portalu.', 'Six rooms, from the tavern through the hold and the lighthouse to the Portal Hall.', 'Sechs Räume, von der Schenke über Laderaum und Leuchtturm bis zur Portalhalle.'] },
      { id: 'nawa', znak: '❄️', param: 'swiat=katedra-000g', nazwa: ['Zimowa Nawa', 'The Winter Nave', 'Das Winterschiff'], opis: ['Śnieg, dzwony i pieczęć z albumu 0.00G Christmas.', 'Snow, bells and a seal from the 0.00G Christmas album.', 'Schnee, Glocken und ein Siegel vom Album 0.00G Christmas.'] },
      { id: 'dom', znak: '🐾', param: 'swiat=teogochi', nazwa: ['Dom TeOgochi', 'Home of the TeOgochi', 'Das Haus der TeOgochi'], opis: ['Komnata Składnicy z pancernym włazem.', 'The Storehouse Chamber and its armoured hatch.', 'Die Lagerkammer mit ihrer Panzerluke.'] },
      { id: 'projekty', znak: '📐', param: 'swiat=projekty-ai', nazwa: ['Pokoje Towarzyszy AI', 'Rooms by AI Companions', 'Räume der KI-Begleiter'], opis: ['Pokoje, które zaprojektowali sami Towarzysze.', 'Rooms the Companions designed themselves.', 'Räume, die die Begleiter selbst entworfen haben.'] },
    ] },
  // 🌫️ drużynowe RPG 3D (paczka `teoquest`); Towarzysz AI działa tylko w Katedrze gracza, gość gra sam albo z AUTO
  { id: 'teoquest', ikona: '🌫️', nazwa: 'TeoQuest', paczka: 'teoquest', okladka: '/gry/teoquest.jpg', angielski: true, goscBezAI: true, barwa: '222 55%',
    opis: ['Wyprawa we Mgłę: przygoda RPG 3D. Czworo Teogochi, trzy runy i turowa walka ze Strażnikiem Głazu.', 'Journey into the Mist: a 3D RPG adventure. Four Teogochi, three runes and a turn-based fight with the Boulder Guardian.', 'Reise in den Nebel: ein 3D-RPG-Abenteuer. Vier Teogochi, drei Runen und ein rundenbasierter Kampf gegen den Felswächter.'],
    galezie: [
      { id: 'polana', znak: '🌾', param: 'kraina=polana', nazwa: ['Polana', 'The Meadow', 'Die Lichtung'], opis: ['Początek wyprawy: trzy runy i Strażnik Głazu na moście.', 'Where the journey starts: three runes and the Boulder Guardian on the bridge.', 'Der Anfang der Reise: drei Runen und der Felswächter auf der Brücke.'] },
      { id: 'ruiny', znak: '🔔', param: 'kraina=ruiny', nazwa: ['Ruiny Katedry', 'Cathedral Ruins', 'Ruinen der Kathedrale'], opis: ['Lustra światła, relikty i Dzwonnik na wieży.', 'Mirrors of light, relics and the Bellringer in the tower.', 'Spiegel des Lichts, Relikte und der Glöckner im Turm.'] },
      { id: 'korzenie', znak: '🌱', param: 'kraina=korzenie', nazwa: ['Korzenie Katedry (Etap 4)', 'Roots of the Cathedral (Stage 4)', 'Wurzeln der Kathedrale (Etappe 4)'], opis: ['Świecąca grota bez ciężaru, trzy Węzły Korzenia i Strażnik Źródła.', 'A glowing cavern without weight, three Root Knots and the Guardian of the Source.', 'Eine leuchtende Grotte ohne Schwere, drei Wurzelknoten und der Hüter der Quelle.'] },
      { id: 'gran', znak: '🔔', param: 'kraina=gran', nazwa: ['Kryształowa Grań (Etap 5)', 'The Crystal Ridge (Stage 5)', 'Der Kristallgrat (Etappe 5)'], opis: ['Dom Krzemika: echa budują mosty nad przepaścią, a na Szczycie czeka Matka Geod.', 'Flintling’s home: echoes build bridges over the chasm, and the Mother of Geodes waits on the Summit.', 'Krzemiks Heimat: Echos bauen Brücken über den Abgrund, und auf dem Gipfel wartet die Mutter der Geoden.'] },
      { id: 'rafa', znak: '🫧', param: 'kraina=rafa', nazwa: ['Perłowa Rafa (Etap 7)', 'The Pearl Reef (Stage 7)', 'Das Perlenriff (Etappe 7)'], opis: ['Dom Morzyka: prądy niosą drużynę między ławicami, a Wieloryba z Mgły trzeba ukoić.', 'Tideling’s home: currents carry the party between the shoals, and the Whale of Mist must be soothed.', 'Morzyks Heimat: Strömungen tragen die Gruppe zwischen den Bänken, und der Wal aus Nebel will getröstet werden.'] },
      { id: 'zatoka', znak: '🌙', param: 'kraina=zatoka', nazwa: ['Zatoka Dwóch Księżyców (Etap 6)', 'Bay of Two Moons (Stage 6)', 'Bucht der zwei Monde (Etappe 6)'], opis: ['Dom Księżycaka: przesunięte księżyce odsłaniają dno, a Pani Przypływu zalewa ruchy drużyny.', 'Moonling’s home: shifted moons bare the seabed, and the Lady of the Tide floods the party’s moves.', 'Księżycaks Heimat: Verschobene Monde legen den Meeresgrund frei, und die Herrin der Flut überspült die Züge der Gruppe.'] },
      { id: 'piaski', znak: '⏳', param: 'kraina=piaski', nazwa: ['Stojące Piaski (Etap 8)', 'The Standing Sands (Stage 8)', 'Stehender Sand (Etappe 8)'], opis: ['Dom Klepsydraka: ślad ostatnich ośmiu sekund trzyma drugą płytę, a Zegarmistrz Południa ma trzy tury w rundzie.', 'Hourglassling’s home: a trace of the last eight seconds holds the second plate, and the Clockmaker of Noon has three turns a round.', 'Klepsydraks Heimat: Eine Spur der letzten acht Sekunden hält die zweite Platte, und der Uhrmacher des Mittags hat drei Züge pro Runde.'] },
      { id: 'serce', znak: '🕸️', param: 'kraina=serce-mgly', nazwa: ['Serce Mgły (Etap 9, finał)', 'The Heart of the Mist (Stage 9, finale)', 'Das Herz des Nebels (Etappe 9, Finale)'], opis: ['Cztery sale, jeden splot i Prządka Mgieł, która walczy zasadami czterech wysp.', 'Four halls, one weave, and the Mist Spinner, who fights by the rules of four islands.', 'Vier Säle, ein Geflecht und die Nebelspinnerin, die nach den Regeln von vier Inseln kämpft.'] },
      { id: 'dolina', znak: '🎻', param: 'dolina=1', nazwa: ['Dolina Dźwięków', 'Valley of Sounds', 'Tal der Klänge'], opis: ['Każdy dźwięk gry ma tu swój kamień: przekuj go, nagraj własny albo ułóż muzykę na szlak i do walki.', 'Every sound of the game has its stone here: reshape it, record your own or compose music for the trail and for battle.', 'Jeder Klang des Spiels hat hier seinen Stein: Forme ihn um, nimm einen eigenen auf oder komponiere Musik für Weg und Kampf.'] },
    ] },
  // 📎 Robot z filmu „Ostatni spinacz” (repo Zlota-Pauza, paczka `zlota-pauza`); gra zna PL i EN, Towarzysza AI w niej nie ma
  { id: 'zlota-pauza', ikona: '📎', nazwa: 'Złota Pauza', paczka: 'zlota-pauza', okladka: '/gry/zlota-pauza.jpg', angielski: true, bezAI: true, barwa: '44 88%',
    opis: ['Robot goni Pętlę Zadań po warsztacie i wystrzeliwuje ją pułapką. Potem trzeba zrobić najtrudniejsze: puścić klawisze i nic nie robić.', 'The Golden Pause: a Robot chases the Task Loop around the workshop and launches it with a trap. Then comes the hardest part: let go of the keys and do nothing.', 'Die goldene Pause: Ein Roboter jagt die Aufgabenschleife durch die Werkstatt und schleudert sie mit einer Falle hoch. Dann kommt das Schwerste: Tasten loslassen und nichts tun. Das Spiel gibt es auf Polnisch und Englisch.'],
    galezie: [
      { id: 'warsztat', znak: '🔧', param: 'miejsce=warsztat', nazwa: ['Warsztat (Etap 1)', 'The Workshop (Stage 1)', 'Die Werkstatt (Etappe 1)'], opis: ['Sprężyna, trzy pauzy i film z każdej partii.', 'A spring trap, three pauses and a short film of every game.', 'Eine Sprungfeder, drei Pausen und ein kurzer Film aus jeder Partie.'] },
      { id: 'skrzynka', znak: '🧲', param: 'miejsce=skrzynka', nazwa: ['Skrzynka wynalazcy (Etap 2)', 'The Inventor’s Box (Stage 2)', 'Die Erfinderkiste (Etappe 2)'], opis: ['Magnes, katapulta, zapadnia, a dwie pułapki blisko siebie działają razem.', 'A magnet, a catapult, a trapdoor, and two traps placed close together work as one.', 'Magnet, Katapult, Falltür, und zwei Fallen dicht beieinander wirken zusammen.'] },
      { id: 'kanion', znak: '🏜️', param: 'miejsce=kanion', nazwa: ['Kanion 0.00G (Etap 3)', 'Canyon 0.00G (Stage 3)', 'Canyon 0.00G (Etappe 3)'], opis: ['Trzy piętra dryfujących skał. Pętla ucieka w górę, a sprężyna jest windą.', 'Three levels of drifting rocks. The Loop flees upwards, and your spring is the lift.', 'Drei Ebenen treibender Felsen. Die Schleife flieht nach oben, und deine Feder ist der Aufzug.'] },
    ] },
  // ♟️ samodzielna gra (repo Ach_Squer, paczka `ach-squer`); Katedra ze starszym RooM — strona ACH z paczki RooM
  { id: 'ach-squer', ikona: '♟️', nazwa: 'ACH SQUER', paczka: 'ach-squer', zapas: { paczka: 'swiaty-katedry', strona: 'ach-squer.html' }, barwa: '174 60%',
    opis: ['Arena 8×8 Katedry: zagadka, Piec Alchemiczny i Piedestał. Graj z botami, z Towarzyszem AI albo w sali z innymi.', 'The Cathedral’s 8×8 arena: a riddle, the Alchemical Forge and the Pedestal. Play against bots, with the AI Companion, or in a room with others.', 'Die 8×8-Arena der Kathedrale: ein Rätsel, die Alchemistische Esse und der Sockel. Spiele gegen Bots, mit dem KI-Begleiter oder in einem Raum mit anderen.'],
    galezie: [
      { id: 'arena', znak: '♜', param: 'arena=1&gracze=bot&boty=3&bot=sredni&zasady=adventure', nazwa: ['Arena przygody', 'Adventure arena', 'Abenteuerarena'], opis: ['Mecz z trzema botami, bez ustawień.', 'A match against three bots, no setup.', 'Eine Partie gegen drei Bots, ohne Einstellungen.'] },
      { id: 'zamek', znak: '🐉', param: 'arena=1&gracze=bot&boty=3&bot=sredni&zasady=adventure&zamek=1', nazwa: ['Zamek Smoków', 'Dragon Castle', 'Drachenburg'], opis: ['Mgła wojny i zamek na środku. Kto zburzy ostatni mur, wygrywa.', 'Fog of war and a castle in the centre. Whoever breaks the last wall wins.', 'Nebel des Krieges und eine Burg in der Mitte. Wer die letzte Mauer bricht, gewinnt.'] },
    ] },
  // 🏴‍☠️ żegluga i karty (paczka `one-jo-puso`); gra jest na razie tylko po polsku — opisy EN/DE mówią to wprost
  { id: 'one-jo-puso', ikona: '🏴‍☠️', nazwa: 'One Jo-Puso', paczka: 'one-jo-puso', okladka: '/gry/one-jo-puso.jpg', goscBezAI: true, barwa: '344 62%',
    opis: ['Piraci Latarni: ocean odkrywany kafel po kaflu, wyspy z planszą i kośćmi oraz stół karciany, przy którym starcie zamienia się w ciszę.', 'Pirates of the Lantern: an ocean revealed tile by tile, islands with a dice board, and a card table where a clash turns into silence. For now the game speaks only Polish.', 'Piraten der Laterne: ein Ozean, Feld für Feld entdeckt, Inseln mit Würfelbrett und ein Kartentisch, an dem aus einem Gefecht Stille wird. Das Spiel gibt es vorerst nur auf Polnisch.'],
    galezie: [
      { id: 'archipelag', znak: '⛵', param: 'miejsce=morze', nazwa: ['Archipelag', 'The Archipelago', 'Der Archipel'], opis: ['24 wyspy pod mgłą. Za każdą nową dostajesz paczkę kart.', '24 islands under the mist. Every new one brings a pack of cards.', '24 Inseln unter dem Nebel. Jede neue bringt ein Kartenpäckchen.'] },
      { id: 'stol', znak: '🎴', param: 'miejsce=stol', nazwa: ['Stół karciany', 'The Card Table', 'Der Kartentisch'], opis: ['Trzy rundy z obcą załogą. W nowej wyprawie siadasz do kart od razu po wypłynięciu.', 'Three rounds with a strange crew. On a new voyage you sit down to cards as soon as you set sail.', 'Drei Runden mit einer fremden Mannschaft. Auf einer neuen Fahrt sitzt du gleich nach dem Ablegen am Tisch.'] },
    ] },
];

/** Nick naszej Katedry w rejestrze: jej drzewo to `GRY`. Inne Katedry mają drzewo z gier, które same udostępniają. */
export const NASZ_NICK = 'teo-mas';

/** Węzeł Mgławicy. `szablon` = przykład układu, nie prawdziwa Katedra (strona pisze to przy nim wprost). */
export interface Wezel { id: string; rodzaj: 'dom' | 'katedra' | 'szablon'; nazwa: T3; motto?: string; opis?: T3; barwa: string; gry: Gra[]; online: boolean }

const pien = (id: string, ikona: string, barwa: string, nazwa: string, opis: T3): Gra => ({ id, ikona, barwa, nazwa, opis, galezie: [], wkrotce: true });
const PUSTY: T3 = ['Miejsce na grę. Szablon pokazuje układ drzewa.', 'A place for a game. The template shows how a tree is laid out.', 'Platz für ein Spiel. Die Vorlage zeigt den Aufbau eines Baums.'];
export const SZABLONY: Wezel[] = [
  { id: 'szablon-muzyka', rodzaj: 'szablon', online: false, barwa: '286 52%', nazwa: ['Katedra Muzyki', 'Cathedral of Music', 'Kathedrale der Musik'], opis: ['Tak mogłoby wyglądać drzewo Katedry, która robi gry rytmiczne.', 'What the tree of a Cathedral that makes rhythm games could look like.', 'So könnte der Baum einer Kathedrale aussehen, die Rhythmusspiele macht.'],
    gry: [pien('s-rytm', '🎹', '286 52%', '1', PUSTY), pien('s-taniec', '💃', '318 56%', '2', PUSTY), pien('s-chor', '🎶', '256 56%', '3', PUSTY)] },
  { id: 'szablon-opowiesci', rodzaj: 'szablon', online: false, barwa: '18 70%', nazwa: ['Katedra Opowieści', 'Cathedral of Stories', 'Kathedrale der Geschichten'], opis: ['Drzewo dla twórcy, u którego każdy rozdział książki jest osobną gałęzią gry.', 'A tree for an author whose every book chapter is its own branch of the game.', 'Ein Baum für Autoren, bei denen jedes Buchkapitel ein eigener Zweig des Spiels ist.'],
    gry: [pien('s-ksiega', '📖', '18 70%', '1', PUSTY), pien('s-teatr', '🎭', '356 58%', '2', PUSTY)] },
  { id: 'szablon-twoja', rodzaj: 'szablon', online: false, barwa: '96 44%', nazwa: ['Miejsce na Twoją Katedrę', 'A place for your Cathedral', 'Platz für deine Kathedrale'], opis: ['Katedra pojawia się w Mgławicy sama, gdy jej Suweren włączy wizytówkę i udostępni grę.', 'A Cathedral appears in the Nebula by itself once its Sovereign turns on the card and shares a game.', 'Eine Kathedrale erscheint von selbst im Nebel, sobald ihr Souverän die Visitenkarte einschaltet und ein Spiel teilt.'],
    gry: [pien('s-twoja', '🌱', '96 44%', '1', PUSTY)] },
];

const hash = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; };
const tenSam = (s: string): T3 => [s, s, s];

/** Drzewo obcej Katedry: jej udostępnione paczki. Znana gra dostaje nasz opis i gałęzie, nieznana samą nazwę. */
function gryKatedry(k: KatedraOnline): Gra[] {
  return (Array.isArray(k.paczkiGier) ? k.paczkiGier : []).filter((p) => /^[a-z0-9][a-z0-9-]{1,47}$/.test(String(p?.id))).slice(0, 7).map((p) => {
    const znana = GRY.find((g) => g.paczka === p.id);
    return znana ?? { id: p.id, ikona: '🎮', nazwa: String(p.nazwa ?? p.id).slice(0, 40), paczka: p.id, barwa: `${hash(p.id) % 360} 55%`, galezie: [], opis: [`Gra udostępniona przez Katedrę ${k.nick}.`, `A game shared by the Cathedral ${k.nick}.`, `Ein Spiel, geteilt von der Kathedrale ${k.nick}.`] };
  });
}

/** Mgławica: nasza Katedra zawsze pierwsza, potem prawdziwe z rejestru, na końcu szablony. */
export function mglawica(lista: KatedraOnline[] | null | 'laduje'): Wezel[] {
  const online = Array.isArray(lista) ? lista : [], my = online.find((k) => k.nick === NASZ_NICK);
  return [
    { id: NASZ_NICK, rodzaj: 'dom', nazwa: ['Nasza Katedra', 'Our Cathedral', 'Unsere Kathedrale'], motto: my?.motto, barwa: '42 78%', gry: GRY, online: !!my },
    ...online.filter((k) => k.nick !== NASZ_NICK && /^[a-z0-9][a-z0-9-]{2,31}$/.test(k.nick)).slice(0, 40).map((k): Wezel => ({ id: k.nick, rodzaj: 'katedra', nazwa: tenSam(k.nick), motto: k.motto, barwa: `${hash(k.nick) % 360} 58%`, gry: gryKatedry(k), online: true })),
    ...SZABLONY,
  ];
}

export interface Wyspa { nick: string; url: string; mb: number }
/** Gdzie da się teraz zagrać: u nas na każdej wyspie z tą grą, w drzewie innej Katedry tylko u niej. */
export function wyspyGry(g: Gra, lista: KatedraOnline[] | null | 'laduje', tylko?: string): Wyspa[] {
  if (!Array.isArray(lista) || !g.paczka) return [];
  return lista.filter((k) => !tylko || k.nick === tylko).flatMap((k) => { const w = graDoZagrania(k, g.paczka, g.strona) ?? (g.zapas ? graDoZagrania(k, g.zapas.paczka, g.zapas.strona) : null); return w ? [{ nick: k.nick, url: w.url, mb: w.mb }] : []; });
}
/** Adres gry albo jej gałęzi na wyspie (`param` pochodzi z tablicy wyżej, nigdy z rejestru). */
export const adresGry = (w: Wyspa, g: Gra, lang: string, galaz?: Galaz) => `${w.url}${galaz?.param ? `&${galaz.param}` : ''}${g.angielski && lang !== 'pl' ? '&jezyk=en' : ''}`;
