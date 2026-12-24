/**
 * 🛰️ Rejestr Katedr — które Katedry są TERAZ online i pokazują wizytówkę (2026-10-02).
 *
 * Suweren: na otakos.wtf przewijamy wizytówki aktywnych Katedr (tylko nicki), suwerennie,
 * na tej jednej domenie; pokazują się tylko te, które Suweren zatwierdził.
 *
 * Katedra (services/Wizytowka.js w teo-app-hub) co minutę wysyła meldunek: nick + adres tunelu
 * + czas, podpisane kluczem ed25519. Rejestr przyjmuje meldunek tylko gdy:
 *   1. nick jest na liście zatwierdzonych (katedry-zatwierdzone.json) Z TYM SAMYM kluczem,
 *   2. podpis się zgadza, a czas jest świeży (±5 min — stary meldunek nie wróci),
 *   3. adres to https na *.trycloudflare.com albo stała domena zatwierdzona przy nicku (nazwany tunel; zarządca
 *      Stołem — oczekujące niosą domenę; własną domenę zarządcy rejestr przyjmuje od razu)
 *      (rejestr nie puka pod dowolne adresy — żadnego SSRF),
 *   4. pod adresem naprawdę odpowiada wizytówka z tym nickiem i kluczem.
 * Lista (z kluczem publicznym — TOST między Katedrami weryfikuje nim nadawcę) żyje w pamięci: kto milczy dłużej niż 3 minuty, znika. Restart serwera = pusta lista,
 * która wraca w ciągu minuty (Katedry meldują się same).
 */
import crypto from 'node:crypto';

export const NICK = /^[a-z0-9][a-z0-9-]{2,31}$/;
export const trescMeldunku = ({ nick, adres, czas }) => `otakos-meldunek\n${nick}\n${adres}\n${czas}`;
/** Lista zatwierdzonych od zarządcy — podpisana jego kluczem (services/ZarzadcaRejestru.js w Katedrze). */
export const trescListyZarzadcy = ({ czas, zatwierdzone }) => `otakos-zarzadca\n${czas}\n${JSON.stringify(zatwierdzone)}`;
const MAX_OCZEKUJACYCH = 200;
const OCZEKUJACY_MS = 24 * 3600_000;
const ZYWOTNOSC_MS = 3 * 60_000;
const SWIEZOSC_MS = 5 * 60_000;
const PONOWNA_WERYFIKACJA_MS = 5 * 60_000;
const MAX_WIZYTOWKA = 512 * 1024;

const QUICK = /^[a-z0-9-]+\.trycloudflare\.com$/;
/** Host adresu tunelu, gdy adres ma bezpieczną postać (https, nazwa domenowa, bez portu, ścieżki i IP) — inaczej null. */
export function hostAdresu(adres) {
    let u;
    try { u = new URL(adres); } catch { return null; }
    if (u.protocol !== 'https:' || u.port || u.username || u.password || (u.pathname !== '/' && u.pathname !== '') || u.search || u.hash) return null;
    const h = u.hostname.toLowerCase();
    if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(h) || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return null;
    return h;
}
/** Czy adres wolno odpytać: host z trycloudflare albo stała domena zatwierdzona przy nicku. */
export function adresDozwolony(adres, domena) {
    const h = hostAdresu(adres);
    if (!h) return false;
    if (QUICK.test(h)) return true;
    return !!domena && h === String(domena).toLowerCase();
}

/**
 * ⚡ Giełda Master Flow (dawniej „Giełda mocy”), etap 1 (2026-10-04): oferta mocy z wizytówki Katedry (`moc`: VRAM, karta, modele, cena GRV za jednostkę)
 * → bezpieczna postać do listy, albo null. Tylko OGŁOSZENIE — rejestr niczego nie zleca i nie liczy GRV.
 */
const MODEL = /^[a-zA-Z0-9._:/-]{1,80}$/;
export function mocZWizytowki(moc) {
    if (!moc || typeof moc !== 'object' || Array.isArray(moc)) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const liczba = (v, min, max) => { const x = Number(v); return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : null; };
    const modele = [...new Set((Array.isArray(moc.modele) ? moc.modele : []).map((m) => String(m).trim()).filter((m) => MODEL.test(m)))].slice(0, 12);
    const vramGB = liczba(moc.vramGB, 1, 512);
    const cenaGRV = liczba(moc.cenaGRV, 0, 1_000_000);
    if (!modele.length || vramGB === null || cenaGRV === null) return null;
    return {
        vramGB: Math.round(vramGB), gpu: tekst(moc.gpu, 80), modele, cenaGRV: Math.round(cenaGRV * 100) / 100,
        jednostka: tekst(moc.jednostka, 30) || '1000 tokenów', godziny: tekst(moc.godziny, 60), opis: tekst(moc.opis, 300),
    };
}

/**
 * 📋 Giełda Master Flow (2026-10-06): zlecenia z wizytówki — czego Katedra SZUKA (zadanie albo projekt, potrzebne modele,
 * budżet GRV). Tylko OGŁOSZENIE, jak oferty: rejestr niczego nie zleca. Śmieci odpadają, najwyżej 10.
 */
export function zleceniaZWizytowki(lista) {
    if (!Array.isArray(lista)) return [];
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    return lista.slice(0, 10).map((z) => {
        if (!z || typeof z !== 'object') return null;
        const id = String(z.id ?? ''), rodzaj = z.rodzaj, tytul = tekst(z.tytul, 120);
        if (!/^[a-z0-9-]{4,24}$/.test(id) || !['zadanie', 'projekt'].includes(rodzaj) || tytul.length < 3) return null;
        const budzet = Number(z.budzetGRV);
        return {
            id, rodzaj, tytul, opis: tekst(z.opis, 600),
            modele: [...new Set((Array.isArray(z.modele) ? z.modele : []).map((m) => String(m).trim()).filter((m) => MODEL.test(m)))].slice(0, 6),
            budzetGRV: Number.isFinite(budzet) ? Math.round(Math.min(1_000_000, Math.max(0, budzet)) * 100) / 100 : 0,
            od: typeof z.od === 'string' ? z.od.slice(0, 40) : null,
        };
    }).filter(Boolean);
}

/**
 * 🏛️ Globalny Klub Mistrzów (2026-10-09, Suweren: „robimy rejestr na otakos.wtf”): przedstawicielstwo Katedry z wizytówki
 * (`mistrz`, teo-app-hub services/KlubMistrzow.js) — etap JaJa Mistrza, event dnia Teterhii, turnieje globalne, które
 * Katedra ogłasza, i jej wyniki. Rejestr niesie to w /api/katedry, strona pokazuje Klub i rankingi, a Katedry nie muszą
 * pukać do każdej wizytówki. Wyniki DEKLARUJE Katedra (tożsamość potwierdza meldunek) — strona mówi to wprost.
 */
export const ETAPY_JAJA = ['jajo', 'drży', 'pęka', 'wykluty'];
export const DZIEDZINY = ['takt', 'zwinnosc', 'spryt', 'urok'];
const DATA = /^\d{4}-\d{2}-\d{2}$/;
export function mistrzZWizytowki(m, teraz = Date.now()) {
    if (!m || typeof m !== 'object' || Array.isArray(m)) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const calk = (v, min, max) => { const x = Math.round(Number(v)); return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : min; };
    const dzis = new Date(teraz).toISOString().slice(0, 10);
    const eventy = (Array.isArray(m.eventy) ? m.eventy : []).slice(0, 3).map((e) => {
        if (!e || typeof e !== 'object' || !/^g-[0-9a-f]{8}$/.test(String(e.id)) || e.typ !== 'turniej' || !DZIEDZINY.includes(e.dziedzina)) return null;
        const od = String(e.od ?? ''), do_ = String(e.do ?? '');
        if (!DATA.test(od) || !DATA.test(do_) || od > do_ || do_ < dzis) return null;
        return { id: e.id, typ: 'turniej', dziedzina: e.dziedzina, opis: tekst(e.opis, 200), od, do: do_ };
    }).filter(Boolean);
    const wyniki = (Array.isArray(m.wyniki) ? m.wyniki : []).slice(0, 10).map((w) => {
        if (!w || typeof w !== 'object' || !/^[a-z0-9][a-z0-9-]{2,31}:g-[0-9a-f]{8}$/.test(String(w.event)) || Number(w.starc) !== 3) return null;
        const wygrane = Math.round(Number(w.wygrane));
        if (!(wygrane >= 0 && wygrane <= 3)) return null;
        return { event: w.event, wygrane, starc: 3, kiedy: tekst(w.kiedy, 30), mini: (Array.isArray(w.mini) ? w.mini : []).map((x) => tekst(x, 30)).filter(Boolean).slice(0, 3) };
    }).filter(Boolean);
    return {
        etap: ETAPY_JAJA.includes(m.etap) ? m.etap : 'jajo',
        obserwacji: calk(m.obserwacji, 0, 1_000_000), zasad: calk(m.zasad, 0, 15),
        teterhia: tekst(m.teterhia, 80) || null, eventy, wyniki,
        tance: (Array.isArray(m.tance) ? m.tance : []).slice(0, 5).map((x) => tanecZWizytowki(x, teraz)).filter(Boolean),
    };
}

/**
 * 🩰 Turnieje taneczne (2026-10-13, teo-app-hub services/Choreografie.js): Katedra wystawia w `mistrz.tance` ≤ 5 występów
 * (Taniec Dnia / Tygodnia / Miesiąca / Roku, Mistrzostwa Świata w grudniu; okresy z doby UTC, tydzień ISO). Rejestr
 * przepuszcza TYLKO występ w okresie, który dziś trwa, i TYLKO gdy ocena i odcisk policzone OD NOWA z układu zgadzają się
 * z deklaracją — tym samym wzorem co most (`tanecZSieci`; to KOPIA — zmieniasz wzór tam, zmień tu). Dane (`dane`) idą dalej
 * w tej samej postaci, żeby każda Katedra mogła policzyć je jeszcze raz. Sprawdzalna jest arytmetyka; energię fraz i moc
 * ruchów deklaruje Katedra.
 */
export const OKRESY_TANCA = { dzien: 'Taniec Dnia', tydzien: 'Taniec Tygodnia', miesiac: 'Taniec Miesiąca', rok: 'Taniec Roku', mistrzostwa: 'Mistrzostwa Świata' };
const FRAZY_TANCA = [4, 8, 16];
const UDERZENIA_KLIPU = [1, 2, 3, 4, 6, 8, 12, 16];
const WAGI_TANCA = { takt: 0.4, energia: 0.35, roznorodnosc: 0.25 };
const r3 = (x) => Math.round(x * 1000) / 1000;
function rangi(w) {
    const n = w.length;
    if (n < 2) return w.map(() => 0.5);
    const kol = w.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i);
    const r = new Array(n);
    kol.forEach((x, k) => { r[x.i] = k / (n - 1); });
    return r;
}
function trafienieTaktu(sek, okresSek) {
    if (!(sek > 0) || !(okresSek > 0)) return 1;
    let naj = UDERZENIA_KLIPU[0], blad = Infinity;
    for (const u of UDERZENIA_KLIPU) { const e = Math.abs(Math.log2(sek / (u * okresSek))); if (e < blad - 1e-9) { blad = e; naj = u; } }
    const skala = r3(sek / (naj * okresSek));
    return Math.max(0, 1 - Math.abs(Math.log2(skala)) / 0.3);
}
export function ocenChoreografie({ okresSek, frazy, ruchy, uklad }) {
    const n = frazy.length;
    if (n < 2 || ruchy.length < 1 || uklad.length !== n || uklad.some((m) => !Number.isInteger(m) || m < 0 || m >= ruchy.length)) return { wynik: 0, takt: 0, energia: 0, roznorodnosc: 0 };
    const eR = rangi(frazy.map((f) => f.energia));
    const mR = rangi(ruchy.map((r) => r.moc));
    let t = 0, e = 0, powtorki = 0;
    for (let i = 0; i < n; i++) {
        t += trafienieTaktu(ruchy[uklad[i]].sek, okresSek);
        e += Math.abs(mR[uklad[i]] - eR[i]);
        if (i && uklad[i] === uklad[i - 1]) powtorki++;
    }
    const takt = t / n;
    const energia = Math.max(0, 1 - 2 * (e / n));
    const rozne = new Set(uklad).size / Math.min(n, ruchy.length);
    const roznorodnosc = 0.6 * rozne + 0.4 * (1 - powtorki / (n - 1));
    const wynik = Math.round(100 * (WAGI_TANCA.takt * takt + WAGI_TANCA.energia * energia + WAGI_TANCA.roznorodnosc * roznorodnosc));
    return { wynik, takt: r3(takt), energia: r3(energia), roznorodnosc: r3(roznorodnosc) };
}
export function odciskChoreografii({ okresSek, frazy, ruchy, uklad }) {
    const s = JSON.stringify([r3(okresSek), frazy.map((f) => [f.od, f.uderzen, f.energia]), ruchy.map((r) => [r.nazwa, r3(r.sek), r3(r.moc)]), uklad]);
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
}
export function tydzienISO(t) {
    const d = new Date(t);
    const dzien = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    const nr = dzien.getUTCDay() || 7;
    dzien.setUTCDate(dzien.getUTCDate() + 4 - nr);
    const rok = dzien.getUTCFullYear();
    const tydz = Math.ceil(((dzien - Date.UTC(rok, 0, 1)) / 86_400_000 + 1) / 7);
    return `${rok}-W${String(tydz).padStart(2, '0')}`;
}
/** Klucz okresu, który trwa w chwili `teraz` (UTC); Mistrzostwa tylko w grudniu. */
export function kluczOkresu(okres, teraz = Date.now()) {
    const d = new Date(teraz).toISOString().slice(0, 10);
    if (okres === 'dzien') return d;
    if (okres === 'tydzien') return tydzienISO(teraz);
    if (okres === 'miesiac') return d.slice(0, 7);
    if (okres === 'rok') return d.slice(0, 4);
    if (okres === 'mistrzostwa') return d.slice(5, 7) === '12' ? `MS-${d.slice(0, 4)}` : null;
    return null;
}
export function tanecZWizytowki(t, teraz = Date.now()) {
    if (!t || typeof t !== 'object' || !OKRESY_TANCA[t.okres]) return null;
    const klucz = kluczOkresu(t.okres, teraz);
    if (!klucz || klucz !== String(t.klucz)) return null;
    const d = t.dane && typeof t.dane === 'object' ? t.dane : {};
    const okresSek = Number(d.okresSek);
    if (!(okresSek > 0.2 && okresSek < 2)) return null;
    if (!Array.isArray(d.frazy) || d.frazy.length < 2 || d.frazy.length > 96) return null;
    const frazy = d.frazy.map((f) => ({ od: r3(Number(f?.[0])), uderzen: Math.round(Number(f?.[1])), energia: r3(Number(f?.[2])) }));
    if (frazy.some((f) => !(f.od >= 0 && f.od < 100_000) || !FRAZY_TANCA.includes(f.uderzen) || !(f.energia >= 0 && f.energia <= 1))) return null;
    if (!Array.isArray(d.ruchy) || d.ruchy.length < 2 || d.ruchy.length > 128) return null;
    const ruchy = [], nazwy = new Set();
    for (const r of d.ruchy) {
        const nazwa = String(r?.[0] ?? '').replace(/[^\p{L}\p{N} _.|:-]/gu, '').trim().slice(0, 60);
        const sek = Number(r?.[1]), moc = Number(r?.[2]);
        if (!nazwa || nazwy.has(nazwa) || !(sek > 0.1 && sek < 120) || !(moc >= 0 && moc < 1000)) return null;
        nazwy.add(nazwa);
        ruchy.push({ nazwa, sek: r3(sek), moc: r3(moc) });
    }
    const uklad = Array.isArray(d.uklad) ? d.uklad.map(Number) : [];
    const ocena = ocenChoreografie({ okresSek, frazy, ruchy, uklad });
    if (ocena.wynik === 0 || ocena.wynik !== Math.round(Number(t.ocena?.wynik))) return null;
    const odcisk = odciskChoreografii({ okresSek, frazy, ruchy, uklad });
    if (odcisk !== t.odcisk) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    return {
        okres: t.okres, klucz, ocena, odcisk, mini: tekst(t.mini, 40), utwor: tekst(t.utwor, 80), kiedy: tekst(t.kiedy, 30),
        dane: { okresSek, frazy: frazy.map((f) => [f.od, f.uderzen, f.energia]), ruchy: ruchy.map((r) => [r.nazwa, r.sek, r.moc]), uklad },
    };
}

/**
 * 🏛️ Postać Katedry w MRPG (2026-10-09, teo-app-hub services/PostacKatedry.js → `publiczna()`): avatar Suwerena
 * przy jego wyspie. Rejestr przepuszcza TYLKO znane pola i TYLKO plik `/wizytowka/postac.glb?v=<liczba>[&ruch=chod|bieg]`
 * spod adresu tej Katedry, który sam sprawdził przy meldunku — żadnego innego adresu, ścieżki ani parametru.
 */
export const PLCIE = ['kobieta', 'mezczyzna', 'inna'];
export const ZYWIOLY = ['ogien', 'woda', 'ziemia', 'powietrze', 'eter'];
export const DROGI = ['tworca', 'opiekun', 'wedrowiec', 'badacz'];
const GLB_POSTACI = /^\/wizytowka\/postac\.glb\?v=(\d{1,16})(?:&ruch=(chod|bieg))?$/;
export function postacZWizytowki(p, adres) {
    if (!p || typeof p !== 'object' || Array.isArray(p) || typeof p.glb !== 'string') return null;
    if (!hostAdresu(adres)) return null;
    const g = p.glb.match(GLB_POSTACI);
    if (!g) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const z = (v, lista, dom) => (lista.includes(v) ? v : dom);
    return {
        imie: tekst(p.imie, 24), plec: z(p.plec, PLCIE, 'inna'), zywiol: z(p.zywiol, ZYWIOLY, 'eter'), droga: z(p.droga, DROGI, 'wedrowiec'),
        opis: tekst(p.opis, 600), ruch: g[2] ?? null,
        glb: `${new URL(adres).origin}/wizytowka/postac.glb?v=${g[1]}${g[2] ? `&ruch=${g[2]}` : ''}`,
    };
}

/**
 * 📜 Plan gry Katedry z wizytówki (Teterhia): postęp kamieni + zadania wiszące ≥ 3 dni („🤝 do wspólnego dokończenia”).
 * Tylko znane pola, liczby w granicach, teksty przycięte — strona Teterhii pokazuje to sama, bez ręcznych wpisów.
 */
export function graZWizytowki(g) {
    if (!g || typeof g !== 'object' || Array.isArray(g) || !Array.isArray(g.kamienie)) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const liczba = (v, max) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : 0; };
    const kamienie = g.kamienie.slice(0, 24).map((k) => { const razem = liczba(k?.razem, 50); return { tytul: tekst(k?.tytul, 80), gotowe: Math.min(razem, liczba(k?.gotowe, 50)), razem }; }).filter((k) => k.tytul && k.razem > 0);
    if (!kamienie.length) return null;
    const wisi = (Array.isArray(g.wisi) ? g.wisi : []).slice(0, 8).map((w) => ({ kamien: tekst(w?.kamien, 80), zadanie: tekst(w?.zadanie, 160), stan: w?.stan === 'trwa' ? 'trwa' : 'blad', od: Number.isFinite(Date.parse(w?.od)) ? new Date(Date.parse(w.od)).toISOString() : null })).filter((w) => w.zadanie);
    return { tytul: tekst(g.tytul, 80), kamienie, wisi };
}

/**
 * 🏝️ Paczki gier Katedry (wizytówka: `paczkiGier`, TeO_Genesis services/PaczkiGier.js) — co da się zagrać i zainstalować.
 * ≤ 12 gier (bliźniak limitu w moście: PaczkiGier.publiczne). Tylko id/nazwa/wersja/rozmiar; adres gry składa strona sama: `<adres Katedry>/wizytowka/gra/<id>/` (nic z wizytówki).
 */
const ID_GRY = /^[a-z0-9][a-z0-9-]{1,47}$/;
export function paczkiGierZWizytowki(lista) {
    if (!Array.isArray(lista)) return [];
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    return lista.slice(0, 12).filter((g) => g && ID_GRY.test(String(g.id ?? ''))).map((g) => ({
        id: g.id, nazwa: tekst(g.nazwa, 80) || g.id, wersja: /^\d{4}\.\d{2}\.\d{2}\.\d{4}$/.test(String(g.wersja)) ? g.wersja : '',
        bajtow: Math.max(0, Math.min(4e9, Math.floor(Number(g.bajtow)) || 0)),
    }));
}

/**
 * 🎪 TeO Game Show Katedry (wizytówka: `gameShow`, TeO_Genesis services/KanalYouTube.js → playlista programu):
 * id playlisty, tytuł i ≤ 15 filmów {id, tytul, kiedy, jezyk}. Język rozpoznała Katedra z tytułu i opisu (bez modelu) —
 * rejestr przepuszcza tylko 'pl' | 'en' | null. Adres odtwarzacza składa strona sama (youtube-nocookie), nic z wizytówki.
 */
const ID_PLAYLISTY = /^[\w-]{10,64}$/;
const ID_FILMU = /^[\w-]{11}$/;
export function gameShowZWizytowki(g) {
    if (!g || typeof g !== 'object' || Array.isArray(g) || !ID_PLAYLISTY.test(String(g.playlista ?? ''))) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const widziane = new Set();
    const filmy = (Array.isArray(g.filmy) ? g.filmy : []).filter((f) => {
        const id = String(f?.id ?? '');
        if (!ID_FILMU.test(id) || widziane.has(id)) return false;
        widziane.add(id);
        return true;
    }).slice(0, 15).map((f) => ({
        id: f.id, tytul: tekst(f.tytul, 160),
        kiedy: Number.isFinite(Date.parse(f.kiedy)) ? new Date(Date.parse(f.kiedy)).toISOString() : null,
        jezyk: f.jezyk === 'pl' || f.jezyk === 'en' ? f.jezyk : null,
    }));
    return { playlista: g.playlista, tytul: tekst(g.tytul, 120), filmy };
}

/**
 * 💳🐾 Sklep Katedry (wizytówka: `sklep`, TeO_Genesis services/SklepMini.js + services/Stripe.js): link darowizn Stripe
 * (tylko buy.stripe.com / donate.stripe.com) i wystawione pakiety Mini-TeOgochi. Zakup idzie do Katedry (`<adres>/wizytowka/
 * sklep/<id>/kup` — sesję Stripe zakłada jej most, cenę liczy ona), okładkę składamy z adresu Katedry — nic z wizytówki.
 */
const LINK_STRIPE = /^https:\/\/(buy|donate)\.stripe\.com\/[A-Za-z0-9_/-]{4,200}$/;
const ID_PAKIETU = /^pk-[0-9a-f]{8}$/;
const RZADKOSCI = ['pospolity', 'rzadki', 'epicki', 'legendarny', 'mityczny'];
const WALUTY = ['usd', 'eur', 'pln'];
export function sklepZWizytowki(s, adres) {
    if (!s || typeof s !== 'object' || Array.isArray(s)) return null;
    const tekst = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const liczba = (v, min, max) => { const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min; };
    const d = s.darowizny;
    const darowizny = d && typeof d === 'object' && LINK_STRIPE.test(String(d.link ?? ''))
        ? { link: d.link, waluta: WALUTY.includes(d.waluta) ? d.waluta : 'usd', sugerowana: Math.round(liczba(d.sugerowana, 1, 10_000) * 100) / 100 } : null;
    const widziane = new Set();
    const mini = (Array.isArray(s.mini) ? s.mini : []).filter((m) => {
        const id = String(m?.id ?? '');
        if (!ID_PAKIETU.test(id) || widziane.has(id) || !RZADKOSCI.includes(m?.rzadkosc)) return false;
        widziane.add(id);
        return true;
    }).slice(0, 24).map((m) => ({
        id: m.id, nazwa: tekst(m.nazwa, 40) || m.id, rzadkosc: m.rzadkosc, cena: Math.round(liczba(m.cena, 0.5, 999) * 100) / 100,
        waluta: WALUTY.includes(m.waluta) ? m.waluta : 'usd', opis: tekst(m.opis, 300),
        klipow: Math.floor(liczba(m.klipow, 0, 500)), obrazow: Math.floor(liczba(m.obrazow, 0, 10)), bajtow: Math.floor(liczba(m.bajtow, 0, 4e9)),
        obraz: m.obraz === `/wizytowka/sklep/${m.id}/okladka.png` ? `${adres}${m.obraz}` : null,
    }));
    if (!darowizny && !mini.length) return null;
    return { ...(darowizny ? { darowizny } : {}), ...(mini.length ? { mini } : {}), tryb: s.tryb === 'live' ? 'live' : s.tryb === 'test' ? 'test' : null };
}

async function pobierzWizytowke(fetchFn, adres) {
    const r = await fetchFn(`${adres}/api/wizytowka`, { redirect: 'error', signal: AbortSignal.timeout(8_000), headers: { 'User-Agent': 'otakos.wtf-rejestr' } });
    if (!r.ok) throw new Error(`wizytówka odpowiedziała HTTP ${r.status}`);
    const tekst = await r.text();
    if (tekst.length > MAX_WIZYTOWKA) throw new Error('wizytówka za duża');
    return JSON.parse(tekst);
}

/**
 * ZATWIERDZANIE PRZEZ STÓŁ (2026-10-03, Suweren: „niech też będzie możliwość zatwierdzenia przez Stół”):
 *   · `zatwierdzone()` — plik w repo (start, wpisuje się ręcznie) + ZARZĄDCA (`zarzadca()`: nick i klucz z pliku),
 *   · Katedra z ważnym podpisem, ale bez zatwierdzenia → trafia do OCZEKUJĄCYCH (nick, klucz, kiedy — bez adresu),
 *   · Katedra zarządcy pokazuje oczekujące na Stole (Hub / StoL), a zatwierdzoną listę wysyła tu podpisaną swoim
 *     kluczem (co minutę i po każdej zmianie). Źródło prawdy leży w Katedrze zarządcy — restart strony nic nie gubi
 *     na dłużej niż do jej następnego wysłania.
 */
export function utworzRejestr({ zatwierdzone = () => [], zarzadca = () => null, fetch: fetchFn = fetch, teraz = () => Date.now() } = {}) {
    const online = new Map();   // nick → { nick, adres, motto, moc, widziano, sprawdzono }
    const oczekujace = new Map();   // nick → { nick, klucz, kiedy, powod }
    const ostatnie = new Map();   // nick → { kiedy, ok, wiadomosc } — ostatni meldunek z WŁAŚCIWYM kluczem (powód „offline” dla strony)
    let odZarzadcy = { czas: 0, katedry: [] };

    /** Plik ∪ sam zarządca ∪ lista od zarządcy (wpis z pliku wygrywa; domenę bez wpisu w pliku bierze z listy zarządcy). */
    function wszystkieZatwierdzone() {
        const m = new Map();
        for (const z of odZarzadcy.katedry) m.set(z.nick, z);
        const zDomena = (z) => {
            const odZ = m.get(z.nick);
            return { ...z, domena: z.domena ?? (odZ && odZ.klucz === z.klucz ? odZ.domena : null) ?? null };
        };
        const zr = zarzadca();
        if (zr?.nick && zr?.klucz) m.set(zr.nick, zDomena({ nick: zr.nick, klucz: zr.klucz, domena: zr.domena ?? null }));
        for (const z of zatwierdzone()) m.set(z.nick, zDomena(z));
        return [...m.values()];
    }

    function ustawZatwierdzone(cialo) {
        const odp = (status, wiadomosc) => ({ status, wiadomosc });
        const zr = zarzadca();
        if (!zr?.klucz) return odp(503, 'Rejestr nie ma zarządcy (katedry-zatwierdzone.json → "zarzadca").');
        const { czas, zatwierdzone: lista_, podpis } = cialo ?? {};
        if (typeof czas !== 'string' || !Array.isArray(lista_) || typeof podpis !== 'string' || lista_.length > 500) return odp(400, 'Lista niekompletna.');
        const t = Date.parse(czas);
        if (!Number.isFinite(t) || Math.abs(teraz() - t) > SWIEZOSC_MS) return odp(400, 'Lista nieświeża — sprawdź zegar komputera.');
        if (t <= odZarzadcy.czas) return odp(200, 'Już mam tę albo nowszą listę.');
        let ok = false;
        try { ok = crypto.verify(null, Buffer.from(trescListyZarzadcy({ czas, zatwierdzone: lista_ }), 'utf8'), crypto.createPublicKey({ key: Buffer.from(zr.klucz, 'base64'), format: 'der', type: 'spki' }), Buffer.from(podpis, 'base64')); } catch { ok = false; }
        if (!ok) return odp(401, 'To nie jest podpis zarządcy rejestru.');
        const katedry = lista_.filter((z) => NICK.test(String(z?.nick ?? '')) && typeof z.klucz === 'string' && z.klucz.length < 200)
            .map((z) => ({ nick: z.nick, klucz: z.klucz, domena: typeof z.domena === 'string' ? hostAdresu(`https://${z.domena}`) : null }));
        odZarzadcy = { czas: t, katedry };
        for (const z of katedry) { const o = oczekujace.get(z.nick); if (o?.klucz === z.klucz && (!o.domena || o.domena === z.domena)) oczekujace.delete(z.nick); }
        return odp(200, `Zatwierdzonych od zarządcy: ${katedry.length}.`);
    }

    function listaOczekujacych() {
        const granica = teraz() - OCZEKUJACY_MS;
        for (const [n, o] of oczekujace) if (o.kiedy < granica) oczekujace.delete(n);
        return [...oczekujace.values()].sort((a, b) => b.kiedy - a.kiedy).map((o) => ({ ...o, kiedy: new Date(o.kiedy).toISOString() }));
    }
    function stanZarzadcy() {
        const zr = zarzadca();
        return { zarzadca: zr?.nick ?? null, lista: odZarzadcy.czas ? new Date(odZarzadcy.czas).toISOString() : null, odZarzadcy: odZarzadcy.katedry.length, zPliku: zatwierdzone().length };
    }

    async function meldunek(cialo) {
        const w = await meldunek_(cialo);
        if (w.nick) ostatnie.set(w.nick, { kiedy: teraz(), ok: w.status === 200, wiadomosc: w.wiadomosc });
        return { status: w.status, wiadomosc: w.wiadomosc };
    }
    /** `nick` w odpowiedzi = zapamiętaj powód dla tego nicka (tylko podpis zgodny z kluczem właściciela albo nowa Katedra). */
    async function meldunek_(cialo) {
        const { nick, adres, czas, klucz, podpis } = cialo ?? {};
        const odp = (status, wiadomosc, n = null) => ({ status, wiadomosc, nick: n });
        if (!NICK.test(String(nick ?? ''))) return odp(400, 'Zły nick.');
        if (typeof adres !== 'string' || typeof czas !== 'string' || typeof klucz !== 'string' || typeof podpis !== 'string') return odp(400, 'Meldunek niekompletny.');
        const t = Date.parse(czas);
        if (!Number.isFinite(t) || Math.abs(teraz() - t) > SWIEZOSC_MS) return odp(400, 'Meldunek nieświeży — sprawdź zegar komputera.');
        let ok = false;
        try {
            const pub = crypto.createPublicKey({ key: Buffer.from(klucz, 'base64'), format: 'der', type: 'spki' });
            ok = crypto.verify(null, Buffer.from(trescMeldunku({ nick, adres, czas }), 'utf8'), pub, Buffer.from(podpis, 'base64'));
        } catch { ok = false; }
        if (!ok) return odp(401, 'Podpis się nie zgadza.');
        // Podpis prawdziwy — dopiero teraz pytamy o zatwierdzenie (oczekujące to tylko Katedry z własnym kluczem).
        const wpis = wszystkieZatwierdzone().find((z) => z.nick === nick);
        const host = hostAdresu(adres);
        // Stały adres (nazwany tunel Cloudflare na domenie Suwerena) — zarządca rejestru zatwierdza go razem z nickiem.
        const domena = host && !QUICK.test(host) ? host : null;
        const czekaj = (powod) => {
            if (oczekujace.size < MAX_OCZEKUJACYCH || oczekujace.has(nick)) oczekujace.set(nick, { nick, klucz, ...(domena ? { domena } : {}), kiedy: teraz(), powod });
        };
        if (!wpis || wpis.klucz !== klucz) {
            czekaj(wpis ? 'inny klucz niż zatwierdzony przy tym nicku' : domena ? `nowa Katedra · stały adres ${domena}` : 'nowa Katedra');
            return odp(403, `Nick „${nick}" czeka na zatwierdzenie — zarządca rejestru widzi go teraz na swoim Stole.`, wpis ? null : nick);
        }
        if (!host) return odp(400, 'Adres tunelu musi być https z nazwą domenową — bez portu, ścieżki i IP.', nick);
        // Zarządca sam podpisuje swój adres (to jego rejestr) — jego stała domena nie potrzebuje niczyjej zgody.
        const jestZarzadca = zarzadca()?.nick === nick && zarzadca()?.klucz === klucz;
        if (!adresDozwolony(adres, wpis.domena) && !jestZarzadca) {
            czekaj(`stały adres ${domena} — do zatwierdzenia przy nicku`);
            return odp(403, `Stały adres ${domena} czeka na zatwierdzenie u zarządcy rejestru (Stół). Do tego czasu działa quick tunnel *.trycloudflare.com.`, nick);
        }

        const byl = online.get(nick);
        let motto = byl?.motto ?? '';
        if (!byl || byl.adres !== adres || teraz() - byl.sprawdzono > PONOWNA_WERYFIKACJA_MS) {
            let w;
            try { w = await pobierzWizytowke(fetchFn, adres); }
            catch (e) { return odp(502, `Rejestr nie dostał wizytówki spod ${adres}/api/wizytowka (${e.message}).`, nick); }
            if (w?.nick !== nick || w?.klucz !== klucz) return odp(409, 'Pod adresem jest wizytówka innej Katedry.', nick);
            motto = String(w.motto ?? '').slice(0, 140);
            online.set(nick, { nick, adres, motto, klucz, moc: mocZWizytowki(w.moc), zlecenia: zleceniaZWizytowki(w.zlecenia), mistrz: mistrzZWizytowki(w.mistrz, teraz()), postac: postacZWizytowki(w.postac, adres), gra: graZWizytowki(w.gra), paczkiGier: paczkiGierZWizytowki(w.paczkiGier), gameShow: gameShowZWizytowki(w.gameShow), sklep: sklepZWizytowki(w.sklep, adres), widziano: teraz(), sprawdzono: teraz() });
        } else {
            online.set(nick, { ...byl, widziano: teraz() });
        }
        return odp(200, 'Zameldowana — wizytówka widoczna na otakos.wtf.', nick);
    }

    /** Dla strony „offline”: czy nick jest online i co rejestr odpowiedział na jego ostatni meldunek. */
    function stanKatedry(nick) {
        if (!NICK.test(String(nick ?? ''))) return null;
        const jest = lista().some((k) => k.nick === nick);
        const o = ostatnie.get(nick);
        return { nick, online: jest, meldunek: o ? { ...o, kiedy: new Date(o.kiedy).toISOString() } : null };
    }

    function lista() {
        const granica = teraz() - ZYWOTNOSC_MS;
        const dozwolone = new Map(wszystkieZatwierdzone().map((z) => [z.nick, z.klucz]));
        for (const [nick, w] of online) if (w.widziano < granica || dozwolone.get(nick) !== w.klucz) online.delete(nick);
        return [...online.values()].sort((a, b) => a.nick.localeCompare(b.nick)).map(({ nick, adres, motto, klucz, moc, zlecenia, mistrz, postac, gra, paczkiGier, gameShow, sklep, widziano }) => ({ nick, adres, motto, klucz, ...(moc ? { moc } : {}), ...(zlecenia?.length ? { zlecenia } : {}), ...(mistrz ? { mistrz } : {}), ...(postac ? { postac } : {}), ...(gra ? { gra } : {}), ...(paczkiGier?.length ? { paczkiGier } : {}), ...(gameShow ? { gameShow } : {}), ...(sklep ? { sklep } : {}), widziano: new Date(widziano).toISOString() }));   // klucz: TOST sprawdza nim nadawcę
    }

    return { meldunek, lista, oczekujace: listaOczekujacych, ustawZatwierdzone, stanZarzadcy, stanKatedry };
}
