/* Acil protokoller (2): içerik dili konu kartlarıyla aynı. "# faz | başlık" bir basamak açar. */
function PRT(id,t,c,tags,ref,src){const p={id,t,c,tags,ref,L:'',S:[]};
 for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;const r=l.slice(1).trim();
  if(l[0]=='=')p.L=inl(r);else if(l[0]=='#'){const[a,b]=r.split(' | ');p.S.push([a,b,[]])}
  else p.S[p.S.length-1][2].push(inl(r))}
 PROTO.push(p)}

PRT('p-sok','Ayırt edilmemiş şok','acil','hipotansiyon kardiyojenik hipovolemik distrüktif obstrüktif rush noradrenalin','ESICM şok 2014/2025 · SSC 2026 · SCAI 2022',`
= Hipotansiyon şokun geç bulgusudur. Kapiller dolum, mental durum, idrar ve laktat birlikte bakılır; nedeni yatak başı ultrason 5 dakikada daraltır.
# 0–5 dk | Stabilize et
- Monitör, 2 geniş damar yolu, O₂, EKG, kan gazı + laktat, glukoz, çapraz karşılaştırma, kültür.
- OAB <50–55 ise nedeni beklemeden periferden **noradrenalin 0,05–0,1 mcg/kg/dk**. [[infuzyon]]
- Ölümcül hızlı nedenleri ele: tansiyon pnömotoraks, tamponad, masif PE, anafilaksi, kanama, VT/tam blok, hiperkalemi.
# 5–15 dk | Tipini bul (RUSH)
- **Hipovolemik:** VKİ kollabe, hiperdinamik kalp, batında serbest sıvı/aort → kan veya sıvı.
- **Kardiyojenik:** kötü LV, B çizgisi, dolgun VKİ, soğuk ekstremite → inotrop, reperfüzyon; büyük volümden kaçın.
- **Obstrüktif:** geniş RV (PE), perikard sıvısı (tamponad), akciğer kayması yok (pnömotoraks).
- **Distribütif:** sıcak ekstremite, geniş nabız basıncı → sepsis, anafilaksi, adrenal kriz, KC yetmezliği.
# 15–60 dk | Tedavi et, yeniden ölç
- Sıvı 250–500 mL’lik boluslarla; pasif bacak kaldırma/VTI ≥%10–15 artış yanıtlı demektir. Yanıtsızsa vazopresör, sıvı değil.
- Kardiyojenik: noradrenalin + dobutamin 2–10 mcg/kg/dk; MI’da acil anjiyo; seçilmiş STEMI şokunda mekanik destek.
- Vazopresöre yanıtsız: asidoz, hipokalsemi (iCa <1,0), **adrenal kriz** (hidrokortizon 100 mg), tiroid, gizli kanama, LVOT obstrüksiyonu (inotropu kes, sıvı + fenilefrin/β-bloker).
# Hedef | İlk 6 saat
- OAB ≥65, kapiller dolum ≤3 sn, idrar ≥0,5 mL/kg/sa, laktat düşüyor.
`);

PRT('p-tamponad','Kardiyak tamponad','kardiyo','perikardiyosentez perikard efüzyonu pulsus paradoksus beck','ESC miyokardit–perikardit 2025 · ESC 2015',`
= Klinik tanıdır: dispne, taşikardi, dolgun boyun venleri, hipotansiyon. Efüzyonun boyutu değil **toplanma hızı** belirler; malignite, TB, üremi, diseksiyon, girişim sonrası, antikoagülan.
# Hemen | Tanı
- Pulsus paradoksus >10 mmHg, düşük voltaj, elektriksel alternans. Eko: sağ atriyum sistolik, **RV diyastolik kollaps**, dilate VKİ, mitral akım >%25 solunumsal değişim.
# Köprü | Zaman kazan
- **Vazodilatör, diüretik ve β-bloker verme.** Hipovolemikse 250–500 mL kristaloid; noradrenalin köprüsü.
- **Pozitif basınçlı ventilasyon ve sedasyondan kaçın**: venöz dönüşü keser, arrest yapar. Entübasyon şartsa drenaja hazır ol.
# Kesin | Boşalt
- Eko eşliğinde perikardiyosentez, en derin cepten (apikal/subksifoid); dreni bırak, ilk 1 L’den fazlasını yavaş boşalt. INR yüksekse şoktaki hastayı bekletme.
- **Aort diseksiyonu, travma, serbest duvar rüptürü:** cerrahi; iğneyle yalnız köprü, küçük hacim.
- Gönder: hücre, protein, LDH, ADA, ARB/PCR, kültür, sitoloji.
# Sonra | İzlem
- Dren <25–50 mL/gün olunca çek; malign/tekrarlayanda perikardiyal pencere. Perikarditte kolşisin. [[k-perikardit]]
`);

PRT('p-diseksiyon','Akut aort sendromu','kardiyo','aort diseksiyonu esmolol stanford tip a tip b yırtılır ağrı','ESC periferik arter ve aort 2024 · ACC/AHA aort 2022',`
= Ani, en şiddetli anda başlayan göğüs/sırt ağrısı + nabız/KB farkı (>20 mmHg) veya nörolojik bulgu. Tip A’da mortalite ilk 48 saatte saatte ~%0,5–1.
# 0–10 dk | Şüphelen
- ADD-RS: yatkınlık (Marfan, anevrizma), ağrı tipi, muayene bulgusu. 0–1 + **D-dimer <500** çoğunda dışlar; ≥2 → doğrudan EKG senkronize **BT anjiyo**.
- EKG inferior STEMI gösterebilir (sağ koroner ostium). Diseksiyon şüphesinde antiplatelet/heparin/trombolitik verme.
# 10–30 dk | Kesme stresini düşür
- Önce ağrı: fentanil/morfin. **Önce nabız, sonra basınç:** esmolol 0,5 mg/kg → 50–200 mcg/kg/dk veya labetalol 10–20 mg IV → infüzyon; hedef **nabız <60, sistolik 100–120**.
- Nabız kontrolünden sonra nitrat/nitroprussid/nikardipin. Tek başına vazodilatör refleks taşikardi ile yırtığı ilerletir. β-bloker olmazsa diltiazem.
# Karar | Tip
- **Tip A (asendan):** acil cerrahi, KVC’yi görüntüleme masasında ara.
- **Tip B:** medikal; malperfüzyon, rüptür, dirençli ağrı/HT, hızlı genişleme → TEVAR.
# Kötüleşirse | Ara
- Tamponad, akut AY, mezenter/renal iskemi, inme, ekstremite iskemisi. Hipotansiyonda sıvı + cerrahi; β-blokeri kes.
`);

PRT('p-tasi','Taşikardi (AF dışı)','kardiyo','svt vt geniş qrs adenozin kardiyoversiyon torsades amiodaron','ESC SVT 2019 · ESC VA/SCD 2022 · ERC 2025',`
= Önce stabil mi? Hipotansiyon, bilinç değişikliği, göğüs ağrısı, akut KY → **senkronize kardiyoversiyon**. Sonra QRS dar mı geniş mi, düzenli mi?
# Anstabil | Elektrik
- Sedasyon; dar düzenli 70–120 J, geniş düzenli 120–150 J, AF 200 J; nabızsız → [[p-arrest]]. Düzensiz geniş (polimorfik): **senkronsuz** şok.
# Dar, düzenli | SVT
- Değiştirilmiş Valsalva (15 sn üfle, sonra yatır–bacak kaldır) → **adenozin 6 → 12 → 18 mg** hızlı, büyük damar, 20 mL flaş. Verme: astım atağı, pre-eksite AF. Azalt: dipiridamol, karbamazepin, santral hat (3 mg).
- Yanıtsız: diltiazem 0,25 mg/kg veya metoprolol 2,5–5 mg (HFrEF’de diltiazem verme). Dalga 2:1 flutter’ı görünür kılar.
- Sinüs taşikardisiyse ritmi değil nedeni tedavi et.
# Geniş, düzenli | VT say
- ≥35 yaş veya yapısal kalp hastalığı: ~%90+ VT. **Verapamil verme.** Prokainamid 10 mg/kg/20 dk (PROCAMIO) veya **amiodaron 150–300 mg/10–60 dk → 900 mg/24 sa**; başarısızsa kardiyoversiyon.
- VT lehine: AV dissosiasyon, füzyon/capture, tüm prekordiyal aynı yön, aVR’de ilk R.
# Geniş, düzensiz | Ayır
- **Torsades:** Mg sülfat 2 g IV 10 dk’da (arrestte bolus), K >4,5, QT uzatanı kes; tekrarlıyorsa overdrive pacing/isoproterenol (konjenital LQTS hariç). Amiodaron verme.
- **Pre-eksite AF:** AV düğüm blokeri (adenozin, diltiazem, digoksin, amiodaron IV) **verme**; kardiyoversiyon veya prokainamid.
# Sonra | Neden
- K, Mg, TSH, troponin, eko, ilaç. VT fırtınası: β-bloker (propranolol/esmolol), sedasyon, amiodaron, acil koroner/ablasyon.
`);

PRT('p-bradi','Semptomatik bradikardi ve AV blok','kardiyo','atropin pace transkutan av tam blok brash','ESC pacing 2021 · ERC 2025 · AHA 2018',`
= Tedavi edilen hız değil, **hipoperfüzyondur**: hipotansiyon, senkop, iskemi, akut KY. Mobitz II ve geniş QRS’li tam blok semptomsuz da olsa asistoli riskidir.
# 0–5 dk | İlk ilaçlar
- EKG, K, kalsiyum, glukoz, digoksin. **Atropin 0,5–1 mg IV, 3–5 dk’da bir, en çok 3 mg** (infranodal blokta etkisiz olabilir, nakilli kalpte verme).
# 5–15 dk | Yanıt yoksa
- **Transkutan pacing** (70/dk, akımı mekanik yakalamaya kadar artır; femoral nabız/SpO₂ dalgasıyla doğrula; analjezi–sedasyon) ve/veya **adrenalin 2–10 mcg/dk**, dopamin 5–20 mcg/kg/dk, isoproterenol 2–10 mcg/dk.
- Transvenöz geçici pil; kardiyolojiyi ara.
# Aynı anda | Geri döndürülebilir
- **BRASH:** bradikardi + böbrek yetmezliği + AV nodal bloker + şok + hiperkalemi → Ca glukonat, insülin–glukoz, adrenalin, sıvı, diyaliz. [[p-hiperk]]
- β-bloker/KKB: [[p-bblok]]. Digoksin: [[p-digoksin]]. İnferior MI, Lyme, hipotiroidi, hipotermi, KİBAS, endokardit apsesi.
# Karar | Kalıcı pil
- Geri döndürülebilir neden yok: Mobitz II, ileri/tam AV blok; semptomlu sinüs düğümü hastalığı. Uyku bradikardisi ve Wenckebach genelde pil gerektirmez.
`);

PRT('p-svks','Superior vena kava sendromu','onko','vcss svks malignite yüz ödemi stent','NCCN/ESMO · Yale derecelendirmesi (Yu 2008)',`
= Yüz–boyun ödemi, kollateral, öne eğilince artan dolgunluk. Neden ~%70 malign (akciğer Ca, lenfoma), giderek artan oranda kateter/pil trombozu. **Çoğu hastada doku tanısı tedaviden önce alınır.**
# Hemen | Hayati tehdit var mı
- Stridor, konfüzyon/beyin ödemi, senkop veya hipotansiyon: hava yolu, baş 45°, O₂, **acil endovasküler stent** ± tromboliz. Yatar pozisyonda sedasyon tehlikelidir.
# İlk saatler | Görüntüle
- Kontrastlı toraks BT (venöz faz). Üst ekstremiteden IV verme; alt ekstremite/karşı kol.
# Doku | Steroidden önce
- LAP, bronkoskopi/EBUS, mediasten biyopsisi; β-hCG, AFP, LDH. Steroid yalnız lenfoma/timoma veya stridorda; **lenfomada biyopsiyi yalancı negatif yapar**.
# Tedavi | Nedene göre
- KHAK, lenfoma, germ hücreli: **kemoterapi**. KHDAK: stent + RT/sistemik. Tromboz: antikoagülan; gerekmiyorsa kateteri çek (işlevselse ve gerekliyse antikoagülanla bırakılabilir).
`);

PRT('p-pnomotoraks','Pnömotoraks','gogus','tansiyon göğüs tüpü iğne dekompresyon plevra sönme','BTS 2023 · ERS/EACTS 2024',`
= **Tansiyon pnömotoraks klinik tanıdır**: hipotansiyon + tek taraflı ses kaybı + hipoksi. Film bekleme. Diğerlerinde karar boyuttan çok **semptom ve stabiliteyle** verilir.
# Tansiyon | Dekompresyon
- O₂; 14G uzun kanül, **4–5. İKA ön/orta aksiller hat** veya 2. İKA midklaviküler → hemen göğüs tüpü. Arrestte parmak torakostomi.
# Stabil | Primer spontan
- Az semptomlu: boyuttan bağımsız **konservatif izlem**, 2–4 günde kontrol. Semptomlu: iğne aspirasyonu, ayaktan ambulatuvar cihaz veya ince tüp.
# Stabil | Sekonder (KOAH, İAH)
- Yatır. Çoğunda ince tüp (8–14F); 1–2 cm ve az semptomluda aspirasyon. O₂’yi KOAH’ta 88–92 hedefle.
# İzlem | Tüp
- Baloncuklanan tüpü **klemple**me. Kaçak 48 saatte (sekonderde) / 3–5 günde sürerse göğüs cerrahisi. Re-ekspansiyon ödemi: ilk anda yüksek emme uygulama.
- Uçuş: tam düzelmeden ≥1 hafta sonra. Dalış: kesin cerrahi olmadan kalıcı yasak. Sigara.
# Cerrahi | VATS
- 2. ipsilateral, 1. kontralateral, bilateral, hemopnömotoraks, riskli meslek.
`);

PRT('p-hemoptizi','Masif (hayatı tehdit eden) hemoptizi','gogus','bronşiyal arter embolizasyonu kan tükürme traneksamik asit','CHEST 2020 · ERS/BTS · CIRSE 2022',`
= Öldüren kan kaybı değil **asfiksidir** (anatomik ölü boşluk ~150 mL). Hacimden bağımsız: solunum veya dolaşım bozuluyorsa masiftir.
# 0–10 dk | Hava yolu
- **Kanayan taraf altta** yatır, O₂, emme, 2 damar yolu, çapraz. Entübasyon gerekirse **≥8 no tüp**; kanama soldaysa sağ ana bronşa, sağdaysa sol ana bronşa ilerlet veya bronş blokeri.
# 10–30 dk | Kanamayı azalt
- **Traneksamik asit 500 mg nebül 8 sa** ve/veya 1 g IV; antikoagülanı geri döndür [[p-reversal]], trombosit >50.000. Üremide desmopressin 0,3 mcg/kg. Öksürük kes (düşük doz kodein), hipertansiyonu kontrol et.
# 30–120 dk | Yeri bul
- Stabil: **BT anjiyo** (bronşiyal arter + pulmoner). Anstabil: bronkoskopi (soğuk SF, adrenalin 1:20.000, balon).
- Kesin: **bronşiyal arter embolizasyonu** (erken başarı %80–90). Cerrahi: embolizasyon başarısız, aspergilloma, travma.
# Neden | Ara
- Bronşektazi, TB, aspergilloma, kanser, PE, mitral darlık. **Diffüz alveoler hemoraji:** Hb düşüşü, yaygın infiltrat, AKI → ANCA/anti-GBM, steroid; embolizasyon işe yaramaz. [[k-vaskulit]]
- Behçet + pulmoner anevrizma: antikoagülan verme. [[k-ffa-behcet]]
- TB olasılığında izolasyon.
`);

PRT('p-entubasyon','Hızlı ardışık entübasyon (RSI)','acil','rsi ketamin rokuronyum süksinilkolin etomidat zor hava yolu preoksijenasyon','DAS 2015/2025 · SCCM RSI 2023 · ESICM',`
= Kritik hastayı entübasyon değil, **entübasyon sırasındaki hipotansiyon ve hipoksi** öldürür. Önce resüsite et, sonra uyut. Yardım çağır; ikinci deneyen kişi belli olsun.
# Hazırlık | 5 dakika
- Baş yukarı 20–30°, **preoksijenasyon 3–5 dk** (NRM + nazal 15 L; hipoksikse NIV/HFNC), nazal O₂ işlem boyunca kalsın. Emme, video laringoskop, buji, supraglottik, cerrahi hava yolu seti, **dalga kapnografi**.
- Şok: 250–500 mL sıvı (uygunsa), noradrenalin takılı ve akıyor; **itme dozu** fenilefrin 50–100 mcg veya adrenalin 10–20 mcg hazır.
- Özel risk: ağır asidoz (salisilat, DKA: dakika ventilasyonunu düşürme), RV yetmezliği/PE, tamponad.
# İndüksiyon | Birini seç
- **Ketamin 1–2 mg/kg** (şokta 0,5–1), etomidat 0,2–0,3 mg/kg (şokta 0,15), propofol 1–2 mg/kg (stabil; şokta 0,25–0,5).
# Gevşetici | Dozu kısma
- **Rokuronyum 1,2 mg/kg** (şokta 1,2–1,6) veya süksinilkolin 1–1,5 mg/kg.
- Süksinilkolin verme: K yüksek, >48–72 sa yanık/denervasyon/immobilizasyon, rabdomiyoliz, malign hipertermi, nöromüsküler hastalık. Geri dönüş: sugammadeks 16 mg/kg.
# Deneme | En çok 2–3
- Her deneme ≤30 sn, SpO₂ <%93’te dur ve maske ventile et. Başarısız → supraglottik. **Entübe edemiyor, ventile edemiyor → ön boyun cerrahi hava yolu**, gecikme.
# Sonra | İlk 10 dk
- ETCO₂ dalgası, tüp 21 (K)–23 (E) cm, film, kaf 20–30 cmH₂O, **analgosedasyonu hemen başlat**, VT 6–8 mL/kg. Hipotansiyon: oto-PEEP, pnömotoraks, hipovolemi, ilaç. [[k-ventilasyon]]
`);

PRT('p-inme','Akut iskemik inme ve kanama','noro','tenekteplaz alteplaz trombektomi nihss hemorajik inme ich','AHA/ASA iskemik inme 2026 · ESO · AHA/ASA ICH 2022 · INTERACT4',`
= **Son iyi görüldüğü saat** + glukoz + kontrastsız BT + BT anjiyo. Her dakika yaklaşık 1,9 milyon nöron. Hastane içi inmede de aynı kod çalışır: inme ekibini ara.
# 0–25 dk | Ayır
- ABC, glukoz (<60 düzelt), NIHSS, KB, antikoagülan zamanı, EKG; BT’yi kan sonucu bekletmesin (antikoagülan kullanımı/koagülopati yoksa).
# ≤4,5 saat | Tromboliz
- **Tenekteplaz 0,25 mg/kg (maks 25 mg) tek bolus** veya alteplaz 0,9 mg/kg (maks 90; %10 bolus, kalan 60 dk).
- KB öncesi **<185/110**, sonrası 24 sa <180/105 (labetalol 10–20 mg, nikardipin 5–15 mg/sa). Uyanma inmesi/4,5–24 sa: perfüzyon veya DWI–FLAIR uyumsuzluğu ile seçilmiş.
- Yapma: kafa içi kanama, son 48 saatte terapötik DOAK (genel kural), INR >1,7, trombosit <100.000, yakın büyük cerrahi/kafa travması, aktif kanama, endokardit, diseksiyon.
# ≤24 saat | Trombektomi
- Büyük damar tıkanıklığı (ICA, M1, baziler); tromboliz bekletmeden. Geniş çekirdekte de seçilmiş hastada yararlı.
# Reperfüzyon yok | Destek
- KB ≤220/120’ye kadar bırak; aspirin 160–300 mg ≤24–48 sa (tromboliz sonrası 24 sa bekle). **Minör inme (NIHSS ≤3)/yüksek riskli TİA: aspirin + klopidogrel 21 gün.** Yutma testi olmadan ağızdan verme; glukoz 140–180; ateşi düşür.
- AF: küçük inmede ≤48 sa, orta 3–5. gün, büyük 6–7. gün DOAK (ELAN çizgisi).
# Kanama | ICH
- Sistolik **130–150** (hedef 140) ilk 1–2 saatte, düzgün; <130’a düşürme. Antikoagülanı döndür [[p-reversal]]. Serebellar >3 cm, hidrosefali: nöroşirürji. Trombosit transfüzyonu antiplatelet kullanımında rutin değil.
`);

PRT('p-menenjit','Akut bakteriyel menenjit ve ensefalit','enf','bos lomber ponksiyon seftriakson deksametazon listeria asiklovir','ESCMID 2016 · IDSA 2004/2017 · NICE NG240 (2024)',`
= Ateş, baş ağrısı, ense sertliği, bilinç değişikliği: ikisi varsa düşün. **Antibiyotik ≤1 saat**; LP gecikecekse önce kan kültürü + antibiyotik + deksametazon.
# 0–60 dk | Sırayla
- Kan kültürü → **deksametazon 10 mg IV** (antibiyotikten önce/birlikte, 6 sa × 4 gün; pnömokok dışıysa kes) → antibiyotik.
- **Seftriakson 2 g 12 sa + vankomisin 15–20 mg/kg 8–12 sa**; ≥50 yaş, alkol, gebelik, immünsüpresyon: **+ ampisilin 2 g 4 sa** (Listeria). Nörocerrahi/nozokomiyal: vankomisin + meropenem 2 g 8 sa.
- Ensefalit bulgusu (davranış, afazi, nöbet): **+ asiklovir 10 mg/kg 8 sa**.
# LP öncesi BT | Yalnız gerekliyse
- Fokal bulgu, yeni nöbet, papilödem, GKS ≤10–12, ağır immünsüpresyon. LP yapma: trombosit <40–50.000, INR >1,5, ponksiyon yeri enfekte, şok.
# BOS | Oku
- Bakteriyel: >1.000 hücre, PNL, glukoz oranı <0,4, protein >100, laktat >3,5 mmol/L. Viral: lenfosit, glukoz normal. TB/kriptokok: lenfosit, **glukoz düşük**, protein yüksek. HSV: eritrosit, PCR.
# Sonra | Süre ve temas
- Meningokok 7, pnömokok 10–14, Listeria ≥21 gün. Meningokok: 24 sa damlacık izolasyonu, yakın temaslıya siprofloksasin 500 mg tek doz; **bildirim**. İşitme testi.
- HSV: 14–21 gün; ilk PCR erken negatifse 3–7 günde tekrarla.
`);

PRT('p-nsti','Nekrotizan yumuşak doku enfeksiyonu','enf','nekrotizan fasiit fournier lrinec klindamisin gaz gangreni selülit','WSES/SIS-E 2018–2022 · IDSA 2014',`
= **Görünümle orantısız ağrı**, hızla yayılma, bül, krepitasyon, anestezi, sistemik toksisite. Cerrahi tanıdır ve tedavidir: görüntüleme için ameliyatı bekletme.
# 0–60 dk | Aynı anda
- Cerrahi konsültasyon + resüsitasyon + kan kültürü + **meropenem 1 g 8 sa veya pip-tazo 4,5 g 6 sa + vankomisin/linezolid + klindamisin 900 mg 8 sa**. Linezolid kullanılıyorsa klindamisin eklemek gerekmeyebilir.
- LRINEC düşük olsa da **dışlamaz**. BT’de gaz/fasya sıvısı destekler, yokluğu dışlamaz.
# ≤6–12 saat | Debridman
- Geniş debridman, 12–24 saatte yeniden bak; doku kültürü.
# Etken | Hedefe yönelik
- A grubu streptokok: penisilin G + klindamisin; toksik şokta IVIG düşün. Clostridium: aynısı. **Deniz suyu + siroz: Vibrio** → doksisiklin + seftazidim. Tatlı su: Aeromonas.
# Diğerleri | Karıştırma
- Selülit: sınır çiz, bacağı yükselt; streptokok için sefazolin 2 g 8 sa/oral sefaleksin 5 gün. **İki taraflı “selülit” genellikle staz dermatitidir.** DVT’yi dışla. Diyabetik ayak: kemik probu, grafi, ABI.
`);

PRT('p-kolanjit','Akut kolanjit ve kolesistit','gastro','ercp tokyo charcot reynolds safra taşı biliyer sepsis','Tokyo 2018 · ESGE 2019 · EASL 2016',`
= Ateş + sarılık + sağ üst kadran ağrısı (tam triad ~%50). İnflamasyon + kolestaz + dilatasyon/taş = kolanjit. Antibiyotik zaman kazandırır, **drenaj iyileştirir**.
# 0–1 saat | Başlat
- Kültür, laktat, INR, US → MRKP/EUS. Seftriakson 2 g + metronidazol veya pip-tazo 4,5 g 6–8 sa; sağlık bakımı/stent/ESBL riski: meropenem. Enterokok: biliyer stent/nakil/şokta ekle.
# Şiddet | Drenaj zamanı
- **III (organ yetmezliği): ≤12 saat, resüsitasyonla birlikte.** II (lökosit >12 veya <4, ateş ≥39, ≥75 yaş, bilirubin ≥5, albümin düşük): 24–48 sa. I: antibiyotiğe yanıt yoksa veya elektif.
- **ERCP**; olmazsa PTK, EUS drenaj. Koagülopatide sfinkterotomisiz stent.
# Süre | Kısa
- Drenajdan sonra 4–7 gün (Gram-pozitif bakteriyemide ≥14). Aynı yatışta kolesistektomi planla.
# Kolesistit | Ayır
- Murphy, duvar >4 mm, sıvı. Antibiyotik + **erken laparoskopik kolesistektomi** (≤72 sa, en geç 7–10 gün). Cerrahiye uygun değilse perkütan/EUS drenaj. Taşsız kolesistit: YB, TPN; eşik düşük tut.
- Kolanjit + pankreatit: [[p-pankreatit]]. Mirizzi, PSK, IgG4, parazit (Fasciola, kist hidatik) ve malignite düşün.
`);

PRT('p-agis','Alt GİS kanama','gastro','hematokezya divertikül oakland kolonoskopi anjiyo iskemik kolit','ACG 2023 · ESGE 2021 · BSG 2019',`
= Hematokezya + şok: **%10–15’i üst GİS’tir**, önce BT anjiyo/üst endoskopi. Çoğu divertikül kanaması kendiliğinden durur.
# 0–30 dk | Ayır
- Şok indeksi (nabız/sistolik) >1, rektal tuşe, hemogram, INR, çapraz. Hb eşiği 7 (KVH 8). Oakland ≤8: ayaktan düşünülebilir.
# Anstabil | Görüntüle
- **BT anjiyo** → ekstravazasyon varsa 60–90 dk içinde embolizasyon. Negatifse üst endoskopi. Cerrahi son çare.
# Stabil | Kolonoskopi
- Yeterli hazırlıkla (4–6 L PEG) **yatış içinde**; acil (<24 sa) kolonoskopi sonuçları iyileştirmez. Klips, bant.
# İlaç | Karar
- İkincil koruma aspirinini kesme/en geç hemostazdan sonra başlat; birincil koruma aspirin ve **NSAİİ’yi kalıcı kes**. DOAK’ı ertele, 7 gün civarı başlat. Ciddi kanamada [[p-reversal]].
# Neden | İpucu
- Ağrısız bol: divertikül, anjiyodisplazi. Kramp + sonra kan: **iskemik kolit** (splenik fleksura; izole sağ kolon → mezenter BT anjiyo). Ateş–ishal: enfeksiyöz/İBH. RT öyküsü: proktit. Polipektomi sonrası ≤14 gün. Siroz: rektal varis.
`);

PRT('p-alf','Akut karaciğer yetmezliği','gastro','alf king’s college ensefalopati beyin ödemi asetilsistein nakil hepatit','EASL ALF 2017 · ACG 2023 · AASLD',`
= Önceden karaciğer hastalığı yokken **INR ≥1,5 + ensefalopati** (<26 hafta). Ensefalopati olmadan INR ≥1,5 = akut karaciğer hasarı, hızla döner. **Aynı gün nakil merkezini ara.**
# İlk saat | Tanı ve destek
- Neden: parasetamol düzeyi, ilaç/bitkisel, HAV–HBV–HEV–HSV, otoimmün, **Wilson** (ALP/bil <4, Coombs(−) hemoliz), Budd–Chiari, iskemik, mantar, gebelik (HELLP, AFLP), HLH.
- Saatlik glukoz (**hipoglisemi**: D10/D20), laktat, NH₃, arter gazı, fosfor, fibrinojen, kültür. [[alf]]
# Hemen | N-asetilsistein
- **Nedeni ne olursa olsun başla**: 150 mg/kg/1 sa → 50 mg/kg/4 sa → 100 mg/kg/16 sa; sürdür. Parasetamol: [[p-parasetamol]].
# Nedene özgü | Gecikme
- HBV: tenofovir/entekavir. HSV: asiklovir. Otoimmün: prednizolon denemesi (MELD >40’ta yok). Amanita: silibinin 20 mg/kg/gün veya penisilin G. Wilson, Budd–Chiari: nakil/TIPS. Gebelik: doğum.
# YB | Beyin ve böbrek
- Evre 3–4: entübe et, baş 30°, **Na 145–150**, normokapni; herniasyonda mannitol 0,5 g/kg veya hipertonik NaCl. NH₃ >150 → erken **SRRT**. Laktüloz rutin değil. Noradrenalin.
- INR’yi **kanama/girişim yokken TDP ile düzeltme**: prognoz göstergesini siler. Vitamin K 10 mg. PPİ. Enfeksiyona düşük eşik.
`);

PRT('p-aguk','Alkolik ketoasidoz','noro','aka alkol ketoasidoz tiamin dekstroz anyon açığı','McGuire LC, et al. Emerg Med J 2006 · Goldfrank 2022',`
= Alkol alıp kesen, kusan, aç kalan hastada yüksek anyon açığı + **glukoz düşük/normal**. Keton çubuğu β-hidroksibutiratı görmediği için negatif olabilir.
# İlk 15 dk | Sıra önemli
- Glukoz, kan gazı, laktat, β-OHB, Mg, P, K, lipaz, ozmolalite, etanol.
- **Tiamin 200–500 mg IV → sonra %5–10 dekstroz + SF** (150–250 mL/sa). Hipoglisemide glukozu geciktirme, tiamini aynı anda ver.
# 1–12 saat | Düzelt
- İnsülin gerekmez (glukoz >250 değilse). K >4, Mg ≥2, P izle (refeeding). Bikarbonat yalnız pH <7,0.
- Anyon açığı genelde 12–24 saatte kapanır; kapanmıyorsa başka neden.
# Dışla | Mutlaka
- Metanol/etilen glikol ([[osm]], [[p-toksik-alkol]]), DKA, sepsis, pankreatit, salisilat, GİS kanama, metformin.
- Yoksunluk ve Wernicke: [[p-alkol]].
`);

PRT('p-toksik-alkol','Metanol ve etilen glikol','noro','sahte içki metanol fomepizol etanol hemodiyaliz körlük ozmolar açık','EXTRIP 2015/2023 · AACT · Goldfrank 2022',`
= Sahte içki, kolonya, antifriz, cam suyu. **Erken: ozmolar açık yüksek, anyon açığı normal. Geç: tersi.** Görme bulanıklığı (“kar fırtınası”) metanol; flank ağrı, oksalat kristali, AKI etilen glikol. Düzey beklenmez.
# 0–30 dk | ADH’yi durdur
- **Fomepizol 15 mg/kg yükleme → 10 mg/kg 12 sa × 4 → 15 mg/kg**; diyalizde 4 saatte bir.
- Yoksa **etanol**: %10 IV 8–10 mL/kg yükleme, 1–2 mL/kg/sa (kronik alkolikte ~1,5–2 mL, diyalizde 2–3 mL/kg/sa) veya oral %20; hedef 100–150 mg/dL, 1–2 saatte bir düzey ve glukoz.
# Aynı anda | Asidoz ve kofaktör
- pH <7,30: **NaHCO₃ 1–2 mEq/kg**, hedef pH ≥7,35 (format retinaya daha az geçer).
- Metanol: **folinik asit 1 mg/kg (≤50 mg) IV 4–6 sa**. Etilen glikol: tiamin 100 mg + piridoksin 50–100 mg.
# Diyaliz | Nefrolojiyi erken ara
- Görme/nörolojik bulgu, koma, nöbet; pH ≤7,15 veya anyon açığı >24; AKI; metanol >50 mg/dL (fomepizol ile >70; antidot yoksa >20). İntermitan HD > SRRT.
- Son: asidoz düzelmiş ve metanol/EG <20 mg/dL. Sonra yeniden yükselme izle.
# Unutma | Salgın
- Aynı içkiyi içenleri çağır; adli ve halk sağlığı bildirimi. BT/MR putamen nekrozu kötü prognozdur.
`);

PRT('p-op','Organofosfat/karbamat zehirlenmesi','noro','kolinerjik kriz atropin pralidoksim insektisit tarım ilacı','WHO · Eddleston M, Lancet 2008 · Goldfrank 2022',`
= **DUMBELS** + miyozis + bronkore + fasikülasyon. Öldüren: bronkore, bronkospazm, solunum felci. Atropinin sonu **kuru akciğerdir**, nabız veya pupil değil.
# 0–10 dk | Korun ve arındır
- Eldiven (nitril), önlük; giysiyi çıkar, cilt–saç yıka. O₂, emme; entübasyonda **süksinilkolin verme** (uzar).
# Atropin | İkiye katla
- **1–3 mg IV; 5 dk’da bir iki katına çıkar**, akciğerler temiz + nabız >80 + sistolik >80 olana dek. Sonra toplam dozun %10–20’si/saat infüzyon.
- Toksisite: ateş, ajitasyon, ileus → infüzyonu 30–60 dk durdur, %20 azalt.
# Oksim ve BZD | Ekle
- **Pralidoksim 30 mg/kg (1–2 g) 15–30 dk’da → 8 mg/kg/sa**; erken (“yaşlanma”dan önce), atropinle birlikte. Kanıt çelişkilidir; karbamatta çoğunlukla gerekmez.
- Nöbet/ajitasyon: diazepam 10 mg.
# 24–96 saat | Ara sendrom
- Boyun fleksiyonu güçsüzlüğü, proksimal kas ve solunum yetmezliği: kolinerjik bulgu düzelse de **72–96 saat izle**. 1–3 haftada gecikmiş nöropati.
- Asemptomatik maruziyette ≥12–24 saat gözlem; eritrosit kolinesterazı şiddeti, psödokolinesteraz maruziyeti gösterir.
`);

PRT('p-co','Karbonmonoksit ve siyanür','noro','co zehirlenmesi hiperbarik karboksihemoglobin soba şofben hidroksikobalamin yangın','UHMS 2023 · ACEP 2017/2025 · Türkiye HBO ölçütleri',`
= Kışın baş ağrısı, bulantı, senkop; **aynı evde birden çok kişi**. SpO₂ yalancı normaldir; **ko-oksimetre** ile COHb (sigara içende ≤%10 olabilir).
# Hemen | %100 oksijen
- Rezervuarlı maske/HFNC/entübe FiO₂ 1,0, semptom geçip COHb <%3–5 olana dek (yarı ömür: oda havası ~5 sa, %100 O₂ ~75 dk, HBO ~20 dk).
- Kan gazı + laktat, troponin, **EKG**, CK, gebelik testi, glukoz.
# HBO | 24 saat içinde, ideal ≤6
- Bilinç kaybı, nörolojik bulgu/GKS düşük, kardiyak iskemi, ağır asidoz, COHb >%25; **gebede >%15–20** veya fetal distres. Merkezi 112 ile ayarla; transport stabilse.
# Yangın | Siyanürü ekle
- İs, koma, hipotansiyon, **laktat ≥8–10**: **hidroksikobalamin 5 g IV 15 dk** (tekrar 5 g). Yoksa sodyum tiyosülfat 12,5 g. İnhalasyon yaralanmasında nitrit verme (methemoglobin). İdrar/cilt kırmızı olur, laboratuvar bozulur: kanı önce al.
- Hava yolu yanığı: erken entübasyon.
# Taburcu | Uyar
- 2–40 gün sonra **gecikmiş nörolojik sendrom** (bellek, kişilik, parkinsonizm): kontrol planla. Kaynak giderilmeden eve gönderme.
`);

PRT('p-digoksin','Digoksin zehirlenmesi','kardiyo','dijital fab bidirectional vt digibind hiperkalemi','AHA toksikoloji 2023 · Goldfrank 2022 · EXTRIP',`
= Bulantı, görme (sarı–yeşil), konfüzyon + **AV blok ile artmış otomatisite** birlikte. Kronikte düzey yalnız hafif yüksek olabilir; AKI ve hipokalemi/hipomagnezemi tetikler. Düzeyi son dozdan ≥6 saat sonra al.
# 0–15 dk | Risk
- Sürekli EKG, K, Mg, kreatinin. Akut alımda ≤2 sa aktif kömür. **Akutta K >5–5,5 kötü prognoz** ve Fab göstergesidir.
# Fab | Endikasyon
- Hayatı tehdit eden aritmi, tam blok/atropine yanıtsız bradikardi, akutta K >5–5,5, erişkinde alım >10 mg, düzey >15 ng/mL (herhangi) veya >10 (6. saat), uç organ hipoperfüzyonu.
- Flakon ≈ **düzey (ng/mL) × kg / 100** (kronik; çoğu kez 2–4 flakon yeter). Ampirik: akut 10–20, kronik 3–6. Flakon içeriği ürüne göre değişir.
# Fab yoksa | Köprü
- Atropin 0,5–1 mg; VT’de lidokain 1–1,5 mg/kg veya fenitoin; Mg 2 g. Pil yalnız şart ise; **kardiyoversiyon** en düşük enerjiyle, son çare.
- Kronik hipokalemide K’yi düzelt (4–5). Fab sonrası K düşer: izle.
# Yanlış bilinen | Notlar
- Kalsiyum hiperkalemide rutin değil, ama “taş kalp” kanıtı zayıf; yaşamı tehdit eden hiperkalemi tablosunda digoksin kesin değilse esirgeme. Diyaliz digoksini uzaklaştırmaz. Fab sonrası toplam digoksin düzeyi anlamsızdır.
`);

PRT('p-bblok','β-bloker ve kalsiyum kanal blokeri zehirlenmesi','kardiyo','ccb verapamil amlodipin yüksek doz insülin glukagon lipid','AHA toksikoloji 2023 · St-Onge M, et al. Crit Care Med 2017 (doi 10.1097/CCM.0000000000002087; KKB dozları karşılaştırıldı)',`
= Bradikardi + hipotansiyon. **Glukoz yüksek → KKB; normal/düşük → β-bloker.** Amlodipin vazodilatasyon, verapamil/diltiazem pompa ve ileti bozukluğu yapar. Başlangıçtaki iyi görünüm yanıltır (yavaş salınım).
# 0–30 dk | Aynı anda
- Aktif kömür ≤1–2 sa, yavaş salınımlıda barsak yıkama (hemodinami stabilse). Sıvı 500–1000 mL, aşırıya kaçma.
- Atropin 0,5–1 mg; **kalsiyum glukonat %10 30–60 mL** (veya CaCl₂ 10–20 mL santral), 10–20 dk’da tekrar. **Noradrenalin/adrenalin erken.**
- β-bloker: glukagon 2–10 mg IV → 1–15 mg/sa (kusma; stok sınırlı).
# 30–60 dk | Yüksek doz insülin
- **1 Ü/kg bolus → 1 Ü/kg/sa, 15–30 dk’da artır, 10 Ü/kg/sa’e kadar**; glukoz <250 ise D50 50 mL, sonra 0,5 g/kg/sa (santral D20–50). Glukoz 15–30 dk, K 1 saatte; K 2,8–3,2 üzerinde tut.
- Etki 15–60 dk’da başlar: vazopresörle köprüle.
# Dirençli | Kurtarma
- Pacing (yakalama zayıf), metilen mavisi 1–2 mg/kg (vazoplejide), **VA-ECMO erken konuş**, lipid %20 1,5 mL/kg (arrestte/son çare).
# Özel | Ajan
- **Propranolol**: QRS genişler, nöbet → bikarbonat. **Sotalol**: QT → Mg, pacing; diyaliz edilebilir (atenolol da). Yavaş salınımlı alımda ≥24 sa monitör.
`);

PRT('p-rabdo','Rabdomiyoliz','nefro','ck miyoglobin ezilme kompartman sıvı aki hiperkalemi','Bosch X, NEJM 2009 · Scharman EJ 2013 · ISN Renal Disaster · EAST 2022',`
= CK >5× ÜSN (≥1.000), koyu idrar: **dipstick kan (+), eritrosit yok**. AKI riski CK >5.000’de belirgin; en hızlı öldüren hiperkalemidir.
# 0–1 saat | Hiperkalemi ve sıvı
- EKG, K, Ca, P, ürat, kreatinin, pH, CK, INR. Hiperkalemi: [[p-hiperk]].
- **SF/dengeli kristaloid 1–1,5 L/sa ilk saat(ler) → 200–500 mL/sa; idrar 200–300 mL/sa** (2–3 mL/kg/sa). Yaşlı/KY/anürikte azalt, her 4–6 saatte yük değerlendir.
- Bikarbonat: yalnız pH <7,1–7,2 veya ağır asidoz; rutin alkalinizasyon ve mannitol üstün değil.
# Kalsiyum | Dokunma
- Hipokalsemiyi yalnız **semptom, EKG bulgusu veya hiperkalemi** varsa düzelt: Ca kasta birikir, iyileşmede rebound hiperkalsemi yapar.
# Kompartman | Ara
- Gergin, pasif germeyle ağrı, parestezi: delta basınç (diyastolik − kompartman) <30 → fasyotomi. Nabız geç kaybolur.
# Neden | Kes
- İmmobilizasyon, nöbet, egzersiz, ezilme, **statin + klaritromisin/azol**, kokain, NMS/MH, hipokalemi, hipofosfatemi, hipotiroidi, influenza. Tekrarlıyorsa metabolik miyopati (McArdle, CPT2).
# İzlem | Bitir
- CK <1.000–5.000 ve düşüyorsa sıvıyı kes. Diyaliz: dirençli K, asidoz, yük.
- **Deprem/ezilme:** sıvıya enkaz altında, kurtarmadan önce 1 L/sa ile başla; K içeren sıvı verme.
`);

PRT('p-hipokalsemi','Akut hipokalsemi','endo','tetani chvostek trousseau kalsiyum glukonat tiroidektomi sonrası hipoparatiroidi','ESE 2015 · İkinci Uluslararası Hipoparatiroidi 2022 · Cooper MS, BMJ 2008',`
= Parestezi, kramp, laringospazm, nöbet, **QTc uzaması**. İyonize Ca <1,1 mmol/L (düzeltilmiş <8,5 mg/dL); tedavi kararı **semptom/EKG** veya düzeltilmiş <7,5 mg/dL.
# 0–20 dk | Semptomlu
- **Ca glukonat %10 10–20 mL (1–2 g), 50–100 mL %5D içinde 10–20 dk**, monitörle. Gerekirse tekrar. Digoksinde yavaş.
- Hızlı puşe asistoli yapar; fosfat ve bikarbonatla aynı hattan verme.
# Sonra | İnfüzyon
- 100 mL %10 Ca glukonat + 900 mL SF/%5D → **50–100 mL/sa** (≈0,5–1 mg/kg/sa elementer); iCa 1–4 saatte bir.
- **Mg <1,6 ise önce/eşzamanlı Mg sülfat 2 g IV**: düzelmeden Ca düzelmez.
# Aynı gün | Oral ve neden
- Elementer Ca 1–2 g 3×1 + **kalsitriol 0,25–0,5 mcg 2×1**. PTH, 25-OH D, P, Mg, kreatinin, ALP (tedaviden önce kan al).
- PTH düşük: cerrahi sonrası, otoimmün, Mg. PTH yüksek: D eksikliği, KBH, pankreatit, TLS/rabdomiyoliz, denosumab (KBH’de ağır), psödohipopara.
# Özel | Durumlar
- **Aç kemik:** Ca ↓ P ↓ ALP ↑, günler sürer. Masif transfüzyon/sitrat: CaCl₂. Fosfor çok yüksekse Ca yerine diyaliz düşün. Hipopara hedefi: alt-normal Ca; idrar Ca’sını izle. [[k-kalsiyum]]
`);

PRT('p-hipernatremi','Hipernatremi ve diabetes insipidus','nefro','serbest su açığı desmopressin arginin vazopressin eksikliği poliüri','Adrogué HJ, NEJM 2000 · Lindner · Christ-Crain M 2019–2024',`
= Hemen her zaman **su açığıdır**: susuzluğunu söyleyemeyen veya suya ulaşamayan hasta. Şok varsa önce SF, sonra serbest su. Planla: [[sodyum]].
# 1. adım | Volüm
- Hipotansif: SF/dengeli 500–1000 mL bolus. Ardından serbest su.
# 2. adım | Serbest su
- Açık = TVS × (Na/140 − 1); TVS 0,6 (erkek), 0,5 (kadın/yaşlı erkek), 0,45 (yaşlı kadın) × kg. **+ günlük kayıp** (duyumsuz ~0,5–1 L + idrar/ishal).
- **Enteral su** tercih; olmazsa %5D (glukoz izle) veya %0,45 NaCl.
# Hız | Süreye göre
- Akut (<24–48 sa; tuz yükü, DI): saatte 1–2 mmol/L. Kronik/bilinmiyor: **~10–12 mmol/L/gün**. 4–6 saatte bir Na. Erişkinde daha hızlı düzeltmenin zararı gözlemsel verilerde gösterilemedi; yetersiz düzeltme mortaliteyle ilişkili.
# Poliüri | >3 L/gün
- İdrar ozm <300: **AVP eksikliği (santral) veya direnci (nefrojenik: lityum, hiperkalsemi, hipokalemi)**. Ayrım: hipertonik/arginin uyarılı kopeptin veya desmopressin yanıtı.
- Santral: **desmopressin 1–2 mcg SC/IV** (12 saatte bir, ihtiyaca göre) — sonra serbest suyu azalt: hiponatremi riski. Nefrojenik: nedeni kes, tiyazid, düşük tuz, amilorid (lityum).
- İdrar ozm >600–800: ozmotik/ekstrarenal kayıp.
# Unutma | Adı değişti
- “Diabetes insipidus” artık **AVP-D/AVP-R**. Yatan AVP-D hastasında **desmopressin asla atlanmaz** ve su serbest olmalıdır.
`);

PRT('p-hipofosfat','Hipofosfatemi ve hipermagnezemi','nefro','fosfor replasman refeeding magnezyum kas güçsüzlüğü','ASPEN 2020 · Geerse DA, Crit Care 2010',`
= Fosfor <1 mg/dL: solunum kası güçsüzlüğü, kalp yetmezliği, hemoliz, rabdomiyoliz, ensefalopati. En sık: refeeding, DKA tedavisi, SRRT, alkol, **IV demir (ferrik karboksimaltoz, FGF23)**.
# Değerlendir | Neden
- FEPO₄ >%5 = renal kayıp (hiperparatiroidi, FGF23, Fanconi); <%5 = kayma/alım.
# Hafif | 2–2,5
- Diyet, oral fosfat 1–2 g/gün bölünmüş (ishal).
# Orta–ağır | IV fosfat
- 1–2 mg/dL: **0,16–0,32 mmol/kg; <1 mg/dL: 0,32–0,64 mmol/kg, 6 saatte** (serviste en çok ~7 mmol/sa; YB’da monitörle 15). K <4 ise K-fosfat, değilse Na-fosfat.
- **K yükünü hesapla**: 1 mmol K-fosfat ≈ 1,5 mEq K. eGFR <30’da dozu yarıla. Ca ile aynı hat yok; hiperkalsemide IV verme.
- 2–4 saat sonra P, Ca, K, Mg.
# Hipermagnezemi | AKI + Mg içeren laksatif/antasit
- >4–5 mg/dL refleks kaybı, >8–10 solunum felci ve blok. **Ca glukonat 1–2 g IV**, Mg’yi kes, sıvı + furosemid, **diyaliz**.
`);

PRT('p-ttp','TTP ve trombotik mikroanjiyopati','hem','adamts13 plazmaferez kaplasizumab rituksimab hüs şistosit eculizumab','ISTH TTP 2020 + 2025 güncellemesi (doi 10.1016/j.jtha.2025.06.002; iTTP önerileri karşılaştırıldı) · KDIGO kompleman 2017–2025',`
= Trombositopeni + MAHA (şistosit, LDH ↑, haptoglobin ↓, Coombs −) başka açıklama yoksa **TTP say, 4–8 saat içinde plazma değişimi**. Beşli bulgu aranmaz. [[plasmic]]
# 0–1 saat | Kan al
- **ADAMTS13 (plazma vermeden önce)**, yayma, LDH, haptoglobin, retikülosit, Coombs, INR/aPTT (**normal**; uzunsa DİK), kreatinin, **troponin**, HIV, HBV, gebelik, ANA, B12.
# 0–8 saat | Başla
- **Plazma değişimi 1–1,5 PV/gün** + metilprednizolon 1 mg/kg (ağırda 1 g × 3). Gecikecekse TDP 10–20 mL/kg köprü + sevk.
- **Kaplasizumab 10 mg** (ilk doz PEX öncesi IV, sonra günlük SC; PEX sonrası 30 gün, ADAMTS13 rehberli): yüksek olasılıkta. **Rituksimab 375 mg/m²/hafta × 4** erken.
- **Trombosit transfüzyonu yalnız hayati kanamada.** Trombosit >50.000: DMAH profilaksisi.
# Sonuç | ADAMTS13
- **<%10: TTP.** İnhibitör(+) immün; (−) konjenital → rekombinant ADAMTS13/plazma.
- ≥%10–20: başka TMA. **Ağır AKI + trombosit >30.000:** atipik HÜS → C5 inhibitörü (ekulizumab/ravulizumab), **meningokok aşısı + profilaksi**. Kanlı ishal: STEC (antibiyotikten kaçın, sıvı). Malign HT, SRC, APS, ilaç (kinin, gemsitabin, takrolimus), HELLP, B12 eksikliği (psödo-TMA).
# Yanıt | İzlem
- Trombosit ≥150.000 ve LDH <1,5× 2 gün → PEX’i bırak. Remisyonda ADAMTS13’ü izle; <%10–20’ye düşerse önleyici rituksimab.
`);

PRT('p-hlh','Hemofagositik lenfohistiyositoz / MAS','hem','hlh ferritin makrofaj aktivasyon sendromu etoposid anakinra sitokin fırtınası','HLH-2004 · La Rosée P, Blood 2019 · EULAR/ACR 2022 HLH/MAS',`
= Sürekli ateş + sitopeni + splenomegali + **ferritin >3.000–10.000 ve yükseliyor** + düşük fibrinojen/ESH. Sepsise benzer ama antibiyotiğe yanıt vermez. Hesapla: [[hscore]].
# Gün 1 | Tanı
- Ferritin, TG, fibrinojen, LDH, KCFT, sCD25, NK; EBV/CMV/HIV PCR, leishmania, TB, bruselloz, KKKA; ANA; **PET-BT + kemik iliği/biyopsi (lenfoma!)**. Hemofagositoz ne gerekli ne yeterli.
- HLH-2004: 8 ölçütten 5’i.
# Gün 1–2 | Tedaviyi biyopsiyle birlikte
- **Deksametazon 10 mg/m²/gün** (MAS: MP 1 g × 3–5). Lenfoma olası ve hasta stabilse biyopsiyi önce al.
- MAS/sepsis ilişkili: **anakinra** 2–10 mg/kg/gün ± IVIG 1–2 g/kg. EBV: rituksimab ekle.
- Kötüleşen/malign/EBV: **etoposid** 50–100 mg/m² haftalık (erişkinde azalt). Diğer: ruksolitinib, emapalumab.
# Destek | Eş zamanlı
- Fibrinojen >100–150, trombosit; PJP ve mantar profilaksisi; enfeksiyon araması sürsün. Hematoloji + YB.
`);

PRT('p-hipertermi','Hipertermi: sıcak çarpması, NMS, malign hipertermi','acil','nöroleptik malign sendrom dantrolen serotonin soğutma bromokriptin hipotermi','WMS sıcak 2024 · ERC 2025 · Goldfrank 2022',`
= Vücut ısısı >40–41 °C + bilinç değişikliği: **neden tartışmasından önce 30 dakikada <39 °C**. Hipertermide ayar noktası normaldir; parasetamol ve NSAİİ işe yaramaz.
# 0–30 dk | Soğut
- Egzersiz ilişkili: **buzlu su banyosu**. Klasik/yaşlı: ıslat + vantilatör, buz paketi, soğuk IV sıvı (4 °C 1–2 L). 38,5–39 °C’de dur. Titremeye BZD.
- CK, K, INR, KCFT, kreatinin, laktat, glukoz, EKG.
# Ayır | Tablo
- **Serotonin:** saatler içinde, SSRI/tramadol/linezolid/MAOİ; klonus, hiperrefleksi, ishal → BZD, siproheptadin 12 mg → 2 mg/2 sa.
- **NMS:** 1–2 hafta, antipsikotik/metoklopramid veya dopaminerjik kesilmesi; **kurşun boru rijidite**, bradikinezi, CK ↑ → ilacı kes, BZD, **bromokriptin 2,5–5 mg 8 sa**, dantrolen 1–2,5 mg/kg.
- **Malign hipertermi:** volatil/süksinilkolin, ETCO₂ ↑ → **dantrolen 2,5 mg/kg**, tekrarla.
- Antikolinerjik: kuru cilt, ileus. Ayrıca sepsis/menenjit, tiroid fırtınası, kokain/amfetamin, salisilat.
# Hipotermi | <32–35 °C
- <30 °C: nazik taşı, monitör, sıcak sıvı 38–42 °C, sıcak hava battaniyesi; arrestte ECMO. Şok en çok 3, ilaç verme <30; 30–35’te aralığı iki katına çıkar. **“Isınmadan ölü sayma.”** Neden: sepsis, hipoglisemi, miksödem, alkol, Wernicke.
`);

PRT('p-sicak-transfuzyon','Transfüzyon reaksiyonu ve masif transfüzyon','hem','trali taco hemolitik reaksiyon kan ürünü 1:1:1 masif kanama','ISBT · Ulusal Hemovijilans Rehberi · ABC-T 2021 · Avrupa travma kılavuzu 2023',`
= Transfüzyon sırasında **herhangi** yeni bulgu: **durdur, damar yolunu SF ile açık tut, kimlik–ünite–etiketi yeniden kontrol et**, kan bankasını ara.
# 0–10 dk | Hangisi
- **Akut hemolitik (ABO):** ateş, sırt ağrısı, koyu idrar, hipotansiyon → SF 200 mL/sa (idrar >1 mL/kg/sa), Coombs, LDH, DİK paneli, ürün ve yeni örnek kan bankasına.
- **Septik:** yüksek ateş, şok (özellikle trombosit) → ürün + hasta kültürü, geniş antibiyotik.
- **TRALI:** ≤6 sa hipoksi, iki taraflı infiltrat, **hipotansiyon, ateş, normal dolum** → destek; **diüretik verme**.
- **TACO:** ≤12 sa dispne, **hipertansiyon, NT-proBNP ↑** → dik oturt, O₂/NIV, furosemid; yavaş ver.
- **Anafilaksi:** [[p-anafilaksi]]; IgA eksikliği sor. **Ateş (hemolizsiz):** dışlama tanısı, parasetamol. **Ürtiker:** antihistamin; geçerse aynı ünite yavaş sürdürülebilir (tek istisna).
# Masif kanama | Protokolü çağır
- Eritrosit : TDP : trombosit = **1:1:1**; fibrinojen <150 (obstetrik <200) → konsantre 3–4 g/kriyo. **Traneksamik asit 1 g** ≤3 sa (travma, PPH; GİS kanamada yararsız). iCa >1,1, ısı >35, pH >7,2, K izle.
# Gecikmiş | Günler sonra
- 3–14 gün Hb düşüşü + sarılık: gecikmiş hemoliz. 5–10 gün ağır trombositopeni: PTP → IVIG. TA-GVHD önle: ışınlanmış ürün (HKHN, Hodgkin, fludarabin, akraba donör).
# Kayıt | Zorunlu
- Hemovijilans bildirimi. Eşikler: [[p-transfuzyon]].
`);

PRT('p-dvt','Derin ven trombozu ve akut arter tıkanıklığı','kardiyo','dvt doppler apiksaban rivaroksaban flegmazi bacak şişliği akut ekstremite iskemisi','ESVS 2021 · ASH 2020 · CHEST 2021 · ESC 2024',`
= Tek taraflı şiş bacak: [[wells-dvt]] + D-dimer veya **kompresyon US**. Soğuk, soluk, nabızsız bacak DVT değil, **akut arter tıkanıklığıdır: 6 saat**.
# Tanı | Sıra
- Wells ≤1 + D-dimer (−): dışla. ≥2 veya D-dimer (+): US; negatif + yüksek şüphe → 5–7 günde tekrar. US gecikecekse (>4 sa) ve kanama riski yoksa antikoagülan başla.
# Tedavi | Proksimal
- **Apiksaban 10 mg 2×1 7 gün → 5 mg 2×1** veya rivaroksaban 15 mg 2×1 21 gün → 20 mg. KrKl <15–30, APS üçlü(+), gebelik, GİS Ca (kanayan): DMAH/varfarin. [[k-vte]]
- Ayaktan tedavi çoğunda mümkün. Erken yürüt. Kompresyon çorabı yalnız semptom için.
- İzole distal: semptomlu/riskli 3 ay; değilse 2 hafta seri US.
# Tehlikeli | Flegmazi
- Mor, gergin, ağrılı bacak: UFH + acil damar cerrahisi/kateter trombolizi. VKİ filtresi: akut proksimal VTE + **mutlak antikoagülan kontrendikasyonu**; geri al.
# Akut arter | 6P
- Ağrı, solukluk, nabızsızlık, soğukluk, parestezi, paralizi. **UFH 80 Ü/kg bolus → 18 Ü/kg/sa**, analjezi, BT anjiyo, **damar cerrahisini hemen ara**. Duyu kaybı + güçsüzlük: saatler içinde revaskülarizasyon. Sonra kompartman, K, CK. AF, endokardit, miksoma ara.
`);

PRT('p-mezenter','Akut karın ve mezenter iskemisi (dahiliyeci gözüyle)','gastro','akut batın perforasyon ileus mezenter iskemi laktat bt anjiyo ogilvie','WSES mezenter 2022 · ESTES 2016 · WSES Bolonya',`
= **Muayeneyle orantısız karın ağrısı** + AF/KVH/düşük debi: mezenter iskemi. Laktat erken normal olabilir; kreatinin yüksekliği BT anjiyoyu engellemez.
# 0–30 dk | Önce
- Vital, EKG (inferior MI), glukoz, **β-hCG**, lipaz, laktat, kan gazı, KCFT, TİT, kültür. Analjezi tanıyı geciktirmez: morfin/fentanil ver. Aç, SF.
# 30–60 dk | Görüntüle
- Serbest hava/şüpheli peritonit: BT. **Mezenter iskemi: bifazik BT anjiyo.** Biliyer/pelvik: US.
# Mezenter | Tedavi
- **UFH**, pip-tazo/meropenem, sıvı, O₂; yüksek doz vazopresörden kaçın. Emboli/tromboz: endovasküler/cerrahi; peritonit → laparotomi. Venöz: antikoagülan. Non-oklüzif: debiyi düzelt, papaverin.
# Tıkanıklık | İleus
- Kusma, distansiyon, gaz yok: NG, K/Mg düzelt, BT. Strangülasyon bulgusu (sürekli ağrı, ateş, laktat): cerrahi. **Ogilvie:** çekum >12 cm veya 48–72 sa → neostigmin 2 mg IV monitörle (atropin hazır), kolonoskopik dekompresyon.
# Cerrahi dışı taklitçiler | Düşün
- DKA, adrenal kriz, hiperkalsemi, porfiri, kurşun, **FMF**, HAE, sıtma, orak hücre, zona, PE, alt lob pnömonisi, SBP, C. difficile, **nötropenik enterokolit**.
`);
