(function(){
'use strict';
const D=window.DAYS,X=window.EXTRA,$=s=>document.querySelector(s),view=$('#view'),sheet=$('#sheet');
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const todayISO=()=>{const p=new URLSearchParams(location.search).get('oggi');if(p)return p;const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const dots=n=>'<span class="dots" title="Impegno">'+'●'.repeat(n)+'<span class="off">'+'●'.repeat(4-n)+'</span></span>';
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);

const HOR={ES:'#f0643a',GT:'#f5a64a',BZ:'#f7b267',MX:'#f6b14a'};
function scene(H,c,withTemple){
  const W=400,g=Math.round(H*.70),sunR=Math.round(H*.17);
  const stars=[[30,18],[80,40],[140,14],[210,30],[270,12],[330,34],[372,16],[110,60],[300,58],[50,70]].filter(p=>p[1]<H*.3).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.1" fill="#fff" opacity=".8"/>`).join('');
  const leaf=(x,y,r,sc)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc})"><path d="M0 0C-10-40 -6-90 10-120 20-85 18-40 0 0z" fill="#69b94a"/><path d="M0 0C4-40 6-80 10-120" stroke="#2f7a3a" stroke-width="2" fill="none"/></g>`;
  const id='g'+Math.random().toString(36).slice(2,7);
  return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2443"/><stop offset=".45" stop-color="#5b3a7d"/><stop offset=".78" stop-color="${HOR[c]||'#f3a249'}"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
  <radialGradient id="${id}u"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#ffd77a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e8b57"/><stop offset="1" stop-color="#0f3d2e"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${id}s)"/>${stars}
  <circle cx="215" cy="${g-sunR*.9}" r="${sunR*1.9}" fill="url(#${id}u)"/><circle cx="215" cy="${g-sunR*.9}" r="${sunR}" fill="#ffe08f"/>
  <path d="M0 ${g} L0 ${g-H*.2} L60 ${g-H*.34} L120 ${g-H*.16} L170 ${g-H*.27} L210 ${g} Z" fill="#6a4a8e" opacity=".9"/>
  <path d="M200 ${g} L286 ${g-H*.38} L300 ${g-H*.42} L322 ${g-H*.42} L336 ${g-H*.38} L420 ${g} Z" fill="#4a2f78"/>
  <path d="M300 ${g-H*.42} L305 ${g-H*.3} L311 ${g-H*.36} L318 ${g-H*.24} L324 ${g-H*.34} L322 ${g-H*.42}Z" fill="#ff7b2e"/>
  <ellipse cx="311" cy="${g-H*.43}" rx="14" ry="5" fill="#ffb347"/><circle cx="311" cy="${g-H*.5}" r="3" fill="#ffb347"/><circle cx="318" cy="${g-H*.56}" r="2" fill="#ffb347" opacity=".8"/>
  ${withTemple?`<g fill="#0f3d2e" transform="translate(0 ${g}) scale(1 .78) translate(0 ${-g})"><rect x="52" y="${g-H*.2}" width="36" height="${H*.2}"/><rect x="60" y="${g-H*.3}" width="20" height="${H*.1}"/><rect x="66" y="${g-H*.38}" width="8" height="${H*.08}"/><rect x="40" y="${g-H*.1}" width="60" height="${H*.1}"/><rect x="66" y="${g-H*.23}" width="8" height="${H*.04}" fill="#f2a93b"/></g>`:''}
  <path d="M0 ${g-6} Q60 ${g-24} 130 ${g-8} T270 ${g-10} T400 ${g-6} L400 ${H} L0 ${H} Z" fill="url(#${id}j)"/>
  <path d="M0 ${g+14} Q80 ${g-4} 170 ${g+12} T400 ${g+8} L400 ${H} L0 ${H}Z" fill="#14573a" opacity=".85"/>
  ${leaf(14,H+4,-18,H/300)}${leaf(-6,H+4,-34,H/340)}${leaf(386,H+4,18,H/300)}${leaf(408,H+4,34,H/340)}</svg>`;
}
function pyr(n,col){
  return `<svg viewBox="0 0 58 48" aria-hidden="true"><g fill="${col}"><rect x="24" y="1" width="10" height="7"/><rect x="16" y="8" width="26" height="8"/><rect x="7" y="16" width="44" height="9"/><rect x="0" y="25" width="58" height="23"/></g><rect x="27" y="3" width="4" height="3" fill="#ffe08f"/><text x="29" y="43" text-anchor="middle" font-family="Alegreya,Georgia,serif" font-weight="900" font-size="21" fill="#fff">${String(n).padStart(2,'0')}</text></svg>`;
}
const cssv=k=>getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim();
let state={tab:store.get('tab','oggi'),filter:'ALL',q:''};

function dayCard(d,t){
  const cls=['card','day',d.c]; if(d.iso===t)cls.push('today'); else if(d.iso<t)cls.push('past');
  const col=cssv(d.c);
  return `<button class="${cls.join(' ')}" data-day="${d.n}"><div class="pyr">${pyr(d.n,col)}<small>${esc(d.wd)}<i>${esc(d.date)}</i></small></div>
  <div style="flex:1;min-width:0"><div class="rt">${esc(d.route)}</div><div class="t">${esc(d.title)}</div>
  <div class="s">${esc(d.stay)} &nbsp; ${dots(d.lv)}</div></div></button>`;
}
function openDay(n){
  const d=D[n-1],ctry=X.countries[d.c];
  sheet.hidden=false;sheet.scrollTop=0;
  sheet.innerHTML=`<div class="in"><button class="close" aria-label="Chiudi">✕</button>
  <div class="card ${d.c}"><div class="dh">${scene(190,d.c,d.n%2===0)}<div class="in2"><span class="pill">${esc(ctry.n)}</span><div class="rt2" style="margin-top:8px">${esc(d.wd)} ${esc(d.date)} · ${esc(d.route)}</div><h2>${esc(d.title)}</h2></div><div class="dnum">${pyr(d.n,cssv(d.c))}</div></div>
  <div class="body">${d.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
  ${d.tip?`<div class="tip"><b>Consiglio</b>${esc(d.tip)}</div>`:''}
  ${d.price?`<div class="price"><b>Prezzi indicativi</b>${esc(d.price)}</div>`:''}
  <div class="facts"><div class="fact w"><b>Pernottamento</b>${esc(d.stay)}</div><div class="fact"><b>Trasporto</b>${esc(d.transport)}</div><div class="fact"><b>Pasti</b>${esc(d.meals)}</div><div class="fact w"><b>Impegno</b>${esc(d.effort)} &nbsp;${dots(d.lv)}</div></div>
  <a class="btn" target="_blank" rel="noopener" href="${maps(d.stay.split(',')[0]+' '+ctry.n)}">Apri in Maps ›</a>
  <div class="nav2">${n>1?`<button class="btn" data-day="${n-1}">‹ Giorno ${n-1}</button>`:''}${n<28?`<button class="btn pri" data-day="${n+1}">Giorno ${n+1} ›</button>`:''}</div></div></div>`;
  history.replaceState(null,'','#g'+n);
}
function closeSheet(){sheet.hidden=true;history.replaceState(null,'',location.pathname+location.search)}

function hero(kick,t1,big,it,foot){
  return `<div class="scene">${scene(330,'ES',true)}<div class="txt"><div class="kick">${kick}</div>${t1?`<div class="t1">${t1}</div>`:''}<div class="big" ${big.length>8?'style="font-size:40px;line-height:1.05;margin-top:6px"':''}>${big}</div><div class="it">${it}</div>
  <div class="chips2">${Object.entries(X.countries).map(([k,c])=>`<span class="cp ${k}">${c.n}</span>`).join('')}</div></div>
  <div class="ft">${foot.map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div></div>`;
}
function tabOggi(){
  const t=todayISO(),first=D[0].iso,last=D[27].iso;let h='';
  const cnt=Object.entries(X.countries).map(([k,c])=>`<div class="cty ${k}"><div><b>${c.n}</b><small>${c.range}</small></div><div class="n">${c.nights}<small style="font:600 12px var(--sans)"> notti</small></div></div>`).join('');
  if(t<first){
    const n=dayDiff(t,first);
    h+=hero('Programma di viaggio personalizzato','Nel paese dei','MAYA','Dai vulcani ai Caraibi',[['Partenza','30.12.2026'],['Mancano',n+(n==1?' giorno':' giorni')],['Durata','28 giorni · 27 notti']]);
    const todo=X.checklist.filter(c=>c[3]).slice(0,5);
    h+=`<h3 class="u">Da fare adesso</h3><div class="card">${todo.map(c=>`<div class="row"><div class="g"><b>${esc(c[0])}</b><small>${esc(c[1])} — ${esc(c[2])}</small></div></div>`).join('')}<button class="btn pri" data-go="prenota" style="margin-top:10px;--c:var(--deep)">Apri la lista completa ›</button></div>`;
    h+=`<h3 class="u">Primi giorni</h3>`+D.slice(0,3).map(d=>dayCard(d,t)).join('');
  }else if(t>last){
    h+=hero('Il viaggio è concluso','','¡Buen viaje!','Dai vulcani ai Caraibi',[['Percorso','San Salvador → Cancún'],['Durata','28 giorni']]);
  }else{
    const d=D.find(x=>x.iso===t),i=d.n;
    h+=hero(`Oggi · giorno ${d.n} di 28 · ${esc(d.wd)} ${esc(d.date)}`,'',esc(d.title),esc(d.route),[['Paese',X.countries[d.c].n],['Notte',esc(d.stay)],['Impegno',esc(d.effort)]]);
    h+=dayCard(d,t);
    if(D[i])h+=`<h3 class="u">Domani</h3>`+dayCard(D[i],t);
    if(D[i+1])h+=`<h3 class="u">Dopodomani</h3>`+dayCard(D[i+1],t);
  }
  h+=`<h3 class="u">Quattro paesi</h3>${cnt}`;
  return h;
}
function tabGiorni(){
  const t=todayISO();
  const chips=[['ALL','Tutti']].concat(Object.entries(X.countries).map(([k,c])=>[k,c.n]));
  const q=state.q.trim().toLowerCase();
  const list=D.filter(d=>(state.filter==='ALL'||d.c===state.filter)&&(!q||(d.title+d.route+d.stay+d.paras.join(' ')+d.tip+d.date+d.wd).toLowerCase().includes(q)));
  return `<input type="search" id="q" placeholder="Cerca: Tikal, shuttle, Bacalar…" value="${esc(state.q)}">
  <div class="chips">${chips.map(c=>`<button class="chip ${c[0]} ${state.filter===c[0]?'on':''}" data-f="${c[0]}">${c[1]}</button>`).join('')}</div>
  <div id="list">${list.length?list.map(d=>dayCard(d,t)).join(''):'<div class="empty">Nessun risultato</div>'}</div>`;
}
function drawMap(o){
  const W=360,pad=26,k=Math.cos(o.mid*Math.PI/180);
  const wDeg=(o.lo[1]-o.lo[0])*k,hDeg=o.la[1]-o.la[0];
  const s=(W-2*pad)/wDeg,H=Math.round(hDeg*s+2*pad);
  const P=(lat,lon)=>[pad+(lon-o.lo[0])*k*s,pad+(o.la[1]-lat)*s];
  const all=X.stops.map((a,i)=>({a,i,p:P(a[1],a[2])}));
  const vis=all.filter(z=>o.only.includes(z.i));
  let sv=`<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label}"><polyline points="${all.map(z=>z.p.join(',')).join(' ')}" fill="none" stroke="#8a6a2a" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round" opacity=".8"/>`;
  const cs=getComputedStyle(document.documentElement);
  vis.forEach(z=>{const [x,y]=z.p,a=z.a,col=cs.getPropertyValue('--'+a[3]),lb=o.lab[z.i];
    sv+=`<g data-stop="${z.i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${o.r}" fill="${col}" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${y+3.2}" text-anchor="middle" font-size="${o.r>8?10:9}" font-weight="800" fill="#fff">${z.i+1}</text>`;
    if(lb)sv+=`<text x="${x+lb[0]}" y="${y+lb[1]}" text-anchor="${lb[2]}" font-size="11" font-weight="700" fill="currentColor" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${esc(a[0])}</text>`;
    sv+='</g>';});
  return sv+'</svg>';
}
function tabMappa(){
  const st=X.stops;
  const full=drawMap({label:'Mappa schematica del percorso',lo:[-92.2,-86.2],la:[13.5,21.3],mid:17,r:9,
    only:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],
    lab:{8:[-12,4,'end'],9:[-12,-4,'end'],10:[12,12,'start'],11:[12,4,'start'],12:[-12,4,'end'],13:[-12,4,'end'],14:[-12,4,'end']}});
  const zoom=drawMap({label:'Zoom El Salvador e altopiano del Guatemala',lo:[-92.0,-88.9],la:[13.55,14.95],mid:14,r:7,only:[0,1,2,3,4,5,6,7],
    lab:{0:[0,19,'middle'],1:[0,-12,'middle'],2:[0,19,'middle'],3:[-11,4,'end'],4:[12,-8,'start'],5:[0,-12,'middle'],6:[8,-9,'start'],7:[12,20,'start']}});
  return `<h2 class="u">Il percorso</h2>${full}<div class="legend">${Object.entries(X.countries).map(([k,c])=>`<span class="${k}">${c.n}</span>`).join('')}</div>
  <h3 class="u">Zoom: El Salvador e altopiano</h3>${zoom}
  <p style="color:var(--mut);font-size:13px">Mappa schematica che funziona anche offline. Tocca una tappa per i dettagli e per aprirla in Maps.</p>
  <h3 class="u">Tappe</h3><div class="card">${st.map((a,i)=>`<div class="row ${a[3]}" data-stop="${i}" style="cursor:pointer"><span class="pill">${i+1}</span><div class="g"><b>${esc(a[0])}</b><small>${esc(X.countries[a[3]].n)} · giorni ${esc(a[4])}</small></div></div>`).join('')}</div>`;
}
function openStop(i){
  const a=X.stops[i],c=X.countries[a[3]];
  const ds=D.filter(d=>d.stay.toLowerCase().includes(a[0].split(' ')[0].toLowerCase())||d.route.toLowerCase().includes(a[0].split(' ')[0].toLowerCase()));
  sheet.hidden=false;sheet.scrollTop=0;
  sheet.innerHTML=`<div class="in"><button class="close" aria-label="Chiudi">✕</button><div class="card ${a[3]}"><div class="dh">${scene(130,a[3],false)}<div class="in2"><span class="pill">${esc(c.n)}</span><div class="rt2" style="margin-top:8px">giorni ${esc(a[4])}</div><h2>${esc(a[0])}</h2></div></div>
  <a class="btn pri" target="_blank" rel="noopener" href="${maps(a[0]+' '+c.n)}">📍 Apri in Maps</a>
  <h3 class="u">Giorni collegati</h3>${ds.map(d=>`<div class="row" data-day="${d.n}" style="cursor:pointer"><span class="pill ${d.c}">G${d.n}</span><div class="g"><b>${esc(d.title)}</b><small>${esc(d.wd)} ${esc(d.date)}</small></div></div>`).join('')||'<div class="empty">—</div>'}</div></div>`;
}
function tabPrenota(){
  const done=store.get('chk',{});
  const nTodo=X.lodging.filter(l=>l.st==='todo').length;
  let h=`<h2 class="u">Alloggi</h2><div class="card">`+X.lodging.map(l=>`<div class="row ${l.urg?'urg':''}"><div class="g"><b>${esc(l.place)}</b><small>${esc(l.from)} → ${esc(l.to)} · ${l.nights} ${l.nights>1?'notti':'notte'} · ${esc(l.name)}${l.price?' · '+esc(l.price):''}</small></div><span class="st ${l.st}">${l.st==='ok'?'Confermato':l.st==='inc'?'Incluso':'Da prenotare'}</span></div>`).join('')+`</div>
  <p style="color:var(--mut);font-size:13px">${nTodo} alloggi ancora da prenotare. Conferme in base agli screenshot Booking.com del 13 dicembre.</p>
  <h2 class="u" style="margin-top:22px">Lista da fare</h2><div class="card">`+X.checklist.map((c,i)=>`<label class="check ${done[i]?'done':''}"><input type="checkbox" data-chk="${i}" ${done[i]?'checked':''}><div><b>${esc(c[0])}</b><small>${esc(c[1])} — ${esc(c[2])}</small></div></label>`).join('')+`</div>
  <h2 class="u" style="margin-top:22px">Trasferimenti</h2><div class="card" style="overflow-x:auto"><table><tr><th>Data</th><th>Tratta</th><th>Mezzo e prezzo</th></tr>`+X.transfers.map(t=>`<tr><td><b>${esc(t[0])}</b></td><td>${esc(t[1])}<br><small style="color:var(--mut)">${esc(t[3])}</small></td><td>${esc(t[2])}<br><small style="color:var(--mut)">${esc(t[4])}</small></td></tr>`).join('')+`</table></div>
  <h2 class="u" style="margin-top:22px">Budget a persona</h2><div class="card">`+X.budget.map((b,i)=>`<div class="row"><div class="g">${i==X.budget.length-1?'<b>'+esc(b[0])+'</b>':esc(b[0])}</div><b>${esc(b[1])}</b></div>`).join('')+`</div>`;
  return h;
}
function tabInfo(){
  return `<h2 class="u">Informazioni pratiche</h2><div class="card">`+X.info.map(s=>`<details><summary>${esc(s.t)}</summary><ul>${s.i.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details>`).join('')+`</div>
  <h2 class="u" style="margin-top:22px">Numeri di emergenza</h2><div class="card">`+X.emerg.map(e=>`<div class="row"><b style="min-width:92px">${esc(e[0])}</b><div class="g">${esc(e[1])}</div></div>`).join('')+`</div>
  <p style="color:var(--mut);font-size:12px">Proposta non vincolante, informazioni raccolte a ottobre 2026. Prezzi, orari e tasse possono cambiare: verificare ogni servizio al momento della prenotazione. Nei dati contrassegnati da «ca.» o da * si tratta di stime.</p>`;
}
const TABS={oggi:tabOggi,giorni:tabGiorni,mappa:tabMappa,prenota:tabPrenota,info:tabInfo};
function render(){
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===state.tab));
  view.innerHTML=TABS[state.tab]();
}
function go(t){state.tab=t;store.set('tab',t);render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-tab]');if(t){go(t.dataset.tab);return}
  if(e.target.closest('.close')){closeSheet();return}
  const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
  const d=e.target.closest('[data-day]');if(d){openDay(+d.dataset.day);return}
  const s=e.target.closest('[data-stop]');if(s){openStop(+s.dataset.stop);return}
  const f=e.target.closest('[data-f]');if(f){state.filter=f.dataset.f;render();return}
});
document.addEventListener('change',e=>{const c=e.target.closest('[data-chk]');if(c){const m=store.get('chk',{});m[c.dataset.chk]=c.checked;store.set('chk',m);c.closest('.check').classList.toggle('done',c.checked)}});
document.addEventListener('input',e=>{if(e.target.id==='q'){state.q=e.target.value;const pos=e.target.selectionStart;render();const q=$('#q');q.focus();q.setSelectionRange(pos,pos)}});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet()});
window.addEventListener('popstate',()=>{if(!sheet.hidden)closeSheet()});
render();
const m=location.hash.match(/^#g(\d+)$/);if(m&&+m[1]>=1&&+m[1]<=28)openDay(+m[1]);
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
