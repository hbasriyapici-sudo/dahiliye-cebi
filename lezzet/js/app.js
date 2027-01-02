{
const $=(s,e=document)=>e.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nor=s=>String(s).toLocaleLowerCase('tr').replace(/[ıİ]/g,'i').normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/\s+/g,' ').trim();
const oku=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const cerceve=(()=>{try{return self.top!==self}catch(e){return true}})();
// Kimlik: semt ve addan üretilen sayı. Ad değişirse kişisel kayıt kopar, o yüzden adları değiştirmeyin.
const kimlik=s=>{let a=5381,b=52711;for(const c of s){const n=c.codePointAt(0);a=(a*33^n)>>>0;b=(b*31^n)>>>0}return String(a)+String(b)};
const SM=Object.fromEntries(SEMT.map(s=>[s.id,s])),HEP=SEMT.flatMap(s=>s.m),BYAD={},BYID={};
for(const m of HEP){const s=SM[m.semt];m.id=kimlik(m.semt+'|'+m.a);BYID[m.id]=m;BYAD[m.a]??=m;
 m.ara=nor([m.a,m.n,m.i,s.ad,s.ilce,...m.t.map(t=>TUR[t])].join(' '));
 const f=x=>m.F.includes(x);m.mi=f('m2')?'2 Michelin yıldızı':f('m1')?'1 Michelin yıldızı':f('bib')?'Bib Gourmand':'';
 m.yil=(m.F.find(x=>/^t\d{4}$/.test(x))||'').slice(1);m.puan=(f('e')?8:0)+(m.mi?3:0)+(f('k')?2:0)+(m.yil?1:0)}

/* Tabaklar: her tür kuşbakışı bir tabak */
const daire=(r,f,x=50,y=50)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,yer=(a,f)=>a.map(([x,y,r=0])=>f(x,y,r)).join('');
const tabak=(ic,rk='#fff',kn='#ecdcd6')=>daire(46,'#3b0c1233',52,53)+daire(46,rk)+`<circle cx="50" cy="50" r="35" fill="none" stroke="${kn}" stroke-width="2"/>`+ic;
const CIZ={
 esnaf:tabak(daire(31,'#c8401c')+daire(27,'#dd5a25')+yer([[40,38,20],[58,36,-30],[50,48,60],[35,53,-15],[64,52,10],[45,63,-40],[59,66,30]],(x,y,r)=>`<path d="M-7 1c0-6 14-6 14 0 0 5-4 5-7 3-3 2-7 2-7-3z" fill="#fff1cf" transform="translate(${x} ${y}) rotate(${r})"/>`)+'<path d="M49 28l7 5-5 4z" fill="#8fbf3a"/>'),
 kebap:tabak([32,46,60].map(y=>`<path d="M14 ${y+4}h72" stroke="#9a9a9a" stroke-width="2"/><rect x="25" y="${y-2}" width="48" height="11" rx="5.5" fill="#7a3416"/><path d="M33 ${y}v7M42 ${y}v7M51 ${y}v7M60 ${y}v7" stroke="#55210c" stroke-width="2"/>`).join('')+daire(5,'#d8331f',34,74)+daire(5,'#d8331f',46,76)+'<path d="M56 72q14-4 16 3-9 6-16-3z" fill="#4f8f2c"/>'),
 doner:tabak('<ellipse cx="50" cy="54" rx="31" ry="24" fill="#f6dfa8"/>'+yer([[38,42,-18],[56,40,12],[46,50,30],[64,52,-24],[34,57,8],[52,61,-10],[67,64,20],[42,68,-30]],(x,y,r)=>`<path d="M-10-3q10-5 20 0l-2 6q-8-4-16 0z" fill="#9b4a1f" stroke="#6b2c0e" stroke-width="1" transform="translate(${x} ${y}) rotate(${r})"/>`)+daire(5,'#d8331f',70,38)),
 lahmacun:tabak(daire(34,'#e2a75a')+daire(29,'#c23a1c')+yer([[40,38],[58,35],[50,50],[36,56],[64,55],[47,67],[60,68],[52,28],[30,46]],(x,y)=>daire(2.4,'#5d1a0c',x,y))+yer([[45,44],[61,46],[42,62],[55,59],[68,42]],(x,y)=>`<path d="M${x} ${y}l5-3 1 5z" fill="#63a03a"/>`)+'<path d="M58 80a15 15 0 0 1 24-16z" fill="#ffd83d" stroke="#fff4b8" stroke-width="2"/>'),
 balik:tabak('<path d="M16 50q18-20 46-13 12 3 15 10l9-10q3 13 0 26l-9-10q-3 7-15 10-28 7-46-13z" fill="#6f95a8"/><path d="M16 50q18 17 46 13 12-3 15-10-30 5-61-3z" fill="#c9dce2"/><circle cx="28" cy="47" r="2.6" fill="#15242b"/><path d="M38 41q5 9 0 19M48 42l6 5M52 50l6 5M60 42l6 5" stroke="#44697b" stroke-width="2" fill="none"/>'+daire(7,'#ffd83d',46,76)+daire(4.6,'#fff0a0',46,76)),
 meyhane:tabak('')+daire(15,'#fff',34,36)+daire(12,'#a64a7c',34,36)+daire(15,'#fff',66,38)+daire(12,'#f3ead0',66,38)+'<path d="M60 38h12M66 33v10" stroke="#6fa03c" stroke-width="2"/>'+daire(15,'#fff',36,67)+daire(12,'#d9481f',36,67)+daire(13,'#cfe3ec',67,67)+daire(10,'#f7fafb',67,67)+'<rect x="62" y="62" width="7" height="7" rx="1.5" fill="#dcebf2" stroke="#b6d1de"/>',
 firin:tabak('<circle cx="50" cy="50" r="24" fill="none" stroke="#a85716" stroke-width="15"/><circle cx="50" cy="50" r="24" fill="none" stroke="#c9742a" stroke-width="9" stroke-dasharray="11 4"/>'+Array.from({length:22},(_,i)=>{const a=i*.571,r=i%3*4+20;return`<ellipse cx="${(50+r*Math.cos(a)).toFixed(1)}" cy="${(50+r*Math.sin(a)).toFixed(1)}" rx="2" ry="1.2" fill="#ffe9b8"/>`}).join('')),
 kahvalti:daire(44,'#3b0c1233',52,53)+'<rect x="0" y="45" width="100" height="10" rx="5" fill="#8a4a24"/>'+daire(39,'#b8692f')+daire(34,'#e9c48a')+'<path d="M24 46q4-22 24-18 26-4 28 18 4 22-22 26-30 4-30-26z" fill="#fff"/>'+daire(9,'#f7a81c',41,46)+daire(9,'#f7a81c',60,54)+daire(3,'#ffd978',38,43)+daire(3,'#ffd978',57,51),
 tatli:tabak(yer([[50,31],[35,46],[65,46],[50,61]],(x,y)=>`<path d="M${x} ${y-14}l14 14-14 14-14-14z" fill="#d98a25"/><path d="M${x-14} ${y}l14 14 14-14-14 5z" fill="#a85f11"/><ellipse cx="${x}" cy="${y-2}" rx="5" ry="3.6" fill="#79a829"/>`)),
 kahve:tabak(daire(24,'#1f6f9f')+daire(20,'#fff')+daire(17,'#4a2413')+'<path d="M37 47q6-9 14-4t12-2q3 12-8 16-13 2-18-10z" fill="#9a6337"/><path d="M73 47q11-3 10 4t-10 3" fill="none" stroke="#1f6f9f" stroke-width="4"/><rect x="26" y="71" width="9" height="9" rx="1.5" fill="#f2a5b8"/>','#fff','#1f6f9f'),
 sokak:tabak(yer([[35,38,-25],[62,35,20],[48,60,0],[70,62,40]],(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-15 2q3-15 17-13 14 2 13 13-15 12-30 0z" fill="#26304a"/><path d="M-11 2q4-9 13-8 9 1 9 8-11 7-22 0z" fill="#e9b25a"/><path d="M-5 0h3M1-2h3M0 3h3M6 1h2" stroke="#7a4512" stroke-width="2"/></g>`)+'<path d="M20 62a13 13 0 0 1 17 17z" fill="#ffd83d" stroke="#fff4b8" stroke-width="2"/>'),
 ozel:tabak('<path d="M28 58q14-26 42-22" stroke="#a52a4f" stroke-width="5" fill="none" stroke-linecap="round"/>'+daire(9,'#f1e3cf',45,50)+daire(5,'#e6502e',45,49)+daire(4,'#e6502e',60,46)+daire(3,'#5b8f2e',66,54)+daire(2.5,'#5b8f2e',35,60)+daire(2,'#a52a4f',56,62)+'<path d="M49 42q8-10 12-3-5 6-12 3z" fill="#5b8f2e"/>','#2f3b46','#55636f')};
const KISA={esnaf:'Lokanta',kebap:'Kebap',doner:'Döner',lahmacun:'Lahmacun, pide',balik:'Balık',meyhane:'Meyhane',firin:'Fırın, börek',kahvalti:'Kahvaltı',tatli:'Tatlı',kahve:'Kahve, çay',sokak:'Sokak',ozel:'Şef mutfağı'};
const ciz=t=>`<svg viewBox="0 0 100 100" aria-hidden="true">${CIZ[t]}</svg>`;
const IK={bin:'<path d="M5 3h10v14l-5-4-5 4z"/>',har:'<path d="M10 18s-6-6-6-10a6 6 0 0 1 12 0c0 4-6 10-6 10z"/><circle cx="10" cy="8" r="2"/>',yil:'<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.900l-5.600 3.100 1.300-6.200L3 9.500l6.300-.7z"/>'};
const ik=(k,v=20)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${IK[k]}</svg>`;

/* Kişisel liste: {id:{d:'git'|'gitti',p:puan,n:not,o:{a,s,t}(kendi eklediği),u:zaman,x:1 silindi}} */
let L=oku('ss:liste',{}),uzak=null;
const canli=()=>Object.entries(L).filter(([,v])=>!v.x),mesaj=(t,i)=>{clearTimeout(mesaj.z);$('#msj').textContent=t;mesaj.z=setTimeout(()=>$('#msj').textContent='',i||2600)};
const sira={};
const gonder=id=>{if(uzak)sira[id]=(sira[id]||Promise.resolve()).then(()=>uzak.doc(id).set(L[id])).catch(()=>mesaj('Bu cihazda kayıtlı, hesaba işlenemedi.'))};
const kaydet=(id,v)=>{L[id]={...L[id],...v,u:Date.now()};if(!L[id].x)delete L[id].x;yaz('ss:liste',L);gonder(id)};

const F={q:'',t:'',s:'',b:'',h:[],n:24,...oku('ss:suz',{})};F.q='';F.n=24;if(F.s&&F.s!='a'&&F.s!='d'&&!SM[F.s])F.s='';if(!TUR[F.t])F.t='';
const HAL={mi:'Michelin',v:'Manzaralı',h:'Hızlı öğün',g:'Gece geç saat',a:'Kalabalık masa',r:'Özel akşam'};
F.h=F.h.filter(h=>HAL[h]);
const uy=m=>(!F.t||m.t.includes(F.t))&&(!F.s||m.semt==F.s||SM[m.semt].yaka==F.s)&&(!F.b||m.b<=+F.b)&&F.h.every(h=>h=='mi'?m.mi:m.F.includes(h))&&nor(F.q).split(' ').every(k=>m.ara.includes(k));
const bul=()=>HEP.filter(uy).sort((a,b)=>(F.t?(b.t[0]==F.t)-(a.t[0]==F.t):0)||b.puan-a.puan||a.a.localeCompare(b.a,'tr'));
const hrt=m=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${m.a} ${SM[m.semt]?.ad.split(/,| ve /)[0]||m.semt||''} İstanbul`);
const btc=b=>`<span class="bt" title="Yaklaşık bütçe, 4 üzerinden ${b}">${'₺'.repeat(b)}</span>`;
const satir=(m,o={})=>{const v=L[m.id],on=v&&!v.x;return`<${o.el||'li'} class="mk" data-id="${m.id}">${ciz(m.t[0])}<h3>${E(m.a)}</h3>
<div class="mt">${o.semtsiz?'':E(SM[m.semt].ad)+' · '}${m.t.map(t=>TUR[t]).join(', ')} · ${btc(m.b)}${m.yil?` · ${m.yil}’den beri`:''}</div>
<div class="ne">${E(m.n)}</div>${m.i?`<div>${E(m.i)}</div>`:''}
<div>${m.mi||!m.F.includes('k')?`<div class="et">${m.mi?`<span class="mi">${m.mi}</span>`:''}${m.F.includes('k')?'':'<span class="ty">Teyit et</span>'}</div>`:''}
<div class="is"><a class="g" href="${hrt(m)}" target="_blank" rel="noopener">${ik('har')}Harita</a><button class="g" data-k="${m.id}" aria-pressed="${!!on}">${ik('bin')}<span>${on?'Listemde':'Listeme ekle'}</span></button></div></div></${o.el||'li'}>`};

/* ---------- Görünümler ---------- */
const ana=$('#ana');
const kesfet=()=>{ana.innerHTML=`<section class="ortu w"><h1 class="gz">İstanbul’da bugün ne yesek?</h1><div class="tabaklar" role="group" aria-label="Ne yemek istersiniz">${Object.keys(TUR).map(t=>`<button class="tb" data-t="${t}" aria-pressed="${F.t==t}">${ciz(t)}<span>${KISA[t]}</span></button>`).join('')}</div></section>
<section class="w"><div class="suz"><select id="fs" aria-label="Semt"><option value="">Bütün İstanbul</option><option value="a">Avrupa Yakası</option><option value="d">Anadolu Yakası</option>${[['a','Avrupa'],['d','Anadolu']].map(([y,ad])=>`<optgroup label="${ad}">${SEMT.filter(s=>s.yaka==y).map(s=>`<option value="${s.id}">${E(s.ad)}</option>`).join('')}</optgroup>`).join('')}</select>
<select id="fb" aria-label="Bütçe"><option value="">Her bütçe</option><option value="1">₺ ayaküstü</option><option value="2">₺₺ ve altı</option><option value="3">₺₺₺ ve altı</option></select><button class="g ana" id="sec">Bana bir yer seç</button></div>
<div class="cip" role="group" aria-label="Durum">${Object.entries(HAL).map(([k,v])=>`<button class="g" data-h="${k}" aria-pressed="${F.h.includes(k)}">${v}</button>`).join('')}</div>
<div id="secim"></div><div class="say" id="say"></div><ul class="liste" id="sonuc"></ul><div id="dh"></div></section>`;
 $('#fs').value=F.s;$('#fb').value=F.b;listele()};
const listele=()=>{const r=bul();yaz('ss:suz',{t:F.t,s:F.s,b:F.b,h:F.h});
 const dolu=F.t||F.s||F.b||F.h.length||F.q;
 $('#say').innerHTML=`<span><b>${r.length} mekân</b>${F.q?` “${E(F.q)}” için`:''}</span>${dolu?'<button class="duz" id="tem">Süzgeci temizle</button>':'<span>Semtlerin ilk önerileri üstte</span>'}`;
 $('#sonuc').innerHTML=r.slice(0,F.n).map(m=>satir(m)).join('');
 $('#dh').innerHTML=!r.length?`<div class="bos"><b>Bu süzgeçle mekân kalmadı.</b><p>Bütçeyi ya da semti genişletin.</p><a class="g" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([F.q,F.t&&KISA[F.t],SM[F.s]?.ad,'İstanbul'].filter(Boolean).join(' '))}">Google Haritalar’da ara</a></div>`:r.length>F.n?`<button class="g" id="dah">${Math.min(24,r.length-F.n)} mekân daha göster</button>`:''};
const suzdu=()=>{F.n=24;const s=$('#secim');if(s)s.innerHTML='';document.querySelectorAll('.tb').forEach(b=>b.ariaPressed=F.t==b.dataset.t);document.querySelectorAll('[data-h]').forEach(b=>b.ariaPressed=F.h.includes(b.dataset.h));$('#fs').value=F.s;$('#fb').value=F.b;listele()};
let sonSecim;
const sec=()=>{let r=bul();if(!r.length)return mesaj('Önce süzgeci genişletin.');if(r.length>1)r=r.filter(m=>m!=sonSecim);const gt=r.filter(m=>L[m.id]?.d!='gitti'||L[m.id]?.x);if(gt.length)r=gt;
 // semtin ilk önerileri iki kat şanslı
 const hv=r.flatMap(m=>m.puan>=8?[m,m]:[m]);sonSecim=hv[Math.floor(Math.random()*hv.length)];$('#secim').innerHTML=`<b>Bugünkü öneri</b>${satir(sonSecim,{el:'div'})}`;$('#sec').textContent='Başka bir yer seç'};

const semtler=()=>{const kol=y=>SEMT.filter(s=>s.yaka==y).map(s=>`<a href="#semt-${s.id}"><b>${E(s.ad)}<i>${s.m.length} mekân</i></b><span>${E(s.yenir)}</span></a>`).join('');
 ana.innerHTML=`${!cerceve&&'geolocation'in navigator?'<div class="w"><div id="yakin"><button class="g ana" id="kon">Bana en yakın semtler</button></div></div>':''}<div class="yk"><section class="av"><h2>Avrupa Yakası</h2>${kol('a')}</section><div class="su" aria-hidden="true"><span>Boğaz</span></div><section class="an"><h2>Anadolu Yakası</h2>${kol('d')}</section></div>`};
const konum=()=>{const k=$('#yakin');$('#kon').textContent='Konum alınıyor…';navigator.geolocation.getCurrentPosition(p=>{const r=Math.PI/180,{latitude:a,longitude:b}=p.coords,
 u=s=>{const x=(s.lon-b)*r*Math.cos((s.lat+a)/2*r),y=(s.lat-a)*r;return 6371*Math.hypot(x,y)};
 k.innerHTML='<b>Size en yakın:</b>'+SEMT.map(s=>[s,u(s)]).sort((x,y)=>x[1]-y[1]).slice(0,4).map(([s,d])=>`<a class="g" href="#semt-${s.id}">${E(s.ad)}, ${d<10?d.toFixed(1).replace('.',','):Math.round(d)} km</a>`).join('')},
 ()=>{$('#kon').textContent='Bana en yakın semtler';mesaj('Konum alınamadı. Tarayıcı iznini kontrol edin.')},{timeout:9000,maximumAge:3e5})};
const semt=s=>{const g={};for(const m of[...s.m].sort((a,b)=>b.puan-a.puan))(g[m.t[0]]??=[]).push(m);const e=s.m.filter(m=>m.F.includes('e')).slice(0,4),ro=ROTA.filter(r=>r[5].some(([a])=>BYAD[a]?.semt==s.id));
 ana.innerHTML=`<section class="bant w"><div><a href="#semtler">Bütün semtler</a><h1 style="padding-top:8px">${E(s.ad)}</h1><p>${E(s.tanim)}</p><p><span class="yn">Ne yenir:</span> ${E(s.yenir)}</p>${e.length>1?`<p><span class="yn">Az vaktiniz varsa:</span> ${e.map(m=>E(m.a)).join(', ')}</p>`:''}</div></section>
<section class="w bol"><div>${Object.keys(TUR).filter(t=>g[t]).map(t=>`<h2 class="grup">${TUR[t]}</h2><ul class="liste">${g[t].map(m=>satir(m,{semtsiz:1})).join('')}</ul>`).join('')}
${ro.length?`<h2 class="grup">Bu semtten geçen rotalar</h2><div class="suz">${ro.map(r=>`<a class="g" href="#rota-${r[0]}">${r[1]}</a>`).join('')}</div>`:''}
<h2 class="grup">Listede yoksa haritada arayın</h2><div class="suz">${['lokanta','fırın','kahveci','tatlıcı','kebapçı','balık'].map(x=>`<a class="g" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x+' '+s.ad.split(/,| ve /)[0]+' İstanbul')}">${x}</a>`).join('')}</div></div></section>`};

const AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
const lezzetler=()=>{const ay=new Date().getMonth(),en=BALIK.filter(b=>b[1][ay]=='2').map(b=>b[0].toLocaleLowerCase('tr'));
 ana.innerHTML=`<section class="w bol"><h1>Bu ay hangi balık?</h1><p style="padding-top:8px">${en.length?`Şimdi en lezzetli zamanı: <b>${en.join(', ')}</b>. `:''}15 Nisan ile 31 Ağustos arasında trol ve gırgır avı kapalıdır, seçenek azalır. Takvim yaklaşıktır.</p>
<div class="tk"><div><span></span>${AY.map((a,i)=>`<small class="${i==ay?'bu':''}" title="${a}"><span>${a[0]}</span></small>`).join('')}</div>${BALIK.map(([a,d])=>`<div><span>${a}</span>${[...d].map((x,i)=>`<i class="a${x}${i==ay?' bu':''}" title="${a}, ${AY[i]}: ${['zor bulunur','bulunur','en lezzetli dönem'][x]}"></i>`).join('')}</div>`).join('')}</div><p class="mt" style="padding-top:8px">En güçlü mavi en lezzetli dönem, soluk mavi bulunur, boş kutu zor bulunur.</p></section>
<section class="w"><h2>Hangi lezzet, nerede?</h2><div class="lz" style="margin-top:14px">${LEZ.map(([a,t,y,m,z])=>`<article id="l-${kimlik(a)}"><h3>${E(a)}</h3><p>${E(t)}</p><p><b>İyisi:</b> ${E(y)}</p><p class="z">${E(z)}</p><ul>${m.map(x=>BYAD[x]).map(x=>`<li><a href="${hrt(x)}" target="_blank" rel="noopener">${E(x.a)} <i>${E(SM[x.semt].ad)}</i></a></li>`).join('')}</ul></article>`).join('')}</div></section>`};
const rotalar=()=>{ana.innerHTML=`<section class="w bol"><h1>Aç karnına çıkılacak rotalar</h1><p style="padding-top:8px">Porsiyonları paylaşın, her durakta az yiyin. Durakların açık olduğunu çıkmadan kontrol edin.</p><div class="ro" style="margin-top:20px">${ROTA.map(([id,ad,su,ta,yu,du])=>{const y=du.map(([a])=>BYAD[a]),q=m=>encodeURIComponent(`${m.a} ${SM[m.semt].ad.split(/,| ve /)[0]} İstanbul`);
 // Google Haritalar toplu taşımada ara durak kabul etmez, o rotalar araçla açılır
 return`<article id="rota-${id}"><h2>${E(ad)}</h2><div class="mt">${E(su)}</div><p style="padding-top:4px">${E(ta)}</p><ol>${du.map(([a,n])=>`<li><b>${E(a)}</b>${E(n)}</li>`).join('')}</ol><a class="g ana" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=${q(y[0])}&destination=${q(y.at(-1))}&waypoints=${y.slice(1,-1).map(q).join('%7C')}&travelmode=${yu=='walking'?'walking':'driving'}">${ik('har').replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"')}Rotayı haritada aç</a></article>`}).join('')}</div></section>`};

const mek=(id,v)=>BYID[id]||(v.o?{id,a:v.o.a,semt:v.o.s,t:[TUR[v.o.t]?v.o.t:'esnaf'],ozelk:1}:null);
const listem=()=>{const r=canli().map(([id,v])=>[mek(id,v),v]).filter(([m])=>m).sort((a,b)=>b[1].u-a[1].u);
 const kart=([m,v])=>`<li class="mk" data-id="${m.id}">${ciz(m.t[0])}<h3>${E(m.a)}</h3><div class="mt">${E(SM[m.semt]?.ad||m.semt||'İstanbul')} · ${TUR[m.t[0]]}${m.ozelk?' · siz eklediniz':''}</div>${m.n?`<div class="ne">${E(m.n)}</div>`:''}
<div>${v.d=='gitti'?`<div class="pu" role="group" aria-label="Puan">${[1,2,3,4,5].map(i=>`<button data-p="${i}" class="${i<=(v.p||0)?'d':''}" aria-label="${i} yıldız" aria-pressed="${i==v.p}">${ik('yil',24)}</button>`).join('')}</div>`:''}<label>Not<textarea class="in" id="n${m.id}" data-n maxlength="600" placeholder="Ne yediniz, ne yemeli?">${E(v.n||'')}</textarea></label>
<div class="is"><a class="g" href="${hrt(m)}" target="_blank" rel="noopener">${ik('har')}Harita</a><button class="g" data-d>${v.d=='gitti'?'Gidileceklere al':'Gittim'}</button><button class="g" data-x>Çıkar</button></div></div></li>`;
 const gi=r.filter(x=>x[1].d!='gitti'),ge=r.filter(x=>x[1].d=='gitti').sort((a,b)=>(b[1].p||0)-(a[1].p||0));
 ana.innerHTML=`<section class="w bol"><div><h1>Listem</h1>${r.length?'':`<div class="bos" style="margin-top:16px"><b>Henüz mekân eklemediniz.</b><p>Keşfet’te ya da bir semtte “Listeme ekle” deyin. Gittikten sonra burada puan ve not verirsiniz.</p><a class="g ana" href="#kesfet">Mekânlara bak</a></div>`}
${gi.length?`<h2 class="grup">Gidilecek (${gi.length})</h2><ul class="liste">${gi.map(kart).join('')}</ul>`:''}${ge.length?`<h2 class="grup">Gittiklerim (${ge.length})</h2><ul class="liste">${ge.map(kart).join('')}</ul>`:''}
<h2 class="grup">Kendi mekânınızı ekleyin</h2><form id="ekle"><label>Mekân adı<input class="in" id="e-a" required maxlength="80"></label><label>Semt<select id="e-s">${SEMT.map(s=>`<option value="${s.id}">${E(s.ad)}</option>`).join('')}</select></label><label>Tür<select id="e-t">${Object.entries(TUR).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><button class="g ana">Listeme ekle</button></form>
<h2 class="grup">Paylaş ve yedekle</h2><p class="mt">${uzak?'Listeniz Claude hesabınıza kaydediliyor, diğer cihazlarınızda da görünür.':'Liste bu tarayıcıda durur. Cihaz değiştirirken yedeği kopyalayıp yapıştırın.'}</p><div class="suz"><button class="g" id="pay">Listeyi metin olarak kopyala</button><button class="g" id="yed">Yedeği kopyala</button></div>
<label style="max-width:900px">Yedekten geri yükle<textarea class="in" id="yuk" placeholder="Kopyaladığınız yedeği buraya yapıştırın"></textarea></label><button class="g" id="yukb" style="margin-top:8px">Geri yükle</button></div></section>`};
const kopya=(t,m)=>navigator.clipboard?.writeText(t).then(()=>mesaj(m),()=>mesaj('Kopyalanamadı.'))??mesaj('Bu tarayıcı kopyalamaya izin vermiyor.');
const birlestir=g=>{let n=0;for(const[id,v]of Object.entries(g||{}))if(/^\d{2,24}$/.test(id)&&v&&typeof v=='object'&&Number.isFinite(v.u)&&(!L[id]||v.u>L[id].u)&&(BYID[id]||typeof v.o?.a=='string'||v.x)){L[id]={d:v.d=='gitti'?'gitti':'git',p:Math.min(5,Math.max(0,v.p|0)),n:String(v.n||'').slice(0,600),...(v.o?{o:{a:String(v.o.a).slice(0,80),s:String(v.o.s||''),t:String(v.o.t||'')}}:{}),u:v.u,...(v.x?{x:1}:{})};n++}yaz('ss:liste',L);return n};

/* ---------- Yönlendirme ---------- */
const NAV=[['kesfet','Keşfet','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/>'],['semtler','Semtler','<path d="M3 20c5 0 4-16 9-16s4 16 9 16"/><path d="M3 12h4M17 12h4"/>'],['lezzetler','Lezzetler','<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7c-3 0-3-11 0-11z"/>'],['rotalar','Rotalar','<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h7"/>'],['listem','Listem','<path d="M6 3h12v18l-6-5-6 5z"/>']];
$('#nav').innerHTML=NAV.map(([k,a,i])=>`<a href="#${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${a}</a>`).join('');
let gor='';
const git=()=>{const h=decodeURIComponent(location.hash.slice(1))||'kesfet',s=h.startsWith('semt-')&&SM[h.slice(5)],ro=h.startsWith('rota-');
 gor=s?'semtler':ro?'rotalar':NAV.some(n=>n[0]==h)?h:'kesfet';
 if(s)semt(s);else({kesfet,semtler,lezzetler,rotalar,listem})[gor]();
 document.querySelectorAll('#nav a').forEach(a=>{const o=a.hash=='#'+gor;a.classList.toggle('on',o);o?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(ro&&document.getElementById(h))document.getElementById(h).scrollIntoView();else scrollTo(0,0)};
addEventListener('hashchange',git);

$('#q').addEventListener('input',e=>{F.q=e.target.value;if(gor!='kesfet'){F.t=F.s=F.b='';F.h=[];history.replaceState(null,'','#kesfet');git()}else suzdu()});
$('#q').addEventListener('keydown',e=>{if(e.key=='Enter'){e.target.blur();$('#say')?.scrollIntoView({behavior:'smooth'})}});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='fs'){F.s=t.value;suzdu()}if(t.id=='fb'){F.b=t.value;suzdu()}
 if('n'in t.dataset)kaydet(t.closest('.mk').dataset.id,{n:t.value})});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!='ekle')return;const a=$('#e-a').value.trim();if(!a)return;
 const id=String(Date.now())+String(Math.floor(Math.random()*1e6));kaydet(id,{d:'git',o:{a,s:$('#e-s').value,t:$('#e-t').value}});listem();mesaj(a+' eklendi.')});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,id=b.closest('.mk')?.dataset.id;
 if(d.t){F.t=F.t==d.t?'':d.t;suzdu()}
 else if(d.h){F.h=F.h.includes(d.h)?F.h.filter(x=>x!=d.h):[...F.h,d.h];suzdu()}
 else if(d.k){const on=L[d.k]&&!L[d.k].x;kaydet(d.k,on?{x:1}:{d:L[d.k]?.d||'git',x:0});
  document.querySelectorAll(`[data-k="${d.k}"]`).forEach(x=>{x.ariaPressed=!on;$('span',x).textContent=on?'Listeme ekle':'Listemde'});mesaj(on?'Listenizden çıkarıldı.':'Listenize eklendi.')}
 else if('d'in d){kaydet(id,{d:L[id].d=='gitti'?'git':'gitti'});listem()}
 else if('x'in d){kaydet(id,{x:1});listem();mesaj('Listenizden çıkarıldı.')}
 else if(d.p){kaydet(id,{p:L[id].p==d.p?0:+d.p});listem()}
 else if(b.id=='tem'){F.t=F.s=F.b=F.q='';F.h=[];$('#q').value='';suzdu()}
 else if(b.id=='dah'){F.n+=24;listele()}
 else if(b.id=='sec')sec();else if(b.id=='kon')konum();
 else if(b.id=='yed')kopya(JSON.stringify(L),'Yedek kopyalandı.');
 else if(b.id=='pay')kopya(canli().map(([i,v])=>[mek(i,v),v]).filter(x=>x[0]).map(([m,v])=>`${m.a}, ${SM[m.semt]?.ad||''}${m.n?': '+m.n:''}${v.d=='gitti'&&v.p?` (${v.p}/5)`:''}${v.n?' | '+v.n:''}`).join('\n')||'Liste boş','Liste kopyalandı.');
 else if(b.id=='yukb'){let g;try{g=JSON.parse($('#yuk').value)}catch(x){return mesaj('Yedek metni okunamadı.')}const n=birlestir(g);if(uzak)Object.keys(g).forEach(i=>L[i]&&gonder(i));listem();mesaj(n?n+' kayıt yüklendi.':'Yeni kayıt yok.')}});
git();

/* Claude’da açıldığında liste hesaba yazılır, başka yerde yalnız tarayıcıda kalır */
(async()=>{try{if(!self.claude?.use)return;const[db,us]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!us)return;const k=await us.id();if(!k)return;
 const c=db.collection('data/users/'+k),s=await c.get();if(s.metadata?.fromCache)return;
 const u={};s.docs.forEach(d=>u[d.id]={...d.data()});birlestir(u);uzak=c;
 for(const[i,v]of Object.entries(L))if(!u[i]||v.u>u[i].u)gonder(i);
 if(!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)){const y=scrollY;if(gor=='listem')listem();else document.querySelectorAll('[data-k]').forEach(x=>{const o=!!L[x.dataset.k]&&!L[x.dataset.k].x;x.ariaPressed=o;$('span',x).textContent=o?'Listemde':'Listeme ekle'});scrollTo(0,y)}
}catch(e){}})();
if(!cerceve&&'serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
