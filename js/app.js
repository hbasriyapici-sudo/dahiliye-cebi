/* Arayüz */
const KD={k:['Konu','Konular','Konu anlatımı'],p:['Protokol','Protokoller','Acil protokol'],c:['Hesap','Hesaplar','Hesaplayıcı'],n:['Bilgi','Bilgi notları','Bilgi notu'],a:['Algoritma','Algoritmalar','Karar algoritması'],v:['Vaka','Vakalar','Vaka çalışması']};
const ALL=[...DOC,...PROTO.map(x=>({...x,k:'p'})),...CALC.map(x=>({...x,k:'c'}))];
const byId=Object.fromEntries(ALL.map(x=>[x.id,x]));
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/§[\w-]+/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&');
const kisa=t=>t.replace(/\s*\([^)]*\)$/,'');
for(const x of ALL){
 x._b=x._b?x._b.replace(/\*\*/g,'').replace(/\[\[[\w-]+\|([^\]]+)\]\]/g,'$1').replace(/\[\[[\w-]+\]\]/g,'').replace(/^\s*[=#?!-]\s?/gm,'').replace(/ \| /g,' · ').replace(/\s*\n\s*/g,' • ')
  :x.k=='p'?plain(x.L+' • '+x.S.map(s=>s[1]+': '+s[2].join(' • ')).join(' • ')):x.F.map(f=>f.l).join(' • ');
 x._t=fold(x.t);x._g=fold(x.tags+' '+CN[x.c]);x._f=fold(x._b)}
const wide=()=>matchMedia('(min-width:900px)').matches;
let cat=LS.get('dc:cat','all'),kind=LS.get('dc:kind','all'),q='',cur=null,listY=0;
if(cat!='all'&&cat!='fav'&&!CN[cat])cat='all';if(kind!='all'&&!KD[kind])kind='all';
const fav=new Set(LS.get('dc:fav',[])),acik=new Set();
const list=$('#list'),panel=$('#panel'),chips=$('#chips'),seg=$('#seg');
/* "§id" bağlantılarını hedefin adıyla yaz */
const bag=h=>h.replace(/href="#([\w-]+)">§[\w-]+</g,(m,id)=>`href="#${id}">${byId[id]?kisa(byId[id].t):id}<`);
const I=x=>bag(inl(x));

/* ---------- liste ve arama ---------- */
const inCat=x=>cat=='all'||(cat=='fav'?fav.has(x.id):x.c==cat),inKind=x=>kind=='all'||x.k==kind;
const bas=(s,t)=>{const i=s.indexOf(t);return i<0?0:i==0||/[^a-z0-9]/.test(s[i-1])?2:1};
function ara(){const T=fold(q).split(/\s+/).filter(Boolean);if(!T.length)return null;const out=[];
 for(const x of ALL){if(!inKind(x))continue;let sc=0,body=false,ok=true;
  for(const t of T){const a=bas(x._t,t),g=bas(x._g,t),f=bas(x._f,t);if(!(a||g||f)){ok=false;break}
   if(a)sc+=a*10;else if(g)sc+=g*4;else{sc+=f;body=true}}
  if(ok){if(x._t.startsWith(T[0]))sc+=8;out.push({x,sc,body,t:T.find(t=>!bas(x._t,t)&&!bas(x._g,t))})}}
 return out.sort((a,b)=>b.sc-a.sc)}
function parca(x,t){const i=x._f.indexOf(t);if(i<0||x._f.length!=x._b.length)return'';const a=Math.max(0,i-34),s=x._b.slice(a,i+t.length+46);const k=i-a;
 return `<span class="sn">${a?'…':''}${esc(s.slice(0,k))}<mark>${esc(s.slice(k,k+t.length))}</mark>${esc(s.slice(k+t.length))}…</span>`}
const sat=(x,ex='')=>`<a class="it${cur&&cur.id==x.id?' on':''}" href="#${x.id}"><span class="tt">${x.t}${ex}</span>${fav.has(x.id)?'<span class="st" aria-label="favori">★</span>':''}<span class="ty ${x.k}">${KD[x.k][0]}</span></a>`;
function renderChips(){chips.innerHTML=[['all','Tümü'],['fav','Favoriler']].concat(CATS).map(([k,l])=>`<button type="button" class="chip${cat==k?' on':''}" data-c="${k}" aria-pressed="${cat==k}">${l}</button>`).join('');
 seg.innerHTML=[['all','Hepsi'],['k','Konu'],['a','Algoritma'],['p','Protokol'],['c','Hesap'],['v','Vaka'],['n','Bilgi']].map(([k,l])=>`<button type="button" class="${kind==k?'on':''}" data-k="${k}" aria-pressed="${kind==k}">${l}</button>`).join('')}
function renderList(){const r=ara();
 if(r){$('#cnt').textContent=r.length+' sonuç';
  if(!r.length){list.innerHTML=`<div class="empty">“${esc(q)}” için sonuç yok.${kind!='all'?' Tür süzgecini “Hepsi” yapmayı deneyin.':' Etken madde, hastalık veya kısaltmayla deneyin.'}</div>`+note();return}
  const A=r.filter(y=>!y.body&&inCat(y.x)),D=cat=='all'?[]:r.filter(y=>!y.body&&!inCat(y.x)),B=r.filter(y=>y.body).slice(0,60);
  list.innerHTML=(A.length?`<div class="grp">Başlık ve konu</div>`+A.map(y=>sat(y.x)).join(''):'')+(D.length?`<div class="grp">Diğer yandallar</div>`+D.map(y=>sat(y.x)).join(''):'')+(B.length?`<div class="grp">İçeriğinde geçenler</div>`+B.map(y=>sat(y.x,parca(y.x,y.t))).join(''):'')+note();return}
 const L=ALL.filter(x=>inCat(x)&&inKind(x));$('#cnt').textContent=L.length+' sayfa';
 if(!L.length){list.innerHTML=`<div class="empty">${cat=='fav'?'Henüz favori yok. Bir sayfayı açıp “Favorilere ekle”ye dokunun.':'Bu yandalda bu türden sayfa yok.'}</div>`+note();return}
 const by=CATS.map(([k,l])=>[k,l,L.filter(x=>x.c==k)]).filter(g=>g[2].length);
 const katla=cat=='all';
 list.innerHTML=(katla&&kind=='all'?`<div class="mob">${hizli()}</div>`:'')+by.map(([k,l,a])=>katla?`<details class="gd" data-g="${k}"${acik.has(k)||(cur&&cur.c==k)?' open':''}><summary class="grp">${l}<span>${a.length}</span></summary>${a.map(x=>sat(x)).join('')}</details>`:`<div class="grp">${l}</div>`+a.map(x=>sat(x)).join('')).join('')+note()}
const note=()=>`<p class="note">Klinik karar desteğidir; doz ve kararları güncel kılavuz, ürün bilgisi, kurum protokolü ve hastanın özellikleriyle doğrulayın. <a href="#n-kaynak">Kaynakların doğrulanma durumu</a>. Girdiğiniz değerler ve notlar yalnız bu cihazda saklanır.${navigator.serviceWorker&&navigator.serviceWorker.controller?'<span class="off">✓ Çevrimdışı kullanıma hazır · v3</span>':''}</p>`;

/* ---------- ana sayfa ---------- */
const NOBET=['p-arrest','p-sok','p-sepsis','p-aks','p-tasi','p-bradi','p-inme','p-hiperk','p-dka','p-ugib','p-entubasyon','n-nobet'],SIK=['kan-gazi','sodyum','infuzyon','vanko','egfr','meld','opioid','birim'];
const ALGO=['a-sok','a-asitbaz','a-hipona','a-bilinc','a-gogus','a-aki'];
const gunVaka=()=>{const V=ALL.filter(x=>x.k=='v'),d=new Date;return V[Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5))%V.length].id};
const izg=a=>`<div class="qg">${a.map(id=>byId[id]).filter(Boolean).map(x=>`<a href="#${x.id}">${kisa(x.t)}</a>`).join('')}</div>`;
function hizli(){const f=[...fav].filter(i=>byId[i]),s=LS.get('dc:son',[]).filter(i=>byId[i]).slice(0,4);
 return `${s.length?`<h2>Son bakılanlar</h2>${izg(s)}`:''}${f.length?`<h2>Favoriler</h2>${izg(f)}`:''}<h2>Nöbette ilk bakılacaklar</h2>${izg(NOBET)}<h2>Adım adım karar</h2>${izg(ALGO)}<h2>Günün vakası</h2>${izg([gunVaka()])}<h2>Sık hesaplar</h2>${izg(SIK)}`}
const say=k=>ALL.filter(x=>x.k==k).length;
const home=()=>`<div class="home"><h1>Dahiliye Cebi</h1><p class="meta">${say('k')} konu anlatımı, ${say('a')} karar algoritması, ${say('p')} acil protokol, ${say('c')} hesaplayıcı, ${say('v')} vaka ve ${say('n')} bilgi notu. Aramaya “/” ile ulaşın; hastalık, ilaç veya kısaltma yazabilirsiniz.</p>${hizli()}</div>`;

/* ---------- sayfalar ---------- */
function head(T){return `<a class="back" href="#">← Listeye dön</a><div class="hd"><div><h1>${T.t}</h1><div class="meta">${CN[T.c]} · ${KD[T.k][2]}</div></div><button type="button" class="fav${fav.has(T.id)?' on':''}" id="fv">${fav.has(T.id)?'★ Favoride':'☆ Favorilere ekle'}</button></div>`}
const notum=id=>{const v=LS.get('dc:n:'+id,'');return `<details class="mn"${v?' open':''}><summary>Kendi notum</summary><textarea id="nt" rows="4" aria-label="Kendi notum" placeholder="Kurum dozu, telefon, püf noktası… Hasta kimliği yazmayın.">${esc(v)}</textarea><span class="meta" id="nts">Yalnız bu cihazda saklanır.</span></details>`};
function bagNot(id){const t=$('#nt');if(!t)return;t.oninput=()=>{const v=t.value;v.trim()?LS.set('dc:n:'+id,v):sil('dc:n:'+id);$('#nts').textContent='Kaydedildi'}}
const sil=k=>{try{localStorage.removeItem(k)}catch(e){}};

const tablo=R=>{const[h,...r]=R,c=h.length;return `<div class="scroll" tabindex="0" role="region" aria-label="Tablo"><table class="tb dt"><thead><tr>${h.map(x=>`<th>${I(x)}</th>`).join('')}</tr></thead><tbody>${r.map(w=>`<tr>${Array.from({length:c},(_,i)=>i?`<td>${I(w[i]||'')}</td>`:`<th scope="row">${I(w[0]||'')}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`};
function blok(x){let o='',u=false;for(const y of x){const li='l'in y||'w'in y;if(li&&!u){o+='<ul>';u=true}if(!li&&u){o+='</ul>';u=false}
 o+='l'in y?`<li>${I(y.l)}</li>`:'w'in y?`<li class="w">${I(y.w)}</li>`:y.t?tablo(y.t):`<p>${I(y.p)}</p>`}return o+(u?'</ul>':'')}
function ilgili(T){const s=new Set,src=T._s||JSON.stringify([T.O,T.B,T.W,T.K]);for(const m of src.matchAll(/\[\[([\w-]+)/g))if(byId[m[1]]&&m[1]!=T.id)s.add(m[1]);
 for(const x of ALL)if(x.id!=T.id&&s.size<12&&(x.k=='a'||x.k=='v'?x._s:x.k=='k'?JSON.stringify(x.B):'').includes('[['+T.id+']]'))s.add(x.id);return[...s].slice(0,12)}
function renderDoc(T){const r=ilgili(T);
 panel.innerHTML=head(T)+`<div class="doc"><p class="lead">${I(T.O)}</p>${T.K.length||r.length?`<aside class="rail">${T.K.length?`<section class="kr"><h2>Kritik noktalar</h2><ul>${T.K.map(x=>`<li>${I(x)}</li>`).join('')}</ul></section>`:''}${r.length?`<section class="rl"><h2>İlgili sayfalar</h2>${r.map(i=>`<a href="#${i}">${kisa(byId[i].t)}<span class="ty ${byId[i].k}">${KD[byId[i].k][0]}</span></a>`).join('')}</section>`:''}</aside>`:''}<div class="gov">${T.B.map(b=>`<section>${b.h?`<h2>${I(b.h)}</h2>`:''}${blok(b.x)}</section>`).join('')}${T.W.length?`<section class="ned"><h2>Neden, nasıl?</h2>${T.W.map(x=>`<p>${I(x)}</p>`).join('')}</section>`:''}${notum(T.id)}<p class="ref">Kaynak: ${T.ref}</p></div></div>`}
function renderProto(T){
 panel.innerHTML=head(T)+(T.L?`<p class="lead">${bag(T.L)}</p>`:'')+`<div class="route">${T.S.map(([ph,ti,it])=>`<div class="stp"><div class="pt">${ph}</div><div class="pc">${ti?`<h3>${ti}</h3>`:''}<ul>${it.map(x=>`<li>${bag(x)}</li>`).join('')}</ul></div></div>`).join('')}</div>${notum(T.id)}<p class="ref">Kaynak: ${T.ref}</p>`}

const iliski=T=>{const r=ilgili(T);return r.length?`<section class="rl"><h2>İlgili sayfalar</h2>${r.map(i=>`<a href="#${i}">${kisa(byId[i].t)}<span class="ty ${byId[i].k}">${KD[byId[i].k][0]}</span></a>`).join('')}</section>`:''};
const krit=(T,h)=>T.K.length?`<section class="kr"><h2>${h}</h2><ul>${T.K.map(x=>`<li>${I(x)}</li>`).join('')}</ul></section>`:'';
const git2=el=>{const b=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';el.scrollIntoView({block:'nearest',behavior:b})};

/* karar algoritması: yanıtlanan adımlar özet satırına iner, dokununca o adıma dönülür */
function renderAlg(T){const by=Object.fromEntries(T.N.map(n=>[n.ad,n]));let yol=[[T.N[0].ad,-1]];
 const madde=n=>n.x.length?`<ul>${n.x.map(x=>x[0]=='!'?`<li class="w">${I(x.slice(1).trim())}</li>`:`<li>${I(x)}</li>`).join('')}</ul>`:'';
 panel.innerHTML=head(T)+`<div class="akis"><p class="lead">${I(T.O)}</p><div id="ak"></div>${krit(T,'Kritik noktalar')}<details class="mn"><summary>Tüm dalları liste hâlinde göster</summary>${T.N.map(n=>`<section class="dal"><h3>${I(n.h)}</h3>${madde(n)}${n.o.length?`<p class="meta">${n.o.map(o=>`${I(o[0])} → <b>${I(by[o[1]].h)}</b>`).join('<br>')}</p>`:''}</section>`).join('')}</details>${iliski(T)}${notum(T.id)}<p class="ref">Kaynak: ${T.ref}</p></div>`;
 const ak=$('#ak');
 const ciz=odak=>{ak.innerHTML=yol.map(([a,s],i)=>{const n=by[a],son=i==yol.length-1;
   if(!son)return `<button type="button" class="gec ${n.lv}" data-g="${i}"><span>${I(n.h).replace(/<\/?a[^>]*>/g,'')}</span><b>${I(n.o[s][0])}</b></button>${n.lv?`<details class="gd2"><summary>Bu adımda yapılacaklar</summary>${madde(n)}</details>`:''}`;
   return `<section class="adim ${n.lv}" id="ad" tabindex="-1"><h2>${I(n.h)}</h2>${madde(n)}${n.w?`<p class="nd"><b>Neden?</b> ${I(n.w)}</p>`:''}${n.o.length?`<div class="sec">${n.o.map((o,j)=>`<button type="button" data-o="${j}">${I(o[0])}</button>`).join('')}</div>`:''}</section>`}).join('')+(yol.length>1?`<div class="fa"><button type="button" id="ag">Bir adım geri</button><button type="button" id="ab">Baştan başla</button></div>`:'');
  const g=$('#ag'),b=$('#ab');if(g)g.onclick=()=>{yol.pop();yol[yol.length-1][1]=-1;ciz(1)};if(b)b.onclick=()=>{yol=[[T.N[0].ad,-1]];ciz(1)};
  if(odak){const e=$('#ad');e.focus({preventScroll:true});git2(e)}};
 ak.onclick=e=>{const o=e.target.closest('[data-o]'),g=e.target.closest('[data-g]');
  if(o){const s=yol[yol.length-1],j=+o.dataset.o;s[1]=j;yol.push([by[s[0]].o[j][1],-1]);ciz(1)}
  else if(g){yol=yol.slice(0,+g.dataset.g+1);yol[yol.length-1][1]=-1;ciz(1)}};
 ciz()}

/* vaka: her soruda önce yanıt, sonra tüm seçeneklerin gerekçesi */
function renderVaka(T){const Y=[];
 const onc=LS.get('dc:vk:'+T.id,null);
 panel.innerHTML=head(T)+`<div class="akis"><p class="lead">${I(T.O)}</p>${onc!=null?`<p class="meta">Önceki sonucunuz: ${T.Q.length} sorudan ${onc} doğru.</p>`:''}<div id="vk"></div><div id="vs"></div>${notum(T.id)}<p class="ref">Kaynak: ${T.ref}<br>Kurgusal vakadır; gerçek bir hastaya ait değildir.</p></div>`;
 const vk=$('#vk');
 const soru=i=>{const q=T.Q[i],s=document.createElement('section');s.className='adim';s.tabIndex=-1;
  s.innerHTML=`<h2>${i+1}. ${I(q.h)}</h2><div class="sec">${q.o.map((o,j)=>`<button type="button" data-o="${j}">${I(o.t).replace(/<\/?a[^>]*>/g,'')}</button>`).join('')}</div>`;
  vk.appendChild(s);
  s.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||Y[i]!=null)return;const c=+b.dataset.o;Y[i]=q.o[c].d?1:0;
   s.querySelector('.sec').outerHTML=`<p class="snc ${Y[i]?'ok':'hi'}" role="status">${Y[i]?'Doğru':'Yanlış'}</p><ul class="cev">${q.o.map((o,j)=>`<li class="${o.d?'dg':j==c?'yn':''}"><b>${I(o.t)}</b>${o.d?' <em>doğru yanıt</em>':j==c?' <em>sizin yanıtınız</em>':''}<br>${I(o.n)}</li>`).join('')}</ul>${q.g?`<p class="nd"><b>Gidişat:</b> ${I(q.g)}</p>`:''}`;
   if(i+1<T.Q.length)soru(i+1);else bitir()}};
 const bitir=()=>{const p=Y.reduce((a,b)=>a+b,0);LS.set('dc:vk:'+T.id,p);
  $('#vs').innerHTML=`<section class="ned"><h2>${T.Q.length} sorudan ${p} doğru</h2><div class="fa"><button type="button" id="vt">Vakayı yeniden çöz</button></div></section>${krit(T,'Bu vakadan kalan')}${iliski(T)}`;$('#vt').onclick=()=>{renderVaka(T);bagNot(T.id);bagFav(T);yukari()}};
 soru(0)}

function fieldHTML(T,f){
 if(f.t=='n')return `<label class="f"><span>${f.l}</span><span class="in"><input id="i-${f.id}" type="number" inputmode="decimal" step="${f.st||'any'}"><em id="u-${f.id}">${typeof f.u=='function'?'':f.u||''}</em></span></label>`;
 if(f.t=='s')return `<label class="f s"><span>${f.l}</span><select id="i-${f.id}">${f.o.map((o,i)=>`<option value="${i}">${o[0]}</option>`).join('')}</select></label>`;
 return `<label class="ck"><input type="checkbox" id="i-${f.id}"><span>${f.l}</span>${T.pts&&!f.x?`<b>${f.p<0?'−':'+'}${String(Math.abs(f.p)).replace('.',',')}</b>`:''}</label>`}
function setRaw(f,r){const el=$('#i-'+f.id);if(!el)return;if(f.t=='b')el.checked=!!r;else el.value=r}
function getRaw(f){const el=$('#i-'+f.id);return f.t=='b'?el.checked:el.value}
function readV(T){const v={};let S=0;for(const f of T.F){const el=$('#i-'+f.id);let x;if(f.t=='n')x=el.value===''?NaN:parseFloat(String(el.value).replace(',','.'));else if(f.t=='s')x=f.o[+el.value]?f.o[+el.value][1]:f.o[0][1];else x=el.checked?f.p:0;v[f.id]=x;if(f.t!='n'&&!f.x&&typeof x=='number')S+=x}return[v,S]}
function renderCalc(T){
 panel.innerHTML=head(T)+`<div class="calc"><form class="fields" id="fm" autocomplete="off">${T.F.map(f=>fieldHTML(T,f)).join('')}<div class="fa"><button type="button" id="rst">Örnek değerlere dön</button><button type="button" id="clr">Temizle</button></div></form><div class="out"><section class="res none" id="res" aria-live="polite"></section><section class="det" id="det"></section></div></div><div class="mini" id="mini"></div>${notum(T.id)}<p class="ref">Kaynak: ${T.ref}<br>Açılışta örnek değerler gösterilir; kendi hastanızın değerleriyle değiştirin.</p>`;
 const st=LS.get('dc:v:'+T.id,null);
 for(const f of T.F)setRaw(f,st&&st[f.id]!==undefined?st[f.id]:f.d);
 const fm=$('#fm');
 const up=e=>{if(e&&T.on&&e.target&&e.target.id)T.on(e.target.id.slice(2),(id,val)=>setRaw(T.F.find(f=>f.id==id),val));compute(T)};
 fm.addEventListener('input',up);fm.addEventListener('change',up);fm.addEventListener('submit',e=>e.preventDefault());
 $('#rst').onclick=()=>{for(const f of T.F)setRaw(f,f.d);compute(T)};
 $('#clr').onclick=()=>{for(const f of T.F)if(f.t=='n')setRaw(f,'');else if(f.t=='b')setRaw(f,false);else setRaw(f,0);compute(T)};
 compute(T)}
function compute(T){const[v,S]=readV(T);const raw={};for(const f of T.F)raw[f.id]=getRaw(f);LS.set('dc:v:'+T.id,raw);
 for(const f of T.F)if(typeof f.u=='function'){const e=$('#u-'+f.id);if(e)e.textContent=f.u(v)}
 let R;try{R=T.f(v,S)}catch(e){R=NEED}
 const lv=R.lv||'none',res=$('#res');res.className='res '+lv;
 res.innerHTML=`<div class="rv"><span class="big${String(R.v).length>7?' uz':''}">${R.v}</span><span class="un">${R.u||''}</span></div><div class="rh">${R.h}</div>${R.p!=null&&Number.isFinite(R.p)?`<div class="meter" aria-hidden="true"><i style="left:${(R.p*100).toFixed(1)}%"></i></div>`:''}${R.rows?`<table class="rows">${R.rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`:''}<button type="button" class="cp" id="cp">Sonucu kopyala</button>`;
 $('#det').innerHTML=R.d||'';
 const mi=$('#mini');mi.className='mini on '+lv;mi.innerHTML=`<b>${R.v}</b><span>${R.u?R.u+' · ':''}${R.h}</span>`;
 $('#cp').onclick=e=>{const tx=s=>{const d=document.createElement('div');d.innerHTML=String(s);return d.textContent};
  const inp=T.F.map(f=>{const x=$('#i-'+f.id);const val=f.t=='s'?f.o[+x.value][0]:f.t=='b'?(x.checked?'var':''):x.value;if(!val)return'';const u=typeof f.u=='function'?f.u(v):f.u||'';return tx(f.l)+': '+val+(f.t=='n'&&u?' '+u:'')}).filter(Boolean).join('; ');
  const t=`${T.t}: ${tx(R.v)} ${tx(R.u||'')} — ${tx(R.h)}`+(R.rows?'\n'+R.rows.map(r=>tx(r[0])+': '+tx(r[1])).join('; '):'')+'\nGirdiler: '+inp;copyTxt(t,e.currentTarget)}}
function copyTxt(t,btn){const eski=btn.textContent,ok=()=>{btn.textContent='Kopyalandı';setTimeout(()=>{btn.textContent=eski},1600)};
 const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();r?ok():btn.textContent='Kopyalanamadı'};
 try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}}

/* ---------- notlarım ---------- */
const serbest=()=>LS.get('dc:serbest',[]);
const sayfaNot=()=>{const o={};for(const x of ALL){const v=LS.get('dc:n:'+x.id,'');if(v)o[x.id]=v}return o};
function renderNotlar(msg){const F=serbest(),P0=sayfaNot(),k=Object.keys(P0);
 panel.innerHTML=`<a class="back" href="#">← Listeye dön</a><div class="nots"><h1>Notlarım</h1><p class="lead"><b>Hasta adı, T.C. kimlik veya dosya numarası yazmayın.</b> Notlar yalnız bu cihazın tarayıcısında durur; tarayıcı verisi silinirse kaybolur, yedeği kopyalayın.</p>
 <form id="yn"><label class="f"><span>Başlık</span><input class="tx" id="yb" maxlength="80" placeholder="ör. Mikrobiyoloji dahili"></label><label class="f"><span>Not</span><textarea id="yx" rows="3"></textarea></label><button class="bt" type="submit">Notu ekle</button></form>
 ${F.length?`<h2>Serbest notlar</h2>${F.map((n,i)=>`<article class="nk"><h3>${esc(n.t||'Başlıksız')}</h3><p>${esc(n.x)}</p><button type="button" class="sl" data-i="${i}">Sil</button></article>`).join('')}`:''}
 ${k.length?`<h2>Sayfalara yazdıklarım</h2>${k.map(i=>`<article class="nk"><h3><a href="#${i}">${byId[i].t}</a></h3><p>${esc(P0[i])}</p></article>`).join('')}`:''}
 ${!F.length&&!k.length?'<p class="meta">Henüz not yok. Her sayfanın altındaki “Kendi notum” alanı da burada toplanır.</p>':''}
 <h2>Yedek</h2><div class="fa"><button type="button" id="yd">Yedeği kopyala</button></div><label class="f"><span>Yedekten geri yükle: kopyaladığınız metni yapıştırın</span><textarea id="yy" rows="3"></textarea></label><div class="fa"><button type="button" id="yg">Geri yükle</button></div><p class="meta" role="status" id="ym">${msg||''}</p></div>`;
 $('#yn').onsubmit=e=>{e.preventDefault();const t=$('#yb').value.trim(),x=$('#yx').value.trim();if(!t&&!x)return;LS.set('dc:serbest',[{t,x},...serbest()]);renderNotlar()};
 panel.querySelectorAll('.sl').forEach(b=>b.onclick=()=>{if(b.dataset.s){const a=serbest();a.splice(+b.dataset.i,1);LS.set('dc:serbest',a);renderNotlar();return}b.dataset.s=1;b.textContent='Silmek için yeniden dokunun';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='Sil'}},4000)});
 $('#yd').onclick=e=>copyTxt(JSON.stringify({dahiliyeCebi:2,serbest:serbest(),sayfa:sayfaNot(),favori:[...fav]}),e.currentTarget);
 $('#yg').onclick=()=>{let d;try{d=JSON.parse($('#yy').value)}catch(e){}
  if(!d||!d.dahiliyeCebi){$('#ym').textContent='Bu metin bir Dahiliye Cebi yedeği değil. “Yedeği kopyala” ile alınan metnin tamamını yapıştırın.';return}
  const S0=serbest(),var0=new Set(S0.map(n=>n.t+'\n'+n.x)),yeni=(Array.isArray(d.serbest)?d.serbest:[]).filter(n=>n&&typeof n=='object').map(n=>({t:String(n.t||''),x:String(n.x||'')})).filter(n=>!var0.has(n.t+'\n'+n.x));
  LS.set('dc:serbest',[...S0,...yeni]);let c=yeni.length;
  for(const[i,x]of Object.entries(d.sayfa||{}))if(byId[i]){const m=LS.get('dc:n:'+i,'');if(m!=x&&!m.includes(x)){LS.set('dc:n:'+i,m?m+'\n'+x:String(x));c++}}
  for(const i of Array.isArray(d.favori)?d.favori:[])if(byId[i])fav.add(i);LS.set('dc:fav',[...fav]);renderList();renderNotlar(c+' not geri yüklendi; mevcut notlar korundu.')}}

/* ---------- gezinme ---------- */
function bagFav(T){$('#fv').onclick=()=>{fav.has(T.id)?fav.delete(T.id):fav.add(T.id);LS.set('dc:fav',[...fav]);const b=$('#fv');b.classList.toggle('on',fav.has(T.id));b.textContent=fav.has(T.id)?'★ Favoride':'☆ Favorilere ekle';renderList()};}
function show(id){const T=byId[id];const acikti=document.body.classList.contains('open');
 if(id=='notlarim'){if(!acikti)listY=scrollY;cur=null;document.body.classList.add('open');renderNotlar();renderList();yukari();document.title='Notlarım · Dahiliye Cebi';return}
 if(!T){cur=null;document.body.classList.remove('open');panel.innerHTML=home();renderList();document.title='Dahiliye Cebi';if(!wide())scrollTo(0,listY);return}
 if(!acikti)listY=scrollY;cur=T;document.body.classList.add('open');
 LS.set('dc:son',[id,...LS.get('dc:son',[]).filter(i=>i!=id)].slice(0,8));
 ({c:renderCalc,p:renderProto,a:renderAlg,v:renderVaka}[T.k]||renderDoc)(T);bagNot(id);
 bagFav(T);
 const sy=list.parentNode.scrollTop;renderList();list.parentNode.scrollTop=sy;if(wide()){const o=list.querySelector('.it.on');if(o)o.scrollIntoView({block:'nearest'})}yukari();document.title=T.t+' · Dahiliye Cebi'}
function yukari(){panel.scrollTop=0;if(!wide())scrollTo(0,0)}
const listeyeDon=()=>{if(!wide()&&document.body.classList.contains('open')){listY=0;if(location.hash.length>1)location.hash='';else show('')}};
chips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;cat=c.dataset.c;LS.set('dc:cat',cat);renderChips();renderList();listeyeDon();list.parentNode.scrollTop=0;chips.querySelector('.on').scrollIntoView({block:'nearest',inline:'center'})});
seg.addEventListener('click',e=>{const c=e.target.closest('button');if(!c)return;kind=c.dataset.k;LS.set('dc:kind',kind);renderChips();renderList()});
list.addEventListener('click',e=>{const d=e.target.closest('summary')&&e.target.closest('.gd');if(d)d.open?acik.delete(d.dataset.g):acik.add(d.dataset.g)});
const si=$('#q');
si.addEventListener('input',()=>{q=si.value;renderList();list.parentNode.scrollTop=0;if(!wide())document.body.classList.toggle('open',!q.trim()&&!!(cur||location.hash=='#notlarim'))});
si.addEventListener('keydown',e=>{if(e.key=='Enter'){const r=ara();if(r&&r[0]){git(r[0].x.id);si.blur()}}});
/* aynı sayfaya yeniden dokunulursa hashchange oluşmaz */
function git(id){location.hash.slice(1)==id?show(id):location.hash=id}
list.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')==location.hash&&!wide()){e.preventDefault();show(location.hash.slice(1))}});
document.addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();si.focus()}});
addEventListener('hashchange',()=>show(location.hash.slice(1)));
renderChips();show(location.hash.slice(1));
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>{try{navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{if(!q)renderList()}).catch(()=>{})}catch(e){}});
