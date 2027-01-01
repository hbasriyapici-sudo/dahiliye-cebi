/* Karar algoritmaları (dil: js/temel.js) */
ALG('a-sok','Hipotansiyon ve şok','acil','hipotansiyon laktat septik kardiyojenik obstrüktif distribütif hipovolemik eko rush vazopresör','ESICM şok uzlaşısı 2014 · SSC 2026 (açık erişimli uygulama özeti) · ayrıntı p-sok sayfasında',`
= OAB <65, laktat >2, idrar <0,5 mL/kg/sa, bilinç değişikliği veya kapiller dolum >3 sn. Nedeni **yatak başı eko** ile ayır; tedaviyi tanıyla aynı anda başlat.
@1 | İlk 5 dakikada hızlı öldüren bir neden var mı?
- Monitör, O₂, 2 damar yolu, EKG, kan gazı + laktat, glukoz. Hedef OAB ≥65 (≥65 yaşta 60–65).
? Bu nedenlerin tedavisi sıvı veya vazopresör değil, tek bir girişimdir; dakikalar kaybedilirse resüsitasyon işe yaramaz.
> Ürtiker, anjiyoödem veya bronkospazm + alerjen teması | ana
> Tek taraflı solunum sesi kaybı | ptx
> Nabız <40 veya >150 | ritm
> Dışarı veya melena/hematemez ile kanama | kan
> Hiçbiri | eko
@ana hi | Anafilaksi
- **Adrenalin 0,5 mg IM** uyluk dış yüzü, 5 dakikada bir tekrar; sıvı 1–2 L. [[p-anafilaksi]]
@ptx hi | Tansiyon pnömotoraks
- Film bekleme: iğne dekompresyonu, ardından göğüs tüpü. [[p-pnomotoraks]]
@ritm hi | Ritme bağlı şok
- Hızlı ve instabil: senkronize kardiyoversiyon. [[p-tasi]] · [[p-af]]
- Yavaş: atropin 1 mg, adrenalin infüzyonu, transkutan pacing. [[p-bradi]]
- ! K⁺ iste: hiperkalemi her iki tabloyu da yapar.
@kan hi | Hemorajik şok
- Masif transfüzyon 1:1:1, permissif hipotansiyon (SKB 80–90; kafa travması hariç), antikoagülanı geri döndür. [[p-sicak-transfuzyon]] · [[p-reversal]]
- Sirozluda varis kabul et: [[p-varis]]. Diğer: [[p-ugib]] · [[p-agis]]
@eko | Yatak başı eko ne gösteriyor?
? Aynı kan basıncı dört ayrı mekanizmayla düşebilir; eko, sıvının yararlı mı zararlı mı olduğunu dakikalar içinde söyler.
> Perikard sıvısı + sağ boşluklarda kollaps | tamp
> Genişlemiş sağ ventrikül | pe
> Zayıf sol ventrikül, dolgun İVK | kard
> İyi kasılan LV, kollabe İVK | dist
> Eko yok veya sonuç kuşkulu | klinik
@tamp hi | Kardiyak tamponad
- Acil perikardiyosentez; hazırlanırken sıvı ver, entübasyon ve diüretikten kaçın. [[p-tamponad]]
@pe hi | Yüksek riskli pulmoner emboli
- Kontrendikasyon yoksa sistemik tromboliz; noradrenalin. Aşırı sıvı verme (≤250–500 mL). [[p-pe]]
- Ayırt et: sağ ventrikül enfarktüsü (V4R), kronik pulmoner hipertansiyon (kalın RV).
@kard hi | Kardiyojenik şok
- EKG + troponin: AKS ise acil revaskülarizasyon. [[p-aks]]
- Noradrenalin ± dobutamin 2–5 mcg/kg/dk; konjesyonda furosemid. Erken mekanik destek için merkezle konuş. [[p-aky]]
@klinik | Cilt ve boyun venleri nasıl?
> Sıcak cilt, geniş nabız basıncı | dist
> Soğuk cilt, dolgun boyun venleri | kard
> Soğuk cilt, boş boyun venleri | hipo
@dist | Ateş veya enfeksiyon odağı var mı?
> Var veya dışlanamıyor | sep
> Yok; steroid kullanıyor, Na⁺ düşük/K⁺ yüksek veya glukoz düşük | adr
> Yok; sıvı kaybı belirgin | hipo
> Hiçbiri | diger
@sep hi | Septik şok
- Kültür, **1 saat içinde geniş spektrumlu antibiyotik**, 30 mL/kg kristaloid (ilk 3 saat), noradrenalin. [[p-sepsis]]
- Noradrenalin yükseliyorsa vazopressin ekle; sürerse hidrokortizon 200 mg/gün. Kaynağı ara ve boşalt.
@adr hi | Adrenal kriz
- **Hidrokortizon 100 mg IV hemen**; sonucu bekleme, kortizol + ACTH örneğini al. SF 1 L/sa. [[p-adrenal]]
@hipo hi | Hipovolemik şok
- Dengeli kristaloid 500–1000 mL, yanıta göre yinele. Gizli kanama (retroperiton, GİS), pankreatit, DKA, ishal ara.
@diger mid | Diğer dağılımsal nedenler
- Karaciğer yetmezliği, ilaç/toksin (KKB: glukoz yüksek), tiroid fırtınası/miksödem, nörojenik, HLH, kapiller kaçış.
- İlaç listesi + [[k-toksidrom]]; bu sırada sepsis gibi tedavi et.
! Normal kan basıncı şoku dışlamaz: laktat ve kapiller dolum daha erken bozulur.
! β-bloker kullanan hastada taşikardi beklenmez.
`);

ALG('a-asitbaz','Asit-baz bozukluğu','nefro','kan gazı metabolik asidoz alkaloz respiratuvar anyon açığı winter delta kompanzasyon','Berend K, et al. NEJM 2014 · Seifter JL, NEJM 2014',`
= Sıra hep aynı: pH → birincil bozukluk → kompanzasyon → anyon açığı → delta. Kompanzasyon pH’yı normale getirmez; pH normal ama değerler bozuksa **mikst** bozukluk vardır. Hesap: [[kan-gazi]]
@1 | pH ve birincil değişiklik hangisi?
- Önce tutarlılık: H⁺ (nmol/L) ≈ 24 × pCO₂ ÷ HCO₃⁻. pH 7,40 ≈ 40.
> pH düşük, HCO₃⁻ düşük | mas
> pH düşük, pCO₂ yüksek | ras
> pH yüksek, HCO₃⁻ yüksek | mal
> pH yüksek, pCO₂ düşük | ral
> pH normal, pCO₂ ve HCO₃⁻ bozuk | mikst
@mas | Metabolik asidoz: beklenen pCO₂ ile ölçülen uyuyor mu?
- **Winter:** beklenen pCO₂ = 1,5 × HCO₃⁻ + 8 (±2).
? Kompanzasyon formülü “tek bozukluk olsaydı” değeridir; sapma ikinci bir solunumsal sorunu gösterir ve çoğu kez daha acildir.
> Uyuyor | ag
> Ölçülen daha yüksek (yetersiz solunum) | yor
> Ölçülen daha düşük (fazla solunum) | sal
@yor hi | Ek respiratuvar asidoz: hasta yoruluyor
- Kompanse edemeyen metabolik asidoz solunum arrestine gider: YB, solunum desteği. Entübasyonda **yüksek dakika ventilasyonunu sürdür**. [[p-entubasyon]]
> Destek başladı, asidozun nedenine geç | ag
> Sedatif/opioid veya nöromüsküler neden olası | hipov
@hipov hi | Hipoventilasyon nedeni
- Nalokson 0,04–0,4 mg (opioid), ilaç düzeyi, K⁺ ve fosfat, myastenia/GBS için VK. [[k-toksidrom]]
@sal mid | Ek respiratuvar alkaloz
- Metabolik asidoz + respiratuvar alkaloz: **salisilat zehirlenmesi, sepsis, karaciğer yetmezliği** düşün. Salisilat düzeyi iste.
> Anyon açığına geç | ag
> Salisilat düzeyi yüksek | salt
@salt hi | Salisilat zehirlenmesi
- İdrar alkalinizasyonu (pH 7,5–8), K⁺ düzelt; pH <7,20, bilinç değişikliği, akciğer ödemi veya düzey >90–100 mg/dL: hemodiyaliz.
- ! Entübasyondan kaçın; pCO₂ yükselirse salisilat beyne geçer.
@ag | Albümine göre düzeltilmiş anyon açığı?
- AG = Na⁺ − (Cl⁻ + HCO₃⁻). Albüminin 4’ün altındaki her 1 g/dL’si için **2,5 ekle**.
? Albümin ölçülmeyen anyonların başıdır. Sirozda albümin 2 iken “normal” görünen 12’lik açık aslında 17’dir.
> >12 (yüksek) | delta
> ≤12 (normal) | nag
@delta | Delta oranı = (AG − 12) ÷ (24 − HCO₃⁻)
> <0,8 | dmik
> 0,8–2 | hag
> >2 | dalk
@dmik mid | Yüksek açıklı + normal açıklı asidoz birlikte
- Örnek: DKA’nın SF ile tedavisi sırasında, ishal + laktat. Aşağıdaki iki listeyi de tara.
> Yüksek açıklı nedenler | hag
> Normal açıklı nedenler | nag
@dalk mid | Ek metabolik alkaloz (veya kronik respiratuvar asidoz)
- Kusan DKA, diüretik + laktik asidoz. HCO₃⁻’ün “normale yakın” olması hastayı hafif göstermesin.
> Yüksek açıklı nedenlere geç | hag
> Alkalozun nedenine geç | mal
@hag | Yüksek anyon açığı: neden hangisi?
- Laktat, keton (β-OHB), kreatinin, glukoz, ozmolal açık, salisilat.
> Laktat >4 | lak
> Keton pozitif | ket
> Üre/kreatinin çok yüksek | ure
> Ozmolal açık >10–20 veya görme bozukluğu | tok
> Hiçbiri | oks
@lak hi | Laktik asidoz
- Tip A: şok, iskemi, ağır hipoksi → perfüzyonu düzelt. [[a-sok]] · [[p-mezenter]]
- Tip B: metformin (+AKI), linezolid, tenofovir/NRTI, lösemi/lenfoma, **tiamin eksikliği** (tiamin ver), karaciğer yetmezliği, β-agonist.
- Bikarbonat yalnız pH <7,1–7,2 (özellikle AKI eşlik ediyorsa).
@ket mid | Ketoasidoz
- Glukoz yüksek: [[p-dka]]. Glukoz normal: **SGLT2i**, gebelik, açlık. Alkol öyküsü: [[p-aguk]] (önce tiamin, sonra dekstroz).
@ure mid | Üremik asidoz
- Genellikle GFH <15–20; AG nadiren >25. Daha yüksekse ikinci neden ara. Diyaliz ölçütleri: [[k-aki]]
@tok hi | Toksik alkol olasılığı
- **Fomepizol 15 mg/kg** (yoksa etanol) sonucu beklemeden; nefroloji + diyaliz. [[p-toksik-alkol]] · [[osm]]
@oks mid | Nadir nedenler
- 5-oksoprolin (kronik parasetamol + malnütrisyon kadın), D-laktat (kısa barsak), propilen glikol (lorazepam infüzyonu), rabdomiyoliz.
@nag | Normal anyon açığı: idrar NH₄⁺ yanıtı var mı?
- İdrar anyon açığı = Na⁺ + K⁺ − Cl⁻. Negatif: böbrek asidi atıyor. Pozitif: atamıyor. [[uag]]
> Negatif | gis
> Pozitif | rta
@gis ok | Böbrek dışı kayıp veya yükleme
- İshal, ileostomi, pankreas fistülü, **SF yüklenmesi**, proksimal RTA. Sıvıyı dengeli kristaloide çevir, K⁺ yerine koy.
@rta mid | Renal tübüler asidoz
- K⁺ düşük + idrar pH >5,5: distal (Sjögren, amfoterisin, ifosfamid). K⁺ yüksek: tip 4 (DM, ACEi, heparin, TMP-SMX, kalsinörin inh.). [[k-rta]]
@ras | Respiratuvar asidoz: HCO₃⁻ ne kadar artmış?
- Her 10 mmHg pCO₂ artışında HCO₃⁻ akutta +1, kronikte +4 mmol/L beklenir.
> Artış az (akut) | rasa
> Artış uygun (kronik) | rask
> Beklenenin altında | rasm
@rasa hi | Akut hiperkapnik solunum yetmezliği
- Nedeni ayır: merkezî (opioid), kas (GBS, myastenia), hava yolu (astım, KOAH), göğüs duvarı. pH <7,35 + pCO₂ >45 KOAH’ta: **NIV**. [[p-koah]]
@rask ok | Kronik hiperkapni
- KOAH, obezite hipoventilasyonu, nöromüsküler. Hedef SpO₂ %88–92. [[k-uyku]]
@rasm hi | Ek metabolik asidoz
- Solunum yetmezliğine şok eklenmiş olabilir: laktat bak, anyon açığını hesapla.
> Anyon açığına geç | ag
> Şok bulgusu var | rassok
@rassok hi | Solunum yetmezliği + şok
- Hava yolunu güvenceye al, aynı anda şok nedenini ara: [[a-sok]]
@mal | Metabolik alkaloz: idrar Cl⁻?
- Diüretik son 24 saatte alınmamış olmalı. Beklenen pCO₂ ≈ 0,7 × HCO₃⁻ + 20 (±5).
? Alkaloz başlatan neden geçse de sürer: klorür, volüm veya K⁺ eksikken böbrek bikarbonatı atamaz. İdrar Cl⁻ sürdüren nedeni gösterir.
> <20 mmol/L | malc
> >20 mmol/L | malr
@malc ok | Klorüre yanıtlı
- Kusma, NG drenaj, eski diüretik, posthiperkapni. **SF + KCl**. Volüm yüklüyse asetazolamid 250–500 mg.
@malr mid | Klorüre dirençli
- KB yüksek: primer aldosteronizm, Cushing, meyan kökü, renal arter darlığı. [[k-sekonder-ht]]
- KB normal/düşük: Bartter, Gitelman, yeni diüretik, ağır hipokalemi/hipomagnezemi.
@ral mid | Respiratuvar alkaloz
- HCO₃⁻ her 10 mmHg düşüşte akutta −2, kronikte −4–5. Hipoksemi, **PE**, sepsis, karaciğer yetmezliği, gebelik, salisilat, ağrı/anksiyete.
- ! Anksiyete dışlama tanısıdır: SpO₂, laktat ve PE olasılığına bak.
@mikst mid | Mikst bozukluk
- İkisi de düşük: metabolik asidoz + respiratuvar alkaloz (sepsis, salisilat). İkisi de yüksek: respiratuvar asidoz + metabolik alkaloz (KOAH + diüretik).
- pH normal olsa da anyon açığını hesapla; >20 ise altta metabolik asidoz vardır.
! Kompanzasyon tam düzeltmez: pH tam normale gelmişse ikinci bozukluk ara.
! Venöz gazda pH ~0,03–0,04 düşük, HCO₃⁻ benzer; pCO₂ güvenilmez (yalnız <45 ise hiperkapniyi dışlar).
`);

ALG('a-hipona','Hiponatremi','nefro','sodyum düşük siadh hipertonik idrar ozmolalitesi idrar sodyum tiyazid demiyelinizasyon','Spasovski G, et al. ESE/ESICM/ERA 2014 · Sterns RH, et al. CJASN 2024 (doi 10.2215/CJN.0000000000000244, tam metin okundu)',`
= Tedavinin hızını sayı değil **semptom**, düzeltmenin sınırını **süre ve risk** belirler. Hesap: [[sodyum]]
@1 | Ağır semptom var mı?
- Nöbet, koma (GKS ≤8), kusma, kardiyorespiratuvar sıkıntı.
? Ağır semptom beyin ödemini gösterir. Na⁺’u 4–6 mmol/L yükseltmek kafa içi basıncı düşürmeye yeter; normale getirmek gerekmez.
> Var | agir
> Orta: konfüzyon, bulantı, baş ağrısı | orta
> Yok veya hafif | ozm
@agir hi | %3 NaCl 150 mL, 20 dakikada
- 20 dk sonra Na⁺ ölç; **+5 mmol/L** olana dek en çok 2 kez daha. Periferik damar yolundan verilebilir.
- +5 olunca hipertoniği durdur; ilk 24 saatte toplam artış ≤10 (yüksek risk ≤8) mmol/L.
> Semptom geriledi, nedene geç | ozm
> Na⁺ +5 oldu ama semptom sürüyor | baska
@baska hi | Başka neden ara
- BT, EEG, glukoz, ilaç/toksin, menenjit. Na⁺’u saatte +1 mmol/L artırmayı sürdür; 24 saat sınırında veya 130’da dur.
@orta mid | %3 NaCl 150 mL tek doz
- Nedeni hemen ara, suçlu ilacı ve hipotonik sıvıyı kes. Na⁺: 1, 6 ve 12. saat.
> Nedene geç | ozm
> Semptom ağırlaşıyor | agir2
@agir2 hi | Ağır semptom gibi tedavi et
- %3 NaCl 150 mL / 20 dk, 3 kereye kadar; YB. Ardından [[p-hipona]] basamakları.
@ozm | Serum ozmolalitesi?
> <275 (hipotonik) | ioz
> 275–295 | psodo
> >295 | trans
@psodo ok | Psödohiponatremi
- Ağır hipertrigliseridemi veya paraprotein (miyelom). Kan gazı cihazında (direkt iyon) Na⁺ normaldir. Na⁺’a yönelik tedavi verme.
@trans mid | Hipertonik: su yer değiştiriyor
- Glukoz: her 100 mg/dL artışta Na⁺ ~1,6–2,4 düşer. Mannitol, IVIG. Altta [[p-dka]] olabilir.
@ioz | İdrar ozmolalitesi?
? İdrar <100 ise ADH kapalıdır: böbrek doğru çalışıyor, sorun alınan su veya alınmayan solüttür.
> ≤100 mOsm/kg | seyr
> >100 mOsm/kg | ina
@seyr mid | Su fazlası veya solüt azlığı
- Primer polidipsi, bira potomanisi, “çay ve tost” diyeti. Su kısıtla, solüt (protein/tuz) ver.
- ! Solüt verildiğinde su diürezi patlar: **Na⁺ 2–4 saatte bir**, saatlik idrar. Alkolikte ODS riski yüksek.
@ina | Spot idrar Na⁺?
> ≤30 mmol/L | vol
> >30 mmol/L | diur
@vol | Hücre dışı volüm?
> Azalmış | hipov
> Artmış: ödem, asit | hiperv
@hipov mid | Hipovolemi (böbrek dışı kayıp)
- SF veya dengeli kristaloid 0,5–1 mL/kg/sa (şokta hızlı). Volüm dolunca ADH kapanır: idrar >100 mL/sa olursa Na⁺’u hemen kontrol et.
@hiperv mid | KY, siroz, nefrotik sendrom
- Sıvı kısıtla, altta yatan hastalığı tedavi et. KY: loop diüretik. Siroz: Na⁺ <125 ise diüretiği kes, albümin; tolvaptan verme. [[k-asit]]
@diur | Tiyazid/diüretik veya böbrek yetmezliği var mı?
> Tiyazid kullanıyor | tiy
> Yok; volüm normal | siadh
> Yok; volüm azalmış | tuz
@tiy mid | Tiyazide bağlı
- Kalıcı kes, K⁺’u düzelt. ! K⁺ yerine koymak da Na⁺’u yükseltir, sınıra say.
@tuz mid | Renal tuz kaybı
- **Primer adrenal yetmezlik** (K⁺ yüksek), serebral tuz kaybı, tuz kaybettiren nefropati. SF; adrenal kuşkusunda hidrokortizon. [[p-adrenal]]
@siadh ok | SIADH: önce kortizol ve TSH’yi dışla
- Neden: SSRI, karbamazepin, akciğer/beyin hastalığı, küçük hücreli kanser, ağrı, bulantı, ameliyat sonrası.
- Sıvı 800–1000 mL/gün. Yanıtsızlık öngörüsü: idrar ozm >500 veya (idrar Na⁺ + K⁺) > serum Na⁺ → üre 15–30 g/gün veya tolvaptan.
- ! SF verme: idrar ozm yüksekse Na⁺’u daha da düşürür.
! 24 saatte ≤10, 48 saatte ≤18 mmol/L. Na⁺ ≤105, alkol, hipokalemi, malnütrisyon veya ileri karaciğer hastalığında 24 saatte ≤8; günlük 4–6 yeter.
! Sınır aşıldıysa ve risk yüksekse: desmopressin 2–4 mcg + %5 dekstroz 3–10 mL/kg ile geri indir.
! Osmotik demiyelinizasyon 2–6 gün sonra ortaya çıkar; ilk MR normal olabilir.
`);

ALG('a-hiperk','Hiperkalemi','nefro','potasyum yüksek ekg kalsiyum insülin diyaliz psödohiperkalemi aldosteron','UKKA 2023 · KDIGO 2020',`
= K⁺ ≥6,5 veya EKG değişikliği acildir. EKG normal olması yüksek K⁺’u güvenli yapmaz.
@1 | EKG değişikliği veya K⁺ ≥6,5 var mı?
- EKG: sivri T, PR uzaması, P kaybı, QRS genişlemesi, sinüs dalgası, açıklanamayan bradikardi/blok.
> Var | stab
> Yok, K⁺ 5,5–6,4 | gercek
@stab hi | Membranı koru, sonra K⁺’u kaydır
- EKG değişikliği: **%10 kalsiyum glukonat 30 mL / 10 dk**; 5–10 dk’da düzelmezse tekrarla.
- **10 Ü regüler insülin + 25 g glukoz**; 6 saat boyunca saatlik glukoz. Salbutamol 10–20 mg nebül.
- Arrest/blok: [[p-arrest]]
? Kalsiyum K⁺’u düşürmez, eşik potansiyelini yükseltip 30–60 dakika kazandırır. Bu sürede kaydırma ve uzaklaştırma başlamalıdır.
> Hasta anürik, diyaliz hastası veya ağır AKI | diy
> İdrarı var | uzak
@diy hi | Hemodiyaliz
- Nefrolojiyi şimdi ara; beklerken siklosilikat 10 g ve insülin–glukozu sürdür. [[k-diyaliz]]
@uzak mid | Vücuttan uzaklaştır
- Siklosilikat 10 g 3×1 (≤72 sa). Hipovolemide sıvı, konjesyonda furosemid 40–80 mg IV. Asidozda (HCO₃⁻ <22) bikarbonat.
> Nedeni bul | neden
> K⁺ 2 saatte düşmüyor | diy
@gercek | Gerçek hiperkalemi mi?
- Hemoliz, uzun turnike, bekleyen örnek, trombosit >500.000, lökosit >100.000.
? Ağır lökositozda pnömatik tüp hücreleri parçalar: kan gazı örneğini elden götür.
> Kuşkulu: tekrar örnek normal | psodo
> Gerçek | neden
@psodo ok | Psödohiperkalemi
- Tedavi verme, dosyaya not düş. Sonraki örneklerde heparinli tüp veya kan gazı kullan.
@neden | Böbrek fonksiyonu ve ilaçlar?
> GFH <20 veya AKI | bob
> GFH korunmuş, suçlu ilaç var | ilac
> GFH korunmuş, ilaç yok | ald
> Doku yıkımı olası | yik
@bob mid | Böbrek yetmezliği
- Tıkanıklığı dışla, nefrotoksiği kes, diyet. [[a-aki]]
@ilac ok | İlaca bağlı
- TMP-SMX, kalsinörin inhibitörü, heparin, NSAİİ, amilorid: kes veya değiştir.
- ACEi/ARB/MRA: KY ve KBH’de **bırakmak yerine** K⁺ bağlayıcı ile sürdürmeyi dene; ≥6,0’da geçici ara ver.
@ald mid | Aldosteron eksikliği veya direnci
- Hipotansiyon + hiponatremi: **adrenal yetmezlik** → hidrokortizon. [[p-adrenal]]
- Diyabetik + hafif asidoz: hiporeninemik hipoaldosteronizm (tip 4 RTA). [[k-rta]]
@yik hi | Hücre yıkımı
- CK, ürat, fosfat, Ca: [[p-rabdo]] · [[p-tls]] · hemoliz. K⁺ hızla yeniden yükselir, 2 saatte bir ölç.
! İnsülin sonrası hipoglisemi 6 saate kadar görülür; böbrek yetmezliğinde daha sık.
! “BRASH”: bradikardi + AKI + AV nod blokeri + şok + hiperkalemi. K⁺ 6 bile blok yapabilir.
`);

ALG('a-aki','Kreatinin yükseldi: akut böbrek hasarı','nefro','abh prerenal atn tıkanıklık sediment diyaliz oligüri','KDIGO AKI 2012 · STARRT-AKI, NEJM 2020',`
= Üç soruyu sırayla sor: öldüren komplikasyon var mı, tıkanıklık var mı, sediment ne diyor? Evre: [[aki]]
@1 | Acil diyaliz nedeni var mı?
- Dirençli K⁺ >6,5, pH <7,15, diüretiğe dirençli akciğer ödemi, üremik perikardit/ensefalopati, diyaliz edilebilir toksin.
> Var | diy
> Yok | tik
@diy hi | Nefrolojiyi şimdi ara
- Beklerken [[a-hiperk]]; kateter için sağ juguler. Hemodinamik bozuksa sürekli tedavi.
@tik | Sonda + böbrek US: tıkanıklık var mı?
? Tıkanıklık geri dönüşlü tek “cerrahi” nedendir; ilk 1–2 haftada açılırsa işlev çoğu kez döner.
> Hidronefroz veya rezidü >300 mL | obs
> Yok | vol
@obs hi | Postrenal
- Sonda; üst tıkanıklıkta DJ stent/nefrostomi. **Ateş varsa saatler içinde boşalt.** [[k-tas]]
- Açılınca poliüri: saatlik idrarın ~yarısını yerine koy, K⁺ ve Na⁺ izle.
@vol | Volüm durumu?
> Kuru: kayıp, ortostatizm, düz İVK | pre
> Konjesyon: ödem, yüksek VBP | kon
> Siroz + asit | sir
> Normal veya belirsiz | sed
@pre mid | Prerenal
- Dengeli kristaloid 500 mL dilimler; NSAİİ, diüretik, ACEi/ARB, SGLT2i’ye ara ver. 48–72 saatte düzelmezse ATN say.
@kon mid | Konjestif nefropati
- **Diüretik ver, sıvı verme.** Dekonjesyonda kreatininin hafif artması kabul edilir. [[p-aky]]
@sir mid | Sirozda AKI
- Ayrı yol: [[a-siroz-aki]]
@sed | İdrar sedimenti ve dipstik?
> Kahverengi granüler silendir | atn
> Lökosit/lökosit silendiri, kültür negatif | ain
> Dismorfik eritrosit, silendir, protein | gn
> Dipstikte kan (+), eritrosit yok | pig
> Boş sediment, protein uyumsuz | mye
@atn mid | Akut tübüler nekroz
- Destek: OAB ≥65, ilaç dozları, nefrotoksikten kaçınma. Furosemid stres testi (1–1,5 mg/kg): 2 saatte <200 mL ise ilerleme olası.
@ain mid | Akut interstisyel nefrit
- PPİ, β-laktam, NSAİİ, TMP-SMX, immün kontrol noktası inhibitörü. İlacı kes; 3–7 günde düzelmezse biyopsi ± prednizolon 1 mg/kg.
@gn hi | Glomerülonefrit: RPGN olabilir
- Aynı gün ANCA, anti-GBM, C3/C4, ANA/dsDNA, HBV/HCV, kriyoglobulin; **acil biyopsi**. Hemoptizi varsa pulse steroid ± plazma değişimi. [[k-glomerul]]
@pig hi | Pigment nefropatisi
- CK, LDH, haptoglobin: [[p-rabdo]] veya hemoliz [[k-hemoliz]].
@mye mid | Miyelom, vasküler veya kristal
- Dipstik negatif ama idrar protein/kreatinin yüksek: serbest hafif zincir, Ca. [[k-miyelom]]
- Yeni anjiyo + livedo: ateroemboli. Asiklovir/metotreksat: kristal. Ani anüri + LDH yüksek: böbrek enfarktı.
! AKI sırasında eGFR yanıltır: kreatinin yükseliyorken gerçek GFH çok daha düşüktür.
! Piperasilin-tazobaktam + vankomisin kreatinini yükseltir; mümkünse sefepim + vankomisin.
`);

ALG('a-siroz-aki','Sirozda akut böbrek hasarı','gastro','hrs aki hepatorenal terlipressin albümin sbp ica','ADQI/ICA uzlaşısı, J Hepatol 2024 · EASL 2018 · AASLD 2021',`
= Kreatinin 48 saatte ≥0,3 mg/dL veya 7 günde ≥%50 artınca. Amaç HRS-AKI’yi **dışlama listesiyle oyalanmadan** tanıyıp terlipressini erken başlatmak. Ayrıntı: [[p-hrs]]
@1 | Enfeksiyon var mı?
- **Aynı gün tanısal parasentez**; idrar, kan kültürü, akciğer filmi. Diüretik, NSAİİ, ACEi/ARB ve (SKB <90 ise) β-blokeri kes. Laktuloz ishalini kontrol et.
? SBP, HRS-AKI’nin en sık tetikleyicisidir ve çoğu kez ateşsiz, ağrısızdır.
> Asit PMN ≥250/mm³ | sbp
> Başka enfeksiyon | enf
> Yok | vol
@sbp hi | Spontan bakteriyel peritonit
- Seftriakson 2 g/gün (nozokomiyalde geniş spektrum) + **albümin 1,5 g/kg 1. gün, 1 g/kg 3. gün**. [[p-sbp]]
> 24–48 saatte kreatinin düşmedi | hrs
> Düzeliyor | iyi
@enf hi | Enfeksiyonu tedavi et
- 1 saat içinde antibiyotik. Nefrotoksikten (aminoglikozid) kaçın.
> Kreatinin düşmedi | hrs
> Düzeliyor | iyi
@vol | Volüm durumu?
> Kanama | kan
> Hipovolemi: ishal, aşırı diürez, büyük parasentez | alb
> Hipervolemi/akciğer konjesyonu | kon
> Övolemik | alb
@kan hi | Kanama
- Eritrosit süspansiyonu (Hb 7–8) ve varis protokolü. [[p-varis]]
@kon mid | Albümin verme
- Diüretik; eko (sirotik kardiyomiyopati, portopulmoner HT). Albümin akciğer ödemini artırır.
@alb mid | Albümin 1 g/kg (en çok 100 g)
- 24 saat sonra yeniden değerlendir. Eski ölçüt 48 saatti; ICA/ADQI 2024, 24 saatte yanıtsızlığı yeterli sayar.
? Albümin yalnız volüm değil, endotoksin ve oksidan bağlayıcıdır; ama iyi hastada ikinci gün yarar eklemeden yüklenme riski getirir.
> Kreatinin düşüyor | iyi
> Yanıt yok | hrs
@iyi ok | Prerenal veya enfeksiyona bağlı AKI
- Diüretiği daha düşük dozda yeniden başlat; haftalık kreatinin. SBP geçirdiyse sekonder profilaksi.
@hrs | HRS-AKI’ye uymayan bulgu var mı?
- Şok, yeni nefrotoksik, granüler silendir, proteinüri >500 mg/gün, mikrohematüri, anormal US.
> Var | atn
> Yok | ter
@atn mid | ATN veya glomerüler hastalık
- İdrar NGAL yüksek (>220 mcg/g kreatinin), FENa >%0,5 ATN lehine. Terlipressin yarar sağlamaz; destek, nefroloji. [[k-aki]]
@ter | Terlipressin için engel var mı?
- SpO₂ <%90, volüm yüklenmesi, aktif koroner/periferik/mezenter iskemi, ACLF evre 3.
> Yok | ver
> Var | nor
@ver hi | Terlipressin + albümin 20–40 g/gün
- **2 mg/24 sa sürekli infüzyon** (en çok 12 mg/gün) veya 1 mg 4–6 saatte bir. 48–72 saatte kreatinin <%25 düşmüşse dozu artır.
- Günde en az 2 kez SpO₂, akciğer muayenesi, karın ağrısı, ekstremite. En çok 14 gün; kreatinin bazale ≤0,3 yaklaşınca kes.
- Aynı gün nakil merkezini ara: [[clif]] · [[meld]]
@nor hi | YB’de noradrenalin + albümin
- 0,5–3 mg/sa, OAB’yi ≥10–15 mmHg artır. Nakil adayıysa RRT köprü; değilse hedefleri aileyle konuş. [[k-palyatif]]
! Kreatinin sirozda kas kaybı nedeniyle düşüktür: 0,6’dan 1,1’e çıkış ağır AKI’dir.
! Terlipressin başlama kreatinini ne kadar düşükse yanıt o kadar iyidir; 5 mg/dL üstünde yarar beklenmez.
`);

ALG('a-asit','Asitli hasta: sıvı ne diyor?','gastro','saag parasentez pmn sbp tüberküloz malign kardiyak pankreatik şilöz','EASL 2018 · AASLD 2021 · hesap: saag',`
= Yeni asit, her hastane yatışı ve her kötüleşmede parasentez. Tüpler: hücre, albümin, protein, kan kültür şişesi. [[saag]]
@1 | Asit PMN sayısı?
- Kanlı asitte her 250 eritrosit için 1 PMN düş.
> ≥250/mm³ | pmn
> <250/mm³ | saag
@pmn | Sekonder peritonit bulgusu var mı?
- Glukoz <50 mg/dL, protein >1 g/dL, LDH > serum ÜSN (iki veya fazlası); polimikrobiyal kültür; sınırlı hassasiyet.
> Yok | sbp
> Var | sek
@sbp hi | Spontan bakteriyel peritonit
- Seftriakson/sefotaksim + albümin; 48. saatte kontrol parasentez. [[p-sbp]]
@sek hi | Sekonder peritonit
- **Acil kontrastlı BT** ve cerrahi; seftriakson + metronidazol veya pip-tazo. [[p-mezenter]]
@saag | SAAG (serum − asit albümini)?
? SAAG portal basıncı yansıtır: gradyan ≥1,1 g/dL ise sıvıyı hidrostatik basınç çıkarıyordur (doğruluk ~%97).
> ≥1,1 g/dL: portal hipertansiyon | prot
> <1,1 g/dL | dus
@prot | Asit total proteini?
> <2,5 g/dL | sir
> ≥2,5 g/dL | kalp
@sir ok | Siroz
- [[k-asit]]. Protein <1,5 + böbrek/karaciğer bozukluğu: SBP primer profilaksisi.
- Yeni dekompansasyon nedenini ara: HCC, PVT, alkol, enfeksiyon.
@kalp mid | Sinüzoid sonrası neden
- Sağ KY, konstriktif perikardit, erken Budd–Chiari, SOS. Eko, NT-proBNP (asit/serum yüksek), hepatik ven Doppler. [[k-pvt]]
@dus | Hücre tipi ve ek testler?
> Lenfosit baskın, ADA yüksek (>35–40 IU/L) | tb
> Sitoloji pozitif veya kitle | mal
> Amilaz >1000 U/L | pan
> Trigliserid >200 mg/dL (sütlü) | sil
> Ağır proteinüri, hipoalbüminemi | nef
@tb mid | Tüberküloz peritoniti
- Kültür/PCR duyarlılığı düşük: **laparoskopik periton biyopsisi**. CA-125 yüksekliği kanseri kanıtlamaz. [[k-tb]]
- ! Sirozda ADA yalancı düşük olabilir.
@mal mid | Periton karsinomatozu
- Over, mide, pankreas, kolon. Sitoloji (≥50 mL, 2–3 kez), BT; kalıcı kateter ile palyasyon. Diüretik etkisiz.
@pan mid | Pankreatik asit
- Kanal kaçağı: MRCP/ERCP stent, oktreotid, nazojejunal beslenme. [[k-pankreas]]
@sil mid | Şilöz asit
- Lenfoma, siroz, cerrahi, TB, filaryaz. Yağı kısıtlı + MCT diyet, nedene yönelik BT.
@nef ok | Nefrotik sendrom
- [[k-glomerul]]
! INR ve trombosit düşüklüğü parasentezi engellemez; TDP verme.
! Gergin asitte böbrek fonksiyonu bozuluyorsa boşaltmak tedavidir.
`);

ALG('a-enzim','Karaciğer testleri bozuk','gastro','alt ast alp ggt bilirubin r faktörü sarılık kolestaz','ACG 2017 · EASL DILI 2019 · hesap: rfaktor',`
= Önce **acil mi**, sonra **hangi patern**, en son “hangi hastalık”. [[rfaktor]]
@1 | INR ≥1,5 veya ensefalopati var mı?
> INR ≥1,5 + ensefalopati | alf
> INR ≥1,5, bilinç açık | ali
> Yok | pat
@alf hi | Akut karaciğer yetmezliği
- YB + **nakil merkezini hemen ara**; N-asetilsistein. [[p-alf]] · [[alf]]
@ali hi | Ağır akut karaciğer hasarı
- Yatır, 6–12 saatte bir INR ve bilinç; K vitamini 10 mg IV dene. Parasetamol düzeyi. Nedeni aynı gün ara.
> ALT >1000 | bin
> ALT <1000 | pat
@pat | Patern hangisi?
> ALT >1000 | bin
> Hepatoselüler (R ≥5), ALT <1000 | hep
> Kolestatik (R ≤2) | kol
> Yalnız bilirubin yüksek | bil
> AST > ALT, GGT normal, CK yüksek | kas
@bin hi | Çok yüksek transaminaz: kısa liste
- **İskemik** (LDH çok yüksek, 72 saatte yarıya iner), **parasetamol** [[p-parasetamol]], HAV/HBV/HEV/HSV, otoimmün, Wilson, akut Budd–Chiari, koledok taşı.
- HBsAg, anti-HBc IgM, anti-HAV IgM, anti-HEV IgM, HCV RNA, ANA/ASMA/IgG, seruloplazmin, Doppler US.
@hep | Birinci tur sonucu?
- HBsAg, anti-HBc, anti-HCV, ferritin + TSAT, US, glukoz/lipid, AUDIT-C, tüm ilaç ve bitkiseller.
> Tanı kondu | tani
> Steatoz + metabolik risk | masl
> Hepsi negatif | tur2
@tani ok | Nedene yönelik yönet
- [[k-hbv]] · [[k-hcv]] · [[k-alkolik]] · [[k-metal]] (TSAT >%45). Hepsinde fibrozis: [[fib4]]
@masl ok | MASLD
- FIB-4 <1,3: 1–3 yılda tekrar. ≥1,3: elastografi. [[k-masld]]
@tur2 mid | İkinci tur
- ANA, ASMA, IgG, AMA, seruloplazmin (<55 yaş), α1-AT, **tTG-IgA**, TSH, CK. 6 ay süren açıklanamayan yükseklikte biyopsi.
- İlaç kuşkusu: kes ve 2–4 haftada yinele. Hy yasası varsa yatır.
@kol | US’de safra yolları geniş mi?
- GGT yüksekse ALP karaciğerdendir; normalse kemik.
> Geniş | tik
> Normal | intra
@tik mid | Ekstrahepatik kolestaz
- Ateş + sarılık + ağrı: [[p-kolanjit]], acil ERCP. Ağrısız sarılık: pankreas/safra yolu kanseri → pankreas BT + MRCP. [[k-safra]]
@intra mid | İntrahepatik kolestaz
- AMA (PBC), MRCP (PSC; İBH’de ara), ilaç (amoksisilin-klavulanat), sepsis, TPN, infiltrasyon (lenfoma, amiloid, sarkoidoz), IgG4. [[k-otoimmun-kc]]
@bil | Direkt bilirubin oranı?
> <%20 (indirekt) | ind
> >%50 (direkt) | dir
@ind ok | İndirekt hiperbilirubinemi
- Hemoliz (retikülosit, LDH, haptoglobin) yoksa **Gilbert**: genelde <4 mg/dL, açlıkla artar, tedavi gerekmez. [[k-hemoliz]]
@dir mid | İzole direkt hiperbilirubinemi
- Sepsis, ilaç, Dubin–Johnson/Rotor; dekompanse siroz. US ve ilaç listesi.
@kas ok | Kas kaynaklı
- Egzersiz, statin, hipotiroidi, miyozit, rabdomiyoliz. CK ve TSH; biyopsi planlama.
! Normal ALT sirozu dışlamaz; trombosit düşüklüğü çoğu kez ilk ipucudur.
! Her ALT yüksekliğinde immünsüpresif başlamadan HBsAg + anti-HBc iste.
`);

ALG('a-ugib','Üst GİS kanama','gastro','melena hematemez glasgow blatchford endoskopi varis ppi terlipressin','ESGE 2021 · ACG 2021 · Baveno VII–VIII',`
= Önce hemodinami, sonra “varis olabilir mi?”. Endoskopi resüsitasyonun yerini tutmaz.
@1 | Hemodinamik olarak stabil mi?
- Şok indeksi (nabız ÷ SKB) >1, laktat >2, ortostatizm: instabil say. 2 geniş damar yolu, tip ve çapraz, Hb, INR, üre, kreatinin.
> İnstabil | sok
> Stabil | sir
@sok hi | Resüsitasyon
- Kristaloid → eritrosit; eşik Hb 7 (kalp hastalığında 8). Aktif hematemez + bilinç bozukluğunda endoskopiden önce entübasyon.
- Antikoagülan: [[p-reversal]]. Masif: [[p-sicak-transfuzyon]].
> Toparladı | sir
> Yanıt yok | gir
@gir hi | Dirençli kanama
- Resüsite edilirken acil endoskopi; olmuyorsa BT anjiyo + embolizasyon veya cerrahi. Aort grefti öyküsü: **aortoenterik fistül**.
- Varis olasılığında balon tamponadı/metal stent köprüsü → TIPS.
@sir | Siroz veya portal hipertansiyon olasılığı?
- Bilinen siroz, asit, splenomegali, trombosit <150.000, örümcek anjiyom, ağır alkol.
? Varis şüphesinde tedaviyi endoskopiden önce başlatmak gerekir; ilaç ve antibiyotiğin yararı ilk saatlerdedir, yanlış başlamanın zararı küçüktür.
> Var | var
> Yok | gbs
@var hi | Varis kanaması kabul et
- **Terlipressin 2 mg IV 4 saatte bir** (veya somatostatin/oktreotid) + **seftriakson 1 g** + endoskopi ≤12 saat. TDP verme. [[p-varis]]
> Child C 10–13 veya Child B >7 + aktif kanama | tips
> Diğer | nsbb
@tips hi | Pre-emptif TIPS
- 72 saat (tercihen 24) içinde; girişimsel radyolojiyi endoskopi biter bitmez ara. [[child-pugh]]
@nsbb ok | Band sonrası
- Vazoaktif ilaç 2–5 gün, sonra karvedilol + 2–4 haftada bir ligasyon. [[k-siroz]]
@gbs | Glasgow-Blatchford skoru?
- [[gbs]]
> 0–1 | ev
> ≥2 | ppi
@ev ok | Ayaktan izlem
- Oral PPİ, erken elektif endoskopi, kırmızı bayrakları anlat.
@ppi mid | Yatır, 24 saat içinde endoskopi
- PPİ 80 mg IV → 40 mg 2×1; eritromisin 250 mg IV endoskopiden 30–120 dk önce. Rutin <12 saat yarar sağlamaz.
> Forrest Ia, Ib, IIa | tedavi
> Forrest IIb | pihti
> Forrest IIc, III | dusuk
> Lezyon bulunamadı | yok
@tedavi hi | Endoskopik hemostaz
- Adrenalin tek başına yetmez: klips/termal ekle. Yüksek doz PPİ 72 saat, sonra 2×1 14 gün.
@pihti mid | Yapışık pıhtı
- Yıka/kaldır, alttaki lezyonu tedavi et; veya yüksek doz PPİ.
@dusuk ok | Düşük riskli ülser
- Oral PPİ, aynı gün beslenme, 24–48 saatte taburcu. H. pylori: negatif ise yinele. [[k-hp]]
@yok mid | Kaynak yok
- Dieulafoy, Cameron lezyonu, hemobili; kolonoskopi → kapsül. Aktif kanamada BT anjiyo. [[p-agis]]
! Hb ilk saatlerde normal olabilir; yüksek üre/kreatinin oranı üst kaynağı destekler.
! Sekonder korunmadaki aspirini 3–5 günden uzun kesme.
`);

ALG('a-pe','Pulmoner emboli kuşkusu','gogus','d-dimer wells years btpa perc gebelik antikoagülan','ESC/ERS 2019 · AHA/ACC 2026 (ikincil özet) · YEARS, Lancet 2017 · ADJUST-PE, JAMA 2014',`
= Görüntüleme isteyeceksen bile **olasılık yüksekse antikoagülanı önce başlat**. [[wells-pe]]
@1 | Hemodinamik instabilite var mı?
- SKB <90 (>15 dk), vazopresör gereksinimi veya arrest.
> Var | eko
> Yok | klin
@eko hi | Yatak başı eko
- UFH 80 Ü/kg. BTPA hemen çekilebiliyorsa çek; çekilemiyorsa eko ile karar ver.
> RV yüklenmesi var | lizis
> RV normal | baska
@lizis hi | Yüksek riskli PE: reperfüzyon
- **Alteplaz 100 mg / 2 saat** (arrestte 50 mg bolus). Kontrendikeyse kateter/cerrahi. [[p-pe]]
@baska mid | PE şoku açıklamaz
- Başka neden ara: [[a-sok]]
@klin | Klinik olasılık?
> Gebe | geb
> Düşük (gestalt <%15) ve PERC 0 | perc
> Wells ≤4 (olası değil) | dd
> Wells >4 (olası) | bt
@perc ok | PE dışlandı
- PERC: <50 yaş, nabız <100, SpO₂ ≥%95, bacak şişliği/hemoptizi/cerrahi/VTE öyküsü/östrojen yok. D-dimer isteme.
@geb mid | Gebede
- Bacakta bulgu varsa önce **kompresyon US**: DVT varsa tedavi et, tarama gerekmez.
- Gebeliğe uyarlanmış YEARS: 0 ölçüt + D-dimer <1000 veya ≥1 ölçüt + <500 ng/mL ise dışlanır. Değilse düşük doz BTPA veya perfüzyon sintigrafisi. Tedavi DMAH. [[n-gebelik]]
@dd | D-dimer (ng/mL FEU) eşiğin altında mı?
- Yaş >50: eşik **yaş × 10**. YEARS: 0 ölçütte 1000, ≥1 ölçütte 500. Ölçütler: DVT bulgusu, hemoptizi, PE en olası tanı.
? D-dimer duyarlı ama özgül değildir; yaş, kanser, yatış ve gebelikte yükselir. Yaşa göre eşik, yaşlıda gereksiz BT’yi üçte bir azaltır.
> Altında | disla
> Üstünde | bt
@disla ok | PE dışlandı
- Antikoagülan verme. Semptom sürerse başka tanı: [[a-gogus]]
@bt | BTPA sonucu (beklerken DMAH ver)
- KBH/kontrast alerjisi: V/Q veya bacak US.
> Negatif | neg
> Segmental veya daha proksimal | poz
> Tek subsegmental | sub
@neg ok | PE dışlandı
- Klinik olasılık çok yüksekse bacak US ekle. BT’de başka tanı var mı bak.
@sub mid | Tek subsegmental PE
- Radyologla doğrula. Bacak US negatif, kanser/kalıcı risk yok: izlem düşünülebilir; diğerlerinde tedavi.
@poz | sPESI ve RV/troponin?
- sPESI: >80 yaş, kanser, KKY/KAH, nabız ≥110, SKB <100, SpO₂ <%90. [[spesi]]
> sPESI 0, RV normal | dusuk
> sPESI ≥1, RV ve troponinden en çok biri pozitif | orta
> RV yüklenmesi + troponin pozitif | ory
@dusuk ok | Düşük risk
- DOAK + erken taburculuk (Hestia). Apiksaban 10 mg 2×1 7 gün → 5 mg 2×1.
@orta mid | Orta–düşük risk
- Serviste DOAK veya DMAH.
@ory hi | Orta–yüksek risk
- Monitörlü yatak, DMAH 48–72 saat. Kötüleşirse kurtarıcı reperfüzyon; rutin tam doz lizis verme (kanama ↑).
! Süre: geçici büyük risk faktörü 3 ay; nedeni yok veya kalıcı risk → uzat. [[k-vte]]
! Antifosfolipid sendromunda (özellikle üçlü pozitif) DOAK değil varfarin.
`);

ALG('a-gogus','Göğüs ağrısı','kardiyo','stemi troponin heart diseksiyon aks occlusion perikardit','ESC AKS 2023 · AHA/ACC göğüs ağrısı 2021',`
= 10 dakikada EKG. Beş öldüren neden: **AKS, aort diseksiyonu, PE, tansiyon pnömotoraks, özofagus rüptürü**.
@1 | EKG (ilk 10 dk)?
> ST elevasyonu veya eşdeğeri | stemi
> ST çökmesi, T inversiyonu | nst
> Yaygın ST ↑ + PR ↓ | peri
> Tanısal değil | kirm
@stemi hi | STEMI veya tam tıkanma
- Eşdeğer: posterior MI (V7–V9), de Winter, yeni LBBB + Sgarbossa, hiperakut T. **Kateter laboratuvarını şimdi ara**; aspirin 300 mg. [[p-aks]]
- ! Anterior/inferior STEMI + nörolojik bulgu veya nabız farkı: diseksiyonu düşün, antikoagülan vermeden BT anjiyo.
@peri mid | Perikardit/miyokardit
- Eko, troponin, CRP. Kolşisin 3 ay + NSAİİ. [[k-perikardit]]
@nst hi | NSTE-AKS
- Aspirin, antikoagülan; süren ağrı, şok, VT, akut KY: <2 saatte anjiyo. Troponin dinamiği veya GRACE >140: <24 saat. [[grace]]
@kirm | Aort diseksiyonu bulgusu var mı?
- Ani, yırtılır ağrı; nabız/KB farkı >20 mmHg; nörolojik defisit; Marfan; geniş mediasten.
? Diseksiyonda antikoagülan ve antitrombosit ölümcül olabilir; bu soru troponinden önce sorulur.
> Var | dis
> Yok | diger
@dis hi | Aort diseksiyonu
- EKG tetiklemeli BT anjiyo. Esmolol (nabız <60) → sonra vazodilatör, SKB 100–120. Tip A acil cerrahi. [[p-diseksiyon]]
@diger | Başka belirgin tablo?
> Dispne, taşikardi, VTE riski | pe
> Kusma sonrası ağrı, cilt altı amfizem | boer
> Tek taraflı ses azlığı | ptx
> Hayır | trop
@pe mid | Pulmoner emboli yolu
- [[a-pe]]
@boer hi | Özofagus rüptürü
- Oral kontrastlı BT, ağızdan kes, pip-tazo ± antifungal, göğüs cerrahisi. [[k-ozofagus]]
@ptx hi | Pnömotoraks
- [[p-pnomotoraks]]
@trop | hs-troponin 0/1 veya 0/2 saat?
- Semptom <3 saat ise tek negatif değerle dışlama.
> Çok düşük ve değişmiyor | heart
> Yükselen/düşen dinamik | nst2
> Yüksek ama sabit | kronik
@nst2 hi | Miyokard hasarı: NSTEMI olası
- Tip 2 MI’yı ayır (anemi, taşiaritmi, hipotansiyon): önce nedeni düzelt. Tip 1: [[p-aks]]
@kronik mid | Kronik miyokard hasarı
- KBH, KY, LVH, amiloidoz. Eko; 3–6 saatte yinele.
@heart | HEART skoru?
- [[heart]]
> 0–3 | ev
> 4–6 | goz
> ≥7 | yat
@ev ok | Taburcu
- 30 günlük olay <%2. GÖRH, kas-iskelet, anksiyete; zona için cilde bak. [[k-hp]]
@goz mid | Gözlem + test
- Koroner BT anjiyo veya stres görüntüleme, 72 saat içinde.
@yat hi | Yatır, kardiyoloji
- AKS gibi tedavi, erken anjiyo.
! Yaşlı, kadın ve diyabetikte ağrısız: dispne, bulantı, halsizlik için de EKG çek.
! Nitrogliserinle geçmesi koroner nedeni kanıtlamaz (özofagus spazmı da geçer).
`);

ALG('a-bilinc','Bilinç bozukluğu ve koma','noro','koma konfüzyon glukoz nalokson tiamin bt lp ensefalopati nkse','Edlow JA, et al. Lancet 2014 · ESICM koma 2014',`
= Geri döndürülebilir nedenleri **görüntülemeden önce** tara: glukoz, hipoksi, opioid, hipotansiyon. [[gks]]
@1 | ABC güvende mi, glukoz kaç?
- SpO₂, ETCO₂/kan gazı, ateş, pupil, lateralizasyon, ense sertliği, ilaç kutuları.
> Glukoz <70 mg/dL | hipo
> Solunum <12 + miyozis | opi
> GKS ≤8, hava yolunu koruyamıyor | hava
> Stabil | fokal
@hipo hi | Hipoglisemi
- %10 dekstroz 150–200 mL (veya %50 50 mL); malnütrisyon/alkolde **tiamin 200–500 mg IV birlikte**. [[p-hipogli]]
- 15 dk’da düzelmezse aşağı inmeyi sürdür: ikinci neden vardır.
@opi hi | Opioid
- Nalokson 0,04–0,4 mg IV, solunuma göre yinele (≥2 mg’a kadar artır). Yarı ömrü kısa: gözlem/infüzyon. [[k-toksidrom]]
@hava hi | Hava yolu
- RSI; öncesinde 30 saniyelik nörolojik muayeneyi kaydet. [[p-entubasyon]]
> Fokal bulgu/travma/ani başlangıç | bt
> Yok | ates
@fokal | Fokal bulgu, ani başlangıç veya travma?
> Var | bt
> Yok | ates
@bt hi | Acil kranial BT ± BT anjiyo
- Son iyi görüldüğü saat; antikoagülan kullanımı. Ani koma + oküler bulgu + normal BT: **baziler tromboz**. [[p-inme]]
> Kanama, enfarkt, kitle | noro
> Normal | ates
@noro hi | Yapısal neden
- İnme/beyin cerrahisi ekibi; kafa 30°, KB hedefi, antikoagülan geri döndürme. [[p-reversal]]
@ates | Ateş veya ense sertliği?
> Var | men
> Yok | met
@men hi | MSS enfeksiyonu kabul et
- **Deksametazon 10 mg + seftriakson 2 g + vankomisin ± ampisilin + asiklovir 10 mg/kg** LP/BT’yi beklemeden. [[p-menenjit]]
@met | Metabolik tarama?
- Na⁺, Ca²⁺, üre, pCO₂, amonyak (sirozda tanı için şart değil), TSH, kortizol, ilaç/alkol düzeyi.
> Siroz + asteriksis | he
> Na⁺, Ca²⁺ veya üre bozuk | elek
> pCO₂ yüksek | co2
> Zehirlenme olasılığı | tox
> Hepsi normal | eeg
@he mid | Hepatik ensefalopati
- Laktuloz; **tetikleyiciyi ara** (kanama, SBP, kabızlık, sedatif). Fokal bulgu veya düşme varsa BT. [[p-he]]
@elek mid | Elektrolit/üremi
- [[a-hipona]] · [[a-hiperca]] · [[p-hipernatremi]] · [[a-aki]]
@co2 hi | Hiperkapni
- NIV; GKS düşükse entübasyon. O₂ hedefi %88–92. [[p-koah]]
@tox hi | Zehirlenme
- EKG (QRS, QTc), anyon ve ozmolal açık, parasetamol + salisilat düzeyi. [[k-toksidrom]] · [[n-antidot]]
@eeg mid | Nonkonvülsif status, Wernicke, otoimmün
- **EEG** (açıklanamayan komada %10–20 NKSE). Tiamin 500 mg 3×1 IV. MR; LP (HSV, otoimmün ensefalit). Yaşlıda deliryum: [[k-deliryum]]
! Wernicke üçlüsü (oftalmopleji, ataksi, konfüzyon) hastaların yalnız ~%15’inde tamdır: şüphede tiamin ver.
! Flumazenil karışık alımda ve kronik benzodiazepinde nöbet yapar; rutin verme.
`);

ALG('a-anemi','Anemi','hem','hemoglobin mcv retikülosit ferritin b12 hemoliz','BSG 2021 · AGA 2020 · WHO 2024',`
= Önce stabilite ve kanama, sonra retikülosit, en son MCV. Tedaviden **önce** kan al: ferritin, B12, yayma.
@1 | Acil mi?
> Aktif kanama veya şok | kan
> Hb <7 (kalp hastasında <8) veya semptomatik | tx
> Stabil | ret
@kan hi | Kanama
- [[a-ugib]] · [[p-agis]] · gizli: retroperiton, uyluk (antikoagülan)
@tx mid | Transfüzyon
- Tek ünite ver, yeniden değerlendir. Öncesinde ferritin, B12, folat, retikülosit, DAT, yayma tüpü al. [[p-transfuzyon]]
- ! Yavaş gelişen ağır anemi (Hb 3–5) + yaşlı/KY: yüklenme riski; yavaş ver ± furosemid.
> Nedene geç | ret
> Transfüzyon sonrası Hb yükselmiyor | hem
@ret | Retikülosit üretim indeksi?
- [[retik]]
? Retikülosit, kemik iliğinin soruna verdiği yanıttır: yüksekse fabrika çalışıyor, hücre kayboluyor demektir.
> ≥2–3: kayıp veya yıkım | hem
> <2: üretim yetersiz | mcv
@hem | LDH ↑, haptoglobin ↓, indirekt bilirubin ↑?
> Evet | dat
> Hayır | kay
@kay ok | Kanama veya yanıt dönemi
- Yakın kanama ya da demir/B12 tedavisine yanıt. GİS kaynağını ara.
@dat | Yayma ve DAT?
> Şistosit + trombosit düşük | tma
> DAT pozitif | aiha
> DAT negatif | digh
@tma hi | TMA: TTP say
- ADAMTS13 al, plazma değişimini başlat; trombosit verme. [[p-ttp]] · [[plasmic]]
@aiha mid | Otoimmün hemoliz
- Sıcak: prednizolon 1 mg/kg + erken rituksimab. Soğuk: ısıt, lenfoproliferatif ara. Hayati anemide uygunsuz çapraz karşılaştırma transfüzyonu engellemez. [[k-hemoliz]]
@digh mid | DAT negatif hemoliz
- G6PD (ataktan sonra yalancı normal), sferositoz, orak/talasemi, PNH (akım sitometri), Wilson, mekanik kapak, sıtma. [[k-hemoglobinopati]]
@mcv | MCV?
> <80 | mik
> 80–100 | nor
> >100 | mak
@mik | Ferritin?
> <30 (GİS açısından <45) | fe
> 30–100 + CRP yüksek, TSAT <%20 | fek
> Normal/yüksek | tal
@fe mid | Demir eksikliği
- Erkek ve postmenopozal: **üst + alt endoskopi**. tTG-IgA, H. pylori. Oral demir gün aşırı; emilim yoksa IV. [[k-anemi]] · [[ganzoni]]
@fek mid | Kronik hastalık + demir eksikliği
- IV demir; altta İBH, KBH, KY, kanser ara.
@tal ok | Talasemi taşıyıcılığı veya sideroblastik
- Eritrosit sayısı yüksek, Mentzer (MCV/eritrosit) <13. Demir eksikliği düzeldikten sonra Hb elektroforezi; **eş taraması**.
@nor mid | Normositer
- KBH, kronik hastalık, erken demir, hipotiroidi, miyelom (SPEP, hafif zincir, Ca), kemik iliği infiltrasyonu.
@mak | B12/folat ve yayma?
> B12 düşük | b12
> Normal | mds
@b12 mid | B12 eksikliği
- Nörolojik bulgu: hidroksikobalamin 1000 mcg IM gün aşırı. İlk günlerde **K⁺ izle**. Anti-İF, gastroskopi.
@mds mid | Diğer makrositoz
- Alkol, karaciğer, hipotiroidi, metotreksat/hidroksiüre/azatioprin. Sitopeni veya displazi: kemik iliği (MDS). [[k-kronik-hem]]
! İki ya da üç seri düşükse MCV’yle oyalanma: yaymaya kendin bak, blast ara.
! Demir eksikliğinin nedenini bulmadan tedaviyi tamamlanmış sayma.
`);

ALG('a-trombosit','Trombositopeni','hem','trombosit düşük ttp hit dik itp psödotrombositopeni','ASH ITP 2026 · ASH HIT 2018 · ISTH TTP 2020/2025 (tam metin okundu)',`
= Sayıdan önce nedeni ele: **TTP, HIT ve DİK** trombosit verilerek değil, tanınarak tedavi edilir.
@1 | Gerçek mi?
- Sitratlı tüp ve yayma.
> Kümelenme var | psodo
> Gerçek | acil
@psodo ok | Psödotrombositopeni
- EDTA’ya bağlı. Tedavi yok; dosyaya uyarı yaz, sonraki sayımı sitratlı tüpte yap.
@acil | Yaymada ve kliniğinde alarm var mı?
> Şistosit + LDH yüksek, INR normal | ttp
> INR/aPTT uzun, fibrinojen düşük | dik
> Son 5–14 günde heparin | hit
> Blast veya pansitopeni | los
> Gebe (≥20 hafta) | geb
> Hiçbiri | diger
@ttp hi | TTP say
- ADAMTS13 örneği → **plazma değişimi + steroid** aynı gün; kaplasizumab ve rituksimab ekle. [[p-ttp]]
@dik hi | DİK
- Sepsis, APL, malignite, obstetrik. Nedeni tedavi et; kanamada trombosit >50.000, fibrinojen >150 mg/dL. [[dic]]
- ! Promiyelosit görürsen ATRA’yı hemen başlat. [[k-losemi]]
@hit | 4T skoru?
- [[4t]]
> 0–3 | hitd
> ≥4 | hity
@hitd ok | HIT olası değil
- Antikor isteme, heparini sürdür; başka neden ara.
@hity hi | HIT kabul et
- **Tüm heparini kes (yıkama dahil)**; argatroban, bivalirudin, fondaparinuks veya DOAK. Trombosit verme, varfarini trombosit ≥150.000 olmadan başlama.
- Karaciğer yetmezliğinde argatroban dozunu düşür (0,5 mcg/kg/dk). Anti-PF4 gönder; dört ekstremite Doppler.
@los hi | Kemik iliği hastalığı
- Hematoloji aynı gün; ürat, K⁺, fosfat, fibrinojen. [[k-losemi]]
@geb hi | Gebelikte
- KB, AST/ALT, LDH, yayma: **HELLP/preeklampsi**, AFLP, TTP. >70.000 ve asemptomatik: gestasyonel. [[n-gebelik]]
@diger | Splenomegali veya kronik karaciğer hastalığı?
> Var | sir
> Yok, yeni ilaç var | ilac
> Yok | itp
@sir ok | Hipersplenizm/siroz
- Rutin trombosit verme. Elektif yüksek riskli işlemde avatrombopag/lusutrombopag. [[k-siroz]]
@ilac mid | İlaca bağlı
- Kinin, TMP-SMX, vankomisin, linezolid, pip-tazo, valproat, GPIIb/IIIa. Kes; genelde 5–10 günde düzelir.
@itp | ITP: kanama veya trombosit <20–30.000?
- HIV, HCV, HBV, ANA, TSH, H. pylori.
> Hayati kanama | itph
> Mukozal kanama veya <20–30.000 | itpt
> Asemptomatik ≥30.000 | itpi
@itph hi | Acil ITP
- IVIG 1 g/kg + metilprednizolon 1 g + trombosit transfüzyonu ± traneksamik asit.
@itpt mid | Tedavi
- Kısa steroid + ikinci ajan (TPO-RA veya rituksimab). [[k-itp]]
@itpi ok | İzlem
- Haftalık → aylık sayım; NSAİİ’den kaçın.
! HIT’te sorun kanama değil trombozdur; trombosit sayısı düşükken bile antikoagülan verilir.
! YB’de yeni trombositopeninin en sık nedeni sepsistir, ama önce heparin tarihine bak.
`);

ALG('a-hiperca','Hiperkalsemi','endo','kalsiyum yüksek pth malignite zoledronat denosumab fhh','Endocrine Society malignite hiperkalsemisi 2023 · PHPT uluslararası çalıştay 2022',`
= Düzeltilmiş Ca (veya iyonize Ca) ile doğrula. Ca >14 mg/dL veya bilinç değişikliği acildir.
@1 | Ca >14 mg/dL veya ağır semptom var mı?
- Konfüzyon, AKI, kusma, kısa QT. Düzeltilmiş Ca = Ca + 0,8 × (4 − albümin).
> Var | acil
> Yok | pth
@acil hi | Önce tedavi
- SF 200–300 mL/sa (idrar 100–150 mL/sa), kalsitonin 4 IU/kg SC 12 saatte bir (≤48 sa), **zoledronik asit 4 mg** veya denosumab. [[p-hiperca]]
- Furosemid yalnız volüm yüklenmesinde. Ca >18 veya anüri: diyaliz.
? Hiperkalsemi nefrojenik Dİ yapar; hasta günlerce su kaybeder. Sıvı hem GFH’yi hem Ca atılımını geri getirir, bifosfonat etkisi 2–4 günde başlar.
> Kanı alındı, nedene geç | pth
> Bilinen kanser var | mal
@pth | PTH?
> Yüksek veya “normal” (baskılanmamış) | php
> Baskılı (<20 pg/mL) | bas
@php | 24 saatlik idrar Ca klirens oranı?
- FECa = (idrar Ca × serum Cr) ÷ (serum Ca × idrar Cr). Lityum ve tiyazidi sorgula.
> >0,02 | phpt
> <0,01 | fhh
@phpt ok | Primer hiperparatiroidi
- Cerrahi: semptom, Ca >ÜSN + 1, T skoru ≤−2,5/vertebra kırığı, eGFR <60, taş, <50 yaş. Değilse izlem; sinakalset. [[k-kalsiyum]]
@fhh ok | Ailesel hipokalsiürik hiperkalsemi
- Ameliyat etme; akrabaları tara, CASR.
@mal mid | Kanser hiperkalsemisi
- PTHrP (skuamöz, böbrek, meme), osteolitik (meme, miyelom). Zoledronat; KBH veya yanıtsızlıkta denosumab. Medyan sağkalım aylar: hedefleri konuş. [[k-palyatif]]
@bas | İkinci tur: PTHrP, 25-OH ve 1,25-OH₂ D vitamini, SPEP?
> Protein bandı veya hafif zincir | mm
> 1,25-OH₂ D yüksek | gran
> 25-OH D >150 ng/mL | dvit
> PTHrP yüksek | mal
> Hepsi normal | dig
@mm hi | Multipl miyelom
- Böbrek için acil: sıvı, NSAİİ ve kontrasttan kaçın, hematoloji. [[k-miyelom]]
@gran mid | Granülomatöz hastalık veya lenfoma
- Sarkoidoz, TB. Prednizolon 20–40 mg (TB ve lenfomayı dışladıktan sonra). [[k-ild]]
@dvit mid | D vitamini zehirlenmesi
- Takviyeyi kes; yağ dokusunda birikir, haftalarca sürer. Steroid + sıvı.
@dig mid | Diğer
- Tirotoksikoz, adrenal yetmezlik, süt-alkali, immobilizasyon, A vitamini, tiyazid.
! Denosumab sonrası hipokalsemi ağır olabilir: D vitamini eksikliğini düzelt, KBH’de özellikle.
! Digoksin alan hastada hiperkalsemi aritmi riskini artırır.
`);

ALG('a-hbv-profilaksi','İmmünsüpresyon öncesi HBV','gastro','hbv reaktivasyon rituksimab anti-hbc entekavir kemoterapi biyolojik steroid','EASL HBV 2025 (ikincil özet) · AGA HBVr 2025 · ayrıntı k-hbv',`
= Kemoterapi, biyolojik, JAK inhibitörü veya uzun steroid öncesi **herkesten HBsAg + anti-HBc total + anti-HBs**.
@1 | HBsAg?
> Pozitif | poz
> Negatif | hbc
@poz | HBV DNA ve fibrozis: zaten tedavi gerekiyor mu?
> Evet: siroz, yüksek DNA, ALT yüksek | ted
> Hayır | prof
@ted hi | Tedavi dozu, süresiz
- Entekavir 0,5 mg, TAF 25 mg veya TDF 245 mg; immünsüpresyonu geciktirme, aynı gün başlat. [[k-hbv]]
@prof hi | Profilaksi
- Mümkünse **2–4 hafta önce, en geç aynı gün** entekavir/TAF/TDF. Bitimden sonra 6–12 ay, anti-CD20’de ≥18 ay sürdür; kestikten sonra 12 ay izle.
@hbc | Anti-HBc total?
> Negatif | asi
> Pozitif | ilac
@asi ok | Temas yok
- Anti-HBs <10 ise aşıla (immünsüpresyondan önce; yüksek doz/adjuvanlı). [[k-asi]]
@ilac | Hangi tedavi planlanıyor?
? cccDNA hepatositte ömür boyu kalır. B hücreleri tükendiğinde denetim kalkar; bu yüzden risk ilaca göre %10’un üstünden %1’in altına değişir.
- HBV DNA iste: pozitifse HBsAg(+) gibi davran.
> Anti-CD20, CAR-T, kök hücre nakli | yuk
> Anti-TNF, JAK inhibitörü, prednizolon ≥10–20 mg ≥4 hafta, antrasiklin | ort
> Metotreksat, azatioprin, kısa steroid | dus
@yuk hi | Profilaksi ver
- Entekavir veya tenofovir; bitimden ≥18 ay sonrasına dek. Anti-HBs pozitifliği güvence değildir; IVIG yalancı anti-HBc verir.
@ort mid | Profilaksi veya sıkı izlem
- İzlenebiliyorsa HBsAg + ALT ± DNA 1–3 ayda bir; izlem aksayacaksa profilaksi.
@dus ok | Rutin izlem
- ALT 3 ayda bir; yükselirse HBsAg + HBV DNA.
! Reaktivasyon: HBV DNA’nın ≥2 log artması veya HBsAg’nin yeniden pozitifleşmesi; ALT haftalar sonra yükselir.
! Lamivudin kullanma (direnç). Entekavir dozunu KrKl <50’de ayarla.
`);
