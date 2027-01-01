// İçerik bütünlüğü ve formül denetimi:  node test/kontrol.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const kok=path.join(__dirname,'..'),html=fs.readFileSync(path.join(kok,'index.html'),'utf8');
const js=[...html.matchAll(/src="(js\/[\w-]+\.js)"/g)].map(m=>m[1]).filter(f=>!f.endsWith('app.js'));
const ctx=vm.createContext({console,document:{querySelector:()=>null},localStorage:{getItem:()=>null,setItem(){}}});
vm.runInContext(js.map(f=>fs.readFileSync(path.join(kok,f),'utf8')).join('\n;\n')+'\n;globalThis.D={DOC,PROTO,CALC,CN,NEED}',ctx);
const{DOC,PROTO,CALC,CN}=ctx.D,hata=[],H=x=>hata.push(x);
const hepsi=[...DOC,...PROTO,...CALC],id=new Set;
for(const x of hepsi){if(id.has(x.id))H('yinelenen id: '+x.id);id.add(x.id);if(!CN[x.c])H('bilinmeyen yandal: '+x.id+' → '+x.c);if(!x.ref)H('kaynak yok: '+x.id)}
// bağlantılar
const bak=(kim,s)=>{for(const m of kim.match(/^[knav]-/)?String(s).matchAll(/\[\[([^\]|]+)/g):[])if(!id.has(m[1]))H(`${kim}: [[${m[1]}]] yok`);for(const m of String(s).matchAll(/href=\\?["']#([^"'\\]+)/g))if(!id.has(m[1]))H(`${kim}: #${m[1]} yok`)};
for(const d of DOC){bak(d.id,d._s||d._b);if((d._s||'').split('**').length%2==0&&d._s)H('kapanmamış ** : '+d.id);if(!d.O)H('özet yok: '+d.id);if(!d.K.length)H('kritik nokta yok: '+d.id);if(d.k=='k'&&!d.W.length)H('neden/nasıl yok: '+d.id);
 if(!d.B)continue;
 for(const b of d.B)for(const y of b.x)if(y.t){if(y.t.length<2)H('tek satırlık tablo: '+d.id+' '+b.h);for(const r of y.t)if(r.length!=y.t[0].length)H(`${d.id} / ${b.h}: sütun sayısı ${r.length}≠${y.t[0].length} → ${r.join(' | ')}`)}
 if((d._b.match(/\*\*/g)||[]).length%2)H('kapanmamış ** : '+d.id)}
// algoritmalar: her dal var olan bir adıma gider, her adım ulaşılabilir, döngü yok, uçlarda yapılacak yazar
for(const d of DOC.filter(d=>d.k=='a')){const by={};for(const n of d.N){if(by[n.ad])H(d.id+': yinelenen adım '+n.ad);by[n.ad]=n}
 const gor=new Set,gez=(a,y)=>{const n=by[a];if(!n){H(`${d.id}: @${a} yok (${y.at(-1)})`);return}if(y.includes(a)){H(d.id+': döngü '+y.join('>')+'>'+a);return}gor.add(a);if(!n.o.length&&(!n.lv||!n.x.length))H(`${d.id} @${a}: uçta renk veya madde yok`);if(n.o.length==1)H(`${d.id} @${a}: tek seçenek`);for(const o of n.o)gez(o[1],[...y,a])};
 gez(d.N[0].ad,[]);for(const n of d.N)if(!gor.has(n.ad))H(`${d.id}: @${n.ad} ulaşılamıyor`);for(const n of d.N)if(n.lv&&!['hi','mid','ok'].includes(n.lv))H(`${d.id} @${n.ad}: renk ${n.lv}`)}
for(const d of DOC.filter(d=>d.k=='v')){if(d.Q.length<3)H(d.id+': 3’ten az soru');for(const q of d.Q){if(q.o.filter(o=>o.d).length!=1)H(`${d.id}: “${q.h}” doğru sayısı 1 değil`);if(q.o.length<3||q.o.some(o=>!o.n))H(`${d.id}: “${q.h}” seçenek/gerekçe eksik`)}
 const s=d.Q.map(q=>q.o.findIndex(o=>o.d));if(new Set(s).size==1)H(d.id+': doğru yanıt hep aynı sırada')}
for(const p of PROTO){const j=JSON.stringify(p);bak(p.id,j);if(/\[\[[a-z]/.test(j))H(p.id+': çözülmemiş [[ ]]');if(!p.S.length)H('basamak yok: '+p.id)}
for(const c of CALC)bak(c.id,c.f.toString());
for(const f of html.matchAll(/src="(js\/[\w-]+\.js)"/g))if(!fs.readFileSync(path.join(kok,'sw.js'),'utf8').includes(f[1]))H('sw.js önbelleğinde yok: '+f[1]);
// hesaplayıcılar
const calis=(T,ust={})=>{const v={};let S=0;for(const f of T.F){let x=f.t=='n'?f.d:f.t=='s'?f.o[f.d][1]:f.d?f.p:0;if(f.id in ust)x=ust[f.id];v[f.id]=x;if(f.t!='n'&&!f.x&&typeof x=='number')S+=x}return T.f(v,S)};
const C=Object.fromEntries(CALC.map(c=>[c.id,c]));
for(const c of CALC){const ids=c.F.map(f=>f.id);if(new Set(ids).size!=ids.length)H('yinelenen alan: '+c.id);
 let R;try{R=calis(c)}catch(e){H(c.id+': '+e.message);continue}
 if(R.v==='—'||/NaN|undefined|Infinity/.test(JSON.stringify(R)))H(c.id+' varsayılanla sonuç vermiyor: '+JSON.stringify(R).slice(0,160));
 for(const f of c.F)if(f.t=='s')f.o.forEach(o=>{const r=calis(c,{[f.id]:o[1]});if(/NaN|undefined/.test(JSON.stringify(r)))H(`${c.id} ${f.id}=${o[0]}: ${JSON.stringify(r).slice(0,120)}`)});
 const bos=Object.fromEntries(c.F.filter(f=>f.t=='n').map(f=>[f.id,NaN]));try{if(/NaN|undefined/.test(JSON.stringify(calis(c,bos))))H(c.id+' boş alanlarda NaN')}catch(e){H(c.id+' boş alanlarda hata: '+e.message)}}
// bilinen değerler
const say=x=>parseFloat(String(x).replace(/\./g,'').replace(',','.').replace('−','-'));
const es=(ad,id,ust,bek,tol=.06,al=R=>R.v)=>{const g=say(al(calis(C[id],ust)));if(!(Math.abs(g-bek)<=tol))H(`${ad}: beklenen ${bek}, bulunan ${g}`)};
const sat=i=>R=>String(R.rows[i][1]).replace(/^[^\d−-]+/,'');
// SCORE2 makalesindeki örnek: 50 yaş, sigara, SKB 140, TK 5,5, HDL 1,3
const ex={age:50,sbp:140,tc:5.5*38.67,hdl:1.3*38.67,smk:1};
es('SCORE2 erkek düşük','score2',{...ex,sex:0,reg:'d'},5.9);es('SCORE2 erkek çok yüksek','score2',{...ex,sex:0,reg:'c'},14);
es('SCORE2 kadın düşük','score2',{...ex,sex:1,reg:'d'},4.2);es('SCORE2 kadın çok yüksek','score2',{...ex,sex:1,reg:'c'},13.7);
es('eAG %7','hba1c',{a:7},154,.6);es('Kt/V','ktv',{a:100,b:30,t:4,uf:3,w:70},1.44,.02);
es('Calvert','calvert',{auc:5,age:60,kg:72,cr:1,sex:0},525,1);es('A–a oda havası','aa',{fi:21,po:95,pc:40,pb:760},5,1);
es('ALBI','albi',{b:1,a:4},-2.59,.01);es('R faktörü','rfaktor',{alt:400,au:40,alp:120,pu:120},10,.01);
es('Fenitoin','fenitoin',{c:10,a:2,r:0},20,.01);es('Nomogram 8. saat','parasetamol',{t:8,c:80},75,.1);es('Nomogram 4. saat','parasetamol',{t:4,c:80},150,.1);
es('RSBI','rsbi',{r:30,v:300},100,.1);es('ROX','rox',{s:90,f:50,r:30},6,.01);es('Morfin IV→PO','opioid',{a:3,d:20,z:1,r:1},60,.1);
es('CLIF-C ACLF','clif',{age:56,w:12,bil:13.5,cr:2.3,inr:2.1,rrt:0,he:2,ci:1,re:1},54.4,.5);es('Sampson','ldl',{tc:200,hdl:50,tg:150},122,2);
es('DAS28-CRP','das28',{t:4,s:4,c:10,g:50},.56*2+.28*2+.36*Math.log(11)+.7+.96,.01);es('Glukoz SI','birim',{v:180},9.99,.02);
console.log(`${DOC.filter(d=>d.k=='k').length} konu, ${DOC.filter(d=>d.k=='a').length} algoritma, ${DOC.filter(d=>d.k=='v').length} vaka, ${PROTO.length} protokol, ${CALC.length} hesaplayıcı, ${DOC.filter(d=>d.k=='n').length} bilgi notu`);
if(hata.length){console.error(hata.length+' sorun:\n- '+hata.join('\n- '));process.exit(1)}console.log('Tüm denetimler geçti.');
