/* Altri giochi: ogni voce di EX sa distribuire (deal), applicare una mossa (act), proseguire dopo una pausa (adv) e giocare da computer (bot).
   Stato pubblico in S.z; ciò che è segreto (carte, dadi, tessere, navi) sta in S.hands. */
const CAT={carte:'Carte',dadi:'Dadi',tavolo:'Da tavolo'};
Object.assign(GAMES,{
 assi:{nm:'Asso pigliatutto',sub:'La scopa con l’Asso che prende tutto',n:[2,3,4,5,6],goal:[11,16,21],gl:'punti',rules:['Come la scopa, con una differenza: l’Asso prende tutte le carte in tavola.','Se in tavola c’è già un Asso, l’Asso prende solo quello.','Prendere tutto con l’Asso non conta come scopa.','Punti come a scopa: carte, ori, settebello, primiera e scope.']},
 ramino:{nm:'Ramino',sub:'Come Scala 40, senza apertura',n:[2,3,4,5,6],goal:[101,201,301],gl:'punti e si perde',rules:['Due mazzi francesi con 4 jolly, 10 carte a testa. Peschi dal mazzo o prendi lo scarto, cali se vuoi, scarti.','Combinazioni: 3 o 4 carte uguali di semi diversi, o scale di almeno 3 carte dello stesso seme. Un jolly al massimo per combinazione.','Non serve un minimo per calare, e puoi attaccare subito alle combinazioni in tavola.','Chiudi scartando l’ultima carta. Gli altri pagano le carte in mano: figure 10, Asso 11, jolly 25.','Quando qualcuno arriva al limite, vince chi ha meno punti.']},
 pres:{nm:'Presidente',sub:'Liberati delle carte per primo',n:[3,4,5,6],goal:[10,20,30],gl:'punti',rules:['Mazzo francese da 52, tutte le carte distribuite. Ordine: 3 la più bassa, poi 4, 5… Re, Asso, e il 2 è la più alta.','Chi inizia gioca una o più carte dello stesso valore. Gli altri devono giocarne lo stesso numero, di valore più alto, oppure passare.','Chi passa è fuori fino al mucchio dopo. Quando passano tutti, chi ha giocato per ultimo ricomincia.','Il primo che resta senza carte è il Presidente e prende più punti di tutti, l’ultimo ne prende zero.','Lo scambio di carte tra una mano e l’altra non è previsto.']},
 otto:{nm:'Otto pazzo',sub:'Stesso seme o stesso valore',n:[2,3,4,5,6],goal:[1,3,5],gl:'mani vinte',rules:['Mazzo francese, 7 carte a testa. Si gioca una carta dello stesso seme o dello stesso valore di quella scoperta.','L’8 si gioca sempre, e chi lo gioca sceglie il seme.','Il 2 fa pescare due carte al prossimo e gli fa saltare il turno. Il Jack fa saltare il turno. L’Asso inverte il giro (in 2 fa saltare il turno).','Se non puoi o non vuoi giocare peschi una carta: puoi giocarla subito o passare.','Vince la mano chi finisce le carte.']},
 uomo:{nm:'Uomo nero',sub:'Non restare con il Fante di spade',n:[2,3,4,5,6],goal:[1,3,5],gl:'penalità e si perde',rules:['Dal mazzo si tolgono tre Fanti: resta solo quello di spade, l’Uomo nero.','Le coppie dello stesso valore si scartano da sole.','A turno peschi una carta coperta dalla mano di chi ti precede.','Chi resta con l’Uomo nero prende una penalità. Quando qualcuno arriva al limite, vince chi ne ha meno.']},
 yam:{cat:'dadi',nm:'Cinque dadi',sub:'Tris, full, scale e cinquina',n:[2,3,4,5,6],goal:[1,2,3],gl:'partite vinte',rules:['A turno tiri cinque dadi fino a tre volte, tenendo ogni volta quelli che vuoi.','Poi segni il risultato in una casella libera del tuo foglio. Se non va bene da nessuna parte, segni zero.','Da Uno a Sei si sommano i dadi di quel valore: con almeno 63 punti in totale ne prendi 35 in più.','Tris, Poker e Libera valgono la somma dei dadi. Full 25, Scala corta 30, Scala lunga 40, Cinque uguali 50.','Riempite le 13 caselle, vince chi ha più punti.']},
 mila:{cat:'dadi',nm:'Diecimila',sub:'Rischi ancora o ti fermi?',n:[2,3,4,5,6],goal:[3000,5000,10000],gl:'punti',rules:['Tiri sei dadi. A ogni tiro metti da parte almeno un dado che fa punti, poi ritiri gli altri oppure ti fermi e incassi.','Uno vale 100, Cinque vale 50. Tris: valore per 100, tre Uno 1000. Ogni dado uguale in più raddoppia il tris.','Scala da 1 a 6: 1500. Tre coppie: 750.','Se un tiro non fa punti, perdi tutto quello accumulato nel turno.','Se tutti e sei i dadi fanno punti, li ritiri tutti.','Vince il primo che incassa abbastanza da arrivare al traguardo.']},
 bugia:{cat:'dadi',nm:'Dadi bugiardi',sub:'Bluff con i dadi nascosti',n:[2,3,4,5,6],goal:[1,2,3],gl:'partite vinte',rules:['Cinque dadi a testa, visibili solo a te. Si scommette su quanti dadi di un valore ci sono in tutto il tavolo.','Gli Uno sono jolly e contano per ogni valore.','Ogni scommessa deve salire: più dadi, oppure lo stesso numero di dadi con un valore più alto.','Se non ci credi dici «Dubito» e si scoprono tutti. Se la scommessa era giusta perde un dado chi ha dubitato, altrimenti chi l’ha fatta.','Chi finisce i dadi è fuori. Vince l’ultimo che resta.']},
 tombola:{cat:'tavolo',nm:'Tombola',sub:'Due cartelle a testa, con la smorfia',n:[2,3,4,5,6],goal:[10,25,50],gl:'punti',rules:['Due cartelle a testa. I numeri escono da soli e si segnano da soli: tu fai il tifo.','Premi: ambo 1 punto, terno 2, quaterna 3, cinquina 4, tombola 10.','Ambo, terno, quaterna e cinquina valgono sulla stessa riga. Se vincete insieme, prendete il premio tutti.','La mano finisce con la tombola.']},
 domino:{cat:'tavolo',nm:'Domino',sub:'Attacca le tessere uguali',n:[2,3,4],goal:[50,100,150],gl:'punti',rules:['28 tessere, 7 a testa. Si attacca una tessera a una delle due estremità, con lo stesso numero.','Se non puoi giocare peschi finché trovi una tessera buona. Finito il mazzo, passi.','Chi finisce le tessere prende i punti rimasti in mano agli altri.','Se nessuno può più giocare, vince chi ha meno punti in mano e prende quelli degli altri, tolti i suoi.']},
 fila:{cat:'tavolo',nm:'Quattro in fila',sub:'Quattro gettoni allineati',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['A turno fai cadere un gettone in una colonna.','Vince chi ne mette quattro in fila: orizzontale, verticale o diagonale.','Se la griglia si riempie è parità e non segna nessuno.']},
 dama:{cat:'tavolo',nm:'Dama italiana',sub:'Con le regole della dama vera',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['Le pedine muovono in diagonale in avanti di una casella. In fondo diventano dame, che muovono di una casella anche indietro.','Mangiare è obbligatorio, e bisogna scegliere la presa che mangia più pezzi.','A parità di pezzi, si mangia con la dama se si può, e poi scegliendo la presa che prende più dame.','La pedina non può mangiare la dama.','Perde chi resta senza pezzi o senza mosse. Dopo 40 mosse a testa senza prese né pedine mosse è patta.']},
 reversi:{cat:'tavolo',nm:'Reversi',sub:'Gira le pedine dell’altro',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['Metti una pedina in modo da chiudere tra due tue una o più pedine avversarie in linea: diventano tutte tue.','Se non puoi girarne nessuna, salti il turno.','Quando nessuno può più muovere, vince chi ha più pedine.']},
 nave:{cat:'tavolo',nm:'Battaglia navale',sub:'Colpito e affondato',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['Ognuno ha 5 navi da 5, 4, 3, 3 e 2 caselle, messe a caso e mai attaccate tra loro.','A turno spari in una casella. Se colpisci, spari ancora.','Vince chi affonda tutta la flotta avversaria.']}
});
const int=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b, sum=a=>a.reduce((x,y)=>x+y,0), roll=n=>Array.from({length:n},()=>1+rnd(6));
/* chiusura della mano: d = punti guadagnati; wn = vincitori della partita, se già decisi */
function done(Q,cols,rows,d,note='',wn){
 const S=Q.S;S.turn=-1;S.w=0;S.ph='res';S.sc=S.sc.map((x,i)=>x+d[i]);S.res={cols,rows,d,note};
 const mx=Math.max(...S.sc),mn=Math.min(...S.sc),who=v=>S.sc.map((x,i)=>x===v?i:-1).filter(i=>i>=0);
 if(wn)S.wn=wn;else if(mx>=S.goal){if(GAMES[S.g].low){if(who(mn).length<S.n)S.wn=who(mn)}else if(who(mx).length===1)S.wn=who(mx)}
 if(S.wn)S.ph='end'}
GAMES.uomo.low=1;
const nextWith=(S,s,k=1)=>{let i=s;do i=(i+k+S.n)%S.n;while(!S.hands[i].length&&i!==s);return i};
const EX={};

/* ---------- Presidente ---------- */
const PO=c=>(fr(c)+10)%13; // 3 → 0 … Re → 10, Asso → 11, 2 → 12
EX.pres={
 deal({S,H}){H.deck=shuffle([...Array(52).keys()]);let i=S.turn;while(H.deck.length){S.hands[i].push(H.deck.pop());i=(i+1)%S.n}S.turn=S.hands.findIndex(h=>h.includes(15));S.z={k:0,r:-1,who:-1,out:[],top:[],rk:[]}},
 act(Q,s,a){const S=Q.S,z=S.z,h=S.hands[s];
  if(a.t==='pass'){if(!z.k)return false;z.out.push(s);S.msg=nameOf(S,s)+' passa'}
  else if(a.t==='lay'){const x=a.x;if(!Array.isArray(x)||!int(x.length,1,4)||new Set(x).size!==x.length||!x.every(c=>h.includes(c)&&PO(c)===PO(x[0])))return false;if(z.k&&(x.length!==z.k||PO(x[0])<=z.r))return false;
   S.hands[s]=h.filter(c=>!x.includes(c));Object.assign(z,{k:x.length,r:PO(x[0]),who:s,top:x});S.msg=nameOf(S,s)+' gioca '+x.length+' × '+FR[fr(x[0])];
   if(!S.hands[s].length){z.rk.push(s);S.msg=nameOf(S,s)+(z.rk.length===1?' è il Presidente!':' ha finito!');if(z.rk.length===S.n-1){z.rk.push(S.hands.findIndex(q=>q.length));S.turn=-1;S.w=2200;z.end=1;return true}}}
  else return false;
  const can=[];for(let i=1;i<=S.n;i++){const p=(s+i)%S.n;if(p!==z.who&&S.hands[p].length&&!z.out.includes(p))can.push(p)}
  if(!can.length||z.r===12){S.turn=-1;S.w=1700}else S.turn=can[0];return true},
 adv(Q){const S=Q.S,z=S.z;if(z.end){const d=S.sc.map((_,i)=>S.n-1-z.rk.indexOf(i));return done(Q,['Arrivo'],d.map((_,i)=>[z.rk.indexOf(i)+1+'°']),d,nameOf(S,z.rk[0])+' è il Presidente.')}
  S.turn=S.hands[z.who].length?z.who:nextWith(S,z.who);Object.assign(z,{k:0,r:-1,out:[],top:[]});S.msg=''},
 bot({S},s){const z=S.z,g={};for(const c of S.hands[s])(g[PO(c)]??=[]).push(c);const L=Object.entries(g).map(([r,x])=>[+r,x]).sort((a,b)=>a[0]-b[0]);
  if(!z.k)return{t:'lay',x:L[0][1]};const o=L.filter(([r,x])=>r>z.r&&x.length>=z.k).sort((a,b)=>(a[1].length-b[1].length)*3+a[0]-b[0])[0];
  if(!o||o[0]>=11&&S.hands[s].length>5&&rnd(3))return{t:'pass'};return{t:'lay',x:o[1].slice(0,z.k)}}};

/* ---------- Otto pazzo ---------- */
const okOtto=(z,c)=>fr(c)===8||fu(c)===z.su||fr(c)===fr(z.up);
EX.otto={
 deal({S,H}){do{H.deck=shuffle([...Array(52).keys()])}while([8,2,1,11].includes(fr(H.deck[0])));const up=H.deck.shift();for(let i=0;i<S.n*7;i++)S.hands[i%S.n].push(H.deck.pop());H.disc=[up];S.z={up,su:fu(up),dir:1,drew:0,dk:H.deck.length}},
 take(Q,s,n){const{S,H}=Q;let k=0;for(;k<n;k++){if(!H.deck.length){H.deck=shuffle(H.disc.splice(0,H.disc.length-1));if(!H.deck.length)break}S.hands[s].push(H.deck.pop())}S.z.dk=H.deck.length;return k},
 act(Q,s,a){const S=Q.S,z=S.z,h=S.hands[s],st=(p,k=1)=>((p+z.dir*k)%S.n+S.n)%S.n;
  if(a.t==='draw'){if(z.drew)return false;if(!this.take(Q,s,1)){S.msg=nameOf(S,s)+' passa';S.turn=st(s);z.stuck=(z.stuck||0)+1;if(z.stuck>=S.n){S.turn=-1;S.w=1500;z.end=-1}return true}z.drew=1;S.msg=nameOf(S,s)+' pesca';return true}
  if(a.t==='pass'){if(!z.drew)return false;z.drew=0;S.msg=nameOf(S,s)+' passa';S.turn=st(s);return true}
  if(a.t!=='play'||!h.includes(a.c)||!okOtto(z,a.c)||fr(a.c)===8&&!int(a.s,0,3))return false;
  h.splice(h.indexOf(a.c),1);Q.H.disc.push(a.c);z.up=a.c;z.su=fr(a.c)===8?a.s:fu(a.c);z.drew=0;z.stuck=0;const f=fr(a.c);S.msg=nameOf(S,s)+': '+fname(a.c)+(f===8?', ora '+FS[a.s]:'');
  if(!h.length){S.msg=nameOf(S,s)+' ha finito!';S.turn=-1;S.w=2000;z.end=s;return true}
  let k=1;if(f===1){z.dir*=-1;if(S.n===2)k=2;S.msg+='. Si inverte il giro'}if(f===11){S.msg+='. Salta '+nameOf(S,st(s));k=2}if(f===2){const p=st(s);this.take(Q,p,2);S.msg+='. '+nameOf(S,p)+' ne pesca due';k=2}
  S.turn=st(s,k);return true},
 adv(Q){const S=Q.S,e=S.z.end,d=S.sc.map((_,i)=>i===e?1:0);done(Q,['Carte'],S.hands.map(h=>[h.length]),d,e<0?'Nessuno può più muovere: non segna nessuno.':'')},
 bot({S},s){const z=S.z,h=S.hands[s],o=h.filter(c=>okOtto(z,c));if(!o.length)return{t:z.drew?'pass':'draw'};const n=o.filter(c=>fr(c)!==8),cnt=u=>h.filter(c=>fu(c)===u&&fr(c)!==8).length;
  if(n.length)return{t:'play',c:maxBy(n,c=>cnt(fu(c))+([2,11].includes(fr(c))?1.5:0)+rnd(10)/10)};return{t:'play',c:o[0],s:maxBy([0,1,2,3],cnt)}}};

/* ---------- Uomo nero ---------- */
EX.uomo={
 pairs(S,s){const g={},h=S.hands[s],p=[];for(const c of h)(g[R(c)]??=[]).push(c);let k=[];for(const r in g){if(g[r].length>1)p.push(+r);k.push(...(g[r].length%2?[g[r][0]]:[]))}S.hands[s]=k;return p},
 deal({S,H}){H.deck=shuffle([...Array(40).keys()].filter(c=>R(c)!==8||c===27));let i=0;while(H.deck.length)S.hands[i++%S.n].push(H.deck.pop());for(let j=0;j<S.n;j++){this.pairs(S,j);shuffle(S.hands[j])}S.z={last:null};if(!S.hands[S.turn].length)S.turn=nextWith(S,S.turn);this.check(S)},
 check(S){if(S.hands.filter(h=>h.length).length<2){S.turn=-1;S.rev=1;S.w=2600;S.z.end=S.hands.findIndex(h=>h.length);return true}return false},
 act({S},s,a){const p=nextWith(S,s,-1),v=S.hands[p];if(a.t!=='grab'||p===s||!int(a.i,0,v.length-1))return false;const c=v.splice(a.i,1)[0];S.hands[s].push(c);const q=this.pairs(S,s);shuffle(S.hands[s]);
  S.msg=nameOf(S,s)+' pesca da '+nameOf(S,p)+(q.length?' e scarta la coppia di '+RANK[q[0]]:'');if(this.check(S)){S.msg='L’Uomo nero resta a '+nameOf(S,S.z.end)+'!';return true}S.turn=nextWith(S,s);return true},
 adv(Q){const S=Q.S,e=S.z.end;done(Q,['Carte'],S.hands.map(h=>[h.length?'Uomo nero':'libero']),S.sc.map((_,i)=>i===e?1:0),nameOf(S,e)+' resta con l’Uomo nero.')},
 bot({S},s){return{t:'grab',i:rnd(S.hands[nextWith(S,s,-1)].length)}}};

/* ---------- Cinque dadi ---------- */
const YN=['Uno','Due','Tre','Quattro','Cinque','Sei','Tris','Poker','Full','Scala corta','Scala lunga','Cinque uguali','Libera'];
function ypt(i,d){const c=[0,0,0,0,0,0,0];d.forEach(x=>c[x]++);const m=Math.max(...c),t=sum(d),run=k=>[1,2,3].some(a=>a+k<=7&&Array.from({length:k},(_,j)=>c[a+j]).every(Boolean));
 return i<6?c[i+1]*(i+1):i===6?(m>2?t:0):i===7?(m>3?t:0):i===8?(m===5||c.includes(3)&&c.includes(2)?25:0):i===9?(run(4)?30:0):i===10?(run(5)?40:0):i===11?(m===5?50:0):t}
const ytot=f=>{const u=sum(f.slice(0,6).map(x=>x||0));return sum(f.map(x=>x||0))+(u>=63?35:0)};
EX.yam={
 deal({S}){S.z={f:S.hands.map(()=>Array(13).fill(null)),d:null,left:3}},
 act({S},s,a){const z=S.z;
  if(a.t==='roll'){if(!z.left)return false;const k=z.d&&Array.isArray(a.k)?a.k.filter(i=>int(i,0,4)):[];if(z.d&&new Set(k).size>4)return false;z.d=(z.d||[0,0,0,0,0]).map((x,i)=>z.d&&k.includes(i)?x:1+rnd(6));z.kp=k;z.left--;S.msg='';return true}
  if(a.t!=='mark'||!z.d||!int(a.i,0,12)||z.f[s][a.i]!=null)return false;const p=ypt(a.i,z.d);z.f[s][a.i]=p;S.msg=nameOf(S,s)+': '+YN[a.i]+', '+p+' punti';z.d=null;z.left=3;z.kp=[];
  if(z.f.every(f=>f.every(x=>x!=null))){S.turn=-1;S.w=2000}else S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S,t=S.z.f.map(ytot),b=best(t);done(Q,['Punti'],t.map(x=>[x]),t.map((_,i)=>i===b?1:0),b<0?'Parità: non segna nessuno.':'')},
 bot({S},s){const z=S.z,f=z.f[s],o=f.map((x,i)=>x==null?i:-1).filter(i=>i>=0);if(!z.d)return{t:'roll'};const d=z.d,c=[0,0,0,0,0,0,0];d.forEach(x=>c[x]++);const par=[2,4.500,7,10,13,16,20,13,15,18,18,9,21];
  if([11,10,8].some(i=>o.includes(i)&&ypt(i,d))||z.left&&o.includes(9)&&ypt(9,d)&&!o.includes(10))return{t:'mark',i:[11,10,8,9].find(i=>o.includes(i)&&ypt(i,d))};
  if(z.left){let run=[];for(let a=1;a<4;a++){const r=[0,1,2,3,4].map(j=>a+j).filter(v=>v<7&&c[v]);if(r.length>run.length)run=r}
   let k;if(run.length>3&&(o.includes(10)||o.includes(9)&&!ypt(9,d))&&Math.max(...c)<4){const u=new Set();k=d.map((x,i)=>run.includes(x)&&!u.has(x)?(u.add(x),i):-1)}
   else{const v=maxBy([1,2,3,4,5,6],x=>c[x]*10+(o.includes(x-1)?4:0)+x*.5);k=d.map((x,i)=>x===v?i:-1)}k=k.filter(i=>i>=0);if(k.length<5)return{t:'roll',k}}
  return{t:'mark',i:maxBy(o,i=>{const p=ypt(i,d);return p?p-par[i]+(i<6?4:0):-par[i]*(i===11?.5:1)})}}};

/* ---------- Diecimila ---------- */
function mpt(d){ // punti di un gruppo di dadi in cui tutti devono contare, 0 se non valido
 if(!d.length)return 0;const c=[0,0,0,0,0,0,0];d.forEach(x=>c[x]++);if(d.length===6){if(c.slice(1).every(x=>x===1))return 1500;if(c.filter(x=>x===2).length===3)return 750}
 let p=0;for(let v=1;v<7;v++){let k=c[v];if(k>2)p+=(v===1?1000:v*100)*2**(k-3);else if(k){if(v===1)p+=100*k;else if(v===5)p+=50*k;else return 0}}return p}
const mbest=d=>{let b=[0,[]];for(let m=1;m<1<<d.length;m++){const x=d.map((_,i)=>i).filter(i=>m>>i&1),p=mpt(x.map(i=>d[i]));if(p>b[0]||p===b[0]&&p&&x.length<b[1].length)b=[p,x]}return b};
EX.mila={
 deal({S}){S.z={d:null,acc:0,left:6,set:[]}},
 roll(S,s){const z=S.z;z.d=roll(z.left);if(!mbest(z.d)[0]){S.msg=nameOf(S,s)+' non fa punti e perde '+z.acc;z.bust=1;S.z.s=s;S.turn=-1;S.w=2600}},
 act(Q,s,a){const S=Q.S,z=S.z;
  if(a.t==='roll'){if(z.d)return false;S.msg='';this.roll(S,s);return true}
  if(a.t!=='go'&&a.t!=='bank'||!z.d||!Array.isArray(a.x)||new Set(a.x).size!==a.x.length||!a.x.every(i=>int(i,0,z.d.length-1)))return false;const v=a.x.map(i=>z.d[i]),p=mpt(v);if(!p)return false;
  z.acc+=p;z.set.push(...v);z.left-=v.length;if(!z.left){z.left=6;z.set=[]}
  if(a.t==='go'){S.msg='';this.roll(S,s);return true}
  S.sc[s]+=z.acc;S.msg=nameOf(S,s)+' incassa '+z.acc;if(S.sc[s]>=S.goal){z.win=s;S.turn=-1;S.w=2000;return true}Object.assign(z,{d:null,acc:0,left:6,set:[]});S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S,z=S.z;if(z.win!=null)return done(Q,['Punti'],S.sc.map(x=>[x]),S.sc.map(()=>0),nameOf(S,z.win)+' arriva a '+S.goal+'.',[z.win]);const s=z.s;Object.assign(z,{d:null,acc:0,left:6,set:[],bust:0});S.turn=(s+1)%S.n},
 bot({S},s){const z=S.z;if(!z.d)return{t:'roll'};let[p,x]=mbest(z.d),left=z.left-x.length;if(left&&left<3&&x.length>1&&p<400&&z.acc<250){const i=z.d.indexOf(1)>=0?z.d.indexOf(1):z.d.indexOf(5);if(i>=0){x=[i];p=mpt([z.d[i]]);left=z.left-1}}
  const t=z.acc+p,lim=[0,250,300,400,900,2000,1e9][left||6];return{t:S.sc[s]+t>=S.goal||left&&t>=lim?'bank':'go',x}}};

/* ---------- Dadi bugiardi ---------- */
EX.bugia={
 deal({S}){S.z={c:Array(S.n).fill(5),q:0,f:0,who:-1};this.toss(S)},
 toss(S){S.hands=S.z.c.map(k=>roll(k).sort());Object.assign(S.z,{q:0,f:0,who:-1,res:null});S.rev=0},
 act({S},s,a){const z=S.z,tot=sum(z.c);
  if(a.t==='bid'){if(!int(a.q,1,tot)||!int(a.f,2,6)||!(a.q>z.q||a.q===z.q&&a.f>z.f))return false;Object.assign(z,{q:a.q,f:a.f,who:s});S.msg='';do S.turn=(S.turn+1)%S.n;while(!z.c[S.turn]);return true}
  if(a.t!=='doubt'||!z.q)return false;const n=sum(S.hands.map(h=>h.filter(x=>x===1||x===z.f).length)),ok=n>=z.q,l=ok?s:z.who;z.res={n,l};S.rev=1;S.turn=-1;S.w=5000;S.msg=nameOf(S,s)+' dubita: '+(n===1?'ce n’è 1':'ce ne sono '+n)+'. '+nameOf(S,l)+' perde un dado';return true},
 adv(Q){const S=Q.S,z=S.z,l=z.res.l;z.c[l]--;const al=z.c.map((c,i)=>c?i:-1).filter(i=>i>=0);if(al.length===1)return done(Q,['Dadi'],z.c.map(c=>[c]),z.c.map((_,i)=>i===al[0]?1:0));this.toss(S);let t=l;while(!z.c[t])t=(t+1)%S.n;S.turn=t;S.msg=''},
 bot({S},s){const z=S.z,h=S.hands[s],tot=sum(z.c),un=tot-h.length,mineN=f=>h.filter(x=>x===1||x===f).length,exp=f=>mineN(f)+un/3;
  if(z.q&&z.q>exp(z.f)+.7+rnd(10)/12||z.q>=tot&&z.f===6)return{t:'doubt'};const o=[];for(let f=2;f<7;f++)for(const q of[z.q,z.q+1,z.q+2])if(q>0&&q<=tot&&(q>z.q||f>z.f))o.push({t:'bid',q,f});
  if(!o.length)return{t:'doubt'};const b=maxBy(o,a=>-Math.abs(exp(a.f)-.6-a.q)+(a.q<=mineN(a.f)?.4:0)+rnd(10)/25);return z.q&&b.q>exp(b.f)+1.300?{t:'doubt'}:b}};

/* ---------- Tombola ---------- */
const SMO={1:'l’Italia',2:'la bambina',3:'la gatta',4:'il maiale',5:'la mano',6:'quella che guarda a terra',7:'il vaso',8:'la Madonna',9:'la figliolanza',10:'i fagioli',11:'i topolini',12:'il soldato',13:'Sant’Antonio',14:'l’ubriaco',15:'il ragazzo',17:'la disgrazia',18:'il sangue',19:'la risata',20:'la festa',21:'la donna nuda',22:'il matto',23:'lo scemo',24:'le guardie',25:'Natale',26:'Nanninella',27:'il vaso da notte',30:'le palle del tenente',31:'il padrone di casa',32:'il capitone',33:'gli anni di Cristo',34:'la testa',35:'l’uccellino',36:'le nacchere',37:'il monaco',38:'le botte',39:'il cappio',40:'l’ernia',41:'il coltello',42:'il caffè',43:'la donna al balcone',44:'le prigioni',45:'il vino buono',46:'i denari',47:'il morto',48:'il morto che parla',49:'il pezzo di carne',50:'il pane',51:'il giardino',52:'la mamma',53:'il vecchio',54:'il cappello',55:'la musica',56:'la caduta',57:'il gobbo',58:'il pacchetto',59:'i peli',60:'il lamento',61:'il cacciatore',62:'il morto ammazzato',63:'la sposa',64:'la marsina',65:'il pianto',66:'le due zitelle',67:'il totano nella chitarra',68:'la zuppa cotta',69:'sottosopra',70:'il palazzo',72:'lo stupore',73:'l’ospedale',74:'la grotta',75:'Pulcinella',76:'la fontana',77:'i diavoli',79:'il ladro',80:'la bocca',81:'i fiori',82:'la tavola imbandita',83:'il maltempo',84:'la chiesa',85:'le anime del purgatorio',86:'la bottega',87:'i pidocchi',88:'i caciocavalli',89:'la vecchia',90:'la paura'};
const PRZ=[['Ambo',1,2],['Terno',2,3],['Quaterna',3,4],['Cinquina',4,5],['Tombola',10,15]];
function cartella(){for(;;){const rows=[0,1,2].map(()=>shuffle([0,1,2,3,4,5,6,7,8]).slice(0,5)),cn=Array(9).fill(0);rows.flat().forEach(c=>cn[c]++);if(cn.some(x=>!x))continue;
 const pool=cn.map((k,c)=>shuffle(Array.from({length:c===0?9:c===8?11:10},(_,i)=>c*10+i+(c?0:1))).slice(0,k).sort((a,b)=>a-b));return rows.map(r=>r.sort((a,b)=>a-b).map(c=>pool[c].shift()))}}
EX.tombola={
 deal({S,H}){H.bag=shuffle(Array.from({length:90},(_,i)=>i+1));S.z={c:S.hands.map(()=>[cartella(),cartella()]),o:[],lv:0,p:S.hands.map(()=>[])};S.turn=-1;S.w=2600;S.msg='Cartelle distribuite, si comincia'},
 act(){return false},
 adv(Q){const{S,H}=Q,z=S.z;if(z.lv>4){const d=z.p.map(p=>sum(p.map(i=>PRZ[i][1])));return done(Q,['Premi'],z.p.map(p=>[p.map(i=>PRZ[i][0]).join(', ')||'nessuno']),d)}
  const x=H.bag.pop();z.o.push(x);S.msg=x+(SMO[x]?', '+SMO[x]:'');S.w=2700;const need=PRZ[z.lv][2],hit=a=>a.filter(v=>z.o.includes(v)).length,w=z.c.map((cs,i)=>cs.some(c=>z.lv===4?hit(c.flat())===15:c.some(r=>hit(r)>=need))?i:-1).filter(i=>i>=0);
  if(w.length){w.forEach(i=>z.p[i].push(z.lv));S.msg+='. '+PRZ[z.lv][0]+' di '+w.map(i=>nameOf(S,i)).join(' e ')+'!';z.lv++;S.w=4200}},
 bot(){return{t:'none'}}};

/* ---------- Domino ---------- */
const DT=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++)DT.push([a,b]);const dpt=c=>DT[c][0]+DT[c][1];
const dfit=(z,c)=>{if(!z.ch.length)return[1];const[a,b]=DT[c],l=z.ch[0][0],r=z.ch[z.ch.length-1][1];return[a===l||b===l?0:-1,a===r||b===r?1:-1].filter(x=>x>=0)};
EX.domino={
 deal({S,H}){H.deck=shuffle([...Array(28).keys()]);for(let i=0;i<S.n*7;i++)S.hands[i%S.n].push(H.deck.pop());S.z={ch:[],dk:H.deck.length,ps:0}},
 act({S,H},s,a){const z=S.z,h=S.hands[s];
  if(a.t==='play'){const f=h.includes(a.c)?dfit(z,a.c):[];if(!f.includes(a.e))return false;const[x,y]=DT[a.c];if(!z.ch.length)z.ch.push([x,y]);else if(a.e){const r=z.ch[z.ch.length-1][1];z.ch.push(x===r?[x,y]:[y,x])}else{const l=z.ch[0][0];z.ch.unshift(y===l?[x,y]:[y,x])}
   h.splice(h.indexOf(a.c),1);z.ps=0;z.nw=a.e;S.msg='';if(!h.length){S.msg=nameOf(S,s)+' ha finito!';S.turn=-1;S.w=2200;return true}S.turn=(s+1)%S.n;return true}
  if(h.some(c=>dfit(z,c).length))return false;
  if(a.t==='draw'){if(!H.deck.length)return false;h.push(H.deck.pop());z.dk=H.deck.length;S.msg=nameOf(S,s)+' pesca';return true}
  if(a.t==='pass'){if(H.deck.length)return false;S.msg=nameOf(S,s)+' passa';if(++z.ps>=S.n){S.msg='Nessuno può più giocare';S.turn=-1;S.w=2200}else S.turn=(s+1)%S.n;return true}return false},
 adv(Q){const S=Q.S,p=S.hands.map(h=>sum(h.map(dpt))),mn=Math.min(...p),w=p.filter(x=>x===mn).length===1?p.indexOf(mn):-1,d=p.map((_,i)=>i===w?sum(p)-2*mn:0);done(Q,['In mano'],p.map(x=>[x]),d,w<0?'Parità: non segna nessuno.':'')},
 bot({S},s){const z=S.z,h=S.hands[s],o=h.flatMap(c=>dfit(z,c).map(e=>({t:'play',c,e})));if(!o.length)return{t:z.dk?'draw':'pass'};return maxBy(o,a=>dpt(a.c)+(DT[a.c][0]===DT[a.c][1]?3:0)+rnd(3))}};

/* ---------- Quattro in fila ---------- */
const FL=[];for(let r=0;r<6;r++)for(let c=0;c<7;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2,3].map(k=>[r+a*k,c+b*k]);if(l.every(([y,x])=>y<6&&x>=0&&x<7))FL.push(l.map(([y,x])=>y*7+x))}
const fwin=b=>FL.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]])), fput=(b,c)=>{for(let r=5;r>=0;r--)if(!b[r*7+c])return r*7+c;return-1};
const even=S=>S.d===0?1:0;
EX.fila={
 deal({S}){S.z={b:Array(42).fill(0),l:-1,w:null}},
 act({S},s,a){const z=S.z;if(a.t!=='put'||!int(a.c,0,6))return false;const i=fput(z.b,a.c);if(i<0)return false;z.b[i]=s+1;z.l=i;S.msg='';const w=fwin(z.b);if(w||z.b.every(Boolean)){z.w=w||[];S.turn=-1;S.w=2600;S.msg=w?nameOf(S,s)+' ne fa quattro!':'Griglia piena'}else S.turn=1-s;return true},
 adv(Q){const S=Q.S,w=S.z.w.length?S.z.b[S.z.w[0]]-1:-1;done(Q,[],[[],[]],[0,1].map(i=>i===w?1:0),w<0?'Parità: non segna nessuno.':'')},
 bot({S},s){const b=[...S.z.b],me=s+1,op=2-s,ev=()=>{let v=0;for(const l of FL){let a=0,o=0;for(const i of l){if(b[i]===me)a++;else if(b[i]===op)o++}if(a&&!o)v+=[0,1,5,25,1000][a];else if(o&&!a)v-=[0,1,5,28,1000][o]}return v};
  const go=(d,al,be,p)=>{if(fwin(b))return p===me?-1e5-d:1e5+d;const m=[3,2,4,1,5,0,6].filter(c=>!b[c]);if(!m.length)return 0;if(!d)return ev();let v=p===me?-1e9:1e9;for(const c of m){const i=fput(b,c);b[i]=p;const x=go(d-1,al,be,p===me?op:me);b[i]=0;if(p===me){v=Math.max(v,x);al=Math.max(al,v)}else{v=Math.min(v,x);be=Math.min(be,v)}if(al>=be)break}return v};
  const D=S.lv?4:1;return{t:'put',c:maxBy(shuffle([0,1,2,3,4,5,6].filter(c=>!b[c])),c=>{const i=fput(b,c);b[i]=me;const v=go(D,-1e9,1e9,op);b[i]=0;return v})}}};

/* ---------- Reversi ---------- */
const D8=[[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]];
function rflip(b,i,p){if(b[i])return[];const r=i>>3,c=i&7,o=[];for(const[a,d]of D8){const l=[];let y=r+a,x=c+d;while(y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]===3-p){l.push(y*8+x);y+=a;x+=d}if(l.length&&y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]===p)o.push(...l)}return o}
const rmoves=(b,p)=>{const o=[];for(let i=0;i<64;i++)if(!b[i]&&rflip(b,i,p).length)o.push(i);return o};
const RW=[120,-20,20,5,5,20,-20,120,-20,-40,-5,-5,-5,-5,-40,-20,20,-5,15,3,3,15,-5,20,5,-5,3,3,3,3,-5,5];
EX.reversi={
 deal({S}){const b=Array(64).fill(0);b[27]=b[36]=2;b[28]=b[35]=1;S.z={b,l:-1,f:[]}},
 act({S},s,a){const z=S.z;if(a.t!=='put'||!int(a.i,0,63))return false;const f=rflip(z.b,a.i,s+1);if(!f.length)return false;[a.i,...f].forEach(i=>z.b[i]=s+1);z.l=a.i;z.f=f;S.msg='';if(rmoves(z.b,2-s).length)S.turn=1-s;else if(rmoves(z.b,s+1).length)S.msg=nameOf(S,1-s)+' non può muovere e salta il turno';else{S.turn=-1;S.w=2400;S.msg='Fine: si contano le pedine'}return true},
 adv(Q){const S=Q.S,n=[1,2].map(p=>S.z.b.filter(x=>x===p).length),b=best(n);done(Q,['Pedine'],n.map(x=>[x]),[0,1].map(i=>i===b?1:0),b<0?'Parità: non segna nessuno.':'')},
 bot({S},s){const me=s+1,W=i=>RW[(i>>3>3?7-(i>>3):i>>3)*8+(i&7)],ev=b=>{let v=0,n=0;for(let i=0;i<64;i++)if(b[i]){n++;v+=b[i]===me?W(i):-W(i)}if(n>54)return b.reduce((t,x)=>t+(x===me?1:x?-1:0),0)*20;return v+(rmoves(b,me).length-rmoves(b,3-me).length)*6};
  const go=(b,d,p,al,be)=>{const m=rmoves(b,p);if(!d||!m.length&&!rmoves(b,3-p).length)return ev(b);if(!m.length)return go(b,d-1,3-p,al,be);let v=p===me?-1e9:1e9;for(const i of m){const c=[...b];[i,...rflip(b,i,p)].forEach(j=>c[j]=p);const x=go(c,d-1,3-p,al,be);if(p===me){v=Math.max(v,x);al=Math.max(al,v)}else{v=Math.min(v,x);be=Math.min(be,v)}if(al>=be)break}return v};
  return{t:'put',i:maxBy(shuffle(rmoves(S.z.b,me)),i=>{const c=[...S.z.b];[i,...rflip(c,i,me)].forEach(j=>c[j]=me);return go(c,S.lv?3:0,3-me,-1e9,1e9)})}}};

/* ---------- Dama italiana: 1/2 pedina e dama del posto 0, -1/-2 del posto 1 ---------- */
function dmoves(b,s){
 const g=s?-1:1,cap=[],mv=[],on=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
 for(let i=0;i<64;i++){if(b[i]*g<=0)continue;const k=Math.abs(b[i])===2,r=i>>3,c=i&7,ds=k?[[-1,-1],[-1,1],[1,-1],[1,1]]:[[-g,-1],[-g,1]];
  for(const[a,d]of ds)if(on(r+a,c+d)&&!b[(r+a)*8+c+d])mv.push({p:[i,(r+a)*8+c+d],x:[]});
  const go=(y,x,p,ea)=>{let f=false;for(const[a,d]of ds){const m=(y+a)*8+x+d,t=(y+2*a)*8+x+2*d;if(!on(y+2*a,x+2*d)||b[m]*g>=0||ea.includes(m)||b[t]&&t!==i||!k&&Math.abs(b[m])===2)continue;f=true;go(y+2*a,x+2*d,[...p,t],[...ea,m])}if(!f&&ea.length)cap.push({p,x:ea,k})};go(r,c,[i],[])}
 if(!cap.length)return mv;const q=m=>m.x.length*1000+(m.k?100:0)+m.x.filter(i=>Math.abs(b[i])===2).length,M=Math.max(...cap.map(q));return cap.filter(m=>q(m)===M)}
function dgo(b,m,s){const c=[...b],a=m.p[0],z=m.p[m.p.length-1],v=c[a];c[a]=0;m.x.forEach(i=>c[i]=0);c[z]=Math.abs(v)===1&&(z>>3)===(s?7:0)?v*2:v;return c}
EX.dama={
 deal({S}){const b=Array(64).fill(0);for(let i=0;i<64;i++)if(((i>>3)+(i&7))%2===0){if(i>>3<3)b[i]=-1;if(i>>3>4)b[i]=1}S.z={b,l:[],q:0}},
 act({S},s,a){const z=S.z;if(a.t!=='mv'||!Array.isArray(a.p))return false;const m=dmoves(z.b,s).find(m=>m.p.join()===a.p.join());if(!m)return false;z.q=m.x.length||Math.abs(z.b[m.p[0]])===1?0:z.q+1;z.b=dgo(z.b,m,s);z.l=m.p;S.msg=m.x.length?nameOf(S,s)+' mangia '+(m.x.length===1?'un pezzo':m.x.length+' pezzi'):'';
  if(!dmoves(z.b,1-s).length){z.win=s;S.turn=-1;S.w=2400;S.msg=nameOf(S,s)+' vince la partita!'}else if(z.q>=80){z.win=-1;S.turn=-1;S.w=2400;S.msg='Patta'}else S.turn=1-s;return true},
 adv(Q){const S=Q.S,w=S.z.win;done(Q,['Pezzi'],[1,-1].map(g=>[S.z.b.filter(x=>x*g>0).length]),[0,1].map(i=>i===w?1:0),w<0?'Patta: non segna nessuno.':'')},
 bot({S},s){const g=s?-1:1,ev=b=>{let v=0;for(let i=0;i<64;i++)if(b[i]){const o=b[i]*g>0,k=Math.abs(b[i])===2,ad=b[i]>0?7-(i>>3):i>>3,x=i&7;v+=(o?1:-1)*(k?30:10+ad*.5+(ad===0?1.500:0)+(x>1&&x<6?.4:0))}return v};
  const go=(b,d,t,al,be)=>{const m=dmoves(b,t);if(!m.length)return t===s?-9999-d:9999+d;if(d<=0&&!m[0].x.length||d<-6)return ev(b);let v=t===s?-1e9:1e9;for(const q of m){const x=go(dgo(b,q,t),d-1,1-t,al,be);if(t===s){v=Math.max(v,x);al=Math.max(al,v)}else{v=Math.min(v,x);be=Math.min(be,v)}if(al>=be)break}return v};
  const M=dmoves(S.z.b,s);return{t:'mv',p:(M.length<2?M[0]:maxBy(shuffle(M),m=>go(dgo(S.z.b,m,s),S.lv?4:0,1-s,-1e9,1e9))).p}}};

/* ---------- Battaglia navale: mano = navi come nave*100+casella; tiri: 1 acqua, 2 colpito, 3 affondato ---------- */
const FLEET=[5,4,3,3,2];
function fleet(){for(;;){const used=new Set(),out=[];let ok=true;FLEET.forEach((L,k)=>{for(let t=0;t<80;t++){const v=rnd(2),r=rnd(v?11-L:10),c=rnd(v?10:11-L),cs=Array.from({length:L},(_,i)=>(r+(v?i:0))*10+c+(v?0:i));
  if(cs.some(x=>[-11,-10,-9,-1,0,1,9,10,11].some(d=>used.has(x+d)&&Math.abs((x+d)%10-x%10)<2)))continue;cs.forEach(x=>{used.add(x);out.push(k*100+x)});return}ok=false});if(ok)return out}}
EX.nave={
 deal({S}){S.hands=[fleet(),fleet()];S.z={sh:[{},{}],l:-1}},
 act({S},s,a){const z=S.z,sh=z.sh[s];if(a.t!=='fire'||!int(a.i,0,99)||sh[a.i])return false;const en=S.hands[1-s],x=en.find(v=>v%100===a.i);z.l=a.i;z.ls=s;const co='ABCDEFGHIJ'[a.i%10]+((a.i/10|0)+1);
  if(x==null){sh[a.i]=1;S.msg=nameOf(S,s)+' spara in '+co+': acqua';S.turn=1-s;return true}sh[a.i]=2;const sp=en.filter(v=>(v/100|0)===(x/100|0)).map(v=>v%100),sunk=sp.every(i=>sh[i]);if(sunk)sp.forEach(i=>sh[i]=3);
  S.msg=nameOf(S,s)+' spara in '+co+': '+(sunk?'colpito e affondato!':'colpito!');if(en.every(v=>sh[v%100]>1)){S.turn=-1;S.w=2600;S.rev=1;z.win=s;S.msg=nameOf(S,s)+' affonda tutta la flotta!'}return true},
 adv(Q){const S=Q.S,w=S.z.win;done(Q,['Tiri'],S.z.sh.map(x=>[Object.keys(x).length]),[0,1].map(i=>i===w?1:0))},
 bot({S},s){const sh=S.z.sh[s],fr_=i=>int(i,0,99)&&!sh[i],near=(i,d)=>Math.abs((i+d)%10-i%10)<2,hit=Object.keys(sh).map(Number).filter(i=>sh[i]===2);
  if(hit.length){const line=hit.length>1?(Math.abs(hit[0]-hit[1])>=10?[10,-10]:[1,-1]):[1,-1,10,-10],o=hit.flatMap(i=>line.filter(d=>fr_(i+d)&&near(i,d)).map(d=>i+d));if(o.length)return{t:'fire',i:o[rnd(o.length)]}}
  const bad=i=>[-11,-10,-9,-1,1,9,10,11].some(d=>sh[i+d]===3&&near(i,d));let o=[...Array(100).keys()].filter(i=>!sh[i]&&!(S.lv&&bad(i)));const p=o.filter(i=>((i/10|0)+i%10)%2===0);if(S.lv&&p.length)o=p;if(!o.length)o=[...Array(100).keys()].filter(i=>!sh[i]);return{t:'fire',i:o[rnd(o.length)]}}};

Object.assign(GAMES,{
 burraco:{nm:'Burraco',sub:'In 2 o a coppie',n:[2,4],goal:[505,1005,2005],gl:'punti',rules:['Due mazzi francesi con 4 jolly. 11 carte a testa, più due pozzetti da 11, uno per squadra.','A ogni turno peschi una carta oppure prendi tutti gli scarti. Poi cali, attacchi alle combinazioni della tua squadra e scarti.','Combinazioni: almeno 3 carte uguali, oppure scale di almeno 3 carte dello stesso seme. Jolly e 2 (le pinelle) sono matte: una sola per combinazione. Il 2 vale anche da 2 vero nella scala del suo seme.','Quando finisci le carte prendi il pozzetto: se le hai calate tutte continui subito, se hai scartato l’ultima lo usi dal turno dopo.','Per chiudere servono: pozzetto preso, almeno un burraco (7 o più carte) e uno scarto finale che non sia una matta.','Punti: burraco pulito, senza matta, 200; sporco 100; chiusura 100; pozzetto non preso −100. Jolly 30, 2 vale 20, Asso 15, da Re a 8 valgono 10, da 7 a 3 valgono 5. Le carte rimaste in mano si tolgono.','Se nel mazzo restano due carte, la mano finisce.']},
 poker:{nm:'Poker',sub:'Texas Hold’em con fiches finte',n:[2,3,4,5,6],goal:[1,2,3],gl:'partite vinte',rules:['Due carte coperte a testa e cinque scoperte in comune: conta la migliore mano di cinque carte.','Si parte con 1000 fiches finte. I bui salgono ogni 6 mani. Niente soldi veri.','A turno: passi le carte, vedi (o fai parola se non c’è da pagare) o rilanci. Si punta prima delle comuni, dopo le prime tre, dopo la quarta e dopo la quinta.','Ordine: scala reale, poker, full, colore, scala, tris, doppia coppia, coppia, carta alta. È l’ordine del Texas: il full batte il colore? Sì, il full vale di più.','Chi resta senza fiches è fuori. Vince l’ultimo che resta.']},
 scacchi:{cat:'tavolo',nm:'Scacchi',sub:'Regole complete, anche contro il computer',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['Tocca un pezzo e poi la casella: vedi solo le mosse valide.','Ci sono arrocco (muovi il Re di due caselle), presa al varco e promozione, con la scelta del pezzo.','Vince chi dà scacco matto.','È patta per stallo, per tre ripetizioni della stessa posizione, dopo 50 mosse a testa senza prese né pedoni mossi, o se non ci sono pezzi per dare matto.','Il bianco cambia a ogni partita.']}
});
GAMES.poker.rules[3]='Dalla più alta: scala reale, poker, full, colore, scala, tris, doppia coppia, coppia, carta alta.';

/* ---------- Burraco ---------- */
const bw=c=>jol(c)||fr(c)===2, bpts=c=>jol(c)?30:fr(c)===2?20:fr(c)===1?15:fr(c)>7?10:5;
function bmeld(cs){ // valida, ordina e dice se c'è una matta (w)
 if(!Array.isArray(cs)||cs.length<3||cs.length>14||new Set(cs).size!==cs.length||!cs.every(c=>int(c,0,107)))return null;
 const J=cs.filter(jol);if(J.length>1)return null;let best=null;
 for(const w of[...(J.length?[]:[null]),...cs.filter(bw).filter(c=>!J.length||jol(c))]){
  const N=cs.filter(c=>c!==w);if(N.some(jol))continue;
  if(N.length>1&&N.every(c=>fr(c)===fr(N[0]))&&fr(N[0])!==2){const m={k:'t',c:w==null?N:[...N,w],w};if(!best||w==null)best=m;if(w==null)return best;continue}
  if(!N.every(c=>fu(c)===fu(N[0])))continue;
  for(const hi of[0,1]){const v=c=>hi&&fr(c)===1?14:fr(c),a=[...N].sort((x,y)=>v(x)-v(y));let gap=0,at=-1,bad=false;for(let i=1;i<a.length;i++){const d=v(a[i])-v(a[i-1]);if(d<1||d>2)bad=true;if(d===2){gap++;at=i}}
   if(bad||gap>(w==null?0:1))continue;if(w!=null){if(gap)a.splice(at,0,w);else if(v(a[a.length-1])<14&&a.length<13)a.push(w);else if(v(a[0])>1)a.unshift(w);else continue}
   const m={k:'s',c:a,w};if(w==null)return m;if(!best)best=m}}
 return best}
const isB=m=>m.length>6;
EX.burraco={
 deal({S,H}){H.deck=shuffle([...Array(108).keys()]);for(let i=0;i<S.n*11;i++)S.hands[i%S.n].push(H.deck.pop());H.pz=[H.deck.splice(0,11),H.deck.splice(0,11)];const up=H.deck.pop();S.z={up:[up],dk:H.deck.length,m:[[],[]],pz:[1,1],dr:0,no:-1}},
 /* si può restare con queste carte dopo aver calato? */
 left(S,t,h,ms){if(h.length>1||S.z.pz[t]&&h.length!==1)return true;if(S.z.pz[t])return true;return h.length===1&&ms.some(isB)&&!bw(h[0])},
 pot(Q,s,fly){const{S,H}=Q,t=s%2;if(S.hands[s].length||!S.z.pz[t])return;S.z.pz[t]=0;S.hands[s]=H.pz[t];S.msg=nameOf(S,s)+' prende il pozzetto'+(fly?' al volo':'')+'!'},
 act(Q,s,a){const{S,H}=Q,z=S.z,h=S.hands[s],t=s%2,M=z.m[t];
  if(!z.dr){if(a.t==='draw'){h.push(H.deck.pop());z.dk=H.deck.length;z.no=-1;S.msg=nameOf(S,s)+' pesca'}else if(a.t==='up'&&z.up.length){z.no=z.up.length===1?z.up[0]:-1;h.push(...z.up);S.msg=nameOf(S,s)+' prende gli scarti ('+z.up.length+')';z.up=[]}else return false;z.dr=1;return true}
  const x=a.x,has=Array.isArray(x)&&x.length&&new Set(x).size===x.length&&x.every(c=>h.includes(c));
  if(a.t==='meld'||a.t==='att'){if(!has)return false;const old=a.t==='att'?M[a.i]:[];if(!old)return false;const m=bmeld([...old,...x]);if(!m)return false;const rest=h.filter(c=>!x.includes(c)),ms=a.t==='att'?M.map((q,i)=>i===a.i?m.c:q):[...M,m.c];if(!this.left(S,t,rest,ms))return false;
   z.m[t]=ms;S.hands[s]=rest;S.msg=nameOf(S,s)+(isB(m.c)&&!isB(old)?' fa burraco'+(m.w==null?' pulito!':'!'):a.t==='att'?' attacca':' cala');this.pot(Q,s,1);return true}
  if(a.t!=='disc'||!h.includes(a.c)||a.c===z.no&&h.length>1)return false;
  if(h.length===1&&!z.pz[t]&&(!M.some(isB)||bw(a.c)))return false;
  h.splice(h.indexOf(a.c),1);z.up.push(a.c);z.dr=0;z.no=-1;S.msg='';
  if(!h.length&&z.pz[t])this.pot(Q,s,0);else if(!h.length){z.cl=s;S.msg=nameOf(S,s)+' chiude!';S.turn=-1;S.w=2600;return true}
  if(H.deck.length<=2){S.msg='Mazzo finito: mano chiusa.';S.turn=-1;S.w=2600;return true}S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S,z=S.z,rows=[],d=[0,1].map(t=>{const ms=z.m[t].map(bmeld),b=sum(ms.map(m=>isB(m.c)?m.w==null?200:100:0)),c=sum(z.m[t].flat().map(bpts)),h=sum(S.hands.flatMap((x,i)=>i%2===t?x:[]).map(bpts)),x=(z.cl!=null&&z.cl%2===t?100:0)-(z.pz[t]?100:0);rows.push([b,c,-h,x]);return b+c-h+x});done(Q,['Burrachi','Calate','In mano','Bonus'],rows,d,z.cl!=null?nameOf(S,z.cl)+' ha chiuso.':'Mazzo finito.')},
 find(h){const o=[],N=h.filter(c=>!bw(c));for(let r=1;r<14;r++){const g=N.filter(c=>fr(c)===r);if(g.length>2)o.push(g)}
  for(let u=0;u<4;u++){const by=v=>h.find(c=>!jol(c)&&fu(c)===u&&fr(c)===(v===14?1:v));let a=[];for(let v=1;v<16;v++){const c=v<15?by(v):null;if(c!=null&&!a.includes(c))a.push(c);else{if(a.length>2)o.push(a);a=c!=null?[c]:[]}}}return o.sort((a,b)=>b.length-a.length)},
 bot(Q,s){const{S}=Q,z=S.z,h=S.hands[s],t=s%2,M=z.m[t],fit=(cs,i)=>bmeld([...M[i],...cs]);
  if(!z.dr){const u=z.up,p=[...h,...u],gain=u.some(c=>!bw(c)&&M.some((_,i)=>fit([c],i)))||u.some(bw)||this.find(p).length>this.find(h).length||u.length>4&&rnd(3)===0;return{t:u.length&&gain&&(u.length<14||h.length<14)?'up':'draw'}}
  const ok=(x,ms)=>this.left(S,t,h.filter(c=>!x.includes(c)),ms);
  for(let i=0;i<M.length;i++)for(const c of h)if(!bw(c)){const m=fit([c],i);if(m&&(m.w!=null||bmeld(M[i]).w==null)&&ok([c],M.map((q,j)=>j===i?m.c:q)))return{t:'att',i,x:[c]}}
  for(const x of this.find(h)){const m=bmeld(x);if(m&&ok(x,[...M,m.c]))return{t:'meld',x}}
  const W=h.filter(bw);if(W.length){const w=W[0];for(let i=0;i<M.length;i++)if((M[i].length===6||!z.pz[t]&&!M.some(isB)&&M[i].length>4||h.length<4)&&bmeld(M[i]).w==null){const m=fit([w],i);if(m&&ok([w],M.map((q,j)=>j===i?m.c:q)))return{t:'att',i,x:[w]}}
   if(h.length<9||W.length>2)for(const a of h)for(const b of h)if(a<b&&!bw(a)&&!bw(b)&&(fr(a)===fr(b)||fu(a)===fu(b))){const m=bmeld([a,b,w]);if(m&&ok(m.c,[...M,m.c]))return{t:'meld',x:m.c}}}
  const use=c=>h.reduce((v,x)=>x===c||bw(x)?v:v+(fr(x)===fr(c)?2:fu(x)===fu(c)&&Math.abs(fr(x)-fr(c))<3?1.500:0),0)+(z.m[1-t].some(m=>bmeld([...m,c]))?2:0);
  const D=h.filter(c=>!(c===z.no&&h.length>1)&&!(h.length===1&&!z.pz[t]&&(!M.some(isB)||bw(c))));return{t:'disc',c:maxBy(D,c=>(bw(c)?-60:0)-use(c)+bpts(c)*.06)}}};

/* ---------- Poker ---------- */
const PN=['Carta alta','Coppia','Doppia coppia','Tris','Scala','Colore','Full','Poker','Scala colore','Scala reale'];
const pv=c=>fr(c)===1?14:fr(c);
function p7(cs){ // valore della mano migliore: [categoria, spareggi...]
 const by={},su=[[],[],[],[]];cs.forEach(c=>{(by[pv(c)]??=[]).push(c);su[fu(c)].push(pv(c))});
 const run=v=>{const x=new Set(v);if(x.has(14))x.add(1);for(let h=14;h>4;h--)if([0,1,2,3,4].every(i=>x.has(h-i)))return h;return 0},fl=su.find(x=>x.length>4);
 if(fl){const r=run(fl);if(r)return[r===14?9:8,r]}
 const g=Object.entries(by).map(([v,x])=>[x.length,+v]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]),vs=g.map(x=>x[1]),k=(ex,n)=>Object.keys(by).map(Number).filter(v=>!ex.includes(v)).sort((a,b)=>b-a).slice(0,n);
 if(g[0][0]===4)return[7,vs[0],...k([vs[0]],1)];if(g[0][0]===3&&g[1]&&g[1][0]>1)return[6,vs[0],Math.max(...g.slice(1).filter(x=>x[0]>1).map(x=>x[1]))];
 if(fl)return[5,...fl.sort((a,b)=>b-a).slice(0,5)];const r=run(cs.map(pv));if(r)return[4,r];if(g[0][0]===3)return[3,vs[0],...k([vs[0]],2)];
 if(g[0][0]===2&&g[1]&&g[1][0]===2)return[2,vs[0],vs[1],...k([vs[0],vs[1]],1)];if(g[0][0]===2)return[1,vs[0],...k([vs[0]],3)];return[0,...k([],5)]}
const pcmp=(a,b)=>{for(let i=0;i<6;i++){const d=(a[i]||0)-(b[i]||0);if(d)return d}return 0};
const BL=[10,20,30,50,100,200,400,800,1600];
EX.poker={
 deal(Q){const S=Q.S;S.z={ch:Array(S.n).fill(1000),dl:S.d,hn:0};this.hand(Q)},
 nx(S,s,f){for(let i=1;i<=S.n;i++){const p=(s+i)%S.n;if(f(p))return p}return-1},
 hand(Q){const{S,H}=Q,z=S.z,n=S.n;H.deck=shuffle([...Array(52).keys()]);const inn=z.ch.map(c=>c>0),al=inn.filter(Boolean).length;z.hn++;const sb=BL[Math.min(BL.length-1,(z.hn-1)/6|0)];
  Object.assign(z,{bet:Array(n).fill(0),tot:Array(n).fill(0),fold:inn.map(x=>!x),act:Array(n).fill(0),bd:[],bb:sb*2,cur:sb*2,mr:sb*2,nx:'',win:null,hn:z.hn,la:Array(n).fill('')});S.rev=0;S.msg='';S.hands=inn.map(x=>x?[H.deck.pop(),H.deck.pop()]:[]);
  z.dl=this.nx(S,z.dl,p=>inn[p]);const a=al===2?z.dl:this.nx(S,z.dl,p=>inn[p]),b=this.nx(S,a,p=>inn[p]);this.pay(z,a,sb);this.pay(z,b,sb*2);z.la[a]='piccolo buio';z.la[b]='grande buio';this.go(Q,b)},
 pay(z,s,k){k=Math.min(k,z.ch[s]);z.ch[s]-=k;z.bet[s]+=k;z.tot[s]+=k;return k},
 live:z=>z.fold.map((f,i)=>f?-1:i).filter(i=>i>=0),
 go({S},s){const z=S.z,L=this.live(z);if(L.length===1){z.nx='win';S.turn=-1;S.w=1500;return}
  const can=L.filter(p=>z.ch[p]>0),p=this.nx(S,s,p=>!z.fold[p]&&z.ch[p]>0&&(z.bet[p]<z.cur||!z.act[p]&&can.length>1));if(p>=0){S.turn=p;return}
  S.turn=-1;z.nx=z.bd.length===5?'show':'street';S.w=z.bd.length===5?900:can.length<2?1500:900},
 act(Q,s,a){const S=Q.S,z=S.z,need=z.cur-z.bet[s];
  if(a.t==='fold'){z.fold[s]=true;S.hands[s]=[];z.la[s]='lascia';S.msg=nameOf(S,s)+' lascia'}
  else if(a.t==='call'){const k=this.pay(z,s,need);z.la[s]=!need?'parola':z.ch[s]?'vede':'all-in';S.msg=nameOf(S,s)+(!need?' fa parola':z.ch[s]?' vede '+k:' vede e va all-in')}
  else if(a.t==='raise'){const mx=z.bet[s]+z.ch[s];if(!int(a.a,1,mx)||a.a<=z.cur||a.a<z.cur+z.mr&&a.a!==mx||!this.live(z).some(p=>p!==s&&z.ch[p]>0))return false;z.mr=Math.max(z.mr,a.a-z.cur);const was=z.cur;z.cur=a.a;this.pay(z,s,a.a-z.bet[s]);z.act=z.act.map(()=>0);z.la[s]=z.ch[s]?(was?'rilancia':'punta'):'all-in';S.msg=nameOf(S,s)+(z.ch[s]?(was?' rilancia a ':' punta ')+a.a:' va all-in: '+a.a)}
  else return false;z.act[s]=1;this.go(Q,s);return true},
 pots(z){const p=[];const lv=[...new Set(z.tot.filter((t,i)=>t&&!z.fold[i]))].sort((a,b)=>a-b);let pr=0;for(const l of lv){p.push({k:sum(z.tot.map(t=>Math.max(0,Math.min(t,l)-pr))),w:z.tot.map((t,i)=>!z.fold[i]&&t>=l?i:-1).filter(i=>i>=0)});pr=l}const ex=sum(z.tot.map(t=>Math.max(0,t-pr)));if(ex&&p.length)p[p.length-1].k+=ex;return p},
 adv(Q){const{S,H}=Q,z=S.z,nx=z.nx;z.nx='';
  if(nx==='street'){H.deck.pop();z.bd.push(...(z.bd.length?[H.deck.pop()]:[H.deck.pop(),H.deck.pop(),H.deck.pop()]));Object.assign(z,{bet:z.bet.map(()=>0),act:z.act.map(()=>0),cur:0,mr:z.bb,la:z.la.map((x,i)=>z.fold[i]||x==='all-in'?x:'')});S.msg=['','','','Scoperte le prime tre','Quarta carta','Quinta carta'][z.bd.length];return this.go(Q,z.dl)}
  if(nx==='win'||nx==='show'){const g=Array(S.n).fill(0),v=S.hands.map((h,i)=>nx==='show'&&!z.fold[i]?p7([...h,...z.bd]):null);
   for(const p of this.pots(z)){let w=p.w;if(nx==='show'){const b=w.reduce((a,i)=>!a||pcmp(v[i],a)>0?v[i]:a,null);w=w.filter(i=>!pcmp(v[i],b))}const k=Math.floor(p.k/w.length);w.forEach((i,j)=>g[i]+=k+(j<p.k%w.length?1:0))}
   g.forEach((k,i)=>z.ch[i]+=k);z.win=g;z.bet=z.bet.map(()=>0);z.tot=z.tot.map(()=>0);if(nx==='show'){S.rev=1;z.la=v.map((x,i)=>x?PN[x[0]]:z.la[i])}
   const W=g.map((k,i)=>k?i:-1).filter(i=>i>=0);S.msg=W.map(i=>nameOf(S,i)+' vince '+g[i]+(v[i]?' con '+PN[v[i][0]].toLowerCase():'')).join(', ');z.nx='next';S.w=nx==='show'?6500:2600;return}
  const al=z.ch.map((c,i)=>c?i:-1).filter(i=>i>=0);if(al.length===1)return done(Q,['Fiches'],z.ch.map(c=>[c]),z.ch.map(c=>c?1:0),nameOf(S,al[0])+' prende tutte le fiches.');this.hand(Q)},
 eq(S,s,N){const z=S.z,h=S.hands[s],R0=[...Array(52).keys()].filter(c=>!h.includes(c)&&!z.bd.includes(c)),op=Math.min(3,this.live(z).length-1);let w=0;for(let i=0;i<N;i++){const r=shuffle([...R0]),bd=[...z.bd];while(bd.length<5)bd.push(r.pop());const me=p7([...h,...bd]);let best=1;for(let o=0;o<op&&best;o++){const d=pcmp(me,p7([r.pop(),r.pop(),...bd]));if(d<0)best=0;else if(!d)best=.5}w+=best}return w/N},
 bot({S},s){const z=S.z,need=Math.min(z.ch[s],z.cur-z.bet[s]),pot=sum(z.tot),op=Math.min(3,this.live(z).length-1),e=this.eq(S,s,S.lv?70:25)+(S.lv?0:(rnd(20)-8)/100),fair=1/(op+1),odds=need/(pot+need||1),mx=z.bet[s]+z.ch[s],can=this.live(z).some(p=>p!==s&&z.ch[p]>0)&&mx>z.cur;
  const bluff=rnd(100)<(S.lv?6:3);if(can&&(e>fair+.22||e>fair+.12&&rnd(2)||bluff&&!need)){let to=z.cur+Math.max(z.mr,Math.round((pot+need)*(e>.75?.8:.5)/10)*10);if(to>=mx*.7&&e>.6)to=mx;to=Math.min(mx,to);if(to<z.cur+z.mr)to=mx;if(to<mx||e>.6)return{t:'raise',a:to}}
  if(!need)return{t:'call'};return{t:e>odds+.03&&(need<z.ch[s]*.5||e>fair+.1)?'call':'fold'}}};

/* ---------- Scacchi: bianco positivo, nero negativo; 1 pedone 2 cavallo 3 alfiere 4 torre 5 donna 6 re; casella 0 = a8 ---------- */
const KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],BI=[[1,1],[1,-1],[-1,1],[-1,-1]],RO=[[1,0],[-1,0],[0,1],[0,-1]],QU=[...BI,...RO];
const c0=()=>({b:[-4,-2,-3,-5,-6,-3,-2,-4,...Array(8).fill(-1),...Array(32).fill(0),...Array(8).fill(1),4,2,3,5,6,3,2,4],w:1,c:15,e:-1,h:0});
function catt(b,i,by){ // la casella i è attaccata dal colore by?
 const r=i>>3,c=i&7,at=(y,x)=>y>=0&&y<8&&x>=0&&x<8?b[y*8+x]:0;if(at(r+by,c-1)===by||at(r+by,c+1)===by)return true;for(const[y,x]of KN)if(at(r+y,c+x)===2*by)return true;for(const[y,x]of QU)if(at(r+y,c+x)===6*by)return true;
 for(const[D,p]of[[BI,3],[RO,4]])for(const[y,x]of D){let a=r+y,d=c+x;while(a>=0&&a<8&&d>=0&&d<8){const v=b[a*8+d];if(v){if(v===p*by||v===5*by)return true;break}a+=y;d+=x}}return false}
function cmk(P,m){const b=[...P.b],[f,t,q]=m,v=b[f],a=Math.abs(v);let{c}=P;const cap=b[t];b[t]=q?q*P.w:v;b[f]=0;let e=-1;
 if(a===1){if(t===P.e)b[t+8*P.w]=0;if(Math.abs(t-f)===16)e=(f+t)/2}
 if(a===6&&Math.abs(t-f)===2){if(t>f){b[t-1]=b[t+1];b[t+1]=0}else{b[t+1]=b[t-2];b[t-2]=0}}
 for(const[i,k]of[[60,3],[4,12],[63,1],[56,2],[7,4],[0,8]])if(f===i||t===i)c&=~k;return{b,w:-P.w,c,e,h:a===1||cap?0:P.h+1}}
function cgen(P,capOnly){const{b,w}=P,o=[];for(let i=0;i<64;i++){const v=b[i]*w;if(v<=0)continue;const r=i>>3,c=i&7;
  if(v===1){const add=t=>{if(t>>3===0||t>>3===7)for(const q of capOnly?[5]:[5,4,3,2])o.push([i,t,q]);else o.push([i,t])};const t=i-8*w;if(!capOnly||t>>3===0||t>>3===7)if(t>=0&&t<64&&!b[t]){add(t);if(!capOnly&&r===(w>0?6:1)&&!b[t-8*w])o.push([i,t-8*w])}for(const d of[-1,1])if(c+d>=0&&c+d<8){const u=t+d;if(b[u]*w<0||u===P.e)add(u)}continue}
  const D=v===2?KN:v===3?BI:v===4?RO:QU;for(const[y,x]of D){let a=r+y,d=c+x;while(a>=0&&a<8&&d>=0&&d<8){const u=a*8+d;if(b[u]*w>0)break;if(!capOnly||b[u])o.push([i,u]);if(b[u]||v===2||v===6)break;a+=y;d+=x}}
  if(v===6&&!capOnly){const k=w>0?60:4,K=w>0?1:4,L=w>0?2:8;if(i===k){if(P.c&K&&!b[k+1]&&!b[k+2]&&!catt(b,k,-w)&&!catt(b,k+1,-w))o.push([k,k+2]);if(P.c&L&&!b[k-1]&&!b[k-2]&&!b[k-3]&&!catt(b,k,-w)&&!catt(b,k-1,-w))o.push([k,k-2])}}}return o}
const cking=(b,w)=>b.indexOf(6*w), cleg=(P,q)=>cgen(P,q).filter(m=>{const n=cmk(P,m);return!catt(n.b,cking(n.b,P.w),-P.w)}), cchk=P=>catt(P.b,cking(P.b,P.w),-P.w);
const CV=[0,100,320,330,500,900,0];
function cev(P){let v=0,n=0;for(let i=0;i<64;i++){const x=P.b[i];if(!x)continue;const w=x>0?1:-1,a=Math.abs(x),r=w>0?7-(i>>3):i>>3,c=i&7,ce=3.500-Math.max(Math.abs(c-3.500),Math.abs((i>>3)-3.500));if(a>1&&a<6)n++;v+=w*(CV[a]+(a===1?r*7+(c>2&&c<5?r*4:0)+(r===6?60:0):a===2?ce*11-(r===0?8:0):a===3?ce*6-(r===0?10:0):a===4?(r===6?18:0):a===5?ce*2:0))}
 for(const w of[1,-1]){const k=cking(P.b,w),r=w>0?7-(k>>3):k>>3,c=k&7;v+=w*(n>6?(r===0?12:-r*18)+(c>5||c<3?22:0):-Math.max(Math.abs(c-3.500),Math.abs(r-3.500))*9)}return v*P.w}
EX.scacchi={
 key:P=>P.b.join()+P.w+P.c+P.e,
 deal({S,H}){const P=c0();H.rp={[this.key(P)]:1};S.z={P,l:[],wh:S.turn,ck:0}},
 act({S,H},s,a){const z=S.z,P=z.P;if(a.t==='resign'){z.win=1-s;S.msg=nameOf(S,s)+' abbandona';S.turn=-1;S.w=2000;return true}
  if(a.t!=='mv'||!Array.isArray(a.m))return false;const m=cleg(P).find(q=>q[0]===a.m[0]&&q[1]===a.m[1]&&(q[2]||0)===(a.m[2]||0));if(!m)return false;
  const N=cmk(P,m);z.P=N;z.l=[m[0],m[1]];const k=this.key(N);H.rp[k]=(H.rp[k]||0)+1;const mv=cleg(N).length,ck=cchk(N);z.ck=ck?1:0;S.msg=ck?'Scacco!':'';let end=null;
  if(!mv){end=ck?s:-1;S.msg=ck?'Scacco matto! Vince '+nameOf(S,s):'Stallo: è patta'}else if(H.rp[k]>2){end=-1;S.msg='Tre volte la stessa posizione: è patta'}else if(N.h>=100){end=-1;S.msg='50 mosse senza prese: è patta'}else{const r=N.b.filter(x=>x&&Math.abs(x)!==6).map(Math.abs);if(!r.length||r.length===1&&(r[0]===2||r[0]===3)){end=-1;S.msg='Pezzi insufficienti: è patta'}}
  if(end!=null){z.win=end;S.turn=-1;S.w=3200}else S.turn=1-s;return true},
 adv(Q){const S=Q.S,w=S.z.win;done(Q,[],[[],[]],[0,1].map(i=>i===w?1:0),w<0?'Patta: non segna nessuno.':'')},
 bot({S},s){const P0=S.z.P,end=Date.now()+(S.lv?450:80),ord=(P,M)=>M.map(m=>[m,(P.b[m[1]]?10*CV[Math.abs(P.b[m[1]])]-CV[Math.abs(P.b[m[0]])]:0)+(m[2]?800:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);let stop=false,cnt=0;
  const qs=(P,al,be,d)=>{const e=cev(P);if(e>=be||d<-4)return e;al=Math.max(al,e);for(const m of ord(P,cgen(P,true))){const N=cmk(P,m);if(catt(N.b,cking(N.b,P.w),-P.w))continue;const v=-qs(N,-be,-al,d-1);if(v>=be)return v;al=Math.max(al,v)}return al};
  const go=(P,d,al,be)=>{if((++cnt&255)===0&&Date.now()>end)stop=true;if(stop)return 0;if(d<=0)return qs(P,al,be,0);let any=false;for(const m of ord(P,cgen(P))){const N=cmk(P,m);if(catt(N.b,cking(N.b,P.w),-P.w))continue;any=true;const v=-go(N,d-1,-be,-al);if(stop)return 0;if(v>=be)return v;al=Math.max(al,v)}if(!any)return cchk(P)?-90000-d:0;return al};
  let M=ord(P0,shuffle(cleg(P0))),best=M[0];for(let d=S.lv?1:0;d<=(S.lv?5:1);d++){let al=-1e9,b=null;for(const m of[best,...M.filter(x=>x!==best)]){const N=cmk(P0,m);let v=-go(N,d,-1e9,-al);if(stop)break;if((S.lv?0:rnd(4)===0))v-=60;if(v>al){al=v;b=m}}if(b)best=b;if(stop)break}
  return{t:'mv',m:best}}};
