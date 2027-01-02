// Birlikte İstanbul — arayüz
{
const $=s=>document.querySelector(s),main=$('#main');
const es=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const by=Object.fromEntries(ETK.map(e=>[e.id,e]));
const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const KIM={s:'Sevgilimle',e:'Eşimle',a:'Arkadaşımla'};
const BUT=['Ücretsiz','Düşük bütçe','Orta bütçe','Yüksek bütçe'];
const p2=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const tar=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const ekle=(s,n)=>{const d=tar(s);d.setDate(d.getDate()+n);return iso(d)};
const bugun=()=>iso(new Date());
const uz=s=>{const d=tar(s);return`${d.getDate()} ${AYLAR[d.getMonth()]} ${GUN[d.getDay()]}`};
const sa=m=>{m=((Math.round(m)%1440)+1440)%1440;return p2(Math.floor(m/60))+'.'+p2(m%60)};
const dkk=s=>{const[a,b]=String(s||'10:00').split(':').map(Number);return(a||0)*60+(b||0)};
const sure=m=>m<60?m+' dk':m<480?(m%60?`${Math.floor(m/60)} sa ${m%60} dk`:m/60+' saat'):'Tam gün';

/* Güneş: NOAA yaklaşık formülü, İstanbul (41.01 K, 28.98 D), UTC+3 */
const gunes=s=>{const d=tar(s),n=Math.round((d-new Date(d.getFullYear(),0,1))/864e5)+1,R=Math.PI/180,g=2*Math.PI/365*(n-1+.5);
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
 const de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const h=Math.acos(Math.cos(90.833*R)/(Math.cos(41.01*R)*Math.cos(de))-Math.tan(41.01*R)*Math.tan(de))/R,o=720-4*28.98-eq+180;return{dog:o-4*h,bat:o+4*h}};

/* ---------- kayıt: tarayıcıda, varsa hesapta (Claude sayfası) ---------- */
const oku=(k,y)=>{try{return JSON.parse(localStorage.getItem('bi:'+k))??y}catch{return y}};
const yaz=(k,v)=>{try{localStorage.setItem('bi:'+k,JSON.stringify(v))}catch{}};
let V=oku('veri',{}),kirli=oku('kirli',{}),kol=null,hesap=false;const sira={};
const koy=(id,v)=>{if(v)V[id]=JSON.parse(JSON.stringify(v));else delete V[id];yaz('veri',V);kirli[id]=(kirli[id]||0)+1;yaz('kirli',kirli);gonder(id)};
const gonder=id=>{if(!kol||!hesap)return;sira[id]=(sira[id]||Promise.resolve()).then(async()=>{const n=kirli[id];if(!n)return;
 try{await(V[id]?kol.doc(id).set(V[id]):kol.doc(id).delete());if(kirli[id]===n){delete kirli[id];yaz('kirli',kirli)}}catch{}})};
const bagla=async()=>{try{if(!window.claude?.use)return;const[db,us]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!us)return;const u=await us.id();if(!u)return;
 const es0=oku('kim',null);if(es0&&es0!==u){V={};kirli={};yaz('veri',V);yaz('kirli',kirli)}yaz('kim',u);
 kol=db.collection('data/users/'+u);
 kol.onSnapshot(s=>{if(s.metadata?.fromCache)return;const uzak={};s.docs.forEach(d=>uzak[d.id]=JSON.parse(JSON.stringify(d.data())));
  for(const k in kirli)if(V[k])uzak[k]=V[k];else delete uzak[k];
  const ilk=!hesap;hesap=true;if(JSON.stringify(sirali(uzak))!==JSON.stringify(sirali(V))||ilk){V=uzak;yaz('veri',V);if(!yaziyor())ciz()}
  if(ilk)Object.keys(kirli).forEach(gonder)},()=>{})}catch{}};
const sirali=o=>o&&typeof o=='object'?Array.isArray(o)?o.map(sirali):Object.keys(o).sort().map(k=>[k,sirali(o[k])]):o;
const yaziyor=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
const kay=id=>V['k-'+id]||{};
const kayDeg=(id,x)=>{const n={...kay(id),...x};for(const k in n)if(!n[k])delete n[k];koy('k-'+id,Object.keys(n).length?n:null)};
const planlar=()=>Object.keys(V).filter(k=>k.startsWith('p-')).map(k=>({id:k,...V[k]})).sort((a,b)=>a.tarih<b.tarih?-1:a.tarih>b.tarih?1:0);
const planKoy=p=>{const{id,...r}=p;koy(id,r)};
const yeniId=()=>'p-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let aktif=oku('aktif',null);
const planBul=()=>{const L=planlar();return L.find(p=>p.id===aktif)||L.find(p=>p.tarih>=bugun())||L.at(-1)||null};
const planSec=id=>{aktif=id;yaz('aktif',id)};

/* ---------- süzgeç ---------- */
const BOS={kim:'s',sure:'',but:'',vakit:'',hava:'',yaka:'',tur:'',tempo:'',q:''};
let F={...BOS,...oku('filtre',{}),q:'',tarih:bugun()},tohum=0,adet=12,hepsi=false;
const fKaydet=()=>{const{q,tarih,...r}=F;yaz('filtre',r)};
const engel=(e,t)=>{const d=tar(t),g=d.getDay(),a=d.getMonth()+1;
 if(e.kap?.includes(g))return`${GUN[g]} günü kapalı`;if(e.gun&&!e.gun.includes(g))return`Yalnız ${e.gun.map(x=>GUN[x].toLocaleLowerCase('tr')).join(', ')} günü`;
 if(e.aralik&&(t<e.aralik[0]||t>e.aralik[1]))return`${uz(e.aralik[0])} ile ${uz(e.aralik[1])} arası`;
 if(e.ay&&!e.ay.includes(a))return`Mevsimi: ${e.ay.length>6?'yaz dışında':AYLAR[e.ay[0]-1]+(e.ay.length>1?'–'+AYLAR[e.ay.at(-1)-1]:'')}`;return''};
const TR=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const ara=Object.fromEntries(ETK.map(e=>[e.id,TR([e.ad,e.semt,TUR[e.tur],e.oz,e.yap.join(' '),YAKA[e.yaka]].join(' '))]));
const uyar=e=>e.kim[F.kim]>0&&(!F.sure||e.dk<=+F.sure)&&(F.but===''||e.but<=+F.but)&&(!F.vakit||e.vakit.includes(F.vakit))&&(!F.hava||e.ic!='a')&&(!F.yaka||e.yaka==F.yaka||e.yaka=='X')&&(!F.tur||e.tur==F.tur)&&(!F.tempo||e.tempo==+F.tempo)&&(!F.q||TR(F.q).split(/\s+/).every(w=>ara[e.id].includes(w)));
const zar=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296};
const puan=e=>{const a=tar(F.tarih).getMonth()+1,k=kay(e.id);return e.kim[F.kim]*3+(e.iyi?e.iyi.includes(a)?2.5:-3:0)+(e.ay?2:0)+(k.f?1.5:0)-(k.y?3:0)+zar(e.id+F.tarih+tohum)*5};

/* ---------- parçalar ---------- */
const KALP='<svg viewBox="0 0 24 24"><path d="M12 20S3.500 15 3.500 8.800A4.600 4.600 0 0 1 12 6.500a4.600 4.600 0 0 1 8.500 2.300C20.500 15 12 20 12 20z"/></svg>';
const YIL='<svg viewBox="0 0 24 24"><path d="m12 3 2.700 5.800 6.300.800-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.800z"/></svg>';
const alt=e=>[e.semt,sure(e.dk),BUT[e.but]].map(es).join(' · ');
const kalp=e=>`<button class="kalp" data-a="fav" data-i="${e.id}" aria-pressed="${!!kay(e.id).f}" aria-label="${es(e.ad)}: favori">${KALP}</button>`;
const satir=(e,t)=>{const g=t?engel(e,t):'';return`<li><a href="#e-${e.id}"><h3>${es(e.ad)}</h3><p>${es(e.oz)}</p><div class="al">${alt(e)}${g?` · <b>${es(g)}</b>`:''}${kay(e.id).y?' · <b>yaptınız</b>':''}</div></a>${kalp(e)}</li>`};
const sec=(id,ad,o)=>`<label>${ad}<select id="f-${id}" data-f="${id}">${o.map(([v,t])=>`<option value="${v}"${String(F[id])===String(v)?' selected':''}>${t}</option>`).join('')}</select></label>`;
const harita=e=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((e.k?e.ad.split(/[:,]/)[0]+' ':e.ad+' ')+(e.yaka=='U'?e.semt:'İstanbul'));

/* manzara: ışık sağdan batan güneşten gelir */
const cami=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-62 0v-26h10a20 20 0 0 1 22-18 32 32 0 0 1 60 0 20 20 0 0 1 22 18h10V0zM-2-84h4v22h-4z"/><path d="M-80 0v-92l4-16 4 16V0zM72 0v-92l4-16 4 16V0zM-98 0v-74l3-13 3 13V0zM92 0v-74l3-13 3 13V0z"/></g>`;
const dal=(()=>{let c='';for(let i=0;i<64;i++){const t=zar('a'+i),x=1200-t*330,y=34+(1-t)*26+Math.sin(t*7)*22+(zar('b'+i)-.5)*58;c+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(5+zar('c'+i)*7).toFixed(1)}" fill="${['#ff8fc4','#f765a8','#e0408c','#ffb3d7'][i%4]}"/>`}return`<path d="M1210 40C1120 70 1020 30 860 66M1080 52c-30 30-60 34-96 52" fill="none" stroke="#3a0a28" stroke-width="6" stroke-linecap="round"/>${c}`})();
const SAHNE=`<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
<linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b1046"/><stop offset=".55" stop-color="#b52c72"/><stop offset="1" stop-color="#ff9d73"/></linearGradient>
<linearGradient id="su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f92"/><stop offset="1" stop-color="#06434c"/></linearGradient></defs>
<path fill="url(#gk)" d="M0 0h1200v380H0z"/><circle cx="690" cy="318" r="92" fill="#ffb25e" opacity=".35"/><circle cx="690" cy="318" r="58" fill="#ffc247"/>
<path fill="#a8326f" d="M0 352c120-26 220-20 330-34 130-16 210 2 330-4 150-8 260-22 540 8v60H0z"/>
<path fill="#74184f" d="M180 372c60-34 130-40 210-42 90-2 150 10 230 8 120-4 190-22 300-8 90 12 160 26 280 30v24H180z"/>
${cami(520,342,.62,'#74184f')}${cami(806,336,.78,'#74184f')}${cami(300,346,.44,'#74184f')}
<g fill="#4f0e38" transform="matrix(-1 0 0 1 1200 0)"><path d="M0 376v-44c40-18 90-22 140-10 50 10 96 34 130 54z"/><path d="M86 326v-74h34v74zM82 252h42l-5-10H87zM89 242l14-36 14 36z"/></g>
<path fill="url(#su)" d="M0 372h1200v148H0z"/>
<g fill="#ffc247"><path opacity=".8" d="M640 380h100v5H640z"/><path opacity=".65" d="M656 396h74v5h-74z"/><path opacity=".5" d="M632 414h96v5h-96z"/><path opacity=".35" d="M662 434h60v6h-60z"/></g>
<g><path fill="#3a2530" d="M420 424c6-16 24-18 40-20h56c18 2 34 6 38 20z"/><path fill="#f3dfe2" d="M446 404v-22h84v22z"/><path fill="#d5b3bf" d="M446 404v-22h18v22z"/><path fill="#a33a3f" d="m440 383 10-11h76l10 11z"/><path fill="#fff1ec" d="M474 374v-62h32v62z"/><path fill="#dcbcc6" d="M474 374v-62h10v62z"/><path fill="#fff1ec" d="M469 312h42v-7h-42z"/><path fill="#fff1ec" d="M478 305v-16h24v16z"/><path fill="#5d4a57" d="M474 290c2-14 8-20 16-22 8 2 14 8 16 22zM489 250h2v20h-2z"/><path fill="#5b1046" d="M486 330h8v12h-8zM486 352h8v12h-8zM456 389h8v10h-8zM512 389h8v10h-8z"/></g>
<g transform="translate(716 420)"><path fill="#fff" d="M-96 20h206l-16 26H-82z"/><path fill="#14262b" d="M-88 36h192l-7 12H-80z"/><path fill="#ffc247" d="M-95 24h202l-2 4H-93z"/><path fill="#fff" d="M-70 2H84v18H-70zM-50-14H62V2H-50z"/><path fill="#d9e6e6" d="M-70 2h20v18h-20zM-50-14h14V2h-14z"/><path fill="#14262b" d="M-44-9H56v6H-44zM-64 7H78v6H-64z"/><path fill="#fff" d="M30-26h22v12H30z"/><path fill="#ffc247" d="M-10-46h22v32h-22z"/><path fill="#14262b" d="M-10-46h22v8h-22z"/><path fill="#fff" opacity=".35" d="M-4-52c-14-12-40-8-58-20 24 0 46-2 64 12z"/></g>
<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M560 478c40-8 70 4 110 0s80-8 130 2M220 456c30-6 60 4 96 0M900 462c40-6 70 4 120-2M380 500c40-6 80 4 130 0"/></g>
<g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"><path d="M600 226q9-10 16 0 8-10 17 0M646 196q8-8 13 0 7-8 14 0M560 268q7-7 12 0 6-7 13 0"/></g></svg><svg class="dal" viewBox="850 0 350 130" aria-hidden="true">${dal}</svg>`;

/* ---------- görünümler ---------- */
const sonuc=()=>{const uy=ETK.filter(uyar),acik=uy.filter(e=>!engel(e,F.tarih)).sort((a,b)=>puan(b)-puan(a)),kapali=uy.filter(e=>engel(e,F.tarih));
 const ust=[];for(const e of acik)if(ust.length<3&&!ust.some(x=>x.tur==e.tur))ust.push(e);for(const e of acik)if(ust.length<3&&!ust.includes(e))ust.push(e);
 const kalan=acik.filter(e=>!ust.includes(e)),g=gunes(F.tarih);
 return`<section><div class="bas"><div><h2>${es(uz(F.tarih))} için üç öneri</h2><p class="mut">Gün doğumu ${sa(g.dog)}, gün batımı ${sa(g.bat)}</p></div>${acik.length>3?'<button class="btn o" data-a="zar">Başka öner</button>':''}</div>
 ${ust.length?`<div class="top3">${ust.map(e=>`<a href="#e-${e.id}"><h3>${es(e.ad)}</h3><p>${es(F.kim=='a'?e.a:e.s)}</p><span class="al">${alt(e)}</span></a>`).join('')}</div>`:`<div class="kut"><h3>Bu süzgeçle eşleşen etkinlik yok</h3><p>Süreyi ya da bütçeyi genişletin, ya da süzgeci sıfırlayın.</p><div><button class="btn" data-a="sifir">Süzgeci sıfırla</button></div></div>`}</section>
 ${kalan.length?`<section><div class="bas"><h2>${kalan.length} seçenek daha</h2></div><ul class="lst">${kalan.slice(0,adet).map(e=>satir(e)).join('')}</ul>${kalan.length>adet?`<p style="margin-top:18px"><button class="btn o" data-a="fazla">Devamını göster</button></p>`:''}</section>`:''}
 ${kapali.length?`<section><div class="bas"><h2>Seçtiğiniz gün olmayanlar</h2><button class="btn o" data-a="kapali" aria-expanded="${hepsi}">${hepsi?'Gizle':kapali.length+' etkinliği göster'}</button></div>${hepsi?`<ul class="lst">${kapali.map(e=>satir(e,F.tarih)).join('')}</ul>`:'<p class="mut">Haftalık kapalı günü ya da mevsimi uymadığı için ayrıldı.</p>'}</section>`:''}`};
const hsonu=()=>{const g=tar(bugun()).getDay();return ekle(bugun(),g==6?7:6-g)};
const bul=()=>{const b=bugun(),ek=['but','vakit','hava','yaka','tur','tempo'].filter(k=>F[k]!=='').length;
 return`<div class="hero">${SAHNE}<div class="w"><h1>Birlikte İstanbul</h1><p>Kiminle, ne zaman, ne kadar? Gerisini biz seçelim.</p></div></div>
 <div class="sec"><div class="w"><div class="seg" role="group" aria-label="Kiminle">${Object.entries(KIM).map(([k,t])=>`<button data-a="kim" data-i="${k}" aria-pressed="${F.kim==k}">${t}</button>`).join('')}</div>
 <div class="row">${[[b,'Bugün'],[ekle(b,1),'Yarın'],[hsonu(),tar(b).getDay()%6?'Hafta sonu':'Gelecek hafta sonu']].map(([t,a])=>`<button class="chip" data-a="tarih" data-i="${t}" aria-pressed="${F.tarih==t}">${a}</button>`).join('')}</div>
 <div class="flt"><label>Tarih<input type="date" id="f-tarih" data-f="tarih" value="${F.tarih}"></label>${sec('sure','Süre',[['','Fark etmez'],[120,'En çok 2 saat'],[180,'En çok 3 saat'],[300,'Yarım gün']])}<label>Ara<input type="search" id="f-q" data-f="q" placeholder="vapur, Kadıköy, müze…" value="${es(F.q)}"></label></div>
 <details id="ek"${ek||ekAcik?' open':''}><summary>Bütçe, hava, yaka ve tür${ek?` (${ek} seçili)`:''}</summary><div class="flt" style="margin-top:8px">${sec('but','Bütçe',[['','Fark etmez'],[0,'Ücretsiz'],[1,'En çok düşük'],[2,'En çok orta']])}${sec('hava','Hava',[['','Fark etmez'],['y','Yağmurlu, kapalı yer']])}${sec('vakit','Vakit',[['','Fark etmez'],['g','Gündüz'],['b','Gün batımı'],['a','Akşam']])}${sec('yaka','Yaka',[['','Fark etmez'],...Object.entries(YAKA).filter(x=>x[0]!='X')])}${sec('tur','Tür',[['','Hepsi'],...Object.entries(TUR)])}${sec('tempo','Tempo',[['','Fark etmez'],[1,'Sakin, yorgunuz'],[2,'Orta'],[3,'Hareketli']])}</div><button class="chip" style="margin-top:12px" data-a="sifir">Süzgeci sıfırla</button></details></div></div>
 <div class="w" id="son">${sonuc()}</div>`};
let ekAcik=false;

const km=(a,b)=>{const R=Math.PI/180,x=(b[1]-a[1])*R*Math.cos(a[0]*R),y=(b[0]-a[0])*R;return 6371*Math.hypot(x,y)};
const detay=id=>{const e=by[id];if(!e)return bul();const g=engel(e,F.tarih),k=kay(id),yak=e.k?ETK.filter(x=>x.k&&x!==e).map(x=>[km(e.k,x.k),x]).filter(x=>x[0]<2.6).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1]):[];
 const benzer=ETK.filter(x=>x!==e&&x.tur==e.tur&&!yak.includes(x)&&!engel(x,F.tarih)).sort((a,b)=>puan(b)-puan(a)).slice(0,4);
 return`<div class="band"><div class="w"><a class="geri" href="#bul" data-a="geri">‹ Geri</a><h1>${es(e.ad)}</h1><p>${es(e.oz)}</p><div class="bilgi">${[[sure(e.dk),'süre'],[BUT[e.but],'kişi başı'],[e.semt,YAKA[e.yaka]],[{a:'Açık hava',k:'Kapalı yer',i:'Açık ve kapalı'}[e.ic],{1:'sakin',2:'orta tempo',3:'hareketli'}[e.tempo]]].map(x=>`<div><b>${es(x[0])}</b><span>${es(x[1])}</span></div>`).join('')}</div></div></div>
 <div class="w"><section><div class="row" style="margin-bottom:22px"><button class="btn" data-a="planekle" data-i="${id}">Plana ekle</button><a class="btn d" href="${harita(e)}" target="_blank" rel="noopener">Haritada ve güncel saatte aç</a><button class="btn o" data-a="fav" data-i="${id}" aria-pressed="${!!k.f}">${k.f?'Favorilerde':'Favoriye al'}</button><button class="btn o" data-a="yaptik" data-i="${id}">${k.y?'Yaptık: '+es(uz(k.y)):'Bunu yaptık'}</button></div>
 ${g?`<p class="uy" style="margin-bottom:20px">${es(uz(F.tarih))} uygun değil: ${es(g)}.</p>`:''}
 <div class="iki"><div><h2>Nasıl yapılır</h2><ol class="adim">${e.yap.map(x=>`<li><span>${es(x)}</span></li>`).join('')}</ol></div>
 <div><div class="kut"><h3>${F.kim=='a'?'Arkadaşla':'Sevgilinle ya da eşinle'}</h3><p>${es(F.kim=='a'?e.a:e.s)}</p><h3>${F.kim=='a'?'İki kişilik olursa':'Arkadaşla gidersen'}</h3><p>${es(F.kim=='a'?e.s:e.a)}</p></div>
 <div class="kut"><h3>Bilmeniz gereken</h3><ul class="ip">${[...(e.rez?['Rezervasyon ya da önceden bilet gerekir']:[]),...e.ip].map(x=>`<li>${es(x)}</li>`).join('')}</ul></div>
 ${e.d||e.iyi?`<div class="kut"><h3>Gün ve mevsim</h3>${e.iyi?`<p>En iyi aylar: ${e.iyi.map(a=>AYLAR[a-1].toLocaleLowerCase('tr')).join(', ')}.</p>`:''}${e.d?`<p>${es(e.d)}</p>`:''}</div>`:e.kap?`<div class="kut"><h3>Gün ve mevsim</h3><p>${e.kap.map(x=>GUN[x]).join(', ')} kapalı olarak bilinir; gitmeden teyit edin.</p></div>`:''}</div></div></section>
 ${yak.length?`<section><div class="bas"><h2>Yakınında ekleyebilecekleriniz</h2></div><ul class="lst">${yak.map(x=>satir(x,F.tarih)).join('')}</ul></section>`:''}
 ${benzer.length?`<section><div class="bas"><h2>Aynı türden</h2></div><ul class="lst">${benzer.map(x=>satir(x)).join('')}</ul></section>`:''}</div>`};

const zincir=(bas,dur)=>{let t=dkk(bas);return dur.map(d=>{const b=t;t+=d.dk+d.yol;return{...d,b,s:b+d.dk}})};
const cizelge=(Z,t,ic)=>{const gb=gunes(t).bat;let k=false,h='';for(let i=0;i<Z.length;i++){const d=Z[i],son=Z[i+1]?.b??d.s;if(!k&&gb<d.b){k=true;if(i)h+=gbS(gb)}
 h+=`<li><time>${sa(d.b)}</time><i></i><div class="ic">${ic(d,i)}</div></li>`;if(!k&&gb>=d.b&&gb<=son){k=true;h+=gbS(gb)}}return`<ol class="ciz">${h}</ol>`};
const gbS=gb=>`<li class="gb"><time>${sa(gb)}</time><i></i><div class="ic mut">Gün batımı</div></li>`;
const durCev=r=>r.dur.map(([e,ad,dk,yol,n])=>({e,ad,dk,yol,n}));
let rKim='';
const rotalar=()=>`<div class="band"><div class="w"><h1>Hazır rotalar</h1><p>Saatleri hesaplanmış ${ROTA.length} gün. Plana alınca her durağı değiştirebilirsiniz.</p></div></div><div class="w"><section><div class="row" style="margin-bottom:16px">${[['','Hepsi'],...Object.entries(KIM)].map(([k,t])=>`<button class="chip" data-a="rkim" data-i="${k}" aria-pressed="${rKim==k}">${t}</button>`).join('')}</div>
 ${ROTA.filter(r=>!rKim||r.kim.includes(rKim)).map((r,i)=>{const Z=zincir(r.bas,durCev(r)),no=[...new Set(r.dur.flatMap(d=>by[d[0]]?.kap||[]))],but=Math.max(...r.dur.map(d=>by[d[0]]?.but??1));return`<details class="rt"${i?'':' open'}><summary><b>${sa(dkk(r.bas))}</b><div><h3>${es(r.ad)}</h3><p>${es(r.oz)}</p><p class="sm mut">${Z.length} durak · ${sa(Z.at(-1).s)} bitiş · ${BUT[but]}${r.gun?' · yalnız '+r.gun.map(x=>GUN[x].toLocaleLowerCase('tr')):no.length?' · '+no.map(x=>GUN[x].toLocaleLowerCase('tr')).join(' ve ')+' uygun değil':''}</p></div></summary>${cizelge(Z,F.tarih,d=>`${d.e?`<a href="#e-${d.e}"><h3>${es(d.ad)}</h3></a>`:`<h3>${es(d.ad)}</h3>`}<div class="yol">${sure(d.dk)}${d.n?' · '+es(d.n):''}${d.yol?' · sonra yaklaşık '+d.yol+' dk yol':''}</div>`)}<p style="padding-bottom:22px"><button class="btn" data-a="rotaal" data-i="${r.id}">Bu rotayı plana al</button></p></details>`}).join('')}</section></div>`;

const uyarilar=(p,Z)=>{const U=[];for(const d of Z){const e=by[d.e];if(!e)continue;const g=engel(e,p.tarih);if(g)U.push(`${d.ad}: ${g}.`)}
 const gb=gunes(p.tarih).bat;for(const d of Z){const e=by[d.e];if(e&&e.vakit=='b'&&(gb<d.b||gb>d.s+15))U.push(`${d.ad} gün batımını (${sa(gb)}) kaçırıyor; “Gün batımına göre ayarla” ile düzeltebilirsiniz.`)}
 if(Z.length&&Z.at(-1).s>=1440)U.push('Plan gece yarısını geçiyor; dönüş ulaşımını baştan ayarlayın.');
 for(const o of OZEL)if(p.tarih>=o[0]&&p.tarih<=o[1])U.push(`${o[2]}: ${o[3]}.`);return U};
const metin=p=>{const Z=zincir(p.bas,p.dur);return`${p.ad}\n${uz(p.tarih)}\n\n${Z.map(d=>`${sa(d.b)}  ${d.ad}${d.n?' ('+d.n+')':''}`).join('\n')}\n\nGün batımı ${sa(gunes(p.tarih).bat)}`};
const gcal=p=>{const Z=zincir(p.bas,p.dur),f=m=>{const g=ekle(p.tarih,Math.floor(m/1440)).replace(/-/g,'');m%=1440;return`${g}T${p2(Math.floor(m/60))}${p2(m%60)}00`};return'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Europe/Istanbul&text='+encodeURIComponent(p.ad)+`&dates=${f(Z[0].b)}/${f(Z.at(-1).s)}&details=`+encodeURIComponent(metin(p))};
const plan=()=>{const p=planBul(),L=planlar();
 if(!p)return`<div class="band"><div class="w"><h1>Planım</h1><p>Henüz plan yok. Bir etkinliği ekleyin ya da hazır rotayla başlayın.</p></div></div><div class="w"><section class="row"><a class="btn" href="#rotalar">Hazır rota seç</a><a class="btn o" href="#bul">Etkinlik bul</a><button class="btn o" data-a="yeniplan">Boş plan aç</button></section></div>`;
 const Z=zincir(p.bas,p.dur),U=uyarilar(p,Z),rez=Z.filter(d=>by[d.e]?.rez);
 return`<div class="band"><div class="w"><h1>${es(p.ad)}</h1><p>${es(uz(p.tarih))}${Z.length?`, ${sa(Z[0].b)} ile ${sa(Z.at(-1).s)} arası`:''}</p></div></div><div class="w"><section>
 <div class="row" style="margin-bottom:16px">${L.map(x=>`<button class="chip" data-a="plansec" data-i="${x.id}" aria-pressed="${x.id==p.id}">${es(x.ad)}</button>`).join('')}<button class="chip" data-a="yeniplan">+ Yeni plan</button></div>
 <div class="pf"><label>Planın adı<input id="p-ad" data-p="ad" value="${es(p.ad)}"></label><label>Tarih<input id="p-tarih" type="date" data-p="tarih" value="${p.tarih}"></label><label>Başlangıç<input id="p-bas" type="time" data-p="bas" value="${p.bas}"></label><label>Kiminle<select id="p-kim" data-p="kim">${Object.entries(KIM).map(([k,t])=>`<option value="${k}"${p.kim==k?' selected':''}>${t}</option>`).join('')}</select></label></div></section>
 ${U.length?`<div class="uy"><ul>${U.map(x=>`<li>${es(x)}</li>`).join('')}</ul></div>`:''}
 <section><div class="iki"><div>${Z.length?cizelge(Z,p.tarih,(d,i)=>`${d.e&&by[d.e]?`<a href="#e-${d.e}"><h3>${es(d.ad)}</h3></a>`:`<h3>${es(d.ad)}</h3>`}<div class="yol">${sure(d.dk)}, ${sa(d.s)} bitiş${d.n?' · '+es(d.n):''}</div><div class="ar"><button data-a="dk" data-i="${i}" data-n="-15" aria-label="${es(d.ad)}: 15 dakika kısalt"${d.dk<=15?' disabled':''}>−15 dk</button><button data-a="dk" data-i="${i}" data-n="15" aria-label="${es(d.ad)}: 15 dakika uzat">+15 dk</button><button data-a="yuk" data-i="${i}" aria-label="${es(d.ad)}: yukarı taşı"${i?'':' disabled'}>↑</button><button data-a="asa" data-i="${i}" aria-label="${es(d.ad)}: aşağı taşı"${i<Z.length-1?'':' disabled'}>↓</button><button data-a="sil" data-i="${i}" aria-label="${es(d.ad)}: çıkar">Çıkar</button></div>${i<Z.length-1?`<div class="yol ar" style="align-items:center">Sonra ${d.yol} dk yol <button data-a="yol" data-i="${i}" data-n="-10" aria-label="Yolu 10 dakika azalt"${d.yol<10?' disabled':''}>−10</button><button data-a="yol" data-i="${i}" data-n="10" aria-label="Yolu 10 dakika artır">+10</button></div>`:''}`):'<p>Plan boş. Etkinlik ekleyin ya da kendi durağınızı yazın.</p>'}
 <form id="ozel" class="kut"><h3>Kendi durağınızı ekleyin</h3><div class="flt"><label>Ne yapacaksınız?<input id="o-ad" required maxlength="80" placeholder="Örneğin annemlerde çay"></label><label>Süre (dakika)<input id="o-dk" type="number" min="5" max="720" step="5" value="60" inputmode="numeric"></label></div><div class="row"><button class="btn">Durağı ekle</button><a class="btn o" href="#bul">Listeden seç</a></div></form></div>
 <div><div class="kut"><h3>Paylaş</h3><div class="row">${Z.length?`<button class="btn" data-a="kopya">Metni kopyala</button><a class="btn d" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(metin(p))}">WhatsApp</a><a class="btn o" target="_blank" rel="noopener" href="${es(gcal(p))}">Google Takvim’e ekle</a>`:'<p>Durak ekleyince açılır.</p>'}</div></div>
 <div class="kut"><h3>Çıkmadan önce</h3><ul class="ip">${[...rez.map(d=>`${d.ad}: rezervasyon ya da bilet`),Z.some(d=>by[d.e]?.tur=='muze')?'Müze saatlerini haritadan kontrol edin':'',Z.some(d=>by[d.e]&&by[d.e].ic=='a')?'Hava durumu ve yedek kapalı mekân':'',Z.some(d=>by[d.e]?.tur=='deniz')?'Vapur tarifesi ve rüzgâr iptali':'','İstanbulkart bakiyesi, telefon şarjı'].filter(Boolean).map(x=>`<li>${es(x)}</li>`).join('')}</ul></div>
 <div class="row" style="margin-top:16px">${Z.some(d=>by[d.e]?.vakit.includes('b'))?'<button class="btn o" data-a="gbayar">Gün batımına göre ayarla</button>':''}<button class="btn o" data-a="yapildi">Günü deftere işle</button><button class="btn o" data-a="plansil">Planı sil</button></div><p class="sm mut" style="margin-top:12px">Yol süreleri kaba tahmindir; trafiğe göre değiştirin.</p></div></div></section></div>`};

let ayS=new Date().getMonth();
const takvim=()=>{const y=new Date().getFullYear(),b=bugun(),[m,ids]=MEVSIM[ayS],o=OZEL.filter(x=>x[1]>=b);return`<div class="band"><div class="w"><h1>${AYLAR[ayS]}</h1><p>${es(m)}</p></div></div><div class="w"><section><div class="ay">${AYLAR.map((a,i)=>`<button data-a="ay" data-i="${i}" aria-pressed="${i==ayS}">${a}<small>batım ${sa(gunes(`${y}-${p2(i+1)}-15`).bat)}</small></button>`).join('')}</div></section>
 <section><div class="bas"><h2>Bu ay öne alın</h2></div><ul class="lst">${ids.map(i=>satir(by[i])).join('')}</ul></section>
 ${o.length?`<section><div class="bas"><h2>Yaklaşan özel günler</h2></div><ul class="gun">${o.map(x=>{const n=Math.round((tar(x[0])-tar(b))/864e5);return`<li><div><b>${tar(x[0]).getDate()} ${AYLAR[tar(x[0]).getMonth()]}</b><div class="sm mut">${n>0?n+' gün sonra':'şu an'}</div></div><div><b>${es(x[2])}</b><p>${es(x[3])}</p></div></li>`}).join('')}</ul></section>`:''}</div>`};

const defter=()=>{const K=ETK.filter(e=>kay(e.id).y).sort((a,b)=>kay(a.id).y<kay(b.id).y?1:-1),f=ETK.filter(e=>kay(e.id).f);return`<div class="band"><div class="w"><h1>Defterimiz</h1><div class="say" style="margin-top:18px"><div><b>${K.length}</b>yaptığınız</div><div><b>${f.length}</b>favori</div><div><b>${ETK.length-K.length}</b>keşfedilecek</div></div></div></div><div class="w">
 <section><div class="bas"><h2>Yaptıklarımız</h2></div>${K.length?K.map(e=>{const k=kay(e.id);return`<div class="ani"><a href="#e-${e.id}"><h3>${es(e.ad)}</h3></a><div class="row"><div class="yil" role="group" aria-label="Puan">${[1,2,3,4,5].map(n=>`<button data-a="yildiz" data-i="${e.id}" data-n="${n}" class="${(k.p||0)>=n?'do':''}" aria-label="${n} yıldız" aria-pressed="${k.p==n}">${YIL}</button>`).join('')}</div><label style="width:170px">Tarih<input type="date" id="y-${e.id}" data-t="${e.id}" value="${es(k.y)}"></label><button class="chip" data-a="yapma" data-i="${e.id}">Listeden çıkar</button></div><label>Not<textarea id="n-${e.id}" data-n="${e.id}" rows="2" placeholder="Ne yediniz, ne güldürdü, bir dahaki sefere ne değişsin?">${es(k.n)}</textarea></label></div>`}).join(''):'<p class="mut">Bir etkinlikte “Bunu yaptık” deyince tarih, puan ve notla burada birikir.</p>'}</section>
 <section><div class="bas"><h2>Favoriler</h2></div>${f.length?`<ul class="lst">${f.map(e=>satir(e)).join('')}</ul>`:'<p class="mut">Kalp işaretine dokunduklarınız burada durur.</p>'}</section>
 <section><div class="iki"><div class="kut"><h2>Bilgiler ne kadar güncel?</h2><p>İçerik 2 Ocak 2027’de derlendi. “Gün ve mevsim” kutusundaki açıklamalar 2026 haber ve rehber taramasına dayanır. Diğer metinler genel bilgidir; semtler ve kurumlar gerçek, ama tek tek güncelliği denetlenmedi.</p><p>Fiyat yazmıyoruz, çünkü hızla eskiyor. Bütçe düzeyleri kişi başı ve görelidir: ücretsiz (yol ve çay hariç), düşük, orta, yüksek.</p><p>Kapalı günler bayramlarda değişir. Gitmeden etkinlik sayfasındaki harita düğmesinden güncel saate bakın. Gün batımı saatleri cihazda hesaplanır, birkaç dakika sapabilir.</p></div>
 <div class="kut"><h2>Yedek</h2><p>${hesap?'Kayıtlarınız Claude hesabınızda saklanıyor; yalnız siz görürsünüz.':'Kayıtlarınız yalnız bu tarayıcıda duruyor. Ara sıra yedek metnini kopyalayıp saklayın.'}</p><div class="row"><button class="btn" data-a="yedek">Yedeği kopyala</button></div><label>Yedekten geri yükle<textarea id="geriyukle" rows="3" placeholder="Kopyaladığınız yedek metnini yapıştırın"></textarea></label><div><button class="btn o" data-a="yukle">Yükle</button></div></div></div></section></div>`};

/* ---------- yönlendirme ---------- */
const G={bul,rotalar,plan,takvim,defter};let once='',yer={};
const ad=()=>decodeURIComponent(location.hash.slice(1))||'bul';
const ciz=()=>{const h=ad(),d=h.startsWith('e-')&&by[h.slice(2)];main.innerHTML=d?detay(h.slice(2)):(G[h]||bul)();const s=d?'bul':G[h]?h:'bul';
 document.querySelectorAll('#nav a').forEach(a=>a.hash=='#'+s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=d?by[h.slice(2)].ad+' · Birlikte İstanbul':'Birlikte İstanbul'};
const git=()=>{if(once)yer[once]=sonY;const h=ad(),geriMi=donus;donus=false;ciz();scrollTo(0,geriMi?yer[h]||0:0);gecmis=once;once=h;sonY=scrollY};
let sonY=0,donus=false,gecmis='';addEventListener('scroll',()=>{sonY=scrollY},{passive:true});addEventListener('popstate',()=>{donus=true});
addEventListener('hashchange',git);
let ts=0;const tost=(m,ger)=>{const t=$('#tost');t.textContent='';const s=document.createElement('span');s.textContent=m;t.append(s);if(ger){const b=document.createElement('button');b.textContent=ger[0];b.onclick=()=>{t.hidden=true;ger[1]()};t.append(b)}t.hidden=false;clearTimeout(ts);ts=setTimeout(()=>t.hidden=true,6000)};
const kopyala=async(t,m)=>{try{await navigator.clipboard.writeText(t);tost(m)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let o=false;try{o=document.execCommand('copy')}catch{}a.remove();tost(o?m:'Kopyalanamadı; tarayıcı izin vermedi')}};
const plDeg=(f,m)=>{const p=planBul();if(!p)return;const es0=JSON.parse(JSON.stringify(p));f(p);planKoy(p);ciz();if(m)tost(m,['Geri al',()=>{planKoy(es0);ciz()}])};
const planAc=x=>{const p={id:yeniId(),ad:'Planımız',tarih:F.tarih,bas:'11:00',kim:F.kim,dur:[],...x};planKoy(p);planSec(p.id);return p};
const yolTah=(a,b)=>{const x=by[a?.e],y=by[b?.e];if(!x?.k||!y?.k)return 30;const d=km(x.k,y.k);return d<1.5?15:d<5?30:x.yaka==y.yaka?45:60};

const A={
 kim:i=>{F.kim=i;fKaydet();tekrar()},tarih:i=>{F.tarih=i;tekrar()},zar:()=>{tohum++;son()},fazla:()=>{adet+=18;son()},kapali:()=>{hepsi=!hepsi;son()},
 sifir:()=>{F={...BOS,kim:F.kim,tarih:F.tarih};fKaydet();ekAcik=true;tekrar()},
 geri:(i,b,ev)=>{if(gecmis&&history.length>1){ev.preventDefault();history.back()}},
 fav:i=>{const y=!kay(i).f;kayDeg(i,{f:y?1:0});ciz();tost(y?'Favorilere eklendi':'Favorilerden çıktı')},
 yaptik:i=>{if(kay(i).y){location.hash='defter';return}kayDeg(i,{y:bugun()});ciz();tost('Deftere yazıldı',['Puan ve not ver',()=>location.hash='defter'])},
 yapma:i=>{const k=kay(i);kayDeg(i,{y:'',p:0,n:''});ciz();tost('Defterden çıktı',['Geri al',()=>{koy('k-'+i,k);ciz()}])},
 yildiz:(i,b)=>{const n=+b.dataset.n;kayDeg(i,{p:kay(i).p==n?0:n});ciz()},
 planekle:i=>{const e=by[i];let p=planBul();if(!p||p.tarih<bugun())p=planAc({bas:e.vakit=='a'?'19:00':'11:00'});const d={e:i,ad:e.ad,dk:Math.min(e.dk,480),yol:30,n:''};if(p.dur.length)p.dur.at(-1).yol=yolTah(p.dur.at(-1),d);p.dur.push(d);planKoy(p);planSec(p.id);tost(`“${p.ad}” planına eklendi`,['Planı aç',()=>location.hash='plan'])},
 rkim:i=>{rKim=i;ciz()},
 rotaal:i=>{const r=ROTA.find(x=>x.id==i);let t=F.tarih;const ok=s=>(!r.gun||r.gun.includes(tar(s).getDay()))&&r.dur.every(d=>!by[d[0]]||!engel(by[d[0]],s));for(let n=0;n<370&&!ok(t);n++)t=ekle(t,1);if(!ok(t))t=F.tarih;
  planAc({ad:r.ad.split(':')[0],tarih:t,bas:r.bas,kim:r.kim.includes(F.kim)?F.kim:r.kim[0],dur:durCev(r)});const k=t!=F.tarih;location.hash='plan';tost(k?`Seçtiğiniz gün uymadığı için ${uz(t)} seçildi`:'Rota plana alındı')},
 plansec:i=>{planSec(i);ciz()},yeniplan:()=>{planAc({});ciz();$('#p-ad')?.select()},
 plansil:()=>{const p=planBul();koy(p.id,null);planSec(null);ciz();tost('Plan silindi',['Geri al',()=>{planKoy(p);planSec(p.id);ciz()}])},
 dk:(i,b)=>plDeg(p=>{p.dur[i].dk=Math.max(15,Math.min(720,p.dur[i].dk+ +b.dataset.n))}),yol:(i,b)=>plDeg(p=>{p.dur[i].yol=Math.max(0,p.dur[i].yol+ +b.dataset.n)}),
 yuk:i=>plDeg(p=>{i=+i;[p.dur[i-1],p.dur[i]]=[p.dur[i],p.dur[i-1]]}),asa:i=>plDeg(p=>{i=+i;[p.dur[i+1],p.dur[i]]=[p.dur[i],p.dur[i+1]]}),
 sil:i=>plDeg(p=>p.dur.splice(+i,1),'Durak çıkarıldı'),
 gbayar:()=>plDeg(p=>{const Z=zincir(p.bas,p.dur),d=Z.find(d=>by[d.e]?.vakit=='b')||Z.findLast(d=>by[d.e]?.vakit.includes('b')),g=gunes(p.tarih).bat;let b=dkk(p.bas)+Math.round((g-Math.min(40,d.dk*.6)-d.b)/5)*5;b=Math.max(300,Math.min(1435,b));p.bas=p2(Math.floor(b/60))+':'+p2(b%60)},'Başlangıç saati gün batımına göre kaydırıldı'),
 yapildi:()=>{const p=planBul();const es0=JSON.parse(JSON.stringify(V)),L=p.dur.filter(d=>by[d.e]);if(!L.length)return tost('Planda listeden eklenmiş durak yok');L.forEach(d=>kayDeg(d.e,{y:p.tarih}));tost(L.length+' etkinlik deftere yazıldı',['Geri al',()=>{L.forEach(d=>koy('k-'+d.e,es0['k-'+d.e]||null));ciz()}])},
 kopya:()=>kopyala(metin(planBul()),'Plan kopyalandı'),yedek:()=>kopyala(JSON.stringify({u:'birlikte-istanbul',v:1,veri:V}),'Yedek kopyalandı'),
 yukle:()=>{try{const o=JSON.parse($('#geriyukle').value);if(o.u!='birlikte-istanbul'||typeof o.veri!='object')throw 0;let n=0;
  for(const[k,v]of Object.entries(o.veri)){if(!v||typeof v!='object')continue;if(k.startsWith('k-')&&by[k.slice(2)]){const t={};if(v.f)t.f=1;if(/^\d{4}-\d\d-\d\d$/.test(v.y))t.y=v.y;if(v.p>=1&&v.p<=5)t.p=Math.round(v.p);if(v.n)t.n=String(v.n).slice(0,4000);koy(k,t);n++}
   else if(/^p-[a-z0-9]{4,30}$/.test(k)&&/^\d{4}-\d\d-\d\d$/.test(v.tarih)&&/^\d\d:\d\d$/.test(v.bas)&&Array.isArray(v.dur)){koy(k,{ad:String(v.ad||'Plan').slice(0,80),tarih:v.tarih,bas:v.bas,kim:KIM[v.kim]?v.kim:'s',dur:v.dur.map(d=>({e:by[d.e]?d.e:null,ad:String(d.ad).slice(0,80),dk:Math.min(720,Math.max(5,+d.dk||60)),yol:Math.min(600,Math.max(0,+d.yol||0)),n:String(d.n||'').slice(0,200)}))});n++}}
  ciz();tost(n+' kayıt yüklendi')}catch{tost('Bu metin geçerli bir yedek değil')}},
 ay:i=>{ayS=+i;ciz()}};
const son=()=>{const s=$('#son');if(s)s.innerHTML=sonuc()};
const tekrar=()=>{adet=12;const o=document.activeElement?.dataset,y=scrollY;ciz();scrollTo(0,y);if(o?.f)$('#f-'+o.f)?.focus();else if(o?.a)main.querySelector(`[data-a="${o.a}"][data-i="${o.i}"]`)?.focus()};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const{a,i}=b.dataset,akt=a+'|'+i+'|'+(b.dataset.n||'');A[a]?.(i,b,ev);
 if(!document.contains(b)&&document.activeElement==document.body)[...main.querySelectorAll('[data-a]')].find(x=>x.dataset.a+'|'+x.dataset.i+'|'+(x.dataset.n||'')==akt)?.focus({preventScroll:true})});
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.id!='ozel')return;const a=$('#o-ad').value.trim(),dk=Math.min(720,Math.max(5,+$('#o-dk').value||60));if(a)plDeg(p=>p.dur.push({e:null,ad:a,dk,yol:30,n:''}),'Durak eklendi')});
document.addEventListener('toggle',ev=>{if(ev.target.id=='ek')ekAcik=ev.target.open},true);
let zam=0;document.addEventListener('input',ev=>{const t=ev.target,d=t.dataset;if(d.f=='q'){F.q=t.value;adet=12;clearTimeout(zam);zam=setTimeout(son,120)}
 else if(d.n&&t.tagName=='TEXTAREA')kayDeg(d.n,{n:t.value.slice(0,4000)});else if(d.p=='ad'){const p=planBul();p.ad=t.value.slice(0,80)||'Planımız';planKoy(p);main.querySelector('h1').textContent=p.ad}});
document.addEventListener('change',ev=>{const t=ev.target,d=t.dataset;if(d.f&&d.f!='q'){if(d.f=='tarih'&&!t.value){t.value=F.tarih;return}F[d.f]=t.value;fKaydet();tekrar()}
 else if(d.p&&d.p!='ad'){if(!t.value){ciz();return}const i=t.id;plDeg(p=>{p[d.p]=t.value});$('#'+i)?.focus()}else if(d.t){if(t.value)kayDeg(d.t,{y:t.value});ciz()}else if(d.p=='ad')ciz()});
git();bagla();
if('serviceWorker'in navigator&&!window.claude&&/^https?:$/.test(location.protocol)&&self===top){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';const a=document.createElement('link');a.rel='apple-touch-icon';a.href='apple-touch-icon.png';document.head.append(l,a);navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
