/* Arayüz */
const KD={k:['Konu','Konular','Konu anlatımı'],a:['Algoritma','Algoritmalar','Karar algoritması'],p:['Protokol','Protokoller','Protokol'],g:['Kılavuz','Kılavuzlar','Kılavuz özeti'],v:['Vaka','Vakalar','Vaka çalışması'],c:['Hesap','Hesaplar','Hesaplayıcı'],n:['Sınıflama','Sınıflamalar ve tablolar','Sınıflama ve tablo']};
const ALL=[...DOC,...PROTO.map(x=>({...x,k:'p'})),...CALC.map(x=>({...x,k:'c'}))];
const byId=Object.fromEntries(ALL.map(x=>[x.id,x]));
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/§[\w-]+/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&');
const kisa=t=>t.replace(/\s*\([^)]*\)$/,'');
for(const x of ALL){
 x._b=x._b?x._b.replace(/\*\*/g,'').replace(/\[\[[\w-]+\|([^\]]+)\]\]/g,'$1').replace(/\[\[[\w-]+\]\]/g,'').replace(/^\s*[=#?!-]\s?(!\s)?/gm,'').replace(/ \| /g,' · ').replace(/\s*\n\s*/g,' • ')
  :x.F.map(f=>f.l).join(' • ');
 x._t=fold(x.t);x._g=fold(x.tags+' '+CN[x.c]);x._f=fold(x._b)}
const wide=()=>matchMedia('(min-width:900px)').matches;
let cat='all',kind='all',q='',cur=null,listY=0;
const fav=new Set(LS.get('gr:fav',[]));
const list=$('#list'),panel=$('#panel'),chips=$('#chips'),seg=$('#seg');
/* "§id" bağlantılarını hedefin adıyla yaz */
const bag=h=>h.replace(/href="#([\w-]+)">§[\w-]+</g,(m,id)=>`href="#${id}">${byId[id]?kisa(byId[id].t):id}<`);
const I=x=>bag(inl(x)).replace(/DOI (10\.\d{4,}\/[^\s<,;]*[^\s<,;.)])/g,'<a href="https://doi.org/$1" target="_blank" rel="noopener">DOI $1</a>');
const doi=x=>'Kaynak: '+I(x);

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
const sat=(x,ex='',tur=1)=>`<a class="it${cur&&cur.id==x.id?' on':''}" href="#${x.id}"><span class="tt">${x.t}${ex}</span>${fav.has(x.id)?'<span class="st" aria-label="favori">★</span>':''}${x.k=='g'?`<span class="ty">${x.yil}</span>`:tur?`<span class="ty">${KD[x.k][0]}</span>`:''}</a>`;
const CA=k=>k=='all'?'#':'#b-'+k;
function renderChips(){chips.innerHTML=[['all','Ana sayfa'],['fav','Favoriler']].concat(CATS).map(([k,l])=>`<a class="chip${cat==k?' on':''}" href="${CA(k)}"${cat==k?' aria-current="true"':''}>${l}</a>`).join('');
 seg.innerHTML=[['all','Hepsi']].concat(Object.entries(KD).map(([k,v])=>[k,v[0]])).map(([k,l])=>`<button type="button" class="${kind==k?'on':''}" data-k="${k}" aria-pressed="${kind==k}">${l}</button>`).join('');
 ortala()}
const ortala=()=>{const o=chips.querySelector('.on');if(!o)return;const a=o.getBoundingClientRect(),c=chips.getBoundingClientRect();chips.scrollLeft+=a.left-c.left-(c.width-a.width)/2};
if(document.fonts)document.fonts.ready.then(()=>ortala());
const turlu=(L,f)=>Object.entries(KD).map(([k,v])=>[v[1],L.filter(x=>x.k==k)]).filter(g=>g[1].length).map(([l,a])=>f(l,a)).join('');
function renderList(){const r=ara();
 if(r){$('#cnt').textContent=r.length+' sonuç';
  if(!r.length){list.innerHTML=`<div class="empty">“${esc(q)}” için sonuç yok.${kind!='all'?' Tür süzgecini “Hepsi” yapmayı deneyin.':' Hastalık, etken madde veya kısaltmayla deneyin.'}</div>`+note();return}
  const A=r.filter(y=>!y.body),B=r.filter(y=>y.body).slice(0,60);
  list.innerHTML=(A.length?`<div class="grp">Başlığı eşleşenler</div>`+A.map(y=>sat(y.x)).join(''):'')+(B.length?`<div class="grp">İçeriğinde geçenler</div>`+B.map(y=>sat(y.x,parca(y.x,y.t))).join(''):'')+note();return}
 const L=ALL.filter(x=>inCat(x)&&inKind(x));$('#cnt').textContent=L.length+' sayfa';
 const bas=cat!='all'?`<div class="bb"><h1>${cat=='fav'?'Favoriler':CN[cat]}</h1></div>`:'';
 if(!L.length){list.innerHTML=bas+`<div class="empty">${cat=='fav'?'Henüz favori yok. Bir sayfayı açıp “Favorilere ekle”ye dokunun.':'Bu bölümde bu türden sayfa yok.'}</div>`+note();return}
 const g=(l,a)=>`<div class="grp">${l}</div>`+a.map(x=>sat(x,'',0)).join('');
 if(cat=='all'&&kind=='all'){list.innerHTML=`<div class="mob">${home()}</div><div class="masa">${CATS.map(([k,l])=>`<a class="it bl" href="${CA(k)}"><span class="tt">${l}</span><span class="ty">${ALL.filter(x=>x.c==k).length}</span></a>`).join('')}</div>`+note();return}
 list.innerHTML=bas+(kind=='all'?turlu(L,g):CATS.map(([k,l])=>[l,L.filter(x=>x.c==k)]).filter(y=>y[1].length).map(y=>g(...y)).join(''))+note()}
const note=()=>`<p class="note">Klinik karar desteğidir; doz ve kararları güncel kılavuz, ürün bilgisi ve kurum protokolüyle doğrulayın. <a href="#n-kaynak">Bu rehber nasıl doğrulandı?</a> Girdiğiniz değerler ve notlar yalnız bu cihazda saklanır.${navigator.serviceWorker&&navigator.serviceWorker.controller?'<span class="off">✓ Çevrimdışı kullanıma hazır </span>':''}</p>`;

/* ---------- ana sayfa ---------- */
const ACIL=['p-ugib','p-varis','p-asuk','p-kolanjit','p-pankreatit','p-alf','p-agis','p-hrs','p-yabanci','p-perforasyon'],KARAR=['a-enzim','a-sarilik','a-ibh','a-kist','a-aki','a-reflu'],SIK=['meld','child-pugh','fib4','kaph','gbs','polip-aralik','ilac-kes','clif'];
const YENI=()=>ALL.filter(x=>x.k=='g'&&/202[67]/.test(x.yil)).sort((a,b)=>String(b.yil).localeCompare(String(a.yil))).slice(0,8);
const gunVaka=()=>{const V=ALL.filter(x=>x.k=='v'),d=new Date;return V[Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5))%V.length]};
const izg=a=>`<div class="qg">${a.map(x=>typeof x=='string'?byId[x]:x).filter(Boolean).map(x=>`<a href="#${x.id}">${kisa(x.t)}${x.k=='g'?`<small>${x.kurum}, ${x.yil}</small>`:''}</a>`).join('')}</div>`;
const say=k=>ALL.filter(x=>x.k==k).length;
/* sindirim sistemi haritası: her organ kendi bölümüne gider */
const o=(k,ad,ic)=>`<a href="#b-${k}" class="org" aria-label="${ad}">${ic}</a>`;
const HARITA=`<svg class="harita" viewBox="0 0 420 540" role="group" aria-label="Sindirim sistemi haritası: bir organa dokununca bölümü açılır">
${o('ozo','Özofagus','<path class="kas" d="M206 14C204 62 205 108 222 158" stroke-width="22"/><path class="isik" d="M203 20C201 62 202 104 216 146"/><path class="lid" d="M221 52H262"/><text x="268" y="58">Özofagus</text>')}
${o('pank','Pankreas','<path class="pan" d="M164 326C168 300 204 306 240 306C282 306 306 288 332 272C350 266 352 286 338 298C312 322 262 334 218 334C202 350 166 354 164 326Z"/><path class="kanal" d="M178 328C224 322 292 322 334 284"/><path class="lid" d="M338 296L352 312"/><text x="346" y="330" class="sag">Pankreas</text>')}
${o('mide','Mide ve duodenum','<path class="kas" d="M180 272C148 268 142 292 144 320C146 350 166 360 200 358" stroke-width="21"/><path class="mid" d="M212 152C226 160 228 150 236 138C254 112 306 112 322 156C338 206 320 262 274 286C240 302 204 296 176 282C168 274 172 262 182 262C214 266 244 256 240 226C238 200 222 186 210 168C206 158 206 152 212 152Z"/><path class="isik" d="M262 134C292 128 310 150 314 182"/><path class="kiv" d="M252 156C272 186 276 224 250 260M276 146C300 182 302 228 270 268"/><text x="266" y="216" class="ust">Mide</text>')}
${o('hep','Karaciğer','<path class="kar" d="M46 168C54 116 128 92 190 112C216 120 246 124 264 138C256 168 222 176 196 196C172 216 150 246 112 262C82 274 54 268 48 244C42 218 42 192 46 168Z"/><path class="isik" d="M66 160C84 128 130 116 172 122"/><path class="kiv" d="M186 114C184 144 186 168 192 196"/><text x="112" y="196" class="ust">Karaciğer</text>')}
${o('safra','Safra yolları','<path class="duk" d="M176 206C172 236 172 276 166 318M172 244C162 246 156 246 148 244"/><path class="saf" d="M150 240C136 226 112 236 104 262C96 290 120 302 134 284C142 272 152 258 150 240Z"/><path class="lid" d="M108 284L74 304"/><text x="16" y="322">Safra yolları</text>')}
${o('kolon','Kolon ve anorektal','<path class="kol" d="M92 470C84 440 86 400 90 372C96 350 124 358 150 376C196 400 250 396 292 366C318 346 332 362 330 392C330 430 336 456 316 478C292 500 262 470 240 482C222 492 220 506 220 532"/><path class="hav" d="M92 470C84 440 86 400 90 372C96 350 124 358 150 376C196 400 250 396 292 366C318 346 332 362 330 392C330 430 336 456 316 478C292 500 262 470 240 482C222 492 220 506 220 532"/><path class="kas" d="M84 484C76 494 78 506 86 512" stroke-width="8"/><path class="lid" d="M342 424H360"/><text x="364" y="430">Kolon</text>')}
${o('ince','İnce bağırsak','<path class="inc" d="M200 412C172 404 140 404 132 420C128 438 160 430 188 434C226 440 290 420 294 440C296 458 244 448 214 456C186 462 146 444 132 462C126 480 160 478 196 474"/><path class="isik" d="M140 416C156 408 180 408 196 414M196 434C232 438 270 428 288 434M138 458C156 450 186 462 214 454"/><path class="lid" d="M146 484L118 510"/><text x="68" y="532">İnce bağırsak</text>')}
</svg>`;
function home(){const f=[...fav].filter(i=>byId[i]),s=LS.get('gr:son',[]).filter(i=>byId[i]).slice(0,4),H=['ozo','mide','ince','kolon','hep','safra','pank'];
 return `<div class="ev"><section class="alan"><div class="hw">${HARITA}</div><div class="yn"><h1>Bir organ seçin</h1><p>${say('k')} konu, ${say('p')} protokol, ${say('a')} algoritma, ${say('v')} vaka, ${say('g')} kılavuz özeti, ${say('c')} hesaplayıcı.</p><nav class="dig" aria-label="Diğer bölümler">${CATS.filter(c=>!H.includes(c[0])).map(([k,l])=>`<a href="#b-${k}">${l}</a>`).join('')}</nav></div></section>
 <div class="alt">${s.length?`<h2>Son bakılanlar</h2>${izg(s)}`:''}${f.length?`<h2>Favoriler</h2>${izg(f)}`:''}<h2>Acilde ve girişimde</h2>${izg(ACIL)}<h2>Yeni kılavuzlar</h2>${izg(YENI())}<h2>Adım adım karar</h2>${izg(KARAR)}<h2>Günün vakası</h2>${izg([gunVaka()])}<h2>Sık hesaplar</h2>${izg(SIK)}</div></div>`}
const bolum=()=>{const L=ALL.filter(inCat);return `<div class="ev"><div class="alt"><h1>${cat=='fav'?'Favoriler':CN[cat]}</h1>${L.length?turlu(L,(l,a)=>`<h2>${l}</h2>${izg(a)}`):'<p class="meta">Henüz favori yok. Bir sayfayı açıp “Favorilere ekle”ye dokunun.</p>'}</div></div>`};

/* ---------- sayfalar ---------- */
function head(T){return `<a class="back" href="${CA(cat)}">← ${cat=='all'?'Ana sayfa':cat=='fav'?'Favoriler':CN[cat]}</a><div class="hd"><div><h1>${T.t}</h1><div class="meta"><a href="#b-${T.c}">${CN[T.c]}</a> · ${KD[T.k][2]}</div></div><button type="button" class="fav${fav.has(T.id)?' on':''}" id="fv">${fav.has(T.id)?'★ Favoride':'☆ Favorilere ekle'}</button></div>`}
const notum=id=>{const v=LS.get('gr:n:'+id,'');return `<details class="mn"${v?' open':''}><summary>Kendi notum</summary><textarea id="nt" rows="4" aria-label="Kendi notum" placeholder="Kurum dozu, telefon, püf noktası… Hasta kimliği yazmayın.">${esc(v)}</textarea><span class="meta" id="nts">Yalnız bu cihazda saklanır.</span></details>`};
function bagNot(id){const t=$('#nt');if(!t)return;t.oninput=()=>{const v=t.value;v.trim()?LS.set('gr:n:'+id,v):sil('gr:n:'+id);$('#nts').textContent='Kaydedildi'}}
const sil=k=>{try{localStorage.removeItem(k)}catch(e){}};

const tablo=R=>{const[h,...r]=R,c=h.length;return `<div class="scroll" tabindex="0" role="region" aria-label="Tablo"><table class="tb dt"><thead><tr>${h.map(x=>`<th>${I(x)}</th>`).join('')}</tr></thead><tbody>${r.map(w=>`<tr>${Array.from({length:c},(_,i)=>i?`<td>${I(w[i]||'')}</td>`:`<th scope="row">${I(w[0]||'')}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`};
function blok(x){let o='',u=false;for(const y of x){const li='l'in y||'w'in y;if(li&&!u){o+='<ul>';u=true}if(!li&&u){o+='</ul>';u=false}
 o+='l'in y?`<li>${I(y.l)}</li>`:'w'in y?`<li class="w">${I(y.w)}</li>`:y.t?tablo(y.t):`<p>${I(y.p)}</p>`}return o+(u?'</ul>':'')}
function ilgili(T){const s=new Set,src=T._s||JSON.stringify([T.O,T.B,T.W,T.K]);for(const m of src.matchAll(/\[\[([\w-]+)/g))if(byId[m[1]]&&m[1]!=T.id)s.add(m[1]);
 for(const x of ALL)if(x.id!=T.id&&s.size<12&&(x._s&&x.k!='g'?x._s:x.k=='k'||x.k=='g'?JSON.stringify(x.B):'').includes('[['+T.id+']]'))s.add(x.id);return[...s].slice(0,12)}
function renderDoc(T){const r=ilgili(T);
 const kim=T.k=='g'?`<div class="kun"><span><b>${T.kurum}</b> ${T.yil}</span>${T.doi?`<a href="https://doi.org/${T.doi}" target="_blank" rel="noopener">doi.org/${T.doi}</a>`:''}<a class="rz ${DRM[T.dr][1]}" href="#n-kaynak">${DRM[T.dr][0]}</a></div>`:'';
 const bas=T.B.filter(b=>b.h);
 panel.innerHTML=head(T)+kim+`<div class="doc"><p class="lead">${I(T.O)}</p>${T.K.length||r.length?`<aside class="rail">${T.K.length?`<section class="kr"><h2>Kritik noktalar</h2><ul>${T.K.map(x=>`<li>${I(x)}</li>`).join('')}</ul></section>`:''}${bas.length>3?`<nav class="toc" aria-label="Bu sayfada"><h2>Bu sayfada</h2>${bas.map((b,i)=>`<button type="button" data-h="${i}">${plain(I(b.h)).replace(/\s*\(DOI.*?\)\s*(?=$|·)/g,'')}</button>`).join('')}</nav>`:''}${r.length?`<section class="rl"><h2>İlgili sayfalar</h2>${r.map(i=>`<a href="#${i}">${kisa(byId[i].t)}<span class="ty ${byId[i].k}">${KD[byId[i].k][0]}</span></a>`).join('')}</section>`:''}</aside>`:''}<div class="gov">${T.B.map(b=>`<section>${b.h?`<h2>${I(b.h)}</h2>`:''}${blok(b.x)}</section>`).join('')}${T.W.length?`<section class="ned"><h2>Neden, nasıl?</h2>${T.W.map(x=>`<p>${I(x)}</p>`).join('')}</section>`:''}${notum(T.id)}<p class="ref">${doi(T.ref)}</p></div></div>`;
 const hs=[...panel.querySelectorAll('.gov h2')].filter(h=>!h.closest('.ned'));panel.querySelectorAll('.toc button').forEach(b=>b.onclick=()=>hs[+b.dataset.h].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}))}
function renderProto(T){
 panel.innerHTML=head(T)+`<div class="prt"><p class="lead">${I(T.L)}</p><div class="route">${T.S.map(([ph,ti,it])=>`<div class="stp"><div class="pt">${I(ph)}</div><div class="pc">${ti?`<h3>${I(ti)}</h3>`:''}<ul>${it.map(x=>x[0]=='!'?`<li class="w">${I(x.slice(1).trim())}</li>`:`<li>${I(x)}</li>`).join('')}</ul></div></div>`).join('')}</div>${krit(T,'Kritik noktalar')}${T.W.length?`<section class="ned"><h2>Neden, nasıl?</h2>${T.W.map(x=>`<p>${I(x)}</p>`).join('')}</section>`:''}${iliski(T)}${notum(T.id)}<p class="ref">${doi(T.ref)}</p></div>`}

const iliski=T=>{const r=ilgili(T);return r.length?`<section class="rl"><h2>İlgili sayfalar</h2>${r.map(i=>`<a href="#${i}">${kisa(byId[i].t)}<span class="ty ${byId[i].k}">${KD[byId[i].k][0]}</span></a>`).join('')}</section>`:''};
const krit=(T,h)=>T.K.length?`<section class="kr"><h2>${h}</h2><ul>${T.K.map(x=>`<li>${I(x)}</li>`).join('')}</ul></section>`:'';
const git2=el=>{const b=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';el.scrollIntoView({block:'nearest',behavior:b})};

/* karar algoritması: yanıtlanan adımlar özet satırına iner, dokununca o adıma dönülür */
function renderAlg(T){const by=Object.fromEntries(T.N.map(n=>[n.ad,n]));let yol=[[T.N[0].ad,-1]];
 const madde=n=>n.x.length?`<ul>${n.x.map(x=>x[0]=='!'?`<li class="w">${I(x.slice(1).trim())}</li>`:`<li>${I(x)}</li>`).join('')}</ul>`:'';
 panel.innerHTML=head(T)+`<div class="akis"><p class="lead">${I(T.O)}</p><div id="ak"></div>${krit(T,'Kritik noktalar')}<details class="mn"><summary>Tüm dalları liste hâlinde göster</summary>${T.N.map(n=>`<section class="dal"><h3>${I(n.h)}</h3>${madde(n)}${n.o.length?`<p class="meta">${n.o.map(o=>`${I(o[0])} → <b>${I(by[o[1]].h)}</b>`).join('<br>')}</p>`:''}</section>`).join('')}</details>${iliski(T)}${notum(T.id)}<p class="ref">${doi(T.ref)}</p></div>`;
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
 const onc=LS.get('gr:vk:'+T.id,null);
 panel.innerHTML=head(T)+`<div class="akis"><p class="lead">${I(T.O)}</p>${onc!=null?`<p class="meta">Önceki sonucunuz: ${T.Q.length} sorudan ${onc} doğru.</p>`:''}<div id="vk"></div><div id="vs"></div>${notum(T.id)}<p class="ref">${doi(T.ref)}<br>Kurgusal vakadır; gerçek bir hastaya ait değildir.</p></div>`;
 const vk=$('#vk');
 const soru=i=>{const q=T.Q[i],s=document.createElement('section');s.className='adim';s.tabIndex=-1;
  s.innerHTML=`<h2>${i+1}. ${I(q.h)}</h2><div class="sec">${q.o.map((o,j)=>`<button type="button" data-o="${j}">${I(o.t).replace(/<\/?a[^>]*>/g,'')}</button>`).join('')}</div>`;
  vk.appendChild(s);
  s.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||Y[i]!=null)return;const c=+b.dataset.o;Y[i]=q.o[c].d?1:0;
   s.querySelector('.sec').outerHTML=`<p class="snc ${Y[i]?'ok':'hi'}" role="status">${Y[i]?'Doğru':'Yanlış'}</p><ul class="cev">${q.o.map((o,j)=>`<li class="${o.d?'dg':j==c?'yn':''}"><b>${I(o.t)}</b>${o.d?' <em>doğru yanıt</em>':j==c?' <em>sizin yanıtınız</em>':''}<br>${I(o.n)}</li>`).join('')}</ul>${q.g?`<p class="nd"><b>Gidişat:</b> ${I(q.g)}</p>`:''}`;
   if(i+1<T.Q.length)soru(i+1);else bitir()}};
 const bitir=()=>{const p=Y.reduce((a,b)=>a+b,0);LS.set('gr:vk:'+T.id,p);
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
 panel.innerHTML=head(T)+`<div class="calc"><form class="fields" id="fm" autocomplete="off">${T.F.map(f=>fieldHTML(T,f)).join('')}<div class="fa"><button type="button" id="rst">Örnek değerlere dön</button><button type="button" id="clr">Temizle</button></div></form><div class="out"><section class="res none" id="res" aria-live="polite"></section><section class="det" id="det"></section></div></div><div class="mini" id="mini"></div>${notum(T.id)}<p class="ref">${doi(T.ref)}<br>Açılışta örnek değerler gösterilir; kendi hastanızın değerleriyle değiştirin.</p>`;
 const st=LS.get('gr:v:'+T.id,null);
 for(const f of T.F)setRaw(f,st&&st[f.id]!==undefined?st[f.id]:f.d);
 const fm=$('#fm');
 const up=e=>{if(e&&T.on&&e.target&&e.target.id)T.on(e.target.id.slice(2),(id,val)=>setRaw(T.F.find(f=>f.id==id),val));compute(T)};
 fm.addEventListener('input',up);fm.addEventListener('change',up);fm.addEventListener('submit',e=>e.preventDefault());
 $('#rst').onclick=()=>{for(const f of T.F)setRaw(f,f.d);compute(T)};
 $('#clr').onclick=()=>{for(const f of T.F)if(f.t=='n')setRaw(f,'');else if(f.t=='b')setRaw(f,false);else setRaw(f,0);compute(T)};
 compute(T)}
function compute(T){const[v,S]=readV(T);const raw={};for(const f of T.F)raw[f.id]=getRaw(f);LS.set('gr:v:'+T.id,raw);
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
const serbest=()=>LS.get('gr:serbest',[]);
const sayfaNot=()=>{const o={};for(const x of ALL){const v=LS.get('gr:n:'+x.id,'');if(v)o[x.id]=v}return o};
function renderNotlar(msg){const F=serbest(),P0=sayfaNot(),k=Object.keys(P0);
 panel.innerHTML=`<a class="back" href="#">← Ana sayfa</a><div class="nots"><h1>Notlarım</h1><p class="lead"><b>Hasta adı, T.C. kimlik veya dosya numarası yazmayın.</b> Notlar yalnız bu cihazın tarayıcısında durur; tarayıcı verisi silinirse kaybolur, yedeği kopyalayın.</p>
 <form id="yn"><label class="f"><span>Başlık</span><input class="tx" id="yb" maxlength="80" placeholder="ör. Nakil merkezi telefonu"></label><label class="f"><span>Not</span><textarea id="yx" rows="3"></textarea></label><button class="bt" type="submit">Notu ekle</button></form>
 ${F.length?`<h2>Serbest notlar</h2>${F.map((n,i)=>`<article class="nk"><h3>${esc(n.t||'Başlıksız')}</h3><p>${esc(n.x)}</p><button type="button" class="sl" data-i="${i}">Sil</button></article>`).join('')}`:''}
 ${k.length?`<h2>Sayfalara yazdıklarım</h2>${k.map(i=>`<article class="nk"><h3><a href="#${i}">${byId[i].t}</a></h3><p>${esc(P0[i])}</p></article>`).join('')}`:''}
 ${!F.length&&!k.length?'<p class="meta">Henüz not yok. Her sayfanın altındaki “Kendi notum” alanı da burada toplanır.</p>':''}
 <h2>Yedek</h2><div class="fa"><button type="button" id="yd">Yedeği kopyala</button></div><label class="f"><span>Yedekten geri yükle: kopyaladığınız metni yapıştırın</span><textarea id="yy" rows="3"></textarea></label><div class="fa"><button type="button" id="yg">Geri yükle</button></div><p class="meta" role="status" id="ym">${msg||''}</p></div>`;
 $('#yn').onsubmit=e=>{e.preventDefault();const t=$('#yb').value.trim(),x=$('#yx').value.trim();if(!t&&!x)return;LS.set('gr:serbest',[{t,x},...serbest()]);renderNotlar()};
 panel.querySelectorAll('.sl').forEach(b=>b.onclick=()=>{if(b.dataset.s){const a=serbest();a.splice(+b.dataset.i,1);LS.set('gr:serbest',a);renderNotlar();return}b.dataset.s=1;b.textContent='Silmek için yeniden dokunun';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='Sil'}},4000)});
 $('#yd').onclick=e=>copyTxt(JSON.stringify({gastroRehberi:1,serbest:serbest(),sayfa:sayfaNot(),favori:[...fav]}),e.currentTarget);
 $('#yg').onclick=()=>{let d;try{d=JSON.parse($('#yy').value)}catch(e){}
  if(!d||!d.gastroRehberi){$('#ym').textContent='Bu metin bir Gastro Rehberi yedeği değil. “Yedeği kopyala” ile alınan metnin tamamını yapıştırın.';return}
  const S0=serbest(),var0=new Set(S0.map(n=>n.t+'\n'+n.x)),yeni=(Array.isArray(d.serbest)?d.serbest:[]).filter(n=>n&&typeof n=='object').map(n=>({t:String(n.t||''),x:String(n.x||'')})).filter(n=>!var0.has(n.t+'\n'+n.x));
  LS.set('gr:serbest',[...S0,...yeni]);let c=yeni.length;
  for(const[i,x]of Object.entries(d.sayfa||{}))if(byId[i]){const m=LS.get('gr:n:'+i,'');if(m!=x&&!m.includes(x)){LS.set('gr:n:'+i,m?m+'\n'+x:String(x));c++}}
  for(const i of Array.isArray(d.favori)?d.favori:[])if(byId[i])fav.add(i);LS.set('gr:fav',[...fav]);renderList();renderNotlar(c+' not geri yüklendi; mevcut notlar korundu.')}}

/* ---------- gezinme ---------- */
function bagFav(T){$('#fv').onclick=()=>{fav.has(T.id)?fav.delete(T.id):fav.add(T.id);LS.set('gr:fav',[...fav]);const b=$('#fv');b.classList.toggle('on',fav.has(T.id));b.textContent=fav.has(T.id)?'★ Favoride':'☆ Favorilere ekle';renderList()};}
let gorulen=0;
function show(id){const acikti=document.body.classList.contains('open'),T=byId[id],not=id=='notlarim';
 if(T||not){if(!acikti)listY=scrollY;document.body.classList.add('open');
  if(not){cur=null;renderNotlar()}else{cur=T;if(!gorulen)cat=T.c;LS.set('gr:son',[id,...LS.get('gr:son',[]).filter(i=>i!=id)].slice(0,8));
   ({c:renderCalc,p:renderProto,a:renderAlg,v:renderVaka}[T.k]||renderDoc)(T);bagNot(id);bagFav(T)}
  const sy=list.parentNode.scrollTop;renderChips();renderList();list.parentNode.scrollTop=sy;if(wide()&&cur){const o=list.querySelector('.it.on');if(o)o.scrollIntoView({block:'nearest'})}yukari();gorulen=1;
  document.title=(T?T.t:'Notlarım')+' · Gastro Rehberi';return}
 const k=id.startsWith('b-')&&(CN[id.slice(2)]||id=='b-fav')?id.slice(2):'all',ayni=k==cat&&acikti;gorulen=1;
 cat=k;cur=null;if(!ayni)kind='all';document.body.classList.remove('open');panel.innerHTML=k=='all'?home():bolum();renderChips();renderList();panel.scrollTop=0;
 document.title=(k=='all'?'':(k=='fav'?'Favoriler':CN[k])+' · ')+'Gastro Rehberi';if(!wide())scrollTo(0,ayni?listY:0);else if(!ayni)list.parentNode.scrollTop=0}
function yukari(){panel.scrollTop=0;if(!wide())scrollTo(0,0)}
seg.addEventListener('click',e=>{const c=e.target.closest('button');if(!c)return;kind=c.dataset.k;LS.set('gr:kind',kind);renderChips();renderList()});
const si=$('#q');
si.addEventListener('input',()=>{q=si.value;renderList();list.parentNode.scrollTop=0;if(!wide())document.body.classList.toggle('open',!q.trim()&&!!(cur||location.hash=='#notlarim'))});
si.addEventListener('keydown',e=>{if(e.key=='Enter'){const r=ara();if(r&&r[0]){git(r[0].x.id);si.blur()}}});
/* aynı sayfaya yeniden dokunulursa hashchange oluşmaz */
function git(id){location.hash.slice(1)==id?show(id):location.hash=id}
list.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')==location.hash&&!wide()){e.preventDefault();show(location.hash.slice(1))}});
document.addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();si.focus()}});
addEventListener('hashchange',()=>show(location.hash.slice(1)));
show(location.hash.slice(1));
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>{try{navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{if(!q)renderList()}).catch(()=>{})}catch(e){}});
