/**
 * 🌳🌌 Scena Drzewa Gier i Mgławicy Katedr (three.js). Jeden kosmos: drzewo rośnie w punkcie swojej Katedry, więc oddalenie
 * to lot kamery, nie podmiana ekranu. Pień jest wiązką gotyckich służek, które rozchodzą się w konary jak sklepienie
 * wachlarzowe, liście to odłamki witraża w barwie gry, a drzewo wyrasta z rozety.
 *
 * Podpisy i przyciski są zwykłym HTML-em (DrzewoGier.tsx): scena co klatkę tylko ustawia ich miejsce na ekranie.
 */
import * as THREE from 'three';

export interface PienSceny { id: string; barwa: string; znak: string; okladka?: string; galezie: { id: string; znak: string }[]; pusta: boolean }
export interface WezelSceny { id: string; barwa: string; szablon: boolean; online: boolean; pnie: PienSceny[] }
export interface OpcjeSceny { /** podpisy HTML: `g:<gra>`, `v:<gra>/<gałąź>`, `k:<Katedra>` */ etykiety: Map<string, HTMLElement>; spokojnie: boolean; naZmiane: (widok: 'drzewo' | 'mglawica', wezel: string) => void }
export interface Scena { ustaw(wezly: WezelSceny[]): void; idz(widok: 'drzewo' | 'mglawica', wezel: string, gra: string | null): void; miejscePanelu(szer: number, wys: number): void; sprzatnij(): void }

const FOV = 42, SRODEK_Y = 6.3, DALEKO = 350, tau = Math.PI * 2;
const los = (z: number) => () => { z |= 0; z = z + 0x6d2b79f5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const kolor = (barwa: string, jasnosc = 0.6) => { const [h, s] = barwa.split(' '); return new THREE.Color().setHSL((Number(h) || 0) / 360, (parseFloat(s) || 50) / 100, jasnosc); };
/** Shadery drzewa liczą barwy wprost w sRGB (sprajty i mapy — liniowo, jak w three). */
const ekran = (c: THREE.Color) => c.clone().convertLinearToSRGB();
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function plotno(n: number, f: (c: CanvasRenderingContext2D, n: number) => void) { const p = document.createElement('canvas'); p.width = p.height = n; f(p.getContext('2d')!, n); const t = new THREE.CanvasTexture(p); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const poswiata = () => plotno(128, (c, n) => { const g = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)'); g.addColorStop(0.45, 'rgba(255,255,255,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, n, n); });

/** Medalion: okrągła kwatera witraża — znak albo okładka w środku, dookoła ołowiane szprosy z barwnym szkłem. */
function medalion(barwa: string, znak: string, okladka: string | undefined, pusty: boolean) {
  const [h, s] = barwa.split(' '), szklo = (l: number, a = 1) => `hsl(${h} ${s} ${l}% / ${a})`;
  let obraz: HTMLImageElement | null = null;
  const rysuj = (c: CanvasRenderingContext2D, n: number) => {
    const r = n / 2; c.clearRect(0, 0, n, n); c.save(); c.translate(r, r);
    if (pusty) { c.setLineDash([n * 0.05, n * 0.04]); c.lineWidth = n * 0.022; c.strokeStyle = szklo(74, 0.9); c.fillStyle = 'rgba(9,13,32,.62)'; c.beginPath(); c.arc(0, 0, r * 0.8, 0, tau); c.fill(); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.75; }
    else {
      const L = 16; for (let i = 0; i < L; i++) { c.beginPath(); c.arc(0, 0, r * 0.96, i / L * tau, (i + 1) / L * tau); c.arc(0, 0, r * 0.7, (i + 1) / L * tau, i / L * tau, true); c.closePath(); c.fillStyle = szklo([48, 62, 54, 70][i % 4]); c.fill(); c.lineWidth = n * 0.014; c.strokeStyle = '#0a0e22'; c.stroke(); }
      c.beginPath(); c.arc(0, 0, r * 0.7, 0, tau); const g = c.createRadialGradient(0, -r * 0.2, 0, 0, 0, r * 0.75); g.addColorStop(0, szklo(30)); g.addColorStop(1, szklo(11)); c.fillStyle = g; c.fill(); c.lineWidth = n * 0.02; c.strokeStyle = '#0a0e22'; c.stroke();
    }
    if (obraz) { c.save(); c.beginPath(); c.arc(0, 0, r * 0.68, 0, tau); c.clip(); const w = obraz.naturalWidth, hh = obraz.naturalHeight, k = r * 1.38 / Math.min(w, hh); c.drawImage(obraz, -w * k / 2, -hh * k / 2, w * k, hh * k); c.restore(); }
    else { c.font = `${n * 0.36}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = szklo(82); c.fillText(znak, 0, n * 0.02); }
    c.restore();
  };
  const t = plotno(256, rysuj);
  if (okladka) { const i = new Image(); i.onload = () => { obraz = i; rysuj((t.image as HTMLCanvasElement).getContext('2d')!, 256); t.needsUpdate = true; }; i.src = okladka; }
  return t;
}

/** Zwężająca się rurka po krzywej: pozycja, normalna, t wzdłuż, barwa. Dokłada się do wspólnych tablic. */
interface Siatka { p: number[]; n: number[]; t: number[]; b: number[]; f: number[]; i: number[] }
const pusta = (): Siatka => ({ p: [], n: [], t: [], b: [], f: [], i: [] });
function rurka(s: Siatka, pkt: THREE.Vector3[], odcinki: number, r0: number, r1: number, b: THREE.Color, faza: number, boki = 6, korzen = 0.001) {
  const k = new THREE.CatmullRomCurve3(pkt, false, 'centripetal'), P = k.getSpacedPoints(odcinki), baza = s.p.length / 3, osN = V(0, 0, 1), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3();
  for (let i = 0; i <= odcinki; i++) {
    const t = i / odcinki; T.copy(P[Math.min(odcinki, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize(); N.copy(osN).addScaledVector(T, -osN.dot(T)).normalize(); osN.copy(N); B.crossVectors(T, N);
    const r = (r0 + (r1 - r0) * Math.pow(t, 0.75)) * (0.06 + 0.94 * Math.min(1, t / korzen));
    for (let j = 0; j <= boki; j++) { const a = j / boki * tau, x = Math.cos(a), y = Math.sin(a), nx = N.x * x + B.x * y, ny = N.y * x + B.y * y, nz = N.z * x + B.z * y; s.p.push(P[i].x + nx * r, P[i].y + ny * r, P[i].z + nz * r); s.n.push(nx, ny, nz); s.t.push(t); s.b.push(b.r, b.g, b.b); s.f.push(faza); }
  }
  for (let i = 0; i < odcinki; i++) for (let j = 0; j < boki; j++) { const a = baza + i * (boki + 1) + j, c = a + boki + 1; s.i.push(a, c, a + 1, a + 1, c, c + 1); }
}
function geometria(s: Siatka) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(s.n, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(s.t, 1)); g.setAttribute('aB', new THREE.Float32BufferAttribute(s.b, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(s.f, 1)); g.setIndex(s.i); return g; }
const KONAR_V = `attribute float aT; attribute vec3 aB; attribute float aF; varying float vT; varying vec3 vB; varying float vF; varying vec3 vN; varying vec3 vE; varying float vY;
void main(){ vT=aT; vB=aB; vF=aF; vN=normalize(normalMatrix*normal); vec4 e=modelViewMatrix*vec4(position,1.); vE=normalize(-e.xyz); vY=position.y; gl_Position=projectionMatrix*e; }`;
const KONAR_F = `uniform float uCzas,uJest,uWzrost,uSciszone; varying float vT; varying vec3 vB; varying float vF; varying vec3 vN; varying vec3 vE; varying float vY;
void main(){ if(vT>uWzrost) discard; float r=pow(1.-max(dot(vN,vE),0.),2.2), sw=.5+.5*dot(vN,normalize(vec3(-.45,.75,.5)));
 vec3 kam=mix(vec3(.05,.065,.15),vec3(.3,.35,.6),sw*sw); vec3 c=mix(kam,kam*.4+vB*.42,smoothstep(.3,.95,vT)); c+=mix(vec3(.35,.45,.85),vB,smoothstep(.15,.6,vT))*r*.55;
 float f=fract(vT*1.5-uCzas*.11+vF); float puls=smoothstep(.9,1.,f)*(1.-smoothstep(.995,1.,f)); c+=vB*puls*1.5; c+=vec3(1.,.78,.42)*exp(-max(vY+.6,0.)*1.1)*.55; c=mix(c,vec3(.05,.065,.13),uSciszone*.72); gl_FragColor=vec4(c,uJest);
}`;
const LISC_V = `attribute vec3 aB; attribute vec4 aL; uniform float uCzas; varying vec3 vB; varying vec2 vP; varying float vS;
void main(){ vB=aB; vP=position.xy; float w=uCzas*(.5+aL.y*.5)+aL.x*6.28; vec4 p=instanceMatrix*vec4(position,1.); p.x+=sin(w)*.06; p.y+=cos(w*.8)*.05; vS=.5+.5*sin(uCzas*.6*(1.+aL.z)+aL.x*20.); vec4 e=modelViewMatrix*p; gl_Position=projectionMatrix*e; }`;
const LISC_F = `uniform float uJest; varying vec3 vB; varying vec2 vP; varying float vS;
void main(){ float zyla=1.-smoothstep(.0,.05,abs(vP.x)); vec3 c=vB*(.42+.75*vS)+vec3(1.)*pow(vS,18.)*.32; c=mix(c,vec3(.03,.04,.1),zyla*.55); gl_FragColor=vec4(c,.88*uJest);
}`;
/** Rozeta, z której wyrasta drzewo: maswerk liczony w shaderze. */
const ROZETA_F = `uniform float uCzas,uJest; uniform vec3 uB; varying vec2 vP;
void main(){ float r=length(vP), a=atan(vP.y,vP.x); if(r>1.) discard; float n=12., s=abs(fract(a/6.28318*n)-.5)*2.; float plat=smoothstep(.02,.07,abs(r-(.62+.2*sqrt(max(0.,1.-s*s)))))*smoothstep(.012,.035,abs(r-.42))*smoothstep(.012,.035,abs(r-.94)); float szpr=mix(1.,smoothstep(.03,.09,1.-s),step(.42,r)*step(r,.94)); float szklo=plat*szpr;
 vec3 b1=mix(vec3(.98,.66,.28),uB,step(.62,r)), c=mix(b1,vec3(.33,.45,.95),step(.5,fract(a/6.28318*n*.5))*step(.42,r)); c*=.32+.3*sin(uCzas*.5+a*3.+r*5.)*.5+.25; float zar=exp(-r*3.2); c=c*szklo+vec3(1.,.8,.5)*zar*1.1; gl_FragColor=vec4(c,(szklo*.85+.12+zar)*uJest*smoothstep(1.,.93,r));
}`;
const NIEBO_F = `varying vec2 vP; float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float sz(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*sz(p); p=p*2.03+7.1; a*=.5; } return s; }
void main(){ float fi=vP.x*3.14159, te=vP.y*1.5708; vec3 d=vec3(cos(te)*cos(fi),sin(te),cos(te)*sin(fi)); vec3 q=d*2.1+fbm(d*2.4)*1.1; float m=fbm(q), k=fbm(q*1.7+9.), pas=exp(-pow((d.y+.22*d.x-.05)*2.1,2.)); float g=smoothstep(.42,.86,m)*(.35+pas);
 vec3 c=vec3(.012,.018,.052)+vec3(.02,.035,.1)*pas; c+=mix(vec3(.09,.16,.42),vec3(.36,.12,.33),smoothstep(.35,.7,k))*g*.85; c+=vec3(.55,.34,.16)*smoothstep(.62,.95,m*k*2.1)*pas*.5; c*=1.-.55*smoothstep(.5,.75,fbm(q*2.3+3.))*pas; gl_FragColor=vec4(pow(c,vec3(2.2)),1.); }`;

/** Miejsca gier: szeroko jak wachlarz, a na pionowym ekranie po dwóch stronach pnia. */
function miejsca(n: number, pion: boolean) {
  return Array.from({ length: n }, (_, i) => {
    if (n === 1) return V(0, 11, 0);
    if (pion) return V((i % 2 ? 1 : -1) * (i === n - 1 && n % 2 ? 0 : 3), 3.9 + i * (9.2 / Math.max(3, n - 1)), i % 2 ? 0.8 : -0.4);
    const t = i / (n - 1) * 2 - 1; return V(t * Math.min(9.4, 3.2 + n * 1.3), 12.4 - t * t * 5.2, i % 2 ? 1.5 : -0.9);
  });
}
/** Kierunki gałęzi jednej gry: wachlarz na zewnątrz od pnia; ostatni to wolna gałąź dla innych twórców. */
function kierunki(p: THREE.Vector3, n: number, pion: boolean) {
  const os = Math.atan2(p.x * 0.9, Math.max(0.5, p.y - 5)), rozstaw = Math.min(0.78, Math.PI * 1.1 / n), r = pion ? 2.7 : 3.5;
  return Array.from({ length: n }, (_, j) => { const a = os + (j - (n - 1) / 2) * rozstaw; return V(p.x + Math.sin(a) * r, p.y + Math.cos(a) * r, p.z + 0.5); });
}

interface Drzewo { grupa: THREE.Group; mat: THREE.ShaderMaterial[]; galezie: Map<string, { m: THREE.ShaderMaterial; w: number; sprajty: THREE.Sprite[] }>; pnie: Map<string, { p: THREE.Vector3; s: THREE.Sprite; h: THREE.Sprite; konary: THREE.ShaderMaterial }>; punkty: Map<string, { p: THREE.Vector3; r: number; gra: string | null }>; pion: boolean }

export function utworzScene(plotnoGl: HTMLCanvasElement, op: OpcjeSceny): Scena {
  const gl = new THREE.WebGLRenderer({ canvas: plotnoGl, antialias: true, powerPreference: 'high-performance' }); gl.setClearColor(0x03050f);
  const swiat = new THREE.Scene(), kam = new THREE.PerspectiveCamera(FOV, 1, 0.5, 4000), blask = poswiata(), zegar = { t: 0 };
  const jednostki = { czas: { value: 0 } }; let dpr = Math.min(devicePixelRatio || 1, 1.75), W = 1, H = 1;

  // Niebo pieczone raz do tekstury: potem kosztuje jedno próbkowanie na piksel.
  const cel = new THREE.WebGLRenderTarget(2048, 1024, { type: THREE.HalfFloatType }); { const s = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vP; void main(){ vP=position.xy; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: NIEBO_F, depthTest: false })); s.add(m); gl.setRenderTarget(cel); gl.render(s, kam); gl.setRenderTarget(null); m.geometry.dispose(); m.material.dispose(); }
  cel.texture.wrapS = THREE.RepeatWrapping;
  const niebo = new THREE.Mesh(new THREE.SphereGeometry(2200, 40, 24), new THREE.MeshBasicMaterial({ map: cel.texture, side: THREE.BackSide, depthWrite: false })); niebo.renderOrder = -10; swiat.add(niebo);

  const punktyMat = (rozmiar: number, najw: number) => new THREE.ShaderMaterial({ uniforms: { uCzas: jednostki.czas, uD: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aB; attribute float aR; uniform float uCzas,uD; varying vec3 vB; void main(){ vec4 e=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*e; float m=.72+.28*sin(uCzas*(.6+aR)+aR*40.); vB=aB*m; gl_PointSize=clamp(aR*${rozmiar.toFixed(1)}/-e.z,1.1,${najw.toFixed(1)})*uD; }`,
    fragmentShader: 'varying vec3 vB; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); gl_FragColor=vec4(vB*a*a,1.);}' });
  const chmura = (n: number, f: (i: number, r: () => number) => [THREE.Vector3, THREE.Color, number], mat: THREE.ShaderMaterial, ziarno: number) => { const r = los(ziarno), p: number[] = [], b: number[] = [], a: number[] = []; for (let i = 0; i < n; i++) { const [v, c, s] = f(i, r); p.push(v.x, v.y, v.z); const e = ekran(c); b.push(e.r, e.g, e.b); a.push(s); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(b, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(a, 1)); const o = new THREE.Points(g, mat); o.frustumCulled = false; return o; };
  const matGwiazd = punktyMat(1500, 3.4), matPylu = punktyMat(620, 9);
  const zimne = [new THREE.Color('#cfdcff'), new THREE.Color('#ffe2b8'), new THREE.Color('#9db8ff'), new THREE.Color('#ffd0e2')];
  swiat.add(chmura(2600, (_, r) => { const u = r() * 2 - 1, a = r() * tau, q = Math.sqrt(1 - u * u), R = 1100 + r() * 700; return [V(q * Math.cos(a) * R, u * R, q * Math.sin(a) * R), zimne[Math.floor(r() * 4)].clone().multiplyScalar(0.35 + r() * 0.65), 0.4 + Math.pow(r(), 5) * 2.4]; }, matGwiazd, 11));
  // Pył Mgławicy: dwa ramiona spirali wokół jej środka. Przy oddalaniu daje głębię i kierunek ruchu.
  const pyl = chmura(5200, (i, r) => { const q = Math.pow(r(), 0.62) * 330, a = q * 0.0125 + (i % 2) * Math.PI + (r() - 0.5) * (0.5 + 60 / (q + 40)), y = (r() + r() - 1) * (26 + 26 * Math.exp(-q / 90)); return [V(Math.cos(a) * q, y, Math.sin(a) * q), kolor(`${[222, 318, 34, 200][Math.floor(r() * 4)]} 70%`, 0.42 + r() * 0.2).multiplyScalar(0.3 + r() * 0.75), 0.7 + r() * r() * 3.4]; }, matPylu, 5); swiat.add(pyl);

  // Obłoki Mgławicy: miękkie plamy barwy wzdłuż ramion, widoczne dopiero z daleka.
  const obloki = new THREE.Group(); { const r = los(21), mapa = plotno(256, (c, n) => { const q = los(3); for (let i = 0; i < 46; i++) { const a = q() * tau, d = Math.pow(q(), 0.8) * n * 0.27, x = n / 2 + Math.cos(a) * d, y = n / 2 + Math.sin(a) * d, R = n * (0.09 + q() * 0.13), g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,255,255,${0.05 + q() * 0.08})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, n, n); } });
    for (let i = 0; i < 30; i++) { const q = 24 + i * 8.6, a = q * 0.0125 + (i % 2) * Math.PI + (r() - 0.5) * 0.7, m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: mapa, color: kolor(['224 80%', '292 62%', '30 82%', '206 78%', '334 62%'][Math.floor(r() * 5)], 0.5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.position.set(Math.cos(a) * q, (r() - 0.5) * 26, Math.sin(a) * q); m.rotation.set(-Math.PI / 2 + (r() - 0.5) * 0.5, 0, r() * tau, 'YXZ'); m.scale.setScalar(110 + r() * 120); m.renderOrder = -5; obloki.add(m); } swiat.add(obloki); }

  const sprajt = (t: THREE.Texture, r: number, dod = false, b?: THREE.Color) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: dod, ...(dod ? { blending: THREE.AdditiveBlending } : {}), ...(b ? { color: b } : {}) })); s.scale.setScalar(r); return s; };
  const konarMat = (wzrost: number) => new THREE.ShaderMaterial({ uniforms: { uCzas: jednostki.czas, uJest: { value: 1 }, uWzrost: { value: wzrost }, uSciszone: { value: 0 } }, vertexShader: KONAR_V, fragmentShader: KONAR_F, transparent: true });

  function zbudujDrzewo(w: WezelSceny, pion: boolean): Drzewo {
    const grupa = new THREE.Group(), mat: THREE.ShaderMaterial[] = [], galezie: Drzewo['galezie'] = new Map(), pnie: Drzewo['pnie'] = new Map(), punkty: Drzewo['punkty'] = new Map(), M = miejsca(w.pnie.length, pion), r = los(w.id.length * 97 + 13);
    const n = w.pnie.length, liscie: { p: THREE.Vector3; b: THREE.Color }[] = [];
    w.pnie.forEach((g, i) => {
      const bs = kolor(g.barwa, 0.62), b = ekran(kolor(g.barwa, 0.52)), S = pusta(), P = M[i], sluzki = n > 4 ? 3 : 4, osady: THREE.Vector3[] = [];
      for (let k = 0; k < sluzki; k++) {
        const a = (i * sluzki + k) / (n * sluzki) * tau + 0.3, skret = 1.1, h = Math.max(2.6, P.y * 0.42), rk = (u: number) => 0.62 - u * 0.2, kol = (u: number) => V(Math.cos(a + u * skret) * rk(u), 0.9 + u * h, Math.sin(a + u * skret) * rk(u));
        const lek = V(Math.cos(a * 3 + k) * 0.5, (k - 1) * 0.35, Math.sin(a * 5 + k) * 0.6), wez = kol(1), lok = wez.clone().lerp(P, 0.42).add(V(-P.x * 0.12, 0.9, 0)).add(lek);
        const pkt = [V(Math.cos(a - 0.25) * 4.6, -0.62, Math.sin(a - 0.25) * 4.6), V(Math.cos(a) * 1.7, -0.25, Math.sin(a) * 1.7), kol(0), kol(0.5), wez, lok, wez.clone().lerp(P, 0.8).add(lek.multiplyScalar(0.45)).add(V(0, 0.35, 0)), P.clone().add(V(0, 0, -0.5))];
        rurka(S, pkt, 96, 0.17, 0.055, b, r(), 6, 0.2); osady.push(lok, pkt[6]);
        // Odrośla: krótkie żebra z liśćmi.
        for (let q = 0; q < 4; q++) { const z = lok.clone().lerp(P, q / 4 + r() * 0.15), d = V((r() - 0.5) * 2.6 + Math.sign(P.x) * 0.5, 0.5 + r() * 1.7, (r() - 0.7) * 2.8), kon = z.clone().add(d); const T = pusta(); rurka(T, [z, z.clone().addScaledVector(d, 0.5).add(V(0, 0.25, 0)), kon], 14, 0.045, 0.008, b, r(), 4); const o = S.p.length / 3; S.p.push(...T.p); S.n.push(...T.n); S.t.push(...T.t.map((x) => 0.75 + x * 0.25)); S.b.push(...T.b); S.f.push(...T.f); S.i.push(...T.i.map((x) => x + o)); for (let l = 0; l < 20; l++) liscie.push({ p: z.clone().lerp(kon, 0.35 + r() * 0.75).add(V((r() - 0.5) * 0.9, (r() - 0.5) * 0.8, (r() - 0.5) * 0.9)), b }); }
      }
      const km = konarMat(1); mat.push(km); grupa.add(new THREE.Mesh(geometria(S), km));
      for (let l = 0; l < 150; l++) { const a = r() * tau, q = 1.1 + r() * 1.3; liscie.push({ p: P.clone().add(V(Math.cos(a) * q, Math.sin(a) * q * 0.75 + 0.2, (r() - 0.5) * 1.8 - 1.1)), b }); }
      const s = sprajt(medalion(g.barwa, g.znak, g.okladka, g.pusta), 2.1), hal = sprajt(blask, 5.4, true, bs.clone().multiplyScalar(g.pusta ? 0.2 : 0.5)); s.position.copy(P); hal.position.copy(P); s.renderOrder = 5; hal.renderOrder = 4; grupa.add(hal, s); pnie.set(g.id, { p: P, s, h: hal, konary: km }); punkty.set(`g:${g.id}`, { p: P, r: 1.05, gra: null });
      // Gałęzie z wersjami: rosną dopiero po wybraniu gry.
      if (!w.szablon) { const G = pusta(), wszystkie = [...g.galezie, { id: 'wolna', znak: '＋' }], K = kierunki(P, wszystkie.length, pion), sprajty: THREE.Sprite[] = []; wszystkie.forEach((x, j) => { const wolna = x.id === 'wolna', k = K[j], bb = wolna ? ekran(new THREE.Color('#7f8bb8')) : b; for (let q = 0; q < 2; q++) rurka(G, [P.clone().add(V(0, 0, -0.5)), P.clone().lerp(k, 0.5).add(V((q - 0.5) * 0.5, 0.22, (q - 0.5) * 0.7)), k.clone().add(V(0, 0, -0.3))], 26, 0.06, 0.028, bb, j * 0.31 + q * 0.4, 5); const sp = sprajt(medalion(wolna ? '226 26%' : g.barwa, x.znak, undefined, wolna || g.pusta), 1.15); sp.position.copy(k); sp.renderOrder = 6; sp.material.opacity = 0; grupa.add(sp); sprajty.push(sp); punkty.set(`v:${g.id}/${x.id}`, { p: k, r: 0.58, gra: g.id }); }); const m = konarMat(0); mat.push(m); grupa.add(new THREE.Mesh(geometria(G), m)); galezie.set(g.id, { m, w: 0, sprajty }); }
    });
    // Liście: ostrołukowe odłamki szkła.
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.24, 0, 0.085, 0.05, 0, 0.06, -0.12, 0, 0, -0.18, 0, -0.06, -0.12, 0, -0.085, 0.05, 0], 3)); g.setIndex([0, 5, 1, 5, 4, 1, 4, 2, 1, 4, 3, 2]); const m = new THREE.ShaderMaterial({ uniforms: { uCzas: jednostki.czas, uJest: { value: 1 } }, vertexShader: LISC_V, fragmentShader: LISC_F, side: THREE.DoubleSide, transparent: true, depthWrite: false }); mat.push(m); const I = new THREE.InstancedMesh(g, m, liscie.length), B = new Float32Array(liscie.length * 3), L = new Float32Array(liscie.length * 4), o = new THREE.Object3D(), c = new THREE.Color(); liscie.forEach((l, i) => { o.position.copy(l.p); o.rotation.set((r() - 0.5) * 1.6, (r() - 0.5) * 2.2, r() * tau); o.scale.setScalar(0.55 + r() * 0.95); o.updateMatrix(); I.setMatrixAt(i, o.matrix); c.copy(l.b).offsetHSL((r() - 0.5) * 0.09, 0, (r() - 0.5) * 0.2); if (r() < 0.12) c.setRGB(1, 0.78, 0.46); B.set([c.r, c.g, c.b], i * 3); L.set([r(), r(), r(), 0], i * 4); }); g.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 3)); g.setAttribute('aL', new THREE.InstancedBufferAttribute(L, 4)); I.frustumCulled = false; I.renderOrder = 2; grupa.add(I); }
    { const m = new THREE.ShaderMaterial({ uniforms: { uCzas: jednostki.czas, uJest: { value: 1 }, uB: { value: ekran(kolor(w.barwa, 0.58)) } }, vertexShader: 'varying vec2 vP; void main(){ vP=position.xy/6.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: ROZETA_F, transparent: true, depthWrite: false, side: THREE.DoubleSide }); mat.push(m); const d = new THREE.Mesh(new THREE.CircleGeometry(6, 72), m); d.rotation.x = -Math.PI / 2; d.position.y = -0.7; d.renderOrder = -1; grupa.add(d); }
    return { grupa, mat, galezie, pnie, punkty, pion };
  }
  const zwolnij = (o: THREE.Object3D) => o.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose?.(); const mt = m.material as (THREE.Material & { map?: THREE.Texture | null }) | undefined; if (mt) { if (mt.map && mt.map !== blask) mt.map.dispose(); mt.dispose(); } });

  let wezly: WezelSceny[] = [], sprawdzian = ''; const gwiazdy = new Map<string, { p: THREE.Vector3; rdzen: THREE.Sprite; hal: THREE.Sprite; b: THREE.Color }>();
  let drzewo: Drzewo | null = null, aktywny = '', widok: 'drzewo' | 'mglawica' = 'drzewo', gra: string | null = null;
  const etykiety = op.etykiety;
  // Stan kamery: z = 0 przy drzewie, 1 w Mgławicy; odległość rośnie wykładniczo, więc lot ma stałe tempo dla oka.
  let z = op.spokojnie ? 0 : 0.32, zCel = 0, yaw = 0, yawCel = 0, pitch = 0.1, pitchCel = 0.1, ognisko = 0, skala = 1, skalaCel = 1; const wokol = V(0, SRODEK_Y, 0), wokolCel = V(0, SRODEK_Y, 0), srodekM = V(0, 0, 0), panel = { x: 0, y: 0, cx: 0, cy: 0 };

  function posadzDrzewo() { if (drzewo) { swiat.remove(drzewo.grupa); zwolnij(drzewo.grupa); drzewo = null; } const w = wezly.find((x) => x.id === aktywny); if (!w) return; drzewo = zbudujDrzewo(w, W / H < 0.8); drzewo.grupa.position.copy(gwiazdy.get(w.id)!.p); swiat.add(drzewo.grupa); }
  function ustaw(l: WezelSceny[]) {
    const nowy = JSON.stringify(l); if (nowy === sprawdzian) return; const stary = wezly.find((x) => x.id === aktywny); sprawdzian = nowy; wezly = l;
    for (const g of gwiazdy.values()) { swiat.remove(g.rdzen, g.hal); zwolnij(g.rdzen); (g.hal.material as THREE.Material).dispose(); } gwiazdy.clear();
    l.forEach((w, i) => { const a = 0.9 + i * 2.39996, R = i ? 74 + 31 * Math.sqrt(i) : 26, p = V(Math.cos(a) * R, i ? ((i * 37) % 5 - 2) * 13 : 0, Math.sin(a) * R), b = kolor(w.barwa, 0.66), rdzen = sprajt(medalion(w.barwa, w.szablon ? '＋' : i ? '✦' : '⛪', undefined, w.szablon), 1), hal = sprajt(blask, 1, true, b.clone().multiplyScalar(w.szablon ? 0.65 : 1)); rdzen.position.copy(p); hal.position.copy(p); rdzen.renderOrder = 8; hal.renderOrder = 7; swiat.add(hal, rdzen); gwiazdy.set(w.id, { p, rdzen, hal, b }); });
    if (!gwiazdy.has(aktywny)) aktywny = l[0]?.id ?? ''; if (!drzewo || JSON.stringify(stary) !== JSON.stringify(l.find((x) => x.id === aktywny))) posadzDrzewo(); else drzewo.grupa.position.copy(gwiazdy.get(aktywny)!.p);
  }
  function idz(v: 'drzewo' | 'mglawica', w: string, g: string | null) { if (gwiazdy.has(w) && w !== aktywny) { aktywny = w; posadzDrzewo(); } if (v !== widok || g !== gra) { yawCel = v === 'mglawica' ? yaw : 0; pitchCel = v === 'mglawica' ? 0.62 : 0.1; skalaCel = 1; } widok = v; gra = v === 'drzewo' && g && drzewo?.pnie.has(g) ? g : null; zCel = v === 'mglawica' ? 1 : 0; }

  const rozmiar = () => { const r = plotnoGl.parentElement!.getBoundingClientRect(); if (!r.width || !r.height) return; const pion = r.width / r.height < 0.8; W = r.width; H = r.height; gl.setPixelRatio(dpr); gl.setSize(W, H, false); matGwiazd.uniforms.uD.value = matPylu.uniforms.uD.value = dpr; kam.aspect = W / H; if (drzewo && drzewo.pion !== pion) posadzDrzewo(); };
  const obs = new ResizeObserver(rozmiar); obs.observe(plotnoGl.parentElement!); rozmiar();

  // Palec i mysz: przeciąganie obraca, kółko i szczypanie zbliża; za progiem przechodzi się między Drzewem a Mgławicą.
  const palce = new Map<number, { x: number; y: number }>(); let rozstaw = 0;
  const przybliz = (k: number) => { const s = skalaCel * k; if (widok === 'drzewo') { if (s > 1.75) { op.naZmiane('mglawica', aktywny); return; } skalaCel = Math.max(0.55, s); } else { if (s < 0.6) { op.naZmiane('drzewo', najblizszy()); return; } skalaCel = Math.min(1.25, s); } };
  const najblizszy = () => { let n = aktywny, d = Infinity; const v = V(0, 0, 0); for (const [id, g] of gwiazdy) { v.copy(g.p).project(kam); const q = Math.hypot(v.x, v.y); if (v.z < 1 && q < d) { d = q; n = id; } } return d < 0.45 ? n : aktywny; };
  const wDol = (e: PointerEvent) => { palce.set(e.pointerId, { x: e.clientX, y: e.clientY }); plotnoGl.setPointerCapture(e.pointerId); rozstaw = 0; };
  const ruch = (e: PointerEvent) => { const p = palce.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (palce.size === 2) { const [a, b] = [...palce.values()], r = Math.hypot(a.x - b.x, a.y - b.y); if (rozstaw) przybliz(rozstaw / r); rozstaw = r; return; } yawCel -= dx * 0.0045; pitchCel += dy * 0.003; if (widok === 'drzewo') { yawCel = THREE.MathUtils.clamp(yawCel, -0.95, 0.95); pitchCel = THREE.MathUtils.clamp(pitchCel, -0.08, 0.75); } else pitchCel = THREE.MathUtils.clamp(pitchCel, 0.08, 1.35); };
  const wGore = (e: PointerEvent) => { palce.delete(e.pointerId); rozstaw = 0; };
  const kolko = (e: WheelEvent) => { e.preventDefault(); przybliz(Math.exp(THREE.MathUtils.clamp(e.deltaY * (e.deltaMode === 1 ? 24 : 1), -160, 160) * 0.0021)); };
  plotnoGl.addEventListener('pointerdown', wDol); plotnoGl.addEventListener('pointermove', ruch); plotnoGl.addEventListener('pointerup', wGore); plotnoGl.addEventListener('pointercancel', wGore); plotnoGl.addEventListener('wheel', kolko, { passive: false });

  const v = V(0, 0, 0), tmp = V(0, 0, 0), gladko = (a: number, b: number, x: number) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  function klatka(dt: number) {
    zegar.t += op.spokojnie ? 0 : dt; jednostki.czas.value = zegar.t; const k = (s: number) => 1 - Math.exp(-dt * (op.spokojnie ? s * 4 : s));
    const roznica = zCel - z; z += Math.sign(roznica) * Math.min(Math.abs(roznica), Math.abs(roznica) * k(2.3) + dt * 0.04); ognisko += ((gra ? 1 : 0) - ognisko) * k(3.4); yaw += (yawCel - yaw) * k(6); pitch += (pitchCel - pitch) * k(widok === 'mglawica' ? 2.2 : 4); skala += (skalaCel - skala) * k(7); panel.x += (panel.cx - panel.x) * k(5); panel.y += (panel.cy - panel.y) * k(5);
    // Mgławica obraca się sama, ale staje, gdy ktoś celuje w Katedrę.
    if (widok === 'mglawica' && !palce.size && !op.spokojnie && !plotnoGl.parentElement!.querySelector('button:hover, button:focus-visible')) yawCel += dt * 0.018;
    const dom = gwiazdy.get(aktywny); if (!dom || !drzewo) return;
    const pion = drzewo.pion, wolneW = Math.max(200, W - panel.x * 2) / Math.max(200, H - panel.y * 2), polT = Math.tan(FOV * Math.PI / 360), szer = pion ? 10.8 : Math.min(24, 11 + drzewo.pnie.size * 2.6), odDrzewa = Math.max(19.6 / (2 * polT), szer / (2 * polT * wolneW)) * (H / Math.max(200, H - panel.y * 2)), odGry = Math.max(9.4 / (2 * polT), (pion ? 8.6 : 9.8) / (2 * polT * wolneW)) * (H / Math.max(200, H - panel.y * 2));
    const g = gra ? drzewo.pnie.get(gra)! : null; wokolCel.set(0, pion ? 7.2 : SRODEK_Y, 0); if (g) { wokolCel.copy(g.p); tmp.set(g.p.x, Math.max(0, g.p.y - 5), 0).normalize(); wokolCel.addScaledVector(tmp, pion ? 1 : 1.2); } wokol.lerp(wokolCel, k(3.4));
    const D0 = (odDrzewa + (odGry - odDrzewa) * ognisko) * (widok === 'drzewo' ? skala : 1), D1 = DALEKO * Math.max(1, 1.3 / (W / H)) * (widok === 'mglawica' ? skala : 1), D = Math.exp(Math.log(D0) + (Math.log(D1) - Math.log(D0)) * z), ku = gladko(0.35, 1, z);
    v.copy(dom.p).add(wokol).lerp(srodekM, ku); kam.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(D).add(v); kam.lookAt(v); kam.near = Math.max(0.3, D * 0.02); kam.far = 5200; kam.setViewOffset(W, H, panel.x, panel.y, W, H); kam.updateProjectionMatrix(); kam.updateMatrixWorld(); niebo.position.copy(kam.position);
    const jest = 1 - gladko(0.42, 0.72, z); drzewo.grupa.visible = jest > 0.01; for (const m of drzewo.mat) m.uniforms.uJest.value = jest;
    for (const [id, x] of drzewo.pnie) { const cicho = gra && gra !== id ? ognisko : 0; x.konary.uniforms.uSciszone.value = cicho; x.s.material.opacity = jest * (1 - cicho * 0.72); x.h.material.opacity = jest * (1 - cicho * 0.85); }
    for (const [id, x] of drzewo.galezie) { x.w += ((gra === id ? 1 : 0) - x.w) * k(gra === id ? 2.6 : 6); x.m.uniforms.uWzrost.value = x.w * 1.02; x.sprajty.forEach((s) => { const o = gladko(0.72, 0.98, x.w); s.material.opacity = o * jest; s.scale.setScalar(1.15 * (0.4 + 0.6 * o)); }); }
    const dal = gladko(0.4, 0.8, z); obloki.visible = dal > 0.01; for (const o of obloki.children) ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = dal * 0.36; for (const [id, x] of gwiazdy) { const d = kam.position.distanceTo(x.p), r = d * (id === aktywny ? 0.075 : 0.058), o = dal; x.rdzen.scale.setScalar(r); x.hal.scale.setScalar(r * 3); x.rdzen.material.opacity = o; x.hal.material.opacity = Math.max(o * 0.9, id === aktywny ? 0 : 0.35); }
    for (const [klucz, el] of etykiety) {
      let widac = 0, r = 0; if (klucz.startsWith('k:')) { const x = gwiazdy.get(klucz.slice(2)); if (x) { v.copy(x.p); widac = dal; r = (klucz.slice(2) === aktywny ? 0.0375 : 0.029) * H / (2 * polT); } } else { const x = drzewo.punkty.get(klucz); if (x) { v.copy(x.p).add(drzewo.grupa.position); widac = jest; if (x.gra) widac *= gra === x.gra ? gladko(0.75, 1, drzewo.galezie.get(x.gra)!.w) : 0; else if (gra) widac *= klucz === `g:${gra}` ? 1 : 1 - ognisko; r = x.r * H / (2 * polT * kam.position.distanceTo(v)); } }
      v.project(kam); if (v.z > 1) widac = 0; const byl = el.style.visibility !== 'hidden'; if (widac < 0.05) { if (byl) el.style.visibility = 'hidden'; continue; } el.style.visibility = 'visible'; el.style.opacity = widac.toFixed(2); el.style.setProperty('--r', `${r.toFixed(1)}px`); el.style.transform = `translate(${((v.x + 1) / 2 * W).toFixed(1)}px,${((1 - v.y) / 2 * H).toFixed(1)}px) translate(-50%,-${r.toFixed(1)}px)`;
    }
    gl.render(swiat, kam);
  }
  let raf = 0, ost = 0, wolnych = 0; const petla = (t: number) => { raf = requestAnimationFrame(petla); const dt = Math.min(0.05, (t - ost) / 1000 || 0.016), sur = t - ost; ost = t; if (document.hidden) return; if (sur > 26 && sur < 400) { if (++wolnych > 70 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.8); wolnych = 0; rozmiar(); } } else wolnych = Math.max(0, wolnych - 1); klatka(dt); }; raf = requestAnimationFrame(petla);
  if (import.meta.env.DEV) (window as unknown as { __drzewo?: unknown }).__drzewo = { krok: (s: number) => { for (let i = 0; i < s * 30; i++) klatka(1 / 30); }, stan: () => ({ widok, aktywny, gra, z, dpr, rysunki: gl.info.render.calls, trojkaty: gl.info.render.triangles }) };
  return {
    ustaw, idz, miejscePanelu: (x, y) => { panel.cx = x / 2; panel.cy = y / 2; },
    sprzatnij: () => { cancelAnimationFrame(raf); obs.disconnect(); plotnoGl.removeEventListener('pointerdown', wDol); plotnoGl.removeEventListener('pointermove', ruch); plotnoGl.removeEventListener('pointerup', wGore); plotnoGl.removeEventListener('pointercancel', wGore); plotnoGl.removeEventListener('wheel', kolko); zwolnij(swiat); blask.dispose(); cel.dispose(); gl.dispose(); },
  };
}
