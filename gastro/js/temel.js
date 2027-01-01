/* Gastro Rehberi: yardımcılar, bölüm listesi ve içerik dili */
const $=s=>document.querySelector(s);
const LS={get(k,d){try{const x=localStorage.getItem(k);return x?JSON.parse(x):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fmt=(x,d=1,fix)=>Number.isFinite(x)?x.toLocaleString('tr-TR',{maximumFractionDigits:d,minimumFractionDigits:fix?d:0}):'—';
const N=(...a)=>a.every(x=>typeof x==='number'&&Number.isFinite(x));
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const ln=Math.log;
const P=a=>a.map(x=>'<p>'+x+'</p>').join('');
const NEED={v:'—',h:'Değerleri girin',lv:'none',d:'<p>Hesaplama için gerekli alanları doldurun.</p>'};
const fold=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320));
const n=(id,l,u,d,st)=>({t:'n',id,l,u,d,st});
const s=(id,l,o,d=0,x)=>({t:'s',id,l,o,d,x});
const b=(id,l,p=1,on=false,x)=>({t:'b',id,l,p,d:on,x});
const SEX=[['Erkek',0],['Kadın',1]];
const tbl=(h,r,hl)=>`<div class="scroll"><table class="tb"><thead><tr>${h.map((x,i)=>`<th${i?' class="n"':''}>${x}</th>`).join('')}</tr></thead><tbody>${r.map((row,j)=>`<tr${hl===j?' class="on"':''}>${row.map((x,i)=>`<td${i?' class="n"':''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const CATS=[['ozo','Özofagus'],['mide','Mide ve duodenum'],['ince','İnce bağırsak'],['ibh','İnflamatuvar bağırsak'],['kolon','Kolon ve anorektal'],['dgbi','Bağırsak–beyin ve motilite'],['hep','Karaciğer'],['siroz','Siroz ve portal HT'],['kctm','KC tümörü ve nakil'],['safra','Safra yolları'],['pank','Pankreas'],['endo','Endoskopi'],['onko','GİS onkolojisi'],['nutr','Nütrisyon'],['ozel','Özel durumlar']];
const CN=Object.fromEntries(CATS);

/* ---------- içerik dili ----------
   Konu ve bilgi kartları düz metinle yazılır:
   "= özet"  "# başlık"  "- madde"  "- ! uyarı maddesi"  "? neden/nasıl"  "! kritik nokta"
   "a | b | c" ardışık satırlar tablo (ilk satır başlık)   **kalın**   [[id]] veya [[id|metin]] bağlantı */
const DOC=[],PROTO=[],CALC=[];
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g,(m,id,l)=>`<a href="#${id}">${l||'§'+id}</a>`);
function docAdd(k,id,t,c,tags,ref,src){const d={id,t,c,tags,ref,k,O:'',B:[],W:[],K:[]};let sec=null,tab=null;
 const S=()=>sec||(d.B.push(sec={h:'',x:[]}),sec);
 for(const raw of src.split('\n')){const l=raw.trim();if(!l){tab=null;continue}
  const m=l[0],r=l.slice(1).trim();
  if(m=='=')d.O=r;else if(m=='#'){d.B.push(sec={h:r,x:[]});tab=null}
  else if(m=='?')d.W.push(r);else if(m=='!')d.K.push(r);
  else if(m=='-'){tab=null;S().x.push(r[0]=='!'?{w:r.slice(1).trim()}:{l:r})}
  else if(/\s\|(\s|$)/.test(l)){const c=l.split(/\s\|(?=\s|$)/).map(z=>z.trim());if(!tab)S().x.push({t:tab=[]});tab.push(c)}
  else{tab=null;S().x.push({p:l})}}
 d._b=src;DOC.push(d)}
const KONU=(...a)=>docAdd('k',...a),BILGI=(...a)=>docAdd('n',...a);

/* ---------- algoritma ve vaka dili ----------
   ALG:  "= giriş"  "@ad | soru"  "@ad hi | sonuç" (hi/mid/ok renk)  "- madde"  "? neden"  "> seçenek | hedef"  "! uyarı"
   VAKA: "= sunum"  "# soru"  "* doğru :: gerekçe"  "- yanlış :: gerekçe"  "+ gidişat"  "! ders" */
function ALG(id,t,c,tags,ref,src){const d={id,t,c,tags,ref,k:'a',O:'',N:[],K:[],_s:src};let n;
 for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;const m=l[0],r=l.slice(1).trim();
  if(m=='=')d.O=r;else if(m=='@'){const[a,h]=r.split(/\s\|\s/),[ad,lv]=a.trim().split(' ');d.N.push(n={ad,lv:lv||'',h,x:[],w:'',o:[]})}
  else if(m=='!')d.K.push(r);else if(m=='?')n.w=r;else if(m=='-')n.x.push(r);
  else if(m=='>'){const i=r.lastIndexOf(' | ');n.o.push([r.slice(0,i).trim(),r.slice(i+3).trim()])}
  else throw Error(id+': anlaşılmayan satır: '+l)}
 d._b=[d.O,...d.N.flatMap(n=>[n.h,...n.x,n.w]),...d.K].filter(Boolean).join('\n');DOC.push(d)}
function VAKA(id,t,c,tags,ref,src){const d={id,t,c,tags,ref,k:'v',O:'',Q:[],K:[],_s:src};let q;
 for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;const m=l[0],r=l.slice(1).trim();
  if(m=='=')d.O=r;else if(m=='#')d.Q.push(q={h:r,o:[],g:''});else if(m=='!')d.K.push(r);else if(m=='+')q.g=r;
  else if(m=='*'||m=='-'){const[a,b]=r.split(' :: ');q.o.push({t:a,n:b,d:m=='*'})}
  else throw Error(id+': anlaşılmayan satır: '+l)}
 d._b=[d.O,...d.Q.flatMap(q=>[q.h,...q.o.map(o=>o.t+': '+o.n),q.g]),...d.K].filter(Boolean).join('\n');DOC.push(d)}

/* ---------- kılavuz ve protokol dili ----------
   KLV: konu diliyle aynı; ek olarak kurum, yıl, DOI ve doğrulama durumu taşır.
   durum: 't' tam metin okundu · 'o' PubMed özeti okundu · 's' özet + tam metinde kritik sayıların denetimi · 'i' ikincil kaynak · 'k' yalnız künye doğrulandı, içerik yerleşik bilgi · 'y' yerleşik bilgi */
const DRM={t:['Tam metin okundu','ok'],o:['PubMed özeti okundu','ok'],s:['Özet okundu, kritik sayılar tam metinde denetlendi','ok'],i:['İkincil kaynaklardan, tam metne erişilemedi','mid'],k:['Künye doğrulandı, içerik yerleşik bilgi','mid'],y:['Yerleşik bilgi, yeniden doğrulanmadı','mid']};
function KLV(id,t,c,tags,kurum,yil,doi,dr,src){docAdd('g',id,t,c,tags+' '+kurum+' '+yil,kurum+' '+yil+(doi?' · DOI '+doi:''),src);Object.assign(DOC[DOC.length-1],{kurum,yil,doi,dr})}
/* PRT: "= giriş"  "# zaman | başlık"  "- madde"  "! kritik"  "? neden" */
function PRT(id,t,c,tags,ref,src){const p={id,t,c,tags,ref,L:'',S:[],K:[],W:[],_s:src};
 for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;const m=l[0],r=l.slice(1).trim();
  if(m=='=')p.L=r;else if(m=='#'){const[a,b]=r.split(' | ');p.S.push([a,b,[]])}
  else if(m=='!')p.K.push(r);else if(m=='?')p.W.push(r);else if(m=='-')p.S[p.S.length-1][2].push(r);
  else throw Error(id+': anlaşılmayan satır: '+l)}
 p._b=[p.L,...p.S.flatMap(s=>[s[0]+': '+s[1],...s[2]]),...p.K,...p.W].filter(Boolean).join('\n');PROTO.push(p)}
