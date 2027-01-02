// İçerik bütünlüğü:  node istanbul/test/kontrol.js
const fs=require('fs'),path=require('path'),vm=require('vm'),kok=path.join(__dirname,'..'),oku=f=>fs.readFileSync(path.join(kok,f),'utf8');
const ctx=vm.createContext({});vm.runInContext(oku('js/veri.js')+';globalThis.D={ETK,ROTA,MEVSIM,OZEL,TUR,YAKA}',ctx);
const{ETK,ROTA,MEVSIM,OZEL,TUR,YAKA}=ctx.D,hata=[],H=x=>hata.push(x),id=new Set;
for(const e of ETK){if(id.has(e.id))H('yinelenen id: '+e.id);id.add(e.id);
 if(!/^[a-z0-9-]+$/.test(e.id))H('id biçimi: '+e.id);if(!TUR[e.tur])H('tür: '+e.id);if(!YAKA[e.yaka])H('yaka: '+e.id);
 for(const k of'sea')if(!(e.kim[k]>=0&&e.kim[k]<=3))H('uygunluk: '+e.id);if(!/^[gba]+$/.test(e.vakit)||!'aki'.includes(e.ic)||![1,2,3].includes(e.tempo)||![0,1,2,3].includes(e.but)||!(e.dk>=30))H('alan değeri: '+e.id);
 for(const k of['oz','s','a'])if(!e[k])H(k+' yok: '+e.id);if(!(e.yap?.length>=2)||!e.ip?.length)H('adım veya ipucu yok: '+e.id);
 if(e.k&&!(e.k[0]>40&&e.k[0]<42&&e.k[1]>26&&e.k[1]<31))H('konum: '+e.id);for(const k of['ay','iyi'])for(const a of e[k]||[])if(a<1||a>12)H('ay: '+e.id);for(const k of['kap','gun'])for(const g of e[k]||[])if(g<0||g>6)H('gün: '+e.id)}
for(const r of ROTA){if(!/^\d\d:\d\d$/.test(r.bas))H('saat: '+r.id);for(const d of r.dur){if(d[0]&&!id.has(d[0]))H(r.id+' → '+d[0]);if(!d[1]||!(d[2]>0)||!(d[3]>=0))H('durak: '+r.id+' '+d[1])}
 const g=[0,1,2,3,4,5,6].filter(g=>(!r.gun||r.gun.includes(g))&&r.dur.every(d=>!d[0]||!ETK.find(e=>e.id==d[0]).kap?.includes(g)));if(!g.length)H('hiçbir gün uygun değil: '+r.id)}
if(MEVSIM.length!=12)H('12 ay yok');MEVSIM.forEach((m,i)=>m[1].forEach(x=>{if(!id.has(x))H('takvim → '+x);else{const e=ETK.find(e=>e.id==x);if(e.ay&&!e.ay.includes(i+1))H(`takvim ${i+1}. ay mevsim dışı: ${x}`)}}));
for(const o of OZEL)if(!(o[0]<=o[1]))H('özel gün: '+o[2]);
for(const m of oku('index.html').matchAll(/src="(js\/[\w-]+\.js)"/g))if(!oku('sw.js').includes(m[1]))H('sw.js önbelleğinde yok: '+m[1]);
console.log(hata.length?hata.join('\n'):`Sorun yok: ${ETK.length} etkinlik, ${ROTA.length} rota.`);process.exit(hata.length?1:0);
