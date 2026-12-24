/**
 * 🌳🌌 Drzewo Gier i Mgławica Katedr (Suweren 2026-12-24) — widok #gry. Adresy: #gry (nasze drzewo), #gry/<gra>,
 * #gry/mglawica, #gry/katedra/<nick>[/<gra>]. Scena: drzewoScena.ts, treść: gry.ts. Przyciski i podpisy to zwykły HTML,
 * więc działają z klawiatury i czytnika; bez WebGL MenuGier pokazuje listę kafelków.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { tr, type Lang } from '../i18n';
import type { KatedraOnline } from '../katedry/wizytowka';
import { NASZ_NICK, adresGry, mglawica, wyspyGry, type Gra, type T3, type Wezel } from './gry';
import { utworzScene, type Scena } from './drzewoScena';

interface Miejsce { widok: 'drzewo' | 'mglawica'; wezel: string; gra: string | null }
export function miejsceZAdresu(h: string): Miejsce {
  if (/^#gry\/mglawica$/.test(h)) return { widok: 'mglawica', wezel: NASZ_NICK, gra: null };
  const k = h.match(/^#gry\/katedra\/([a-z0-9-]{3,32})(?:\/([a-z0-9-]+))?$/); if (k) return { widok: 'drzewo', wezel: k[1], gra: k[2] ?? null };
  return { widok: 'drzewo', wezel: NASZ_NICK, gra: h.match(/^#gry\/([a-z0-9-]+)$/)?.[1] ?? null };
}
const adresMiejsca = (m: Miejsce) => (m.widok === 'mglawica' ? '#gry/mglawica' : m.wezel === NASZ_NICK ? `#gry${m.gra ? `/${m.gra}` : ''}` : `#gry/katedra/${m.wezel}${m.gra ? `/${m.gra}` : ''}`);
/** Gry, w które gra model w Biegu Sprawnościowym (services/BiegSprawnosci.js → DYSCYPLINY). */
const BIEGNA = new Set(['one-jo-puso', 'teoquest', 'ach-squer', 'room-companion']);
const PRZYCISK = 'rounded-md px-4 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffcf8a]';

export const DrzewoGier: React.FC<{ lang: Lang; lista: KatedraOnline[] | null | 'laduje'; naBrak3D: () => void }> = ({ lang, lista, naBrak3D }) => {
  const t = (x: T3) => tr(lang, ...x);
  const plotno = useRef<HTMLCanvasElement>(null), rama = useRef<HTMLDivElement>(null), scena = useRef<Scena | null>(null), panelRef = useRef<HTMLElement>(null), refy = useRef(new Map<string, (e: HTMLElement | null) => void>()), etykiety = useRef(new Map<string, HTMLElement>());
  const [m, setM] = useState<Miejsce>(() => miejsceZAdresu(window.location.hash));
  const [wyspa, setWyspa] = useState('');
  const wezly = useMemo(() => mglawica(lista), [lista]);
  const wezel: Wezel = wezly.find((w) => w.id === m.wezel) ?? wezly[0], gra: Gra | null = m.widok === 'drzewo' ? wezel.gry.find((g) => g.id === m.gra) ?? null : null;
  const brakWezla = Array.isArray(lista) && m.wezel !== wezel.id;

  const idz = useCallback((n: Miejsce) => { setM(n); const a = adresMiejsca(n); if (window.location.hash !== a) history.pushState(null, '', a); }, []);
  const idzRef = useRef(idz); idzRef.current = idz;
  useEffect(() => { const f = () => { if (/^#gry(\/|$)/.test(window.location.hash)) setM(miejsceZAdresu(window.location.hash)); }; window.addEventListener('hashchange', f); window.addEventListener('popstate', f); return () => { window.removeEventListener('hashchange', f); window.removeEventListener('popstate', f); }; }, []);

  const dlaSceny = useMemo(() => wezly.map((w) => ({ id: w.id, barwa: w.barwa, szablon: w.rodzaj === 'szablon', online: w.online, pnie: w.gry.map((g) => ({ id: g.id, barwa: g.barwa, znak: g.ikona, okladka: g.okladka, pusta: !!g.wkrotce, galezie: g.galezie.map((x) => ({ id: x.id, znak: x.znak })) })) })), [wezly]);
  useEffect(() => {
    try { scena.current = utworzScene(plotno.current!, { etykiety: etykiety.current, spokojnie: matchMedia('(prefers-reduced-motion: reduce)').matches, naZmiane: (widok, w) => idzRef.current({ widok, wezel: w, gra: null }) }); } catch { naBrak3D(); return; }
    // Przeciąganie drzewa nie może zamykać całego menu gestem strony.
    const el = rama.current!, stop = (e: Event) => e.stopPropagation(); el.addEventListener('touchstart', stop, { passive: true }); el.addEventListener('touchend', stop, { passive: true });
    const utrata = (e: Event) => { e.preventDefault(); naBrak3D(); }, p = plotno.current!; p.addEventListener('webglcontextlost', utrata);
    return () => { el.removeEventListener('touchstart', stop); el.removeEventListener('touchend', stop); p.removeEventListener('webglcontextlost', utrata); scena.current?.sprzatnij(); scena.current = null; };
  }, [naBrak3D]);
  useEffect(() => { scena.current?.ustaw(dlaSceny); scena.current?.idz(m.widok, wezel.id, gra?.id ?? null); }, [dlaSceny, m.widok, wezel.id, gra?.id]);
  // Panel zabiera kawałek ekranu: scena przesuwa środek kadru, żeby gra została na widoku.
  useEffect(() => { const mierz = () => { const p = panelRef.current, r = rama.current; if (!r) return; const bok = r.clientWidth >= 768; scena.current?.miejscePanelu(p && bok ? p.offsetWidth : 0, p && !bok ? p.offsetHeight : 0); }; mierz(); const o = new ResizeObserver(mierz); o.observe(rama.current!); if (panelRef.current) o.observe(panelRef.current); return () => o.disconnect(); }, [gra?.id, m.widok, wezel.id]);
  useEffect(() => { const esc = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; if (m.gra) { e.stopImmediatePropagation(); idz({ ...m, gra: null }); } else if (m.wezel !== NASZ_NICK) { e.stopImmediatePropagation(); idz({ widok: 'drzewo', wezel: NASZ_NICK, gra: null }); } }; window.addEventListener('keydown', esc, true); return () => window.removeEventListener('keydown', esc, true); }, [m, idz]);
  // Stałe funkcje ref: React nie odpina i nie przypina podpisów przy każdym renderze.
  const etykieta = (k: string) => { let f = refy.current.get(k); if (!f) { f = (e) => { if (e) etykiety.current.set(k, e); else etykiety.current.delete(k); }; refy.current.set(k, f); } return f; };

  const wyspy = gra ? wyspyGry(gra, lista, wezel.rodzaj === 'katedra' ? wezel.id : undefined) : [], w = wyspy.find((x) => x.nick === wyspa) ?? wyspy[0];
  const znacznik = 'absolute left-0 top-0 flex max-w-[11rem] flex-col items-center px-2 text-center [visibility:hidden] focus-visible:outline-2 focus-visible:outline-[#ffcf8a] rounded-lg';
  const naGalezi = znacznik.replace('max-w-[11rem]', 'max-w-[6.5rem] md:max-w-[10rem]');
  const Podpis: React.FC<{ glowny: string; maly?: string; duzy?: boolean }> = ({ glowny, maly, duzy }) => (<><span aria-hidden className="block h-[calc(var(--r,30px)*2)] w-[calc(var(--r,30px)*2)]" /><span className={`mt-1 font-semibold leading-tight text-[#f3efe4] [text-shadow:0_1px_3px_#03050f,0_0_10px_#03050f,0_0_18px_#03050f] ${duzy ? 'text-base sm:text-lg' : 'text-xs md:text-sm'}`}>{glowny}</span>{maly && <span className="text-xs leading-tight text-[#aab4d6] [text-shadow:0_1px_3px_#03050f,0_0_10px_#03050f]">{maly}</span>}</>);

  return (
    <div ref={rama} className="relative min-h-0 flex-1 overflow-hidden bg-[#03050f] text-[#e6e9f5]">
      <canvas ref={plotno} className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing" aria-hidden />

      {/* Podpisy przyczepione do sceny */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden [&>button]:pointer-events-auto">
        {m.widok === 'drzewo' && wezel.gry.map((g) => (
          <button key={`${wezel.id}/${g.id}`} ref={etykieta(`g:${g.id}`)} disabled={wezel.rodzaj === 'szablon'} onClick={() => idz({ ...m, wezel: wezel.id, gra: gra?.id === g.id ? null : g.id })} aria-expanded={gra?.id === g.id} className={znacznik}>
            <Podpis duzy glowny={wezel.rodzaj === 'szablon' ? tr(lang, `Gra ${g.nazwa}`, `Game ${g.nazwa}`, `Spiel ${g.nazwa}`) : g.nazwa} maly={wezel.rodzaj === 'szablon' ? tr(lang, 'przykład', 'example', 'Beispiel') : g.wkrotce ? tr(lang, 'powstaje', 'in the making', 'im Entstehen') : undefined} />
          </button>))}
        {gra && wezel.rodzaj !== 'szablon' && [...gra.galezie, null].map((x) => (x
          ? (x.hash || (x.param && w) ? <button key={x.id} ref={etykieta(`v:${gra.id}/${x.id}`)} onClick={() => { if (x.hash) window.location.hash = x.hash; else window.open(adresGry(w!, gra, lang, x), '_blank', 'noopener'); }} title={x.hash ? tr(lang, 'Otwórz', 'Open', 'Öffnen') : tr(lang, 'Graj', 'Play', 'Spielen')} className={naGalezi}><Podpis glowny={t(x.nazwa)} /></button>
            : <div key={x.id} ref={etykieta(`v:${gra.id}/${x.id}`)} className={naGalezi}><Podpis glowny={t(x.nazwa)} /></div>)
          : <div key="wolna" ref={etykieta(`v:${gra.id}/wolna`)} className={naGalezi}><Podpis glowny={tr(lang, 'Wolna gałąź', 'Open branch', 'Freier Zweig')} maly={tr(lang, 'dla innych twórców', 'for other creators', 'für andere Schaffende')} /></div>))}
        {wezly.map((k) => (
          <button key={k.id} ref={etykieta(`k:${k.id}`)} tabIndex={m.widok === 'mglawica' ? 0 : -1} onClick={() => idz({ widok: 'drzewo', wezel: k.id, gra: null })} className={znacznik}>
            <Podpis glowny={t(k.nazwa)} maly={k.rodzaj === 'szablon' ? tr(lang, 'szablon', 'template', 'Vorlage') : k.online ? 'online' : lista === 'laduje' ? undefined : tr(lang, 'śpi', 'asleep', 'schläft')} />
          </button>))}
      </div>

      {/* Gdzie jestem i zmiana skali */}
      <div className={`pointer-events-none absolute left-4 top-4 max-w-[80vw] sm:left-6 sm:max-w-sm ${gra ? 'max-md:hidden' : ''}`}>
        <h2 className="text-xl font-semibold leading-tight sm:text-2xl">{m.widok === 'mglawica' ? tr(lang, 'Mgławica Katedr', 'Nebula of Cathedrals', 'Nebel der Kathedralen') : wezel.rodzaj === 'dom' ? tr(lang, 'Drzewo Gier', 'Tree of Games', 'Baum der Spiele') : t(wezel.nazwa)}</h2>
        <p className="mt-1 text-sm leading-snug text-[#aab4d6]">
          {m.widok === 'mglawica' ? tr(lang, 'Każde światło to Katedra z własnym drzewem gier. Wybierz jedną.', 'Every light is a Cathedral with its own tree of games. Pick one.', 'Jedes Licht ist eine Kathedrale mit ihrem eigenen Spielebaum. Wähle eine.')
            : wezel.rodzaj === 'szablon' ? `${t(wezel.opis!)} ${tr(lang, 'To szablon, nie prawdziwa Katedra.', 'This is a template, not a real Cathedral.', 'Das ist eine Vorlage, keine echte Kathedrale.')}`
              : wezel.motto && wezel.rodzaj === 'katedra' ? `„${wezel.motto}”` : gra ? '' : tr(lang, 'Wybierz grę, a wyrosną jej wersje i rozdziały.', 'Pick a game and its versions and chapters will grow.', 'Wähle ein Spiel, dann wachsen seine Versionen und Kapitel.')}
        </p>
        {brakWezla && <p className="mt-2 text-sm text-[#ffcf8a]">{tr(lang, `Katedra „${m.wezel}” nie jest teraz online, więc widzisz nasze drzewo.`, `The Cathedral “${m.wezel}” is not online right now, so this is our tree.`, `Die Kathedrale „${m.wezel}“ ist gerade nicht online, daher siehst du unseren Baum.`)}</p>}
      </div>
      <div className={`absolute left-4 flex flex-wrap gap-2 sm:left-6 ${gra ? 'top-3 md:bottom-6 md:top-auto' : 'bottom-6'}`}>
        {m.widok === 'drzewo'
          ? <button onClick={() => idz({ widok: 'mglawica', wezel: wezel.id, gra: null })} className={`${PRZYCISK} bg-[#f0b35a] text-[#140d02] hover:bg-[#ffcf8a] ${gra ? 'max-md:hidden' : ''}`}>{tr(lang, 'Oddal do Mgławicy', 'Zoom out to the Nebula', 'Zum Nebel herauszoomen')}</button>
          : <button onClick={() => idz({ widok: 'drzewo', wezel: NASZ_NICK, gra: null })} className={`${PRZYCISK} bg-[#f0b35a] text-[#140d02] hover:bg-[#ffcf8a]`}>{tr(lang, 'Wróć do naszego drzewa', 'Back to our tree', 'Zurück zu unserem Baum')}</button>}
        {m.widok === 'drzewo' && (gra ? <button onClick={() => idz({ ...m, gra: null })} className={`${PRZYCISK} bg-[#141c3b] text-[#e6e9f5] hover:bg-[#1f2a54]`}>{tr(lang, 'Całe drzewo', 'Whole tree', 'Ganzer Baum')}</button>
          : wezel.rodzaj !== 'dom' && <button onClick={() => idz({ widok: 'drzewo', wezel: NASZ_NICK, gra: null })} className={`${PRZYCISK} bg-[#141c3b] text-[#e6e9f5] hover:bg-[#1f2a54]`}>{tr(lang, 'Nasze drzewo', 'Our tree', 'Unser Baum')}</button>)}
      </div>

      {gra && wezel.rodzaj !== 'szablon' && (
        <aside ref={panelRef} aria-label={gra.nazwa} className="absolute inset-x-0 bottom-0 max-h-[42%] overflow-y-auto border-t-2 bg-[#0a1029]/95 px-5 py-4 md:inset-x-auto md:inset-y-0 md:right-0 md:max-h-none md:w-[23rem] md:border-l-2 md:border-t-0 md:px-7 md:py-8" style={{ borderColor: `hsl(${gra.barwa} 60%)` }}>
          <h3 className="text-2xl font-semibold md:text-3xl">{gra.nazwa}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#c3cbe6]">{t(gra.opis)}</p>
          {gra.paczka && !w && <p className="mt-4 text-sm leading-relaxed text-[#ffcf8a]">{lista === 'laduje' ? tr(lang, 'Szukam wysp z tą grą…', 'Looking for islands with this game…', 'Suche Inseln mit diesem Spiel…') : lista === null ? tr(lang, 'Rejestr Katedr jest teraz nieosiągalny. Spróbuj za chwilę.', 'The Cathedral registry is unreachable right now. Try again shortly.', 'Das Kathedralen-Register ist gerade nicht erreichbar. Versuche es gleich noch einmal.') : tr(lang, 'Teraz żadna Katedra online nie udostępnia tej gry. Przycisk pojawi się, gdy któraś to zrobi.', 'No online Cathedral is sharing this game right now. The button appears once one does.', 'Gerade teilt keine Kathedrale online dieses Spiel. Die Schaltfläche erscheint, sobald eine es tut.')}</p>}
          {wyspy.length > 1 && <label className="mt-4 block text-sm text-[#aab4d6]">{tr(lang, 'Wyspa, z której grasz', 'Island you play from', 'Insel, von der du spielst')}<select value={w!.nick} onChange={(e) => setWyspa(e.target.value)} className="mt-1 block w-full rounded-md bg-[#141c3b] px-3 py-2 text-[#e6e9f5]">{wyspy.map((x) => <option key={x.nick} value={x.nick}>{x.nick}</option>)}</select></label>}
          {w && <a href={adresGry(w, gra, lang)} target="_blank" rel="noopener" className={`${PRZYCISK} mt-4 inline-block bg-[#f0b35a] text-[#140d02] hover:bg-[#ffcf8a]`}>{tr(lang, `Graj z wyspy ${w.nick}`, `Play from ${w.nick}`, `Von ${w.nick} spielen`)}{w.mb ? ` (${w.mb} MB)` : ''}</a>}
          {gra.hash && <a href={`#${gra.hash}`} className={`${PRZYCISK} mt-4 inline-block bg-[#f0b35a] text-[#140d02] hover:bg-[#ffcf8a]`}>{tr(lang, 'Wejdź do świata', 'Enter the world', 'Die Welt betreten')}</a>}
          {gra.galezie.some((x) => x.param) && <ul className="mt-6 space-y-4">{gra.galezie.map((x) => (
            <li key={x.id} className="flex items-start gap-3"><span aria-hidden className="text-xl leading-tight">{x.znak}</span><div className="min-w-0 flex-1"><p className="font-semibold leading-tight">{t(x.nazwa)}</p><p className="mt-0.5 text-sm leading-snug text-[#aab4d6]">{t(x.opis)}</p></div>
              {w && x.param && <a href={adresGry(w, gra, lang, x)} target="_blank" rel="noopener" aria-label={`${tr(lang, 'Graj', 'Play', 'Spielen')}: ${t(x.nazwa)}`} className="shrink-0 rounded-md bg-[#1f2a54] px-3 py-1.5 text-sm font-semibold hover:bg-[#2d3b73] focus-visible:outline-2 focus-visible:outline-[#ffcf8a]">{tr(lang, 'Graj', 'Play', 'Spielen')}</a>}</li>))}</ul>}
          {wezel.rodzaj === 'dom' && BIEGNA.has(gra.id) && <p className="mt-6 text-sm leading-relaxed text-[#c3cbe6]"><a href="#biegi" className="font-semibold text-[#ffcf8a] underline underline-offset-4 hover:text-white">{tr(lang, 'Wepnij model w ten konar', 'Plug a model into this limb', 'Ein Modell in diesen Ast stecken')}</a> {tr(lang, 'i zobacz, jak gra sam w Biegu Sprawnościowym.', 'and see how it plays on its own in the AI Fitness Run.', 'und sieh, wie es im Fitnesslauf allein spielt.')}</p>}
          <p className="mt-6 text-sm leading-relaxed text-[#8e99c2]">{tr(lang, 'Wolna gałąź czeka na wersje innych twórców. Nie da się jej jeszcze zająć.', 'The open branch is waiting for versions by other creators. It cannot be claimed yet.', 'Der freie Zweig wartet auf Versionen anderer Schaffender. Noch lässt er sich nicht belegen.')}</p>
          {gra.paczka && w && <p className="mt-3 text-sm leading-relaxed text-[#8e99c2]">{gra.bezAI ? tr(lang, 'Grasz jako gość: gra liczy się u Ciebie i tu zapisuje postęp.', 'You play as a guest: the game runs on your device and saves there.', 'Du spielst als Gast: Das Spiel läuft auf deinem Gerät und speichert dort.') : gra.goscBezAI ? tr(lang, 'Grasz jako gość: gra liczy się u Ciebie i tu zapisuje postęp. Towarzysz AI działa tylko we własnej Katedrze.', 'You play as a guest: the game runs on your device and saves there. The AI Companion works only in your own Cathedral.', 'Du spielst als Gast: Das Spiel läuft auf deinem Gerät und speichert dort. Der KI-Begleiter spielt nur in deiner eigenen Kathedrale.') : tr(lang, 'Grasz jako gość: gra liczy się na Twoim urządzeniu, a model dla Towarzysza AI wybierasz sam.', 'You play as a guest: the game runs on your device, and you choose the model for the AI Companion.', 'Du spielst als Gast: Das Spiel läuft auf deinem Gerät, das Modell für den KI-Begleiter wählst du selbst.')}</p>}
        </aside>)}
    </div>
  );
};
export default DrzewoGier;
