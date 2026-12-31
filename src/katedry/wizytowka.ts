/**
 * 🪪 Wizytówki Katedr — dane i ich OCZYSZCZANIE (2026-10-02).
 *
 * Wizytówka przychodzi z obcej Katedry (przez jej tunel), a wyświetla się pod otakos.wtf.
 * Dlatego nic z niej nie idzie na stronę „jak leci":
 *   · ramki tylko YouTube (id 11 znaków → youtube-nocookie) i Suno (suno.com/embed/<id>),
 *   · pliki tylko z adresu tej Katedry i tylko ścieżki /wizytowka/plik|plakat/<id>,
 *   · okładki tylko https, teksty jako tekst (React i tak nie wstrzykuje HTML).
 * Wszystko inne jest po prostu pomijane.
 */

export const MOST_LOKALNY = 'http://127.0.0.1:3001';

export interface Film { id: string; tytul: string; opis: string; projekt: string; kiedy: string; youtube: string | null; plik: string | null; plakat: string | null }
export interface Utwor { id: string; tytul: string; plik: string }
export interface SunoUtwor { id: string; tytul: string; embed: string; okladka: string | null; sekundy: number | null }
export interface Suno { id: string; typ: 'utwor' | 'playlista'; tytul: string; opis: string; url: string; embed: string | null; okladka: string | null; utwory: SunoUtwor[] }
export interface Produkt { id: string; tytul: string; opis: string; dzial: string; rodzaj: string; obraz: string | null }
/** Kanał YouTube Katedry: ramka gra playlistę „wszystkie filmy” (UU…), lista = najnowsze z RSS kanału. */
export interface Kanal { id: string; nazwa: string; adres: string; playlista: string; filmy: { id: string; tytul: string }[] }
export interface Link { nazwa: string; url: string }
export interface Wizytowka { nick: string; motto: string; opis: string; adres: string; filmy: Film[]; utwory: Utwor[]; suno: Suno[]; produkty: Produkt[]; kanal: Kanal | null; linki: Link[] }
/** ⚡ Oferta mocy z wizytówki Katedry (Giełda mocy, etap 1 = ogłoszenia; rejestr oczyszcza ją w server/rejestr.mjs). */
export interface MocKatedry { vramGB: number; gpu: string; modele: string[]; cenaGRV: number; jednostka: string; godziny: string; opis: string }
export interface ZlecenieKatedry { id: string; rodzaj: 'zadanie' | 'projekt'; tytul: string; opis: string; modele: string[]; budzetGRV: number; od: string | null }
/** 🏛️ Klub Mistrzów: JaJo Mistrza Katedry (rejestr oczyszcza w server/rejestr.mjs `mistrzZWizytowki`). */
export interface EventKlubu { id: string; typ: 'turniej'; dziedzina: string; opis: string; od: string; do: string }
export interface WynikKlubu { event: string; wygrane: number; starc: number; kiedy: string; mini: string[] }
/** 🩰 Występ taneczny — rejestr przepuszcza tylko taki, którego ocenę i odcisk sam policzył od nowa z `dane`. */
export interface TanecKlubu { okres: 'dzien' | 'tydzien' | 'miesiac' | 'rok' | 'mistrzostwa'; klucz: string; ocena: { wynik: number; takt: number; energia: number; roznorodnosc: number }; odcisk: string; mini: string; utwor: string; kiedy: string; dane: { okresSek: number; frazy: [number, number, number][]; ruchy: [string, number, number][]; uklad: number[] } }
export interface MistrzKatedry { etap: string; obserwacji: number; zasad: number; teterhia: string | null; eventy: EventKlubu[]; wyniki: WynikKlubu[]; tance?: TanecKlubu[] }
/** 🏛️ Postać Katedry (avatar Suwerena w Teterhii; rejestr oczyszcza w server/rejestr.mjs `postacZWizytowki`). */
export interface PostacKatedry { imie: string; plec: 'kobieta' | 'mezczyzna' | 'inna'; zywiol: string; droga: string; opis: string; ruch: 'chod' | 'bieg' | null; glb: string }
/** 📜 Plan gry Katedry (pole `gra` z rejestru): postęp kamieni + zadania wiszące ≥ 3 dni do wspólnego dokończenia. */
export interface GraKatedry { tytul: string; kamienie: { tytul: string; gotowe: number; razem: number }[]; wisi: { kamien: string; zadanie: string; stan: 'blad' | 'trwa'; od: string | null }[] }
/** 🏝️ Gra udostępniona przez Katedrę (pole `paczkiGier` z rejestru) — do zagrania jako gość i do instalacji w swojej Katedrze. */
export interface PaczkaGry { id: string; nazwa: string; wersja: string; bajtow: number }
/** 🎪 TeO Game Show z rejestru: playlista programu Katedry, język filmu rozpoznany przez Katedrę z tytułu i opisu. */
export interface GameShowKatedry { playlista: string; tytul: string; filmy: { id: string; tytul: string; kiedy: string | null; jezyk: 'pl' | 'en' | null }[] }
/** 💳🐾 Sklep Katedry z rejestru: link darowizn Stripe i pakiety Mini-TeOgochi (zakup przez most Katedry, płatność Stripe). */
export type Rzadkosc = 'pospolity' | 'rzadki' | 'epicki' | 'legendarny' | 'mityczny';
export interface PakietMini { id: string; nazwa: string; rzadkosc: Rzadkosc; cena: number; waluta: 'usd' | 'eur' | 'pln'; opis: string; klipow: number; obrazow: number; bajtow: number; obraz: string | null }
export interface SklepKatedry { darowizny?: { link: string; waluta: 'usd' | 'eur' | 'pln'; sugerowana: number }; mini?: PakietMini[]; tryb: 'live' | 'test' | null }
export interface KatedraOnline { nick: string; adres: string; motto: string; klucz?: string; moc?: MocKatedry; zlecenia?: ZlecenieKatedry[]; mistrz?: MistrzKatedry; postac?: PostacKatedry; gra?: GraKatedry; paczkiGier?: PaczkaGry[]; gameShow?: GameShowKatedry; sklep?: SklepKatedry; widziano: string }

const tekst = (x: unknown, max = 300) => (typeof x === 'string' ? x.slice(0, max) : '');
const https = (x: unknown) => (typeof x === 'string' && /^https:\/\/[^\s"'<>]+$/.test(x) ? x : null);
const id = (x: unknown) => (typeof x === 'string' && /^[\w-]{1,80}$/.test(x) ? x : null);
const youtube = (x: unknown) => (typeof x === 'string' && /^[\w-]{11}$/.test(x) ? x : null);
const sunoEmbed = (x: unknown) => (typeof x === 'string' && /^https:\/\/suno\.com\/embed\/[\w-]{8,}\/?$/.test(x) ? x : null);
const sunoUrl = (x: unknown) => (typeof x === 'string' && /^https:\/\/suno\.(com|ai)\/[\w/-]+$/.test(x) ? x : null);
/** Plik z Katedry: tylko jej adres + /wizytowka/(plik|plakat)/<id>. */
const plikKatedry = (adres: string, x: unknown) => (typeof x === 'string' && /^\/wizytowka\/(plik|plakat)\/[\w-]{1,80}$/.test(x) ? `${adres}${x}` : null);
const lista = (x: unknown): any[] => (Array.isArray(x) ? x : []);

/** Kanał: id UC…, playlista UU… tego samego kanału, adres tylko youtube.com. */
function kanalZ(k: any): Kanal | null {
    if (!k || typeof k !== 'object' || typeof k.id !== 'string' || !/^UC[\w-]{22}$/.test(k.id)) return null;
    const playlista = `UU${k.id.slice(2)}`;
    const adres = typeof k.adres === 'string' && /^https:\/\/www\.youtube\.com\/(@[\w.-]{3,30}|channel\/UC[\w-]{22}|c\/[\w.-]{1,100}|user\/[\w.-]{1,100})$/.test(k.adres) ? k.adres : `https://www.youtube.com/channel/${k.id}`;
    return { id: k.id, nazwa: tekst(k.nazwa, 100), adres, playlista, filmy: lista(k.filmy).slice(0, 15).flatMap((f) => (youtube(f?.id) ? [{ id: f.id, tytul: tekst(f.tytul, 160) }] : [])) };
}

/** Surowy JSON wizytówki → bezpieczna wizytówka (albo null, gdy to nie wizytówka). */
export function oczysc(d: any, adres: string): Wizytowka | null {
    if (!d || typeof d !== 'object' || !/^[a-z0-9][a-z0-9-]{2,31}$/.test(d.nick ?? '')) return null;
    const w = d.wystawa ?? {};
    return {
        nick: d.nick, motto: tekst(d.motto, 140), opis: tekst(d.opis, 600), adres,
        filmy: lista(w.filmy).slice(0, 24).flatMap((f) => (id(f?.id) ? [{ id: f.id, tytul: tekst(f.tytul, 160), opis: tekst(f.opis, 400), projekt: tekst(f.projekt, 60), kiedy: tekst(f.kiedy, 40), youtube: youtube(f.youtube), plik: plikKatedry(adres, f.plik), plakat: plikKatedry(adres, f.plakat) }] : [])).filter((f) => f.youtube || f.plik),   // film bez źródła nie ma czego grać
        utwory: lista(w.utwory).slice(0, 24).flatMap((u) => { const p = plikKatedry(adres, u?.plik); return id(u?.id) && p ? [{ id: u.id, tytul: tekst(u.tytul, 160), plik: p }] : []; }),
        suno: lista(w.suno).slice(0, 12).flatMap((s) => (id(s?.id) && sunoUrl(s?.url) ? [{
            id: s.id, typ: s.typ === 'playlista' ? 'playlista' as const : 'utwor' as const, tytul: tekst(s.tytul, 160), opis: tekst(s.opis, 300), url: sunoUrl(s.url)!, embed: sunoEmbed(s.embed), okladka: https(s.okladka),
            utwory: lista(s.utwory).slice(0, 60).flatMap((u) => (id(u?.id) && sunoEmbed(u?.embed) ? [{ id: u.id, tytul: tekst(u.tytul, 160), embed: sunoEmbed(u.embed)!, okladka: https(u.okladka), sekundy: typeof u.sekundy === 'number' ? u.sekundy : null }] : [])),
        }] : [])),
        kanal: kanalZ(d.kanal),
        linki: lista(d.linki).slice(0, 10).flatMap((l) => (https(l?.url) ? [{ nazwa: tekst(l.nazwa, 40) || new URL(l.url).hostname, url: l.url }] : [])),
        produkty: lista(w.produkty).slice(0, 36).flatMap((p) => (id(p?.id) ? [{ id: p.id, tytul: tekst(p.tytul, 160), opis: tekst(p.opis, 300), dzial: tekst(p.dzial, 60), rodzaj: tekst(p.rodzaj, 30), obraz: plikKatedry(adres, p.obraz) }] : [])),
    };
}

async function json(url: string, ms: number): Promise<any> {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
        const r = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return await r.json();
    } finally { clearTimeout(t); }
}

/** Postać z rejestru — drugi raz na stronie: plik TYLKO spod adresu tej Katedry i tylko /wizytowka/postac.glb?v=…; inaczej brak. */
/** Plan gry z rejestru → bezpieczny (strona nie ufa nawet własnemu rejestrowi bardziej niż trzeba). */
export function graZ(k: KatedraOnline): GraKatedry | null {
    const g: any = k.gra;
    if (!g || typeof g !== 'object' || !Array.isArray(g.kamienie)) return null;
    const n = (v: unknown) => Math.max(0, Math.min(50, Math.floor(Number(v)) || 0));
    const kamienie = lista(g.kamienie).slice(0, 24).map((x) => ({ tytul: tekst(x?.tytul, 80), gotowe: n(x?.gotowe), razem: n(x?.razem) })).filter((x) => x.tytul && x.razem);
    if (!kamienie.length) return null;
    const wisi = lista(g.wisi).slice(0, 8).map((w) => ({ kamien: tekst(w?.kamien, 80), zadanie: tekst(w?.zadanie, 160), stan: (w?.stan === 'trwa' ? 'trwa' : 'blad') as 'blad' | 'trwa', od: typeof w?.od === 'string' && !Number.isNaN(Date.parse(w.od)) ? w.od : null })).filter((w) => w.zadanie);
    return { tytul: tekst(g.tytul, 80), kamienie, wisi };
}

/**
 * 🎮 Gra do zagrania na wyspie Katedry jako gość z przeglądarki/telefonu: statycznie z JEJ tunelu, w trybie gościa
 * (gra nie woła /api tej Katedry — Mistrz i modele liczą się w Katedrze grającego). Adres składamy sami z adresu Katedry.
 */
/** Gry z własnym kafelkiem w menu gier (src/mrpg/MenuGier.tsx) — wyspa Teterhii ich nie podsuwa jako „swojej” gry. */
export const GRY_Z_KAFELKA = ['swiaty-katedry', 'ach-squer', 'teoquest', 'one-jo-puso', 'zlota-pauza'] as const;

/** `strona` = inny plik HTML tej samej paczki (np. `ach-squer.html` w paczce `swiaty-katedry` — zapas ACH SQUER). */
export function graDoZagrania(k: KatedraOnline, id?: string, strona = 'index.html'): { nazwa: string; url: string; mb: number } | null {
    if (!/^[a-z0-9][a-z0-9-]{0,47}\.html$/.test(strona)) return null;
    const lista = Array.isArray(k.paczkiGier) ? k.paczkiGier : [];
    const g = id ? lista.find((x) => String(x?.id) === id)
        : lista.find((x) => /teterhia/.test(String(x?.id))) ?? lista.find((x) => !(GRY_Z_KAFELKA as readonly string[]).includes(String(x?.id)));
    if (!g || !/^[a-z0-9][a-z0-9-]{1,47}$/.test(String(g.id))) return null;
    let origin: string;
    try { origin = new URL(k.adres).origin; } catch { return null; }
    if (!origin.startsWith('https://')) return null;
    return { nazwa: tekst(g.nazwa, 80) || g.id, url: `${origin}/wizytowka/gra/${g.id}/${strona}?katedra=${encodeURIComponent(k.nick)}&gosc=1`, mb: Math.round((Number(g.bajtow) || 0) / 1048576) };
}

export function postacZ(k: KatedraOnline): PostacKatedry | null {
    const p: any = k.postac;
    if (!p || typeof p !== 'object' || typeof p.glb !== 'string') return null;
    let origin: string;
    try { origin = new URL(k.adres).origin; } catch { return null; }
    const przed = `${origin}/wizytowka/postac.glb?v=`;
    if (!origin.startsWith('https://') || !p.glb.startsWith(przed) || !/^\d{1,16}(&ruch=(chod|bieg))?$/.test(p.glb.slice(przed.length))) return null;
    return {
        imie: tekst(p.imie, 24), plec: ['kobieta', 'mezczyzna'].includes(p.plec) ? p.plec : 'inna', zywiol: tekst(p.zywiol, 20), droga: tekst(p.droga, 20),
        opis: tekst(p.opis, 600), ruch: p.ruch === 'chod' || p.ruch === 'bieg' ? p.ruch : null, glb: p.glb,
    };
}

/** Kto jest online — z rejestru tej domeny. null = rejestr nieosiągalny (np. strona bez serwera). */
export async function katedryOnline(): Promise<KatedraOnline[] | null> {
    try {
        const d = await json('/api/katedry', 6000);
        return lista(d?.katedry).filter((k) => typeof k?.nick === 'string' && https(k?.adres));
    } catch { return null; }
}

/** Dlaczego Katedra jest offline — odpowiedź rejestru na jej ostatni meldunek (null = rejestr nieosiągalny). */
export interface StanKatedry { nick: string; online: boolean; meldunek: { kiedy: string; ok: boolean; wiadomosc: string } | null }
export async function stanKatedry(nick: string): Promise<StanKatedry | null> {
    try { return await json(`/api/katedry/stan/${encodeURIComponent(nick)}`, 6000); } catch { return null; }
}

export async function wizytowkaZ(adres: string, ms = 8000): Promise<Wizytowka | null> {
    return oczysc(await json(`${adres}/api/wizytowka`, ms), adres);
}

/** Wizytówka Katedry na TEJ maszynie (gospodarz) — przez most na 127.0.0.1. */
export async function twojaWizytowka(): Promise<Wizytowka | null | 'brak-nicka'> {
    try {
        const r = await fetch(`${MOST_LOKALNY}/api/wizytowka`, { cache: 'no-store', signal: AbortSignal.timeout(1500) });
        if (r.status === 404) return /nick/i.test(String((await r.json().catch(() => ({})))?.message ?? '')) ? 'brak-nicka' : null;   // stary most też da 404
        if (!r.ok) return null;
        return oczysc(await r.json(), MOST_LOKALNY);
    } catch { return null; }
}
