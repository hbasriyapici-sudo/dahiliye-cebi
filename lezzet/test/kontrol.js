// Veri bütünlüğü denetimi:  node lezzet/test/kontrol.js
const fs=require('fs'),path=require('path'),vm=require('vm'),kok=path.join(__dirname,'..'),oku=f=>fs.readFileSync(path.join(kok,f),'utf8');
const c=vm.createContext({});vm.runInContext(oku('js/veri.js')+';globalThis.D={SEMT,LEZ,ROTA,BALIK,TUR}',c);
const{SEMT,LEZ,ROTA,BALIK,TUR}=c.D,hata=[],H=x=>hata.push(x),ad=new Map,bilinen=/^(k|e|v|h|g|a|r|m1|m2|bib|t1[6-9]\d\d|t20\d\d)$/;
for(const s of SEMT){if(!/^[a-z0-9-]+$/.test(s.id))H('semt kimliği: '+s.id);if(!'ad'.includes(s.yaka))H('yaka: '+s.id);
 if(s.lat<40.7||s.lat>41.4||s.lon<28.5||s.lon>29.9)H('konum: '+s.id);if(!s.m.some(m=>m.F.includes('e')))H('ilk öneri yok: '+s.id);
 for(const m of s.m){const k=s.id+'/'+m.a;if(ad.has(m.a))H('yinelenen ad: '+k);ad.set(m.a,m);for(const t of m.t)if(!TUR[t])H(k+' tür: '+t);
  if(!(m.b>=1&&m.b<=4))H(k+' bütçe');if(!m.n)H(k+' ne yenir boş');for(const f of m.F)if(!bilinen.test(f))H(k+' işaret: '+f);
  if(m.F.some(f=>/^(m[12]|bib)$/.test(f))&&!m.F.includes('k'))H(k+': Michelin var ama k yok')}}
for(const t in TUR)if(![...ad.values()].some(m=>m.t[0]==t))H('türde mekân yok: '+t);
for(const[a,,,m]of LEZ)for(const x of m)if(!ad.has(x))H(`lezzet ${a}: ${x} yok`);
for(const r of ROTA){if(r[5].length<3||r[5].length>11)H('durak sayısı: '+r[0]);for(const[x]of r[5])if(!ad.has(x))H(`rota ${r[0]}: ${x} yok`)}
for(const[a,d]of BALIK)if(!/^[012]{12}$/.test(d))H('balık takvimi: '+a);
const M=[...ad.values()],say=f=>M.filter(m=>m.F.includes(f)).length;
// 2027 seçkisi: İstanbul'da 1 iki yıldızlı, 9 bir yıldızlı, 15 Bib Gourmand
for(const[f,n]of[['m2',1],['m1',9],['bib',15]])if(say(f)!=n)H(`${f}: beklenen ${n}, bulunan ${say(f)}`);
const html=oku('index.html'),sw=oku('sw.js');for(const[,f]of html.matchAll(/src="(js\/[\w-]+\.js)"/g))if(!sw.includes(f))H('sw.js önbelleğinde yok: '+f);
console.log(`${SEMT.length} semt, ${M.length} mekân (${M.length-say('k')} teyit bekliyor), ${LEZ.length} lezzet, ${ROTA.length} rota`);
if(hata.length){console.error(hata.length+' sorun:\n- '+hata.join('\n- '));process.exit(1)}console.log('Tüm denetimler geçti.');
