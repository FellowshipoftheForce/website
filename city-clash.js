(()=>{
const D=window.CLASH||{},SP=D.spieler||{},ER=D.erobert||{},FEST=D.befestigt||[],$=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
const FARBEN=['#4f9dff','#d9534f','#3fbf8f','#b07ce8','#e8943f','#35c3cf','#e06ba8','#9bbf45','#c9a94e','#7f8cf0','#f0d24f','#5fd16a','#ff7f50','#8fd3ff','#c96bd9','#b0b8c8'];
const namen=ORTE.map(o=>o[0]),farbe={},heim={},besitz={};
Object.keys(SP).forEach((k,i)=>{farbe[k]=SP[k].farbe||FARBEN[i%FARBEN.length];const h=SP[k].heimat;if(namen.includes(h)){heim[k]=h;besitz[h]=k}else if(h)console.warn('Unbekannter Stadtteil:',h)});
for(const n in ER){if(!namen.includes(n)||!SP[ER[n]]){console.warn('Eintrag passt nicht:',n,ER[n]);continue}if(!Object.values(heim).includes(n))besitz[n]=ER[n]}
const zahl={};Object.values(besitz).forEach(k=>zahl[k]=(zahl[k]||0)+1);
const rang=Object.keys(SP).sort((a,b)=>(zahl[b]||0)-(zahl[a]||0));
const el=(t,a,p,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p.appendChild(e);return e};
const h=(t,c,p,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;p.appendChild(e);return e};
const wappen=(k,w,p)=>{el('path',{class:'cr',d:`M0 ${-w*.55}L${w*.48} ${-w*.28}V${w*.2}L0 ${w*.58}L${-w*.48} ${w*.2}V${-w*.28}Z`},p);el('text',{class:'ci',y:w*.16},p,k[0].toUpperCase())};
const pfad={};document.querySelectorAll('.t').forEach(p=>{const n=p.dataset.n,o=besitz[n];pfad[n]=p;if(o){p.classList.remove('leer');p.style.setProperty('--c',farbe[o]);p.dataset.o=o}p.addEventListener('click',()=>sel(n))});
const marke={};
ORTE.forEach(([n,kurz,x,y])=>{const o=besitz[n],g=el('g',{class:'v'+(o?'':' frei'),tabindex:0,role:'button','aria-label':n+', '+(o||'frei'),transform:`translate(${x} ${y})`},$('marken'));g.style.setProperty('--c',o?farbe[o]:'#7d89a3');el('title',{},g,n);
 if(o&&heim[o]===n){const s=el('g',{transform:'translate(0 -7)'},g);wappen(o,22,s)}else if(o){el('path',{class:'fl',d:'M-5 1V-15L8 -11L-3 -7'},g).style.fill=farbe[o]}else el('circle',{class:'q',cy:-6,r:2.5},g);
 if(FEST.includes(n))el('circle',{cy:-7,r:17,fill:'none',stroke:'#f0c75e','stroke-width':2.5},g);
 el('text',{class:'nm',y:17},g,kurz);marke[n]=g;g.addEventListener('click',()=>sel(n));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(n)}})});
[...namen].sort((a,b)=>a.localeCompare(b,'de')).forEach(n=>h('option','',$('wahl'),n));
$('wahl').addEventListener('change',e=>sel(e.target.value));
function sel(n){const o=besitz[n],hm=o&&heim[o]===n,fest=FEST.includes(n)?' Befestigt.':'';$('wahl').value=n;$('dn').textContent=n;$('de').textContent=o?(hm?'Heimatviertel':'Eingenommen'):'Noch frei';
 const al=o&&SP[o].anfuehrer?' mit '+SP[o].anfuehrer:'';
 $('dt').textContent=o?o+(hm?' führt das Viertel'+al+'.':' hat es eingenommen.')+' Gebiet: '+zahl[o]+' Viertel.'+fest:'Noch nicht eingenommen. Komm ins Comic-Portal und hol dir dein Gebiet.';$('pick').hidden=!!o;
 for(const k in pfad){pfad[k].classList.toggle('at',k===n);pfad[k].classList.toggle('on',k===n||(!!o&&pfad[k].dataset.o===o));marke[k].classList.toggle('on',k===n)}}
const ol=$('rang');ol.hidden=!rang.length;
rang.forEach((k,i)=>{const b=h('button','',h('li','',ol));b.type='button';h('span','',b,i+1);h('b','',b,k);const em=h('em','',h('i','',b));em.style.width=(zahl[k]||0)*100/(zahl[rang[0]]||1)+'%';em.style.background=farbe[k];h('strong','',b,zahl[k]||0);b.addEventListener('click',()=>{sel(heim[k]||namen[0])})});
const deck=$('deck');
const karte=(tag,cls,c)=>{const e=h(tag,'lc'+cls,deck);if(c)e.style.setProperty('--c',c);return e};
const kreis=(e,fn)=>{const s=el('svg',{viewBox:'-60 -60 120 120','aria-hidden':'true'},e);el('circle',{r:54,class:'o1'},s);el('circle',{r:44,class:'o2'},s);fn(s)};
rang.forEach(k=>{const c=karte('button','',farbe[k]);c.type='button';h('span','lt',c,'Heimat · '+(heim[k]||'offen'));kreis(c,s=>wappen(k,62,s));h('strong','',c,k);h('span','sw',c,SP[k].anfuehrer||'');h('span','ls',c,(zahl[k]||0)+' Viertel');c.addEventListener('click',()=>{sel(heim[k]||namen[0]);$('karte').scrollIntoView()})});
const du=karte('a',' frei');du.href='#karte';h('span','lt',du,'Dein Platz');kreis(du,s=>el('text',{class:'plus',y:18},s,'+'));h('strong','',du,'Du?');h('span','ls',du,'Noch '+(64-Object.keys(besitz).length)+' Viertel frei');
if(D.gesucht){$('gesucht').hidden=false;$('gname').textContent=D.gesucht}
if(D.naechster)$('naechster').textContent=D.naechster;
sel(namen.includes('Äußere Neustadt')?'Äußere Neustadt':namen[0]);
if(D.beispiel)[$('karte').querySelector('h2'),$('deck').previousElementSibling].forEach(t=>{const p=document.createElement('p');p.textContent='Beispiel: So sieht es aus, wenn gespielt wird. Alle Spieler sind erfunden.';p.style.cssText='color:#f0c75e;font-weight:500';t.after(p)});
const c=$('stars'),x=c.getContext('2d'),ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;let S=[];
function mass(){c.width=c.offsetWidth;c.height=c.offsetHeight;S=Array.from({length:Math.round(c.width*c.height/6000)},()=>[Math.random()*c.width,Math.random()*c.height,Math.random()*1.4+.3,Math.random()*6])}
function male(t){x.clearRect(0,0,c.width,c.height);for(const[a,b,r,o]of S){x.globalAlpha=.25+.35*(ruhig?1:Math.sin(t/900+o)*.5+.5);x.fillStyle='#cfe4ff';x.fillRect(a,b,r,r)}if(!ruhig)requestAnimationFrame(male)}
mass();male(0);addEventListener('resize',()=>{mass();if(ruhig)male(0)});
})();
