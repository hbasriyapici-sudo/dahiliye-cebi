// İçerik bütünlüğü ve formül denetimi:  node gastro/test/kontrol.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const kok=path.join(__dirname,'..'),html=fs.readFileSync(path.join(kok,'index.html'),'utf8');
const js=[...html.matchAll(/src="(js\/[\w-]+\.js)"/g)].map(m=>m[1]).filter(f=>!f.endsWith('app.js'));
const ctx=vm.createContext({console,document:{querySelector:()=>null},localStorage:{getItem:()=>null,setItem(){}}});
vm.runInContext(js.map(f=>fs.readFileSync(path.join(kok,f),'utf8')).join('\n;\n')+'\n;globalThis.D={DOC,PROTO,CALC,CN,NEED}',ctx);
const{DOC,PROTO,CALC,CN}=ctx.D,hata=[],H=x=>hata.push(x);
const hepsi=[...DOC,...PROTO,...CALC],id=new Set;
for(const x of hepsi){if(id.has(x.id))H('yinelenen id: '+x.id);id.add(x.id);if(!CN[x.c])H('bilinmeyen yandal: '+x.id+' → '+x.c);if(!x.ref)H('kaynak yok: '+x.id)}
// bağlantılar
const bak=(kim,s)=>{for(const m of kim.match(/^[knavgp]-/)?String(s).matchAll(/\[\[([^\]|]+)/g):[])if(!id.has(m[1]))H(`${kim}: [[${m[1]}]] yok`);for(const m of String(s).matchAll(/href=\\?["']#([^"'\\]+)/g))if(!id.has(m[1]))H(`${kim}: #${m[1]} yok`)};
for(const d of DOC){bak(d.id,d._s||d._b);if((d._s||'').split('**').length%2==0&&d._s)H('kapanmamış ** : '+d.id);if(!d.O)H('özet yok: '+d.id);if(!d.K.length)H('kritik nokta yok: '+d.id);if('kgn'.includes(d.k)&&!d.W.length)H('neden/nasıl yok: '+d.id);
 if(!d.B)continue;
 for(const b of d.B)for(const y of b.x)if(y.t){if(y.t.length<2)H('tek satırlık tablo: '+d.id+' '+b.h);for(const r of y.t)if(r.length!=y.t[0].length)H(`${d.id} / ${b.h}: sütun sayısı ${r.length}≠${y.t[0].length} → ${r.join(' | ')}`)}
 if((d._b.match(/\*\*/g)||[]).length%2)H('kapanmamış ** : '+d.id)}
// algoritmalar: her dal var olan bir adıma gider, her adım ulaşılabilir, döngü yok, uçlarda yapılacak yazar
for(const d of DOC.filter(d=>d.k=='a')){const by={};for(const n of d.N){if(by[n.ad])H(d.id+': yinelenen adım '+n.ad);by[n.ad]=n}
 const gor=new Set,gez=(a,y)=>{const n=by[a];if(!n){H(`${d.id}: @${a} yok (${y.at(-1)})`);return}if(y.includes(a)){H(d.id+': döngü '+y.join('>')+'>'+a);return}gor.add(a);if(!n.o.length&&(!n.lv||!n.x.length))H(`${d.id} @${a}: uçta renk veya madde yok`);if(n.o.length==1)H(`${d.id} @${a}: tek seçenek`);for(const o of n.o)gez(o[1],[...y,a])};
 gez(d.N[0].ad,[]);for(const n of d.N)if(!gor.has(n.ad))H(`${d.id}: @${n.ad} ulaşılamıyor`);for(const n of d.N)if(n.lv&&!['hi','mid','ok'].includes(n.lv))H(`${d.id} @${n.ad}: renk ${n.lv}`)}
for(const d of DOC.filter(d=>d.k=='v')){if(d.Q.length<3)H(d.id+': 3’ten az soru');for(const q of d.Q){if(q.o.filter(o=>o.d).length!=1)H(`${d.id}: “${q.h}” doğru sayısı 1 değil`);if(q.o.length<3||q.o.some(o=>!o.n))H(`${d.id}: “${q.h}” seçenek/gerekçe eksik`)}
 const s=d.Q.map(q=>q.o.findIndex(o=>o.d));if(new Set(s).size==1)H(d.id+': doğru yanıt hep aynı sırada')}
for(const p of PROTO){const j=JSON.stringify(p);bak(p.id,p._s);if((p._s.match(/\*\*/g)||[]).length%2)H('kapanmamış ** : '+p.id);if(p.S.length<2||p.S.some(s=>!s[2].length))H('boş veya eksik basamak: '+p.id);if(!p.K.length||!p.W.length)H('kritik nokta veya neden yok: '+p.id)}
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
es('ALBI','albi',{b:1,a:4},-2.59,.01);es('R faktörü','rfaktor',{alt:400,au:40,alp:120,pu:120},10,.01);
es('CLIF-C ACLF','clif',{age:56,w:12,bil:13.5,cr:2.3,inr:2.1,rrt:0,he:2,ci:1,re:1},54.4,.5);
es('Ozmolar açık','ozmolar',{na:40,k:60},90);es('HVPG','hvpg',{w:27,f:9},18);es('NAK 70 kg','nak',{kg:70},21,.01);
es('PAGE-B','page-b',{a:65,x:1,p:90},23);es('FIB-4','fib4',{age:60,ast:50,alt:25,plt:100},6,.01);es('Albümin 8 L','albumin',{i:0,v:8},64);
const met=(ad,id,ust,bek)=>{const g=calis(C[id],ust);const x=g.v+(g.u?' '+g.u:'');if(x!==bek)H(`${ad}: beklenen “${bek}”, bulunan “${x}”`)};
// ESGE 2020 polipektomi izlemi
const P0={a:0,b:0,h:0,s:0,p:0,t:1,q:0};
met('4 küçük adenom','polip-aralik',{...P0,a:4},'İzlem yok');met('program yok','polip-aralik',{...P0,a:4,t:0},'10 yıl');met('5 adenom','polip-aralik',{...P0,a:5},'3 yıl');met('≥10 mm','polip-aralik',{...P0,a:1,b:1},'3 yıl');met('parçalı ≥20 mm','polip-aralik',{...P0,a:1,b:1,p:1},'3–6 ay');
// BSG/ESGE 2021 antitrombotik
met('DOAK yüksek risk','ilac-kes',{i:'x',r:1,t:0,c:80},'3 gün önce');met('Dabigatran CrCl 40','ilac-kes',{i:'d',r:1,t:0,c:40},'5 gün önce');met('DOAK düşük risk','ilac-kes',{i:'x',r:0,t:0,c:80},'O sabah alma');met('P2Y12','ilac-kes',{i:'p',r:1,t:0,c:80},'7 gün önce');met('Varfarin','ilac-kes',{i:'v',r:1,t:0,c:80},'5 gün önce');met('Aspirin','ilac-kes',{i:'a',r:1,t:0,c:80},'Kesme');
// ESGE 2023 Barrett
met('Barrett 2 cm','barrett-aralik',{m:2,a:60,d:0,e:0},'5 yıl');met('Barrett 5 cm','barrett-aralik',{m:5,a:60,d:0,e:0},'3 yıl');met('Barrett 12 cm','barrett-aralik',{m:12,a:60,d:0,e:0},'Merkez');met('Barrett 0,5 cm','barrett-aralik',{m:.5,a:60,d:0,e:0},'İzlem yok');
// Baveno VII
met('CSPH var','kaph',{l:26,p:200,ob:0},'CSPH var');met('CSPH yok','kaph',{l:14,p:160,ob:0},'CSPH yok');met('obez MASLD','kaph',{l:26,p:200,ob:1},'Gri bölge');
met('Milan 3×3','milan',{k:3,b:3,t:8,a:20,v:0},'Milan içi');met('Milan 4 nodül','milan',{k:4,b:2,t:7,a:20,v:0},'Milan dışı');met('NET G2','net-derece',{k:2,m:5,d:0},'NET G2');met('NET G3','net-derece',{k:30,m:5,d:0},'NET G3');
// kılavuz kartları
for(const d of DOC.filter(d=>d.k=='g')){if(!'tosiky'.includes(d.dr))H(d.id+': doğrulama durumu '+d.dr);if(d.doi&&!/^10\.\d{4,}\/\S+$/.test(d.doi))H(d.id+': DOI '+d.doi);if(!d.doi&&d.dr!='y')H(d.id+': DOI yok');if(!d.kurum||!d.yil)H(d.id+': kurum/yıl')}
for(const k of Object.keys(CN))for(const t of 'kn')if(t=='k'&&!DOC.some(d=>d.c==k&&d.k==t))H(k+': konu yok');
console.log(`${DOC.filter(d=>d.k=='k').length} konu, ${DOC.filter(d=>d.k=='a').length} algoritma, ${DOC.filter(d=>d.k=='v').length} vaka, ${PROTO.length} protokol, ${CALC.length} hesaplayıcı, ${DOC.filter(d=>d.k=='n').length} sınıflama/tablo, ${DOC.filter(d=>d.k=='g').length} kılavuz kartı`);
if(hata.length){console.error(hata.length+' sorun:\n- '+hata.join('\n- '));process.exit(1)}console.log('Tüm denetimler geçti.');
