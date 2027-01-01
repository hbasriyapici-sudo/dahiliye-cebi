/* Gastroenteroloji hesaplayıcıları */
const sec=(...o)=>o.map(([l,p])=>[l+' ('+String(p).replace('.',',').replace('-','−')+')',p]);
const SIK4=sec(['Yok',0],['Ara sıra',1],['Her gün',2],['Her öğün',3]),BB=sec(['0: katı dışkı, mukoza görünmüyor',0],['1: kısmen görünür',1],['2: az kalıntı',2],['3: tertemiz',3]);
CALC.push(
{id:'child-pugh',t:'Child-Pugh skoru',c:'siroz',tags:'siroz karaciğer prognoz child turcotte',ref:'Pugh RN, et al. Br J Surg 1973 · EASL dekompanse siroz kılavuzu 2018',
F:[n('bil','Total bilirubin','mg/dL',2.6,.1),n('alb','Albümin','g/dL',2.9,.1),n('inr','INR','',1.8,.1),s('asc','Asit',[['Yok',1],['Hafif / diüretikle kontrol',2],['Orta–ağır / refrakter',3]],1),s('he','Hepatik ensefalopati',[['Yok',1],['Evre 1–2 veya tedaviyle kontrol altında',2],['Evre 3–4 veya refrakter',3]]),b('chol','Kolestatik hastalık (PBC/PSC) bilirubin eşikleri',1,false,1)],
f({bil,alb,inr,asc,he,chol}){if(!N(bil,alb,inr))return NEED;const pb=chol?(bil<4?1:bil<=10?2:3):(bil<2?1:bil<=3?2:3),pa=alb>3.5?1:alb>=2.8?2:3,pi=inr<1.7?1:inr<=2.3?2:3,sc=pb+pa+pi+asc+he;const k=sc<=6?'A':sc<=9?'B':'C';
return{v:String(sc),u:'puan',h:'Child-Pugh '+k+(k=='A'?' — kompanse':k=='B'?' — belirgin fonksiyonel bozulma':' — dekompanse'),lv:k=='C'?'hi':k=='B'?'mid':'ok',p:(sc-5)/10,rows:[['Bilirubin',pb],['Albümin',pa],['INR',pi],['Asit',asc],['Ensefalopati',he]],
d:tbl(['Sınıf','Puan','1 yıl sağkalım','2 yıl sağkalım'],[['A','5–6','%100','%85'],['B','7–9','%80','%60'],['C','10–15','%45','%35']],'ABC'.indexOf(k))+P(['Child B 8–9 + aktif varis kanaması veya Child C 10–13 → <b>erken TIPS</b> adayı (Baveno VII ve VIII). Transplant sevki için MELD kullanın.'])}}},

{id:'meld',t:'MELD, MELD-Na ve MELD 3.0',c:'siroz',tags:'siroz transplantasyon mortalite meld na',ref:'Kim WR, et al. Gastroenterology 2021 (MELD 3.0) · Kim WR, et al. NEJM 2008 (MELD-Na) · Wiesner R, et al. Gastroenterology 2003',
F:[n('bil','Bilirubin','mg/dL',2.6,.1),n('inr','INR','',1.8,.01),n('cr','Kreatinin','mg/dL',1.3,.01),n('na','Na⁺','mmol/L',131),n('alb','Albümin','g/dL',2.9,.1),s('sex','Cinsiyet',SEX),b('hd','Son 1 haftada ≥2 diyaliz veya 24 sa CVVHD',1)],
f({bil,inr,cr,na,alb,sex,hd}){if(!N(bil,inr,cr,na))return NEED;const B=Math.max(bil,1),I=Math.max(inr,1),C=hd?4:cl(cr,1,4),S=cl(na,125,137);
const m=Math.round(10*(.957*ln(C)+.378*ln(B)+1.12*ln(I)+.643));const mn=m>11?Math.round(m+1.32*(137-S)-.033*m*(137-S)):m;
let m3=NaN;if(N(alb)){const C3=hd?3:cl(cr,1,3),A=cl(alb,1.5,3.5);m3=Math.round(1.33*sex+4.56*ln(B)+.82*(137-S)-.24*(137-S)*ln(B)+9.09*ln(I)+11.14*ln(C3)+1.85*(3.5-A)-1.83*(3.5-A)*ln(C3)+6)}
const x=N(m3)?m3:mn,mo=x<10?'%1,9':x<20?'%6,0':x<30?'%19,6':x<40?'%52,6':'%71,3';
return{v:String(x),u:N(m3)?'MELD 3.0':'MELD-Na',h:'Tahmini 90 günlük mortalite ≈ '+mo,lv:x>=20?'hi':x>=15?'mid':'ok',p:cl((x-6)/34,0,1),rows:[['MELD (klasik)',m],['MELD-Na',mn],['MELD 3.0',N(m3)?m3:'—']],
d:tbl(['MELD','90 gün mortalite'],[['<10','%1,9'],['10–19','%6,0'],['20–29','%19,6'],['30–39','%52,6'],['≥40','%71,3']],x<10?0:x<20?1:x<30?2:x<40?3:4)+P(['MELD ≥15 → transplant merkezine sevk. Alkolik hepatitte MELD >20 ağır hastalık. Elektif cerrahi ve TIPS öncesi MELD >18 belirgin artmış mortalite.','Sınırlar: bilirubin, INR, kreatinin <1 → 1; kreatinin üst sınırı 4 (MELD 3.0’da 3); Na 125–137; albümin 1,5–3,5.'])}}},

{id:'maddrey',t:'Alkolik hepatit: Maddrey ve Lille',c:'hep',tags:'maddrey diskriminan fonksiyon lille prednizolon alkol hepatit',ref:'EASL alkol ilişkili karaciğer hastalığı kılavuzu 2018 · ACG ALD kılavuzu 2024 · Louvet A, et al. Hepatology 2007 (Lille)',
F:[n('age','Yaş','yıl',48),n('pt','PT (hasta)','sn',21,.1),n('ptc','PT (kontrol)','sn',12,.1),n('bil','Bilirubin (0. gün)','mg/dL',14,.1),n('alb','Albümin (0. gün)','g/dL',2.6,.1),n('cr','Kreatinin','mg/dL',1.1,.01),n('bil7','Bilirubin (7. gün, Lille için)','mg/dL',0,.1)],
f({age,pt,ptc,bil,alb,cr,bil7}){if(!N(pt,ptc,bil))return NEED;const df=4.6*(pt-ptc)+bil;const rows=[['Maddrey DF',fmt(df,1)]];let lil=NaN;
if(N(bil7,age,alb,cr)&&bil7>0){const R=3.19-.101*age+.147*alb*10+.0165*(bil-bil7)*17.1-.206*(cr>1.3?1:0)-.0065*bil*17.1-.0096*pt;lil=Math.exp(-R)/(1+Math.exp(-R));rows.push(['Lille skoru',fmt(lil,2,1)])}
const sev=df>=32;return{v:fmt(df,0),u:'DF',h:N(lil)?(lil>=.45?'Lille ≥0,45: steroide yanıtsız → kes':'Lille <0,45: steroid yanıtı var → 28 güne tamamla'):sev?'Ağır alkolik hepatit (DF ≥32)':'DF <32: ağır değil',lv:sev?'hi':'ok',p:cl(df/80,0,1),rows,
d:P(['<b>DF ≥32 veya MELD >20:</b> kontrendikasyon (kontrol edilmemiş enfeksiyon, aktif GİS kanama, AKI, kontrolsüz DM) yoksa <b>prednizolon 40 mg/gün × 28 gün</b>. Başlamadan önce enfeksiyon taraması (kültürler, akciğer grafisi, parasentez).','7. gün <b>Lille ≥0,45</b> → yanıtsızlık; steroidi kes, erken transplantasyon değerlendirmesi. IV N-asetilsistein steroid ile birlikte eklenebilir; pentoksifilin önerilmez.','Tam abstinans, beslenme desteği (35–40 kcal/kg, 1,2–1,5 g/kg protein), tiamin.'])}}},

{id:'fib4',t:'FIB-4 ve APRI',c:'hep',tags:'fibrozis masld nafld karaciğer elastografi',ref:'EASL–EASD–EASO MASLD kılavuzu 2024 · AASLD pratik rehber 2023 · Sterling RK, et al. Hepatology 2006',
F:[n('age','Yaş','yıl',56),n('ast','AST','U/L',48),n('alt','ALT','U/L',52),n('plt','Trombosit','×10³/µL',182),n('uln','AST üst sınır','U/L',40)],
f({age,ast,alt,plt,uln}){if(!N(age,ast,alt,plt)||!plt||!alt)return NEED;const f4=age*ast/(plt*Math.sqrt(alt)),ap=N(uln)&&uln?(ast/uln)/plt*100:NaN,lo=age>=65?2:1.3;
return{v:fmt(f4,2,1),u:'FIB-4',h:f4<lo?'İleri fibrozis riski düşük':f4>2.67?'İleri fibrozis riski yüksek':'Belirsiz bölge — ikinci basamak test',lv:f4>2.67?'hi':f4>=lo?'mid':'ok',p:cl(f4/4,0,1),rows:[['FIB-4',fmt(f4,2,1)],['APRI',fmt(ap,2,1)],['Düşük risk eşiği',fmt(lo,1)]],
d:P(['FIB-4 <1,3 (≥65 yaşta <2,0): birinci basamakta izlem, 1–3 yılda tekrar. ≥1,3 → <b>VCTE (FibroScan)</b> veya ELF: LSM <8 kPa düşük, 8–12 belirsiz, ≥12 kPa yüksek risk → hepatoloji. FIB-4 >2,67 doğrudan sevk.','<35 yaşta geçerli değildir. APRI >1 sirozu, >0,7 belirgin fibrozisi düşündürür (kronik HCV’de valide).'])}}},

{id:'gbs',t:'Glasgow-Blatchford skoru',c:'mide',tags:'üst gis kanama gbs ayaktan taburcu endoskopi risk',ref:'ESGE peptik ülser kanaması 2026 (DOI 10.1055/a-2863-8314) · Blatchford O, et al. Lancet 2000',
F:[s('uu','Üre ölçüm birimi',[['Üre (mg/dL)',1],['BUN (mg/dL)',2],['Üre (mmol/L)',3]]),n('ur','Üre / BUN','',82),s('sex','Cinsiyet',SEX),n('hb','Hemoglobin','g/dL',10.8,.1),n('sbp','Sistolik KB','mmHg',104),n('hr','Nabız','/dk',108),b('mel','Melena',1,true),b('syn','Senkop',2),b('hep','Karaciğer hastalığı',2),b('hf','Kalp yetmezliği',2)],
f(v){const{uu,ur,sex,hb,sbp,hr}=v;if(!N(ur,hb,sbp,hr))return NEED;const mm=uu==1?ur*.1665:uu==2?ur*.357:ur;
const pu=mm>=25?6:mm>=10?4:mm>=8?3:mm>=6.5?2:0,ph=sex?(hb<10?6:hb<12?1:0):(hb<10?6:hb<12?3:hb<13?1:0),ps=sbp<90?3:sbp<100?2:sbp<110?1:0,sc=pu+ph+ps+(hr>=100?1:0)+v.mel+v.syn+v.hep+v.hf;
return{v:String(sc),u:'puan',h:sc<=1?'Çok düşük risk — ayaktan yönetim uygun':sc>=7?'Yüksek risk — müdahale gereksinimi olası':'Yatış ve ≤24 saat endoskopi',lv:sc<=1?'ok':sc>=7?'hi':'mid',p:cl(sc/23,0,1),rows:[['Üre (mmol/L karşılığı)',fmt(mm,1)],['Üre puanı',pu],['Hb puanı',ph],['SKB puanı',ps]],
d:P(['<b>GBS ≤1</b>: yatış ve erken endoskopi gerekmeyebilir, ayaktan izlem. Diğerlerinde ≤24 saat endoskopi; rutin ≤6 veya ≤12 saat önerilmez (ESGE 2026).','Transfüzyon: Hb ≤7 g/dL → hedef 7–9; kardiyovasküler hastalıkta Hb ≤8 → hedef ≥10 g/dL.','<a href="#p-ugib">Non-variseal ÜGİS kanama</a> · <a href="#p-varis">Varis kanaması</a>'])}}},

{id:'bisap',t:'BISAP (akut pankreatit)',c:'pank',tags:'pankreatit şiddet mortalite bisap',ref:'Wu BU, et al. Gut 2008 · ACG akut pankreatit kılavuzu 2024',pts:1,
F:[b('bun','BUN >25 mg/dL (üre >53 mg/dL)',1,true),b('ms','Bilinç bozukluğu (GKS <15)',1),b('sirs','SIRS (≥2 kriter)',1,true),b('age','Yaş >60',1),b('pe','Plevral efüzyon',1)],
f(v,S){return{v:String(S),u:'/ 5',h:S>=3?'Yüksek risk (mortalite %5–20)':'Düşük risk (mortalite <%2)',lv:S>=3?'hi':S==2?'mid':'ok',p:S/5,d:P(['İlk 24 saatte hesaplanır. Ağırlık için Revize Atlanta (persistan >48 sa organ yetmezliği) esas alınır.','<a href="#p-pankreatit">Akut pankreatit protokolü</a>'])}}},

{id:'saag',t:'Asit sıvısı analizi (SAAG, SBP)',c:'siroz',tags:'parasentez asit saag pmn sbp albümin gradyan protein',ref:'EASL dekompanse siroz kılavuzu, J Hepatol 2018 · AASLD asit rehberi 2021',
F:[n('salb','Serum albümin','g/dL',2.9,.1),n('aalb','Asit albümin','g/dL',.9,.1),n('apr','Asit total protein','g/dL',1.1,.1),n('pmn','Asit PMN','/mm³',320)],
f({salb,aalb,apr,pmn}){if(!N(salb,aalb))return NEED;const g=salb-aalb,ph=g>=1.1,sb=N(pmn)&&pmn>=250;let h=ph?(N(apr)&&apr>=2.5?'Portal HT + yüksek protein: kardiyak asit / Budd-Chiari':'Portal hipertansif asit (siroz)'):'Portal HT dışı: karsinomatoz, TB, pankreatik, nefrotik';
const no=[];if(sb)no.push('<b>PMN ≥250/mm³ → SBP.</b> Kültür beklenmeden antibiyotik + albümin. <a href="#p-sbp">SBP protokolü</a>');
if(ph&&N(apr)&&apr<1.5)no.push('Asit proteini <1,5 g/dL: SBP riski yüksek; kreatinin ≥1,2, BUN ≥25 veya Na ≤130 ya da Child ≥9 + bilirubin ≥3 ise primer profilaksi (norfloksasin/siprofloksasin) değerlendirin.');
no.push('PMN = lökosit × nötrofil %. Hemorajik sıvıda her 250 eritrosit için 1 PMN çıkarın.');
return{v:fmt(g,1,1),u:'g/dL SAAG',h:(sb?'SBP — ':'')+h,lv:sb?'hi':ph?'mid':'ok',p:cl(g/3,0,1),rows:[['SAAG',fmt(g,1,1)+' g/dL'],['Asit protein',N(apr)?fmt(apr,1)+' g/dL':'—'],['PMN',N(pmn)?fmt(pmn,0)+' /mm³':'—']],d:P(no)}}},

{id:'ganzoni',t:'Demir açığı (Ganzoni) ve IV demir',c:'ibh',tags:'demir eksikliği anemisi iv demir ferrik karboksimaltoz demir sükroz',ref:'Ganzoni AM. Schweiz Med Wochenschr 1970 · Ferrik karboksimaltoz KÜB · ECCO 2015 anemi uzlaşısı',
F:[n('wt','Ağırlık','kg',62),n('hb','Hemoglobin','g/dL',8.4,.1),n('th','Hedef Hb','g/dL',15,.1),n('st','Depo demir','mg',500)],
f({wt,hb,th,st}){if(!N(wt,hb,th))return NEED;const dfc=wt*(th-hb)*2.4+(N(st)?st:0);const fcm=hb<10?(wt<70?1500:2000):hb<14?(wt<70?1000:1500):500;
return{v:fmt(Math.max(dfc,0),0),u:'mg demir',h:'Ferrik karboksimaltoz basitleştirilmiş şema: '+fmt(fcm,0)+' mg',lv:hb<8?'mid':'ok',p:cl(dfc/2500,0,1),rows:[['FCM toplam (KÜB tablosu)',fmt(fcm,0)+' mg'],['FCM doz sayısı (≤1000 mg/hafta)',String(Math.ceil(fcm/Math.min(1000,20*wt)))],['Demir sükroz (200 mg/doz)',Math.ceil(Math.max(dfc,0)/200)+' doz']],
d:P(['Ganzoni: ağırlık × (hedef Hb − Hb) × 2,4 + depo demir (≥35 kg için 500 mg). Hedef Hb ≥35 kg için genelde 15 g/dL alınır.','Ferrik karboksimaltoz tek doz ≤1000 mg veya ≤20 mg/kg, dozlar arası ≥7 gün; tekrarlayan dozlarda hipofosfatemi izleyin. Aktif bakteriyemide IV demir ertelenir.'])}}},

{id:'vki',t:'VKİ, VYA ve ideal ağırlık',c:'nutr',tags:'bmi vücut kitle indeksi vücut yüzey alanı mosteller ideal kilo düzeltilmiş ağırlık',ref:'WHO · Mosteller RD. NEJM 1987 · Devine BJ. Drug Intell Clin Pharm 1974',
F:[n('h','Boy','cm',172),n('wt','Ağırlık','kg',94),s('sex','Cinsiyet',SEX)],
f({h,wt,sex}){if(!N(h,wt)||h<=0)return NEED;const m=h/100,bmi=wt/(m*m),bsa=Math.sqrt(h*wt/3600),ibw=(sex?45.5:50)+.91*(h-152.4),adj=ibw+.4*(wt-ibw);
return{v:fmt(bmi,1),u:'kg/m²',h:bmi<18.5?'Zayıf':bmi<25?'Normal':bmi<30?'Fazla kilolu':bmi<35?'Obez sınıf I':bmi<40?'Obez sınıf II':'Obez sınıf III',lv:bmi>=35||bmi<16?'hi':bmi>=25||bmi<18.5?'mid':'ok',p:cl((bmi-15)/30,0,1),rows:[['VYA (Mosteller)',fmt(bsa,2)+' m²'],['İdeal vücut ağırlığı',fmt(ibw,1)+' kg'],['Düzeltilmiş ağırlık',fmt(adj,1)+' kg']],
d:P(['Gerçek ağırlık > %120 İVA ise aminoglikozid, KrKl (Cockcroft–Gault) ve bazı ilaçlar için düzeltilmiş ağırlık kullanılır. Ventilatör ayarında İVA.'])}}},

{id:'clif',t:'CLIF-C ACLF / CLIF-C AD',c:'siroz',tags:'aclf akut kronik karaciğer yetmezliği siroz mortalite easl organ yetmezliği',ref:'Jalan R, et al. J Hepatol 2014 (ACLF) ve 2015 (AD) · EASL ACLF 2023',
F:[n('age','Yaş','yıl',56),n('w','Lökosit','×10³/µL',12),n('bil','Bilirubin','mg/dL',13.5,.1),n('cr','Kreatinin','mg/dL',2.3,.1),n('inr','INR','',2.1,.1),n('na','Na⁺ (AD skoru için)','mmol/L',131),b('rrt','Renal replasman tedavisi',1,false,1),s('he','Hepatik ensefalopati',[['Yok',1],['Evre 1–2',2],['Evre 3–4',3]],1),s('ci','Dolaşım',[['OAB ≥70',1],['OAB <70',2],['Vazopresör',3]]),s('re','Solunum',[['PaO₂/FiO₂ >300 (SpO₂/FiO₂ >357)',1],['P/F 201–300 (S/F 215–357)',2],['P/F ≤200 (S/F ≤214) veya MV',3]])],
f(v){const{age,w,bil,cr,inr,na,rrt,he,ci,re}=v;if(!N(age,w,bil,cr,inr)||w<=0)return NEED;
const L=bil<6?1:bil<12?2:3,K=rrt||cr>=3.5?3:cr>=2?2:1,C=inr<2?1:inr<2.5?2:3,of=L+K+C+he+ci+re,kf=K>=2;
const nf=[L==3,kf,C==3,he==3,ci==3,re==3].filter(Boolean).length,mk=cr>=1.5&&cr<2,mh=he==2;
const gr=nf>=3?3:nf==2?2:nf==1&&(kf||mk||mh)?1:0;
if(!gr){if(!N(na))return NEED;const ad=10*(.03*age+.66*ln(inr)+1.71*ln(cr)+.88*ln(w)-.05*na+8);return{v:fmt(ad,0),u:'CLIF-C AD',h:'ACLF yok — '+(ad>=60?'yüksek risk, yakın izlem':ad>45?'orta risk':'düşük risk, erken taburculuk düşünülebilir'),lv:ad>=60?'hi':ad>45?'mid':'ok',p:cl(ad/100,0,1),rows:[['Organ yetmezliği sayısı',nf]],d:P(['AD skoru ≤45: 3 aylık mortalite ~%2; ≥60: ~%30 ve ACLF’ye ilerleme riski yüksek.','Tek organ yetmezliği (böbrek dışı) + kreatinin <1,5 + HE yoksa ACLF sayılmaz. <a href="#k-aclf">ACLF</a>'])}}
const sc=10*(.33*of+.04*age+.63*ln(w)-2),m=(c,b)=>100*(1-Math.exp(-c*Math.exp(b*sc)));
return{v:fmt(sc,0),u:'CLIF-C ACLF',h:`ACLF evre ${gr} · 28 gün mortalite ≈ %${fmt(m(.0022,.0995),0)}`,lv:sc>=50||gr==3?'hi':'mid',p:cl(sc/100,0,1),rows:[['CLIF-C OF',of+' / 18'],['Organ yetmezliği sayısı',nf],['90 gün mortalite',`≈ %${fmt(m(.0079,.0869),0)}`]],
d:P(['3–7. günde yeniden hesapla: <b>gidiş, başlangıç değerinden daha iyi öngörür</b>. ACLF 2–3’te nakil merkezini erken ara.','Skor >70 ve 3–7 günlük tam destekle ≥4 organ yetmezliği sürüyorsa tedavinin yararı nakil dışında çok düşüktür; karar ekipçe verilir.','<a href="#k-aclf">ACLF</a> · <a href="#meld">MELD</a>'])}}},

{id:'kaph',t:'Klinik anlamlı portal hipertansiyon (CSPH)',c:'siroz',tags:'baveno elastografi lsm trombosit cacld karvedilol varis tarama',ref:'Baveno VII (J Hepatol 2022); Baveno VIII 2026 (ikincil özetler; tam metin okunmadı)',
F:[n('l','Karaciğer sertliği (LSM)','kPa',22.5,.1),n('p','Trombosit','×10³/µL',118),b('ob','MASLD + VKİ ≥30',1,false,1)],
f({l,p,ob}){if(!N(l,p))return NEED;const inn=l>=25&&!ob,out=l<=15&&p>=150,pr=!inn&&((l>=20&&p<150)||(l>=15&&p<110)),sk=l<20&&p>150;
return{v:inn?'CSPH var':out?'CSPH yok':'Gri bölge',u:'',h:inn?'Karvedilol düşün; endoskopi gerekmez':out?'Yıllık LSM + trombosit izlemi':pr?'CSPH olasılığı ≥%60: dalak elastografisi / HVPG':'Dalak elastografisi veya HVPG ile netleştir',lv:inn?'hi':out?'ok':'mid',p:cl(l/50,0,1),rows:[['Varis tarama endoskopisi',sk?'Atlanabilir (LSM <20 ve trombosit >150)':inn?'β-bloker başlanıyorsa gerekmez':'Gerekli']],
d:P(['Viral, alkol ilişkili ve obez olmayan MASLD cACLD için geçerlidir. Dalak sertliği (100 Hz) <b>>55 kPa</b> CSPH lehinedir (Baveno VIII; VII’de >50), <21 dışlar. Baveno VIII ayrıca ANTICIPATE, ANTICIPATE-NASH veya NICER modeliyle <b>olasılık ≥%75</b>’i yeterli sayar; bu hesap modelleri çalıştırmaz.','<b>Karvedilol 6,25 → 12,5 mg/gün</b>: dekompansasyonu (özellikle asit) azaltır (PREDESCI). SKB <90 veya HRS-AKI’de kes.','<b>Neden trombosit?</b> Portal basınç dalağı büyütür, trombosit göllenir; azalmış trombopoetin de ekler. <a href="#k-siroz">Siroz</a>'])}}},

{id:'albi',t:'ALBI evresi',c:'kctm',tags:'hcc karaciğer fonksiyonu albümin bilirubin hepatoselüler karsinom',ref:'Johnson PJ, et al. J Clin Oncol 2015',
F:[n('b','Bilirubin','mg/dL',1.4,.1),n('a','Albümin','g/dL',3.6,.1)],
f({b:x,a}){if(!N(x,a)||x<=0)return NEED;const z=Math.log10(x*17.1)*.66-a*10*.085,g=z<=-2.6?1:z<=-1.39?2:3;return{v:fmt(z,2,1),u:`evre ${g}`,h:g==1?'Karaciğer fonksiyonu iyi':g==2?(z<=-2.27?'Orta (mALBI 2a)':'Orta (mALBI 2b)'):'Kötü: sistemik tedavi yararı sınırlı',lv:['ok','ok','mid','hi'][g],p:cl((z+3.5)/3.5,0,1),d:P(['Child-Pugh’taki asit ve ensefalopati gibi öznel ögeler içermez; HCC’de Child A hastaları kendi içinde ayırır, TACE/sistemik tedavi seçimini destekler.','<a href="#k-hcc">HCC</a> · <a href="#child-pugh">Child-Pugh</a>'])}}},

{id:'rfaktor',t:'R faktörü ve Hy yasası',c:'hep',tags:'dili ilaç karaciğer hasarı hepatoselüler kolestatik alt alp',ref:'CIOMS · EASL DILI 2019 · ACG DILI 2021',
F:[n('alt','ALT','U/L',480),n('au','ALT üst sınırı','U/L',40),n('alp','ALP','U/L',150),n('pu','ALP üst sınırı','U/L',120),n('bil','Total bilirubin','mg/dL',3.1,.1)],
f({alt,au,alp,pu,bil}){if(!N(alt,au,alp,pu)||!alp||!au)return NEED;const x=alt/au,y=alp/pu,r=x/y,hy=x>=3&&N(bil)&&bil>2.4&&y<2;return{v:fmt(r,1),u:'R',h:(r>=5?'Hepatoselüler':r>2?'Mikst':'Kolestatik')+' patern'+(hy?' · Hy yasası pozitif':''),lv:hy?'hi':x>=5?'mid':'ok',p:cl(r/15,0,1),rows:[['ALT',fmt(x,1)+' × ÜSN'],['ALP',fmt(y,1)+' × ÜSN']],
d:P(['<b>Hy yasası</b> (ALT ≥3× + bilirubin >2× ÜSN, kolestaz yok, başka neden yok): akut yetmezlik/ölüm riski ~%10 → ilacı kes, INR izle, hepatoloji.','İlacı kes: ALT ≥8×; ≥5× iki hafta; ≥3× + semptom, INR >1,5 veya bilirubin >2×.','Önce dışla: HAV, HBV, HCV RNA, HEV, otoimmün, iskemi, safra taşı (ilk 24 saatte ALT çok yükselebilir). <a href="#k-enzim">Enzim yüksekliği</a>'])}}},

{id:'alf',t:'King’s College ölçütleri (ALF)',c:'hep',tags:'akut karaciğer yetmezliği nakil parasetamol prognoz',ref:'O’Grady JG, et al. Gastroenterology 1989 · Bernal W, et al. Lancet 2002 (laktat) · EASL 2017',
F:[s('e','Neden',[['Parasetamol',1],['Diğer',0]],1,1),n('ph','Arter pH (resüsitasyon sonrası)','',7.34,.01),n('inr','INR','',4.2,.1),n('cr','Kreatinin','mg/dL',1.8,.1),n('lac','Laktat (sıvı sonrası)','mmol/L',3.2,.1),n('bil','Bilirubin','mg/dL',19),n('age','Yaş','yıl',46),b('he','Ensefalopati evre 3–4',1,false,1),b('et','Kötü etiyoloji (belirsiz, idiyosenkratik ilaç)',1,true,1),b('j','Sarılık → ensefalopati >7 gün',1,false,1)],
f(v){const{e,ph,inr,cr,lac,bil,age,he,et,j}=v;if(!N(inr))return NEED;let met,r=[];
if(e){const a=N(ph)&&ph<7.3,c=inr>6.5&&cr>3.4&&he,l=N(lac)&&lac>3;met=a||c||l;r=[['pH <7,30',a?'var':'yok'],['INR >6,5 + Cr >3,4 + HE 3–4',c?'var':'yok'],['Laktat >3 (sıvıdan sonra)',l?'var':'yok']]}
else{const k=[age<10||age>40,!!et,!!j,inr>3.5,N(bil)&&bil>17.5].filter(Boolean).length;met=inr>6.5||k>=3;r=[['INR >6,5',inr>6.5?'var':'yok'],['5 ölçütten karşılanan',k+' (≥3)']]}
return{v:met?'Karşılıyor':'Karşılamıyor',u:'',h:met?'Nakil merkezine hemen sevk':'Tekrarla: olumsuz sonuç iyi prognoz göstermez',lv:met?'hi':'mid',rows:r,d:P(['Özgüllüğü yüksek, <b>duyarlılığı düşük</b> (~%60): karşılanmıyor diye rahatlama. Ölçüt beklemeden, INR ≥1,5 + ensefalopati gelişince nakil merkezini ara.','Laktat ölçütü özgün listede yoktur, parasetamol için sonradan eklendi. <a href="#p-alf">Akut karaciğer yetmezliği</a>'])}}},

{id:'albumin',t:'Albümin dozu (siroz)',c:'siroz',tags:'parasentez sbp hrs human albumin %20 flakon',ref:'EASL dekompanse siroz 2018 · AASLD 2021 · Sort P, et al. NEJM 1999',
F:[s('i','Endikasyon',[['Büyük hacimli parasentez',0],['SBP',1],['HRS-AKI / AKI',2]]),n('v','Çekilen asit','L',7,.5),n('kg','Ağırlık','kg',70),n('g','Flakon içeriği','g',20)],
f({i,v,kg,g}){let d,rows,h;if(i==0){if(!N(v))return NEED;d=v*8;h=v>5?'Parasentez bitiminde ver':'≤5 L: gerekli olmayabilir; ACLF/AKI varsa ver';rows=[['8 g × litre',fmt(d,0)+' g']]}else{if(!N(kg))return NEED;if(i==1){d=Math.min(1.5*kg,150);h='1. gün 1,5 g/kg, 3. gün 1 g/kg';rows=[['1. gün',fmt(d,0)+' g'],['3. gün',fmt(Math.min(kg,100),0)+' g']]}else{d=Math.min(kg,100);h='1 g/kg/gün (en çok 100 g); sonra volüme göre 20–40 g/gün';rows=[['Günlük',fmt(d,0)+' g']]}}
rows.push(['%20 albümin hacmi',fmt(d*5,0)+' mL']);if(N(g)&&g)rows.push(['Flakon',fmt(Math.ceil(d/g),0)+' adet × '+fmt(g)+' g']);
return{v:fmt(d,0),u:'g',h,lv:'ok',rows,d:P(['<b>Neden?</b> Parasentez sonrası dolaşım disfonksiyonunu, SBP’de böbrek yetmezliğini ve ölümü azaltır. SBP’de yarar özellikle bilirubin >4 veya kreatinin >1 mg/dL iken belirgindir.','<b>Akciğer ödemi</b> gerçek risktir (CONFIRM, ATTIRE): her doz öncesi volüm değerlendir; HRS’de 24 saatte dolum yeterliyse terlipressine geç. Albümini yükseltmek için düzenli infüzyon yapma.','<a href="#k-asit">Asit</a> · <a href="#p-hrs">HRS-AKI</a>'])}}},

{id:'uk-skor',t:'Ülseratif kolit: Truelove–Witts ve kısmi Mayo',c:'ibh',tags:'akut ağır ülseratif kolit mayo ibh inflamatuvar barsak',ref:'Truelove SC, Witts LJ. BMJ 1955 · ECCO 2022 · ACG 2025',
F:[n('n','Kanlı dışkılama','/gün',8),n('h','Nabız','/dk',98),n('t','Ateş','°C',37.6,.1),n('hb','Hemoglobin','g/dL',10.9,.1),n('c','CRP','mg/L',42),s('a','Mayo: dışkı sıklığı',[['Normal (0)',0],['+1–2/gün (1)',1],['+3–4/gün (2)',2],['≥5/gün fazla (3)',3]],3),s('b','Mayo: kanama',[['Yok (0)',0],['Çizgi, <yarısında (1)',1],['Belirgin, çoğunda (2)',2],['Yalnız kan (3)',3]],2),s('g','Mayo: hekim değerlendirmesi',[['Normal (0)',0],['Hafif (1)',1],['Orta (2)',2],['Ağır (3)',3]],3)],
f(v,S){const k=[v.h>90,v.t>37.8,v.hb<10.5,v.c>30].filter(Boolean).length;if(!N(v.n))return NEED;const A=v.n>=6&&k>0;return{v:String(S),u:'/ 9 kısmi Mayo',h:A?'AKUT AĞIR kolit: yatır, IV steroid':S<=1?'Klinik remisyon':S<=4?'Hafif aktivite':S<=6?'Orta aktivite':'Ağır aktivite',lv:A||S>6?'hi':S>1?'mid':'ok',p:S/9,rows:[['Truelove–Witts',A?'Ağır (≥6 kanlı + '+k+' sistemik bulgu)':'Ağır ölçütü yok']],
d:P(['Yatışta: dışkı C. difficile + kültür, batın grafisi, hazırlıksız sigmoidoskopi + CMV biyopsisi, <b>DMAH profilaksisi</b>, HBV/TB taraması. Metilprednizolon 60 mg/gün.','<b>3. gün (Oxford):</b> dışkılama >8 veya 3–8 + CRP >45 → kolektomi riski ~%85: infliksimab/siklosporin + cerrahi.','<a href="#k-uk">Ülseratif kolit</a>'])}}},

{id:'hbi',t:'Harvey–Bradshaw indeksi (Crohn)',c:'ibh',tags:'crohn aktivite hbi ibh',ref:'Harvey RF, Bradshaw JM. Lancet 1980',
F:[s('g','Genel durum',sec(['Çok iyi',0],['Biraz bozuk',1],['Kötü',2],['Çok kötü',3],['Berbat',4]),1),s('p','Karın ağrısı',sec(['Yok',0],['Hafif',1],['Orta',2],['Ağır',3]),2),n('n','Dünkü sıvı dışkı sayısı','',4),s('m','Karında kitle',sec(['Yok',0],['Şüpheli',1],['Kesin',2],['Kesin ve hassas',3])),n('k','Komplikasyon sayısı','0–8',1)],
f(v,S){if(!N(v.n,v.k))return NEED;const T=S+v.n+v.k;return{v:String(T),u:'puan',h:T<5?'Remisyon':T<8?'Hafif aktivite':T<=16?'Orta aktivite':'Ağır aktivite',lv:T>16?'hi':T>=5?'mid':'ok',p:cl(T/25,0,1),d:P(['Komplikasyon: artralji, üveit, eritema nodozum, aftöz ülser, piyoderma, anal fissür, yeni fistül, apse (her biri 1).','Semptom inflamasyonu iyi yansıtmaz: <b>fekal kalprotektin, CRP ve endoskopi/İUS</b> ile doğrula (STRIDE-II). <a href="#k-crohn">Crohn</a>'])}}},

{id:'oakland',t:'Oakland skoru (alt GİS kanama)',c:'kolon',tags:'hematokezya güvenli taburculuk',ref:'Oakland K, et al. Lancet Gastroenterol Hepatol 2017 · ACG 2023',
F:[s('a','Yaş',sec(['<40',0],['40–69',1],['≥70',2]),1),s('x','Cinsiyet',sec(['Kadın',0],['Erkek',1]),1),b('p','Alt GİS kanama ile önceki yatış',1),b('r','Rektal tuşede kan',1,true),s('h','Nabız',sec(['<70',0],['70–89',1],['90–109',2],['≥110',3]),1),s('s','Sistolik KB',sec(['≥160',0],['130–159',2],['120–129',3],['90–119',4],['<90',5]),2),s('b','Hemoglobin (g/dL)',sec(['≥16',0],['13–15,9',4],['11–12,9',8],['9–10,9',13],['7–8,9',17],['<7',22]),2)],
f(v,S){return{v:String(S),u:'/ 35',h:S<=8?'Güvenli taburculuk olasılığı ≥%95':'Yatış ve izlem',lv:S<=8?'ok':S>=20?'hi':'mid',p:S/35,d:P(['≤8 puanda ve başka yatış nedeni yoksa ayaktan kolonoskopi planlanabilir. Anstabil hastada skor değil, <b>BT anjiyo</b>.','<a href="#p-agis">Alt GİS kanama</a>'])}}}
);

/* ---------- bu rehber için yazılanlar ---------- */
CALC.push(
{id:'eckardt',t:'Eckardt skoru (akalazya)',c:'ozo',tags:'akalazya poem heller yanıt disfaji',ref:'Eckardt VF, et al. Gastroenterology 1992 · ACG 2020',
F:[s('d','Disfaji',SIK4,3),s('r','Regürjitasyon',SIK4,2),s('g','Göğüs ağrısı',SIK4,1),s('k','Kilo kaybı',sec(['Yok',0],['<5 kg',1],['5–10 kg',2],['>10 kg',3]),1)],
f(v,S){return{v:String(S),u:'/ 12',h:S<=3?'Evre 0–I: tedavi sonrası başarı':S<=6?'Evre II: aktif hastalık':'Evre III: ağır',lv:S<=3?'ok':S<=6?'mid':'hi',p:S/12,d:P(['Tedavi sonrası ≤3 başarı sayılır. Semptom yanıltabilir: zamanlı baryumda 5. dakikada kolon yüksekliği <5 cm veya FLIP ile nesnel doğrula.','<b>Neden nesnel ölçüm?</b> Uzun süreli hastalıkta duyu azalır; hasta rahatlamışken özofagus genişlemeyi sürdürebilir.','<a href="#k-akalazya">Akalazya</a>'])}}},

{id:'barrett-aralik',t:'Barrett izlem aralığı',c:'ozo',tags:'prag surveyans displazi ablasyon',ref:'ESGE 2023 (DOI 10.1055/a-2176-2440)',
F:[n('m','En uzun uzunluk (M)','cm',4,.5),n('a','Yaş','yıl',62),s('d','Histoloji',[['Displazi yok',0],['Belirsiz displazi',1],['LGD (uzman patolog onaylı)',2],['HGD veya mukozal kanser',3]],0,1),b('e','Yaşam beklentisi <5 yıl',1,false,1)],
f({m,a,d,e}){if(!N(m,a))return NEED;if(e)return{v:'İzlem yok',u:'',h:'Yaşam beklentisi sınırlı',lv:'ok',d:P(['Semptoma yönelik PPI.'])};
if(d==3)return{v:'Tedavi',u:'',h:'Görünür lezyonu rezeke et, kalanı ablate et',lv:'hi',d:P(['Uzman merkezde yeniden endoskopi; EMR/ESD ile evreleme. T1b’de derinlik, LVI ve diferansiyasyona bak. <a href="#k-barrett">Barrett</a>'])};
if(d==2)return{v:'≤6 ay',u:'',h:'Tekrarla; iki endoskopide doğrulanırsa ablasyon',lv:'mid',d:P(['Aktif özofajit varsa önce PPI ile iyileştir. İkinci uzman patolog şart. <a href="#k-barrett">Barrett</a>'])};
if(d==1)return{v:'6 ay',u:'',h:'PPI’yi optimize et, yeniden örnekle',lv:'mid',d:P(['Çoğu belirsiz displazi inflamasyona bağlıdır; iyileşme sonrası kaybolur.'])};
if(m<1)return{v:'İzlem yok',u:'',h:'<1 cm düzensiz Z çizgisi',lv:'ok',d:P(['Rutin biyopsi ve izlem önerilmez.'])};
if(a>75)return{v:'Durdur',u:'',h:'75 yaş üstü, displazisiz',lv:'ok',d:P(['ESGE, 75 yaşında displazi yoksa izlemi bitirmeyi önerir.'])};
if(m>=10)return{v:'Merkez',u:'',h:'≥10 cm: uzman Barrett merkezine yönlendir',lv:'hi',d:P(['Uzun segmentte yıllık kanser riski birkaç kat yüksektir.'])};
return{v:m<3?'5':'3',u:'yıl',h:m<3?'Kısa segment (≥1–<3 cm)':'Uzun segment (≥3–<10 cm)',lv:m<3?'ok':'mid',d:P(['İnceleme ≥1 dk/cm, görünür lezyona hedefli + 2 cm’de bir dört kadran biyopsi. <a href="#k-barrett">Barrett</a>'])}}},

{id:'aims65',t:'AIMS65 (üst GİS kanamasında mortalite)',c:'mide',tags:'kanama ölüm yoğun bakım',ref:'Saltzman JR, et al. Gastrointest Endosc 2011',pts:1,
F:[b('a','Albümin <3 g/dL',1,true),b('i','INR >1,5',1),b('m','Bilinç değişikliği',1),b('s','Sistolik KB ≤90 mmHg',1),b('y','Yaş ≥65',1,true)],
f(v,S){return{v:String(S),u:'/ 5',h:'Hastane içi mortalite ≈ '+['%0,3','%1,2','%5,3','%10,3','%16,5','%24,5'][S],lv:S>=3?'hi':S==2?'mid':'ok',p:S/5,d:P(['≥2 yüksek risk. Taburculuk kararı için değil, yoğun bakım gereksinimini öngörmek için kullan; ayaktan izlem için <a href="#gbs">Glasgow–Blatchford</a>.'])}}},

{id:'ozmolar',t:'Dışkı ozmolar açığı',c:'ince',tags:'kronik ishal sekretuvar ozmotik',ref:'AGA kronik ishal · Eherer AJ, Fordtran JS. Gastroenterology 1992',
F:[n('na','Dışkı Na⁺','mmol/L',42),n('k','Dışkı K⁺','mmol/L',58)],
f({na,k}){if(!N(na,k))return NEED;const g=290-2*(na+k);return{v:fmt(g,0),u:'mOsm/kg',h:g<50?'Sekretuvar ishal':g>100?'Ozmotik ishal':'Ara bölge: karışık veya örnek hatası',lv:g<50?'hi':g>100?'ok':'mid',p:cl(g/290,0,1),d:P(['Sabit <b>290</b> kullanılır: ölçülen dışkı ozmolalitesi beklerken bakteriyle yapay yükselir. Ölçülen <290 ise dışkıya su veya seyreltik idrar karışmıştır.','Ozmotik: açlıkta durur (laktoz, Mg, sorbitol). Sekretuvar: gece de sürer (safra asidi, mikroskopik kolit, nöroendokrin).','<a href="#a-ishal">Kronik ishal algoritması</a>'])}}},

{id:'polip-aralik',t:'Polipektomi sonrası kolonoskopi aralığı',c:'kolon',tags:'adenom serrated surveyans izlem esge',ref:'ESGE 2020 (DOI 10.1055/a-1185-3109)',
F:[n('a','Adenom sayısı','',2),b('b','Adenom ≥10 mm',1,false,1),b('h','Yüksek dereceli displazi',1,false,1),b('s','Serrated ≥10 mm veya displazili',1,false,1),b('p','≥20 mm lezyon parçalı çıkarıldı',1,false,1),b('t','Organize tarama programı var',1,true,1),b('q','Hazırlık yetersiz veya çekum görülmedi',1,false,1)],
f({a,b:bb,h,s:ss,p,t,q}){if(!N(a))return NEED;if(q)return{v:'≤12',u:'ay',h:'Önce kaliteli bir kolonoskopi',lv:'hi',d:P(['Aralıklar yalnız tam çıkarım ve yüksek kaliteli bazal kolonoskopi için geçerlidir.'])};
if(p)return{v:'3–6',u:'ay',h:'Skar kontrolü, ardından 12 ay sonra izlem',lv:'hi',d:P(['Skarı yüksek çözünürlük + kromoendoskopi ile incele; nüksün çoğu ilk kontrolde bulunur ve endoskopik tedavi edilir. <a href="#k-rezeksiyon">Rezeksiyon</a>'])};
if(a>=10)return{v:'Genetik',u:'',h:'≥10 adenom: 1 yıl + genetik değerlendirme',lv:'hi',d:P(['FAP, MAP ve diğer adenomatöz polipoz sendromları. <a href="#k-herediter">Kalıtsal sendromlar</a>'])};
if(a>=5||bb||h||ss)return{v:'3',u:'yıl',h:'Yüksek riskli bulgu',lv:'mid',rows:[['Gerekçe',[a>=5?'≥5 adenom':'',bb?'≥10 mm':'',h?'HGD':'',ss?'serrated':''].filter(Boolean).join(', ')]],d:P(['3. yılda temizse 5 yıl sonra bir kez daha, sonra taramaya dön. <a href="#k-polip">Polip</a>'])};
return{v:t?'İzlem yok':'10',u:t?'':'yıl',h:t?'Tarama programına dön':'Tarama programı yoksa 10. yılda kolonoskopi',lv:'ok',d:P(['1–4 küçük düşük dereceli adenom veya <10 mm displazisiz serrated polip sonrası kanser riski toplumla benzerdir. <a href="#g-surv20">ESGE 2020</a>'])}}},

{id:'bbps',t:'Boston bağırsak hazırlığı skoru',c:'kolon',tags:'kolonoskopi temizlik kalite',ref:'Lai EJ, et al. Gastrointest Endosc 2009 · ESGE 2026',
F:[s('r','Sağ kolon',BB,2),s('t','Transvers kolon',BB,2),s('l','Sol kolon',BB,2)],
f(v,S){const y=S>=6&&Math.min(v.r,v.t,v.l)>=2;return{v:String(S),u:'/ 9',h:y?'Yeterli hazırlık':'Yetersiz: 12 ay içinde tekrarla',lv:y?'ok':'hi',p:S/9,d:P(['Yeterli: toplam ≥6 <b>ve</b> her segment ≥2. Yıkama ve aspirasyon bittikten sonra puanla.','Bir sonraki sefer: bölünmüş doz, düşük lifli diyet, 2 L ek PEG, kabızlık tedavisi. <a href="#k-kolonoskopi">Kolonoskopi</a>'])}}},

{id:'uceis',t:'UCEIS ve Mayo endoskopik',c:'ibh',tags:'ülseratif kolit endoskopi aktivite',ref:'Travis SPL, et al. Gut 2012',
F:[s('d','Damar paterni',sec(['Normal',0],['Yama tarzı kayıp',1],['Silinmiş',2]),2),s('k','Kanama',sec(['Yok',0],['Mukozal',1],['Hafif lümen içi',2],['Orta/ağır lümen içi',3]),2),s('u','Erozyon ve ülser',sec(['Yok',0],['Erozyon',1],['Yüzeyel ülser',2],['Derin ülser',3]),2)],
f(v,S){return{v:String(S),u:'/ 8',h:S<=1?'Endoskopik remisyon':S<=4?'Hafif':S<=6?'Orta':'Ağır: steroide yanıtsızlık olası',lv:S>=7?'hi':S>=2?'mid':'ok',p:S/8,d:P(['En ağır görünen bölgeyi puanla. Akut ağır kolitte <b>≥7</b>: kurtarma tedavisi ve cerrahi görüşü erkenden planla. <a href="#p-asuk">Akut ağır kolit</a>'])}}},

{id:'ses-cd',t:'SES-CD (Crohn endoskopik skoru)',c:'ibh',tags:'crohn endoskopi aktivite iyileşme',ref:'Daperno M, et al. Gastrointest Endosc 2004 · STRIDE-II 2021',
F:['İleum','Sağ kolon','Transvers','Sol kolon','Rektum'].flatMap((g,i)=>['ülser boyu','ülserli yüzey','tutulan yüzey','darlık'].map((o,j)=>n('x'+i+j,g+': '+o,'0–3',[[2,2,2,1],[1,1,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]][i][j],1))),
f(v){const g=[0,1,2,3,4].map(i=>[0,1,2,3].map(j=>v['x'+i+j]));if(!g.flat().every(x=>N(x)))return NEED;if(g.flat().some(x=>x<0||x>3))return{...NEED,h:'Her kutu 0–3 arasında olmalı'};const t=g.map(r=>r.reduce((a,c)=>a+c,0)),S=t.reduce((a,c)=>a+c,0);
return{v:String(S),u:'puan',h:S<=2?'Endoskopik remisyon':S<=6?'Hafif':S<=15?'Orta':'Ağır',lv:S>15?'hi':S>6?'mid':'ok',p:cl(S/56,0,1),rows:['İleum','Sağ','Transvers','Sol','Rektum'].map((a,i)=>[a,t[i]]),
d:tbl(['Puan','Ülser','Ülserli','Tutulan','Darlık'],[['0','Yok','%0','%0','Yok'],['1','Aftöz 1–5 mm','<%10','<%50','Tek, geçilir'],['2','5–20 mm','%10–30','%50–75','Çok, geçilir'],['3','>20 mm','>%30','>%75','Geçilmez']])+P(['Yanıt: bazale göre ≥%50 düşüş. İzole ileal hastalıkta toplam düşük kalır; segment puanını ayrıca yaz. <a href="#k-crohn">Crohn</a>'])}}},

{id:'rutgeerts',t:'Rutgeerts skoru ve ameliyat sonrası plan',c:'ibh',tags:'crohn ileokolik rezeksiyon nüks',ref:'Rutgeerts P, et al. Gastroenterology 1990 · ECCO · POCER 2015',pts:1,
F:[s('i','Neoterminal ileum (6–12. ay)',[['i0: lezyon yok',0],['i1: ≤5 aftöz ülser',1],['i2a: yalnız anastomoz hattında',2],['i2b: >5 aft, arada normal mukoza',3],['i3: diffüz aftöz ileit',4],['i4: diffüz, büyük ülser, nodül, darlık',5]],3,1),b('s','Halen sigara içiyor',1),b('p','Penetran hastalık',1,true),b('r','Önceki bağırsak rezeksiyonu',1),b('a','Perianal hastalık',1),b('u','Uzun tutulum (>50 cm)',1)],
f(v,S){const i=v.i,y=S>0,z=i>=3;return{v:['i0','i1','i2a','i2b','i3','i4'][i],u:'',h:z?'Endoskopik nüks: tedaviyi yükselt':i==2?'Sınırda: yakın izlem, kalprotektin ve US':'Nüks yok: sürdür',lv:i>=4?'hi':i>=2?'mid':'ok',p:i/5,rows:[['Klinik risk etmeni',S],['3 yılda klinik nüks',['<%5','<%5','~%15–20','~%20–40','~%40','~%90'][i]]],
d:P([y?'Yüksek riskli: ameliyattan sonra 4–8 hafta içinde anti-TNF (veya vedolizumab) ile korumaya başla, sigarayı bıraktır.':'Düşük riskli: ilaçsız izlem ya da 3 ay metronidazol seçenek; 6–12. ayda ileokolonoskopi.','Endoskopi klinikten önce gelir: semptom beklemek geri dönüşsüz darlığa izin verir. <a href="#k-crohn">Crohn</a>'])}}},

{id:'page-b',t:'PAGE-B ve aMAP (HCC riski)',c:'kctm',tags:'hepatit b hcc risk tarama',ref:'Papatheodoridis G, et al. J Hepatol 2016 · Fan R, et al. J Hepatol 2020',
F:[n('a','Yaş','yıl',52),s('x','Cinsiyet',[['Erkek',1],['Kadın',0]],0,1),n('p','Trombosit','×10³/µL',168),n('b','Bilirubin (aMAP)','mg/dL',.9,.1),n('al','Albümin (aMAP)','g/dL',4.2,.1)],
f({a,x,p,b:bi,al}){if(!N(a,p))return NEED;const S=(a<30?0:a<40?2:a<50?4:a<60?6:a<70?8:10)+(x?6:0)+(p>=200?0:p>=100?6:9);
const M=N(bi,al)&&bi>0?((.06*a+.89*x+.48*(Math.log10(bi*17.1)*.66+al*10*-.085)-.01*p)+7.4)/14.77*100:NaN;
return{v:String(S),u:'PAGE-B',h:S<=9?'Düşük risk (5 yılda ~%0)':S<=17?'Orta risk (5 yılda ~%3–4): izle':'Yüksek risk (5 yılda ~%16–17): izle',lv:S>=18?'hi':S>=10?'mid':'ok',p:cl(S/25,0,1),rows:[['aMAP (0–100)',N(M)?fmt(M,0)+(M<50?' · düşük':M<=60?' · orta':' · yüksek'):'—']],
d:P(['PAGE-B, nükleozid analoğu alan beyaz ırk kohortunda geliştirildi. <b>Sirozlu herkes</b> puandan bağımsız 6 ayda bir taranır.','aMAP etiyolojiden bağımsızdır: <50 düşük (yılda <%0,2), >60 yüksek. <a href="#k-hcc">HCC</a> · <a href="#k-hbv">Hepatit B</a>'])}}},

{id:'audit-c',t:'AUDIT-C ve alkol miktarı',c:'hep',tags:'alkol tarama masld metald',ref:'Bush K, et al. Arch Intern Med 1998 · Delphi SLD adlandırması 2023',
F:[s('a','Ne sıklıkta içiyorsunuz?',sec(['Hiç',0],['Ayda ≤1',1],['Ayda 2–4',2],['Haftada 2–3',3],['Haftada ≥4',4]),3),s('b','İçtiğiniz gün kaç standart içki?',sec(['1–2',0],['3–4',1],['5–6',2],['7–9',3],['≥10',4]),1),s('c','Ne sıklıkta ≥6 içki?',sec(['Hiç',0],['Ayda birden az',1],['Ayda bir',2],['Haftada bir',3],['Her gün',4]),1),s('x','Cinsiyet',SEX,0,1),n('g','Haftalık standart içki sayısı','adet',18)],
f(v,S){const e=v.x?3:4,g=N(v.g)?v.g*10:NaN,d=g/7,A=v.x?20:30,B=v.x?50:60;const k=!N(g)?'—':d>B?'Alkol ilişkili (ALD)':d>=A?'MetALD aralığı':'MASLD ile uyumlu';
return{v:String(S),u:'/ 12',h:S>=e?'Riskli içme olası: tam AUDIT + kısa görüşme':'Tarama negatif',lv:S>=e+4?'hi':S>=e?'mid':'ok',p:S/12,rows:[['Günlük ortalama',N(g)?fmt(d,0)+' g etanol':'—'],['Steatotik KC sınıfı (kardiyometabolik risk varsa)',k]],d:P(['1 standart içki = 10 g etanol (330 mL bira ~13 g, 150 mL şarap ~14 g, 50 mL rakı ~16–18 g).','Beyan şüpheliyse <b>fosfatidiletanol (PEth)</b> son 2–4 haftayı gösterir. <a href="#k-ald">ALD</a> · <a href="#k-masld">MASLD</a>'])}}},

{id:'aih-skor',t:'Basitleştirilmiş otoimmün hepatit skoru',c:'hep',tags:'oih ana asma igg biyopsi',ref:'Hennes EM, et al. Hepatology 2008',
F:[s('o','Otoantikor',sec(['Negatif',0],['ANA veya ASMA ≥1:40',1],['ANA/ASMA ≥1:80, LKM ≥1:40 veya SLA (+)',2]),2),s('g','IgG',sec(['Normal',0],['>ÜSN',1],['>1,1 × ÜSN',2]),2),s('h','Histoloji',sec(['Uyumsuz / yapılmadı',0],['Uyumlu',1],['Tipik',2]),1),s('v','Viral hepatit dışlandı',sec(['Hayır',0],['Evet',2]),1)],
f(v,S){return{v:String(S),u:'/ 8',h:S>=7?'Kesin OİH':S==6?'Olası OİH':'Ölçüt karşılanmıyor',lv:S>=7?'ok':S==6?'mid':'none',p:S/8,d:P(['Akut/fulminan başlangıçta, seronegatif hastada ve ilaca bağlı OİH’de duyarlılığı düşer: düşük puan dışlamaz. Kuşkuluysa eski (1999) skor veya steroid yanıtı.','<a href="#k-aih">Otoimmün hepatit</a>'])}}},

{id:'leipzig',t:'Leipzig skoru (Wilson)',c:'hep',tags:'wilson seruloplazmin bakır kayser fleischer atp7b',ref:'Ferenci P, et al. Liver Int 2003 · EASL',
F:[s('k','Kayser–Fleischer halkası',sec(['Yok',0],['Var',2])),s('n','Nörolojik bulgu / tipik MR',sec(['Yok',0],['Hafif',1],['Ağır',2])),s('c','Seruloplazmin',sec(['Normal (>20 mg/dL)',0],['10–20 mg/dL',1],['<10 mg/dL',2]),1),b('h','Coombs (−) hemolitik anemi',1),s('b','Karaciğer bakırı',sec(['Bakılmadı',0],['Normal',-1],['Artmış (≤5 × ÜSN)',1],['>5 × ÜSN (>250 µg/g)',2])),b('r','Rodanin (+) granül (bakır ölçülemiyorsa)',1),s('u','24 saat idrar bakırı',sec(['Normal',0],['1–2 × ÜSN',1],['>2 × ÜSN veya penisilamin sonrası >5 ×',2]),2),s('m','ATP7B',sec(['Bakılmadı / yok',0],['Tek allel',1],['İki allel',4]))],pts:1,
f(v,S){return{v:String(S),u:'puan',h:S>=4?'Tanı konur':S==3?'Olası: ek test':'Olası değil',lv:S>=4?'hi':S==3?'mid':'ok',p:cl(S/12,0,1),d:P(['<b>Seruloplazmin</b> akut fazda ve östrojenle normale çıkabilir; sirozda yalancı düşer.','Tanı konunca birinci derece akrabaları tara. ALF + hemoliz + ALP/bilirubin <4: acil nakil değerlendirmesi. <a href="#k-wilson">Wilson</a>'])}}},

{id:'pbc-yanit',t:'PBC: UDCA yanıtı',c:'hep',tags:'udca paris toronto alp ikinci basamak ppar',ref:'Paris II: Corpechot C, et al. J Hepatol 2011 · Toronto: Kumagi T, et al. 2010 · AGA/AASLD 2026',
F:[n('alp','ALP (12. ay)','× ÜSN',1.9,.1),n('ast','AST','× ÜSN',1.2,.1),n('bil','Total bilirubin','mg/dL',.9,.1),n('l','LSM','kPa',8.4,.1),n('kg','Ağırlık','kg',70),n('d','Günlük UDCA','mg',750,250)],
f({alp,ast,bil,l,kg,d}){if(!N(alp,ast,bil))return NEED;const p2=alp<=1.5&&ast<=1.5&&bil<=1,to=alp<=1.67,nm=alp<=1&&bil<=.6,mk=N(kg,d)&&kg?d/kg:NaN,az=N(mk)&&mk<13;
return{v:p2?(nm?'Derin yanıt':'Yeterli'):'Yetersiz',u:'',h:p2?'UDCA ile sürdür':az?'Önce dozu 13–15 mg/kg’a çıkar ve uyumu sor':'İkinci basamak: PPAR agonisti',lv:p2?'ok':'hi',rows:[['Paris II',p2?'karşılıyor':'karşılamıyor'],['Toronto (ALP ≤1,67×)',to?'karşılıyor':'karşılamıyor'],['UDCA dozu',N(mk)?fmt(mk,1)+' mg/kg':'—'],['LSM >9,6 kPa',N(l)?(l>9.6?'evet: kötü prognoz':'hayır'):'—']],
d:P(['Yanıtı 6–12. ayda ölç. Hedef giderek ALP’nin <b>normalleşmesi</b> ve bilirubinin ≤0,6 × ÜSN olmasıdır.','Yetersiz yanıtta elafibranor, seladelpar veya fibrat. <a href="#k-pbc">PBC</a>'])}}},

{id:'nak',t:'N-asetilsistein dozu (21 saatlik IV)',c:'hep',tags:'parasetamol nac alf',ref:'Prescott rejimi · EASL ALF 2017 · ürün bilgisi',
F:[n('kg','Ağırlık (en çok 110 kg hesaplanır)','kg',72)],
f({kg}){if(!N(kg)||kg<=0)return NEED;const w=Math.min(kg,110),a=w*150,c=w*50,d=w*100;return{v:fmt((a+c+d)/1000,1),u:'g toplam',h:'300 mg/kg, 21 saatte üç torba',lv:'ok',rows:[['1. torba: 200 mL %5 dekstroz, 60 dk',fmt(a/1000,1)+' g'],['2. torba: 500 mL, 4 saat',fmt(c/1000,1)+' g'],['3. torba: 1000 mL, 16 saat',fmt(d/1000,1)+' g'],['%20 ampul hacmi (200 mg/mL)',fmt((a+c+d)/200,0)+' mL']],
d:P(['ALF’de 3. torba hızını INR <1,5–2 ve ensefalopati düzelene dek sürdür. Sıvıyı azalt: düşük ağırlık ve beyin ödeminde hacim önemlidir.','İlk saatte anafilaktoid reaksiyon (döküntü, bronkospazm): durdur, antihistaminik, yarı hızda yeniden başla. <a href="#p-alf">ALF protokolü</a>'])}}},

{id:'hvpg',t:'HVPG ve portal basınç eşikleri',c:'siroz',tags:'hepatik ven basınç gradyanı csph tips ppg',ref:'Baveno VII 2022',
F:[n('w','Kama (WHVP)','mmHg',27),n('f','Serbest (FHVP)','mmHg',9),n('o','Önceki HVPG (varsa)','mmHg',0)],
f({w,f:fr,o}){if(!N(w,fr))return NEED;const g=w-fr,r=N(o)&&o>0?(o-g)/o*100:NaN;return{v:fmt(g,0),u:'mmHg',h:g<=5?'Normal':g<10?'Hafif portal hipertansiyon':g<12?'Klinik anlamlı (CSPH)':g<20?'Varis kanaması eşiği aşıldı':'≥20: yeniden kanama ve ölüm riski yüksek',lv:g>=20?'hi':g>=10?'mid':'ok',p:cl(g/30,0,1),rows:[['Değişim',N(r)?(r>=0?'−':'+')+'%'+fmt(Math.abs(r),0)+(g<=12||r>=20?' · yanıt var (≥%20 veya ≤12)':r>=10?' · birincil korumada yeterli olabilir':' · yanıt yok'):'—']],
d:P(['Presinüzoidal hastalıkta (PSVD, şistozoma, PVT) HVPG portal basıncı <b>olduğundan düşük</b> gösterir.','MASLD sirozunda 10 mmHg altında da dekompansasyon görülebilir. TIPS sonrası hedef PPG <12 mmHg. <a href="#k-porthtn">Portal hipertansiyon</a>'])}}},

{id:'milan',t:'HCC’de nakil ölçütleri',c:'kctm',tags:'milan ucsf up to seven afp skoru duvoux',ref:'Mazzaferro V 1996, 2009 · Yao FY 2001 · Duvoux C 2012',
F:[n('k','Nodül sayısı','',2),n('b','En büyük çap','cm',3.4,.1),n('t','Çaplar toplamı','cm',5.6,.1),n('a','AFP','ng/mL',85),b('v','Makrovasküler invazyon veya yayılım',1,false,1)],
f({k,b:bb,t,a,v}){if(!N(k,bb)||k<1)return NEED;if(v)return{v:'Uygun değil',u:'',h:'Makrovasküler invazyon / yayılım',lv:'hi',d:P(['Sistemik tedavi veya TARE sonrası kalıcı tam yanıt alınan seçilmiş olgular merkezde tartışılır.'])};
const mi=(k==1&&bb<=5)||(k<=3&&bb<=3),top=k==1?bb:t,uc=(k==1&&bb<=6.5)||(k<=3&&bb<=4.5&&N(top)&&top<=8),u7=k+bb<=7,af=(bb<=3?0:bb<=6?1:4)+(k<=3?0:2)+(N(a)?(a<=100?0:a<=1000?2:3):0);
return{v:mi?'Milan içi':'Milan dışı',u:'',h:mi?'Standart nakil ölçütü karşılanıyor':af<=2?'AFP skoru ≤2: genişletilmiş ölçütle değerlendir':'Önce evre düşürme',lv:mi?'ok':af<=2?'mid':'hi',rows:[['UCSF',uc?'içinde':'dışında'],['Up-to-7',u7?'içinde':'dışında'],['AFP skoru',N(a)?af+' ('+(af<=2?'düşük':'yüksek')+' nüks riski)':'—']],
d:P(['Milan: tek ≤5 cm veya ≤3 nodül, her biri ≤3 cm. AFP >1000 Milan içinde de mikrovasküler invazyon düşündürür: önce tedaviyle düşür.','Türkiye’de ulusal ve merkez ölçütleri ayrıca uygulanır. <a href="#k-hcc">HCC</a> · <a href="#k-nakil">Nakil</a>'])}}},

{id:'asge-tas',t:'Koledok taşı olasılığı (ASGE / ESGE)',c:'safra',tags:'koledokolitiazis ercp eus mrcp',ref:'ASGE 2019 · ESGE 2019 (DOI 10.1055/a-0862-0346)',
F:[b('u','US/BT’de koledokta taş',1,false,1),b('k','Kolanjit',1,false,1),n('b','Bilirubin','mg/dL',3.1,.1),n('d','Koledok çapı','mm',8,.5),b('c','Kese alınmış',1,false,1),b('e','ALT/AST/ALP/GGT yüksek',1,true,1),n('y','Yaş','yıl',61)],
f({u,k,b:bi,d,c,e,y}){if(!N(bi,d))return NEED;const g=d>(c?8:6),hi=u||k||(bi>4&&g),eh=u||k,o=e||g||bi>1.2||(N(y)&&y>55);
return{v:hi?'Yüksek':o?'Orta':'Düşük',u:'olasılık',h:hi?(eh?'ERKP':'ASGE’ye göre ERKP; ESGE’ye göre önce EUS/MRCP'):o?'EUS veya MRCP':'Ek görüntüleme yok: kolesistektomi',lv:hi?'hi':o?'mid':'ok',rows:[['Koledok',g?'geniş (>'+(c?8:6)+' mm)':'normal']],
d:P(['<b>Neden ayrım önemli?</b> Gereksiz ERKP %5–10 komplikasyon taşır; EUS ve MRCP taşın yokluğunu %95’in üzerinde doğrular.','<a href="#a-tas">Koledok taşı algoritması</a>'])}}},

{id:'tokyo',t:'Tokyo 2018: kolanjit tanı ve şiddeti',c:'safra',tags:'tg18 drenaj kolanjit',ref:'Kiriyama S, et al. J Hepatobiliary Pancreat Sci 2018',
F:[b('a1','Ateş >38 °C veya titreme',1,true,1),b('a2','Lökosit <4 / >10 veya CRP ≥1 mg/dL',1,true,1),b('b1','Bilirubin ≥2 mg/dL',1,true,1),b('b2','ALP, GGT, AST veya ALT >1,5 × ÜSN',1,true,1),b('c1','Safra yollarında genişleme',1,true,1),b('c2','Neden görülüyor (taş, darlık, stent)',1,false,1),b('o','Organ yetmezliği (şok, bilinç, P/F <300, Cr >2, INR >1,5, trombosit <100)',1,false,1),b('m1','Lökosit >12 veya <4',1,true,1),b('m2','Ateş ≥39 °C',1,false,1),b('m3','Yaş ≥75',1,false,1),b('m4','Bilirubin ≥5 mg/dL',1,true,1),b('m5','Albümin <0,7 × alt sınır',1,false,1)],
f(v){const A=v.a1||v.a2,B=v.b1||v.b2,C=v.c1||v.c2,k=A&&B&&C,z=A&&(B||C),m=v.m1+v.m2+v.m3+v.m4+v.m5,g=v.o?3:m>=2?2:1;
if(!z)return{v:'Ölçüt yok',u:'',h:'Kolanjit ölçütü karşılanmıyor',lv:'none',d:P(['Klinik kuşku sürüyorsa 6–12 saatte yeniden değerlendir.'])};
return{v:'Derece '+['','I','II','III'][g],u:k?'kesin':'kuşkulu',h:['','Antibiyotik; 24 saatte yanıt yoksa drenaj','Erken drenaj (≤48–72 saat)','Resüsitasyonla birlikte acil drenaj (≤12 saat)'][g],lv:['','ok','mid','hi'][g],p:g/3,rows:[['A inflamasyon / B kolestaz / C görüntü',[A,B,C].map(x=>x?'+':'−').join(' / ')],['Derece II ölçütü',m+' (≥2)']],d:P(['<a href="#p-kolanjit">Akut kolanjit protokolü</a> · <a href="#n-tokyo">Ölçütlerin tamamı</a>'])}}},

{id:'haps',t:'HAPS (zararsız akut pankreatit)',c:'pank',tags:'pankreatit taburcu hafif',ref:'Lankisch PG, et al. Clin Gastroenterol Hepatol 2009',
F:[s('x','Cinsiyet',SEX,0,1),b('p','Defans / rebound',1,false,1),n('h','Hematokrit','%',41),n('c','Kreatinin','mg/dL',.9,.1)],
f({x,p,h,c}){if(!N(h,c))return NEED;const e=x?39.6:43,z=!p&&h<=e&&c<2;return{v:z?'Zararsız':'Sağlanmıyor',u:'',h:z?'Ağır seyir olasılığı çok düşük (~%2)':'Risk dışlanamaz: yatır ve izle',lv:z?'ok':'mid',rows:[['Hct eşiği','≤%'+fmt(e,1)]],d:P(['Yalnız ilk 30 dakikada hafif seyri öngörür. Ağır seyir için <a href="#bisap">BISAP</a>, SIRS ve 48. saat BUN’u kullan.'])}}},

{id:'ctsi',t:'BT şiddet indeksi (CTSI)',c:'pank',tags:'balthazar nekroz pankreatit bt',ref:'Balthazar EJ, et al. Radiology 1990',
F:[s('g','Balthazar derecesi',sec(['A: normal',0],['B: pankreasta büyüme',1],['C: peripankreatik yağ tutulumu',2],['D: tek koleksiyon',3],['E: ≥2 koleksiyon veya gaz',4]),3),s('n','Nekroz',sec(['Yok',0],['<%30',2],['%30–50',4],['>%50',6]),1)],
f(v,S){return{v:String(S),u:'/ 10',h:S<=3?'Hafif (mortalite ~%3)':S<=6?'Orta (mortalite ~%6)':'Ağır (mortalite ~%17)',lv:S>=7?'hi':S>=4?'mid':'ok',p:S/10,d:P(['En erken 72–96. saatte kontrastlı BT ile. Erken BT nekrozu olduğundan az gösterir. <a href="#n-atlanta">Atlanta</a>'])}}},

{id:'ilac-kes',t:'Endoskopi öncesi antitrombotik: son doz günü',c:'endo',tags:'doak varfarin klopidogrel köprü polipektomi',ref:'BSG/ESGE 2021 (DOI 10.1055/a-1547-2282)',
F:[s('i','İlaç',[['Apiksaban / rivaroksaban / edoksaban','x'],['Dabigatran','d'],['Varfarin','v'],['Klopidogrel / prasugrel / tikagrelor','p'],['Aspirin','a']],0,1),s('r','İşlem',[['Yüksek riskli (polipektomi, EMR/ESD, sfinkterotomi, EUS-FNA, PEG, EBL)',1],['Düşük riskli (tanısal ± biyopsi, biliyer stent)',0]],0,1),s('t','Tromboz riski',[['Düşük',0],['Yüksek (mekanik mitral kapak, VTE <3 ay, yakın stent/AKS, AF + yüksek skor)',1]],0,1),n('c','Kreatinin klirensi (CrCl)','mL/dk',62)],
f({i,r,t,c}){const k=(v,h,lv,d)=>({v,u:'',h,lv,d:P([...d,'<a href="#p-antitrombotik">Gün tablosu ve yeniden başlama</a>'])});
if(i=='a')return k('Kesme',r?'Aspirin sürer (büyük ESD/EMR’de bireysel)':'Aspirin sürer','ok',['İkincil korumada kesmek iskemik olayı 2–3 kat artırır.']);
if(!r)return i=='x'||i=='d'?k('O sabah alma','Düşük riskli işlem: yalnız sabah dozunu atla','ok',['Akşam dozuyla devam.']):i=='v'?k('Sürdür','İşlemden 1 hafta önce INR bak, terapötik aralıkta olsun','ok',['INR aralık üstündeyse dozu azalt.']):k('Sürdür','Düşük riskli işlemde P2Y12 inhibitörü kesilmez','ok',['']);
if(i=='v')return t?k('5 gün önce','Kes + LMWH köprü: kesimden 2 gün sonra başla','hi',['LMWH’nin son dozu işlemden ≥24 saat önce. İşlem günü INR <1,5. Akşam varfarin, LMWH’yi INR hedefe gelene dek sürdür.']):k('5 gün önce','Kes, köprü yok; işlem günü INR <1,5','mid',['Aynı akşam olağan dozla yeniden başla, 1 hafta sonra INR.']);
if(i=='p')return t?k('Ertele','Kardiyolojiyi ara: DES <12 ay, metal stent <1 ay','hi',['Ertelenemiyorsa P2Y12 kesilir, aspirin sürer.']):k('7 gün önce','Kes, aspirin varsa sürdür','mid',['En geç 2–3 gün sonra yeniden başla. Ürün bilgileri tikagrelor için daha kısa süre verir; BSG/ESGE bütün P2Y12 inhibitörlerinde 7 gün önerir.']);
if(!N(c))return NEED;if(c<30&&i=='x')return k('≥3 gün önce','CrCl <30: hematolojiyle birlikte karar ver','hi',['Birikim beklenir; anti-Xa düzeyi yardımcıdır.']);
if(i=='d'&&c<50)return k('5 gün önce','Dabigatran + CrCl 30–50: son doz 5 gün önce','hi',['Dabigatran %80 böbrekten atılır. CrCl <30 ise kullanım kontrendikedir.']);
return k('3 gün önce','Son doz işlemden 3 gün önce (>48 saat ilaçsız)','mid',['Köprü gerekmez. Kanama riskine göre 2–3 gün sonra yeniden başla.'])}},

{id:'net-derece',t:'GEP-NET derecesi (WHO 2022)',c:'onko',tags:'nöroendokrin ki-67 mitoz nec',ref:'WHO 2022 · ENETS 2023',
F:[n('k','Ki-67','%',6,.1),n('m','Mitoz','/2 mm²',3),s('d','Diferansiyasyon',[['İyi diferansiye',0],['Kötü diferansiye (küçük/büyük hücreli)',1]],0,1)],
f({k,m,d}){if(!N(k))return NEED;if(d)return{v:'NEC',u:'',h:'Nöroendokrin karsinom: platin + etoposid',lv:'hi',d:P(['Ki-67 genelde >%55. Grade verilmez, tümü yüksek derecelidir. <a href="#k-net">NET</a>'])};
const g=Math.max(k<3?1:k<=20?2:3,N(m)?(m<2?1:m<=20?2:3):1);return{v:'NET G'+g,u:'',h:['','Somatostatin analoğu veya izlem','SSA; ilerlerse PRRT, everolimus, CAPTEM','PRRT veya CAPTEM; SSTR ve FDG PET birlikte'][g],lv:['','ok','mid','hi'][g],p:cl(k/60,0,1),d:P(['Ki-67 ve mitoz farklı derece veriyorsa <b>yüksek olan</b> geçerlidir; en yoğun alanda ≥500 hücre sayılır. <a href="#k-net">NET</a>'])}}},

{id:'nrs',t:'NRS-2002 (malnütrisyon riski)',c:'nutr',tags:'beslenme tarama yatış',ref:'Kondrup J, et al. Clin Nutr 2003 · ESPEN',
F:[s('a','Beslenme durumu',sec(['Normal',0],['3 ayda >%5 kayıp veya alım %50–75',1],['2 ayda >%5 kayıp, VKİ 18,5–20,5 veya alım %25–50',2],['1 ayda >%5 kayıp, VKİ <18,5 veya alım <%25',3]),2),s('b','Hastalık şiddeti',sec(['Normal gereksinim',0],['Kronik hastalık, siroz, KOAH, kalça kırığı',1],['Büyük karın cerrahisi, ağır pnömoni, inme',2],['Yoğun bakım (APACHE >10), kafa travması',3]),1),b('y','Yaş ≥70',1)],pts:1,
f(v,S){return{v:String(S),u:'/ 7',h:S>=3?'Risk altında: beslenme planı yap':'Haftada bir yeniden tara',lv:S>=5?'hi':S>=3?'mid':'ok',p:S/7,d:P(['Asit ve ödemde kilo yanıltır: siroz için el kavrama gücü, L3 kas indeksi veya RFH-NPT kullan.','≥5 puan ve ≥5 gün açlık: <a href="#refeed">yeniden besleme riski</a>. <a href="#k-nutrisyon">Klinik nütrisyon</a>'])}}},

{id:'refeed',t:'Yeniden besleme riski ve başlangıç kalorisi',c:'nutr',tags:'refeeding fosfat tiamin enerji',ref:'NICE CG32 · ASPEN 2020',
F:[n('kg','Ağırlık','kg',48),s('v','VKİ',[['≥18,5',0],['16–18,4',1],['<16',2]],1,1),s('l','3–6 ayda kilo kaybı',[['<%10',0],['%10–15',1],['>%15',2]],1,1),s('a','Alım neredeyse yok',[['≤5 gün',0],['6–10 gün',1],['>10 gün',2]],0,1),b('e','Beslenmeden önce K, P veya Mg düşük',2,false,1),b('m','Alkol, insülin, kemoterapi, antasit veya diüretik',1,true,1)],
f({kg,v,l,a,e,m}){if(!N(kg))return NEED;const X=[v,l,a,e],mj=X.filter(x=>x==2).length,mn=X.filter(x=>x==1).length+(m?1:0),hi=mj>=1||mn>=2,ek=v==2&&a==2;const k=ek?5:hi?10:25;
return{v:fmt(kg*k,0),u:'kcal/gün başla',h:ek?'Çok yüksek risk: 5 kcal/kg, monitörlü':hi?'Yüksek risk: 10 kcal/kg':'Düşük risk: 25 kcal/kg',lv:ek||hi?'hi':'ok',rows:[['Ana ölçüt (≥1)',mj],['Yan ölçüt (≥2)',mn],['Hedef (4–7. gün)',fmt(kg*25,0)+'–'+fmt(kg*30,0)+' kcal'],['Protein hedefi',fmt(kg*1.2,0)+'–'+fmt(kg*1.5,0)+' g']],
d:P(['Kaloriden <b>önce</b> tiamin 200–300 mg/gün; K, P, Mg yerine koy. 1–2 günde bir %25–33 artır, ilk 72 saatte elektroliti 12 saatte bir ölç.','<a href="#p-refeeding">Yeniden besleme protokolü</a>'])}}},

{id:'ilac-doz',t:'Kiloya göre GİS ilaç dozları',c:'ozel',tags:'udca azatiyoprin infliksimab ustekinumab metilprednizolon ribavirin tdf',ref:'Ürün bilgileri · ECCO · EASL',
F:[n('kg','Ağırlık','kg',74),s('t','Tiyopürin metabolizması (TPMT/NUDT15)',[['Normal',1],['Ara (heterozigot)',.5],['Düşük (homozigot)',0]],0,1)],
f({kg,t}){if(!N(kg)||kg<=0)return NEED;const r=(a,b)=>fmt(kg*a,0)+'–'+fmt(kg*b,0)+' mg',u=kg<=55?260:kg<=85?390:520;
return{v:fmt(kg,0),u:'kg',h:'Hesaplanan günlük / tek dozlar',lv:'ok',rows:[['UDCA, PBC (13–15 mg/kg/gün)',r(13,15)],['UDCA, PSC (15–20 mg/kg/gün)',r(15,20)],['Azatiyoprin (2–2,5 mg/kg/gün)',t?r(2*t,2.5*t):'Verme'],['Merkaptopürin (1–1,5 mg/kg/gün)',t?r(1*t,1.5*t):'Verme'],['İnfliksimab 5 / 10 mg/kg',fmt(kg*5,0)+' / '+fmt(kg*10,0)+' mg'],['Ustekinumab IV yükleme',u+' mg'],['Siklosporin IV (2 mg/kg/gün)',fmt(kg*2,0)+' mg'],['Albümin, SBP 1. gün (1,5 g/kg)',fmt(Math.min(kg*1.5,150),0)+' g']],
d:P(['Heterozigotta dozu yarıya indir, homozigotta tiyopürin verme (ağır miyelosupresyon). Allopurinol kullanan hastada tiyopürin dozu %25–33’e iner.','Flakon ve tabletlere yuvarla; böbrek/karaciğer işlevine göre düzelt. <a href="#k-ibh-ilac">İBH ilaçları</a>'])}}}
);
