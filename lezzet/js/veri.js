// İçerik. Mekân satırı:  Ad | tür(ler) | ne yenir | ipucu | bütçe 1-4 | işaretler
// İşaretler: k = Ocak 2027 taramasında güncel kaynaklarda geçti (yoksa uygulama "teyit et" yazar)
//   e = semtin ilk önerisi · v = manzaralı · h = hızlı öğün · g = gece geç saat · a = kalabalık/aile · r = özel akşam
//   m2, m1 = Michelin yıldızı · bib = Bib Gourmand (2027 seçkisi) · tYYYY = kuruluş yılı (kaynağın verdiği)
const TUR={
 esnaf:'Esnaf lokantası',kebap:'Kebap, ocakbaşı',doner:'Döner',lahmacun:'Lahmacun, pide',balik:'Balık',meyhane:'Meyhane',
 firin:'Fırın, börek',kahvalti:'Kahvaltı',tatli:'Tatlı, dondurma',kahve:'Kahve, çay',sokak:'Sokak lezzeti',ozel:'Şef mutfağı'};
const SEMT=[];
const S=(id,ad,yaka,ilce,lat,lon,tanim,yenir,satir)=>SEMT.push({id,ad,yaka,ilce,lat,lon,tanim,yenir,
 m:satir.trim().split('\n').map(x=>{const[a,t,n,i,b,f='']=x.split('|').map(y=>y.trim()),F=f.split(/\s+/).filter(Boolean);
  return{a,t:t.split(/\s*,\s*/),n,i,b:+b,F,semt:id}})});

/* ---------- Avrupa ---------- */
S('eminonu','Eminönü ve Kapalıçarşı','a','Fatih',41.0146,28.9692,
'Çarşı esnafının öğlen karnını doyurduğu yer. En iyi yemek 12.00 ile 14.00 arasında çıkar, akşam çoğu tezgâh kapanır. Pazar günü Kapalıçarşı ve Mısır Çarşısı çevresini kontrol ederek gidin.',
'Yaprak döner, pide, kuru fasulye, lokum, taze çekilmiş kahve',`
Pandeli|esnaf,ozel|Kuzu, zeytinyağlılar, fırında tatlılar|Mısır Çarşısı'nın üst katında, turkuaz çinili salon. Öğlen için yer ayırtın|3|k e bib r
Dönerci Şahin Usta|doner|Ekmek arası yaprak döner|Kapalıçarşı çevresinde, ayakta yenir. Öğlen et bitmeden gidin|2|k e h
Hamdi|kebap|Fıstıklı kebap, erikli kebap|Galata Köprüsü ve Haliç manzarası için üst katta cam kenarı isteyin|3|k v a
Kasap Osman|doner|Porsiyon ya da dürüm döner|Sirkeci Hocapaşa Sokağı'nda|2|k h
Tarihi Hocapaşa Pidecisi|lahmacun|Kıymalı, kuşbaşılı ve kapalı pide|Odun fırını. Sirkeci Garı'na birkaç dakika|2|k h
Bahar Restaurant|esnaf|Günün tencere yemekleri, pilav|Kapalıçarşı'da han içinde. Yemek 14.00 gibi biter|1|k h
Zümrüt Büfe|doner|Döner dürüm|Eminönü'nde ayaküstü mola|1|k h
Hafız Mustafa 1864|tatli|Baklava, sütlü tatlılar, lokum|Şubesi çok, mahalle tatlıcısına göre pahalı. Sirkeci'deki dükkân en köklüsü|3|k g t1864
Kurukahveci Mehmet Efendi|kahve|Taze çekilmiş Türk kahvesi|Oturma yeri yok, paket alınır. Sıra hızlı ilerler|1|e h t1871
Ali Muhiddin Hacı Bekir|tatli|Lokum, akide şekeri|Bahçekapı'daki dükkân. Hediyelik için uygun|2|t1777
Tarihi Eminönü Balık Ekmek|sokak,balik|Balık ekmek, yanında turşu suyu|Turistik ama klasik. Kılçığa dikkat|1|k h v
Balıkçı Sabahattin|balik|Mevsim balığı, mezeler|Cankurtaran'da eski ahşap ev. Akşam için yer ayırtın|4|r
Tarihi Sultanahmet Köftecisi Selim Usta|esnaf|Izgara köfte, piyaz, irmik helvası|Divanyolu'nda taklidi çok, tabeladaki Selim Usta adına bakın|2|h a t1920
Day Day Pastanesi|tatli,firin|Pastane çeşitleri|Kapalıçarşı'nın eski pastanesi|1|k h t1969
`);
S('fatih','Fatih, Vefa ve Süleymaniye','a','Fatih',41.0165,28.9560,
'Siirt ve Bitlis mutfağının İstanbul’daki merkezi Kadınlar Pazarı burada. Süleymaniye’de fasulye, Vefa’da boza ile bir öğünü tamamlarsınız.',
'Büryan, perde pilavı, kuru fasulye, çiğ börek, boza',`
Siirt Şeref Büryan|kebap|Büryan, perde pilavı|Kadınlar Pazarı. Büryan kuyudan öğlene doğru çıkar, yağlı ya da yağsız yerinden isteyin|2|k e a
Gül Büryan|kebap|Büryan, kelle|Kadınlar Pazarı'nda ikinci adres. Şeref doluysa|2|k a t1977
Erzincanlı Ali Baba|esnaf|Kuru fasulye, pilav, turşu, kabak tatlısı|Süleymaniye Camii'nin karşısında. Masa sırası hızlı döner|1|k e h t1924
Vefa Bozacısı|tatli|Boza, üstüne leblebi|Leblebiyi karşıdaki kuruyemişçiden alın. Boza kışın içilir|1|k e h t1876
Öz Kilis|lahmacun,kebap|Soğanlı ya da sarımsaklı lahmacun|Ufak dükkân, ikisinden birer tane söyleyip karşılaştırın|1|k h
Tarihi Odabaşı Çiğbörekçisi|firin|Çiğ börek|Erken gidin, hamur bitince kapanır|1|k h
Paçacı Mahmut Usta|esnaf|Kelle paça, işkembe çorbası|Sakatat sevenlere. Sabah çorbası için de uygun|1|k h t1978
`);
S('balat','Balat, Fener ve Eyüp','a','Fatih, Eyüpsultan',41.0295,28.9480,
'Renkli yokuşlar hafta sonu kalabalıktır. Hafta içi sabah gidin, kahvaltıyla başlayıp köfteyle bitirin.',
'Köfte piyaz, kahvaltı, meze, işkembe',`
Köfteci Arnavut|esnaf|İnce, kare kesilmiş köfte, piyaz|Küçük dükkân, öğlen gidin. Köfte erken bitebilir|1|k e h
Agora Meyhanesi 1890|meyhane|Soğuk mezeler, balık, rakı|Akşam için yer ayırtın. Kapanış saati kaynaklarda farklı, sorun|3|k e a r t1890
Forno|kahvalti,lahmacun|Açık büfe kahvaltı, fırından lahmacun ve pide|Hafta sonu 10.00'dan önce|2|k a
Coffee Department|kahve|Filtre kahve, kendi kavurması|Balat'ın ilk yeni nesil kahvecilerinden|2|k
Naftalin K|kahve|Türk kahvesi, ev yapımı limonata|Eski eşyalarla dolu, kedili bir kafe|1|k
Smelt & Co|ozel|Paylaşımlık tabaklar|Yokuşta, Haliç tarafı|3|k r
Pop's Balat|kahvalti|Kahvaltı tabakları|Hafta sonu kalabalık|2|k
Sadrazam Mahmut|kebap|Et ızgara|Haliç kıyısında Kumbarhane Caddesi|2|k t1964
Tarihi Haliç İşkembecisi|esnaf|İşkembe, tuzlama, kelle paça|Gece çıkışı klasiği|1|g h
Pierre Loti Kahvesi|kahve|Çay, Türk kahvesi|Haliç manzarası için. Eyüp'ten teleferikle çıkın, hafta içi tercih edin|1|k v
`);
S('samatya','Samatya ve Yedikule','a','Fatih',40.9990,28.9330,
'Surların dibinde, meydanı masalarla dolu eski bir balıkçı semti.',
'Fıstıklı kebap, balık, meze',`
Develi Samatya|kebap|Fıstıklı kebap, çiğ köfte|Meydanda, terası Marmara'ya bakar. Kalabalık masa için uygun|3|k e v a t1966
Safa Meyhanesi|meyhane|Mezeler, rakı|Yedikule'de eski İstanbul meyhanesi havası|3|k e r t1948
Kuleli|balik,meyhane|Balık, mezeler|Meydanda, Develi'nin çaprazında|3|k a
`);
S('karakoy','Karaköy ve Galata','a','Beyoğlu',41.0235,28.9770,
'Sabah baklava, öğlen lokanta, akşam teras. Galataport hattı pahalıdır, arka sokaklar daha hesaplıdır.',
'Baklava, zeytinyağlılar, balık dürüm, üçüncü dalga kahve',`
Karaköy Güllüoğlu|tatli|Fıstıklı baklava, sütlü Nuriye|Sıra hızlı ilerler. Ayaküstü bir porsiyon, eve bir kutu|2|k e t1949
Karaköy Lokantası|esnaf,meyhane|Öğlen tencere yemekleri, akşam mezeler|Öğlen lokanta, akşam meyhane. Yer ayırtmak gerekir|3|k e bib r
Neolokal|ozel|Anadolu tariflerinden tadım menüsü|SALT Galata binasında. Haftalar öncesinden yer ayırtın|4|k m1 v r
Ali Ocakbaşı Karaköy|kebap|Ocak başında kebap, sıcak mezeler|Ocağın başına oturmak için belirtin|3|k bib v
Tershane|meyhane|Mezeler, sıcaklar|Akşam için yer ayırtın|3|k bib r
Tarihi Balık Dürümcü Mehmet Usta|sokak,balik|Uskumru dürüm, baharatlı ve közlenmiş|Tarifle bulunur, ayakta yenir|1|h
Namlı Gurme|kahvalti|Şarküteri tezgâhından kahvaltı|Tezgâhtan göstererek seçersiniz, hesap hızlı büyür|3|a
Karabatak|kahve|Espresso, Viyana usulü kahveler|Arka sokakta, avlulu|2|
`);
S('beyoglu','Beyoğlu ve Asmalımescit','a','Beyoğlu',41.0320,28.9750,
'Şehrin en yoğun akşam hattı. Ana caddede değil, ara sokakta yiyin. Yıldızlı restoranların çoğu da bu çevrede.',
'Meze ve rakı, ocakbaşı, profiterol, ıslak hamburger, Türk kahvesi',`
Asmalı Cavit|meyhane|Patlıcan salatası, yaprak ciğer, soğuk mezeler|Asmalımescit'in ölçü alınan meyhanesi. Hafta sonu için günler önceden arayın|3|k e r
Zübeyir Ocakbaşı|kebap|Kaburga, çöp şiş, közlenmiş soğan|Ocağın başına oturmayı isteyin|3|k e a
Refik|meyhane|Karadeniz usulü mezeler, lakerda|Eski gazeteci ve edebiyatçı meyhanesi|3|k r t1954
Yakup 2|meyhane|Mezeler, balık|Asmalı Cavit'te yer yoksa tam karşısında|3|k a
Yeni Lokanta|ozel|Anadolu malzemesiyle bistro tabakları|Salon küçük, bir iki hafta önceden yer ayırtın|4|k r
Şahin Lokantası|esnaf|Günün yemekleri, fırın sütlaç, kadayıf|Orhan Adli Apaydın Sokak. Öğlen çalışan dolar, geç kalmayın|1|k e h
Hayvore|esnaf|Hamsili pilav, kara lahana, mıhlama|Karadeniz ev yemekleri, İstiklal'e yakın|2|h
Ficcin|esnaf|Ficcin, Çerkes mantısı, Çerkes tavuğu|Çerkes mutfağı, pasajda sokak masaları|2|a
Lades Menemen|kahvalti,esnaf|Menemen|Günün her saati kahvaltı|1|h
Helvetia Lokanta|esnaf|Karışık zeytinyağlı ve sıcak tabak|Tezgâhtan seçersiniz, vejetaryene uygun|2|h
Mandabatmaz|kahve|Koyu köpüklü Türk kahvesi|Olivya Geçidi'nde birkaç tabure|1|k e h g t1967
İnci Pastanesi|tatli|Profiterol|Mis Sokak'ta. Yerini değiştirdi, tarifi aynı|1|k e h t1944
Kızılkayalar|sokak|Islak hamburger|Taksim Meydanı. Gece yarısından sonra anlamlı|1|k h g
Kronotrop|kahve|Filtre kahve, espresso|İlk üçüncü dalga kahvecilerden. Şubeleri var|2|k
Mikla|ozel|Anadolu ve İskandinav çizgisinde tadım menüsü|The Marmara Pera'nın çatısı. Gün batımına denk getirin|4|k m1 v r
Nicole|ozel|Mevsim tadım menüsü|Tomtom'da, Tarihi Yarımada manzarası|4|k m1 v r
Kontuar Pera|ozel|Şef menüsü|2027'de ilk yıldızını ve yılın açılışı ödülünü aldı|4|k m1 r
`);
S('cihangir','Cihangir ve Çukurcuma','a','Beyoğlu',41.0315,28.9830,
'Kedili merdivenler, antikacılar ve uzun süren kahvaltılar.',
'Van kahvaltısı, Antakya mutfağı, köfte, pasta',`
Van Kahvaltı Evi|kahvalti|Otlu peynir, murtuğa, kavut, bal kaymak|Defterdar Yokuşu 52. Hafta içi gidin, hafta sonu yarım saat beklersiniz|2|k e a
Casius Antioch Kitchen|kebap,esnaf|Antakya mezeleri, taş fırından lahmacun|Akarsu Yokuşu 36A|2|k bib e
Cuma|ozel,kahvalti|Mevsim sebzeleri, günlük tabaklar|Çukurcuma'da antikacıların arasında|3|k bib r
49 Çukurcuma|meyhane|Mezeler, paylaşımlık tabaklar|Kalabalık masaya uygun|2|k a
Çukurcuma Köftecisi|esnaf|Köfte, piyaz|Öğlen için sade bir seçenek|1|k h
Jash|meyhane|Ermeni mutfağı, topik, mezeler|Kimi akşam canlı müzik olur, sorun|3|k r
Savoy Pastanesi|tatli,firin|Milföy, kurabiye|Sıraselviler'de 1950'lerden kalma pastane|2|k
Kovan Fırın|firin|Ekşi mayalı, cevizli ve üzümlü ekmek|Sabah erken gidin|2|k h
Asri Turşucu|sokak|Turşu, turşu suyu|Ağa Hamamı tarafında, kavanozlu vitrin|1|h
`);
S('besiktas','Beşiktaş ve Akaretler','a','Beşiktaş',41.0430,29.0050,
'Öğrenci bütçesine uygun, hızlı ve doyurucu. Maç günü Çarşı’ya girmek zordur.',
'Döner, pişi ve menemen, kurabiye, midye dolma',`
Karadeniz Döner Asım Usta|doner|Ekmek arası ya da porsiyon yaprak döner|Çarşı'da. Öğlen kuyruğu olur, et öğleden sonra biter|2|k e h
7-8 Hasan Paşa Fırını|firin|Acıbadem, kurabiye çeşitleri, tahinli|Eski taş fırın, kiloyla alınır|1|e h
Tarihi Oktay Kurabiye Fırını|firin|Tahinli çörek, kurabiye|Türkali'de. Paket servisi de var|1|k h t1934
Ali Baba İskender Kebap|doner,kebap|İskender, lahmacun|Çarşı'da oturmalı öğün|2|k a t1994
Sampi Pide|lahmacun|Pide, lahmacun|Sinanpaşa, Barbaros Bulvarı başı|1|k h
Kahvaltıcılar Sokağı|kahvalti|Serpme kahvaltı, pişi, menemen|Tek dükkân değil, yan yana birçok kahvaltıcı. Fiyatı oturmadan sorun|2|k a
Midyeci Ahmet|sokak|Midye dolma|Sayıyla yenir, kabukları biriktirin|1|k h g
Gün Bakery|firin,kahvalti|Pastel de nata, ekşi mayalı ekmek|Akaretler'de|3|k
Como Bakery|tatli,firin|Cannoli, tiramisu|Tatlı molası|2|k
`);
S('bogaz-avrupa','Ortaköy’den Rumelihisarı’na','a','Beşiktaş, Sarıyer',41.0690,29.0440,
'Ortaköy, Arnavutköy, Bebek ve Rumelihisarı tek sahil yürüyüşüdür. Manzaranın fiyatı hesaba yansır.',
'Kumpir, balık, Boğaz’da kahvaltı, badem ezmesi',`
Ortaköy Kumpircileri|sokak|Kumpir, waffle|Meydanda yan yana tezgâhlar. Malzemeyi üç dörtte tutun, tadı karışmasın|2|k h v
Adem Baba|balik|Mevsim balığı, balık köftesi, kalamar|Arnavutköy Satış Meydanı Sokak. Yer ayırtma konusunda kaynaklar çelişkili, arayın|3|k e a
Puff Börek|firin,kahvalti|Kıymalı Boşnak böreği, patatesli börek|Arnavutköy'de sabah için|2|k h
Rumeli Kale Çay Bahçesi|kahvalti|Sacda bazlama, ev reçeli, sınırsız çay|Rumelihisarı'nda, sabit kahvaltı menüsü|2|k e v a t1983
Sade Kahve|kahvalti,kahve|Kahvaltı tabağı, közde Türk kahvesi|Hisarın altında, Yahya Kemal Caddesi 36|2|k v
Bebek Kahve|kahve|Çay, tost, kahvaltı|Yemek sade, konum için gidilir|2|k v
Bebek Badem Ezmesi|tatli|Badem ve fıstık ezmesi|Hediyelik kutu için küçük dükkân|3|t1904
Fournos|firin|Ekşi mayalı ekmek|Ortaköy'de|2|k h
Arkestra|ozel|Şef menüsü|Etiler'de bir villada. Üst kattaki barda içkiyle başlayın|4|k m1 r
`);
S('nisantasi','Nişantaşı, Şişli ve Bomonti','a','Şişli',41.0520,28.9900,
'Nişantaşı’nda vitrin, Bomonti’de mahalle lezzeti. Bib Gourmand yoğunluğu en yüksek bölgelerden.',
'Lahmacun, ocakbaşı, kruvasan, şef menüsü',`
Tatbak|lahmacun,kebap|Lahmacun, beyti|Akkavak Sokak 38. Tek şubesi var|2|k bib e h t1960
SADE Beş Denizler Mutfağı|ozel|Bölge mutfaklarından mezeler, balık|Akkavak Sokak 36. Pazar kapalı|3|k bib r
Mahir Lokantası|esnaf|Anadolu tencere yemekleri|Öğlen gidin|2|k bib e
Foxy Nişantaşı|ozel|Yerli üzümlerden şarap, küçük tabaklar|Akşam için|3|k bib r
TURK Fatih Tutak|ozel|Türk mutfağından tadım menüsü|Bomonti'de. İstanbul'un iki yıldızlı tek restoranı, çok önceden yer ayırtın|4|k m2 r
Adana Ocakbaşı|kebap|Adana, ciğer, kaburga|Şişli'de mahalle ocakbaşısı|2|k a
Hünkar|esnaf|Hünkar beğendi, zeytinyağlılar|Mim Kemal Öke Caddesi. Osmanlı ve ev yemekleri|3|a
Kantin|esnaf,ozel|Günlük değişen mevsim menüsü|Milli Reasürans Pasajı. Açık olduğunu sorup gidin|3|
Kruvasan|firin|Tatlı ve tuzlu kruvasan|Nişantaşı'nda sabah kahvesiyle|2|k h
Bröd|firin,kahvalti|Ekşi mayalı ekmek, açık sandviç|Topağacı'nda|3|k
Montag Bomonti|kahve|Kendi kavurması filtre kahve|Bomontiada'ya kısa yürüyüş|2|k
Feriköy Organik Pazarı|sokak,kahvalti|Gözleme, köy peyniri, mevsim sebzesi|Yalnız cumartesi. Öğlene kalmadan gidin|2|k a
`);
S('sariyer','Sarıyer, Yeniköy ve Maslak','a','Sarıyer',41.1250,29.0550,
'Börek Sarıyer’de, kahvaltı Emirgan ve Yeniköy’de, balık Rumeli Kavağı’nda.',
'Sarıyer böreği, su böreği, kalkan, Boğaz kahvaltısı',`
Tarihi Sarıyer Börekçisi|firin|Kıymalı, çam fıstıklı ve üzümlü kol böreği|Sabah fırından yeni çıkmışken. Su böreği de isteyin|1|k e h t1895
Bilice Börekçisi|firin|Su böreği, kuş üzümlü kol böreği|Büyükdere'de|1|k h
Yeniköy Börekçisi|firin|Su böreği|Yeniköy sahiline inmeden alın|1|k h
Emek Cafe|kahvalti,kahve|Serpme kahvaltı, menemen|Yeniköy'de deniz kenarı. Hafta sonu erken gidin|2|k e v t1965
Emirgan Sütiş|kahvalti,tatli|Kahvaltı, bal kaymak, sütlü tatlı|Emirgan Korusu yürüyüşüyle birleştirin|2|k v a
Araka|ozel|Sebze ağırlıklı mevsim menüsü|Yeniköy'de küçük salon, bahçe masası isteyin|4|k m1 r
Ahmet Ustam Ocakbaşı|kebap|Kebap, ocak başı mezeleri|Maslak. Öğlen arası ve iş çıkışı dolu|3|k bib a
Filika|balik|Mevsim balığı|Sarıyer'de. Kahvaltı da verir|3|k v
Mayna Balık|balik|Mevsim balığı, midye tava|Rumeli Kavağı|3|k v
Kahraman|balik|Kuyuda kalkan|Rumeli Kavağı. Kalkan mevsimi ilkbahardır, pahalıdır|4|a
Padoca|firin,kahvalti|Ekşi mayalı ekmek, kahvaltı|Reşitpaşa|2|k
`);
S('bakirkoy','Bakırköy, Yeşilköy ve Florya','a','Bakırköy',40.9640,28.8240,
'Yeşilköy’de ahşap evler arasında balık ve pastane, Florya’da köklü et lokantası.',
'Balık, yoğurtlu kebap, kahvaltı, pasta',`
Beyti|kebap|Beyti kebap, döner, kuzu incik|Florya, Orman Sokak. Pazartesi kapalı|4|k e a r t1945
Yüksel Balık|balik|Mevsim balığı, mezeler|Yeşilköy, Liman Sokak|3|k e a
Balıkev|balik|Balık, ara sıcaklar|Şenlikköy|3|k a
Eski Ev|balik,meyhane|Balık, mezeler|Yeşilköy'de|3|k r
Fener Restoran|balik|Balık|Deniz feneri yakınında|3|k v
Mahsun Usta Yeşilköy|kahvalti|Manda kaymağı, bademli bal|Hafta sonu kalabalık|2|k a
Meşhur Bafra Pidecisi|lahmacun|Bafra pidesi|Bakırköy merkez|1|k h
Cochet Patisserie|tatli,firin|Pasta, kruvasan|Yeşilköy|2|k
Florya Sosyal Tesisleri|kahvalti,balik|Kahvaltı, ızgara|Belediye işletir. Denize sıfır, uygun fiyatlı|1|k v a
`);
S('bati','Bayrampaşa ve Başakşehir','a','Bayrampaşa, Başakşehir',41.0480,28.9000,
'Balkan göçmenlerinin böreği ve Antep usulü lahmacun için yolu uzatmaya değer iki adres.',
'Boşnak böreği, Antep lahmacunu',`
Prava Pita|firin|Kıymalı Boşnak böreği, yanında yoğurt|Bayrampaşa, Kocatepe Mahallesi|1|k e h
Nokta Lahmacun|lahmacun|Antep lahmacunu|Başakşehir|1|k e h
`);
/* ---------- Anadolu ---------- */
S('kadikoy','Kadıköy Çarşı','d','Kadıköy',40.9900,29.0250,
'İstanbul’un en rahat yenen semti. Balık Pazarı’ndan başlayıp Güneşli Bahçe Sokak boyunca yürümek yeter.',
'Anadolu tencere yemekleri, lahmacun, kokoreç, turşu suyu, Kup Griye',`
Çiya Sofrası|esnaf,kebap|Her gün değişen yöresel tencere yemekleri, otlar, şerbet|Güneşli Bahçe Sokak 43. Tartıyla tabak yapın, tatlıya ceviz ya da patlıcan isteyin|2|k e
Yanyalı Fehmi Lokantası|esnaf|Tencere yemekleri, zeytinyağlılar, sütlü tatlı|Yağlıkçı İsmail Sokak|2|k bib e t1919
Halil Lahmacun|lahmacun|İncecik acılı lahmacun|Limon, maydanoz ve bol ayranla|1|k e h
Borsam Taşfırın|lahmacun|Lahmacun, pide|Halil'de sıra varsa|1|k h
Basta Street Food Bar|sokak|Kuzu dürüm|Şef elinden sokak yemeği|2|h
Kadı Nimet Balıkçılık|balik|Tezgâhtan seçilen balık, mezeler|Balığı önden seçin, fiyatını sorup ızgaraya verin|2|k e a
Sayla Mantı|esnaf|Yoğurtlu mantı|Kısa menü, hızlı servis|1|k h
Reks Kokoreç|sokak|Yarım ekmek kokoreç|Gece klasiği, acısını baştan söyleyin|1|k h g
Özcan Turşuları|sokak|Karışık turşu, bardakta turşu suyu|Balık Pazarı'nda|1|k h
Baylan Pastanesi|tatli|Kup Griye, adisababa|Muvakkıthane Caddesi. Arka bahçede oturun|2|k e t1923
Şekerci Cafer Erol|tatli|Akide şekeri, lokum, badem ezmesi|Vitrini görmek için bile uğranır. Yasa Caddesi 19|2|k t1807
Beyaz Fırın|firin,tatli|Poğaça, paskalya çöreği, kurabiye|Çarşı'daki dükkân ailenin başladığı yer|2|k h t1836
Fazıl Bey'in Türk Kahvesi|kahve|Dibekte çekilmiş Türk kahvesi|Serasker Caddesi, küçük masalar|1|
Montag Coffee|kahve|Filtre kahve|Kendi kavuruyor, çekirdek de satıyor|2|k
Araf|ozel|Şef menüsü|Kadıköy'ün yıldızlı restoranı. Yer ayırtın|4|k m1 r
`);
S('moda','Moda','d','Kadıköy',40.9800,29.0250,
'Yemek çarşıda, tatlı ve yürüyüş Moda’da. Gün batımında sahile inin.',
'Dondurma, döner, kruvasan, deniz kenarında çay',`
Dondurmacı Ali Usta|tatli|Kırktan fazla çeşit dondurma|Moda Caddesi. Yazın sıra uzun, sade ve sakızlı ile başlayın|1|k e h g
Korkmaz Büfe|doner|Ekmek arası döner|Bir rehberin şehirdeki en iyi döner seçimi|1|k e h
Naan Bakeshop|firin,kahvalti|Ekşi mayalı ekmek, kruvasan|Sabah erken gidin|2|k
Morn|firin,kahvalti|Kruvasan sandviç, yumurta tabakları|Hafta sonu sıra olur|3|k
Moda Çay Bahçesi|kahve|Çay, tost|Çınarların altında Marmara manzarası. Gün batımından yarım saat önce|1|v
Rawsters Moda|kahve|Filtre kahve, kahvaltı|Deniz gören balkonu var|2|k v
Noir Pit Coffee|kahve|Espresso, çekirdek|Çalışmaya uygun|2|k
Cibalikapı Balıkçısı|balik,meyhane|Ege mezeleri, mevsim balığı|Moda Caddesi 163. Akşam için|3|k r
`);
S('bagdat','Bağdat Caddesi ve Bostancı','d','Kadıköy, Maltepe',40.9650,29.0730,
'Cadde boyunca kafe ve fırın, Bostancı’da balık ve gece kokoreci.',
'Kahvaltı, ekşi mayalı ekmek, kuzu tava, balık',`
Nazende Cadde|meyhane,ozel|Anadolu mezeleri, sıcaklar|Michelin sayfası taşındığını yazıyor: Bağdat Caddesi 345. Gitmeden adresi sorun|3|k bib r
Tavacı Recep Usta Bostancı|kebap|Kuzu tava, kaburga dolması|Kalabalık aile yemeği için. Altıntepe girişinde|3|k bib e a
Divan Brasserie Kalamış|kahvalti|Serpme kahvaltı|Marina manzarası|3|k v a
Beyaz Fırın Erenköy|kahvalti,firin|Kahvaltı tabağı, poğaça|Hafta sonu kalabalık|3|k a
Bröd Suadiye|firin,kahvalti|Ekşi mayalı ekmek, yumurtalı tabaklar|Ekmeği öğlene kalmadan alın|3|k
Sour & Sweet|firin|Ekşi mayalı ekmek|Caddebostan|2|k h
Mate Coffee|kahve|Kahve, hafif tabaklar|Caddebostan sahiline yakın|2|k
Cunda Balık|balik|Ege mezeleri, balık|Bostancı|3|k a
Meydan Kokoreç|sokak|Kokoreç|Bostancı meydanında gece durağı|1|k h g
`);
S('atasehir','Ataşehir, Kozyatağı ve Ümraniye','d','Ataşehir, Kadıköy, Ümraniye',40.9850,29.1050,
'İş merkezlerinin arasında beklenmedik iki adres: bir Michelin yıldızı, bir Bib Gourmand.',
'El yapımı makarna, mevsim mutfağı, döner',`
Fauna|ozel|El yapımı makarna, mevsim tabakları|2027'de ilk yıldızını aldı. Yer ayırtın|3|k m1 e r
mutfakkoz|esnaf,ozel|Mevsimlik Türk mutfağı|Kozyatağı, Kaya Sultan Sokak 27B. Pazar ve pazartesi kapalı görünüyor|2|k bib e
240 Derece|firin|Ekmek ve hamur işleri|Ataşehir|2|k h
Fırın'ca|firin|Tam tahıllı ekmek|Kozyatağı|2|k h
Peçenek Döner|doner|Yaprak döner|Ataşehir|2|k h
Dönerci Celal Usta|doner|Yaprak döner|Ümraniye, Atakent|2|k h a
`);
S('uskudar','Üsküdar ve Kuzguncuk','d','Üsküdar',41.0290,29.0250,
'Üsküdar’da lokanta, İcadiye Caddesi’nde fırın ve kahve. İkisi arası sahilden 25 dakika yürüyüş.',
'Zeytinyağlılar, ayva tatlısı, poğaça, köfte',`
Kanaat Lokantası|esnaf|Zeytinyağlılar, kuru fasulye, kaymaklı ayva tatlısı, dondurma|Selmani Pak Caddesi 9. Tatlıya yer bırakın. Kart geçip geçmediğini sorun|2|k e a t1933
Filizler Köftecisi|esnaf|Izgara köfte, piyaz|Salacak sahilinde Kız Kulesi karşısı. Gün batımında dolu|2|v a
Tarihi Kuzguncuk Fırını|firin|Poğaça, açma, simit|İcadiye Caddesi 24. Birkaç çeşit alıp sahilde yiyin|1|k e h
Pita Kuzguncuk|kahvalti|Kahvaltı, pide çeşitleri|İcadiye Caddesi 41|2|k
Metet Közde Döner|doner|Közde yaprak döner|Kısa menü, yalnız döner|2|k e h
Gule Kafe|kahve,kahvalti|Kahve, kahvaltı|Arka bahçesi sakin|2|k
İsmet Baba|balik,meyhane|Mezeler, mevsim balığı|Bir kaynak el değiştirdiğini, bir başkası açık olduğunu yazıyor. Aramadan gitmeyin|3|v r
`);
S('cengelkoy','Beylerbeyi ve Çengelköy','d','Üsküdar',41.0510,29.0530,
'Börek al, çınarın altına otur, çayını söyle. Hafta sonu sahil yolu tıkanır, vapurla gidin.',
'Börek ve çay, kokoreç, balık',`
Tarihi Çınaraltı|kahve,kahvalti|Çay, yanında dışarıdan börek|Asırlık çınarın altında, denize sıfır. Dışarıdan yiyecek getirmek olağandır, yine de sorun|1|k e v a
Çengelköy Börekçisi|firin|Kol böreği, su böreği|Çınaraltı'na geçmeden buradan alın|1|k e h
Çengelköy Kokoreççisi|sokak|Kokoreç|Akşam kuyruğu olur|1|k h g
Rumeli Börekçisi|firin,kahvalti|Börek, poğaça|Beylerbeyi'nde|1|k h
Villa Bosphorus|balik|Balık, mezeler|Kıyıda, köprü manzaralı|4|k v r
`);
S('beykoz','Beykoz, Kanlıca ve Kavacık','d','Beykoz',41.1000,29.0650,
'Kanlıca’da yoğurt, Kavacık’ta döner, Anadolu Kavağı’nda balık. Vapurla gidilirse gün tamamlanır.',
'Kanlıca yoğurdu, yaprak döner, balık',`
Bayramoğlu Döner|doner|Odun ateşinde yaprak döner, lavaş|Kavacık. Kalabalık ama servis hızlı, porsiyonla söyleyin|2|k e a
Tarihi Kanlıca Yoğurt Kafe|tatli,kahve|Pudra şekerli Kanlıca yoğurdu|İskelenin hemen yanında|1|k e h v
Cafe İsmailağa|tatli,kahve|Kanlıca yoğurdu, çay|Çınarlı meydan, Boğaz karşınızda|1|k v
Köfteci Hamdi Baba|esnaf|Köfte, piyaz|Kanlıca'da sade bir öğün|1|k h
Lacivert|balik,ozel|Balık, hafta sonu kahvaltısı|Anadolu Hisarı, köprünün altında. Karşı kıyıdan tekne servisini sorun|4|k v r
Uskumru|balik|Balık, mezeler|Anadolu Hisarı'nda deniz kenarı|3|k v r
Yedigül Balık|balik|Balık, midye tava, kalamar|Anadolu Kavağı iskelesi. Fiyatı oturmadan sorun|2|k v a
Poyraz Sahil Balık|balik|Mevsim balığı|Poyrazköy. Karadeniz'e açılan koy|3|k v a
`);
S('maltepe','Maltepe ve Kartal','d','Maltepe, Kartal',40.9200,29.1500,
'Bu bölgede yazılı kaynak az, öneriler çoğunlukla kullanıcı puanlarına dayanıyor. Sahil ve Dragos hattı en rahat bölüm.',
'Sahilde kahvaltı, pilav, balık',`
Dragos Sosyal Tesisleri|kahvalti|Kahvaltı|Belediye işletir. Adalar manzarası, düşük fiyat, hafta sonu sıra|1|k e v a
Meşhur Rumeli Pilavcısı|sokak|Nohutlu, tavuklu pilav|Maltepe'de hızlı öğün|1|k h
Lokanta 1973|esnaf|Günün yemekleri|Maltepe'de öğle yemeği|1|k h
Posus Baklava Börek|firin,tatli|Su böreği, baklava|Kartal|1|k h
Teras Dragos|kahvalti|Serpme kahvaltı|Manzaralı teras|3|k v a
Dragos Balık|balik|Balık|Yorum sayısı az|3|k a
Calipso|balik|Balık, mezeler|Maltepe sahil. Yorum sayısı az|3|k v
`);
S('pendik','Pendik ve Tuzla','d','Pendik, Tuzla',40.8750,29.2350,
'Pendik’te Boşnak mutfağı ve çarşı kebapçıları, marina çevresinde balık. Kaynak az, ilk gidişte yorumlara bakın.',
'Boşnak böreği ve köftesi, cağ kebabı, balık',`
Balkanika|esnaf,firin|Boşnak köftesi, börek|Yeni Mahalle|2|k e a
Tarihi Erzurum Cağ Kebapçısı|kebap|Cağ kebabı|Şişi çatalla lavaşa sıyırın|2|k e h
Karina Balık|balik|Mevsim balığı|Merkez ve sahile yakın|3|k a
Bayındır Kebap|kebap|Kebap, lahmacun|Pendik'te yerel listelerin kebap önerisi|2|k a
Uzunlar Kebap|kebap,lahmacun|Kebap, pide, dürüm|Pendik, Tuzla ve Kartal'da şubesi var|2|k a
Marina Balık|balik|Mevsim balığı, mezeler|Pendik Marina|3|k v r
Juji Lounge|kahvalti|Kahvaltı|Sahil tarafı|2|k a
Cantine del Frida|kahvalti,kahve|Kahvaltı, kahve|Pendik'in yüksek puanlı kafesi|2|k
`);
S('adalar','Adalar','d','Adalar',40.8740,29.1290,
'Büyükada’da seçenek çok, Heybeliada’da sakinlik. İskele önündeki sıralı balıkçılarda fiyatı baştan konuşun.',
'Balık, dondurma, kahvaltı',`
Milto|balik,kahvalti|Günlük balık, ada kahvaltısı|Büyükada|3|k e r
Yücetepe Kır Gazinosu|esnaf|Köfte, patates, soğuk bira|Aya Yorgi tepesinde. Yokuş için erken çıkın|2|k e v
Secret Garden|balik|Balık, mezeler|Büyükada, bahçeli|3|k r
Milano Restaurant|balik|Balık, mezeler|Büyükada iskele çevresi|3|k v a
Büyükada Pastanesi|firin,tatli|Poğaça, kurabiye, kahvaltı|Vapurdan inince|1|k h
Neşeli Lokanta|balik,esnaf|Balık, günlük yemek|Heybeliada|2|k a
`);
S('sile','Şile','d','Şile',41.1750,29.6130,
'Hafta sonu kaçamağı. Yıldızlı bir köy evi ve liman balıkçıları.',
'Mevsim menüsü, Karadeniz balığı',`
Casa Lavanda|ozel|Bahçeden gelen malzemeyle mevsim menüsü|Orman içinde küçük otel restoranı. Dönüş yolunu hesaplayın|4|k m1 e r
`);

/* ---------- Lezzetler: [ad, tanım, iyisi nasıl anlaşılır, [mekân adları], mevsim/zaman] ---------- */
const LEZ=[
['Yaprak döner','Odun ya da kömür ateşinde pişen, kıyma değil dilim etten döner.','Kesitte kat kat yaprak görünür, kesildikçe ufalanmaz. Öğlen ilk kesim en iyisidir.',['Karadeniz Döner Asım Usta','Bayramoğlu Döner','Dönerci Şahin Usta','Korkmaz Büfe','Metet Közde Döner'],'Öğlen 12.00 ile 14.00'],
['Lahmacun','İnce hamur üstünde çiğ konup fırında pişen kıymalı harç.','Kenarı çıtır, ortası esner. Antep usulünde sarımsak, Urfa usulünde soğan öne çıkar.',['Halil Lahmacun','Tatbak','Öz Kilis','Borsam Taşfırın','Nokta Lahmacun'],'Her zaman'],
['Büryan','Kuyuda buharla ağır ağır pişen kuzu, ince pide üstünde.','Derisi çıtır, eti nemlidir. Yağsız istiyorsanız söyleyin, kaburga tarafı daha yağlıdır.',['Siirt Şeref Büryan','Gül Büryan'],'Öğlen, et bitmeden'],
['Ocakbaşı','Mangal başında, ustanın pişirdikçe uzattığı kebap ve sıcak mezeler.','Zırhla kıyılmış et taneli durur, makineden çıkan macun gibi olur.',['Zübeyir Ocakbaşı','Ahmet Ustam Ocakbaşı','Ali Ocakbaşı Karaköy','Adana Ocakbaşı','Develi Samatya'],'Akşam'],
['Cağ kebabı','Yatay şişte odun ateşinde dönen kuzu, küçük şişlerle gelir.','Bir iki şişle başlayın, yetince “tamam” deyin.',['Tarihi Erzurum Cağ Kebapçısı'],'Öğlen ve akşam'],
['Kuru fasulye','Kemik suyu ya da pastırmayla pişen tencere yemeği, yanında pilav ve turşu.','Tane bütün durur ama ağızda dağılır, suyu koyudur.',['Erzincanlı Ali Baba','Kanaat Lokantası','Bahar Restaurant'],'Öğlen'],
['Yöresel tencere yemekleri','Mevsime göre değişen Anadolu ev yemekleri.','Tezgâha bakın: çeşit az ve taze ise doğru yerdesiniz. 13.30’dan sonra seçenek azalır.',['Çiya Sofrası','Yanyalı Fehmi Lokantası','Şahin Lokantası','Mahir Lokantası','Kanaat Lokantası'],'Öğlen'],
['Köfte ve piyaz','Az baharatlı ızgara köfte, yanında fasulye piyazı.','Dışı mühürlü, içi pembeye yakın ve suludur.',['Köfteci Arnavut','Filizler Köftecisi','Tarihi Sultanahmet Köftecisi Selim Usta','Çukurcuma Köftecisi'],'Her zaman'],
['Mantı','Küçük kıymalı hamur, sarımsaklı yoğurt ve naneli tereyağı.','Hamuru ince, yoğurdu ılık olmalı.',['Sayla Mantı','Ficcin'],'Her zaman'],
['Sarıyer böreği','Elde açılan, kıymalı, fıstıklı ve üzümlü kol böreği.','Altı yağ bırakmaz, kesince kat kat ayrılır.',['Tarihi Sarıyer Börekçisi','Çengelköy Börekçisi'],'Sabah'],
['Su böreği','Haşlanmış yufkayla yapılan peynirli ya da kıymalı börek.','Üstü kızarmış, içi ıslak ama dağılmaz.',['Bilice Börekçisi','Yeniköy Börekçisi','Posus Baklava Börek'],'Sabah'],
['Boşnak böreği','Elde çekilen ince hamurdan, tepside dolanan kıymalı börek.','Yoğurtla yenir. Hamuru kâğıt gibi incedir.',['Prava Pita','Balkanika','Puff Börek'],'Sabah ve öğlen'],
['Çiğ börek','Kızgın yağda kabaran, içi çiğ konan kıymalı hamur.','Isırınca suyu akar, yağ çekmemiştir. Kâğıt peçete alın.',['Tarihi Odabaşı Çiğbörekçisi'],'Öğlene kadar'],
['Van kahvaltısı','Otlu peynir, murtuğa, kavut, bal ve kaymak.','Murtuğa sıcak gelmeli. İki kişiye bir serpme çoğu zaman yeter.',['Van Kahvaltı Evi'],'Hafta içi sabah'],
['Boğaz’da kahvaltı','Deniz kenarında bazlama, menemen ve sınırsız çay.','Manzara için gidilir. 10.00’dan önce oturun.',['Rumeli Kale Çay Bahçesi','Emek Cafe','Emirgan Sütiş','Sade Kahve','Tarihi Çınaraltı'],'Sabah'],
['Meyhane sofrası','Soğuk meze, ara sıcak, balık ve rakı.','Tepsiden göz kararı seçin, dört kişiye altı yedi soğuk meze yeter.',['Asmalı Cavit','Safa Meyhanesi','Agora Meyhanesi 1890','Refik','Karaköy Lokantası'],'Akşam, yer ayırtarak'],
['Balık ekmek ve balık dürüm','Izgara uskumru, soğan, roka.','Dürüm olanı közde ikinci kez çevrilir ve daha lezzetlidir.',['Tarihi Balık Dürümcü Mehmet Usta','Tarihi Eminönü Balık Ekmek'],'Her zaman'],
['Midye dolma','Baharatlı, kuş üzümlü pilavla dolu midye, bol limon.','Tezgâh soğuk ve devir hızlı olmalı. Yazın güneşte duran tezgâhtan yemeyin.',['Midyeci Ahmet'],'Akşam ve gece'],
['Kokoreç','Kömürde çevrilen kuzu bağırsağı, kekik ve pul biberle.','Kıyılmadan önce dışı kızarmış olmalı, ağır koku olmamalı.',['Reks Kokoreç','Çengelköy Kokoreççisi','Meydan Kokoreç'],'Gece'],
['Islak hamburger','Domates sosuna batmış, buharda bekleyen küçük hamburger.','Gece çıkışı yenir, bir tane yetmez.',['Kızılkayalar'],'Gece'],
['Kumpir','Fırında patates, tereyağı, kaşar ve garnitürler.','Az malzeme seçin, kaşarın iyice yedirildiğine bakın.',['Ortaköy Kumpircileri'],'Her zaman'],
['İşkembe ve kelle paça','Sarımsak ve sirkeyle ayarlanan sakatat çorbası.','Kokusu temiz, suyu beyaz ve dolgun olmalı.',['Paçacı Mahmut Usta','Tarihi Haliç İşkembecisi'],'Gece ya da sabah'],
['Turşu suyu','Bardakta, acılı ya da acısız.','Ev yapımı gibi ekşi ama genzi yakmaz. Tansiyonu olan az içsin, tuzludur.',['Özcan Turşuları','Asri Turşucu'],'Her zaman'],
['Baklava','Kat kat yufka, Antep fıstığı, sade yağ ve şerbet.','Çatal batınca hışırdar, tabakta şerbet göllenmez.',['Karaköy Güllüoğlu','Hafız Mustafa 1864'],'Her zaman'],
['Sütlü ve şerbetli lokanta tatlıları','Fırın sütlaç, kaymaklı ayva, kabak tatlısı.','Ayva ve kabak kışın yenir.',['Kanaat Lokantası','Şahin Lokantası','Erzincanlı Ali Baba'],'Kış'],
['Profiterol ve Kup Griye','İki eski pastane klasiği: çikolata soslu hamur topları, karamelli dondurma kupası.','Profiterol sosu ılık ve koyu gelir.',['İnci Pastanesi','Baylan Pastanesi'],'Öğleden sonra'],
['Boza','Darıdan mayalanan koyu, hafif ekşi içecek, üstünde tarçın ve leblebi.','Taze boza tatlıdır, bekledikçe ekşir.',['Vefa Bozacısı'],'Ekim ile nisan arası'],
['Kanlıca yoğurdu','Üstüne pudra şekeri ya da bal dökülen kıvamlı yoğurt.','Kaymağı ayrılır, kaşık dik durur.',['Tarihi Kanlıca Yoğurt Kafe','Cafe İsmailağa'],'Her zaman'],
['Dondurma','Sakızlı, limonlu, karadutlu İstanbul dondurması.','Renk soluksa meyve gerçektir.',['Dondurmacı Ali Usta','Kanaat Lokantası'],'Yaz'],
['Lokum, akide ve badem ezmesi','Hediyelik klasikler.','Taze lokum parmakla bastırınca geri gelir.',['Ali Muhiddin Hacı Bekir','Şekerci Cafer Erol','Bebek Badem Ezmesi'],'Her zaman'],
['Türk kahvesi','Cezvede ağır ateşte, bol köpüklü.','Şekerini sipariş verirken söyleyin. Telve otursun diye iki dakika bekleyin.',['Mandabatmaz','Fazıl Bey\'in Türk Kahvesi','Kurukahveci Mehmet Efendi'],'Her zaman'],
['Ekşi mayalı ekmek','Uzun mayalanan, kalın kabuklu ekmek.','Altına vurunca tok ses gelir. Ertesi gün daha lezzetlidir.',['Naan Bakeshop','Kovan Fırın','Bröd','Sour & Sweet','Fournos'],'Sabah'],
];
/* Balık takvimi: 1 = bulunur, 2 = en lezzetli dönem (ocak → aralık) */
const BALIK=[
['Hamsi','210000000012'],['Lüfer','210000001222'],['Palamut','100000002221'],['Kalkan','012221000000'],['İstavrit','111111111222'],
['Mezgit','222110000112'],['Barbun','000122221100'],['Sardalya','000000222100'],['Levrek','112211000111'],['Tekir','111111221111']];

/* ---------- Rotalar: [id, ad, süre, tanım, yürüyüş mü, [[mekân, ne yap]]] ---------- */
const ROTA=[
['kadikoy-carsi','Kadıköy Çarşı turu','3 saat, yürüyerek','Vapurdan inip aç karnına başlayın. Porsiyonları paylaşın.','walking',[['Özcan Turşuları','Bir bardak turşu suyuyla iştah açın'],['Halil Lahmacun','Kişi başı bir lahmacun'],['Çiya Sofrası','Karışık yöresel tabak, paylaşımlı'],['Fazıl Bey\'in Türk Kahvesi','Mola'],['Baylan Pastanesi','Kup Griye'],['Dondurmacı Ali Usta','Moda’ya yürüyüp dondurmayla sahile inin']]],
['tarihi-yarimada','Tarihi Yarımada’da öğle','4 saat, yürüyerek','Hafta içi 11.00 gibi başlayın. Tezgâhlar öğleden sonra boşalır.','walking',[['Dönerci Şahin Usta','Yarım porsiyon döner'],['Erzincanlı Ali Baba','Süleymaniye’ye çıkıp kuru fasulye'],['Vefa Bozacısı','Boza ve leblebi'],['Siirt Şeref Büryan','Hâlâ yeriniz varsa büryan'],['Kurukahveci Mehmet Efendi','Dönüşte kahve alın']]],
['beyoglu-aksami','Beyoğlu akşamı','Akşam, yürüyerek','Meyhane için önceden yer ayırtın.','walking',[['Şahin Lokantası','Erken geldiyseniz fırın sütlaç'],['Mandabatmaz','Koyu bir Türk kahvesi'],['Asmalı Cavit','Uzun masa, soğuk mezeler'],['İnci Pastanesi','Kapanmadan profiterol'],['Kızılkayalar','Gece kapanışı']]],
['halic','Balat ve Haliç sabahı','Yarım gün','Hafta içi sabahı seçin.','walking',[['Forno','Kahvaltı'],['Coffee Department','Filtre kahve'],['Köfteci Arnavut','Öğlen köfte piyaz'],['Pierre Loti Kahvesi','Eyüp’e geçip teleferikle manzaraya']]],
['bogaz-anadolu','Anadolu kıyısı','Tam gün, otobüs ya da vapurla','Üsküdar’dan Kanlıca’ya kıyı boyunca.','transit',[['Tarihi Kuzguncuk Fırını','Poğaça ve açma'],['Çengelköy Börekçisi','Börek alın'],['Tarihi Çınaraltı','Böreği çayla çınar altında yiyin'],['Tarihi Kanlıca Yoğurt Kafe','Pudra şekerli yoğurt'],['Bayramoğlu Döner','Dönüşte Kavacık’ta döner']]],
['bogaz-avrupa','Avrupa kıyısı','Yarım gün','Kahvaltı erken, börek taze olsun.','transit',[['Tarihi Sarıyer Börekçisi','Kıymalı börek'],['Emek Cafe','Deniz kenarında çay'],['Emirgan Sütiş','Bal kaymak, sonra koru yürüyüşü'],['Sade Kahve','Közde kahve'],['Bebek Badem Ezmesi','Eve bir kutu']]],
['uskudar-ogle','Üsküdar’dan Kuzguncuk’a','3 saat, yürüyerek','Öğlen lokanta, sonra sahil yürüyüşü.','walking',[['Kanaat Lokantası','Zeytinyağlı tabağı ve ayva tatlısı'],['Tarihi Kuzguncuk Fırını','Akşama poğaça'],['Gule Kafe','Bahçede kahve']]],
];
