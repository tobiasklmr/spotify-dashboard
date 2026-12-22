// Easter Egg: nachgebauter Burger-Kiosk. Reiner Spaß – es wird nichts bestellt, nichts bezahlt und nichts gesendet.
export const V='2.28'; // muss zur VERSION in index.html passen
/* ---------- Zeichnungen (alles SVG, keine Fremdbilder) ---------- */
const M=(c='#ffbc0d')=>`<path d="M9 55C10 24 15 9 21 9s10 13 11 34C33 22 37 9 43 9s11 15 12 46" fill="none" stroke="${c}" stroke-width="8.5" stroke-linecap="butt"/>`;
const logo=c=>`<svg viewBox="0 0 64 60" aria-hidden="true">${M(c)}</svg>`;
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[
  ['bun','#f6bd6a','#d98a32'],['bunb','#eeb163','#c67a2a'],['pat','#7c4a2c','#4a2816'],['chk','#f0b04a','#c97a22'],['che','#ffd042','#f7a916'],['red','#e63a2c','#bd1d13'],['cream','#fffdf6','#efe4cf'],['fry','#ffe08a','#f2b431'],['nug','#f3b95b','#cd8128'],['cof','#7a4a2a','#4b2a15'],['pie','#eeb35c','#c67c2c'],['grn','#7fc24a','#4d9130'],['wat','#d9f1fb','#8fcdea'],['pink','#ff9ec4','#ee6ea0']
 ].map(([i,a,b])=>`<linearGradient id="mk-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs></svg>`;
const f=i=>`fill="url(#mk-${i})"`;
const LAYER={
  boden:[13,y=>`<path d="M22 ${y}h76v4q0 9-10 9H32q-10 0-10-9z" ${f('bunb')}/>`],
  mitte:[8,y=>`<rect x="22" y="${y}" width="76" height="8" rx="3.5" ${f('bun')}/>`],
  fleisch:[10,y=>`<rect x="19" y="${y}" width="82" height="10.5" rx="5" ${f('pat')}/><path d="M26 ${y+3}h20M54 ${y+3}h12M76 ${y+3}h16" stroke="#a86d45" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`],
  huhn:[12,y=>`<path d="M18 ${y+6}q0-6 7-6 5-2 10 0 6-2 12 0 7-2 13 0 6-2 12 0 7-2 13 0 6-1 10 1 7 1 7 6t-8 6H26q-8 0-8-7z" ${f('chk')}/><g fill="#fbd384">${[28,39,52,66,79,90].map((x,i)=>`<circle cx="${x}" cy="${y+4+i%2*3}" r="1.5"/>`).join('')}</g>`],
  kaese:[3,y=>`<path d="M20 ${y}h80v3l-9 1-8 8-9-8H50l-9 9-10-9-11-1z" ${f('che')}/>`],
  salat:[5,y=>`<path d="M17 ${y+2}q4-4 9-1 5-3 10 0 5-3 10 0 5-3 10 0 5-3 10 0 5-3 10 0 5-3 10 0 5-3 10 0 5-2 7 1-2 6-7 3-5 4-10 0-5 4-10 0-5 4-10 0-5 4-10 0-5 4-10 0-5 4-10 0-5 4-10 0-6 3-9-3z" ${f('grn')}/>`],
  paradeiser:[4,y=>`<rect x="25" y="${y}" width="33" height="5" rx="2.4" fill="#e5402f"/><rect x="61" y="${y}" width="34" height="5" rx="2.4" fill="#d93526"/>`],
  sauce:[3,y=>`<path d="M22 ${y}h76v2q-3 5-7 1-6 5-11 0-7 4-13 0-5 6-11 0-7 4-13 0-6 5-12 0-5 4-9-1z" ${f('cream')}/>`],
  deckel:[27,(y,s)=>`<path d="M20 ${y+27}q-2-27 40-27t40 27q0 1-3 1H23q-3 0-3-1z" ${f('bun')}/><path d="M30 ${y+13}q9-9 26-9.500" stroke="#ffe0a8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>${s?`<g fill="#fff3d6">${[[38,13],[49,8],[61,6],[73,9],[84,14],[55,15],[68,17],[44,20],[80,21]].map(([x,q])=>`<ellipse cx="${x}" cy="${y+q}" rx="2.100" ry="1.300" transform="rotate(${x*7%50-25} ${x} ${y+q})"/>`).join('')}</g>`:''}`]};
const burger=(l,s=1)=>{const h=l.reduce((a,n)=>a+LAYER[n][0],0);let y=50+h/2,o='';for(const n of l){y-=LAYER[n][0];o+=LAYER[n][1](y,s)}return`<ellipse cx="60" cy="${50+h/2+1}" rx="40" ry="4" fill="#27251f" opacity=".13"/>`+o};
const at=(x,y,s,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
const fries=()=>{const F=[[36,24,-9],[43,15,-6],[50,20,-3],[56,10,-1],[63,17,1],[70,12,4],[77,22,7],[84,27,10],[47,29,-4],[60,26,0],[73,30,5]];
  return`<ellipse cx="60" cy="95" rx="28" ry="3.500" fill="#27251f" opacity=".13"/>${F.map(([x,y,r])=>`<rect x="${x-3.500}" y="${y}" width="7" height="50" rx="1.500" ${f('fry')} stroke="#dc9a22" stroke-width=".6" transform="rotate(${r} ${x} 80)"/>`).join('')}<path d="M29 42q31 17 62 0l-7 49q-1 4-5 4H41q-4 0-5-4z" ${f('red')}/>${at(47,60,.41,M())}`};
const cup=(liq,hot)=>hot?`<ellipse cx="60" cy="94" rx="24" ry="3.500" fill="#27251f" opacity=".13"/><path d="M40 32h40l-5 58q0 3-4 3H49q-4 0-4-3z" ${f('cream')}/><path d="M41.500 48h37l-2.200 26H43.800z" ${f(liq)}/>${at(50.500,51,.3,M())}<rect x="36" y="24" width="48" height="9" rx="3.500" fill="#3b3732"/><rect x="41" y="18" width="38" height="8" rx="3" fill="#4a4540"/>`
  :`<ellipse cx="60" cy="95" rx="23" ry="3.500" fill="#27251f" opacity=".13"/><path d="M63 27l5-23 9-2" stroke="#e63a2c" stroke-width="3.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 31h42l-5 60q0 3-4 3H48q-4 0-4-3z" ${f(liq)}/><path d="M45 36l3 50" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>${at(48,50,.375,M(liq==='red'?'#ffbc0d':'#da291c'))}<rect x="35.500" y="24" width="49" height="8.500" rx="3.500" fill="#fffdf8" stroke="#e3d8c4"/>`;
const nug=n=>`<ellipse cx="60" cy="88" rx="42" ry="4" fill="#27251f" opacity=".13"/>${[[34,70,-8],[62,72,5],[87,70,-4],[46,52,10],[75,51,-9],[60,34,3]].slice(0,n).map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-17 1q-1-10 7-11 5-4 12-2 9-1 12 5 5 7 0 13-4 6-13 5-7 3-12-1-6-2-6-9z" ${f('nug')} stroke="#b8701f" stroke-width=".7"/><path d="M-9-4q5-4 11-3" stroke="#ffe2a6" stroke-width="2.200" fill="none" stroke-linecap="round"/><g fill="#a9651c" opacity=".5"><circle cx="-3" cy="4" r="1"/><circle cx="6" cy="1" r="1.200"/><circle cx="2" cy="7" r=".9"/></g></g>`).join('')}`;
const ART={
  fries,cola:()=>cup('red'),wasser:()=>cup('wat'),shake:()=>cup('pink'),kaffee:()=>cup('cof',1),tee:()=>cup('grn',1),nug6:()=>nug(6),
  wrap:()=>`<ellipse cx="60" cy="92" rx="30" ry="4" fill="#27251f" opacity=".13"/><g transform="rotate(18 60 55)"><path d="M44 20q16-9 32 0l-3 26H47z" ${f('grn')}/><circle cx="54" cy="21" r="6" ${f('chk')}/><circle cx="66" cy="19" r="6.500" ${f('chk')}/><rect x="57" y="22" width="12" height="5" rx="2" fill="#e5402f"/><path d="M41 25q19 11 38 0l-5 62q-14 6-28 0z" ${f('cream')} stroke="#e0cfae"/><g fill="#d9a75d" opacity=".6"><circle cx="52" cy="42" r="2.500"/><circle cx="66" cy="38" r="2"/><circle cx="69" cy="50" r="2.200"/></g><path d="M43.500 52q17 8 33 0l-3 35q-13 6-27 0z" ${f('red')}/>${at(51,60,.28,M())}</g>`,
  salat:()=>`<ellipse cx="60" cy="90" rx="36" ry="4" fill="#27251f" opacity=".13"/><path d="M20 50q2-15 14-12 5-13 18-8 10-9 20 0 13-4 17 8 11-1 11 12z" ${f('grn')}/><path d="M30 48q5-10 12-4M58 38q7-6 12 3M80 47q4-7 11-4" stroke="#b6e07f" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="47" cy="42" r="6.500" fill="#e5402f"/><circle cx="76" cy="39" r="6" fill="#d93526"/><circle cx="62" cy="47" r="5" ${f('che')}/><path d="M16 49h88q-2 38-30 39H46q-28-1-30-39z" ${f('cream')} stroke="#e3d8c4"/>${at(49,57,.35,M())}`,
  eis:()=>`<ellipse cx="60" cy="95" rx="20" ry="3" fill="#27251f" opacity=".13"/><path d="M46 56h28l-6 37q-8 3-16 0z" ${f('pie')}/><path d="M49 64l20 22M58 58l13 14M70 60L52 80M60 58L50 69" stroke="#a9651c" stroke-width="1.200" opacity=".55"/><path d="M42 57q-3-9 5-11-3-9 6-11-1-9 9-19 1 9 5 11 7 5 3 11 9 3 5 11 8 3 3 10-18 7-36-2z" ${f('cream')} stroke="#eadfca"/><path d="M47 50q12 6 25-1M52 38q8 4 16-1" stroke="#ddceb1" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  wirbel:()=>`<ellipse cx="60" cy="94" rx="24" ry="3.500" fill="#27251f" opacity=".13"/><path d="M36 44q2-9 11-8 3-13 14-14 10 2 12 13 10-1 11 9z" ${f('cream')} stroke="#eadfca"/><path d="M44 43q8-9 20-6t15 2" stroke="#7a4a2a" stroke-width="3.200" fill="none" stroke-linecap="round"/><g>${[[50,38,'#da291c'],[60,29,'#ffbc0d'],[69,36,'#4d9130'],[57,41,'#3c8ed0'],[76,42,'#da291c'],[65,43,'#ffbc0d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.900" fill="${c}"/>`).join('')}</g><path d="M34 44h52l-6 46q-1 3-4 3H44q-3 0-4-3z" ${f('red')}/>${at(47.500,54,.4,M())}<rect x="74" y="8" width="5" height="34" rx="2.500" fill="#fffdf8" stroke="#ddd0b8" transform="rotate(14 76 26)"/>`,
  apfel:()=>`<ellipse cx="60" cy="82" rx="38" ry="4" fill="#27251f" opacity=".13"/><g transform="rotate(-8 60 58)"><rect x="19" y="38" width="82" height="38" rx="9" ${f('pie')} stroke="#a9651c"/><path d="M36 46l9 11M50 46l9 11M64 46l9 11M78 46l9 11" stroke="#8d4f13" stroke-width="3" stroke-linecap="round"/><path d="M26 45q3-3 8-3" stroke="#ffe2a6" stroke-width="3" stroke-linecap="round" fill="none"/></g>`,
  donut:()=>`<ellipse cx="60" cy="86" rx="33" ry="4" fill="#27251f" opacity=".13"/><path fill-rule="evenodd" d="M60 20c22 0 36 14 36 33S82 85 60 85 24 72 24 53s14-33 36-33zm0 24c-7 0-11 4-11 9s4 9 11 9 11-4 11-9-4-9-11-9z" ${f('pie')}/><path fill-rule="evenodd" d="M60 21c21 0 34 13 34 30 0 7-6 5-9 10s-9 1-13 5-9 0-13 3-9-4-14-3-6-6-12-6-7-4-7-9c0-17 13-30 34-30zm0 22c-7 0-12 4-12 10s5 9 12 9 12-3 12-9-5-10-12-10z" ${f('pink')}/><g stroke-width="2.600" stroke-linecap="round">${[[38,40,'#fff'],[48,29,'#ffbc0d'],[63,30,'#fff'],[77,36,'#da291c'],[84,50,'#fff'],[34,53,'#ffbc0d'],[75,58,'#ffbc0d'],[44,62,'#fff']].map(([x,y,c],i)=>`<path d="M${x} ${y}l${i%2?4:-3} ${i%3?3:-3}" stroke="${c}"/>`).join('')}</g>`,
  sauce:()=>`<ellipse cx="60" cy="80" rx="30" ry="4" fill="#27251f" opacity=".13"/><path d="M30 44h60l-7 33q-1 3-5 3H42q-4 0-5-3z" ${f('cream')} stroke="#e3d8c4"/><ellipse cx="60" cy="44" rx="31" ry="10" fill="#fffdf8" stroke="#e3d8c4"/><ellipse cx="60" cy="44" rx="26" ry="7" fill="#c8431f"/><path d="M46 42q8-4 17-2" stroke="#f08a5c" stroke-width="2.500" fill="none" stroke-linecap="round"/>`};
const B={bigm:['boden','sauce','salat','fleisch','kaese','mitte','sauce','salat','fleisch','deckel'],ham:['boden','fleisch','sauce','deckel'],che:['boden','fleisch','kaese','deckel'],dche:['boden','fleisch','kaese','fleisch','kaese','deckel'],royal:['boden','sauce','fleisch','kaese','paradeiser','salat','deckel'],turm:['boden','fleisch','kaese','fleisch','kaese','fleisch','kaese','salat','deckel'],chick:['boden','huhn','sauce','salat','deckel'],spicy:['boden','huhn','kaese','paradeiser','salat','deckel'],fisch:['boden','huhn','kaese','sauce','deckel']};
const NOSEED=['ham','che','dche','fisch'];
const pic=(k,menu)=>{const g=B[k]?burger(B[k],!NOSEED.includes(k)):ART[k]();return`<svg viewBox="0 0 120 100" aria-hidden="true">${menu?at(58,-1,.66,ART.fries())+at(-13,-1,.66,ART.cola())+at(17,26,.72,g):g}</svg>`};

/* ---------- Speisekarte ---------- */
// [Name, Bild, Preis, Beschreibung, Art]: b = Burger (Menü & Extras), g = Größen, d = kaputte Eismaschine
const CAT=[
 ['Burger','bigm',[['Big M','bigm',6.4,'Zwei Etagen, Spezialsauce, Salat und Käse','b'],['Royal Käse','royal',6.7,'Mit Paradeiser, Salat und Käse','b'],['Cheeseburger','che',2.7,'Der kleine Klassiker','b'],['Doppel-Cheese','dche',4.3,'Zweimal Fleisch, zweimal Käse','b'],['Hamburger','ham',2.4,'Ganz ohne Schnickschnack','b'],['Der Turm','turm',9.9,'Drei Etagen. Viel Glück beim Abbeißen.','b']]],
 ['Huhn & Fisch','chick',[['Chicken M','chick',5.6,'Knuspriges Huhn mit Salat','b'],['Scharfes Huhn','spicy',6.2,'Mit Käse und ordentlich Pfeffer','b'],['Fisch-M','fisch',5.4,'Knusprig, mit heller Sauce','b'],['Nuggets','nug6',5.2,'Goldbraun und zum Dippen','n'],['Wrap','wrap',5.9,'Huhn, Salat und Paradeiser gerollt','']]],
 ['Beilagen','fries',[['Pommes','fries',3.2,'Goldgelb und gesalzen','g'],['Salat','salat',4.1,'Für das gute Gewissen',''],['Sauce','sauce',.7,'Süßsauer','']]],
 ['Getränke','cola',[['Cola','cola',2.9,'Eiskalt','g'],['Mineral','wasser',2.6,'Prickelnd','g'],['Erdbeershake','shake',3.8,'Cremig gerührt','g']]],
 ['Süßes','wirbel',[['Eiswirbel','wirbel',4.2,'Mit bunten Schokolinsen',''],['Softeis','eis',1.5,'Im Stanitzel','d'],['Apfeltasche','apfel',2.2,'Vorsicht, heiß!',''],['Donut','donut',2.4,'Mit rosa Glasur','']]],
 ['Café','kaffee',[['Kaffee','kaffee',2.8,'Frisch gebrüht','g'],['Grüner Tee','tee',2.6,'Zum Durchatmen','g']]]];
const eur=x=>'€ '+x.toFixed(2).replace('.',',');
const EXTRA=[['Extra Käse',.7],['Extra Sauce',.5],['Ohne Gurkerl',0],['Ohne Zwiebel',0]];

/* ---------- Aussehen ---------- */
const CSS=`
#mk{position:fixed;inset:0;z-index:40;background:#faf5ea;color:#27251f;font-family:Archivo,system-ui,sans-serif;overflow:hidden;animation:mkin .35s ease-out;user-select:none;touch-action:manipulation}
#mk *{box-sizing:border-box}
#mk button{border-radius:1.3rem;font:inherit;color:inherit}
#mk svg{display:block;width:100%;height:auto}
@keyframes mkin{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
@keyframes mkup{from{opacity:0;transform:translateY(1.6rem)}to{opacity:1;transform:none}}
@keyframes mkfloat{0%,100%{transform:translateY(-.7rem)}50%{transform:translateY(.7rem)}}
@keyframes mkpulse{0%,100%{transform:none}50%{transform:scale(1.04)}}
@keyframes mkshake{0%,100%{transform:none}20%,60%{transform:translateX(-.5rem)}40%,80%{transform:translateX(.5rem)}}
#mk .scr{position:absolute;inset:0;animation:mkin .35s ease-out}
#mk .x{position:absolute;z-index:9;right:1.2rem;top:1.2rem;height:2.9rem;padding:0 1.1rem;background:rgba(39,37,31,.08);font-weight:600;font-size:.9rem;border-radius:999px}
#mk .red .x,#mk.red .x{background:rgba(255,255,255,.18);color:#fff}
#mk .fun{font-size:.85rem;opacity:.75;text-align:center;margin:0}
#mk .go{background:#ffbc0d;font-weight:800;font-size:1.35rem;min-height:4.4rem;padding:0 2rem}
#mk .alt{background:#fff;box-shadow:inset 0 0 0 2px #e6dcc8;font-weight:700;font-size:1.1rem;min-height:4.4rem;padding:0 1.6rem}
/* Start */
#mk .start{background:radial-gradient(90% 55% at 50% 42%,#e8402f,#c51f14 70%,#a9170e);color:#fff;display:grid;grid-template-rows:auto 1fr auto;justify-items:center;padding:5rem 2rem 3rem;text-align:center;width:100%;height:100%;border-radius:0!important}
#mk .start:active{transform:none}
#mk .start .lg{width:9rem}
#mk .start .hero{width:min(34rem,86vw);align-self:center;animation:mkfloat 6s ease-in-out infinite;filter:none}
#mk .start h2{font-size:3.6rem;font-weight:800;line-height:1;letter-spacing:-.03em;margin:0 0 1.8rem}
#mk .start .go{display:grid;place-items:center;border-radius:1.6rem;color:#27251f;width:min(30rem,84vw);min-height:6rem;font-size:1.7rem;animation:mkpulse 2.8s ease-in-out infinite;margin-bottom:1.4rem}
/* Hier oder mit */
#mk .where{display:grid;align-content:center;justify-items:center;gap:2.6rem;padding:2rem}
#mk .where .lg{width:6rem}
#mk .where h2,#mk .pay h2{font-size:2.7rem;font-weight:800;letter-spacing:-.02em;margin:0;text-align:center;line-height:1.1}
#mk .two{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem;width:100%;max-width:40rem}
#mk .two button{background:#fff;padding:2rem 1.2rem 1.8rem;font-size:1.5rem;font-weight:800;box-shadow:0 .5rem 1.6rem rgba(90,60,10,.1);display:grid;gap:1.2rem;border-radius:2rem;align-content:center;min-height:19rem}
#mk .two svg{width:9rem;margin:auto}
/* Karte */
#mk .menu{display:grid;grid-template:5.4rem 1fr auto/9.4rem 1fr}
#mk .hd{grid-column:1/3;display:flex;align-items:center;gap:1rem;padding:0 1.4rem}
#mk .hd .lg{width:3.6rem}
#mk .hd b{font-size:1.15rem}
#mk .rail{display:grid;align-content:start;gap:.5rem;padding:.6rem .5rem 1rem .8rem;overflow:auto}
#mk .rail button{padding:.7rem .3rem .8rem;font-weight:700;font-size:.95rem;border-radius:1.2rem;gap:.1rem}
#mk .rail svg{width:5.2rem}
#mk .rail .on{background:#ffbc0d}
#mk .list{overflow:auto;padding:.4rem 1.4rem 2rem .9rem;overscroll-behavior:contain}
#mk .list h2{font-size:2.3rem;font-weight:800;letter-spacing:-.02em;margin:.2rem 0 1.1rem}
#mk .grid2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
#mk .p{background:#fff;border-radius:1.6rem!important;padding:1.2rem 1rem 1.1rem;box-shadow:0 .3rem 1.1rem rgba(90,60,10,.08);display:grid;place-items:center;text-align:center;align-content:start;gap:.15rem;animation:mkup .4s cubic-bezier(.2,.8,.2,1) backwards;position:relative}
#mk .p svg{width:min(11.5rem,88%);margin-bottom:.5rem}
#mk .p b{font-size:1.2rem;font-weight:800;line-height:1.15}
#mk .p span{font-size:1.05rem;color:#6b6455}
#mk .p em{position:absolute;top:.9rem;left:.9rem;background:#da291c;color:#fff;font-style:normal;font-size:.75rem;font-weight:700;padding:.25rem .65rem;border-radius:99px}
#mk .bar{grid-column:1/3;display:flex;align-items:center;gap:1rem;padding:1.1rem 1.4rem 1.4rem;background:#fff;box-shadow:0 -.4rem 1.6rem rgba(90,60,10,.1)}
#mk .bar .bag{width:3.8rem;flex:none;position:relative}
#mk .bar .bag i{position:absolute;right:-.4rem;top:-.2rem;min-width:1.7rem;height:1.7rem;border-radius:99px;background:#da291c;color:#fff;font:800 1rem/1.7rem Archivo,sans-serif;text-align:center;padding:0 .3rem}
#mk .sum{flex:1;line-height:1.2;font-size:.95rem;color:#6b6455}
#mk .sum b{display:block;font-size:1.7rem;color:#27251f;font-variant-numeric:tabular-nums}
#mk .off{opacity:.4;pointer-events:none}
/* Auswahl und Bestellung von unten */
#mk .veil{position:absolute;inset:0;background:rgba(39,37,31,.5);z-index:10;display:grid;align-items:end;animation:mkfade .25s}
@keyframes mkfade{from{opacity:0}}
@keyframes mksheet{from{transform:translateY(60%)}to{transform:none}}
#mk .sh{background:#faf5ea;border-radius:2.2rem 2.2rem 0 0;padding:1.8rem;max-height:88%;overflow:auto;animation:mksheet .38s cubic-bezier(.2,.85,.25,1);display:grid;gap:1.2rem}
#mk .sh h2{font-size:2.3rem;font-weight:800;margin:0;letter-spacing:-.02em;text-align:center}
#mk .sh p{margin:0;text-align:center;color:#6b6455;font-size:1.05rem}
#mk .sh .big{width:min(21rem,60vw);margin:-.4rem auto -.6rem}
#mk .opt{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:.7rem}
#mk .opt.w{grid-auto-flow:row;grid-template-columns:1fr 1fr}
#mk .opt button{background:#fff;min-height:4.2rem;padding:.6rem .8rem;box-shadow:inset 0 0 0 2px #e6dcc8;font-weight:700;font-size:1.05rem;line-height:1.2;text-align:center}
#mk .opt small{display:block;font-weight:500;color:#6b6455;font-size:.88rem}
#mk .opt .on{box-shadow:inset 0 0 0 4px #ffbc0d;background:#fff8e2}
#mk .row2{display:flex;gap:.9rem;align-items:center}
#mk .row2 .go{flex:1}
#mk .qty{display:flex;align-items:center;gap:.4rem;font-weight:800;font-size:1.5rem;font-variant-numeric:tabular-nums}
#mk .qty button{width:3.6rem;height:3.6rem;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #e6dcc8;font-size:1.8rem;line-height:1}
#mk .qty span{min-width:2.2rem;text-align:center}
#mk .it{display:grid;grid-template-columns:5.4rem 1fr auto auto;gap:.9rem;align-items:center;background:#fff;border-radius:1.4rem;padding:.7rem 1rem;font-size:1.1rem;line-height:1.25}
#mk .it small{display:block;color:#6b6455;font-size:.88rem}
#mk .it .qty{font-size:1.2rem}#mk .it .qty button{width:2.9rem;height:2.9rem;font-size:1.4rem}#mk .it .qty span{min-width:1.6rem}
#mk .it>b{min-width:4.6rem;text-align:right;font-variant-numeric:tabular-nums}
/* Bezahlen und Nummer */
#mk .pay{display:grid;align-content:center;justify-items:center;gap:2.2rem;padding:2rem;text-align:center}
#mk .term{width:15rem;height:20rem;border-radius:2rem;background:#27251f;padding:1.4rem;color:#fff;display:grid;grid-template-rows:1fr auto;gap:1.2rem;position:relative}
#mk .term div{background:#3b7f5a;border-radius:1rem;display:grid;place-items:center;font-weight:700;font-size:1.3rem;padding:.8rem;line-height:1.25}
#mk .term i{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem}#mk .term i u{height:1.5rem;border-radius:.5rem;background:#4a463d}
#mk .kc{position:absolute;right:-5.5rem;top:4rem;width:9rem;height:5.7rem;border-radius:.9rem;background:linear-gradient(135deg,#ffbc0d,#f39a08);box-shadow:0 .6rem 1.4rem rgba(0,0,0,.25);animation:mkcard 1.6s ease-in-out infinite;padding:.8rem}
#mk .kc svg{width:2.4rem}
@keyframes mkcard{0%,100%{transform:translate(1.4rem,.6rem) rotate(8deg)}50%{transform:translate(-1.6rem,-.2rem) rotate(-3deg)}}
#mk .done{display:grid;grid-template-rows:auto 1fr auto;justify-items:center;padding:4.6rem 2rem 2.4rem;color:#fff;background:radial-gradient(90% 60% at 50% 30%,#3f8f57,#23633a);text-align:center;gap:1.4rem}
#mk .num{font-size:9.5rem;font-weight:800;line-height:.95;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
#mk .stat{display:inline-block;background:rgba(255,255,255,.18);padding:.6rem 1.4rem;border-radius:99px;font-weight:700;font-size:1.2rem}
#mk .stat.ok{background:#ffbc0d;color:#27251f}
#mk .slot{width:min(27rem,84vw);overflow:hidden;padding-top:.5rem;border-top:.7rem solid #174a2a;border-radius:.5rem;align-self:start;max-height:100%}
#mk .bon{background:#fffdf6;color:#27251f;padding:1.4rem 1.5rem 1.8rem;font:500 1rem/1.5 ui-monospace,Menlo,monospace;text-align:left;position:relative;margin-bottom:.7rem;will-change:transform;animation:mkbon 1.9s cubic-bezier(.35,.05,.25,1) .4s both}
#mk .bon::after{content:"";position:absolute;left:0;right:0;top:calc(100% - 1px);height:.7rem;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 10' preserveAspectRatio='none'%3E%3Cpath d='M0 0h20L10 10z' fill='%23fffdf6'/%3E%3C/svg%3E") 0 0/5% 100%}
@keyframes mkbon{from{transform:translate3d(0,calc(-100% - 1rem),0)}to{transform:translate3d(0,0,0)}}
#mk .bon div{display:flex;justify-content:space-between;gap:1rem}#mk .bon hr{border:0;border-top:2px dashed #b9ae97;margin:.7rem 0}#mk .bon svg{width:3.4rem;margin:0 auto .5rem}
#mk .note{position:absolute;left:50%;bottom:9rem;transform:translateX(-50%);z-index:12;background:#27251f;color:#fff;font-weight:600;padding:1rem 1.5rem;border-radius:1.2rem;width:max-content;max-width:86%;text-align:center;animation:mkup .3s}
#mk .shake{animation:mkshake .45s}
#mk .fly{position:absolute;z-index:11;pointer-events:none}`;

/* ---------- Ablauf ---------- */
const bag=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 18h40l3 42H9z" fill="#c98f4e"/><path d="M12 18h40l1 9H11z" fill="#b57b3b"/><path d="M12 18l4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6z" fill="#c98f4e"/><g transform="translate(17 30) scale(.47)">${M()}</g></svg>`;
const tray=`<svg viewBox="0 0 120 100" aria-hidden="true"><g transform="translate(18 -8) scale(.72)">${burger(B.bigm)}</g><path d="M8 72h104l-7 14q-1 3-5 3H20q-4 0-5-3z" fill="#7a4a2a"/><rect x="4" y="67" width="112" height="8" rx="4" fill="#8f5a35"/></svg>`;
const togo=`<svg viewBox="0 0 120 100" aria-hidden="true"><g transform="translate(18 2) scale(1.32 1.5)">${bag.replace(/<\/?svg[^>]*>/g,'')}</g></svg>`;
let el,cart,sel,cat,wo,last,timer,wait,nr,busy=[];
const $=q=>el.querySelector(q);
const later=(fn,ms)=>busy.push(setTimeout(()=>{if(el)fn()},ms));
const quiet=()=>{busy.forEach(clearTimeout);busy=[]};
const cnt=()=>cart.reduce((a,i)=>a+i.q,0),sum=()=>cart.reduce((a,i)=>a+i.q*i.p,0);
const screen=(cls,html)=>{quiet();el.innerHTML=`${DEFS}<div class="scr ${cls}">${html}<button class="x" data-a="exit">Beenden</button></div>`};
const hero=()=>`<svg viewBox="0 0 120 100" aria-hidden="true">${burger(B.bigm)}</svg>`;
function start(){cart=[];cat=0;wait=0;el.innerHTML='';screen('red',`<button class="start" data-a="where"><span class="lg">${logo()}</span><span class="hero">${hero()}</span><span><h2>Hunger?</h2><span class="go">Hier tippen</span><p class="fun">Nur zum Spaß: Hier wird nichts bestellt.</p></span></button>`)}
function where(){screen('where',`<span class="lg">${logo()}</span><h2>Wo möchtest du essen?</h2><div class="two"><button data-a="wo" data-v="Hier essen">${tray}Hier essen</button><button data-a="wo" data-v="Zum Mitnehmen">${togo}Mitnehmen</button></div>`)}
function menu(){screen('menu',`<div class="hd"><span class="lg">${logo()}</span><b>${wo}</b></div><nav class="rail">${CAT.map((c,i)=>`<button data-a="cat" data-v="${i}">${pic(c[1])}${c[0]}</button>`).join('')}</nav><div class="list"></div><div class="bar"></div>`);list();bar()}
function list(){el.querySelectorAll('.rail button').forEach((b,i)=>b.classList.toggle('on',i===cat));const c=CAT[cat],l=$('.list');l.scrollTop=0;
  l.innerHTML=`<h2>${c[0]}</h2><div class="grid2">${c[2].map((p,i)=>`<button class="p" data-a="p" data-v="${i}" style="animation-delay:${i*45}ms">${p[1]==='bigm'?'<em>Beliebt</em>':''}${pic(p[1])}<b>${p[0]}</b><span>${eur(p[2])}</span></button>`).join('')}</div>`}
function bar(){const n=cnt();$('.bar').innerHTML=`<div class="bag">${bag}${n?`<i>${n}</i>`:''}</div><div class="sum">${n?'Deine Bestellung':'Noch nichts ausgewählt'}<b>${eur(sum())}</b></div><button class="go${n?'':' off'}" data-a="cart">Bestellung ansehen</button>`}
const veil=html=>{const o=$('.veil');if(o){const s=o.firstElementChild,t=s.scrollTop;s.style.animation='none';s.innerHTML=html;s.scrollTop=t}else $('.scr').insertAdjacentHTML('beforeend',`<div class="veil" data-a="veil"><div class="sh">${html}</div></div>`)};
const unveil=()=>$('.veil')?.remove();
const price=s=>s.d[2]+(s.menu?4.3:0)+(s.g||0)+(s.n||0)+[...s.x].reduce((a,i)=>a+EXTRA[i][1],0);
function detail(){const s=sel,d=s.d,B1=(a,v,on,t,k)=>`<button data-a="${a}" data-v="${v}" class="${on?'on':''}"><span>${t}${k?`<small>${k}</small>`:''}</span></button>`;
  veil(`<div class="big">${pic(d[1],s.menu)}</div><h2>${d[0]}${s.menu?' Menü':''}</h2><p>${d[3]}</p>`
  +(d[4]==='b'?`<div class="opt">${B1('m',0,!s.menu,'Nur der Burger','')+B1('m',1,s.menu,'Als Menü','mit Pommes und Cola, + '+eur(4.3))}</div><div class="opt w">${EXTRA.map((e,i)=>B1('ex',i,s.x.has(i),e[0],e[1]?'+ '+eur(e[1]):'')).join('')}</div>`:'')
  +(d[4]==='g'?`<div class="opt">${[['Klein',0],['Mittel',.6],['Groß',1.1]].map(o=>B1('g',o[1],s.g===o[1],o[0],o[1]?'+ '+eur(o[1]):'')).join('')}</div>`:'')
  +(d[4]==='n'?`<div class="opt">${[['6 Stück',0],['9 Stück',2],['20 Stück',7.5]].map(o=>B1('n',o[1],s.n===o[1],o[0],o[1]?'+ '+eur(o[1]):'')).join('')}</div>`:'')
  +`<div class="row2"><div class="qty"><button data-a="q" data-v="-1" aria-label="Weniger">−</button><span>${s.q}</span><button data-a="q" data-v="1" aria-label="Mehr">+</button></div><button class="go" data-a="add">Dazu · ${eur(price(s)*s.q)}</button></div>`)}
function add(){const s=sel,t=[s.g===0&&'Klein',s.g===.6&&'Mittel',s.g===1.1&&'Groß',s.n===0&&'6 Stück',s.n===2&&'9 Stück',s.n===7.5&&'20 Stück',...[...s.x].map(i=>EXTRA[i][0])].filter(Boolean).join(', ');
  const it={name:s.d[0]+(s.menu?' Menü':''),k:s.d[1],menu:s.menu,t,p:price(s),q:s.q},o=cart.find(i=>i.name===it.name&&i.t===t);o?o.q=Math.min(99,o.q+s.q):cart.push(it);
  const a=$('.big').getBoundingClientRect();unveil();bar();const z=$('.bag').getBoundingClientRect(),y=document.createElement('div');y.className='fly';y.innerHTML=pic(it.k,it.menu);y.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px`;el.append(y);
  y.animate([{transform:'none',opacity:1},{transform:`translate(${(z.left+z.width/2-a.left-a.width/2)*.5}px,${(z.top-a.top)*.3-90}px) scale(.6)`,opacity:1,offset:.45},{transform:`translate(${z.left+z.width/2-a.left-a.width/2}px,${z.top+z.height/2-a.top-a.height/2}px) scale(.12)`,opacity:.7}],{duration:620,easing:'ease-in'}).finished.then(()=>{y.remove();if(el)$('.bag')?.animate([{transform:'none'},{transform:'scale(1.25) rotate(-6deg)'},{transform:'none'}],{duration:320})}).catch(()=>{})}
function showCart(){if(!cart.length){unveil();return bar()}
  veil(`<h2>Deine Bestellung</h2>${cart.map((i,k)=>`<div class="it">${pic(i.k,i.menu)}<span><strong>${i.name}</strong><small>${i.t}</small></span><div class="qty"><button data-a="cq" data-v="${k},-1" aria-label="Weniger">−</button><span>${i.q}</span><button data-a="cq" data-v="${k},1" aria-label="Mehr">+</button></div><b>${eur(i.p*i.q)}</b></div>`).join('')}<div class="row2"><button class="alt" data-a="back">Weiter aussuchen</button><button class="go" data-a="ask">Weiter · ${eur(sum())}</button></div>`)}
function ask(){if(cart.some(i=>i.menu||i.k==='fries')||el.dataset.asked)return pay();el.dataset.asked=1;
  veil(`<div class="big">${pic('fries')}</div><h2>Pommes dazu?</h2><p>Sie schauen dich schon so an.</p><div class="row2"><button class="alt" data-a="pay">Nein, danke</button><button class="go" data-a="yes">Ja, für ${eur(3.2)}</button></div>`)}
function pay(){screen('pay',`<h2>Wie möchtest du<br>so tun, als ob du zahlst?</h2><div class="two"><button data-a="card"><svg viewBox="0 0 120 90"><rect x="14" y="16" width="92" height="58" rx="9" ${f('che')}/><rect x="14" y="28" width="92" height="12" fill="#27251f"/><rect x="24" y="52" width="26" height="8" rx="3" fill="#fff8e2"/></svg>Mit Karte</button><button data-a="cash"><svg viewBox="0 0 120 90"><circle cx="44" cy="50" r="25" ${f('che')} stroke="#c98a10" stroke-width="3"/><circle cx="76" cy="42" r="25" ${f('che')} stroke="#c98a10" stroke-width="3"/><text x="76" y="54" text-anchor="middle" font-size="34" font-weight="800" fill="#a56d05">€</text></svg>An der Kassa</button></div><button class="alt" data-a="tomenu">Zurück zur Auswahl</button><p class="fun">Nur zum Spaß: Es wird nichts abgebucht.</p>`)}
function card(){screen('pay',`<h2>Fantasiekarte hinhalten</h2><div class="term"><div>${eur(sum())}</div><i>${'<u></u>'.repeat(9)}</i><span class="kc">${logo('#da291c')}</span></div><p class="fun">Nur zum Spaß: Es wird keine Karte gelesen.</p>`);
  later(()=>{$('.term div').textContent='Bitte warten …'},1900);later(paid,3000);later(()=>{$('.term div').innerHTML='Geschmack<br>genehmigt';$('.kc').style.animation='none'},3300);later(done,5200)}
function done(){nr=10+Math.floor(Math.random()*89);const z=new Date();wait=30;
  screen('done red',`<div><p style="margin:0;font-size:1.3rem;font-weight:600">Deine Nummer</p><div class="num">${nr}</div><span class="stat">Wird zubereitet …</span></div><div class="slot"><div class="bon">${logo('#27251f')}<div><span>${wo}</span><span>${z.toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'})}</span></div><hr>${cart.map(i=>`<div><span>${i.q}× ${i.name}</span><span>${eur(i.p*i.q)}</span></div>`).join('')}<hr><div><b>Summe</b><b>${eur(sum())}</b></div><div><span>Bezahlt</span><span>€ 0,00</span></div><hr>Das war nur Spaß. Es wurde nichts bestellt, der Hunger ist aber echt.</div></div><button class="go" data-a="again" style="color:#27251f;width:min(27rem,84vw)">Neue Bestellung</button>`);
  later(()=>{const s=$('.stat');s.textContent='Abholbereit!';s.classList.add('ok');beep();$('.num').animate([{transform:'none'},{transform:'scale(1.12)'},{transform:'none'}],{duration:500,easing:'ease-out'})},7000)}
// Fritteusen-Ton: zwei Töne im schnellen Wechsel (Fis6 und H5), fünf, dann nach einer Pause noch drei; - = Pause
const LOUD=.6,TUNE='FHFHF-------FHF',UNIT=.145;
function beep(){try{const a=new AudioContext(),t=a.currentTime+.35,g=a.createGain();g.connect(a.destination);a.resume?.();g.gain.setValueAtTime(0,t-.3);
  [...TUNE].forEach((n,i)=>{if(n==='-')return;const s=t+i*UNIT,e=s+UNIT*.9,o=a.createOscillator();o.type='square';o.frequency.value=n==='F'?1480:988;o.connect(g);o.start(s);o.stop(e+.01);
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(LOUD,s+.004);g.gain.setValueAtTime(LOUD,e-.006);g.gain.linearRampToValueAtTime(0,e)});
  setTimeout(()=>a.close().catch(()=>{}),3500)}catch(e){}}
// Bezahl-Ton: kurzes D6, dann glockiges D7. Selbst erzeugt, je Teilton [Start s, Hz, Stärke, Ausklingzeit s]
const PAID=[[0,1175,.15,.033],[0,587,.03,.029],[.142,2350,.075,.03],[.142,2350,.082,.2],[.142,9312,.036,.045],[.142,1174,.012,.22]];
function paid(){try{const a=new AudioContext(),t=a.currentTime+.3;a.resume?.();
  for(const[d,h,v,k]of PAID){const o=a.createOscillator(),g=a.createGain(),s=t+d;o.frequency.value=h;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v*3.4,s+.003);g.gain.setTargetAtTime(0,s+.003,k);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+.02+k*7)}
  setTimeout(()=>a.close().catch(()=>{}),2600)}catch(e){}}
function note(t){$('.note')?.remove();const n=document.createElement('div');n.className='note';n.textContent=t;$('.scr').append(n);later(()=>n.remove(),2600)}
const DO={exit:close,where,again:start,cash:done,card,pay,ask,back:()=>unveil(),cart:showCart,tomenu:menu,add,
  wo:v=>{wo=v;delete el.dataset.asked;menu()},cat:v=>{cat=+v;list()},
  p:(v,b)=>{const d=CAT[cat][2][v];if(d[4]==='d'){b.classList.remove('shake');void b.offsetWidth;b.style.animationDelay='0s';b.classList.add('shake');return note('Die Eismaschine ist leider gerade kaputt.')}
    sel={d,menu:false,x:new Set(),q:1};if(d[4]==='g')sel.g=0;if(d[4]==='n')sel.n=0;detail()},
  m:v=>{sel.menu=v==='1';detail()},ex:v=>{v=+v;sel.x.has(v)?sel.x.delete(v):sel.x.add(v);detail()},g:v=>{sel.g=+v;detail()},n:v=>{sel.n=+v;detail()},q:v=>{sel.q=Math.max(1,Math.min(20,sel.q+ +v));detail()},
  cq:v=>{const[k,d]=v.split(',').map(Number);cart[k].q=Math.min(99,cart[k].q+d);if(cart[k].q<1)cart.splice(k,1);bar();showCart()},
  yes:()=>{cart.push({name:'Pommes',k:'fries',t:'Klein',p:3.2,q:1});pay()},stay:()=>$('.still')?.remove()};
function click(e){last=Date.now();const b=e.target.closest('[data-a]');if(!b||!el.contains(b))return;if(b.dataset.a==='veil'){if(e.target===b)unveil();return}DO[b.dataset.a](b.dataset.v,b)}
// Steht der Kiosk verlassen da, fragt er nach und beginnt von vorne
function watch(){const s=(Date.now()-last)/1000;if($('.start')||$('.term'))return;
  if($('.done')){if(s>wait)start();return}
  const o=$('.still');if(s>75)return start();if(s>60&&!o)$('.scr').insertAdjacentHTML('beforeend',`<div class="veil still" style="z-index:20"><div class="sh"><h2>Bist du noch da?</h2><p>Sonst fange ich gleich von vorne an.</p><button class="go" data-a="stay">Ja, noch hungrig</button></div></div>`);else if(s<60&&o)o.remove()}
export function open(){if(el)return;if(!document.getElementById('mk-css')){const s=document.createElement('style');s.id='mk-css';s.textContent=CSS;document.head.append(s)}
  el=document.createElement('div');el.id='mk';document.body.append(el);el.addEventListener('click',click);last=Date.now();start();timer=setInterval(watch,1000)}
export function close(){if(!el)return;clearInterval(timer);quiet();const o=el;el=null;o.animate([{opacity:1},{opacity:0}],{duration:220}).finished.finally(()=>o.remove())}
