/* Hesaplayıcılar (1) ve infüzyon önayarları */
/* ---------- infusion presets: name, amount, base unit, volume mL, dose unit, dose, lo, hi, note ---------- */
const DR=[
['Noradrenalin',8,'mg',100,'mcg/kg/dk',0.1,0.05,1,'Sepsiste ilk seçenek; periferik geniş damardan başlanabilir. ≥0,25 mcg/kg/dk → vazopressin ekle.'],
['Adrenalin',4,'mg',100,'mcg/kg/dk',0.05,0.01,0.5,'Refrakter anafilakside 0,05–0,1 mcg/kg/dk.'],
['Dopamin',400,'mg',250,'mcg/kg/dk',5,2,20,'Septik şokta noradrenaline alternatif değil (aritmi).'],
['Dobutamin',500,'mg',250,'mcg/kg/dk',5,2.5,20,'Kardiyak disfonksiyon + hipoperfüzyon.'],
['Vazopressin',20,'Ü',100,'Ü/dk',0.03,0.01,0.04,'Septik şokta sabit 0,03 Ü/dk.'],
['Nitrogliserin',50,'mg',250,'mcg/dk',10,5,200,'3–5 dakikada bir 5–10 mcg/dk artır.'],
['Nitroprussid',50,'mg',250,'mcg/kg/dk',0.3,0.3,3,'Işıktan koru; uzun süreli/yüksek dozda siyanür toksisitesi.'],
['Labetalol',200,'mg',200,'mg/dk',1,0.5,2,'Bolus 20 mg IV, 10 dk ara 40–80 mg (toplam ≤300 mg).'],
['Nikardipin',25,'mg',250,'mg/sa',5,2.5,15,'5–15 dakikada bir 2,5 mg/sa artır.'],
['Esmolol',2500,'mg',250,'mcg/kg/dk',50,50,300,'Yükleme 0,5–1 mg/kg 1 dk.'],
['Amiodaron',900,'mg',500,'mg/dk',1,0.5,1,'%5 dekstrozda; 1 mg/dk × 6 sa → 0,5 mg/dk × 18 sa.'],
['Diltiazem',125,'mg',125,'mg/sa',10,5,15,'Bolus 0,25 mg/kg 2 dk; EF ≤%40 ise kaçın.'],
['İnsülin (regüler)',50,'Ü',50,'Ü/kg/sa',0.1,0.05,0.1,'DKA: glukoz <250 mg/dL → 0,05 Ü/kg/sa + dekstroz.'],
['Heparin (UFH)',25000,'Ü',500,'Ü/kg/sa',18,12,18,'VTE: 80 Ü/kg bolus + 18 Ü/kg/sa; AKS: 60 Ü/kg + 12 Ü/kg/sa (max 1000 Ü/sa). aPTT/anti-Xa ile titre.'],
['Furosemid',250,'mg',50,'mg/sa',10,5,40,'Bolus sonrası infüzyon; ototoksisite için yüksek hızlardan kaçın.'],
['Midazolam',50,'mg',50,'mg/kg/sa',0.05,0.02,0.1,'Birikim (böbrek/karaciğer yetmezliği).'],
['Propofol %1',500,'mg',50,'mg/kg/sa',1,0.3,3,'>4 mg/kg/sa ve uzun süreli kullanımda PRIS; trigliserid izle.'],
['Fentanil',0.5,'mg',50,'mcg/sa',50,25,200,''],
['Deksmedetomidin',0.2,'mg',50,'mcg/kg/sa',0.5,0.2,1.4,'Bolus önerilmez; bradikardi ve hipotansiyon.'],
['Terlipressin (sürekli)',2,'mg',50,'mg/gün',2,2,12,'HRS-AKI: 2 mg/gün başla; yanıtsızsa 12 mg/gün’e kadar.'],
['Somatostatin',3,'mg',50,'mcg/sa',250,250,500,'Bolus 250 mcg; 2–5 gün.'],
['Oktreotid',0.5,'mg',50,'mcg/sa',50,25,50,'Bolus 50 mcg; 2–5 gün.'],
['Pantoprazol',80,'mg',50,'mg/sa',8,8,8,'80 mg bolus sonrası; ESGE ≥2×/gün yüksek doz bolusu eşdeğer kabul eder.']];
const UF={'mcg/kg/dk':(d,w)=>d*w*60/1000,'mcg/dk':d=>d*60/1000,'mcg/kg/sa':(d,w)=>d*w/1000,'mcg/sa':d=>d/1000,'mg/dk':d=>d*60,'mg/sa':d=>d,'mg/kg/sa':(d,w)=>d*w,'mg/gün':d=>d/24,'Ü/dk':d=>d*60,'Ü/sa':d=>d,'Ü/kg/sa':(d,w)=>d*w};

/* ---------- calculators ---------- */
const CALC=[
{id:'kan-gazi',t:'Kan gazı analizi',c:'acil',tags:'abg asit baz anyon açığı winter delta oranı kompanzasyon',ref:'Berend K, et al. NEJM 2014;371:1434 · Kraut JA, Madias NE. Nat Rev Nephrol 2010 · Seifter JL. NEJM 2014',
F:[n('ph','pH','',7.23,.01),n('pco2','pCO₂','mmHg',22),n('hco3','HCO₃⁻','mmol/L',9),n('na','Na⁺','mmol/L',138),n('cl','Cl⁻','mmol/L',104),n('alb','Albümin','g/dL',3.2,.1)],
f(v){const{ph,pco2,hco3,na,cl:c,alb}=v;if(!N(ph,pco2,hco3))return NEED;
let h,no=[];const ac=ph<7.35,al=ph>7.45;
const hh=6.1+Math.log10(hco3/(.03*pco2));
if(ac&&hco3<22){h='Metabolik asidoz';const e=1.5*hco3+8;no.push(`Beklenen pCO₂ (Winter): <b>${fmt(e)} ± 2 mmHg</b> → `+(pco2>e+2?'<b>eşlik eden respiratuvar asidoz</b>':pco2<e-2?'<b>eşlik eden respiratuvar alkaloz</b>':'solunumsal kompanzasyon uygun.'))}
else if(ac&&pco2>45){h='Respiratuvar asidoz';const a=24+.1*(pco2-40),k=24+.35*(pco2-40);no.push(`Beklenen HCO₃⁻: akut ${fmt(a)}, kronik ${fmt(k)} mmol/L → `+(hco3<a-2?'<b>eşlik eden metabolik asidoz</b>':hco3>k+2?'<b>eşlik eden metabolik alkaloz</b>':hco3<=a+2?'akut süreç.':'kronik veya akut-üzerine-kronik süreç.'))}
else if(al&&hco3>26){h='Metabolik alkaloz';const e=.7*hco3+21;no.push(`Beklenen pCO₂: <b>${fmt(e)} ± 2 mmHg</b> → `+(pco2>e+2?'<b>eşlik eden respiratuvar asidoz</b>':pco2<e-2?'<b>eşlik eden respiratuvar alkaloz</b>':'kompanzasyon uygun.'));no.push('İdrar Cl⁻ <25 mmol/L → klor yanıtlı (kusma, NG drenaj, diüretik sonrası); >40 mmol/L → mineralokortikoid fazlalığı, aktif diüretik, Bartter/Gitelman, ağır hipokalemi.')}
else if(al&&pco2<35){h='Respiratuvar alkaloz';const a=24-.2*(40-pco2),k=24-.4*(40-pco2);no.push(`Beklenen HCO₃⁻: akut ${fmt(a)}, kronik ${fmt(k)} mmol/L → `+(hco3<k-2?'<b>eşlik eden metabolik asidoz</b>':hco3>a+2?'<b>eşlik eden metabolik alkaloz</b>':hco3>=a-2?'akut süreç.':'kronik süreç.'))}
else if(!ac&&!al&&hco3<22&&pco2<35)h='Mikst: metabolik asidoz + respiratuvar alkaloz';
else if(!ac&&!al&&hco3>26&&pco2>45)h='Mikst: respiratuvar asidoz + metabolik alkaloz';
else if(!ac&&!al)h='Asit–baz dengesi normal sınırlarda';
else h='Değerler birbiriyle uyumsuz';
if(Math.abs(hh-ph)>.05)no.unshift(`<b>Uyarı:</b> Henderson–Hasselbalch ile beklenen pH ${fmt(hh,2,1)} — ölçülen değerler iç tutarsız; numuneyi/girişi kontrol edin.`);
const rows=[['H–H ile beklenen pH',fmt(hh,2,1)]];
if(N(na,c)){const ag=na-c-hco3,ca=N(alb)?ag+2.5*(4-alb):ag;rows.push(['Anyon açığı',fmt(ag)+' mmol/L'],['Albüminle düzeltilmiş AA',fmt(ca)+' mmol/L']);
 if(ca>12){no.push('<b>Yüksek anyon açıklı asidoz</b> — GOLDMARK: glikoller, 5-oksoprolin (kronik parasetamol), L-laktat, D-laktat, metanol, aspirin, renal yetmezlik, ketoasidoz. <a href="#osm">Ozmolar açık</a> hesaplayın.');
  if(hco3<24){const dd=(ca-12)/(24-hco3);rows.push(['Delta oranı',fmt(dd,2)]);no.push('Delta oranı '+fmt(dd,2)+': '+(dd<.4?'<b>hiperkloremik (normal AA) asidoz</b> baskın.':dd<.8?'<b>yüksek AA + normal AA asidoz</b> birlikte.':dd<=2?'saf yüksek anyon açıklı asidoz.':'<b>yüksek AA asidoz + metabolik alkaloz</b> (veya kronik respiratuvar asidoza bağlı yüksek bazal HCO₃⁻).'))}}
 else if(hco3<22)no.push('<b>Normal anyon açıklı (hiperkloremik) asidoz</b> — diyare, RTA, büyük hacimli %0,9 NaCl, üreteroenterik diversiyon. <a href="#uag">İdrar anyon açığı</a> ile ayırın.')}
return{v:fmt(ph,2,1),u:'pH',h,lv:ph<7.2||ph>7.55?'hi':ac||al?'mid':'ok',p:cl((ph-6.8)/1,0,1),rows,d:P(no)}}},

{id:'egfr',t:'eGFR ve kreatinin klirensi',c:'nefro',tags:'ckd-epi 2021 cockcroft gault kbh evre böbrek doz',ref:'Inker LA, et al. NEJM 2021 (CKD-EPI 2021, ırk katsayısız) · KDIGO 2024 KBH kılavuzu · Cockcroft DW, Gault MH. Nephron 1976',
F:[n('age','Yaş','yıl',64),s('sex','Cinsiyet',SEX),n('cr','Serum kreatinin','mg/dL',1.4,.01),n('wt','Ağırlık (CG için)','kg',72)],
f({age,sex,cr,wt}){if(!N(age,cr)||cr<=0)return NEED;const k=sex?.7:.9,a=sex?-.241:-.302;
const e=142*Math.min(cr/k,1)**a*Math.max(cr/k,1)**-1.2*.9938**age*(sex?1.012:1);
const st=e>=90?'G1':e>=60?'G2':e>=45?'G3a':e>=30?'G3b':e>=15?'G4':'G5';
const cg=N(wt)?(140-age)*wt/(72*cr)*(sex?.85:1):NaN;
return{v:fmt(e,0),u:'mL/dk/1,73 m²',h:'KDIGO GFR kategorisi '+st,lv:e<30?'hi':e<60?'mid':'ok',p:cl(e/120,0,1),rows:[['CKD-EPI 2021',fmt(e,0)+' mL/dk/1,73 m²'],['Cockcroft–Gault',fmt(cg,0)+' mL/dk']],
d:tbl(['GFR kategorisi','mL/dk/1,73 m²'],[['G1 normal/yüksek','≥90'],['G2 hafif azalmış','60–89'],['G3a hafif–orta','45–59'],['G3b orta–ağır','30–44'],['G4 ağır','15–29'],['G5 böbrek yetmezliği','<15']],['G1','G2','G3a','G3b','G4','G5'].indexOf(st))+P(['KBH tanısı için ≥3 ay süre ve albüminüri (A1 <30, A2 30–300, A3 >300 mg/g) gerekir.','Çoğu ilaç prospektüsü <b>Cockcroft–Gault</b> (mL/dk) kullanır; obezde düzeltilmiş vücut ağırlığı tercih edin. <b>AKI’de</b> kreatinin kararlı olmadığından eGFR geçersizdir.'])}}},

{id:'sodyum',t:'Sodyum düzeltme planı',c:'nefro',tags:'hiponatremi hipernatremi adrogue madias %3 nacl serbest su açığı ozmotik demiyelinizasyon',ref:'Spasovski G, et al. ESE/ESICM/ERA hiponatremi kılavuzu, Eur J Endocrinol 2014 · Verbalis JG, et al. Am J Med 2013 · Adrogué HJ, Madias NE. NEJM 2000',
F:[n('na','Serum Na⁺','mmol/L',118),n('glu','Glukoz','mg/dL',110),n('wt','Ağırlık','kg',60),s('pop','Hasta grubu (TBW katsayısı)',[['Erkek <65 yaş (0,6)',.6],['Kadın <65 yaş (0,5)',.5],['Erkek ≥65 yaş (0,5)',.5],['Kadın ≥65 yaş (0,45)',.45]],1),s('inf','İnfüzyon sıvısı',[['%3 NaCl (Na 513)',513],['%0,9 NaCl (Na 154)',154],['Ringer laktat (Na 130)',130],['%0,45 NaCl (Na 77)',77],['%5 dekstroz (Na 0)',0]]),n('k','Sıvıya eklenen K⁺','mmol/L',0)],
f({na,glu,wt,pop,inf,k}){if(!N(na,wt))return NEED;const tbw=wt*pop,dl=(inf+(k||0)-na)/(tbw+1),cn=N(glu)&&glu>100?na+.024*(glu-100):na;
const rows=[['Total vücut suyu',fmt(tbw)+' L'],['Glukoza göre düzeltilmiş Na⁺',fmt(cn)+' mmol/L'],['1 L sıvının etkisi',(dl>0?'+':'')+fmt(dl)+' mmol/L']];let h,no=[];
if(na<135){const vol=dl>0?8/dl:NaN;h=dl>0?`+8 mmol/L (24 sa) için ≈ ${fmt(vol*1000,0)} mL`:'Bu sıvı Na⁺ düzeyini yükseltmez';rows.push(['+6 mmol/L için hacim',dl>0?fmt(6/dl*1000,0)+' mL':'—']);
 no.push('<b>Ağır semptom</b> (kusma, nöbet, GKS ≤8, kardiyorespiratuvar distres): %3 NaCl <b>150 mL 20 dk’da</b>, 20 dk sonra Na⁺; Na⁺ 5 mmol/L artana dek 2 kez tekrarla.','<b>Sınır:</b> ilk 24 saatte ≤10 mmol/L, sonraki her 24 saatte ≤8. ODS riski yüksekse (Na⁺ ≤105, hipokalemi, alkolizm, malnütrisyon, ileri karaciğer hastalığı) ≤8 mmol/L.','Hesap süregiden kayıpları ve aquaresisi içermez: Na⁺’u 2–4 saatte bir, idrar miktarını saatlik izleyin. <b>Aşırı düzelmede:</b> %5 dekstroz 10 mL/kg 1 saatte + desmopressin 2 mcg IV.')}
else if(na>145){const fw=tbw*(na/140-1),vol=dl<0?-10/dl:NaN;h=`Serbest su açığı ≈ ${fmt(fw,1)} L`;rows.push(['−10 mmol/L için hacim',dl<0?fmt(vol*1000,0)+' mL':'—']);
 no.push('Kronik (>48 sa) hipernatremide düşüş ≤10 mmol/L/24 sa; akut (<48 sa) hipernatremide daha hızlı düzeltme güvenlidir.','Süregiden kayıpları (idrar, GİS, insensibl ~800–1000 mL/gün) ekleyin; Na⁺’u 4–6 saatte bir izleyin. Diabetes insipidus için idrar ozmolalitesi ve desmopressin yanıtı.')}
else{h='Na⁺ normal aralıkta';}
return{v:(dl>0?'+':'')+fmt(dl),u:'mmol/L / 1 L',h,lv:na<120||na>160?'hi':na<135||na>145?'mid':'ok',p:cl((na-100)/80,0,1),rows,d:P(no)+'<p><a href="#p-hipona">Hiponatremi protokolü</a></p>'}}},

{id:'ca-duz',t:'Düzeltilmiş kalsiyum',c:'endo',tags:'albümin kalsiyum hiperkalsemi hipokalsemi',ref:'Payne RB, et al. BMJ 1973 · Endocrine Society; ESE hipoparatiroidi kılavuzu 2015',
F:[n('ca','Total kalsiyum','mg/dL',11.6,.1),n('alb','Albümin','g/dL',2.4,.1)],
f({ca,alb}){if(!N(ca,alb))return NEED;const c=ca+.8*(4-alb);
return{v:fmt(c,1,1),u:'mg/dL',h:c>14?'Ağır hiperkalsemi':c>12?'Orta hiperkalsemi':c>10.5?'Hafif hiperkalsemi':c<7.5?'Ağır hipokalsemi':c<8.5?'Hipokalsemi':'Normal',lv:c>12||c<7.5?'hi':c>10.5||c<8.5?'mid':'ok',p:cl((c-6)/10,0,1),rows:[['Ölçülen Ca',fmt(ca,1)+' mg/dL'],['mmol/L karşılığı',fmt(c/4,2)+' mmol/L']],
d:P(['Formül: Ca + 0,8 × (4 − albümin). Kritik hastada, KBH’de ve asit–baz bozukluğunda güvenilirliği düşüktür → <b>iyonize Ca</b> ölçün (normal 1,12–1,32 mmol/L).','<a href="#p-hiperca">Hiperkalsemi protokolü</a>'])}}},

{id:'osm',t:'Serum ozmolalitesi ve ozmolar açık',c:'nefro',tags:'ozmolar gap toksik alkol metanol etilen glikol efektif ozmolalite hhs',ref:'Kraut JA, Kurtz I. Clin J Am Soc Nephrol 2008 · ADA 2024 hiperglisemik kriz uzlaşı raporu',
F:[n('na','Na⁺','mmol/L',140),n('glu','Glukoz','mg/dL',95),s('uu','Üre ölçüm birimi',[['Üre (mg/dL)',1],['BUN (mg/dL)',2]]),n('ur','Üre / BUN','mg/dL',40),n('etoh','Etanol (varsa)','mg/dL',0),n('mo','Ölçülen ozmolalite','mOsm/kg',318)],
f({na,glu,uu,ur,etoh,mo}){if(!N(na,glu,ur))return NEED;const bun=uu==1?ur/2.14:ur,calc=2*na+glu/18+bun/2.8+(etoh||0)/3.7,eff=2*na+glu/18,gap=N(mo)&&mo>0?mo-calc:NaN;
const rows=[['Hesaplanan ozmolalite',fmt(calc,0)+' mOsm/kg'],['Efektif (tonisite)',fmt(eff,0)+' mOsm/kg'],['Ozmolar açık',fmt(gap,0)+' mOsm/kg']];
return{v:N(gap)?fmt(gap,0):fmt(calc,0),u:N(gap)?'ozmolar açık':'mOsm/kg',h:N(gap)?(gap>10?'Ozmolar açık artmış':'Ozmolar açık normal (≤10)'):'Hesaplanan ozmolalite',lv:N(gap)&&gap>20?'hi':N(gap)&&gap>10?'mid':'ok',p:N(gap)?cl(gap/40,0,1):cl((calc-250)/100,0,1),rows,
d:P(['Ozmolar açık >10: <b>metanol, etilen glikol</b>, izopropanol, dietilen/propilen glikol, mannitol; ayrıca ketoasidoz ve laktik asidozda hafif artış. Yüksek anyon açığı + yüksek ozmolar açık → toksik alkol şüphesinde fomepizol/etanol ve hemodiyaliz değerlendirin.','Efektif ozmolalite >300 mOsm/kg (HHS kriteri, ADA 2024). Üre hücre zarını geçtiği için tonisiteye katılmaz.'])}}},

{id:'fena',t:'FENa ve FEÜre',c:'nefro',tags:'fraksiyonel sodyum atılımı üre prerenal atn akut böbrek hasarı',ref:'Espinel CH. JAMA 1976 · Carvounis CP, et al. Kidney Int 2002 · KDIGO AKI 2012',
F:[n('una','İdrar Na⁺','mmol/L',12),n('pna','Serum Na⁺','mmol/L',136),n('ucr','İdrar kreatinin','mg/dL',120),n('pcr','Serum kreatinin','mg/dL',2.1,.01),n('uur','İdrar üre (ops.)','mg/dL',900),n('pur','Serum üre (ops.)','mg/dL',110)],
f({una,pna,ucr,pcr,uur,pur}){if(!N(una,pna,ucr,pcr)||!pna||!ucr)return NEED;const fe=una*pcr/(pna*ucr)*100,fu=N(uur,pur)&&uur>0&&pur>0?uur*pcr/(pur*ucr)*100:NaN;
return{v:fmt(fe,2),u:'% FENa',h:fe<1?'Prerenal fizyoloji ile uyumlu':fe>2?'İntrinsik (ATN) ile uyumlu':'Ara bölge (%1–2)',lv:fe>2?'hi':fe<1?'ok':'mid',p:cl(fe/4,0,1),rows:[['FENa',fmt(fe,2)+' %'],['FEÜre',N(fu)?fmt(fu,1)+' %':'—']],
d:P(['FENa <%1: prerenal; ancak kontrast nefropatisi, erken obstrüksiyon, HRS, rabdomiyoliz ve akut GN’de de düşük olabilir. >%2: ATN.','<b>Diüretik alan hastada FEÜre</b> daha güvenilir: <%35 prerenal, >%50 ATN.'+(N(fu)?' Bu hastada FEÜre '+fmt(fu,1)+'% → '+(fu<35?'prerenal.':fu>50?'ATN.':'belirsiz.'):''),'<a href="#aki">AKI evreleme</a>'])}}},

{id:'uag',t:'İdrar anyon açığı',c:'nefro',tags:'rta renal tübüler asidoz diyare normal anyon açıklı asidoz amonyum',ref:'Batlle DC, et al. NEJM 1988 · Kraut JA, Madias NE. Nat Rev Nephrol 2010',
F:[n('na','İdrar Na⁺','mmol/L',40),n('k','İdrar K⁺','mmol/L',25),n('cl','İdrar Cl⁻','mmol/L',85)],
f({na,k,cl:c}){if(!N(na,k,c))return NEED;const g=na+k-c;
return{v:(g>0?'+':'')+fmt(g,0),u:'mmol/L',h:g<0?'Negatif: NH₄⁺ atılımı korunmuş (GİS HCO₃⁻ kaybı)':'Pozitif: NH₄⁺ atılımı bozuk (distal RTA, hipoaldosteronizm)',lv:g<0?'ok':'mid',p:cl((g+60)/120,0,1),
d:P(['Yalnız <b>normal anyon açıklı asidozda</b> anlamlıdır. Ketonüri, D-laktat, hippürat (toluen) gibi ölçülmeyen anyonlar veya idrar Na⁺ <20 mmol/L (volüm kaybı) varsa yanıltıcıdır — bu durumda idrar ozmolar açığına bakın.','Tip 1 (distal) RTA: idrar pH >5,5, hipokalemi; tip 4: hiperkalemi, idrar pH <5,5; tip 2 (proksimal): Fanconi bulguları.'])}}},

{id:'aki',t:'AKI evreleme (KDIGO)',c:'nefro',tags:'akut böbrek hasarı evre kreatinin idrar çıkışı diyaliz endikasyonu',ref:'KDIGO Clinical Practice Guideline for AKI 2012 · STARRT-AKI, NEJM 2020',
F:[n('b0','Bazal kreatinin','mg/dL',.9,.01),n('c1','Güncel kreatinin','mg/dL',2,.01),s('uo','İdrar çıkışı',[['Normal',0],['<0,5 mL/kg/sa, 6–12 saat',1],['<0,5 mL/kg/sa, ≥12 saat',2],['<0,3 mL/kg/sa ≥24 saat veya anüri ≥12 saat',3]]),b('rrt','Böbrek replasman tedavisi başlandı',1)],
f({b0,c1,uo,rrt}){if(!N(b0,c1)||b0<=0)return NEED;const r=c1/b0;const sc=rrt||r>=3||(c1>=4&&c1-b0>=.3)?3:r>=2?2:r>=1.5||c1-b0>=.3?1:0;const stg=Math.max(sc,uo);
return{v:stg?String(stg):'0',u:'evre',h:stg?`KDIGO AKI evre ${stg}`:'AKI kriteri yok',lv:stg>=3?'hi':stg?'mid':'ok',p:stg/3,rows:[['Kreatinin oranı',fmt(r,2)+' ×'],['Mutlak artış',fmt(c1-b0,2)+' mg/dL']],
d:P(['Tanım: 48 saatte kreatinin ≥0,3 mg/dL artış, 7 günde ≥1,5× artış veya 6 saat idrar <0,5 mL/kg/sa.','<b>Paket:</b> nefrotoksikleri kes (NSAİİ, aminoglikozid, kontrast, ACEi/ARB geçici), volüm durumunu değerlendir, üriner US (obstrüksiyon), idrar sedimenti, <a href="#fena">FENa/FEÜre</a>, ilaç dozlarını ayarla, hiperglisemiden kaçın.','<b>Acil diyaliz:</b> dirençli hiperkalemi, ağır metabolik asidoz (pH <7,15), tedaviye dirençli volüm yüklenmesi/pulmoner ödem, üremik komplikasyon (perikardit, ensefalopati, kanama), diyalizle uzaklaştırılabilen toksin. Komplikasyon yoksa erken (hızlandırılmış) başlamanın yararı gösterilmemiştir (STARRT-AKI).'])}}},

{id:'child-pugh',t:'Child-Pugh skoru',c:'gastro',tags:'siroz karaciğer prognoz child turcotte',ref:'Pugh RN, et al. Br J Surg 1973 · EASL dekompanse siroz kılavuzu 2018',
F:[n('bil','Total bilirubin','mg/dL',2.6,.1),n('alb','Albümin','g/dL',2.9,.1),n('inr','INR','',1.8,.1),s('asc','Asit',[['Yok',1],['Hafif / diüretikle kontrol',2],['Orta–ağır / refrakter',3]],1),s('he','Hepatik ensefalopati',[['Yok',1],['Evre 1–2 veya tedaviyle kontrol altında',2],['Evre 3–4 veya refrakter',3]]),b('chol','Kolestatik hastalık (PBC/PSC) bilirubin eşikleri',1,false,1)],
f({bil,alb,inr,asc,he,chol}){if(!N(bil,alb,inr))return NEED;const pb=chol?(bil<4?1:bil<=10?2:3):(bil<2?1:bil<=3?2:3),pa=alb>3.5?1:alb>=2.8?2:3,pi=inr<1.7?1:inr<=2.3?2:3,sc=pb+pa+pi+asc+he;const k=sc<=6?'A':sc<=9?'B':'C';
return{v:String(sc),u:'puan',h:'Child-Pugh '+k+(k=='A'?' — kompanse':k=='B'?' — belirgin fonksiyonel bozulma':' — dekompanse'),lv:k=='C'?'hi':k=='B'?'mid':'ok',p:(sc-5)/10,rows:[['Bilirubin',pb],['Albümin',pa],['INR',pi],['Asit',asc],['Ensefalopati',he]],
d:tbl(['Sınıf','Puan','1 yıl sağkalım','2 yıl sağkalım'],[['A','5–6','%100','%85'],['B','7–9','%80','%60'],['C','10–15','%45','%35']],'ABC'.indexOf(k))+P(['Child B 8–9 + aktif varis kanaması veya Child C 10–13 → <b>erken TIPS</b> adayı (Baveno VII–VIII). Transplant sevki için MELD kullanın.'])}}},

{id:'meld',t:'MELD, MELD-Na ve MELD 3.0',c:'gastro',tags:'siroz transplantasyon mortalite meld na',ref:'Kim WR, et al. Gastroenterology 2021 (MELD 3.0) · Kim WR, et al. NEJM 2008 (MELD-Na) · Wiesner R, et al. Gastroenterology 2003',
F:[n('bil','Bilirubin','mg/dL',2.6,.1),n('inr','INR','',1.8,.01),n('cr','Kreatinin','mg/dL',1.3,.01),n('na','Na⁺','mmol/L',131),n('alb','Albümin','g/dL',2.9,.1),s('sex','Cinsiyet',SEX),b('hd','Son 1 haftada ≥2 diyaliz veya 24 sa CVVHD',1)],
f({bil,inr,cr,na,alb,sex,hd}){if(!N(bil,inr,cr,na))return NEED;const B=Math.max(bil,1),I=Math.max(inr,1),C=hd?4:cl(cr,1,4),S=cl(na,125,137);
const m=Math.round(10*(.957*ln(C)+.378*ln(B)+1.12*ln(I)+.643));const mn=m>11?Math.round(m+1.32*(137-S)-.033*m*(137-S)):m;
let m3=NaN;if(N(alb)){const C3=hd?3:cl(cr,1,3),A=cl(alb,1.5,3.5);m3=Math.round(1.33*sex+4.56*ln(B)+.82*(137-S)-.24*(137-S)*ln(B)+9.09*ln(I)+11.14*ln(C3)+1.85*(3.5-A)-1.83*(3.5-A)*ln(C3)+6)}
const x=N(m3)?m3:mn,mo=x<10?'%1,9':x<20?'%6,0':x<30?'%19,6':x<40?'%52,6':'%71,3';
return{v:String(x),u:N(m3)?'MELD 3.0':'MELD-Na',h:'Tahmini 90 günlük mortalite ≈ '+mo,lv:x>=20?'hi':x>=15?'mid':'ok',p:cl((x-6)/34,0,1),rows:[['MELD (klasik)',m],['MELD-Na',mn],['MELD 3.0',N(m3)?m3:'—']],
d:tbl(['MELD','90 gün mortalite'],[['<10','%1,9'],['10–19','%6,0'],['20–29','%19,6'],['30–39','%52,6'],['≥40','%71,3']],x<10?0:x<20?1:x<30?2:x<40?3:4)+P(['MELD ≥15 → transplant merkezine sevk. Alkolik hepatitte MELD >20 ağır hastalık. Elektif cerrahi ve TIPS öncesi MELD >18 belirgin artmış mortalite.','Sınırlar: bilirubin, INR, kreatinin <1 → 1; kreatinin üst sınırı 4 (MELD 3.0’da 3); Na 125–137; albümin 1,5–3,5.'])}}},

{id:'maddrey',t:'Alkolik hepatit: Maddrey ve Lille',c:'gastro',tags:'maddrey diskriminan fonksiyon lille prednizolon alkol hepatit',ref:'EASL alkol ilişkili karaciğer hastalığı kılavuzu 2018 · ACG ALD kılavuzu 2024 · Louvet A, et al. Hepatology 2007 (Lille)',
F:[n('age','Yaş','yıl',48),n('pt','PT (hasta)','sn',21,.1),n('ptc','PT (kontrol)','sn',12,.1),n('bil','Bilirubin (0. gün)','mg/dL',14,.1),n('alb','Albümin (0. gün)','g/dL',2.6,.1),n('cr','Kreatinin','mg/dL',1.1,.01),n('bil7','Bilirubin (7. gün, Lille için)','mg/dL',0,.1)],
f({age,pt,ptc,bil,alb,cr,bil7}){if(!N(pt,ptc,bil))return NEED;const df=4.6*(pt-ptc)+bil;const rows=[['Maddrey DF',fmt(df,1)]];let lil=NaN;
if(N(bil7,age,alb,cr)&&bil7>0){const R=3.19-.101*age+.147*alb*10+.0165*(bil-bil7)*17.1-.206*(cr>1.3?1:0)-.0065*bil*17.1-.0096*pt;lil=Math.exp(-R)/(1+Math.exp(-R));rows.push(['Lille skoru',fmt(lil,2,1)])}
const sev=df>=32;return{v:fmt(df,0),u:'DF',h:N(lil)?(lil>=.45?'Lille ≥0,45: steroide yanıtsız → kes':'Lille <0,45: steroid yanıtı var → 28 güne tamamla'):sev?'Ağır alkolik hepatit (DF ≥32)':'DF <32: ağır değil',lv:sev?'hi':'ok',p:cl(df/80,0,1),rows,
d:P(['<b>DF ≥32 veya MELD >20:</b> kontrendikasyon (kontrol edilmemiş enfeksiyon, aktif GİS kanama, AKI, kontrolsüz DM) yoksa <b>prednizolon 40 mg/gün × 28 gün</b>. Başlamadan önce enfeksiyon taraması (kültürler, akciğer grafisi, parasentez).','7. gün <b>Lille ≥0,45</b> → yanıtsızlık; steroidi kes, erken transplantasyon değerlendirmesi. IV N-asetilsistein steroid ile birlikte eklenebilir; pentoksifilin önerilmez.','Tam abstinans, beslenme desteği (35–40 kcal/kg, 1,2–1,5 g/kg protein), tiamin.'])}}},

{id:'fib4',t:'FIB-4 ve APRI',c:'gastro',tags:'fibrozis masld nafld karaciğer elastografi',ref:'EASL–EASD–EASO MASLD kılavuzu 2024 · AASLD pratik rehber 2023 · Sterling RK, et al. Hepatology 2006',
F:[n('age','Yaş','yıl',56),n('ast','AST','U/L',48),n('alt','ALT','U/L',52),n('plt','Trombosit','×10³/µL',182),n('uln','AST üst sınır','U/L',40)],
f({age,ast,alt,plt,uln}){if(!N(age,ast,alt,plt)||!plt||!alt)return NEED;const f4=age*ast/(plt*Math.sqrt(alt)),ap=N(uln)&&uln?(ast/uln)/plt*100:NaN,lo=age>=65?2:1.3;
return{v:fmt(f4,2,1),u:'FIB-4',h:f4<lo?'İleri fibrozis riski düşük':f4>2.67?'İleri fibrozis riski yüksek':'Belirsiz bölge — ikinci basamak test',lv:f4>2.67?'hi':f4>=lo?'mid':'ok',p:cl(f4/4,0,1),rows:[['FIB-4',fmt(f4,2,1)],['APRI',fmt(ap,2,1)],['Düşük risk eşiği',fmt(lo,1)]],
d:P(['FIB-4 <1,3 (≥65 yaşta <2,0): birinci basamakta izlem, 1–3 yılda tekrar. ≥1,3 → <b>VCTE (FibroScan)</b> veya ELF: LSM <8 kPa düşük, 8–12 belirsiz, ≥12 kPa yüksek risk → hepatoloji. FIB-4 >2,67 doğrudan sevk.','<35 yaşta geçerli değildir. APRI >1 sirozu, >0,7 belirgin fibrozisi düşündürür (kronik HCV’de valide).'])}}},

{id:'gbs',t:'Glasgow-Blatchford skoru',c:'gastro',tags:'üst gis kanama gbs ayaktan taburcu endoskopi risk',ref:'Gralnek IM, et al. ESGE non-variseal ÜGİS kanama kılavuzu, Endoscopy 2021 · Blatchford O, et al. Lancet 2000',
F:[s('uu','Üre ölçüm birimi',[['Üre (mg/dL)',1],['BUN (mg/dL)',2],['Üre (mmol/L)',3]]),n('ur','Üre / BUN','',82),s('sex','Cinsiyet',SEX),n('hb','Hemoglobin','g/dL',10.8,.1),n('sbp','Sistolik KB','mmHg',104),n('hr','Nabız','/dk',108),b('mel','Melena',1,true),b('syn','Senkop',2),b('hep','Karaciğer hastalığı',2),b('hf','Kalp yetmezliği',2)],
f(v){const{uu,ur,sex,hb,sbp,hr}=v;if(!N(ur,hb,sbp,hr))return NEED;const mm=uu==1?ur*.1665:uu==2?ur*.357:ur;
const pu=mm>=25?6:mm>=10?4:mm>=8?3:mm>=6.5?2:0,ph=sex?(hb<10?6:hb<12?1:0):(hb<10?6:hb<12?3:hb<13?1:0),ps=sbp<90?3:sbp<100?2:sbp<110?1:0,sc=pu+ph+ps+(hr>=100?1:0)+v.mel+v.syn+v.hep+v.hf;
return{v:String(sc),u:'puan',h:sc<=1?'Çok düşük risk — ayaktan yönetim uygun':sc>=7?'Yüksek risk — müdahale gereksinimi olası':'Yatış ve ≤24 saat endoskopi',lv:sc<=1?'ok':sc>=7?'hi':'mid',p:cl(sc/23,0,1),rows:[['Üre (mmol/L karşılığı)',fmt(mm,1)],['Üre puanı',pu],['Hb puanı',ph],['SKB puanı',ps]],
d:P(['ESGE 2021: <b>GBS ≤1</b> → erken endoskopi ve yatış gerekmeyebilir, ayaktan izlem.','Transfüzyon: Hb ≤7 g/dL → hedef 7–9; kardiyovasküler hastalıkta Hb ≤8 → hedef ≥10 g/dL.','<a href="#p-ugib">Non-variseal ÜGİS kanama</a> · <a href="#p-varis">Varis kanaması</a>'])}}},

{id:'bisap',t:'BISAP (akut pankreatit)',c:'gastro',tags:'pankreatit şiddet mortalite bisap',ref:'Wu BU, et al. Gut 2008 · ACG akut pankreatit kılavuzu 2024',pts:1,
F:[b('bun','BUN >25 mg/dL (üre >53 mg/dL)',1,true),b('ms','Bilinç bozukluğu (GKS <15)',1),b('sirs','SIRS (≥2 kriter)',1,true),b('age','Yaş >60',1),b('pe','Plevral efüzyon',1)],
f(v,S){return{v:String(S),u:'/ 5',h:S>=3?'Yüksek risk (mortalite %5–20)':'Düşük risk (mortalite <%2)',lv:S>=3?'hi':S==2?'mid':'ok',p:S/5,d:P(['İlk 24 saatte hesaplanır. Ağırlık için Revize Atlanta (persistan >48 sa organ yetmezliği) esas alınır.','<a href="#p-pankreatit">Akut pankreatit protokolü</a>'])}}},

{id:'saag',t:'Asit sıvısı analizi (SAAG, SBP)',c:'gastro',tags:'parasentez asit saag pmn sbp albümin gradyan protein',ref:'EASL dekompanse siroz kılavuzu, J Hepatol 2018 · AASLD asit rehberi 2021',
F:[n('salb','Serum albümin','g/dL',2.9,.1),n('aalb','Asit albümin','g/dL',.9,.1),n('apr','Asit total protein','g/dL',1.1,.1),n('pmn','Asit PMN','/mm³',320)],
f({salb,aalb,apr,pmn}){if(!N(salb,aalb))return NEED;const g=salb-aalb,ph=g>=1.1,sb=N(pmn)&&pmn>=250;let h=ph?(N(apr)&&apr>=2.5?'Portal HT + yüksek protein: kardiyak asit / Budd-Chiari':'Portal hipertansif asit (siroz)'):'Portal HT dışı: karsinomatoz, TB, pankreatik, nefrotik';
const no=[];if(sb)no.push('<b>PMN ≥250/mm³ → SBP.</b> Kültür beklenmeden antibiyotik + albümin. <a href="#p-sbp">SBP protokolü</a>');
if(ph&&N(apr)&&apr<1.5)no.push('Asit proteini <1,5 g/dL: SBP riski yüksek; kreatinin ≥1,2, BUN ≥25 veya Na ≤130 ya da Child ≥9 + bilirubin ≥3 ise primer profilaksi (norfloksasin/siprofloksasin) değerlendirin.');
no.push('PMN = lökosit × nötrofil %. Hemorajik sıvıda her 250 eritrosit için 1 PMN çıkarın.');
return{v:fmt(g,1,1),u:'g/dL SAAG',h:(sb?'SBP — ':'')+h,lv:sb?'hi':ph?'mid':'ok',p:cl(g/3,0,1),rows:[['SAAG',fmt(g,1,1)+' g/dL'],['Asit protein',N(apr)?fmt(apr,1)+' g/dL':'—'],['PMN',N(pmn)?fmt(pmn,0)+' /mm³':'—']],d:P(no)}}},

{id:'light',t:'Plevral sıvı (Light kriterleri)',c:'gogus',tags:'torasentez eksüda transüda ldh protein parapnömonik ampiyem',ref:'Light RW, et al. Ann Intern Med 1972 · BTS plevral hastalık kılavuzu 2023',
F:[n('sp','Serum total protein','g/dL',6.8,.1),n('pp','Plevral protein','g/dL',4.1,.1),n('sl','Serum LDH','U/L',220),n('pl','Plevral LDH','U/L',310),n('uln','Serum LDH üst sınır','U/L',250),n('ph','Plevral pH (ops.)','',7.18,.01)],
f({sp,pp,sl,pl,uln,ph}){if(!N(sp,pp,sl,pl))return NEED;const r1=pp/sp,r2=pl/sl,c3=N(uln)&&pl>2/3*uln;const ex=r1>.5||r2>.6||c3;const no=[];
if(N(ph)&&ph<7.2)no.push('<b>Plevral pH <7,2</b> (parapnömonik efüzyonda) → komplike efüzyon/ampiyem: göğüs tüpü ile drenaj.');
no.push('Diüretik alan kalp yetmezliğinde yanlış eksüda olabilir: serum–plevral albümin gradyanı >1,2 g/dL veya protein gradyanı >3,1 g/dL → transüda.','Eksüdada: hücre sayımı, glukoz, kültür, sitoloji (malignite şüphesinde ≥2 örnek), ADA (TB).');
return{v:ex?'Eksüda':'Transüda',u:'',h:`Protein oranı ${fmt(r1,2)} · LDH oranı ${fmt(r2,2)}`,lv:ex?'mid':'ok',rows:[['Protein oranı (>0,5)',fmt(r1,2,1)],['LDH oranı (>0,6)',fmt(r2,2,1)],['Plevral LDH > ⅔ ÜSN',c3?'Evet':'Hayır']],d:P(no)}}},

{id:'cha2ds2va',t:'CHA₂DS₂-VA (AF inme riski)',c:'kardiyo',tags:'atriyal fibrilasyon antikoagülan doak cha2ds2 vasc inme',ref:'Van Gelder IC, et al. 2024 ESC AF kılavuzu, Eur Heart J 2024',pts:1,
F:[b('chf','Konjestif kalp yetmezliği / LV disfonksiyonu',1,true),b('ht','Hipertansiyon',1,true),s('age','Yaş',[['<65',0],['65–74 (+1)',1],['≥75 (+2)',2]],1),b('dm','Diabetes mellitus',1),b('st','İnme / TİA / arteriyel tromboemboli',2),b('vas','Vasküler hastalık (MI, PAH, aort plağı)',1),b('fem','Kadın cinsiyet (yalnız klasik CHA₂DS₂-VASc)',1,false,1)],
f(v,S){return{v:String(S),u:'puan',h:S>=2?'OAK önerilir (Sınıf I)':S==1?'OAK düşünülmeli (Sınıf IIa)':'Antikoagülan gerekmez',lv:S>=2?'hi':S==1?'mid':'ok',p:S/8,rows:[['CHA₂DS₂-VA',S],['Klasik CHA₂DS₂-VASc',S+v.fem]],
d:P(['ESC 2024 cinsiyeti skordan çıkardı. VKA yerine <b>DOAK</b> tercih edilir (mekanik kapak ve orta–ağır mitral darlık hariç).','Kanama riski skoru OAK’yı esirgemek için değil, düzeltilebilir risk faktörlerini yönetmek için kullanılır: <a href="#hasbled">HAS-BLED</a>.'])}}},

{id:'hasbled',t:'HAS-BLED (kanama riski)',c:'kardiyo',tags:'antikoagülan kanama riski af',ref:'Pisters R, et al. Chest 2010 · ESC AF kılavuzu 2024',pts:1,
F:[b('h','Kontrolsüz hipertansiyon (SKB >160)',1),b('r','Böbrek fonksiyon bozukluğu (diyaliz, transplant, Cr >2,26 mg/dL)',1),b('l','Karaciğer fonksiyon bozukluğu (siroz veya bilirubin >2× + AST/ALT >3×)',1),b('s','İnme öyküsü',1),b('bl','Kanama öyküsü veya yatkınlık',1,true),b('i','Labil INR (TTR <%60)',1),b('e','Yaş >65',1,true),b('d','Antiplatelet / NSAİİ kullanımı',1),b('a','Alkol (≥8 birim/hafta)',1)],
f(v,S){return{v:String(S),u:'/ 9',h:S>=3?'Yüksek kanama riski — düzeltilebilir faktörleri yönet':'Düşük–orta kanama riski',lv:S>=3?'hi':S==2?'mid':'ok',p:S/9,d:P(['Skor ≥3 olması OAK kontrendikasyonu değildir: KB kontrolü, NSAİİ/antiplatelet kesilmesi, alkol azaltımı, INR stabilitesi ve daha sık izlem.'])}}},

{id:'wells-pe',t:'Wells skoru (pulmoner emboli)',c:'gogus',tags:'pe pulmoner emboli d-dimer bt anjiyo yaşa göre perc',ref:'Konstantinides SV, et al. 2019 ESC PE kılavuzu · Wells PS, et al. Thromb Haemost 2000 · Righini M, et al. JAMA 2014 (ADJUST-PE)',pts:1,
F:[b('dvt','DVT klinik bulguları',3),b('alt','Alternatif tanı PE’den daha az olası',3,true),b('hr','Nabız >100/dk',1.5,true),b('imm','≥3 gün immobilizasyon / son 4 haftada cerrahi',1.5),b('prev','Önceden DVT veya PE',1.5),b('hem','Hemoptizi',1),b('ca','Aktif malignite',1),n('age','Yaş (D-dimer eşiği için)','yıl',58)],
f(v,S){const cut=N(v.age)&&v.age>50?v.age*10:500,lik=S>4;
return{v:fmt(S,1),u:'puan',h:lik?'PE olası (>4) → BT pulmoner anjiyografi':'PE olası değil (≤4) → D-dimer',lv:lik?'hi':S>=2?'mid':'ok',p:cl(S/12.5,0,1),rows:[['Üç kademeli',S<2?'Düşük':S<=6?'Orta':'Yüksek'],['D-dimer eşiği (yaşa göre)',fmt(cut,0)+' µg/L FEU']],
d:P(['PE olası değilse: D-dimer < '+fmt(cut,0)+' µg/L FEU → PE dışlanır; yüksekse BTPA.','Klinik olasılık çok düşükse (<%15) <b>PERC</b>: yaş <50, nabız <100, SpO₂ ≥95, hemoptizi yok, östrojen yok, DVT/PE öyküsü yok, unilateral bacak şişliği yok, son 4 haftada cerrahi/travma yok → hepsi negatifse test gerekmez.','Hemodinamik instabilitede skor kullanılmaz: yatak başı EKO/BTPA. <a href="#p-pe">PE protokolü</a> · <a href="#spesi">sPESI</a>'])}}},

{id:'spesi',t:'sPESI (PE prognozu)',c:'gogus',tags:'pulmoner emboli prognoz erken taburculuk',ref:'Jiménez D, et al. Arch Intern Med 2010 · ESC PE kılavuzu 2019',pts:1,
F:[b('a','Yaş >80',1),b('c','Kanser',1),b('k','Kronik kalp yetmezliği veya kronik akciğer hastalığı',1),b('h','Nabız ≥110/dk',1,true),b('s','SKB <100 mmHg',1),b('o','SpO₂ <%90',1)],
f(v,S){return{v:String(S),u:'/ 6',h:S?'Yüksek risk (30 gün mortalite ≈ %10,9)':'Düşük risk (30 gün mortalite ≈ %1,1)',lv:S?'mid':'ok',p:S/6,d:P(['sPESI ≥1 + RV disfonksiyonu (EKO/BT) + troponin pozitif → <b>orta–yüksek risk</b>: monitorize izlem, kurtarıcı tromboliz hazırlığı. sPESI 0, RV disfonksiyonu yok → erken taburculuk + DOAK düşünülebilir.'])}}},

{id:'heart',t:'HEART skoru (göğüs ağrısı)',c:'kardiyo',tags:'göğüs ağrısı aks mace acil taburculuk troponin',ref:'Six AJ, et al. Neth Heart J 2008 · Backus BE, et al. Int J Cardiol 2013',
F:[s('h','Öykü',[['Hafif şüpheli (0)',0],['Orta şüpheli (1)',1],['Yüksek şüpheli (2)',2]],1),s('e','EKG',[['Normal (0)',0],['Nonspesifik repolarizasyon / dal bloğu / LVH (1)',1],['Belirgin ST depresyonu (2)',2]]),s('a','Yaş',[['<45 (0)',0],['45–64 (1)',1],['≥65 (2)',2]],1),s('r','Risk faktörleri',[['Yok (0)',0],['1–2 risk faktörü (1)',1],['≥3 RF veya bilinen aterosklerotik hastalık (2)',2]],1),s('t','Troponin',[['≤ normal üst sınır (0)',0],['1–3 × ÜSN (1)',1],['>3 × ÜSN (2)',2]])],
f(v,S){return{v:String(S),u:'/ 10',h:S<=3?'Düşük risk — 6 haftalık MACE ≈ %1,7':S<=6?'Orta risk — MACE ≈ %16,6':'Yüksek risk — MACE ≈ %50',lv:S>=7?'hi':S>=4?'mid':'ok',p:S/10,d:P(['Düşük risk + hs-troponin 0/1 sa algoritmasında negatif → erken taburculuk düşünülebilir. ST elevasyonu veya hemodinamik instabilitede kullanılmaz.','<a href="#p-aks">Akut koroner sendrom protokolü</a>'])}}},

{id:'qtc',t:'QTc hesaplama',c:'kardiyo',tags:'qt uzaması bazett fridericia torsades ekg',ref:'Rautaharju PM, et al. AHA/ACCF/HRS 2009 · Drew BJ, et al. AHA bilimsel bildirisi 2010',
F:[n('qt','QT','ms',440),n('hr','Kalp hızı','/dk',96),s('sex','Cinsiyet',SEX)],
f({qt,hr,sex}){if(!N(qt,hr)||hr<=0)return NEED;const rr=60/hr,bz=qt/Math.sqrt(rr),fr=qt/Math.cbrt(rr),fm=qt+154*(1-rr),lim=sex?460:450;
return{v:fmt(fr,0),u:'ms (Fridericia)',h:fr>=500?'≥500 ms — yüksek torsades riski':fr>lim?'QTc uzun':'QTc normal',lv:fr>=500?'hi':fr>lim?'mid':'ok',p:cl((fr-350)/200,0,1),rows:[['Bazett',fmt(bz,0)+' ms'],['Fridericia',fmt(fr,0)+' ms'],['Framingham',fmt(fm,0)+' ms'],['RR',fmt(rr,2)+' sn']],
d:P(['Bazett yüksek kalp hızında fazla düzeltir; taşikardide Fridericia tercih edilir. Uzun: erkek >450, kadın >460 ms; ≥500 ms veya bazale göre >60 ms artış → QT uzatan ilaçları gözden geçir.','K⁺ ≥4 mmol/L ve Mg²⁺ ≥2 mg/dL tut. Torsades: MgSO₄ 2 g IV, gerekirse overdrive pacing / izoproterenol.'])}}},

{id:'curb65',t:'CURB-65 (pnömoni)',c:'enf',tags:'toplum kökenli pnömoni tkp yatış yoğun bakım',ref:'Lim WS, et al. Thorax 2003 · BTS 2009 · ATS/IDSA TKP kılavuzu 2019',pts:1,
F:[b('c','Konfüzyon (yeni)',1),b('u','Üre >42 mg/dL (BUN >19 mg/dL, >7 mmol/L)',1,true),b('r','Solunum sayısı ≥30/dk',1),b('b','SKB <90 veya DKB ≤60 mmHg',1),b('a','Yaş ≥65',1,true)],
f(v,S){return{v:String(S),u:'/ 5',h:S<=1?'Düşük risk — ayaktan tedavi uygun olabilir':S==2?'Orta risk — kısa yatış / yakın izlem':'Ağır pnömoni — yatış, YB değerlendirmesi',lv:S>=3?'hi':S==2?'mid':'ok',p:S/5,rows:[['30 gün mortalite',S<=1?'<%3':S==2?'≈%9':'%15–40']],
d:P(['ATS/IDSA <b>ağır TKP</b>: 1 majör (vazopresör gerektiren şok, MV gereksinimi) veya ≥3 minör kriter (RR ≥30, PaO₂/FiO₂ ≤250, multilober, konfüzyon, BUN ≥20, lökosit <4000, trombosit <100.000, ısı <36 °C, agresif sıvı gerektiren hipotansiyon) → YBÜ.','<a href="#p-abx">Ampirik antibiyotik rehberi</a>'])}}},

{id:'news2',t:'NEWS2 (erken uyarı)',c:'acil',tags:'news erken uyarı kötüleşme hemşire izlem sepsis tarama',ref:'Royal College of Physicians. NEWS2, 2017',
F:[n('rr','Solunum sayısı','/dk',22),n('spo2','SpO₂ (Skala 1)','%',95),s('o2','Oksijen',[['Oda havası',0],['Oksijen alıyor (+2)',2]]),n('sbp','Sistolik KB','mmHg',108),n('hr','Nabız','/dk',104),s('avpu','Bilinç',[['Uyanık (A)',0],['Yeni konfüzyon / V / P / U (+3)',3]]),n('t','Ateş','°C',38.4,.1)],
f({rr,spo2,o2,sbp,hr,avpu,t}){if(!N(rr,spo2,sbp,hr,t))return NEED;const a=[rr<=8?3:rr<=11?1:rr<=20?0:rr<=24?2:3,spo2<=91?3:spo2<=93?2:spo2<=95?1:0,o2,sbp<=90?3:sbp<=100?2:sbp<=110?1:sbp<=219?0:3,hr<=40?3:hr<=50?1:hr<=90?0:hr<=110?1:hr<=130?2:3,avpu,t<=35?3:t<=36?1:t<=38?0:t<=39?1:2];const S=a.reduce((x,y)=>x+y,0),r3=a.includes(3);
return{v:String(S),u:'puan',h:S>=7?'Yüksek: acil yanıt, sürekli monitör, YB ekibi':S>=5?'Orta: acil hekim değerlendirmesi, saatlik izlem':r3?'Tek parametre 3: acil koğuş değerlendirmesi':'Düşük: 4–6 saatte bir izlem',lv:S>=7?'hi':S>=5||r3?'mid':'ok',p:cl(S/15,0,1),rows:[['Solunum',a[0]],['SpO₂',a[1]],['O₂',a[2]],['SKB',a[3]],['Nabız',a[4]],['Bilinç',a[5]],['Ateş',a[6]]],
d:P(['Hiperkapnik solunum yetmezliğinde (hedef SpO₂ %88–92) Skala 2 kullanılır. NEWS2 ≥5 → sepsis açısından değerlendir: <a href="#p-sepsis">Sepsis protokolü</a>'])}}},

{id:'sofa',t:'SOFA skoru',c:'acil',tags:'sepsis-3 organ yetmezliği yoğun bakım mortalite',ref:'Vincent JL, et al. Intensive Care Med 1996 · Singer M, et al. JAMA 2016 (Sepsis-3) · Ranzani OT, et al. SOFA-2, JAMA 2025',
F:[n('pf','PaO₂/FiO₂','mmHg',180),b('mv','Solunum desteği var (NIV/IMV)',1,true,1),n('plt','Trombosit','×10³/µL',88),n('bil','Bilirubin','mg/dL',2.4,.1),s('cv','Kardiyovasküler',[['OAB ≥70 (0)',0],['OAB <70 (1)',1],['Dopamin ≤5 veya dobutamin (2)',2],['Dopamin >5 / adrenalin ≤0,1 / noradrenalin ≤0,1 mcg/kg/dk (3)',3],['Dopamin >15 / adrenalin >0,1 / noradrenalin >0,1 mcg/kg/dk (4)',4]],3,1),n('gcs','Glasgow koma skalası','',14),n('cr','Kreatinin','mg/dL',2.1,.01),n('uo','İdrar (24 saat, ops.)','mL/gün',0)],
f({pf,mv,plt,bil,cv,gcs,cr,uo}){if(!N(pf,plt,bil,gcs,cr))return NEED;const r=pf>=400?0:pf>=300?1:pf>=200?2:pf>=100?(mv?3:2):(mv?4:2),p=plt>=150?0:plt>=100?1:plt>=50?2:plt>=20?3:4,l=bil<1.2?0:bil<2?1:bil<6?2:bil<12?3:4,g=gcs>=15?0:gcs>=13?1:gcs>=10?2:gcs>=6?3:4;let k=cr<1.2?0:cr<2?1:cr<3.5?2:cr<5?3:4;if(N(uo)&&uo>0)k=Math.max(k,uo<200?4:uo<500?3:0);const S=r+p+l+cv+g+k;
return{v:String(S),u:'/ 24',h:S>=12?'Çoklu organ yetmezliği — mortalite yüksek':S>=2?'Organ disfonksiyonu (≥2 puan artış = sepsis)':'Belirgin organ disfonksiyonu yok',lv:S>=10?'hi':S>=2?'mid':'ok',p:S/24,rows:[['Solunum',r],['Koagülasyon',p],['Karaciğer',l],['Kardiyovasküler',cv],['Santral sinir sistemi',g],['Böbrek',k]],
d:P(['Sepsis-3: enfeksiyon + SOFA’da bazale göre ≥2 artış (~%10 hastane mortalitesi). Septik şok: sıvıya rağmen OAB ≥65 için vazopresör + laktat >2 mmol/L.','Bu hesap <b>klasik SOFA</b> skorudur (Sepsis-3 tanımı buna dayanır). 2025’te yayımlanan SOFA-2 solunum eşiklerini 300/225/150/75, vazopresör kademelerini ise noradrenalin + adrenalin toplamına göre değiştirdi.','<a href="#p-sepsis">Sepsis protokolü</a>'])}}},

{id:'gks',t:'Glasgow koma skalası',c:'noro',tags:'gks gcs bilinç kafa travması entübasyon',ref:'Teasdale G, Jennett B. Lancet 1974',
F:[s('e','Göz açma (E)',[['Spontan (4)',4],['Sese (3)',3],['Ağrıya (2)',2],['Yok (1)',1]],1),s('v','Sözel yanıt (V)',[['Oryante (5)',5],['Konfüze (4)',4],['Uygunsuz kelimeler (3)',3],['Anlamsız sesler (2)',2],['Yok (1)',1]],1),s('m','Motor yanıt (M)',[['Emirlere uyar (6)',6],['Ağrıyı lokalize eder (5)',5],['Ağrıdan çeker (4)',4],['Anormal fleksiyon (3)',3],['Ekstansiyon (2)',2],['Yok (1)',1]])],
f(v,S){return{v:String(S),u:'/ 15',h:S<=8?'Ağır — hava yolu koruması değerlendir':S<=12?'Orta':'Hafif',lv:S<=8?'hi':S<=12?'mid':'ok',p:(S-3)/12,rows:[['Kayıt',`E${v.e} V${v.v} M${v.m}`]],d:P(['Entübe hastada sözel yanıt “T” olarak kaydedilir (ör. E3 VT M5). Bileşenleri ayrı ayrı raporlayın.'])}}},

{id:'ards',t:'Ventilatör: İVA, tidal volüm, P/F',c:'acil',tags:'ards akciğer koruyucu ventilasyon ideal vücut ağırlığı berlin driving pressure prone',ref:'ARDSNet, NEJM 2000 · ATS/ESICM/SCCM ARDS kılavuzu 2024 · Matthay MA, et al. Global ARDS tanımı, AJRCCM 2024',
F:[n('h','Boy','cm',170),s('sex','Cinsiyet',SEX),n('pao2','PaO₂','mmHg',78),n('fio2','FiO₂','%',60),n('peep','PEEP','cmH₂O',10),n('pp','Plato basıncı (ops.)','cmH₂O',27)],
f({h,sex,pao2,fio2,peep,pp}){if(!N(h))return NEED;const pbw=(sex?45.5:50)+.91*(h-152.4),pf=N(pao2,fio2)&&fio2>0?pao2/(fio2/100):NaN,dp=N(pp,peep)&&pp>0?pp-peep:NaN;
const cat=!N(pf)?'—':pf>300?'ARDS kriteri yok':pf>200?'Hafif ARDS':pf>100?'Orta ARDS':'Ağır ARDS';const no=['Hedef: VT 4–8 (başlangıç 6) mL/kg İVA, plato ≤30 cmH₂O, sürüş basıncı <15 cmH₂O.'];
if(N(pf)&&pf<150)no.push('<b>P/F <150:</b> günde ≥12–16 saat prone pozisyon (PROSEVA); erken dönemde nöromüsküler blokaj seçilmiş hastada; dirençli hipoksemide VV-ECMO merkezine danış.');
if(N(dp)&&dp>=15)no.push('<b>Sürüş basıncı ≥15:</b> tidal volümü azalt (4–5 mL/kg’a kadar), PEEP titrasyonunu gözden geçir.');
no.push('Berlin kriterleri PEEP ≥5 cmH₂O altında geçerlidir. 2024 global tanım SpO₂/FiO₂ ≤315’i (SpO₂ ≤%97) ve HFNC ≥30 L/dk’yı da kabul eder.');
return{v:fmt(pbw*6,0),u:'mL (6 mL/kg)',h:'İdeal vücut ağırlığı '+fmt(pbw,1)+' kg',lv:N(pf)&&pf<=100?'hi':N(pf)&&pf<=300?'mid':'ok',p:N(pf)?cl(pf/450,0,1):undefined,rows:[['VT 4 / 6 / 8 mL/kg',`${fmt(pbw*4,0)} / ${fmt(pbw*6,0)} / ${fmt(pbw*8,0)} mL`],['PaO₂/FiO₂',fmt(pf,0)+' mmHg'],['Sınıf',cat],['Sürüş basıncı',N(dp)?fmt(dp,0)+' cmH₂O':'—']],d:P(no)}}},

{id:'infuzyon',t:'İnfüzyon hızı hesaplayıcı',c:'acil',tags:'mcg/kg/dk ml/saat noradrenalin dopamin dobutamin vazopressin insülin heparin propofol midazolam amiodaron terlipressin somatostatin perfüzör',ref:'Ürün bilgileri; SSC 2026; ESGE 2021; Baveno VII–VIII. Seyreltmeler örnektir — kurum standart dilüsyonunuzu girin.',
F:[s('drug','İlaç',DR.map((d,i)=>[d[0],i])),n('wt','Ağırlık','kg',70),n('amt','Toplam ilaç miktarı',v=>DR[v.drug][2],8),n('vol','Toplam hacim','mL',100),n('dose','Hedef doz',v=>DR[v.drug][4],.1,'any')],
on(id,set){if(id!=='drug')return;const d=DR[+$('#i-drug').value];set('amt',d[1]);set('vol',d[3]);set('dose',d[5])},
f({drug,wt,amt,vol,dose}){const d=DR[drug],u=d[4],kg=u.includes('kg');if(!N(amt,vol,dose)||amt<=0||vol<=0||(kg&&!N(wt)))return NEED;const c=amt/vol,ph=UF[u](dose,wt),rate=ph/c;
const steps=[...new Set([0,.25,.5,.75,1].map(t=>+(d[6]+(d[7]-d[6])*t).toPrecision(3)))];const out=dose<d[6]||dose>d[7];
const cs=d[2]=='mg'?`${fmt(c*1000,1)} mcg/mL (${fmt(c,3)} mg/mL)`:`${fmt(c,3)} Ü/mL`;
return{v:fmt(rate,1),u:'mL/sa',h:`${d[0]} ${fmt(dose,3)} ${u}`,lv:out?'mid':'ok',p:d[7]>d[6]?cl((dose-d[6])/(d[7]-d[6]),0,1):undefined,rows:[['Konsantrasyon',cs],['1 mL/sa =',fmt(dose/rate,4)+' '+u],['Saatlik ilaç',fmt(ph,3)+' '+d[2]+'/sa']],
d:(out?'<p><b>Doz olağan aralığın dışında</b> ('+fmt(d[6],3)+'–'+fmt(d[7],3)+' '+u+').</p>':'')+(d[8]?'<p>'+d[8]+'</p>':'')+tbl(['Doz ('+u+')','mL/sa'],steps.map(x=>[fmt(x,3),fmt(UF[u](x,wt)/c,1)]))}}},

{id:'4t',t:'4T skoru (HIT)',c:'hem',tags:'heparin ilişkili trombositopeni hit pf4',ref:'Lo GK, et al. J Thromb Haemost 2006 · ASH HIT kılavuzu 2018',
F:[s('t1','Trombositopeni',[['>%50 düşüş ve nadir ≥20.000 (2)',2],['%30–50 düşüş veya nadir 10–19.000 (1)',1],['<%30 düşüş veya nadir <10.000 (0)',0]]),s('t2','Zamanlama',[['5–10. gün veya son 30 günde heparin + ≤1 gün (2)',2],['Uyumlu ama belirsiz, >10. gün, veya 30–100 gün önce heparin + ≤1 gün (1)',1],['Yakın heparin maruziyeti olmadan <4. gün (0)',0]]),s('t3','Tromboz / sekel',[['Yeni tromboz, deri nekrozu, bolus sonrası sistemik reaksiyon (2)',2],['İlerleyen/tekrarlayan tromboz, eritemli deri lezyonu, şüpheli tromboz (1)',1],['Yok (0)',0]],2),s('t4','Başka neden',[['Belirgin başka neden yok (2)',2],['Olası başka neden (1)',1],['Kesin başka neden (0)',0]],1)],
f(v,S){return{v:String(S),u:'/ 8',h:S>=6?'Yüksek olasılık':S>=4?'Orta olasılık':'Düşük olasılık (NPV ≈ %99)',lv:S>=6?'hi':S>=4?'mid':'ok',p:S/8,
d:P(S>=4?['<b>Tüm heparinleri kes</b> (flaşlar ve heparin kaplı kateterler dahil) ve heparin dışı antikoagülan başla: argatroban, bivalirudin, fondaparinuks veya DOAK. Anti-PF4 (HIT ELISA) gönder; pozitifse fonksiyonel test.','Trombosit düzelene dek (>150.000) varfarin başlama; rutin trombosit transfüzyonu yapma. Alt ekstremite Doppler US.']:['HIT olası değil: heparine devam, başka nedenleri araştır; anti-PF4 testi önerilmez.'])}}},

{id:'dic',t:'ISTH DİK skoru',c:'hem',tags:'dissemine intravasküler koagülasyon dik dic d-dimer fibrinojen',ref:'Taylor FB, et al. ISTH 2001 · Levi M, et al. BJH 2009 · ISTH SSC 2013',
F:[s('pl','Trombosit',[['>100.000 (0)',0],['50–100.000 (1)',1],['<50.000 (2)',2]],1),s('dd','D-dimer / fibrin yıkım ürünü',[['Artış yok (0)',0],['Orta artış (2)',2],['Belirgin artış (3)',3]],1),s('pt','PT uzaması',[['<3 sn (0)',0],['3–6 sn (1)',1],['>6 sn (2)',2]],1),s('fb','Fibrinojen',[['>1 g/L (0)',0],['≤1 g/L (1)',1]])],
f(v,S){return{v:String(S),u:'/ 8',h:S>=5?'Aşikâr DİK ile uyumlu':'Aşikâr DİK değil — 1–2 günde tekrarla',lv:S>=5?'hi':S>=3?'mid':'ok',p:S/8,
d:P(['Altta yatan nedeni tedavi et (sepsis, malignite, obstetrik, travma).','Kanayan hastada: trombosit <50.000 → trombosit; uzamış PT/aPTT → TDP 15–30 mL/kg; fibrinojen <1,5 g/L → kriyopresipitat/fibrinojen konsantresi. Kanamasız hastada trombosit <10–20.000’de profilaktik.','Trombozun baskın olduğu DİK’te terapötik heparin düşünülebilir; kanaması olmayan kritik hastada VTE profilaksisi.'])}}},

{id:'padua',t:'Padua VTE risk skoru',c:'hem',tags:'tromboprofilaksi dmah enoksaparin yatan hasta vte',ref:'Barbar S, et al. J Thromb Haemost 2010 · ASH VTE profilaksi kılavuzu 2018',pts:1,
F:[b('ca','Aktif kanser',3),b('pv','Önceden VTE',3),b('mob','Mobilite azalması (≥3 gün yatak istirahati)',3,true),b('thr','Bilinen trombofili',3),b('tr','Son 1 ayda travma / cerrahi',2),b('age','Yaş ≥70',1,true),b('hf','Kalp / solunum yetmezliği',1),b('mi','Akut MI veya iskemik inme',1),b('inf','Akut enfeksiyon / romatolojik hastalık',1,true),b('ob','Obezite (VKİ ≥30)',1),b('hor','Hormon tedavisi',1)],
f(v,S){return{v:String(S),u:'puan',h:S>=4?'Yüksek VTE riski — farmakolojik profilaksi':'Düşük VTE riski — profilaksi gerekmez',lv:S>=4?'mid':'ok',p:cl(S/10,0,1),
d:P(['Kanama riski kabul edilebilirse (IMPROVE): <b>enoksaparin 40 mg SC/gün</b> (KrKl <30 mL/dk: 20–30 mg/gün veya UFH 5000 Ü SC 2–3×/gün) veya fondaparinuks 2,5 mg/gün.','Kanama riski yüksekse mekanik profilaksi (aralıklı pnömatik kompresyon).'])}}},

{id:'plasmic',t:'PLASMIC skoru (TTP)',c:'hem',tags:'trombotik trombositopenik purpura adamts13 plazmaferez mikroanjiyopatik hemolitik anemi tma',ref:'Bendapudi PK, et al. Lancet Haematol 2017 · ISTH TTP kılavuzu 2020 ve 2025 güncellemesi',pts:1,
F:[b('p','Trombosit <30.000/µL',1,true),b('h','Hemoliz (retikülosit >%2,5, haptoglobin saptanamaz veya indirekt bilirubin >2 mg/dL)',1,true),b('c','Aktif kanser yok',1,true),b('t','Solid organ / kök hücre nakli yok',1,true),b('m','MCV <90 fL',1),b('i','INR <1,5',1,true),b('r','Kreatinin <2,0 mg/dL',1,true)],
f(v,S){return{v:String(S),u:'/ 7',h:S>=6?'Yüksek olasılık (ADAMTS13 <%10 olasılığı ≈ %62–82)':S==5?'Orta olasılık':'Düşük olasılık',lv:S>=6?'hi':S==5?'mid':'ok',p:S/7,
d:P(['Periferik yaymada şistosit (>%1) arayın; <b>ADAMTS13</b> tedavi öncesi alın.','Yüksek olasılıkta beklemeden: <b>plazma değişimi</b> (1–1,5 plazma hacmi/gün), metilprednizolon 1 g/gün × 3 veya prednizolon 1 mg/kg, kaplasizumab; rituksimab eklenmesi. Yaşamı tehdit eden kanama yoksa <b>trombosit transfüzyonundan kaçının</b>.'])}}},

{id:'retik',t:'Retikülosit indeksi ve Mentzer',c:'hem',tags:'anemi retikülosit üretim indeksi talasemi demir eksikliği mentzer',ref:'Hillman RS, Finch CA. Red Cell Manual · Mentzer WC. Lancet 1973',
F:[n('ret','Retikülosit','%',1.2,.1),n('hct','Hematokrit','%',26,.1),n('mcv','MCV','fL',72),n('rbc','Eritrosit','×10⁶/µL',4.1,.01)],
f({ret,hct,mcv,rbc}){if(!N(ret,hct))return NEED;const cr=ret*hct/45,mf=hct>=40?1:hct>=30?1.5:hct>=20?2:2.5,rpi=cr/mf,mz=N(mcv,rbc)&&rbc?mcv/rbc:NaN;
return{v:fmt(rpi,2),u:'RPİ',h:rpi>=2?'Yeterli kemik iliği yanıtı: hemoliz / kanama':'Hipoproliferatif anemi',lv:rpi>=2?'mid':'ok',p:cl(rpi/4,0,1),rows:[['Düzeltilmiş retikülosit',fmt(cr,2)+' %'],['Matürasyon faktörü',fmt(mf,1)],['Mentzer indeksi',fmt(mz,1)]],
d:P(['RPİ <2: demir/B12/folat eksikliği, kronik hastalık, böbrek yetmezliği, kemik iliği yetmezliği. RPİ ≥2: hemoliz (LDH, indirekt bilirubin, haptoglobin, DAT) veya akut kan kaybı.',N(mz)?'Mikrositozda Mentzer '+fmt(mz,1)+': '+(mz<13?'<13 → <b>talasemi taşıyıcılığı</b> lehine (Hb elektroforezi).':'>13 → <b>demir eksikliği</b> lehine (ferritin, TSAT).'):''])}}},

{id:'ganzoni',t:'Demir açığı (Ganzoni) ve IV demir',c:'hem',tags:'demir eksikliği anemisi iv demir ferrik karboksimaltoz demir sükroz',ref:'Ganzoni AM. Schweiz Med Wochenschr 1970 · Ferrik karboksimaltoz KÜB · ECCO 2015 anemi uzlaşısı',
F:[n('wt','Ağırlık','kg',62),n('hb','Hemoglobin','g/dL',8.4,.1),n('th','Hedef Hb','g/dL',15,.1),n('st','Depo demir','mg',500)],
f({wt,hb,th,st}){if(!N(wt,hb,th))return NEED;const dfc=wt*(th-hb)*2.4+(N(st)?st:0);const fcm=hb<10?(wt<70?1500:2000):hb<14?(wt<70?1000:1500):500;
return{v:fmt(Math.max(dfc,0),0),u:'mg demir',h:'Ferrik karboksimaltoz basitleştirilmiş şema: '+fmt(fcm,0)+' mg',lv:hb<8?'mid':'ok',p:cl(dfc/2500,0,1),rows:[['FCM toplam (KÜB tablosu)',fmt(fcm,0)+' mg'],['FCM doz sayısı (≤1000 mg/hafta)',String(Math.ceil(fcm/Math.min(1000,20*wt)))],['Demir sükroz (200 mg/doz)',Math.ceil(Math.max(dfc,0)/200)+' doz']],
d:P(['Ganzoni: ağırlık × (hedef Hb − Hb) × 2,4 + depo demir (≥35 kg için 500 mg). Hedef Hb ≥35 kg için genelde 15 g/dL alınır.','Ferrik karboksimaltoz tek doz ≤1000 mg veya ≤20 mg/kg, dozlar arası ≥7 gün; tekrarlayan dozlarda hipofosfatemi izleyin. Aktif bakteriyemide IV demir ertelenir.'])}}},

{id:'ans',t:'Mutlak nötrofil sayısı',c:'onko',tags:'ans anc nötropeni febril',ref:'IDSA febril nötropeni 2010 · ESMO 2016',
F:[n('wbc','Lökosit','×10³/µL',1.8,.1),n('neu','Segment nötrofil','%',18),n('band','Çomak','%',2)],
f({wbc,neu,band}){if(!N(wbc,neu))return NEED;const a=wbc*1000*(neu+(band||0))/100;
return{v:fmt(a,0),u:'/µL',h:a<100?'Derin nötropeni':a<500?'Ağır nötropeni':a<1000?'Orta nötropeni':a<1500?'Hafif nötropeni':'Nötropeni yok',lv:a<500?'hi':a<1500?'mid':'ok',p:cl(a/3000,0,1),d:P(['ANS <500 (veya 48 saatte <500’e düşmesi beklenen) + ateş ≥38,3 °C (veya ≥38,0 °C ≥1 saat) = febril nötropeni: <b>≤60 dakikada antibiyotik</b>. <a href="#p-fn">Febril nötropeni</a> · <a href="#mascc">MASCC</a>'])}}},

{id:'mascc',t:'MASCC skoru (febril nötropeni)',c:'onko',tags:'febril nötropeni düşük risk ayaktan oral antibiyotik',ref:'Klastersky J, et al. J Clin Oncol 2000 · ESMO febril nötropeni kılavuzu 2016',pts:1,
F:[s('bur','Hastalık yükü / semptomlar',[['Yok veya hafif (5)',5],['Orta (3)',3],['Ağır / moribund (0)',0]]),b('hyp','Hipotansiyon yok (SKB >90)',5,true),b('copd','KOAH yok',4,true),b('fun','Solid tümör veya önceden fungal enfeksiyon yok',4,true),b('deh','Parenteral sıvı gerektiren dehidratasyon yok',3,true),b('out','Ateş başladığında ayaktan',3),b('age','Yaş <60',2,true)],
f(v,S){return{v:String(S),u:'/ 26',h:S>=21?'Düşük risk — oral tedavi / ayaktan uygun olabilir':'Yüksek risk — yatış ve IV antibiyotik',lv:S>=21?'ok':'hi',p:S/26,d:P(['Düşük risk: siprofloksasin 500–750 mg 2×/gün + amoksisilin-klavulanat; ilk doz ve birkaç saat gözlem hastanede; telefonla ulaşılabilirlik ve ≤1 saatte başvuru imkânı şart.','<a href="#p-fn">Febril nötropeni protokolü</a>'])}}},

{id:'insulin',t:'Hastane içi bazal-bolus insülin',c:'endo',tags:'insülin başlangıç bazal bolus düzeltme skalası rabbit kan şekeri yatan hasta',ref:'ADA Standards of Care 2025, Bölüm 16 · Umpierrez GE, et al. Diabetes Care 2007 (RABBIT-2)',
F:[n('wt','Ağırlık','kg',78),n('glu','Ortalama glukoz','mg/dL',230),b('risk','≥70 yaş veya eGFR <30 (hipoglisemi riski)',1,false,1),s('diet','Beslenme',[['Oral besleniyor',1],['Oral alım yok / çok az',0]])],
f({wt,glu,risk,diet}){if(!N(wt))return NEED;const fac=risk?.25:N(glu)&&glu>=200?.5:.4,tdd=wt*fac,bas=tdd/2,pr=diet?tdd/2/3:0,col=risk?0:N(glu)&&glu>=250?2:1;
return{v:fmt(tdd,0),u:'Ü/gün',h:`Bazal ${fmt(bas,0)} Ü/gün`+(diet?` + öğün başı ${fmt(pr,0)} Ü`:' (yemek yokken prandiyal verme)'),lv:'ok',rows:[['Katsayı',fmt(fac,2)+' Ü/kg/gün'],['Bazal (glarjin/detemir)',fmt(bas,0)+' Ü, günde 1'],['Prandiyal (hızlı etkili)',diet?fmt(pr,0)+' Ü × 3':'—']],
d:tbl(['Öğün öncesi glukoz (mg/dL)','Duyarlı','Olağan','Dirençli'],[['141–180','2','4','6'],['181–220','4','6','8'],['221–260','6','8','10'],['261–300','8','10','12'],['301–350','10','12','14'],['>350','12','14','16']])+P(['Önerilen düzeltme sütunu: <b>'+['duyarlı','olağan','dirençli'][col]+'</b> (RABBIT-2; yatmadan önce yarı doz). Hedef glukoz <b>140–180 mg/dL</b>; yalnız düzeltme (sliding scale) insülini önerilmez.','Glukoz <70 mg/dL → tedaviyi gözden geçir, toplam dozu %10–20 azalt. Açlıkta bazalı %20 azaltmayı düşünün.'])}}},

{id:'steroid',t:'Steroid eşdeğer dönüştürücü',c:'endo',tags:'kortikosteroid prednizolon metilprednizolon deksametazon hidrokortizon eşdeğer',ref:'Liu D, et al. Allergy Asthma Clin Immunol 2013 · Endocrine Society adrenal yetmezlik kılavuzu 2016',
F:[s('dr','İlaç',[['Hidrokortizon',20],['Prednizolon / prednizon',5],['Metilprednizolon',4],['Deksametazon',.75]],1),n('dose','Doz','mg/gün',40)],
f({dr,dose}){if(!N(dose))return NEED;const pe=dose/dr*5;const L=[['Hidrokortizon',20,'1','8–12 sa'],['Prednizolon',5,'0,8','12–36 sa'],['Metilprednizolon',4,'0,5','12–36 sa'],['Deksametazon',.75,'0','36–72 sa']];
return{v:fmt(pe,1),u:'mg prednizolon eşdeğeri',h:pe>7.5?'Suprafizyolojik doz — >3 haftada HPA baskılanması olası':'Fizyolojik aralığa yakın',lv:pe>=20?'mid':'ok',p:cl(pe/80,0,1),
d:tbl(['İlaç','Eşdeğer doz','Mineralokortikoid','Biyolojik yarı ömür'],L.map(x=>[x[0],fmt(pe/5*x[1],2)+' mg',x[2],x[3]]),L.findIndex(x=>x[1]==dr))+P(['Prednizolon ≥5 mg/gün ≥3–4 hafta → kademeli azaltma ve stres dozu eğitimi. Cerrahi/akut hastalıkta stres dozu: hidrokortizon 50–100 mg IV 6–8 saatte bir (ağırlığa göre).'])}}},

{id:'vki',t:'VKİ, VYA ve ideal ağırlık',c:'genel',tags:'bmi vücut kitle indeksi vücut yüzey alanı mosteller ideal kilo düzeltilmiş ağırlık',ref:'WHO · Mosteller RD. NEJM 1987 · Devine BJ. Drug Intell Clin Pharm 1974',
F:[n('h','Boy','cm',172),n('wt','Ağırlık','kg',94),s('sex','Cinsiyet',SEX)],
f({h,wt,sex}){if(!N(h,wt)||h<=0)return NEED;const m=h/100,bmi=wt/(m*m),bsa=Math.sqrt(h*wt/3600),ibw=(sex?45.5:50)+.91*(h-152.4),adj=ibw+.4*(wt-ibw);
return{v:fmt(bmi,1),u:'kg/m²',h:bmi<18.5?'Zayıf':bmi<25?'Normal':bmi<30?'Fazla kilolu':bmi<35?'Obez sınıf I':bmi<40?'Obez sınıf II':'Obez sınıf III',lv:bmi>=35||bmi<16?'hi':bmi>=25||bmi<18.5?'mid':'ok',p:cl((bmi-15)/30,0,1),rows:[['VYA (Mosteller)',fmt(bsa,2)+' m²'],['İdeal vücut ağırlığı',fmt(ibw,1)+' kg'],['Düzeltilmiş ağırlık',fmt(adj,1)+' kg']],
d:P(['Gerçek ağırlık > %120 İVA ise aminoglikozid, KrKl (Cockcroft–Gault) ve bazı ilaçlar için düzeltilmiş ağırlık kullanılır. Ventilatör ayarında İVA.'])}}}
];
