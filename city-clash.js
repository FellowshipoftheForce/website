(()=>{
const D=window.CLASH||{},SP=D.spieler||{},ER=D.erobert||{},FEST=D.befestigt||[],$=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
const FARBEN=['#4f9dff','#d9534f','#3fbf8f','#b07ce8','#e8943f','#35c3cf','#e06ba8','#9bbf45','#c9a94e','#7f8cf0','#f0d24f','#5fd16a','#ff7f50','#8fd3ff','#c96bd9','#b0b8c8'];
const namen=ORTE.map(o=>o[0]),farbe={},heim={},besitz={};
Object.keys(SP).forEach((k,i)=>{farbe[k]=SP[k].farbe||FARBEN[i%FARBEN.length];const h=SP[k].heimat;if(namen.includes(h)){heim[k]=h;besitz[h]=k}else if(h)console.warn('Unbekannter Planet:',h)});
for(const n in ER){if(!namen.includes(n)||!SP[ER[n]]){console.warn('Eintrag passt nicht:',n,ER[n]);continue}if(!Object.values(heim).includes(n))besitz[n]=ER[n]}
const zahl={};Object.values(besitz).forEach(k=>zahl[k]=(zahl[k]||0)+1);
const rang=Object.keys(SP).sort((a,b)=>(zahl[b]||0)-(zahl[a]||0));
const el=(t,a,p,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p.appendChild(e);return e};
const h=(t,c,p,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;p.appendChild(e);return e};
const wappen=(k,w,p)=>{el('path',{class:'cr',d:`M0 ${-w*.55}L${w*.48} ${-w*.28}V${w*.2}L0 ${w*.58}L${-w*.48} ${w*.2}V${-w*.28}Z`},p);el('text',{class:'ci',y:w*.16},p,k[0].toUpperCase())};
const LIN=[...document.querySelectorAll('.routen path')],NB={},marke={},IDX={};namen.forEach((n,i)=>{IDX[n]=i;NB[n]=[]});
document.querySelectorAll('[data-b]').forEach(e=>{if(e.tagName==='image')e.setAttribute('href',BILD[e.dataset.b])});
const GEB=[],HOF=[],GR={};
LIN.forEach(l=>{const{a,b}=l.dataset;NB[a].push(b);NB[b].push(a);if(besitz[a]&&besitz[a]===besitz[b]){l.classList.add('mein');l.style.stroke=farbe[besitz[a]];GEB.push([l,el('path',{stroke:farbe[besitz[a]]},$('gebiete'))])}});
ORTE.forEach(([n,art,x,y,r],i)=>{const o=besitz[n];if(!o)return;const f=farbe[o];if(!GR[f]){const g=el('radialGradient',{id:'gr'+Object.keys(GR).length},$('gebiete'));el('stop',{offset:.3,'stop-color':f},g);el('stop',{offset:1,'stop-color':f,'stop-opacity':0},g);GR[f]=g.id}HOF.push([i,r,el('circle',{fill:`url(#${GR[f]})`},$('gebiete'))])});
ORTE.forEach(([n,art,x,y,r])=>{const o=besitz[n],g=el('g',{class:'v'+(o?'':' frei'),tabindex:0,role:'button','aria-label':n+', '+(o||'frei')},$('marken'));g.style.setProperty('--c',o?farbe[o]:'#7d89a3');el('title',{},g,n);
 el('circle',{r:r+16,class:'treffer'},g);
 if(o)el('circle',{r:r+6,class:'ring'},g);
 if(FEST.includes(n))el('circle',{r:r+13,class:'schild'},g);
 if(o){if(heim[o]===n){const s=el('g',{transform:`translate(${r*.8+6} ${-r*.8-6})`},g);wappen(o,27,s)}else el('path',{class:'fl',transform:`translate(${r*.72+4} ${-r*.72-2})`,d:'M0 6V-17L17 -11L0 -5'},g).style.fill=farbe[o]}
 const w=el('g',{class:'wahl'},g),q=r+17;el('circle',{r:q,class:'w1'},w);el('path',{class:'w2',d:`M0 ${-q-8}V${-q+5}M0 ${q+8}V${q-5}M${-q-8} 0H${-q+5}M${q+8} 0H${q-5}`},w);
 el('text',{class:'nm',y:r+24},g,n);marke[n]=g;g.addEventListener('click',()=>{if(!gezogen)wahl(n)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();wahl(n)}})});

// Die Galaxie als Kugel
const PG=[...document.querySelectorAll('#gal .pg')],NETZ=$('netz'),RK=540,CX=700,CY=600;
let dw=0,nw=.25,an=!matchMedia('(prefers-reduced-motion: reduce)').matches,tief='',ziel=null;
const dreh=([x,y,z])=>{const c=Math.cos(dw),s=Math.sin(dw),X=x*c+z*s,Z=-x*s+z*c,cn=Math.cos(nw),sn=Math.sin(nw);return[X,y*cn-Z*sn,y*sn+Z*cn]};
const pr=v=>[CX+v[0]*RK,CY-v[1]*RK];
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const bogen=(a,b)=>{const t=[];for(let k=0;k<=8;k++){const q=k/8;t.push(norm(a.map((x,i)=>x*(1-q)+b[i]*q)))}return t};
const BOG=LIN.map(l=>bogen(KUGEL[IDX[l.dataset.a]],KUGEL[IDX[l.dataset.b]]));
const GRAD=[];for(let m=0;m<12;m++){const a=m*Math.PI/6;GRAD.push(Array.from({length:37},(_,k)=>{const b=-Math.PI/2+k*Math.PI/36;return[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]}))}
for(const b of[-.9,-.45,0,.45,.9])GRAD.push(Array.from({length:73},(_,k)=>{const a=k*Math.PI/36;return[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]}));
const vorn=el('path',{class:'gv'},NETZ),hinten=el('path',{class:'gh'},NETZ);
function lege(){
 let dv='',dh='';for(const l of GRAD){let alt=null;for(const p of l){const v=dreh(p),[X,Y]=pr(v),f=v[2]>=0;if(alt){if(f)dv+=`M${alt}L${X.toFixed(1)} ${Y.toFixed(1)}`;else dh+=`M${alt}L${X.toFixed(1)} ${Y.toFixed(1)}`}alt=X.toFixed(1)+' '+Y.toFixed(1)}}
 vorn.setAttribute('d',dv);hinten.setAttribute('d',dh);
 const flach=modus==='karte';if(flach){vorn.setAttribute('d','');hinten.setAttribute('d','')}
 const D=flach?KUGEL.map(()=>[0,0,1]):KUGEL.map(dreh),t=[];
 ORTE.forEach((o,i)=>{const v=D[i],[X,Y]=flach?FL[i]:pr(v),g=flach?(VB[1]>VB[0]?1.55:1.4):(.72+.55*(v[2]+1)/2)*1.2,m=marke[o[0]];POS[i]=[X,Y];t.push([v[2],i]);
  m.setAttribute('transform',`translate(${X} ${Y}) scale(${g})`);PG[i].setAttribute('transform',`translate(${X} ${Y}) scale(${g}) translate(${-o[2]} ${-o[3]})`);
  const h=v[2]<0;m.classList.toggle('hinten',h);m.classList.toggle('rand',!h&&v[2]<.45);m.setAttribute('tabindex',h?-1:0);PG[i].style.opacity=h?Math.max(.12,.4+v[2]*.4):1});
 LIN.forEach((l,k)=>{if(flach){l.setAttribute('d','M'+FL[IDX[l.dataset.a]]+'L'+FL[IDX[l.dataset.b]]);l.style.opacity=1;return}const p=BOG[k].map(dreh);l.setAttribute('d','M'+p.map(v=>pr(v).map(x=>x.toFixed(1)).join(' ')).join('L'));l.style.opacity=p[4][2]<0?.18:1});
 GEB.forEach(([l,p])=>{p.setAttribute('d',l.getAttribute('d'));p.style.opacity=l.style.opacity==='1'?1:0});
 HOF.forEach(([i,r,c])=>{const v=D[i],[X,Y]=flach?FL[i]:pr(v);c.setAttribute('cx',X);c.setAttribute('cy',Y);c.setAttribute('r',(r+52)*(.6+.4*Math.max(0,v[2])));c.style.opacity=v[2]<0?0:1});
 // hintere Planeten zuerst zeichnen
 t.sort((a,b)=>a[0]-b[0]);const r=t.map(x=>x[1]).join();if(r!==tief&&!$('marken').contains(document.activeElement)){tief=r;const M=$('marken');for(const[,i]of t){M.parentNode.insertBefore(PG[i],M);M.appendChild(marke[ORTE[i][0]])}}}

// Drehen und zoomen
let modus='kugel',gezogen=false,z=1,zwei=null,zg=null,sicht=true,drueber=false,vor=0;const POS=[],R0=$('roll'),G0=$('gal'),MAX=4;
let FL=FLACH,VB=[1000,1600];
function anordnen(){const eng=R0.clientWidth<700,W=eng?2100:2000,H=eng?2200:1400,m=eng?230:110,xs=FLACH.map(p=>p[0]),ys=FLACH.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const P=FLACH.map(([x,y])=>[m+(x-x0)/(x1-x0)*(W-2*m),m+(y-y0)/(y1-y0)*(H-2*m-20)]),min=Math.sqrt((W-2*m)*(H-2*m)/64)*.94;
 for(let it=0;it<400;it++){for(let a=0;a<64;a++)for(let b=a+1;b<64;b++){let dx=P[b][0]-P[a][0],dy=P[b][1]-P[a][1],d=Math.hypot(dx,dy)||.1;if(d<min){const s=(min-d)*.2/d;P[a][0]-=dx*s;P[a][1]-=dy*s;P[b][0]+=dx*s;P[b][1]+=dy*s}}
  for(const p of P){p[0]=Math.max(m,Math.min(W-m,p[0]));p[1]=Math.max(m,Math.min(H-m-20,p[1]))}}
 FL=P;VB=[W,H]}
const ansicht=()=>{if(modus==='karte'){anordnen();G0.setAttribute('viewBox','0 0 '+VB[0]+' '+VB[1]);const eng=R0.clientWidth<700;R0.style.aspectRatio=eng?'auto':VB[0]+'/'+VB[1];R0.style.height=eng?'min(62vh,520px)':''}else{R0.style.height='';G0.setAttribute('viewBox','110 10 1180 1180');R0.style.aspectRatio=''}};
const basis=()=>Math.max(R0.clientWidth,R0.clientWidth<700?1050:0);
const zmin=()=>modus==='karte'?Math.min(1,R0.clientWidth/basis()):1,zmax=()=>modus==='karte'?2.5:MAX;
function setz(n){const mx=(R0.scrollLeft+R0.clientWidth/2)/G0.clientWidth,my=(R0.scrollTop+R0.clientHeight/2)/G0.clientHeight;z=Math.max(zmin(),Math.min(zmax(),n));G0.style.width=modus==='karte'?basis()*z+'px':z*100+'%';R0.classList.toggle('fern',modus==='karte'?G0.clientWidth<700&&z<.75:G0.clientWidth<700);R0.scrollLeft=mx*G0.clientWidth-R0.clientWidth/2;R0.scrollTop=my*G0.clientHeight-R0.clientHeight/2;$('zm').disabled=z<=zmin()+.001;$('zp').disabled=z>=zmax()}
const mittig=()=>{R0.scrollLeft=(G0.clientWidth-R0.clientWidth)/2;R0.scrollTop=(G0.clientHeight-R0.clientHeight)/2};
const schiebe=(a,b)=>{if(modus==='karte'){R0.scrollLeft-=a;R0.scrollTop-=b;return}ziel=null;dw+=a*.006/Math.sqrt(z);nw=Math.max(-1.3,Math.min(1.3,nw+b*.006/Math.sqrt(z)));lege()};
$('zm').onclick=()=>setz(z/1.5);$('zp').onclick=()=>setz(z*1.5);addEventListener('resize',()=>setz(z));
const DB=$('dreh'),zeigeDreh=()=>{DB.textContent=an?'Stopp':'Drehen';DB.setAttribute('aria-pressed',an)};zeigeDreh();DB.onclick=()=>{an=!an;ziel=null;zeigeDreh()};
const mitte=t=>[Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
let ein=null;
R0.addEventListener('touchstart',e=>{if(e.touches.length===2){e.preventDefault();zwei=mitte(e.touches);ein=null;gezogen=true;$('tip').hidden=true}else if(e.touches.length===1){gezogen=false;ein=[e.touches[0].clientX,e.touches[0].clientY]}},{passive:false});
R0.addEventListener('touchmove',e=>{if(zwei&&e.touches.length>1){e.preventDefault();const[d,x,y]=mitte(e.touches),[pd,px,py]=zwei;setz(z*d/pd);schiebe(x-px,y-py);zwei=[d,x,y];return}
 if(!ein||e.touches.length!==1)return;e.preventDefault();const x=e.touches[0].clientX,y=e.touches[0].clientY;if(!gezogen&&Math.hypot(x-ein[0],y-ein[1])<8)return;gezogen=true;schiebe(x-ein[0],y-ein[1]);ein=[x,y]},{passive:false});
R0.addEventListener('touchend',e=>{if(e.touches.length<2)zwei=null;if(!e.touches.length)ein=null});R0.addEventListener('touchcancel',()=>{zwei=null;ein=null});
R0.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();setz(z*Math.exp(-e.deltaY*.01))},{passive:false});
R0.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){gezogen=false;if(e.button===0)zg=[e.clientX,e.clientY]}});
addEventListener('pointermove',e=>{if(!zg)return;const a=e.clientX-zg[0],b=e.clientY-zg[1];if(!gezogen&&Math.hypot(a,b)<5)return;gezogen=true;schiebe(a,b);zg=[e.clientX,e.clientY]});addEventListener('pointerup',()=>zg=null);
R0.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)drueber=true});R0.addEventListener('mouseleave',()=>drueber=false);
new IntersectionObserver(e=>sicht=e[0].isIntersecting).observe(R0);
// Erklärung beim Antippen, Hinweis beim Wischen mit einem Finger
const TIP=$('tip');TIP.querySelector('button').onclick=()=>TIP.hidden=true;
const IK={wappen:'M12 2 20 6v8l-8 8-8-8V6z',fahne:'M6 22V3M6 4h12l-3 4 3 4H6',frei:'M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16',schloss:'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',schwert:'M4 4l13 13M20 4 7 17M14 20l6-6M4 14l6 6',schild:'M12 3l8 3v6c0 5-3.500 8-8 9c-4.500-1-8-4-8-9V6zM9 10h1v5M14 10h1v5',plus:'M12 5v14M5 12h14'};
const erkl=n=>{const o=besitz[n],hm=o&&heim[o]===n,box=TIP.querySelector('span');TIP.querySelector('strong').textContent=n;box.textContent='';
 const chip=(bild,text,farb)=>{const c=h('em','',box);const s=el('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},c);if(farb)s.style.color=farb;el('path',{d:IK[bild]},s);h('i','',c,text)};
 if(!o){chip('frei','Frei');chip('plus','Einnehmbar')}else{chip(hm?'wappen':'fahne',o,farbe[o]);chip(hm?'schloss':'schwert',hm?'Sicher':'Angreifbar')}
 if(FEST.includes(n))chip('schild','2 Siege','#f0c75e');TIP.hidden=false};
const WA=[...document.querySelectorAll('.wahlart button')];
WA.forEach(k=>k.onclick=()=>{modus=k.dataset.m;WA.forEach(x=>x.setAttribute('aria-pressed',x===k));R0.classList.toggle('karte',modus==='karte');DB.hidden=modus==='karte';$('tip').hidden=true;ziel=null;tief='';ansicht();setz(1);lege();mittig();if(gewaehlt)zeige(gewaehlt)});
lege();setz(1);
(function lauf(t){const dt=t-vor;if(dt>32){vor=t;const s=Math.min(dt,100);
 if(ziel){let a=ziel[0]-dw;a-=Math.round(a/6.28319)*6.28319;const b=ziel[1]-nw;dw+=a*.18;nw+=b*.18;if(Math.abs(a)+Math.abs(b)<.01)ziel=null;lege()}
 else if(modus==='kugel'&&an&&sicht&&!drueber&&!zwei&&!ein&&!zg&&z<1.01){dw+=s*.00008;lege()}}requestAnimationFrame(lauf)})(0);
// Planet nach vorn drehen
function zeige(n){if(modus==='karte'){const[X,Y]=FL[IDX[n]],f=G0.clientWidth/VB[0];R0.scrollLeft=X*f-R0.clientWidth/2;R0.scrollTop=Y*f-R0.clientHeight/2;return}const[x,y,z3]=KUGEL[IDX[n]];ziel=[-Math.atan2(x,z3),Math.atan2(y,Math.hypot(x,z3))];R0.scrollLeft=(G0.clientWidth-R0.clientWidth)/2;R0.scrollTop=(G0.clientHeight-R0.clientHeight)/2}
h('option','',$('wahl'),'Planet wählen').value='';[...namen].sort((a,b)=>a.localeCompare(b,'de')).forEach(n=>h('option','',$('wahl'),n));
$('wahl').addEventListener('change',e=>{if(!e.target.value)return abwahl();if(!gewaehlt)lief=an;sel(e.target.value);an=false;zeigeDreh()});
let gewaehlt=null,lief=an;
const wahl=n=>n===gewaehlt?abwahl():sel(n,true);
function ohneMarke(){gewaehlt=null;$('wahl').value='';LIN.forEach(l=>l.classList.remove('aktiv'));for(const k in marke)marke[k].classList.remove('on','nah')}
function abwahl(){ohneMarke();TIP.hidden=true;$('spbar').hidden=true;ziel=null;an=lief;zeigeDreh();setz(1)}
function sel(n,klick){const o=besitz[n],hm=o&&heim[o]===n,fest=FEST.includes(n)?' Befestigt.':'';$('wahl').value=n;globus(IDX[n]);$('dk').textContent=ORTE[IDX[n]][1];$('dn').textContent=n;$('de').textContent=o?(hm?'Heimatplanet':'Eingenommen'):'Noch frei';
 const al=o&&SP[o].anfuehrer?' mit '+SP[o].anfuehrer:'';
 $('dt').textContent=o?o+(hm?' herrscht hier'+al+'.':' hat diesen Planeten eingenommen.')+' Gebiet: '+zahl[o]+(zahl[o]===1?' Planet.':' Planeten.')+fest:'Noch nicht eingenommen. Komm ins Comic-Portal und erweitere dein Gebiet.';
 const w=$('wege');w.textContent='';NB[n].forEach(m=>{const b=h('button','weg',w,m);b.type='button';if(besitz[m])b.style.borderColor=farbe[besitz[m]];b.addEventListener('click',()=>sel(m))});
 LIN.forEach(l=>l.classList.toggle('aktiv',l.dataset.a===n||l.dataset.b===n));
 for(const k in marke){marke[k].classList.toggle('on',k===n);marke[k].classList.toggle('nah',NB[n].includes(k))}
 if(!gewaehlt)lief=an;gewaehlt=n;if(klick){an=false;zeigeDreh();erkl(n)}else TIP.hidden=true;zeige(n)}
// Drehender Planet
const GC=$('globus'),GX=GC.getContext('2d',{willReadFrequently:false}),ruh=matchMedia('(prefers-reduced-motion: reduce)').matches,N=GC.width,MS={};let gp=null,gsicht=true,sprung=0;
const puffer=document.createElement('canvas');puffer.width=puffer.height=N;const PX=puffer.getContext('2d');
function maske(R){if(MS[R])return MS[R];const u=[],v=[],l=[],k=[],a=[],s=Math.sin(.3),c=Math.cos(.3);for(let y=-R-1;y<=R+1;y++)for(let x=-R-1;x<=R+1;x++){const X=x/R,Y=y/R,q=X*X+Y*Y,d=Math.sqrt(q);if(d>1+1/R)continue;const z=Math.sqrt(Math.max(0,1-q)),xr=X*c+Y*s,yr=Math.max(-1,Math.min(1,-X*s+Y*c));u.push((Math.atan2(xr,z)/6.28319+1)*512);v.push(Math.min(255,Math.max(0,(Math.asin(yr)/Math.PI+.5)*256|0)));const h=Math.max(0,Math.min(1,(X*-.62+Y*-.45+z*.64+.16)/1.1)),hh=h*h*(3-2*h);l.push(.05+1.4*hh);k.push(Math.pow(1-z,2.4)*(.2+1.1*hh));a.push(Math.max(0,Math.min(1,(1-d)*R+.5))*255);u.length;(maske.p=maske.p||[]).push(((y+N/2|0)*N+(x+N/2|0))*4)}
 const m={u,v,l,k,a,p:maske.p};maske.p=null;return MS[R]=m}
function globus(i){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.drawImage(im,0,0);const o=ORTE[i],A=[1,3,5].map(k=>parseInt(o[6].slice(k-1,k+1),16));gp={t:x.getImageData(0,0,512,256).data,A,ring:o[7],R:Math.round(N*(o[7]?.25:.39)),hell:/Stadt|Vulkan/.test(o[1])};sprung=ruh?0:performance.now();zeichne(performance.now())};im.src=TEX[i]}
function ringe(vorn){const R=gp.R;GX.save();GX.translate(N/2,N/2);GX.rotate(-.35);for(let k=0;k<26;k++){const q=1.34+k*.026;if(k===13||k===14)continue;GX.globalAlpha=.25+.5*Math.abs(Math.sin(k*1.9));GX.strokeStyle='#'+gp.ring;GX.lineWidth=R*.024;GX.beginPath();GX.ellipse(0,0,R*q,R*q*.27,0,vorn?0:Math.PI,vorn?Math.PI:6.2832);GX.stroke()}GX.restore()}
function zeichne(t){if(!gp)return;const e=sprung?Math.min(1,(t-sprung)/900):1;GX.clearRect(0,0,N,N);const{t:T,A,R,hell}=gp,M=maske(R),I=PX.createImageData(N,N),D=I.data,off=ruh?0:t*.011;
 for(let q=0;q<M.p.length;q++){const p=M.p[q],s=(M.v[q]*512+((M.u[q]+off)&511))*4,l=M.l[q],k=M.k[q];let r=T[s],g=T[s+1],b=T[s+2],f=l;if(hell&&r>150)f=Math.max(l,.85);D[p]=r*f+A[0]*k;D[p+1]=g*f+A[1]*k;D[p+2]=b*f+A[2]*k;D[p+3]=M.a[q]}
 PX.putImageData(I,0,0);const z=e<.45?0:1-Math.pow(1-(e-.45)/.55,3);
 if(z>0){GX.save();GX.translate(N/2,N/2);GX.scale(z,z);GX.translate(-N/2,-N/2);const c=`${A[0]},${A[1]},${A[2]}`,G=GX.createRadialGradient(N/2-R*.1,N/2-R*.08,R*.9,N/2-R*.1,N/2-R*.08,R*1.2);G.addColorStop(0,`rgba(${c},.55)`);G.addColorStop(.35,`rgba(${c},.18)`);G.addColorStop(1,`rgba(${c},0)`);GX.fillStyle=G;GX.fillRect(0,0,N,N);if(gp.ring)ringe(0);GX.drawImage(puffer,0,0);if(gp.ring)ringe(1);GX.restore()}
 if(e<.75){GX.save();GX.translate(N/2,N/2);GX.strokeStyle='#dcedff';GX.lineCap='round';GX.globalAlpha=e<.4?1:1-(e-.4)/.35;for(let k=0;k<90;k++){const a=k*2.39996,b=12+(k*37%100)/100*N*.55,l=Math.pow(Math.min(1,e/.45),2)*N*.5;GX.lineWidth=.7+(k%4)*.5;GX.beginPath();GX.moveTo(Math.cos(a)*b,Math.sin(a)*b);GX.lineTo(Math.cos(a)*(b+2+l),Math.sin(a)*(b+2+l));GX.stroke()}GX.restore()}else sprung=0}
let gz=0;(function lauf(t){if(gp&&gsicht&&t-gz>32&&(!ruh||sprung)){gz=t;zeichne(t)}requestAnimationFrame(lauf)})(0);
new IntersectionObserver(e=>gsicht=e[0].isIntersecting).observe(GC);
const ol=$('rang');ol.hidden=!rang.length;
rang.forEach((k,i)=>{if(i===8)h('li','schnitt',ol,'Bis hier: Finale der besten acht');const b=h('button','',h('li','',ol));b.type='button';b.style.setProperty('--c',farbe[k]);
 const img=(p,n,w,cls)=>{const e=h('img',cls,p);e.src=BILD[IDX[n]];e.alt='';e.width=e.height=w;e.title=n};
 h('span','pl',b,i+1);img(b,heim[k]||namen[0],44,'hw');const m=h('span','mitte',b);h('b','',m,k);const kette=h('span','kette',m);
 namen.filter(n=>besitz[n]===k&&n!==heim[k]).forEach(n=>img(kette,n,22,''));h('strong','zahl',b,zahl[k]||0);
 b.setAttribute('aria-label',(i+1)+'. '+k+', '+(zahl[k]||0)+' Planeten');b.addEventListener('click',()=>spieler(k))});
const deck=$('deck');
const karte=(tag,cls,c)=>{const e=h(tag,'lc'+cls,deck);if(c)e.style.setProperty('--c',c);return e};
const kreis=(e,fn)=>{const s=el('svg',{viewBox:'-60 -60 120 120','aria-hidden':'true'},e);el('circle',{r:54,class:'o1'},s);el('circle',{r:44,class:'o2'},s);fn(s)};
rang.forEach(k=>{const c=karte('button','',farbe[k]);c.type='button';h('span','lt',c,'Heimat · '+(heim[k]||'offen'));kreis(c,s=>{const i=IDX[heim[k]]??0,w=56*(ORTE[i][7]?1.5:1.4);el('image',{href:BILD[i],x:-w,y:-w-4,width:2*w,height:2*w},s);wappen(k,36,el('g',{transform:'translate(0 40)'},s))});h('strong','',c,k);h('span','sw',c,SP[k].anfuehrer||'');h('span','ls',c,(zahl[k]||0)+(zahl[k]===1?' Planet':' Planeten'));c.addEventListener('click',()=>spieler(k))});
const du=karte('a',' frei');du.href='#karte';h('span','lt',du,'Dein Platz');kreis(du,s=>el('text',{class:'plus',y:18},s,'+'));h('strong','',du,'Du?');h('span','ls',du,'Noch '+(64-Object.keys(besitz).length)+' Planeten frei');
if(D.gesucht){$('gesucht').hidden=false;$('gname').textContent=D.gesucht;const g=D.gesucht;if(SP[g]){$('gbild').src=BILD[IDX[heim[g]]??0];$('gtext').textContent=[heim[g]&&'Heimatplanet '+heim[g],SP[g].anfuehrer,(zahl[g]||0)+' Planeten'].filter(Boolean).join(' · ')}}
if(D.naechster){$('naechster').textContent=D.naechster;$('naechster').hidden=false}
sel(namen.includes('Tatooine')?'Tatooine':namen[0]);ohneMarke();ziel=null;
const c=$('stars'),x=c.getContext('2d'),ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;let S=[];
function mass(){c.width=c.offsetWidth;c.height=c.offsetHeight;S=Array.from({length:Math.round(c.width*c.height/6000)},()=>[Math.random()*c.width,Math.random()*c.height,Math.random()*1.4+.3,Math.random()*6])}
function male(t){x.clearRect(0,0,c.width,c.height);for(const[a,b,r,o]of S){x.globalAlpha=.25+.35*(ruhig?1:Math.sin(t/900+o)*.5+.5);x.fillStyle='#cfe4ff';x.fillRect(a,b,r,r)}if(!ruhig)requestAnimationFrame(male)}
mass();male(0);addEventListener('resize',()=>{mass();if(ruhig)male(0)});

// Spielhistorie eines Spielers
function verlauf(k){const V=$('verlauf'),L=V.querySelector('ol');L.textContent='';
 const mein=(D.partien||[]).filter(p=>p.a===k||p.b===k),siege=mein.filter(p=>p.sieger===k).length,remis=mein.filter(p=>!p.sieger).length;
 V.style.setProperty('--c',farbe[k]);$('vname').textContent=k;$('vbild').src=BILD[IDX[heim[k]]??0];
 $('vbilanz').textContent='';[[siege===1?'Sieg':'Siege',siege],[mein.length-siege-remis===1?'Niederlage':'Niederlagen',mein.length-siege-remis],['Remis',remis],['Planeten',zahl[k]||0]].forEach(([t,z])=>{const e=h('span','',$('vbilanz'));h('b','',e,z);h('i','',e,t)});
 const IKON={sieg:'M5 12l5 5 9-10',aus:'M6 6l12 12M18 6 6 18',remis:'M5 9h14M5 15h14',schild:'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z',heim:'M12 2 20 6v8l-8 8-8-8V6z'};
 const zeile=(art,titel,unter,planet)=>{const li=h('li',art,L),s=el('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},li);el('path',{d:IKON[art]},s);const m=h('span','',li);h('b','',m,titel);h('i','',m,unter);if(planet){const b=h('em','',li);const img=h('img','',b);img.src=BILD[IDX[planet]];img.alt='';b.appendChild(document.createTextNode(planet))}};
 const clashe=[...new Set([1,...mein.map(p=>p.clash)])].sort((a,b)=>b-a);
 clashe.forEach(c=>{const d=mein.find(p=>p.clash===c&&p.datum);h('li','kopfzeile',L,'Clash '+c+(d?' · '+d.datum:''));
  mein.filter(p=>p.clash===c).forEach(p=>{const geg=p.a===k?p.b:p.a;
   if(!p.sieger)zeile('remis','Remis','gegen '+geg);
   else if(p.sieger!==k)zeile('aus','Niederlage','gegen '+geg);
   else if(p.befestigt)zeile('schild','Sieg, befestigt','gegen '+geg,p.befestigt);
   else zeile('sieg','Sieg','gegen '+geg,p.erobert)});
  if(c===1&&heim[k])zeile('heim','Heimat gewählt','Invasion',heim[k])});
 V.showModal();L.scrollTop=0}
$('vzu').onclick=()=>$('verlauf').close();$('verlauf').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

// Spieler in die Mitte holen
let SPK=null;
function spieler(k){const n=heim[k]||namen[0];SPK=k;$('tip').hidden=true;sel(n,true);
 setz(modus==='karte'?1:1.35);zeige(n);
 $('tip').hidden=true;
 const B=$('spbar');B.style.setProperty('--c',farbe[k]);B.querySelector('strong').textContent=k;B.hidden=false;
 scrollTo({top:document.querySelector('.map').getBoundingClientRect().top+scrollY-96,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
const zu=()=>$('spbar').hidden=true;
$('sph').onclick=()=>verlauf(SPK);$('spx').onclick=abwahl;
$('wahl').addEventListener('change',zu);document.querySelectorAll('.wahlart button').forEach(b=>b.addEventListener('click',zu));
new MutationObserver(()=>{if(!$('tip').hidden)zu()}).observe($('tip'),{attributes:true,attributeFilter:['hidden']});
})();
