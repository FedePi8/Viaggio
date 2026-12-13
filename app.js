const T={
it:{dFiles:'File dell\'app',diagT:'Verifica installazione',dHttps:'Indirizzo sicuro (https)',dManifest:'Manifest dell\'app trovato',dIcon:'Icona',dSw:'Modalità offline attiva',dInstalled:'Aperta come app installata',dAllOk:'Tutto a posto: in Chrome usa il menu ⋮ → «Installa app» (o «Aggiungi a schermata Home»).',dFix:'Qualcosa manca: se c\'è una ✗ su icone o manifest, carica di nuovo tutti i file nella radice del repository; se manca https, apri l\'indirizzo github.io e non il file dello zip.',details:'Dettagli',fitRoute:'Mostra tutto il percorso',locate:'La mia posizione',noGps:'Posizione non disponibile',mapNote2:'Mappa vera: le zone che guardi con la rete restano salvate per quando sei offline; senza rete vedi comunque i confini e il percorso. Il tasto ◎ mostra dove sei (serve il GPS, non la rete).',instTitle:'Installa l\'app sul telefono',instAndroid:'Si apre a schermo intero e funziona anche offline.',instBtn:'Installa',instIos:'In Safari: tocca Condividi □↑ e poi «Aggiungi a Home».',hdr:'Programma di viaggio',lang:'Italiano',tabs:{oggi:'Oggi',giorni:'Giorni',mappa:'Mappa',prenota:'Prenota',utili:'Utility',info:'Info'},
 kick:'Programma di viaggio personalizzato',title1:'Nel paese dei',sub:'Dai vulcani ai Caraibi',depart:'Partenza',missing:'Mancano',duration:'Durata',days28:'28 giorni · 27 notti',day:'giorno',days:'giorni',
 todayK:'Oggi · giorno {n} di 28',country:'Paese',night:'Notte',effort:'Impegno',over:'Il viaggio è concluso',overT:'¡Buen viaggio!',route:'Percorso',
 todo:'Da fare adesso',fullList:'Apri la lista completa ›',first:'Primi giorni',tomorrow:'Domani',after:'Dopodomani',countries:'Quattro paesi',nightsWord:'notti',
 search:'Cerca: Tikal, shuttle, Bacalar…',all:'Tutti',none:'Nessun risultato',jumpToday:'Vai a oggi',
 tip:'Consiglio',price:'Prezzi indicativi',stay:'Pernottamento',transport:'Trasporto',meals:'Pasti',openMaps:'Apri in Maps ›',prev:'‹ Giorno {n}',next:'Giorno {n} ›',share:'Condividi',notes:'Le tue note per questo giorno',notesPh:'Appunti, codici di prenotazione, orari…',
 route2:'Il percorso',zoom:'Zoom: El Salvador e altopiano',mapNote:'Mappa schematica che funziona anche offline. Tocca una tappa per i dettagli e per aprirla in Maps.',stops:'Tappe',daysWord:'giorni',linked:'Giorni collegati',
 lodging:'Alloggi',confirmed:'Confermato',toBook:'Da prenotare',included:'Incluso',nToBook:'{n} alloggi ancora da prenotare. Conferme in base agli screenshot Booking.com del 13 dicembre.',checklist:'Lista da fare',transfers:'Trasferimenti',budget:'Budget a persona',nightsN:'{n} notti',nightN:'1 notte',
 thDate:'Data',thRoute:'Tratta',thMeans:'Mezzo e prezzo',
 infoT:'Informazioni pratiche',emergT:'Numeri di emergenza',disc:'Proposta non vincolante, informazioni raccolte a ottobre 2026. Prezzi, orari e tasse possono cambiare: verificare ogni servizio al momento della prenotazione. Nei dati contrassegnati da «ca.» o da * si tratta di stime.',
 tools:{valuta:'Valuta',spese:'Spese',frasi:'Frasi',pack:'Valigia',note:'Note'},
 conv:'Convertitore di valuta',amount:'Importo',refresh:'Aggiorna i tassi',ratesInfo:'Tassi indicativi, aggiornati: {d}. Con la rete premi «Aggiorna».',ratesOld:'Tassi di partenza approssimativi: aggiornali quando hai la rete.',ratesOk:'Tassi aggiornati',ratesErr:'Aggiornamento non riuscito (nessuna rete?)',
 exp:'Spese di viaggio',expAdd:'Aggiungi spesa',expNote:'Nota (facoltativa)',cats:{food:'Cibo',transport:'Trasporti',lodging:'Alloggio',activities:'Attività',other:'Altro'},total:'Totale (in EUR)',expEmpty:'Nessuna spesa registrata.',expCsv:'Esporta CSV',del:'Elimina',perDay:'Media al giorno',
 phr:'Frasario spagnolo',phrCats:{base:'Base',money:'Soldi',transport:'Trasporti',food:'Cibo',lodging:'Alloggio',help:'Aiuto'},listen:'Ascolta',
 pack:'Lista valigia',packDone:'{a} di {b} pronti',docs:'Documenti e note',docsPh:'Codici di prenotazione, numeri di volo, contatti di guide e lodge, indirizzi…',saved:'Salvato sul telefono',
 sun:'Alba',sunset:'Tramonto',localNow:'Ora locale',home:'A casa',sosT:'Emergenza',call:'Chiama',backup:'Copia di sicurezza',exportB:'Esporta dati',importB:'Importa dati',imported:'Dati importati',reset:'Cancella dati locali',resetQ:'Cancellare note, spese e spunte salvate su questo telefono?',
 install:'Installa l\'app',installTxt:'iPhone: Condividi → «Aggiungi a Home». Android: menu ⋮ → «Installa app». Poi funziona anche offline.',version:'Versione',offline:'Funziona anche offline',about:'Informazioni sull\'app',
 homeCity:'Roma',quick:'Strumenti rapidi',qExp:'Spesa',qPhr:'Frasi',qConv:'Valuta',qSos:'SOS',tonight:'Stanotte dormite a',
 mo:['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],wd:['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],
 dfmt:(d,m)=>(d===1?'1°':d)+' '+m},
de:{dFiles:'App-Dateien',diagT:'Installations-Check',dHttps:'Sichere Adresse (https)',dManifest:'App-Manifest gefunden',dIcon:'Icon',dSw:'Offline-Modus aktiv',dInstalled:'Als installierte App geöffnet',dAllOk:'Alles in Ordnung: in Chrome Menü ⋮ → «App installieren» (oder «Zum Startbildschirm hinzufügen»).',dFix:'Etwas fehlt: Bei ✗ bei Icons oder Manifest alle Dateien erneut ins Hauptverzeichnis des Repositorys hochladen; ohne https die github.io-Adresse öffnen, nicht die Datei aus dem Zip.',details:'Details',fitRoute:'Ganze Route zeigen',locate:'Mein Standort',noGps:'Standort nicht verfügbar',mapNote2:'Echte Karte: Bereiche, die du mit Netz ansiehst, bleiben für offline gespeichert; ohne Netz siehst du trotzdem Grenzen und Route. Die Taste ◎ zeigt deinen Standort (GPS genügt, kein Netz nötig).',instTitle:'App auf dem Handy installieren',instAndroid:'Öffnet im Vollbild und funktioniert auch offline.',instBtn:'Installieren',instIos:'In Safari: Teilen □↑ antippen, dann «Zum Home-Bildschirm».',hdr:'Reiseprogramm',lang:'Deutsch',tabs:{oggi:'Heute',giorni:'Tage',mappa:'Karte',prenota:'Buchen',utili:'Tools',info:'Info'},
 kick:'Persönliches Reiseprogramm',title1:'Im Land der',sub:'Von den Vulkanen bis zur Karibik',depart:'Abreise',missing:'Noch',duration:'Dauer',days28:'28 Tage · 27 Nächte',day:'Tag',days:'Tage',
 todayK:'Heute · Tag {n} von 28',country:'Land',night:'Nacht',effort:'Pensum',over:'Die Reise ist zu Ende',overT:'¡Buen viaje!',route:'Route',
 todo:'Jetzt zu erledigen',fullList:'Ganze Liste öffnen ›',first:'Die ersten Tage',tomorrow:'Morgen',after:'Übermorgen',countries:'Vier Länder',nightsWord:'Nächte',
 search:'Suche: Tikal, Shuttle, Bacalar…',all:'Alle',none:'Keine Treffer',jumpToday:'Zu heute',
 tip:'Tipp',price:'Richtpreise',stay:'Übernachtung',transport:'Transport',meals:'Verpflegung',openMaps:'In Maps öffnen ›',prev:'‹ Tag {n}',next:'Tag {n} ›',share:'Teilen',notes:'Deine Notizen zu diesem Tag',notesPh:'Notizen, Buchungscodes, Zeiten…',
 route2:'Die Route',zoom:'Zoom: El Salvador und Hochland',mapNote:'Schematische Karte, funktioniert auch offline. Tippe auf eine Station für Details und um sie in Maps zu öffnen.',stops:'Stationen',daysWord:'Tage',linked:'Zugehörige Tage',
 lodging:'Unterkünfte',confirmed:'Bestätigt',toBook:'Zu buchen',included:'Inklusive',nToBook:'{n} Unterkünfte noch zu buchen. Bestätigungen nach den Booking.com-Screenshots vom 13. Dezember.',checklist:'To-do-Liste',transfers:'Transfers',budget:'Budget pro Person',nightsN:'{n} Nächte',nightN:'1 Nacht',
 thDate:'Datum',thRoute:'Strecke',thMeans:'Mittel und Preis',
 infoT:'Praktische Informationen',emergT:'Notrufnummern',disc:'Unverbindlicher Vorschlag, Informationen von Oktober 2026. Preise, Zeiten und Gebühren können sich ändern: jede Leistung bei der Buchung prüfen. Mit «ca.» oder * markierte Angaben sind Schätzungen.',
 tools:{valuta:'Währung',spese:'Ausgaben',frasi:'Sätze',pack:'Packliste',note:'Notizen'},
 conv:'Währungsrechner',amount:'Betrag',refresh:'Kurse aktualisieren',ratesInfo:'Richtkurse, Stand: {d}. Mit Netz «Aktualisieren» drücken.',ratesOld:'Ungefähre Startkurse: aktualisiere sie, wenn du Netz hast.',ratesOk:'Kurse aktualisiert',ratesErr:'Aktualisierung fehlgeschlagen (kein Netz?)',
 exp:'Reiseausgaben',expAdd:'Ausgabe hinzufügen',expNote:'Notiz (optional)',cats:{food:'Essen',transport:'Transport',lodging:'Unterkunft',activities:'Aktivitäten',other:'Sonstiges'},total:'Summe (in EUR)',expEmpty:'Noch keine Ausgaben erfasst.',expCsv:'CSV exportieren',del:'Löschen',perDay:'Durchschnitt pro Tag',
 phr:'Spanisch-Sprachführer',phrCats:{base:'Basis',money:'Geld',transport:'Transport',food:'Essen',lodging:'Unterkunft',help:'Hilfe'},listen:'Anhören',
 pack:'Packliste',packDone:'{a} von {b} gepackt',docs:'Dokumente und Notizen',docsPh:'Buchungscodes, Flugnummern, Kontakte von Guides und Lodges, Adressen…',saved:'Auf dem Handy gespeichert',
 sun:'Sonnenaufgang',sunset:'Sonnenuntergang',localNow:'Ortszeit',home:'Zuhause',sosT:'Notfall',call:'Anrufen',backup:'Datensicherung',exportB:'Daten exportieren',importB:'Daten importieren',imported:'Daten importiert',reset:'Lokale Daten löschen',resetQ:'Notizen, Ausgaben und Häkchen auf diesem Handy löschen?',
 install:'App installieren',installTxt:'iPhone: Teilen → «Zum Home-Bildschirm». Android: Menü ⋮ → «App installieren». Danach läuft sie auch offline.',version:'Version',offline:'Funktioniert auch offline',about:'Über die App',
 homeCity:'Berlin',quick:'Schnellzugriff',qExp:'Ausgabe',qPhr:'Sätze',qConv:'Währung',qSos:'SOS',tonight:'Heute Nacht schlaft ihr in',
 mo:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],wd:['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],
 dfmt:(d,m)=>d+'. '+m},
en:{dFiles:'App files',diagT:'Installation check',dHttps:'Secure address (https)',dManifest:'App manifest found',dIcon:'Icon',dSw:'Offline mode active',dInstalled:'Opened as installed app',dAllOk:'All good: in Chrome use menu ⋮ → "Install app" (or "Add to Home screen").',dFix:'Something is missing: if icons or manifest show ✗, upload all files again to the repository root; without https, open the github.io address, not the file from the zip.',details:'Details',fitRoute:'Show whole route',locate:'My location',noGps:'Location not available',mapNote2:'Real map: areas you view while online stay saved for when you are offline; without a connection you still see borders and the route. The ◎ button shows where you are (GPS only, no data needed).',instTitle:'Install the app on your phone',instAndroid:'Opens full screen and also works offline.',instBtn:'Install',instIos:'In Safari: tap Share □↑ and then "Add to Home Screen".',hdr:'Travel programme',lang:'English',tabs:{oggi:'Today',giorni:'Days',mappa:'Map',prenota:'Book',utili:'Tools',info:'Info'},
 kick:'Personal travel programme',title1:'In the land of the',sub:'From volcanoes to the Caribbean',depart:'Departure',missing:'Only',duration:'Length',days28:'28 days · 27 nights',day:'day',days:'days',
 todayK:'Today · day {n} of 28',country:'Country',night:'Night',effort:'Effort',over:'The trip is over',overT:'¡Buen viaje!',route:'Route',
 todo:'To do now',fullList:'Open the full list ›',first:'First days',tomorrow:'Tomorrow',after:'Day after tomorrow',countries:'Four countries',nightsWord:'nights',
 search:'Search: Tikal, shuttle, Bacalar…',all:'All',none:'No results',jumpToday:'Go to today',
 tip:'Tip',price:'Indicative prices',stay:'Overnight',transport:'Transport',meals:'Meals',openMaps:'Open in Maps ›',prev:'‹ Day {n}',next:'Day {n} ›',share:'Share',notes:'Your notes for this day',notesPh:'Notes, booking codes, times…',
 route2:'The route',zoom:'Zoom: El Salvador and the highlands',mapNote:'Schematic map that also works offline. Tap a stop for details and to open it in Maps.',stops:'Stops',daysWord:'days',linked:'Related days',
 lodging:'Lodging',confirmed:'Confirmed',toBook:'To book',included:'Included',nToBook:'{n} stays still to be booked. Confirmations based on the Booking.com screenshots of 13 December.',checklist:'To-do list',transfers:'Transfers',budget:'Budget per person',nightsN:'{n} nights',nightN:'1 night',
 thDate:'Date',thRoute:'Leg',thMeans:'Means and price',
 infoT:'Practical information',emergT:'Emergency numbers',disc:'Non-binding proposal, information gathered in October 2026. Prices, times and fees may change: check each service when booking. Data marked "approx." or * are estimates.',
 tools:{valuta:'Currency',spese:'Expenses',frasi:'Phrases',pack:'Packing',note:'Notes'},
 conv:'Currency converter',amount:'Amount',refresh:'Update rates',ratesInfo:'Indicative rates, updated: {d}. When online press "Update".',ratesOld:'Approximate starting rates: update them when you have a connection.',ratesOk:'Rates updated',ratesErr:'Update failed (no connection?)',
 exp:'Trip expenses',expAdd:'Add expense',expNote:'Note (optional)',cats:{food:'Food',transport:'Transport',lodging:'Lodging',activities:'Activities',other:'Other'},total:'Total (in EUR)',expEmpty:'No expenses recorded yet.',expCsv:'Export CSV',del:'Delete',perDay:'Average per day',
 phr:'Spanish phrasebook',phrCats:{base:'Basics',money:'Money',transport:'Transport',food:'Food',lodging:'Lodging',help:'Help'},listen:'Listen',
 pack:'Packing list',packDone:'{a} of {b} packed',docs:'Documents and notes',docsPh:'Booking codes, flight numbers, guide and lodge contacts, addresses…',saved:'Saved on this phone',
 sun:'Sunrise',sunset:'Sunset',localNow:'Local time',home:'Home',sosT:'Emergency',call:'Call',backup:'Backup',exportB:'Export data',importB:'Import data',imported:'Data imported',reset:'Delete local data',resetQ:'Delete notes, expenses and ticks saved on this phone?',
 install:'Install the app',installTxt:'iPhone: Share → "Add to Home Screen". Android: menu ⋮ → "Install app". Then it also works offline.',version:'Version',offline:'Works offline too',about:'About the app',
 homeCity:'London',quick:'Quick tools',qExp:'Expense',qPhr:'Phrases',qConv:'Currency',qSos:'SOS',tonight:'Tonight you sleep in',
 mo:['January','February','March','April','May','June','July','August','September','October','November','December'],wd:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
 dfmt:(d,m)=>d+' '+m}
};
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
const $=s=>document.querySelector(s),view=$('#view'),sheet=$('#sheet');
const store={get(k,d){try{const v=localStorage.getItem('maya:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('maya:'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X=window.EXTRA;
let lang=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q&&T[q])return q;const s=store.get('lang',null);if(s&&T[s])return s;const n=(navigator.language||'it').slice(0,2);return T[n]?n:'it'})();
let t=T[lang],D=window.DAYS[lang],L=X.L[lang];
function setLang(l){lang=l;store.set('lang',l);t=T[l];D=window.DAYS[l];L=X.L[l];document.documentElement.lang=l;buildChrome();render();if(!sheet.hidden){const m=location.hash.match(/^#g(\d+)$/);if(m)openDay(+m[1]);else closeSheet()}}
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]);
const todayISO=()=>{const p=new URLSearchParams(location.search).get('oggi');if(p)return p;const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const dateOf=iso=>{const d=new Date(iso+'T12:00:00');return {wd:t.wd[d.getDay()],date:t.dfmt(d.getDate(),t.mo[d.getMonth()]),short:d.getDate()+' '+t.mo[d.getMonth()].slice(0,3).toLowerCase()}};
const dots=n=>'<span class="dots">'+'●'.repeat(n)+'<span class="off">'+'●'.repeat(4-n)+'</span></span>';
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const cn=c=>L.cn[c];
const ICON={
oggi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',
giorni:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
mappa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
prenota:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 9l1.7 1.7L12.5 8M8 15l1.7 1.7 2.8-2.7M14.5 10.5h2.5M14.5 16h2.5"/></svg>',
utili:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.500 17.500 6.500 20.500l5.800-5.800a4 4 0 0 0 5.400-5.400l-2.500 2.500-2.200-.5-.5-2.200z"/></svg>',
info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>'};
function buildChrome(){
  $('#top').innerHTML=`<div><small>${esc(t.hdr)}</small><br><b>${esc(t.title1)} Maya</b></div><div class="hr"><button class="sos" data-sos aria-label="SOS">SOS</button><div class="lg" role="group" aria-label="Language">${['it','de','en'].map(l=>`<button data-lang="${l}" class="${l===lang?'on':''}" aria-pressed="${l===lang}">${l.toUpperCase()}</button>`).join('')}</div></div>`;
  $('#tabs').innerHTML=Object.keys(ICON).map(k=>`<button data-tab="${k}">${ICON[k]}${esc(t.tabs[k])}</button>`).join('');
  document.title=t.title1+' Maya · 2026–27';
}
/* --- sole --- */
function sunTimes(lat,lon,iso,tz){
  const [y,m,d]=iso.split('-').map(Number),R=Math.PI/180;
  const N=Math.floor(275*m/9)-Math.floor((m+9)/12)*(1+Math.floor((y-4*Math.floor(y/4)+2)/3))+d-30;
  const calc=rise=>{const lh=lon/15,tt=N+((rise?6:18)-lh)/24,M=0.9856*tt-3.289;
    let Ls=M+1.916*Math.sin(M*R)+0.02*Math.sin(2*M*R)+282.634;Ls=(Ls%360+360)%360;
    let RA=Math.atan(0.91764*Math.tan(Ls*R))/R;RA=(RA%360+360)%360;RA+=(Math.floor(Ls/90)*90)-(Math.floor(RA/90)*90);RA/=15;
    const sd=0.39782*Math.sin(Ls*R),cd=Math.cos(Math.asin(sd)),ch=(Math.cos(90.833*R)-sd*Math.sin(lat*R))/(cd*Math.cos(lat*R));
    let H=(rise?360-Math.acos(ch)/R:Math.acos(ch)/R)/15;const T=H+RA-0.06571*tt-6.622;const UT=((T-lh)%24+24)%24;return (UT+tz+24)%24};
  const f=h=>{const hh=Math.floor(h),mm=Math.round((h-hh)*60);return String((hh+(mm===60?1:0))%24).padStart(2,'0')+':'+String(mm===60?0:mm).padStart(2,'0')};
  return [f(calc(true)),f(calc(false))];
}
const TZ={ES:['America/El_Salvador',-6],GT:['America/Guatemala',-6],BZ:['America/Belize',-6],MX:['America/Cancun',-5]};
function clock(tz){try{return new Intl.DateTimeFormat(lang,{hour:'2-digit',minute:'2-digit',timeZone:tz,hour12:false}).format(new Date())}catch(e){return '--:--'}}
/* --- valute --- */
const CUR=['EUR','USD','GTQ','BZD','MXN'];
const SYM={EUR:'€',USD:'US$',GTQ:'Q',BZD:'BZ$',MXN:'MX$'};
function rates(){return store.get('rates',{r:{USD:1,EUR:0.86,GTQ:7.65,BZD:2,MXN:18.3},d:null})}
function conv(a,from,to,rt){return a/rt.r[from]*rt.r[to]}
const nf=(n,d=2)=>new Intl.NumberFormat(lang,{maximumFractionDigits:d,minimumFractionDigits:d}).format(n);
async function refreshRates(){
  try{const r=await fetch('https://open.er-api.com/v6/latest/USD',{cache:'no-store'});const j=await r.json();
    if(!j.rates)throw 0;const o={USD:1};CUR.forEach(c=>{if(j.rates[c])o[c]=j.rates[c]});o.BZD=o.BZD||2;
    store.set('rates',{r:o,d:new Date().toISOString().slice(0,10)});return true}catch(e){return false}
}
let state={tab:store.get('tab','oggi'),filter:'ALL',q:'',tool:store.get('tool','valuta'),phCat:'base'};
function dayCard(d,td){
  const cls=['card','day',d.c];if(d.iso===td)cls.push('today');else if(d.iso<td)cls.push('past');
  const dt=dateOf(d.iso);
  return `<button class="${cls.join(' ')}" data-day="${d.n}" aria-label="${t.day} ${d.n}: ${esc(d.title)}"><div class="pyr">${pyr(d.n,cssv(d.c))}<small>${esc(dt.wd.slice(0,3))}<i>${esc(dt.short)}</i></small></div>
  <div style="flex:1;min-width:0"><div class="rt">${esc(d.route)}</div><div class="t">${esc(d.title)}</div><div class="s">${esc(d.stay)} &nbsp; ${dots(d.lv)}</div></div></button>`;
}
function sunLine(d){const [tz,off]=TZ[d.c];const s=sunTimes(d.lat,d.lon,d.iso,off);return `<span>🌅 ${t.sun} ${s[0]}</span><span>🌇 ${t.sunset} ${s[1]}</span>`}
function openDay(n){
  const d=D[n-1],dt=dateOf(d.iso),notes=store.get('notes',{});
  sheet.hidden=false;sheet.classList.remove('in');void sheet.offsetWidth;sheet.classList.add('in');sheet.scrollTop=0;
  sheet.innerHTML=`<div class="in"><button class="close" aria-label="Close">✕</button>
  <div class="card ${d.c}"><div class="dh">${scene(190,d.c,d.n%2===0)}<div class="in2"><span class="pill">${esc(cn(d.c))}</span><div class="rt2" style="margin-top:8px">${esc(dt.wd)} ${esc(dt.date)} · ${esc(d.route)}</div><h2>${esc(d.title)}</h2></div><div class="dnum">${pyr(d.n,cssv(d.c))}</div></div>
  <div class="suns">${sunLine(d)}</div>
  <div class="body">${d.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
  ${d.tip?`<div class="tip"><b>${t.tip}</b>${esc(d.tip)}</div>`:''}${d.price?`<div class="price"><b>${t.price}</b>${esc(d.price)}</div>`:''}
  <div class="facts"><div class="fact w"><b>${t.stay}</b>${esc(d.stay)}</div><div class="fact"><b>${t.transport}</b>${esc(d.transport)}</div><div class="fact"><b>${t.meals}</b>${esc(d.meals)}</div><div class="fact w"><b>${t.effort}</b>${esc(d.effort)} &nbsp;${dots(d.lv)}</div></div>
  <label class="nl">${t.notes}</label><textarea class="notes" data-note="${n}" placeholder="${esc(t.notesPh)}">${esc(notes[n]||'')}</textarea>
  <div class="nav2"><a class="btn" target="_blank" rel="noopener" href="${maps(d.stay.split(',')[0]+' '+cn(d.c))}">${t.openMaps}</a>${navigator.share?`<button class="btn" data-share="${n}">${t.share}</button>`:''}</div>
  <div class="nav2">${n>1?`<button class="btn" data-day="${n-1}">${fmt(t.prev,{n:n-1})}</button>`:''}${n<28?`<button class="btn pri" data-day="${n+1}">${fmt(t.next,{n:n+1})}</button>`:''}</div></div></div>`;
  history.replaceState(null,'','#g'+n);
}
function closeSheet(){sheet.hidden=true;history.replaceState(null,'',location.pathname+location.search)}
function hero(kick,t1,big,it,foot){
  return `<div class="scene">${scene(330,'ES',true)}<div class="txt"><div class="kick">${kick}</div>${t1?`<div class="t1">${t1}</div>`:''}<div class="big" ${big.length>8?'style="font-size:38px;line-height:1.05;margin-top:6px"':''}>${big}</div><div class="it">${it}</div>
  <div class="chips2">${Object.keys(X.countries).map(k=>`<span class="cp ${k}">${esc(cn(k))}</span>`).join('')}</div></div>
  <div class="ft">${foot.map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div></div>`;
}
function quick(){return `<h3 class="u">${t.quick}</h3><div class="qa">${[['spese','qExp','＋'],['frasi','qPhr','💬'],['valuta','qConv','⇄'],['sos','qSos','✚']].map(a=>`<button data-q="${a[0]}"><i>${a[2]}</i>${esc(t[a[1]])}</button>`).join('')}</div>`}
function clocks(d){const [tz]=TZ[d.c];return `<div class="clocks"><div><b>${esc(cn(d.c))}</b><span>${clock(tz)}</span></div><div><b>${t.home}</b><span>${new Intl.DateTimeFormat(lang,{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}</span></div></div>`}
function tabOggi(){
  const td=todayISO(),first=D[0].iso,last=D[27].iso;let h='';
  if(td<first){
    const n=dayDiff(td,first);
    h+=hero(t.kick,t.title1,'MAYA',t.sub,[[t.depart,'30.12.2026'],[t.missing,n+' '+(n==1?t.day:t.days)],[t.duration,t.days28]]);
    const todo=L.checklist.filter((c,i)=>X.urgent[i]);
    h+=`<h3 class="u">${t.todo}</h3><div class="card">${todo.map(c=>`<div class="row"><div class="g"><b>${esc(c[0])}</b><small>${esc(c[1])} — ${esc(c[2])}</small></div></div>`).join('')}<button class="btn pri" data-tab="prenota" style="margin-top:10px;--c:var(--deep)">${t.fullList}</button></div>`;
    h+=quick()+`<h3 class="u">${t.first}</h3>`+D.slice(0,3).map(d=>dayCard(d,td)).join('');
  }else if(td>last){
    h+=hero(t.over,'',t.overT,t.sub,[[t.route,'San Salvador → Cancún'],[t.duration,t.days28]]);
  }else{
    const d=D.find(x=>x.iso===td),i=d.n,dt=dateOf(d.iso);
    h+=hero(fmt(t.todayK,{n:d.n})+' · '+esc(dt.wd),'',esc(d.title),esc(d.route),[[t.country,esc(cn(d.c))],[t.night,esc(d.stay)],[t.effort,esc(d.effort)]]);
    h+=`<div class="suns big">${sunLine(d)}</div>`+clocks(d)+dayCard(d,td);
    const lod=d.stay&&!d.stay.startsWith('—')?`<a class="btn" target="_blank" rel="noopener" href="${maps(d.stay.split(',')[0]+' '+cn(d.c))}" style="margin:0 0 12px">📍 ${t.tonight} ${esc(d.stay)} ›</a>`:'';
    h+=lod+quick();
    if(D[i])h+=`<h3 class="u">${t.tomorrow}</h3>`+dayCard(D[i],td);
    if(D[i+1])h+=`<h3 class="u">${t.after}</h3>`+dayCard(D[i+1],td);
  }
  h+=`<h3 class="u">${t.countries}</h3>`+Object.entries(X.countries).map(([k,c])=>`<div class="cty ${k}"><div><b>${esc(cn(k))}</b><small>${c.range}</small></div><div class="n">${c.nights}<small style="font:600 12px var(--sans)"> ${t.nightsWord}</small></div></div>`).join('');
  return h;
}
function tabGiorni(){
  const td=todayISO(),q=state.q.trim().toLowerCase();
  const chips=[['ALL',t.all]].concat(Object.keys(X.countries).map(k=>[k,cn(k)]));
  const list=D.filter(d=>(state.filter==='ALL'||d.c===state.filter)&&(!q||(d.title+d.route+d.stay+d.paras.join(' ')+d.tip+dateOf(d.iso).date).toLowerCase().includes(q)));
  let body='',last='';
  list.forEach(d=>{if(d.c!==last){last=d.c;body+=`<div class="grp ${d.c}">${esc(cn(d.c))}</div>`}body+=dayCard(d,td)});
  const hasToday=D.some(d=>d.iso===td);
  return `<input type="search" id="q" placeholder="${esc(t.search)}" value="${esc(state.q)}" aria-label="${esc(t.search)}">
  <div class="chips">${chips.map(c=>`<button class="chip ${c[0]} ${state.filter===c[0]?'on':''}" data-f="${c[0]}">${esc(c[1])}</button>`).join('')}</div>
  <div id="list">${list.length?body:`<div class="empty">${t.none}</div>`}</div>${hasToday?`<button class="fab" data-jump>${t.jumpToday}</button>`:''}`;
}
let LM=null;
const TRANSP='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function initMap(){
  if(LM){LM.remove();LM=null}
  const el=$('#lmap');if(!el||!window.L)return;const Lf=window.L;
  const pts=X.stops.slice(0,15).map(a=>[a[1],a[2]]);
  const m=LM=Lf.map(el,{minZoom:5,maxZoom:17,maxBounds:[[11.5,-95],[23,-84]],zoomSnap:.5,attributionControl:true}).setView([17.5,-89.5],6);
  el.style.background='#cfe9ee';
  m.createPane('base');m.getPane('base').style.zIndex=150;m.getPane('base').style.pointerEvents='none';
  Lf.geoJSON(window.GEO,{pane:'base',interactive:false,style:f=>f.properties.iso==='LAKE'?{fillColor:'#cfe9ee',fillOpacity:1,weight:0}:{fillColor:'#f1e8cf',fillOpacity:1,color:'#b9a97d',weight:1.2}}).addTo(m);
  Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,errorTileUrl:TRANSP,attribution:'© OpenStreetMap'}).addTo(m);
  Lf.polyline(pts,{color:'#fff',weight:6,opacity:.8}).addTo(m);
  Lf.polyline(pts,{color:'#b4421c',weight:3,dashArray:'7 6'}).addTo(m);
  X.stops.slice(0,15).forEach((a,i)=>{
    const ic=Lf.divIcon({className:'',html:`<div class="mk ${a[3]}">${i+1}</div>`,iconSize:[28,28],iconAnchor:[14,14],popupAnchor:[0,-14]});
    Lf.marker([a[1],a[2]],{icon:ic,title:a[0]}).addTo(m).bindPopup(`<b>${esc(a[0])}</b><br><small>${esc(cn(a[3]))} · ${t.daysWord} ${esc(a[4])}</small><div class="pp"><a href="#" data-stop="${i}">${t.details}</a><a target="_blank" rel="noopener" href="${maps(a[0]+' '+cn(a[3]))}">Maps ›</a></div>`);
  });
  const fit=()=>m.fitBounds(pts,{padding:[24,24]});fit();
  const Ctl=Lf.Control.extend({options:{position:'topright'},onAdd(){const d=Lf.DomUtil.create('div','lctl');
    d.innerHTML=`<button data-fit aria-label="${t.fitRoute}">⤢</button><button data-loc aria-label="${t.locate}">◎</button>`;Lf.DomEvent.disableClickPropagation(d);
    d.querySelector('[data-fit]').onclick=fit;
    d.querySelector('[data-loc]').onclick=()=>{if(!navigator.geolocation){toast(t.noGps);return}
      navigator.geolocation.getCurrentPosition(p=>{const ll=[p.coords.latitude,p.coords.longitude];if(m._me)m.removeLayer(m._me);m._me=Lf.layerGroup([Lf.circle(ll,{radius:p.coords.accuracy,color:'#1a73e8',weight:1,fillOpacity:.12}),Lf.circleMarker(ll,{radius:8,color:'#fff',weight:3,fillColor:'#1a73e8',fillOpacity:1})]).addTo(m);m.setView(ll,Math.max(m.getZoom(),11))},()=>toast(t.noGps),{enableHighAccuracy:true,timeout:15000})};
    return d}});
  new Ctl().addTo(m);setTimeout(()=>m.invalidateSize(),50);
}
function tabMappa(){
  return `<h2 class="u">${t.route2}</h2><div id="lmap" role="application" aria-label="${esc(t.route2)}"></div>
  <div class="legend">${Object.keys(X.countries).map(k=>`<span class="${k}">${esc(cn(k))}</span>`).join('')}</div>
  <p style="color:var(--mut);font-size:13px">${t.mapNote2}</p>
  <h3 class="u">${t.stops}</h3><div class="card">${X.stops.map((a,i)=>`<div class="row ${a[3]}" data-stop="${i}" style="cursor:pointer"><span class="pill">${i+1}</span><div class="g"><b>${esc(a[0])}</b><small>${esc(cn(a[3]))} · ${t.daysWord} ${esc(a[4])}</small></div></div>`).join('')}</div>`;
}
function openStop(i){
  const a=X.stops[i],key=a[0].split(' ')[0].toLowerCase();
  const ds=D.filter(d=>d.stay.toLowerCase().includes(key)||d.route.toLowerCase().includes(key));
  sheet.hidden=false;sheet.classList.remove('in');void sheet.offsetWidth;sheet.classList.add('in');sheet.scrollTop=0;
  sheet.innerHTML=`<div class="in"><button class="close" aria-label="Close">✕</button><div class="card ${a[3]}"><div class="dh">${scene(130,a[3],false)}<div class="in2"><span class="pill">${esc(cn(a[3]))}</span><div class="rt2" style="margin-top:8px">${t.daysWord} ${esc(a[4])}</div><h2>${esc(a[0])}</h2></div></div>
  <a class="btn pri" target="_blank" rel="noopener" href="${maps(a[0]+' '+cn(a[3]))}">📍 ${t.openMaps}</a><h3 class="u">${t.linked}</h3>${ds.map(d=>`<div class="row" data-day="${d.n}" style="cursor:pointer"><span class="pill ${d.c}">${d.n}</span><div class="g"><b>${esc(d.title)}</b><small>${esc(dateOf(d.iso).wd)} ${esc(dateOf(d.iso).date)}</small></div></div>`).join('')}</div></div>`;
}
const stT={ok:'confirmed',todo:'toBook',inc:'included'};
function tabPrenota(){
  const done=store.get('chk',{}),nTodo=X.lodging.filter(l=>l.st==='todo').length;
  return `<h2 class="u">${t.lodging}</h2><div class="card">`+X.lodging.map(l=>{const pl=L.lod_place[l.p]||l.p,nm=L.lod_name[l.nm]||l.nm,pr=L.lod_price[l.pr]||l.pr;
    return `<div class="row ${l.urgent?'urg':''}"><div class="g"><b>${esc(pl)}</b><small>${esc(l.from)} → ${esc(l.to)} · ${l.nights>1?fmt(t.nightsN,{n:l.nights}):t.nightN} · ${esc(nm)}${pr?' · '+esc(pr):''}</small></div><span class="st ${l.st}">${t[stT[l.st]]}</span></div>`}).join('')+`</div>
  <p style="color:var(--mut);font-size:13px">${fmt(t.nToBook,{n:nTodo})}</p>
  <h2 class="u" style="margin-top:22px">${t.checklist}</h2><div class="card">`+L.checklist.map((c,i)=>`<label class="check ${done[i]?'done':''}"><input type="checkbox" data-chk="${i}" ${done[i]?'checked':''}><div><b>${esc(c[0])}</b><small>${esc(c[1])} — ${esc(c[2])}</small></div></label>`).join('')+`</div>
  <h2 class="u" style="margin-top:22px">${t.transfers}</h2><div class="card" style="overflow-x:auto"><table><tr><th>${t.thDate}</th><th>${t.thRoute}</th><th>${t.thMeans}</th></tr>`+L.transfers.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}<br><small style="color:var(--mut)">${esc(r[3])}</small></td><td>${esc(r[2])}<br><small style="color:var(--mut)">${esc(r[4])}</small></td></tr>`).join('')+`</table></div>
  <h2 class="u" style="margin-top:22px">${t.budget}</h2><div class="card">`+L.budget.map((b,i)=>`<div class="row"><div class="g">${i==L.budget.length-1?'<b>'+esc(b[0])+'</b>':esc(b[0])}</div><b>${esc(b[1])}</b></div>`).join('')+`</div>`;
}
/* --- strumenti --- */
function toolValuta(){
  const rt=rates(),amt=store.get('camt',100),from=store.get('cfrom','USD');
  return `<div class="card"><h3 style="margin-top:0">${t.conv}</h3><div class="frm"><input id="camt" type="number" inputmode="decimal" value="${amt}" aria-label="${t.amount}"><select id="cfrom">${CUR.map(c=>`<option ${c===from?'selected':''}>${c}</option>`).join('')}</select></div>
  <div class="cv">${CUR.filter(c=>c!==from).map(c=>`<div><b>${SYM[c]} ${nf(conv(+amt||0,from,c,rt))}</b><small>${c} · 1 ${from} = ${nf(conv(1,from,c,rt),4)}</small></div>`).join('')}</div>
  <p class="mut">${rt.d?fmt(t.ratesInfo,{d:rt.d}):t.ratesOld}</p><button class="btn" data-rates>${t.refresh}</button><p class="mut" id="rmsg"></p></div>`;
}
function expTotals(){const rt=rates(),ex=store.get('exp',[]);let tot=0;const by={};ex.forEach(e=>{const v=conv(e.a,e.c,'EUR',rt);tot+=v;by[e.k]=(by[e.k]||0)+v});return {ex,tot,by}}
function toolSpese(){
  const {ex,tot,by}=expTotals(),max=Math.max(1,...Object.values(by)),days=new Set(ex.map(e=>e.d)).size||1;
  return `<div class="card"><h3 style="margin-top:0">${t.expAdd}</h3><div class="frm"><input id="eamt" type="number" inputmode="decimal" placeholder="0"><select id="ecur">${['USD','GTQ','BZD','MXN','EUR'].map(c=>`<option ${c===store.get('ecur','USD')?'selected':''}>${c}</option>`).join('')}</select></div>
  <div class="frm"><select id="ecat">${Object.entries(t.cats).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select><input id="enote" type="text" placeholder="${esc(t.expNote)}"></div><button class="btn pri" data-addexp style="--c:var(--GT)">${t.expAdd}</button></div>
  <div class="card"><div class="tot"><span>${t.total}</span><b>€ ${nf(tot)}</b></div><div class="mut">${t.perDay}: € ${nf(tot/days)}</div>
  ${Object.entries(by).map(([k,v])=>`<div class="bar"><span>${esc(t.cats[k])}</span><i style="width:${Math.round(v/max*100)}%"></i><em>€ ${nf(v,0)}</em></div>`).join('')}</div>
  <div class="card">${ex.length?ex.slice().reverse().map(e=>`<div class="row"><div class="g"><b>${SYM[e.c]||e.c} ${nf(e.a)}</b><small>${esc(t.cats[e.k])} · ${esc(e.d)}${e.n?' · '+esc(e.n):''}</small></div><button class="x" data-delexp="${e.id}" aria-label="${t.del}">✕</button></div>`).join(''):`<div class="empty">${t.expEmpty}</div>`}${ex.length?`<button class="btn" data-csv style="margin-top:10px">${t.expCsv}</button>`:''}</div>`;
}
function toolFrasi(){
  const cats=Object.keys(t.phrCats),items=L.phrases.filter(p=>p[0]===state.phCat);
  return `<div class="chips">${cats.map(c=>`<button class="chip ${state.phCat===c?'on':''}" data-phc="${c}">${esc(t.phrCats[c])}</button>`).join('')}</div>
  <div class="card">${items.map((p,i)=>`<div class="ph"><div class="es">${esc(p[1])}</div><div class="tr">${esc(p[2])}</div>${window.speechSynthesis?`<button class="spk" data-say="${esc(p[1])}" aria-label="${t.listen}">🔊</button>`:''}</div>`).join('')}</div>`;
}
function toolPack(){
  const done=store.get('pack',{}),n=L.packing.filter((x,i)=>done[i]).length;
  return `<div class="card"><div class="tot"><span>${fmt(t.packDone,{a:n,b:L.packing.length})}</span></div><div class="prog dark"><i style="width:${Math.round(n/L.packing.length*100)}%"></i></div>`+L.packing.map((p,i)=>`<label class="check ${done[i]?'done':''}"><input type="checkbox" data-pack="${i}" ${done[i]?'checked':''}><div><b>${esc(p)}</b></div></label>`).join('')+`</div>`;
}
function toolNote(){return `<div class="card"><h3 style="margin-top:0">${t.docs}</h3><textarea id="docs" class="notes big" placeholder="${esc(t.docsPh)}">${esc(store.get('docs',''))}</textarea><p class="mut">${t.saved}</p></div>`}
function tabUtili(){
  const T2={valuta:toolValuta,spese:toolSpese,frasi:toolFrasi,pack:toolPack,note:toolNote};
  return `<div class="seg">${Object.keys(T2).map(k=>`<button data-tool="${k}" class="${state.tool===k?'on':''}">${esc(t.tools[k])}</button>`).join('')}</div>`+T2[state.tool]();
}
function sosSheet(){
  sheet.hidden=false;sheet.classList.remove('in');void sheet.offsetWidth;sheet.classList.add('in');sheet.scrollTop=0;
  const tel=s=>{const m=s.match(/\+?\d[\d ]{2,}\d/g);return m?m.map(x=>`<a class="telbtn" href="tel:${x.replace(/\s/g,'')}">${t.call} ${x}</a>`).join(''):''};
  sheet.innerHTML=`<div class="in"><button class="close" aria-label="Close">✕</button><div class="card"><h2 class="u" style="color:var(--ES)">${t.sosT}</h2>${L.emerg.map(e=>`<div class="row"><b style="min-width:92px">${esc(e[0])}</b><div class="g">${esc(e[1])}<div>${tel(e[1])}</div></div></div>`).join('')}</div></div>`;
}
function tabInfo(){
  const rt=rates();
  return `<h2 class="u">${t.infoT}</h2><div class="card">`+L.info.map(s=>`<details><summary>${esc(s.t)}</summary><ul>${s.i.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details>`).join('')+`</div>
  <h2 class="u" style="margin-top:22px">${t.emergT}</h2><div class="card">`+L.emerg.map(e=>`<div class="row"><b style="min-width:92px">${esc(e[0])}</b><div class="g">${esc(e[1])}</div></div>`).join('')+`</div>
  <h2 class="u" style="margin-top:22px">${t.about}</h2><div class="card"><p style="margin-top:0"><b>${t.install}</b><br>${t.installTxt}</p><h3 style="margin-top:8px">${t.diagT}</h3><div id="diag" class="diag">…</div><div class="nav2"><button class="btn" data-export>${t.exportB}</button><label class="btn">${t.importB}<input type="file" id="imp" accept="application/json" hidden></label></div><button class="btn" data-reset style="margin-top:8px;color:var(--ES)">${t.reset}</button><p class="mut" style="margin-bottom:0">${t.version} 2.0 · ${t.offline}</p></div>
  <p style="color:var(--mut);font-size:12px">${t.disc}</p>`;
}
const TABS={oggi:tabOggi,giorni:tabGiorni,mappa:tabMappa,prenota:tabPrenota,utili:tabUtili,info:tabInfo};
function render(){document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===state.tab));if(LM&&state.tab!=='mappa'){LM.remove();LM=null}view.innerHTML=(state.tab==='oggi'?installBanner():'')+TABS[state.tab]();if(state.tab==='mappa')initMap();if(state.tab==='info')runDiag();document.documentElement.dataset.view=state.tab}
function go(tab,tool){state.tab=tab;if(tool){state.tool=tool;store.set('tool',tool)}store.set('tab',tab);closeIfOpen();render();window.scrollTo(0,0)}
function closeIfOpen(){if(!sheet.hidden)closeSheet()}

let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;if(state.tab==='oggi')render()});
window.addEventListener('appinstalled',()=>{deferredInstall=null;render()});
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function installBanner(){
  if(isStandalone()||store.get('noinst',false))return '';
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(deferredInstall)return `<div class="inst"><div><b>${t.instTitle}</b><small>${t.instAndroid}</small></div><button data-install>${t.instBtn}</button><button class="x" data-noinst aria-label="${t.del}">✕</button></div>`;
  if(ios)return `<div class="inst"><div><b>${t.instTitle}</b><small>${t.instIos}</small></div><button class="x" data-noinst aria-label="${t.del}">✕</button></div>`;
  return '';
}

async function runDiag(){
  const st=async u=>{try{const r=await fetch(u,{cache:'no-store'});return r.status}catch(e){return 0}};
  const rows=[];
  rows.push([t.dHttps,location.protocol==='https:'||location.hostname==='localhost',location.href.split('?')[0]]);
  const ml=document.querySelector('link[rel=manifest]');const mu=ml?ml.href:'';
  let man=false,mi=[];try{const r=await fetch(mu,{cache:'no-store'});const j=await r.json();man=!!j.name;mi=(j.icons||[]).map(i=>new URL(i.src,mu).href)}catch(e){}
  rows.push([t.dManifest,man,mu]);
  for(const u of (mi.length?mi:['icon-192.png','icon-512.png'])){const s=await st(u);rows.push([t.dIcon+' '+u.split('/').pop(),s===200,'HTTP '+s])}
  const need=['app.js','data.js','style.css','sw.js','leaflet.js'];const miss=[];for(const f of need){if(await st(f)!==200)miss.push(f)}
  rows.push([t.dFiles,miss.length===0,miss.length?('✗ '+miss.join(', ')):need.join(', ')]);
  let sw=false;try{const r=await navigator.serviceWorker.getRegistration();sw=!!(r&&(r.active||r.waiting||r.installing))}catch(e){}
  rows.push([t.dSw,sw,'sw.js']);
  rows.push([t.dInstalled,isStandalone(),'']);
  const el=$('#diag');if(!el)return;
  el.innerHTML=rows.map(r=>`<div class="drow ${r[1]?'y':'n'}"><span>${r[1]?'✓':'✗'}</span><div>${esc(r[0])}${r[2]?`<small>${esc(r[2])}</small>`:''}</div></div>`).join('')+`<p class="mut" style="margin-bottom:0">${rows.slice(0,-1).every(r=>r[1])?t.dAllOk:t.dFix}</p>`;
}
function toast(m){let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';document.body.appendChild(e)}e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
document.addEventListener('click',e=>{
  const el=e.target.closest.bind(e.target);let x;
  if(x=el('[data-lang]')){setLang(x.dataset.lang);return}
  if(el('[data-sos]')){sosSheet();return}
  if(el('[data-install]')){deferredInstall.prompt();deferredInstall.userChoice.finally(()=>{deferredInstall=null;render()});return}
  if(el('[data-noinst]')){store.set('noinst',true);render();return}
  if(x=el('[data-tab]')){go(x.dataset.tab);return}
  if(el('.close')){closeSheet();return}
  if(x=el('[data-q]')){const q=x.dataset.q;if(q==='sos')sosSheet();else go('utili',q);return}
  if(x=el('[data-day]')){openDay(+x.dataset.day);return}
  if(x=el('[data-stop]')){openStop(+x.dataset.stop);return}
  if(x=el('[data-f]')){state.filter=x.dataset.f;render();return}
  if(el('[data-jump]')){const td=todayISO(),d=D.find(d=>d.iso===td);const c=d&&document.querySelector('[data-day="'+d.n+'"]');if(c)c.scrollIntoView({block:'center',behavior:'smooth'});return}
  if(x=el('[data-share]')){const d=D[+x.dataset.share-1],dt=dateOf(d.iso);navigator.share({title:d.title,text:`${t.day} ${d.n} · ${dt.wd} ${dt.date}\n${d.title}\n${d.route}\n${d.paras.join('\n')}`}).catch(()=>{});return}
  if(x=el('[data-tool]')){state.tool=x.dataset.tool;store.set('tool',state.tool);render();return}
  if(x=el('[data-phc]')){state.phCat=x.dataset.phc;render();return}
  if(x=el('[data-say]')){try{const u=new SpeechSynthesisUtterance(x.dataset.say);u.lang='es-MX';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(err){}return}
  if(el('[data-rates]')){$('#rmsg').textContent='…';refreshRates().then(ok=>{if(ok){render();toast(t.ratesOk)}else $('#rmsg').textContent=t.ratesErr});return}
  if(el('[data-addexp]')){const a=parseFloat($('#eamt').value);if(!(a>0))return;const ex=store.get('exp',[]);ex.push({id:Date.now(),a,c:$('#ecur').value,k:$('#ecat').value,n:$('#enote').value.trim(),d:todayISO()});store.set('exp',ex);store.set('ecur',$('#ecur').value);render();return}
  if(x=el('[data-delexp]')){store.set('exp',store.get('exp',[]).filter(e=>e.id!=x.dataset.delexp));render();return}
  if(el('[data-csv]')){const rows=[['date','amount','currency','category','note']].concat(store.get('exp',[]).map(e=>[e.d,e.a,e.c,e.k,'"'+(e.n||'').replace(/"/g,'""')+'"']));const b=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='maya-expenses.csv';a.click();return}
  if(el('[data-export]')){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('maya:'))o[k]=localStorage.getItem(k)}const b=new Blob([JSON.stringify(o)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='maya-backup.json';a.click();return}
  if(el('[data-reset]')){if(confirm(t.resetQ)){Object.keys(localStorage).filter(k=>k.startsWith('maya:')&&k!=='maya:lang').forEach(k=>localStorage.removeItem(k));render()}return}
});
document.addEventListener('change',e=>{
  const c=e.target.closest('[data-chk]');if(c){const m=store.get('chk',{});m[c.dataset.chk]=c.checked;store.set('chk',m);c.closest('.check').classList.toggle('done',c.checked);return}
  const p=e.target.closest('[data-pack]');if(p){const m=store.get('pack',{});m[p.dataset.pack]=p.checked;store.set('pack',m);render();return}
  if(e.target.id==='cfrom'){store.set('cfrom',e.target.value);render();return}
  if(e.target.id==='imp'){const f=e.target.files[0];if(!f)return;f.text().then(s=>{const o=JSON.parse(s);Object.keys(o).forEach(k=>{if(k.startsWith('maya:'))localStorage.setItem(k,o[k])});render();toast(t.imported)}).catch(()=>{});return}
});
document.addEventListener('input',e=>{
  if(e.target.id==='q'){state.q=e.target.value;const pos=e.target.selectionStart;render();const q=$('#q');q.focus();q.setSelectionRange(pos,pos);return}
  if(e.target.id==='camt'){store.set('camt',e.target.value);const rt=rates(),from=store.get('cfrom','USD'),a=+e.target.value||0;document.querySelectorAll('.cv > div').forEach((d,i)=>{const cs=CUR.filter(c=>c!==from);d.querySelector('b').textContent=SYM[cs[i]]+' '+nf(conv(a,from,cs[i],rt))});return}
  if(e.target.id==='docs'){store.set('docs',e.target.value);return}
  if(e.target.dataset.note){const m=store.get('notes',{});m[e.target.dataset.note]=e.target.value;store.set('notes',m)}
});
/* swipe tra i giorni */
(()=>{let sx=0,sy=0;sheet.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
sheet.addEventListener('touchend',e=>{if(e.target.closest('textarea'))return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;const m=location.hash.match(/^#g(\d+)$/);if(!m||Math.abs(dx)<90||Math.abs(dy)>50)return;const n=+m[1]+(dx<0?1:-1);if(n>=1&&n<=28)openDay(n)},{passive:true})})();
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet()});
document.documentElement.lang=lang;buildChrome();{const q=new URLSearchParams(location.search).get('tab');if(q&&TABS[q])state.tab=q}render();
{const m=location.hash.match(/^#g(\d+)$/);if(m&&+m[1]>=1&&+m[1]<=28)openDay(+m[1])}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
