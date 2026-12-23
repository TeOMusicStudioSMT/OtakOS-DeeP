import { tr, type Lang } from '../i18n';
/**
 * 🎮 Menu gier otakos.wtf (Suweren 2026-12-16: „w opcji po lewej… kafelkowe menu wyboru głównych gier: Teterhia,
 * RooM Companion, miejsce pod przyszłe tytuły”). Zakładka przy lewej krawędzi i gest w prawo otwierają TO menu (#gry);
 * kafelek Teterhii prowadzi na dawną mapę (#teterhia — stare linki działają bez zmian).
 *
 * RooM Companion = gra z wyspy Katedry (decyzja Suwerena: „Wyspa Katedry (paczka)”): Katedra online udostępnia paczkę
 * `swiaty-katedry` (Katedra → Marketplace → 🏝️ Gry), a strona składa adres gry z JEJ tunelu (`graDoZagrania`).
 * ACH SQUER tak samo, paczka `ach-squer` (samodzielna gra); Katedra bez niej, ale z nowym RooM — strona ACH z paczki RooM.
 * Żadna Katedra jej nie udostępnia = kafelek mówi to wprost, nie udaje przycisku „Graj”.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { katedryOnline, graDoZagrania, type KatedraOnline } from '../katedry/wizytowka';
import { oznaczGest, gestSwiezy } from './Teterhia';

type T3 = [pl: string, en: string, de: string];
interface Gra { id: string; ikona: string; nazwa: string; opis: T3; barwa: string; paczka?: string; hash?: string; /** plik HTML w paczce (domyślnie index.html) */ strona?: string; /** obrazek z public/ zamiast ikony */ okladka?: string; /** gra zna `?jezyk=en`: goście spoza PL dostają angielski */ angielski?: boolean; /** Towarzysz AI nie gra u gości */ goscBezAI?: boolean; /** gdy Katedra nie ma `paczka`: ta sama gra z innej paczki */ zapas?: { paczka: string; strona: string } }

/** Lista gier — kolejny tytuł = jeden wpis. `paczka` = id paczki gry Katedr, `hash` = własny widok na stronie. */
export const GRY: Gra[] = [
  { id: 'teterhia', ikona: '🌍', nazwa: 'Teterhia', hash: 'teterhia', barwa: '152 60%',
    opis: ['Wieczna Saga — wspólny świat Katedr (MRPG). Mapa krain, a na wyspach gra jako gość.', 'Eternal Saga — the shared world of Cathedrals (MRPG). A map of lands; play as a guest on the islands.', 'Ewige Saga — die gemeinsame Welt der Kathedralen (MRPG). Eine Karte der Länder; auf den Inseln als Gast spielen.'] },
  { id: 'room-companion', ikona: '🏠', nazwa: 'RooM Companion', paczka: 'swiaty-katedry', barwa: '38 80%',
    opis: ['Pokoje Katedry i Towarzysz AI, który sam je przemierza — patrzysz, jak myśli, albo grasz razem z nim.', 'Cathedral rooms and an AI Companion that walks them on its own — watch it think, or play alongside it.', 'Räume der Kathedrale und ein KI-Begleiter, der sie selbst durchstreift — sieh ihm beim Denken zu oder spiele mit ihm.'] },
  // ♟️ samodzielna gra (repo Ach_Squer, paczka `ach-squer`); Katedra ze starszym RooM — strona ACH z paczki RooM
  { id: 'ach-squer', ikona: '♟️', nazwa: 'ACH SQUER', paczka: 'ach-squer', zapas: { paczka: 'swiaty-katedry', strona: 'ach-squer.html' }, barwa: '174 60%',
    opis: ['Arena 8×8 Katedry: zagadka, Piec Alchemiczny i Piedestał. Graj z botami, z Towarzyszem AI albo w sali z innymi.', 'The Cathedral’s 8×8 arena: a riddle, the Alchemical Forge and the Pedestal. Play against bots, with the AI Companion, or in a room with others.', 'Die 8×8-Arena der Kathedrale: ein Rätsel, die Alchemistische Esse und der Sockel. Spiele gegen Bots, mit dem KI-Begleiter oder in einem Raum mit anderen.'] },
  // 🌫️ drużynowe RPG 3D (paczka `teoquest`); Towarzysz AI działa tylko w Katedrze gracza, gość gra sam albo z AUTO
  { id: 'teoquest', ikona: '🌫️', nazwa: 'TeoQuest', paczka: 'teoquest', okladka: '/gry/teoquest.jpg', angielski: true, goscBezAI: true, barwa: '222 55%',
    opis: ['Wyprawa we Mgłę: przygoda RPG 3D. Czworo Teogochi, trzy runy i turowa walka ze Strażnikiem Głazu.', 'Journey into the Mist: a 3D RPG adventure. Four Teogochi, three runes and a turn-based fight with the Boulder Guardian.', 'Reise in den Nebel: ein 3D-RPG-Abenteuer. Vier Teogochi, drei Runen und ein rundenbasierter Kampf gegen den Felswächter.'] },
];

const czyMenu = () => /^#gry(\/|$)/.test(window.location.hash);
const czyGra = () => /^#(gry|teterhia)(\/|$)/.test(window.location.hash);

export const MenuGier: React.FC<{ lang?: Lang }> = ({ lang = 'pl' as Lang }) => {
  const t = (x: T3) => tr(lang, ...x);
  const [otwarte, setOtwarte] = useState(czyMenu);
  const [widac, setWidac] = useState(() => !czyGra());
  const [lista, setLista] = useState<KatedraOnline[] | null | 'laduje'>('laduje');
  const [rozwinieta, setRozwinieta] = useState<string | null>(() => window.location.hash.match(/^#gry\/([a-z0-9-]+)$/)?.[1] ?? null);

  useEffect(() => {
    const zmiana = () => { setOtwarte(czyMenu()); setWidac(!czyGra()); setRozwinieta(window.location.hash.match(/^#gry\/([a-z0-9-]+)$/)?.[1] ?? null); };
    window.addEventListener('hashchange', zmiana);
    return () => window.removeEventListener('hashchange', zmiana);
  }, []);

  const otworz = useCallback(() => { if (!czyMenu()) window.location.hash = 'gry'; }, []);
  const zamknij = useCallback(() => { history.pushState(null, '', window.location.pathname + window.location.search); setOtwarte(false); setWidac(true); }, []);

  useEffect(() => {
    if (!otwarte) return;
    let zyje = true;
    const pobierz = () => katedryOnline().then((l) => { if (zyje) setLista(l); });
    void pobierz();
    const co = setInterval(pobierz, 60_000);
    const stary = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') zamknij(); };
    window.addEventListener('keydown', esc);
    return () => { zyje = false; clearInterval(co); document.body.style.overflow = stary; window.removeEventListener('keydown', esc); };
  }, [otwarte, zamknij]);

  // Gest strony: przesunięcie w PRAWO otwiera menu gier (w lewo — Katedry). W otwartym menu: w lewo wraca.
  useEffect(() => {
    let x0 = 0, y0 = 0, aktywny = false;
    const start = (e: TouchEvent) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; aktywny = true; };
    const koniec = (e: TouchEvent) => {
      if (!aktywny) return; aktywny = false;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) <= 90 || Math.abs(dy) >= 60) return;
      if (!czyGra() && dx > 0 && !/^#katedry/.test(window.location.hash) && !gestSwiezy()) { oznaczGest(); otworz(); }
      else if (czyMenu() && dx < 0) { oznaczGest(); zamknij(); }
    };
    document.addEventListener('touchstart', start, { passive: true });
    document.addEventListener('touchend', koniec, { passive: true });
    return () => { document.removeEventListener('touchstart', start); document.removeEventListener('touchend', koniec); };
  }, [otworz, zamknij]);

  if (!otwarte) {
    if (!widac) return null;
    return (
      <button onClick={otworz} title={tr(lang, 'Gry Katedr — Teterhia, RooM Companion, ACH SQUER, TeoQuest…', 'Cathedral games — Teterhia, RooM Companion, ACH SQUER, TeoQuest…', 'Spiele der Kathedralen — Teterhia, RooM Companion, ACH SQUER, TeoQuest…')}
        className="fixed left-0 top-1/2 z-[60] -translate-y-1/2 rounded-r-xl border border-l-0 border-emerald-400/40 bg-[#06140f]/90 px-1.5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-200 shadow-lg shadow-emerald-900/30 hover:bg-emerald-900/40 [writing-mode:vertical-rl] rotate-180">
        {tr(lang, 'Gry ›', 'Games ›', 'Spiele ›')}
      </button>
    );
  }

  const zPaczka = (gra: Gra) => (Array.isArray(lista) && gra.paczka ? lista.map((k) => ({ k, g: graDoZagrania(k, gra.paczka, gra.strona) ?? (gra.zapas ? graDoZagrania(k, gra.zapas.paczka, gra.zapas.strona) : null) })).filter((x): x is { k: KatedraOnline; g: NonNullable<ReturnType<typeof graDoZagrania>> } => !!x.g) : []);

  return (
    <div className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-[#040807] text-slate-200">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2 font-mono text-[11px]">
        <span className="hidden w-24 sm:block" />
        <div className="mx-auto text-center"><span className="text-emerald-200">🎮 {tr(lang, 'Gry Katedr', 'Cathedral games', 'Spiele der Kathedralen')}</span> <span className="text-slate-500">— otakos.wtf</span></div>
        <button onClick={zamknij} className="shrink-0 text-right text-slate-400 hover:text-white sm:w-24">otakos.wtf →</button>
      </div>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 lg:p-8">
        {GRY.map((g) => {
          const wyspy = zPaczka(g);
          const otwarta = rozwinieta === g.id;
          return (
            <div key={g.id} className="flex flex-col gap-3 rounded-2xl border p-5 shadow-lg" style={{ borderColor: `hsl(${g.barwa} 55% / 0.45)`, background: `linear-gradient(160deg, hsl(${g.barwa} 18% / 0.55), #05100c 70%)` }}>
              {g.okladka ? <img src={g.okladka} alt="" loading="lazy" className="aspect-video w-full rounded-lg object-cover" /> : <div className="text-5xl">{g.ikona}</div>}
              <h3 className="font-mono text-2xl font-black text-white">{g.nazwa}</h3>
              <p className="flex-1 text-sm text-slate-300">{t(g.opis)}</p>
              {g.hash && (
                <a href={`#${g.hash}`} className="rounded-lg border border-emerald-300/60 bg-emerald-700/30 px-3 py-2 text-center text-sm font-bold text-emerald-50 hover:bg-emerald-600/40">
                  {tr(lang, 'Wejdź do świata →', 'Enter the world →', 'Die Welt betreten →')}
                </a>
              )}
              {g.paczka && (
                <>
                  <button onClick={() => { history.replaceState(null, '', otwarta ? '#gry' : `#gry/${g.id}`); setRozwinieta(otwarta ? null : g.id); }}
                    className="rounded-lg border border-amber-300/60 bg-amber-700/25 px-3 py-2 text-center text-sm font-bold text-amber-50 hover:bg-amber-600/35">
                    {lista === 'laduje' ? tr(lang, 'Szukam wysp z tą grą…', 'Looking for islands with this game…', 'Suche Inseln mit diesem Spiel…')
                      : tr(lang, `🏝️ Wyspy z grą: ${wyspy.length}`, `🏝️ Islands with the game: ${wyspy.length}`, `🏝️ Inseln mit dem Spiel: ${wyspy.length}`)} {otwarta ? '▴' : '▾'}
                  </button>
                  {otwarta && (
                    <div className="space-y-2 text-xs">
                      {lista === null && <p className="text-slate-400">{tr(lang, 'Rejestr Katedr jest teraz nieosiągalny. Spróbuj za chwilę.', 'The Cathedral registry is unreachable right now. Try again shortly.', 'Das Kathedralen-Register ist gerade nicht erreichbar. Versuche es gleich noch einmal.')}</p>}
                      {Array.isArray(lista) && !wyspy.length && <p className="text-slate-400">{tr(lang, 'Teraz żadna Katedra online nie udostępnia tej gry. Gra przychodzi z wyspy Katedry, więc gdy któraś będzie online, pojawi się tutaj.', 'No online Cathedral is sharing this game right now. The game comes from a Cathedral’s island, so it appears here once one is online.', 'Gerade teilt keine Kathedrale online dieses Spiel. Das Spiel kommt von der Insel einer Kathedrale und erscheint hier, sobald eine online ist.')}</p>}
                      {wyspy.map(({ k, g: gra }) => (
                        <a key={k.nick} href={g.angielski && lang !== 'pl' ? `${gra.url}&jezyk=en` : gra.url} target="_blank" rel="noopener" className="flex items-center justify-between rounded-lg border border-white/15 px-3 py-2 hover:bg-white/5">
                          <span><b className="font-mono text-white">{k.nick}</b>{k.motto && <span className="text-slate-400"> · „{k.motto}”</span>}</span>
                          <span className="shrink-0 text-amber-200">🎮 {tr(lang, 'Graj', 'Play', 'Spielen')}{gra.mb ? ` · ${gra.mb} MB` : ''}</span>
                        </a>
                      ))}
                      <p className="text-slate-500">{g.goscBezAI ? tr(lang, 'Jako gość, w przeglądarce: gra przychodzi z Katedry jako pliki i liczy się u Ciebie, a postęp zapisuje Twoja przeglądarka. Towarzysz AI działa tylko w grze uruchomionej we własnej Katedrze.', 'As a guest, in the browser: the game comes from the Cathedral as files and runs on your device, and your browser saves your progress. The AI Companion works only in the game started in your own Cathedral.', 'Als Gast, im Browser: Das Spiel kommt als Dateien aus der Kathedrale und läuft auf deinem Gerät, dein Browser speichert den Fortschritt. Der KI-Begleiter spielt nur in deiner eigenen Kathedrale.') : tr(lang, 'Jako gość, w przeglądarce: gra przychodzi z Katedry jako pliki i liczy się u Ciebie. Towarzysz AI myśli modelem, który wybierzesz w jego panelu (Twoja Katedra po sparowaniu albo Twój klucz) — Katedra gospodarza nie użycza swojego.', 'As a guest, in the browser: the game comes from the Cathedral as files and runs on your device. The AI Companion thinks with the model you pick in its panel (your own Cathedral once paired, or your own key) — the host Cathedral does not lend its own.', 'Als Gast, im Browser: Das Spiel kommt als Dateien aus der Kathedrale und läuft auf deinem Gerät. Der KI-Begleiter denkt mit dem Modell, das du in seinem Panel wählst (deine Kathedrale nach dem Koppeln oder dein eigener Schlüssel) — die Gastgeber-Kathedrale verleiht ihres nicht.')}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 p-5 text-center text-slate-500">
          <div className="text-4xl opacity-60">✨</div>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.25em]">{tr(lang, 'Wkrótce', 'Coming soon', 'Demnächst')}</p>
          <p className="text-xs">{tr(lang, 'Miejsce na kolejny tytuł z Game Studio Katedr.', 'A place for the next title from the Cathedrals’ Game Studio.', 'Platz für den nächsten Titel aus dem Game Studio der Kathedralen.')}</p>
        </div>
      </div>
    </div>
  );
};

export default MenuGier;
