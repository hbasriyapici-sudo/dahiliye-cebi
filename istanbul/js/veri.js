// Birlikte İstanbul — içerik. Alanların açıklaması: istanbul/README.md
const TUR={deniz:'Deniz',yuru:'Yürüyüş ve manzara',muze:'Müze ve tarih',sahne:'Sahne ve müzik',atolye:'Atölye',yemek:'Yeme içme',oyun:'Oyun ve spor',dinlen:'Dinlenme',uzak:'Günübirlik',ev:'Evde'};
const YAKA={A:'Avrupa',N:'Anadolu',D:'Adalar',U:'Şehir dışı',X:'Her iki yaka'};
const ETK=[];
// E(kimlik, ad, semt, yaka, tür, uygunluk "sevgili eş arkadaş" 0-3, dakika, bütçe 0-3, vakit g/b/a, mekân a/k/i, tempo 1-3, ek)
const E=(id,ad,semt,yaka,tur,kim,dk,but,vakit,ic,tempo,x)=>ETK.push({id,ad,semt,yaka,tur,kim:{s:+kim[0],e:+kim[1],a:+kim[2]},dk,but,vakit,ic,tempo,...x});

/* ---------- Deniz ---------- */
E('vapur-batim','Gün batımında vapur','Kadıköy, Eminönü, Beşiktaş','A','deniz','333',60,0,'b','i',1,{k:[41.0005,29.0190],
 oz:'İstanbul’un en ucuz ve en güzel yarım saati. Kadıköy’den Eminönü’ne ya da Karaköy’e geçerken güneş tarihi yarımadanın arkasına iner.',
 yap:['Gün batımından 20–30 dakika önce iskelede olun','Kadıköy’den binin, açık üst güvertede sol tarafa oturun','Çay ve simit alın, karşıda inip kısa bir yürüyüş yapın','Hava karardıktan sonra aynı hatla dönün: ışıklar bu kez öbür yönde'],
 s:'Aynı vapurla dönmek iki ayrı manzara verir; dönüşte içeride cam kenarı daha sıcaktır.',a:'Karşıda yemekle birleştirin: Karaköy’de tatlı ya da Kadıköy çarşısında tadım.',
 ip:['İstanbulkart’ta gidiş dönüş bakiyesi olsun','Lodosta seferler iptal olabilir, çıkmadan tarifeye bakın']});
E('uzun-bogaz','Uzun Boğaz turu ve Yoros Kalesi','Eminönü, Anadolu Kavağı','A','deniz','332',360,1,'g','i',2,{k:[41.0175,28.9745],iyi:[4,5,6,9,10],
 oz:'Şehir Hatları vapuruyla Boğaz’ı boydan boya geçip Anadolu Kavağı’nda mola verirsiniz. Yalıları sırayla görmenin en rahat yolu.',
 yap:['Sabah Eminönü Boğaz Hattı iskelesinden binin','Giderken bir kıyıyı, dönerken öbürünü izleyecek tarafa oturun','Anadolu Kavağı’nda önce Yoros Kalesi’ne çıkın, sonra yemek yiyin','Dönüş saatini inince iskeleden teyit edin'],
 s:'Dönüşte vapur yerine Kanlıca’da inip yoğurt molası verme seçeneğini tarifeden kontrol edin.',a:'Kaleye çıkış dik ama kısa; Karadeniz ağzı manzarası grup fotoğrafı için ideal.',
 ip:['Tek sefer olduğu için kaçırırsanız gün biter: 30 dakika erken gidin','Rüzgârlık şart'],
 d:'Kış tarifesinde (27 Haziran 2027’ye kadar) uzun ve kısa tur günde birer sefer. Kalkış saatini sehirhatlari.istanbul’dan kontrol edin.'});
E('kisa-bogaz','Kısa Boğaz turu','Eminönü','A','deniz','322',120,1,'g','i',1,{k:[41.0175,28.9745],
 oz:'Köprülere kadar gidip dönen, iki saatlik tur. Misafir gezdirirken ya da vakit azken uzun turun yerini tutar.',
 yap:['Öğleden sonraki seferi seçin, ışık daha yumuşaktır','Üst güvertede yer kapmak için erken binin','İnişte Mısır Çarşısı’na ya da Galata Köprüsü’ne geçin'],
 s:'Kışın termosla sıcak çikolata götürün.',a:'İstanbul’a ilk kez gelen arkadaş için en iyi açılış.',ip:['İskele çevresindeki çığırtkan teknelerle Şehir Hatları’nı karıştırmayın'],
 d:'Kış tarifesinde günde bir sefer; saat için sehirhatlari.istanbul.'});
E('mehtap','Mehtap turu','Boğaz','A','deniz','332',240,2,'a','i',1,{ay:[6,7,8,9],rez:1,
 oz:'Yaz cumartesilerinde akşam kalkan Şehir Hatları turu. Boğaz’ı gece ışıklarıyla görürsünüz.',
 yap:['Bileti önceden alın','Kalkış iskelesini biletten kontrol edin','İnce bir ceket alın: açık güverte yazın da serindir'],
 s:'Dolunaya yakın bir cumartesi seçin.',a:'Kalabalıksanız yan yana oturmak için erken binin.',ip:['Yalnız cumartesi akşamları yapılır'],gun:[6],
 d:'Kaynaklar kalkış iskelesi konusunda çelişiyor (Kadıköy ve Bostancı geçiyor). Mutlaka biletten bakın.'});
E('buyukada','Büyükada: Aya Yorgi ve büyük tur','Büyükada','D','deniz','333',420,1,'g','a',3,{k:[40.8743,29.1277],iyi:[4,5,6,9,10],
 oz:'Bisikletle ada turu, Aya Yorgi yokuşu ve ahşap köşkler. Hafta içi bambaşka bir yer.',
 yap:['İlk vapurlardan biriyle gidin','İskeleden köşklerin olduğu Çankaya Caddesi’ne yürüyün','Bisikletle ya da yürüyerek Lunapark Meydanı’na, oradan Aya Yorgi’ye çıkın','Dönüş vapurundan önce sahilde yemek yiyin'],
 s:'Aya Yorgi yokuşunu konuşmadan, dilek tutarak çıkma geleneği vardır.',a:'Bisiklet kiralayıp büyük turu birlikte dönün; yokuşlarda elde itmek serbest.',
 ip:['Yaz hafta sonu vapur ve yemek kuyruğu uzundur','Son vapur saatini gidişte not edin','Bisiklet frenlerini kiralamadan önce deneyin']});
E('heybeliada','Heybeliada: çam ve deniz','Heybeliada','D','deniz','332',360,1,'g','a',2,{k:[40.8767,29.1005],iyi:[4,5,6,9,10],
 oz:'Büyükada’nın sakin kardeşi. Çam ormanında düz yürüyüş yolu ve koylar.',
 yap:['İskeleden sola sahil boyu başlayın','Çam Limanı koyunda mola verin','Ruhban Okulu tepesine çıkan yolu manzara için yürüyün','Dönüşte iskelede çay için'],
 s:'Termos ve örtü alın, Çam Limanı’nda uzun oturun.',a:'Tam tur yürüyüşü için 2 saat ayırın.',ip:['Ormanda ateş yakmak yasaktır','Su ve atıştırmalığı iskelede alın, yukarıda seçenek azdır']});
E('burgazada','Burgazada ve Kalpazankaya','Burgazada','D','deniz','332',300,2,'gb','a',2,{k:[40.8803,29.0620],iyi:[5,6,7,8,9],
 oz:'Sait Faik’in adası. Küçük, sessiz; batı ucundaki Kalpazankaya gün batımıyla ünlü.',
 yap:['Sait Faik Abasıyanık Müzesi’ni gezin','Sahil yolundan Kalpazankaya’ya yürüyün (yaklaşık 40 dakika)','Gün batımını izleyin','Dönüş vapuruna pay bırakın'],
 s:'Yanınıza bir Sait Faik öykü kitabı alıp kayalıklarda birbirinize okuyun.',a:'Yazın yüzme molası eklenebilir.',ip:['Gün batımından sonraki vapur sayısı azdır, önce dönüşü planlayın','Müzenin açık günlerini önceden kontrol edin']});
E('kiz-kulesi','Kız Kulesi','Salacak, Üsküdar','N','deniz','321',120,2,'gb','i',1,{k:[41.0211,29.0041],
 oz:'Restorasyondan sonra müze olarak açılan kule. Kısa tekne geçişi, balkondan iki kıta manzarası.',
 yap:['Salacak’tan tekneyle geçin','Balkonu turlayın, iç sergiyi gezin','Dönüşte Salacak basamaklarında oturun'],
 s:'Gün batımından bir saat önce geçip dönüşte batışı kıyıdan izleyin.',a:'Fotoğraf için yeterli; uzun vakit gerektirmez.',ip:['Rüzgârda tekne seferi durabilir','Güncel saat ve ücret için kizkulesi.gov.tr']});
E('ozel-tekne','Özel tekne kiralama','Bebek, Kuruçeşme, Kadıköy','A','deniz','333',120,3,'ba','i',1,{k:[41.0768,29.0437],rez:1,iyi:[5,6,7,8,9,10],
 oz:'Saatlik kaptanlı tekne. Evlilik teklifi, yıl dönümü ya da bölüşülünce makul bir arkadaş kutlaması.',
 yap:['En az bir hafta önce iki üç firmadan yazılı teklif alın','Gün batımından 45 dakika önce kalkış isteyin','Yakıt, ikram ve ek saat ücretini teklife yazdırın','Kötü hava iptal koşulunu sorun'],
 s:'İki kişi için küçük tekne yeterlidir; fazla metrekareye para vermeyin.',a:'8–10 kişiye bölününce kişi başı bir restoran hesabına yaklaşabilir.',ip:['İşletme belgesi ve can yeleği sayısını sorun','Ön ödemede dekont ve yazılı sözleşme alın']});
E('kano-sup','Kano ya da kürek sörfü','Caddebostan, Şile, Kilyos','X','deniz','223',120,2,'g','a',3,{ay:[5,6,7,8,9],rez:1,
 oz:'Sakin sabah denizinde iki kişilik kano ya da SUP dersi.',
 yap:['Sabah erken saat seçin, rüzgâr öğleden sonra artar','Kısa eğitim ve can yeleği şart','Islanacak kıyafet, yedek ve havlu götürün'],
 s:'İki kişilik kano iletişim testidir: ritmi arkadaki kurar.',a:'Küçük bir yarış yapın, kaybeden kahvaltı ısmarlar.',ip:['Boğaz akıntısında eğitmensiz çıkmayın','Telefon için su geçirmez kılıf']});

/* ---------- Yürüyüş ve manzara ---------- */
E('salacak','Salacak’ta gün batımı','Üsküdar','N','yuru','333',90,0,'b','a',1,{k:[41.0235,29.0075],
 oz:'Güneş, Ayasofya ve Topkapı siluetinin arkasına iner; önde Kız Kulesi. Ücretsiz ve her mevsim.',
 yap:['Üsküdar meydanından sahile yürüyün (15 dakika)','Basamaklara gün batımından 30 dakika önce yerleşin','Sonra Üsküdar’da yemek ya da Beşiktaş vapuru'],
 s:'Kışın battaniye ve termos farkı yaratır.',a:'Çekirdek serbest, çöpü toplamak şart.',ip:['Hafta sonu yer bulmak için erken gidin','Basamaklar ıslakken kayar']});
E('moda','Moda sahili ve çarşı','Kadıköy','N','yuru','333',180,1,'gba','a',1,{k:[40.9795,29.0246],
 oz:'Kadıköy’den Moda burnuna yürüyüş, kayalıklarda oturma, çay bahçesi, ara sokaklarda plak ve kitapçı.',
 yap:['Kadıköy iskelesinden sahil boyu yürüyün','Moda çay bahçesinde mola verin','Gün batımını kayalıklarda izleyin','Bahariye üzerinden çarşıya dönün'],
 s:'Süreyya Operası’nda temsil varsa aynı akşama bağlayın.',a:'Plakçı ve sahaf turu: herkes bir başkasına 1 küçük hediye seçer.',ip:['Hafta sonu araçla gelmeyin, park yeri yoktur']});
E('kuzguncuk','Kuzguncuk’tan Çengelköy’e','Üsküdar','N','yuru','332',180,1,'g','a',2,{k:[41.0364,29.0300],iyi:[4,5,9,10],
 oz:'Renkli ahşap evler, bostan, köprü altından geçen sahil yolu ve tarihi çınarın altında çay.',
 yap:['Kuzguncuk’ta İcadiye Caddesi’ni ve bostanı gezin','Beylerbeyi’ne yürüyün, saray açıksa girin','Çengelköy’de çınar altında çay için'],
 s:'Acele etmeyin: bu rota fotoğraf değil sohbet rotası.',a:'Fırından alınan böreği çay bahçesinde yemek genelde serbest; yine de sorun.',ip:['Kaldırım yer yer dardır','Dönüşte sahil trafiği yerine vapura bakın']});
E('bebek-emirgan','Bebek’ten Emirgan’a sahil','Bebek, Rumeli Hisarı','A','yuru','333',150,1,'gb','a',2,{k:[41.0768,29.0437],
 oz:'Boğaz’ın en düz ve en manzaralı yürüyüşü: 5 kilometreye yakın, yol boyu deniz.',
 yap:['Bebek Parkı’ndan başlayın','Aşiyan ve Rumeli Hisarı önünden geçin','Baltalimanı üzerinden Emirgan’a varın','Emirgan’da çay ya da Sabancı Müzesi'],
 s:'Aşiyan yokuşundaki Tevfik Fikret’in evi kısa bir ek durak olabilir.',a:'Koşu tempolu yaparsanız 40 dakikada biter.',ip:['Karşıdan esen kuzey rüzgârına göre yön seçin']});
E('balat','Fener ve Balat sokakları','Fatih','A','yuru','323',180,1,'g','a',2,{k:[41.0295,28.9485],
 oz:'Yokuşlu, renkli sokaklar; patrikhane, kiliseler, sinagoglar ve antikacılar yan yana.',
 yap:['Fener iskelesinden başlayın','Kırmızı okul binasına (Fener Rum Lisesi) tırmanın','Merdivenli Yokuş ve antikacı sokaklarına inin','Haliç kıyısında bitirin'],
 s:'Müzayedeci dükkânlarda canlı satış izleyin, 1 parça alın.',a:'Fotoğraf yürüyüşü yapın: her sokakta tek kare hakkı.',ip:['Burası mahalle: kapı önünde ve çocuklarda izinsiz çekim yapmayın','Arnavut kaldırımı, düz taban ayakkabı']});
E('suleymaniye','Süleymaniye, Vefa ve Haliç','Fatih','A','yuru','323',180,1,'gb','i',2,{k:[41.0162,28.9640],
 oz:'Sinan’ın başyapıtı, arka avludan Haliç manzarası, karşısında kuru fasulye, ardından Vefa’da boza.',
 yap:['Camiyi namaz saatleri dışında gezin','Arka terastan Haliç ve Boğaz’ı izleyin','Karşı sıradaki kuru fasulyecilerde yemek','Vefa’ya yürüyüp boza için'],
 s:'Kanuni ve Hürrem türbelerinin hikâyesini önceden okuyup birbirinize anlatın.',a:'Yemek ortaya: fasulye, pilav, turşu, ayran.',ip:['Omuz ve diz örtülü olmalı, kadınlar için başörtüsü','Cuma öğlesi kalabalıktır','Boza asıl kış içeceğidir']});
E('galata','Galata ve Karaköy','Beyoğlu','A','yuru','333',180,2,'gba','i',2,{k:[41.0256,28.9741],
 oz:'Galata Kulesi, Serdar-ı Ekrem, Kamondo Merdivenleri, Bankalar Caddesi ve Karaköy’de tatlı.',
 yap:['Şişhane’den inerek başlayın, yokuş çıkmayın','Kuleye çıkacaksanız bileti önceden alın','SALT Galata’ya girin, ücretsiz','Karaköy’de baklava ya da kahve ile bitirin'],
 s:'Kuyruk uzunsa kuleyi bırakın: kulenin göründüğü bir teras çoğu zaman daha güzel.',a:'İstiklal’den başlayıp pasajları da ekleyin.',ip:['Kule çevresinde menüsüz mekâna oturmayın'],
 d:'Kule her gün açık. Bakanlık sayfasında kış saati 10.00–20.00, gişe 19.00; ticari rehberler daha geç saat yazıyor.'});
E('pierre-loti','Pierre Loti ve Eyüp','Eyüpsultan','A','yuru','322',150,1,'gb','a',1,{k:[41.0537,28.9336],
 oz:'Teleferikle çıkılan tepe kahvesi, Haliç’in kıvrımı ayağınızın altında.',
 yap:['Tramvayla Eyüpsultan Teleferik durağına gelin','Teleferikle çıkın, yürüyerek inin','Kahveden sonra Eyüpsultan Camii ve çarşısı'],
 s:'Hafta içi gün batımı en sakin zaman.',a:'Aynı gün Feshane ya da Miniatürk eklenebilir.',ip:['Hafta sonu teleferik kuyruğu uzun olabilir; taksi ya da yürüyüş alternatif']});
E('camlica','Çamlıca Tepesi ve Kule','Üsküdar','N','yuru','332',120,2,'ba','i',1,{k:[41.0278,29.0686],
 oz:'Şehrin en yüksek tepelerinden biri. Tepe ücretsiz; Çamlıca Kulesi’nin seyir katı biletli.',
 yap:['Açık hava seçin, pus manzarayı siler','Önce tepe bahçesinde yürüyün','Gün batımında ya kulede ya tepede olun'],
 s:'Işıklar yanana kadar kalın: asıl manzara gün batımından 30 dakika sonra.',a:'Tepe sosyal tesisi grup için uygun fiyatlıdır.',ip:['Görüş mesafesine çıkmadan bakın','Tepe rüzgârlıdır']});
E('otagtepe','Otağtepe (Fatih Korusu)','Beykoz','N','yuru','322',90,0,'gb','a',1,{k:[41.0935,29.0700],
 oz:'Fatih Sultan Mehmet Köprüsü’ne tepeden bakan koru. Ücretsiz ve az bilinir.',
 yap:['Kavacık tarafından girin','Seyir teraslarını dolaşın','Sonra Kanlıca’da yoğurt'],s:'Köprü ışıkları yanınca kalkın.',a:'Drone ve tripod kurallarını kapıda sorun.',ip:['Toplu taşımayla son bölüm yokuştur']});
E('kanlica','Kanlıca, Mihrabat ve Hıdiv Kasrı','Beykoz','N','yuru','332',210,2,'g','i',1,{k:[41.1030,29.0660],iyi:[4,5,9,10,11],
 oz:'Pudra şekerli yoğurt, koru yürüyüşü ve Hıdiv Kasrı’nın bahçesi.',
 yap:['İskelede Kanlıca yoğurdu yiyin','Mihrabat Korusu’ndan Boğaz’a bakın','Çubuklu’daki Hıdiv Kasrı’nda yürüyüp kahve için'],
 s:'Kasrın gül bahçesi haziran başında en iyi hâlindedir.',a:'Araçlı gidiyorsanız Otağtepe’yi ekleyin.',ip:['Hafta sonu kahvaltısı için yer ayırtın']});
E('emirgan','Emirgan Korusu','Sarıyer','A','yuru','332',150,0,'g','a',1,{k:[41.1085,29.0530],iyi:[4,5,10,11],
 oz:'Nisanda lale, sonbaharda sarı kızıl ağaçlar. Köşklerde çay molası.',
 yap:['Sabah 10.00’dan önce girin','Gölet, köşkler ve tepe yolunu dönün','Çıkışta Sabancı Müzesi’ne yürüyün'],
 s:'Nisan ortası hafta içi sabahı en güzel zamandır.',a:'Piknik alan kurallarını girişte sorun.',ip:['Lale zamanı hafta sonu trafiği kilitlenir, otobüsle ya da yürüyerek gidin'],
 d:'Lale zamanı nisan; 2026’da en yoğun dönem 10–20 Nisan öngörülmüştü. 2027 tarihi belediyeden henüz doğrulanmadı.'});
E('yildiz','Yıldız Parkı ve Yıldız Sarayı','Beşiktaş','A','yuru','332',180,1,'g','i',2,{k:[41.0489,29.0130],kap:[3],
 oz:'Şehrin ortasında koru, içinde Malta Köşkü; yukarıda II. Abdülhamid’in sarayı.',
 yap:['Barbaros tarafından saraya girin','Parka inip göletleri dolaşın','Ortaköy kapısından çıkıp sahile varın'],
 s:'Malta Köşkü terası yağmurda da iyidir.',a:'Çıkışta Ortaköy’de kumpir.',ip:['Yukarıdan aşağı yürüyün, tersi dik yokuştur'],
 d:'Saray çarşamba kapalı; park her gün açık.'});
E('belgrad','Belgrad Ormanı','Sarıyer','A','yuru','223',180,0,'g','a',3,{k:[41.1850,28.9840],iyi:[4,5,6,10,11],
 oz:'Neşet Suyu çevresinde altı kilometrelik orman parkuru; bentler ve göletler.',
 yap:['Sabah erken gidin','Parkuru saat yönünde dönün','Bahçeköy’de kahvaltı ya da gözleme'],
 s:'Ekim sonu ve kasım başı renkler en canlı.',a:'Koşu grubu için mesafe işaretli, ideal.',ip:['Kene mevsiminde (ilkbahar, yaz) uzun çorap giyin, dönüşte vücudu kontrol edin','Hafta sonu araç kuyruğu olur']});
E('arboretum','Atatürk Arboretumu','Sarıyer','A','yuru','331',150,1,'g','a',1,{k:[41.1760,28.9860],kap:[1],iyi:[4,5,10,11],
 oz:'Göl kenarında binlerce ağaç türü. Kasım başında kartpostal gibi.',
 yap:['Hafta içi sabah seçin','Göl turunu yapın, sonra yan patikalara girin','Yanına Belgrad Ormanı ya da Bahçeköy kahvaltısı ekleyin'],
 s:'Sessiz bir yer: kitap götürün.',a:'Top, müzik ve piknik için uygun değil.',ip:['İçeride piknik yapılmaz','Pazartesi kapalı olduğu bilinir; gitmeden teyit edin']});
E('polonezkoy','Polonezköy','Beykoz','N','yuru','332',300,2,'g','a',2,{k:[41.1130,29.2110],iyi:[4,5,6,10,11],
 oz:'Orman içinde eski Polonya köyü: kahvaltı, yürüyüş parkuru, kiraz zamanı festival.',
 yap:['Kahvaltı için yer ayırtın','Tabiat parkı parkurunda 5 km yürüyün','Zofia Teyze’nin Anı Evi açıksa uğrayın'],
 s:'Bir gecelik pansiyon kaçamağına çevrilebilir.',a:'Mangal ve voleybol alanı olan tesis seçin.',ip:['Toplu taşıma zayıf, araç gerekir']});
E('sur-yedikule','Surlar ve Yedikule','Fatih, Zeytinburnu','A','yuru','212',180,1,'g','a',2,{k:[40.9930,28.9230],
 oz:'Bizans kara surları, bostanlar ve Yedikule Hisarı.',
 yap:['Marmaray ile Kazlıçeşme ya da Yedikule çevresine gelin','Hisarı gezin','Sur boyunca Belgradkapı’ya yürüyün'],
 s:'Hisarda akşam konseri olup olmadığına bakın.',a:'Tarih meraklısı grup için rehberli yürüyüş arayın.',ip:['Sur üstüne çıkmayın, korkuluk yoktur','Sur dibinde hava kararınca yürümeyin']});
E('gundogumu','Gün doğumu ve simit','Ortaköy, Sarayburnu','A','yuru','332',90,0,'g','a',1,{k:[41.0473,29.0269],
 oz:'Güneş Anadolu yakasının arkasından doğar. Şehir boş, çay sıcak. Nöbet çıkışı için de birebir.',
 yap:['Gün doğumundan 20 dakika önce kıyıda olun','Fırından ilk simitleri alın','Sahilde yürüyüp kahvaltıya geçin'],
 s:'Yılda bir kez, yıl dönümü sabahı yapılacak küçük bir gelenek.',a:'Gece dışarıdaysanız günü burada bitirin.',ip:['Kışın gün doğumu 08.00’i geçer, uykunuzdan çalmaz']});
E('garipce','Garipçe ve Rumeli Feneri','Sarıyer','A','yuru','323',240,2,'g','a',1,{k:[41.2130,29.1100],iyi:[4,5,6,9,10],
 oz:'Boğaz’ın Karadeniz ağzında iki balıkçı köyü, kale kalıntısı, üçüncü köprü manzarası.',
 yap:['Garipçe’de köy kahvaltısı','Kaleye çıkıp köprüyü izleyin','Rumeli Feneri’nde balık ya da çay'],
 s:'Rüzgârlı kış günü bile etkileyici.',a:'Motosiklet ya da araç turu için klasik rota.',ip:['Hafta sonu kahvaltı sırası uzundur, 10.00’dan önce varın']});

/* ---------- Müze ve tarih ---------- */
E('topkapi','Topkapı Sarayı ve Harem','Sultanahmet','A','muze','322',240,2,'g','i',2,{k:[41.0115,28.9833],kap:[2],
 oz:'Avlular, Harem, Kutsal Emanetler ve Boğaz’a bakan teraslar. Yarım gün ister.',
 yap:['Açılışta girin, önce Harem’e gidin','Sonra hazine ve kutsal emanetler','Dördüncü avluda manzara molası','Gülhane Parkı’ndan çıkın'],
 s:'İftariye Kameriyesi iki kişilik en iyi fotoğraf noktası.',a:'Hepsini görmeye çalışmayın: üç bölüm seçip sindirin.',ip:['Arkeoloji Müzeleri hemen yanında ama aynı güne ikisi ağır gelir'],
 d:'Salı kapalı. Ekim 2026’dan beri kış gişe kapanışı 17.00.'});
E('dolmabahce','Dolmabahçe Sarayı','Beşiktaş','A','muze','332',180,2,'g','k',1,{k:[41.0392,29.0005],kap:[1],
 oz:'Kristal merdiven, Muayede Salonu ve Atatürk’ün odası. Yanında Resim Müzesi.',
 yap:['Sabah ilk saatte girin','Selamlık, sonra Harem bölümü','Saat Kulesi yanında deniz kenarı kahvesi'],
 s:'Resim Müzesi’ndeki Ayvazovski deniz resimlerini ayrıca görün.',a:'Çıkışta Beşiktaş çarşısında yemek.',ip:['İçeride fotoğraf kuralı sıkıdır'],d:'Pazartesi kapalı. Ekim 2026’dan beri kış gişe kapanışı daha erken.'});
E('arkeoloji','İstanbul Arkeoloji Müzeleri','Gülhane','A','muze','222',150,2,'g','k',1,{k:[41.0117,28.9814],
 oz:'Uzun restorasyondan yenilenerek çıktı: İskender Lahdi, Kadeş Antlaşması ve Çinili Köşk.',
 yap:['Gülhane tarafındaki yeni girişi kullanın','Lahitler salonundan başlayın','Eski Şark Eserleri ve Çinili Köşk ile bitirin','Gülhane Parkı’nda çay'],
 s:'Ağlayan Kadınlar Lahdi’nin önünde durup hikâyesini okuyun.',a:'Herkes bir eser seçip 2 dakikada anlatsın.',ip:['Bağımsız gezin: rehber uygulamasını önceden indirin'],
 d:'Eylül 2026 haberlerine göre restorasyon tamamlandı, ana giriş Gülhane tarafına taşındı.'});
E('yerebatan','Yerebatan Sarnıcı','Sultanahmet','A','muze','332',75,2,'g','k',1,{k:[41.0084,28.9779],
 oz:'336 sütun, loş ışık, suda yansıma ve Medusa başları. Yağmurlu günün kurtarıcısı.',
 yap:['Açılışta ya da kapanışa yakın gidin','Medusa başlarına kadar yürüyün','Çıkışta Ayasofya Meydanı’na geçin'],
 s:'Uzun pozlama için telefonu korkuluğa dayayın.',a:'Binbirdirek ya da Şerefiye Sarnıcı ile karşılaştırın.',ip:['Zemin ıslak, kaymaz ayakkabı','Aynı gün Topkapı ile birleşir (salı hariç)'],
 d:'Kasım 2026 haberine göre kışın 09.00–18.00. Eski kaynaklarda geçen 19.30 sonrası gece seansının sürdüğünü doğrulayamadım.'});
E('sultanahmet','Ayasofya ve Sultanahmet Meydanı','Sultanahmet','A','muze','222',180,1,'g','i',2,{k:[41.0086,28.9802],
 oz:'Ayasofya, Sultanahmet Camii ve Hipodrom bir arada. Erken saatte başka bir şehir.',
 yap:['08.00–09.00 arası meydanda olun','Camileri namaz saatleri dışında gezin','Hipodrom’da Dikilitaş ve Yılanlı Sütun','Soğukçeşme Sokağı’ndan Gülhane’ye inin'],
 s:'Soğukçeşme Sokağı sabahları boştur.',a:'Köfteyle bitirin; meydandaki menüsüz yerlerden uzak durun.',ip:['Kıyafet kuralı var','Ayasofya’nın ziyaret girişi ve ücret kuralları değişebiliyor, önceden bakın']});
E('pera','Pera Müzesi ve Beyoğlu','Tepebaşı','A','muze','333',120,1,'ga','k',1,{k:[41.0319,28.9752],kap:[1],
 oz:'Kaplumbağa Terbiyecisi, oryantalist koleksiyon ve iyi geçici sergiler.',
 yap:['Cuma akşamını seçin: geç saate kadar açık','Üst kattan aşağı gezin','Sonra Asmalımescit’te yemek'],
 s:'Cuma akşamı müze, ardından caz: hazır bir buluşma.',a:'Ücretsiz cuma akşamı arkadaş grubu için ideal.',ip:['Film programına da bakın'],
 d:'Pazartesi kapalı. 2026 rehberlerinde cuma 22.00’ye kadar açık ve 18.00 sonrası ücretsiz.'});
E('modern','İstanbul Modern','Karaköy','A','muze','333',150,2,'g','k',1,{k:[41.0262,28.9838],kap:[1],
 oz:'Renzo Piano tasarımı yeni bina, Türkiye modern sanatı ve çatıda sığ su havuzlu teras.',
 yap:['Koleksiyon katından başlayın','Çatı terasına çıkın','Galataport sahilinden yürüyün'],
 s:'Birer eser seçin, nedenini kahvede anlatın.',a:'Müze sineması programına bakın.',ip:['Galataport hafta sonu kalabalıktır, tramvayla gelin'],d:'Pazartesi kapalı, cuma uzatılmış saat.'});
E('arter','Arter','Dolapdere','A','muze','222',120,1,'g','k',1,{k:[41.0420,28.9790],kap:[1],
 oz:'Büyük ölçekli güncel sanat; ses, video ve yerleştirme. Kafesi ve kitapçısı iyi.',
 yap:['Taksim’den yürüyün ya da servis bilgisine bakın','İki sergi seçin','Kitapçıda vakit ayırın'],s:'Konuşacak çok şey çıkaran sergiler.',a:'Performans programını takip edin.',ip:['Ücretsiz gün ve saat uygulamasını sitesinden kontrol edin']});
E('sabanci','Sakıp Sabancı Müzesi','Emirgan','A','muze','332',150,2,'g','i',1,{k:[41.1060,29.0560],kap:[1],
 oz:'Boğaz’a bakan Atlı Köşk, hat koleksiyonu ve büyük geçici sergiler. Bahçesi tek başına değer.',
 yap:['Sergiyi gezin','Bahçede Boğaz’a karşı oturun','Emirgan Korusu ya da sahille birleştirin'],s:'Bahçe, gün batımından önceki saatte en güzel.',a:'Yaz caz ve film etkinliklerine bakın.',ip:['Otopark sınırlı'],d:'Pazartesi kapalı.'});
E('rahmi-koc','Rahmi M. Koç Müzesi','Hasköy','A','muze','223',180,2,'g','i',2,{k:[41.0420,28.9490],kap:[1],
 oz:'Denizaltı, klasik arabalar, uçak ve tren. Yetişkinleri çocuğa çeviren müze.',
 yap:['Otomobil salonuyla başlayın','Denizaltı turu için saat alın','Haliç kıyısında yemek'],s:'Nostaljik sokaktaki dükkânları atlamayın.',a:'Otomobil meraklısı arkadaşla yarım gün rahat geçer.',ip:['Denizaltı dar alandır, kapalı alan korkusu olana uygun değil']});
E('masumiyet','Masumiyet Müzesi ve Çukurcuma','Beyoğlu','A','muze','321',120,1,'g','k',1,{k:[41.0312,28.9800],kap:[1],
 oz:'Orhan Pamuk’un romanındaki aşkın eşyalarla kurulmuş hâli. Çevresi antikacı sokağı.',
 yap:['Romanı okuduysanız yanınıza alın: kitapta giriş damgası sayfası var','83 vitrini sırayla gezin','Çukurcuma antikacılarına çıkın'],
 s:'Kendi vitrininizi kurun: ilişkinizi anlatan 5 nesne seçin.',a:'Romanı okumuş arkadaşla çok daha iyi.',ip:['Küçük bir ev, kalabalık grupla gitmeyin']});
E('beylerbeyi','Beylerbeyi Sarayı','Üsküdar','N','muze','331',90,1,'g','k',1,{k:[41.0427,29.0400],kap:[1],
 oz:'Köprünün dibinde yazlık saray. Dolmabahçe’den küçük, daha samimi ve daha sakin.',
 yap:['Havuzlu salonu görün','Deniz köşklerine bakan bahçede yürüyün','Çengelköy’e devam edin'],s:'Manolya zamanı (haziran) bahçe için gidin.',a:'Kuzguncuk yürüyüşünün doğal durağı.',ip:['Tek başına kısa sürer, rotaya ekleyin'],d:'Pazartesi kapalı.'});
E('kasirlar','Küçüksu ve Ihlamur Kasırları','Beykoz, Beşiktaş','X','muze','321',90,1,'g','i',1,{kap:[1],
 oz:'Mücevher kutusu gibi iki küçük kasır: biri Boğaz kıyısında, biri Beşiktaş’ta bahçe içinde.',
 yap:['Birini seçin, ikisi ayrı yakada','İçini 30 dakikada gezin','Bahçesinde çay için'],s:'Küçüksu yaz akşamüstü, Ihlamur kış öğleni.',a:'Kısa bir buluşma için yeter.',ip:['Düğün çekimi yoğunluğu olabilir'],d:'Pazartesi kapalı (Milli Saraylar genel kuralı).'});
E('rumeli-hisari','Rumeli Hisarı','Sarıyer','A','muze','222',90,1,'g','a',3,{k:[41.0847,29.0563],kap:[1],
 oz:'Dört ayda yapılan kale; içinde ağaçlı teraslar ve Boğaz’ın en dar noktası.',
 yap:['Alt kapıdan girin','Teraslara çıkın','Sahilde kahvaltı ya da çay'],s:'Erguvan zamanı (nisan sonu, mayıs başı) gidin.',a:'Bol basamak, antrenman yerine geçer.',ip:['Yüksek merdivenlerde korkuluk eksik olabilir'],
 d:'Pazartesi kapalı. Bakanlık sayfasında kış saati 09.00–17.00, gişe bir saat önce kapanır.'});
E('salt-galata','SALT Galata','Karaköy','A','muze','222',90,0,'g','k',1,{k:[41.0246,28.9733],kap:[1],
 oz:'Eski Osmanlı Bankası binasında ücretsiz sergi, kütüphane ve kasa dairesi.',
 yap:['Kasa dairesine inin','Kütüphanede bir saat çalışın ya da okuyun','Kamondo Merdivenleri’ne çıkın'],s:'Birlikte sessizce okumak da bir buluşmadır.',a:'Ders ya da makale çalışma buluşması için uygun.',ip:['Kütüphane için kimlik gerekebilir']});
E('gazhane','Müze Gazhane','Kadıköy','N','muze','223',150,0,'ga','i',1,{k:[40.9945,29.0385],
 oz:'Dönüştürülmüş havagazı fabrikası: sergiler, tiyatro, kitapçı, çim alan.',
 yap:['Etkinlik takvimine bakıp gidin','Sergi alanlarını gezin','Çimde oturun ya da oyuna kalın'],s:'Şehir Tiyatroları oyunuyla birleştirin.',a:'Kutu oyunu ve sohbet için açık hava masaları.',ip:['Metro ve yürüyüşle ulaşmak araçtan kolay']});
E('feshane','Artİstanbul Feshane','Eyüpsultan','A','muze','212',90,0,'g','k',1,{k:[41.0450,28.9390],kap:[1],
 oz:'Haliç kıyısında eski fes fabrikasında büyük güncel sanat sergileri.',
 yap:['Açık sergi olup olmadığına bakın','Geziden sonra Haliç kıyısında yürüyün','Pierre Loti’ye bağlayın'],s:'Sahilde bisikletle gelin.',a:'Ücretsiz, kalabalık grup sorun olmaz.',ip:['Sergi değişim dönemlerinde kapalı olabilir']});
E('cam-billur','Beykoz Cam ve Billur Müzesi','Beykoz','N','muze','321',150,1,'g','i',1,{k:[41.1330,29.0960],kap:[1],
 oz:'Koru içindeki eski ahırlarda Osmanlı camı ve kristali. Şehirden uzak, sakin.',
 yap:['Müzeyi gezin','Koruda yürüyün','Beykoz sahilinde paça ya da balık'],s:'Çeşmibülbül desenlerini sevene gizli hediye fikri.',a:'Kanlıca rotasıyla birleşir.',ip:['Cam kırılgan, büyük çanta bırakılır'],d:'Milli Saraylar kuralına göre pazartesi kapalı; bu müze için ayrıca teyit edin.'});
E('miniaturk','Miniatürk','Sütlüce','A','muze','212',120,1,'g','a',1,{k:[41.0600,28.9490],iyi:[4,5,6,9,10],
 oz:'Türkiye’nin yapıları 1/25 ölçekte. Beklenenden eğlenceli.',
 yap:['Maketleri bilgi yarışması gibi gezin','Gittiğiniz ve gideceğiniz yerleri işaretleyin','Haliç’te yürüyün'],s:'Bir sonraki tatilinizi burada seçin.',a:'“Hangi şehir?” yarışması yapın.',ip:['Gölge az, yaz öğleninde gitmeyin']});

/* ---------- Sahne ve müzik ---------- */
E('tiyatro','Tiyatro akşamı','Kadıköy, Beyoğlu, Şişli','X','sahne','333',180,1,'a','k',1,{rez:1,ay:[10,11,12,1,2,3,4,5],
 oz:'Şehir Tiyatroları ve Devlet Tiyatroları fiyat olarak sinemaya yakın; özel tiyatrolar daha deneysel.',
 yap:['Şehir Tiyatroları bilet satış gününü takvime yazın','Oyundan 2 saat önce yakında yemek','Çıkışta 20 dakika yürüyüp konuşun'],s:'Yemek oyundan önce: sonrasında mutfaklar kapanır.',a:'Ayda bir kişi sırayla oyun seçsin.',ip:['Ucuz biletler satış günü dakikalar içinde biter','Geç kalan ara verilene kadar alınmaz']});
E('opera-bale','Opera ya da bale','Kadıköy, Taksim','X','sahne','331',180,2,'a','k',1,{rez:1,ay:[9,10,11,12,1,2,3,4,5,6],
 oz:'Süreyya Operası’nın 1920’lerden kalma salonu ya da AKM’nin kırmızı küresi.',
 yap:['İlk kez gidiyorsanız bale ya da bilinen bir opera seçin','Konuyu önceden okuyun','Kadıköy’de Moda, Taksim’de Beyoğlu ile birleştirin'],s:'Giyinip çıkmak için en iyi bahane.',a:'En ucuz yerlerden de keyif alınır.',ip:['Biletler aylık açılır ve çabuk tükenir'],d:'Program: operabale.gov.tr. Aylara göre değişir.'});
E('caz','Caz kulübü','Galata, Beyoğlu','A','sahne','333',180,3,'a','k',1,{k:[41.0262,28.9735],rez:1,
 oz:'Küçük salon, yakın sahne, dikkatli dinleyici.',
 yap:['Programı hafta başında kontrol edin','Sahneye yakın masa isteyin','Giriş ücreti ve asgari tüketimi sorun'],s:'Konuşmanın azaldığı, elin tutulduğu akşam.',a:'Müziği gerçekten dinleyenle gidin.',ip:['Set sırasında yüksek sesle konuşulmaz']});
E('konser','Canlı konser','Zorlu, Beyoğlu, Kadıköy','X','sahne','223',210,2,'a','k',3,{rez:1,
 oz:'Zorlu PSM’den küçük Kadıköy sahnelerine. Her hafta bir şey var.',
 yap:['Önce tarih, sonra sanatçı seçin','Dönüş ulaşımını baştan planlayın','Ön grubu kaçırmayın'],s:'Birbirinize sevdiğiniz birer sanatçıyı önceden dinletin.',a:'Biletleri tek kişi alsın, hesap aynı gün bölüşülsün.',ip:['Karaborsadan bilet almayın','Gece metrosu yalnız bazı hatlarda ve hafta sonu']});
E('acikhava','Açıkhava konseri','Harbiye','A','sahne','333',210,2,'a','a',2,{k:[41.0470,28.9900],ay:[6,7,8,9],rez:1,
 oz:'Harbiye Cemil Topuzlu’da yaz gecesi. Şehrin ortak anılarının yarısı burada.',
 yap:['Biletler haziranda hızla biter, erken alın','Minder ve ince ceket götürün','Nişantaşı’nda yemekle başlayın'],s:'Üst sıralar hem ucuz hem gökyüzüne yakın.',a:'Koro hâlinde söylenecek bir isim seçin.',ip:['Yağmur kuralı bilette yazar']});
E('standup','Stand-up ya da doğaçlama','Kadıköy, Beşiktaş, Beyoğlu','X','sahne','223',120,2,'a','k',1,{rez:1,
 oz:'Gülmek buzları eritir. Açık mikrofon geceleri hem ucuz hem sürprizli.',
 yap:['Açık mikrofon takvimine bakın','Ön sıra sataşılma riskidir, bilerek seçin','Sonrasında kısa bir tatlı molası'],s:'İlk buluşma için sinemadan iyi: sonra konuşacak şey olur.',a:'Kalabalık grup için ideal.',ip:['Yaş sınırı olabilir']});
E('sinema','Eski usul sinema','Kadıköy, Beyoğlu','X','sahne','322',150,1,'ga','k',1,{
 oz:'AVM yerine Kadıköy Sineması, Atlas 1948 ya da Beyoğlu’nun bağımsız salonları.',
 yap:['Gösterim programına bakın','Filmden önce telefonları kapatın','Çıkışta filmi puanlayın'],s:'Sırayla film seçin, veto hakkı ayda bir.',a:'Film kulübü kurun: ayda 1 film, 1 çorba.',ip:['Hafta içi gündüz matinesi daha ucuz ve boş']});
E('film-festivali','İstanbul Film Festivali','Beyoğlu, Kadıköy','X','sahne','223',180,1,'ga','k',1,{rez:1,ay:[4],
 oz:'Şehrin en büyük sinema buluşması. Bir günde iki üç film izlenir.',
 yap:['Program açıklanınca 5 film işaretleyin','Satış günü bilet alın','Filmler arasına yemek payı bırakın'],s:'Hafta içi gündüz seansı için izin kullanmaya değer.',a:'Herkes ayrı filme girip akşam anlatabilir.',ip:['Altyazı dilini seansta kontrol edin'],aralik:['2027-04-08','2027-04-18'],d:'46. festival 8–18 Nisan 2027 (İKSV duyurusu).'});
E('mac','Maç günü','Beşiktaş, Kadıköy, Seyrantepe','X','sahne','123',240,2,'ga','i',2,{rez:1,
 oz:'Stadyum havası ya da salonda voleybol ve basketbol: daha ucuz, daha yakından.',
 yap:['Stat için Passolig çıkarın','Voleybol ve basketbol biletlerine bakın','Maçtan 2 saat önce semtte olun'],s:'Futbolla arası olmayan eş için kadın voleybolu çok daha keyifli.',a:'Deplasmandaki arkadaşla karışık tribün seçin.',ip:['Maç günü semtte araç park etmeyin','Salona yabancı madde ve şişe alınmaz']});

/* ---------- Atölye ---------- */
E('seramik','Seramik atölyesi','Kadıköy, Beyoğlu, Üsküdar','X','atolye','332',120,2,'ga','k',1,{rez:1,
 oz:'Çarkta ya da elle birer kupa yapın. Pişirilip haftalar sonra teslim edilir; ikinci bir buluşma demektir.',
 yap:['Tek seanslık başlangıç atölyesi arayın','Sırlama ve fırın ücreti dahil mi sorun','Teslim tarihini not edin'],s:'Birbirinize kupa yapın, adını altına kazıyın.',a:'En kötü kupa ödülü verin.',ip:['Uzun tırnak ve bol kollu kıyafet işi zorlaştırır','Teslim 2–4 hafta sürebilir']});
E('yemek-atolyesi','Birlikte yemek kursu','Maslak, Kadıköy, Beyoğlu','X','atolye','333',180,3,'ga','k',2,{rez:1,
 oz:'İtalyan, suşi, ekşi maya ya da Ege mutfağı. Sonunda yaptığınızı yersiniz.',
 yap:['Uygulamalı olanı seçin, izlemeli olanı değil','Alerji ve beslenme kısıtını önceden yazın','Evde 1 hafta içinde tekrar edin'],s:'Görev değişin: genelde pişirmeyen bıçağı alsın.',a:'Dört kişi bir tezgâh tutun.',ip:['Malzeme ve içecek dahil mi sorun']});
E('ebru-cini','Ebru ya da çini','Üsküdar, Sultanahmet, Kadıköy','X','atolye','321',120,2,'g','k',1,{rez:1,
 oz:'Su üstünde desen ya da karo üstünde lale. El becerisi istemez, sonuç hep güzel.',
 yap:['Tek seanslık atölye seçin','Ebruyu kurutup çerçeveletin','Çini pişecekse teslim süresini sorun'],s:'İki ebruyu yan yana asın.',a:'Yurt dışından gelen arkadaş için çok iyi.',ip:['Boya çıkabilir, koyu giyin','İSMEK kurslarına da bakın: uzun ama ücretsiz']});
E('kahve','Kahve tadımı ve demleme','Karaköy, Kadıköy, Beşiktaş','X','atolye','222',90,2,'g','k',1,{rez:1,
 oz:'Üç çekirdek, üç demleme, bir sürü kelime. Kahveyi neden sevdiğinizi öğrenirsiniz.',
 yap:['Kavurma yapan bir kahveci seçin','Tadım ya da demleme atölyesi sorun','Beğendiğiniz çekirdekten alın'],s:'Evdeki sabah kahvesi kalıcı olarak düzelir.',a:'Kör tadım yapın, puanları karşılaştırın.',ip:['Öğleden sonra geç saatte uyku kaçırır']});
E('dans','Tango ya da salsa dersi','Beyoğlu, Kadıköy, Şişli','X','atolye','332',90,2,'a','k',3,{rez:1,
 oz:'Deneme dersi çoğu okulda uygun fiyatlı. İstanbul tangoda Avrupa’nın güçlü şehirlerinden.',
 yap:['Başlangıç deneme dersine yazılın','Kaymayan ama dönebilen taban seçin','Beğenirseniz milonga gecesi izleyin'],s:'Tango yavaş ve konuşmasız, salsa hızlı ve affedici.',a:'Partnersiz gelinir, derste eş değişir.',ip:['İlk derste ayağa basmak normaldir']});
E('cam','Cam atölyesi','Beykoz','N','atolye','322',180,3,'g','k',2,{rez:1,
 oz:'Boncuk, füzyon ya da üfleme. Beykoz’un cam geçmişine yakışan bir gün.',
 yap:['Cam Ocağı Vakfı programına ya da şehir içi füzyon atölyelerine bakın','Kapalı ayakkabı giyin','Beykoz sahiliyle birleştirin'],s:'Birer boncuk yapıp değiş tokuş edin.',a:'Küçük grup atölyesi pazarlıkla ucuzlar.',ip:['Sentetik kıyafet giymeyin, ateşle çalışılır']});
E('resim','Resim ve sohbet atölyesi','Kadıköy, Beşiktaş, Şişli','X','atolye','323',150,2,'a','k',1,{rez:1,
 oz:'Herkes aynı tabloyu yapar, hiçbiri birbirine benzemez.',
 yap:['Malzemesi dahil bir akşam seçin','Önlük isteyin','Sonuçları yan yana fotoğraflayın'],s:'Birbirinizin portresini yapın.',a:'Doğum günü için hazır program.',ip:['Akrilik kumaştan çıkmaz']});

/* ---------- Yeme içme ---------- */
E('kahvalti','Boğaz’da uzun kahvaltı','Rumeli Hisarı, Çengelköy, Beykoz','X','yemek','333',150,2,'g','i',1,{rez:1,
 oz:'Hafta sonunun klasiği. Püf noktası saat: 10.00’dan önce her şey kolay.',
 yap:['Bir gün önce yer ayırtın, deniz tarafı isteyin','Serpme yerine seçerek söyleyin: israf ve hesap azalır','Ardından sahilde yürüyün'],s:'Telefonsuz kahvaltı deneyin.',a:'Dört kişiye iki serpme çoğu zaman yeter, sorun.',ip:['Servis ücreti ve sınırsız çay koşulunu sorun','Pazar 11.00–14.00 trafiğinden kaçının']});
E('kadikoy-tadim','Kadıköy çarşısında tadım turu','Kadıköy','N','yemek','323',150,1,'ga','i',2,{k:[40.9903,29.0250],
 oz:'Turşucu, şarküteri, midye, kokoreç, lahmacun, tatlı. Her durakta bir porsiyonu bölüşün.',
 yap:['Balıkçılar çarşısından başlayın','En az 5 durak, her birinde tek porsiyon','Kahveyi Moda’da için','Kazananı oylayın'],s:'Bölüşmek kuralı romantik kılar.',a:'Kişi başı sabit bütçe koyun, en iyi bulan kazanır.',ip:['Midye ve deniz ürününü kalabalık, devri hızlı yerden alın','Turşu suyunu tansiyonu olan az içsin']});
E('meyhane','Meyhane akşamı','Beyoğlu, Kadıköy, Kumkapı','X','yemek','323',210,3,'a','k',1,{rez:1,
 oz:'Meze ortaya, sohbet uzun. Fasıllı ya da sessiz olanını baştan seçin.',
 yap:['Fiks menü mü alakart mı sorun','Mezeyi tepsiden az seçin, sonra ekleyin','Ara sıcaktan sonra ana yemeğe gerek kalmayabilir'],s:'Fasılsız, küçük bir meyhane: konuşmak için.',a:'6 kişi ve üzeri için fiks menü hesap tartışmasını bitirir.',ip:['İçecekse araçla gelmeyin','Kuver ve servis ücretini önceden öğrenin']});
E('ozel-masa','Özel gün yemeği','Beyoğlu, Nişantaşı, Boğaz','X','yemek','331',180,3,'a','k',1,{rez:1,
 oz:'Yıl dönümü, doğum günü ya da “iyi ki” demek için bir masa. Michelin Rehberi İstanbul’u kapsıyor, seçmek kolay.',
 yap:['İki üç hafta önce yer ayırtın','Özel günü rezervasyonda yazın','Tadım menüsünde süreyi sorun','İptal koşulunu okuyun'],s:'Bib Gourmand listesi aynı özenin daha uygun fiyatlısıdır.',a:'Öğle menüsü akşamdan belirgin ucuz olabilir.',ip:['Kıyafet kuralına bakın','Kart provizyonu alınabilir']});
E('tatli-turu','Tatlı ve baklava turu','Karaköy, Beyoğlu','A','yemek','333',90,1,'ga','i',1,{k:[41.0230,28.9770],
 oz:'Baklava, profiterol, muhallebi. Yemeği atlayıp doğrudan tatlıya geçenler için.',
 yap:['Karaköy’de baklava: dörtte bir porsiyon isteyin','Tünel ile İstiklal’e çıkın','Profiterol ya da muhallebi ile bitirin'],s:'Tek tabak iki çatal.',a:'Kör baklava tadımı: fıstıklı, cevizli, kuru.',ip:['Arada yürümek hem keyif hem kan şekeri için iyi']});
E('bahariye-cay','Çay bahçesi ve tavla','Moda, Çengelköy, Emirgan','X','yemek','233',120,0,'gb','a',1,{
 oz:'Bir tavla, iki çay. Programsız programların en iyisi.',
 yap:['Deniz gören bir çay bahçesi seçin','Tavla sorun ya da yanınızda götürün','Beş parti oynayın'],s:'Kaybeden haftanın yemeğini yapar.',a:'Turnuva tablosu tutun.',ip:['Hafta sonu masa bekletmeyin, kalabalıkta bir saat yeter']});

/* ---------- Oyun ve spor ---------- */
E('bisiklet','Sahilde bisiklet','Caddebostan, Florya','X','oyun','223',120,1,'gb','a',3,{k:[40.9630,29.0610],iyi:[4,5,6,9,10],
 oz:'Fenerbahçe’den Maltepe’ye ya da Yeşilköy’den Florya’ya düz ve kesintisiz yol.',
 yap:['İSBİKE ya da kiralık bisiklet durağını kontrol edin','Gün batımına doğru batıya sürün','Yol sonunda dondurma'],s:'Yan yana değil art arda sürün, mola sık olsun.',a:'30 km hedefi koyun.',ip:['Kask takın','Hafta sonu yaya yoğun, sabah erken çıkın']});
E('kacis','Kaçış oyunu','Kadıköy, Beşiktaş, Beyoğlu','X','oyun','223',75,2,'ga','k',2,{rez:1,
 oz:'60 dakika, bir oda, bir sürü kilit. Ekip ruhunun röntgeni.',
 yap:['İlk kez ise korkusuz tema seçin','Bulduğunuz her şeyi yüksek sesle söyleyin','Takılınca ipucu isteyin'],s:'İki kişi için kolay ya da orta zorluk.',a:'En iyi sayı 4; fazlası birbirine çarpar.',ip:['Korku temasında aktör teması olup olmadığını sorun','Epilepsi ve kapalı alan korkusu varsa önceden bildirin']});
E('kutu-oyunu','Kutu oyunu kafesi','Kadıköy, Beşiktaş','X','oyun','223',180,1,'ga','k',1,{
 oz:'Yüzlerce oyun, oyunu öğreten görevli, saatlik ücret. Yağmurun en iyi arkadaşı.',
 yap:['Kişi sayısını söyleyip öneri isteyin','Kısa bir oyunla ısının','Sonra uzun strateji oyunu'],s:'İki kişilik oyun isteyin: Patchwork, Azul gibi.',a:'Codenames ve Dixit kalabalık için ideal.',ip:['Hafta sonu akşamı yer ayırtın']});
E('tirmanma','Kapalı tırmanış','Maslak, Kadıköy, Ataşehir','X','oyun','223',120,2,'ga','k',3,{
 oz:'Boulder salonunda ip gerekmez, ayakkabı kiralanır, ilk derste eğitmen gösterir.',
 yap:['Tanıtım seansı alın','Düşmeyi öğrenerek başlayın','Sonrasında protein ve pizza'],s:'Birbirinizin rotasını okuyun.',a:'Renklere göre seviye yarışı.',ip:['Yüzükleri çıkarın','Omuz ve bilek sorunu olan hafif başlasın']});
E('buz-pateni','Buz pateni','Kapalı pistler','X','oyun','332',90,2,'ga','k',3,{iyi:[11,12,1,2,3],
 oz:'Kalıcı ve mevsimlik pistler. Kenara tutunmak serbest.',
 yap:['Halk seansı saatini kontrol edin','Kalın çorap ve eldiven','45 dakika kayın, sonra sıcak bir şey için'],s:'El ele kaymak için yeterli bahane.',a:'Video çekin, düşüşler değerlidir.',ip:['Bilek desteği için paten bağcığını sıkın','Kemik erimesi ya da kan sulandırıcı kullananlar için uygun değil']});
E('padel','Padel, tenis ya da halı saha','İki yakada','X','oyun','123',90,2,'ga','i',3,{rez:1,
 oz:'Padel iki saatte öğrenilir, dört kişi ister. Tenis iki, halı saha on dört.',
 yap:['Kortu hafta içi gündüz ucuza alın','Raket kiralanır mı sorun','Isınmayı atlamayın'],s:'Karma çift olarak başka bir çifte karşı oynayın.',a:'Sabit haftalık saat alın, program kendiliğinden yürür.',ip:['Uzun aradan sonra ilk maçta tempoyu düşük tutun']});
E('bowling','Bowling ve atari salonu','AVM salonları','X','oyun','223',120,2,'ga','k',2,{
 oz:'Yetenek gerektirmeyen rekabet. Hava kötü, grup karışıksa güvenli seçim.',
 yap:['Hafta içi indirimlerine bakın','İki oyun yeter','Atari köşesinde bitirin'],s:'Kaybeden ertesi günkü kahvaltıyı hazırlar.',a:'Takımları karıştırın.',ip:['Hafta sonu pist için sıra alın']});

/* ---------- Dinlenme ---------- */
E('hamam','Tarihi hamam','Sultanahmet, Tophane','A','dinlen','222',120,3,'ga','k',1,{k:[41.0268,28.9805],rez:1,
 oz:'Mimar Sinan hamamlarında kese, köpük ve göbek taşı.',
 yap:['Kadın ve erkek düzenini baştan sorun','Yemekten 1–2 saat sonra gidin','Çıkışta bol su ve yarım saat dinlenme'],
 s:'Çift kısımlı hamamlarda aynı saate girip çıkışta buluşun; aynı odada uygulama isteyen çiftler otel spasına baksın.',a:'Gelin ya da damat hamamı için grup fiyatı sorun.',
 ip:['Gebelik, kontrolsüz tansiyon ve kalp hastalığında sıcak bölümden kaçının','Tek kısımlı hamamlarda gündüz kadınlara, akşam erkeklere ayrılabilir']});
E('spa','Yarım gün spa','Otel spaları','X','dinlen','331',210,3,'ga','k',1,{rez:1,
 oz:'Havuz, sauna ve çift masajı. Yoğun bir haftanın ardından en iyi yatırım.',
 yap:['Hafta içi gündüz paketlerine bakın','Masajdan önce havuz','Sonrasına program koymayın'],s:'Çift odası ayrıca rezerve edilir.',a:'Günlük tesis kullanımı masajsız daha uygun olur.',ip:['Havlu, terlik, bone dahil mi sorun']});
E('kitap-plak','Sahaf ve plakçı avı','Kadıköy, Beyoğlu','X','dinlen','332',120,1,'g','k',1,{
 oz:'Akmar Pasajı, Aslıhan Pasajı, Beyazıt Sahaflar. Küçük bütçe, büyük keşif.',
 yap:['Birbirinize küçük bir bütçe verin','30 dakika ayrılın, hediye bulun','Kahvede açın'],s:'İlk sayfaya tarih ve not yazın.',a:'En tuhaf kitap yarışması.',ip:['Nakit bulundurun','Pazar günleri bazı dükkânlar kapalı']});
E('kapalicarsi','Kapalıçarşı’da hazine avı','Beyazıt','A','dinlen','223',150,1,'g','k',2,{k:[41.0107,28.9681],kap:[0],
 oz:'Plansız girince yorucu, görevle girince oyun.',
 yap:['Beş maddelik liste yapın: en eski dükkân, en iyi çay, bir bakır ustası…','Bir saat sonra Zincirli Han’da buluşun','Mısır Çarşısı’na yokuş aşağı inin'],s:'Hanların avlularını arayın, kalabalıktan kaçış orada.',a:'İki takım, tek liste.',ip:['İlk fiyatı kabul etmeyin','Resmî tatillerde de kapalı olabilir'],d:'Pazar kapalı.'});
E('ferikoy','Feriköy antika pazarı','Şişli','A','dinlen','323',120,1,'g','i',1,{k:[41.0535,28.9860],gun:[0],
 oz:'Pazar günleri antika ve eski eşya. Cumartesi aynı yerde organik pazar.',
 yap:['11.00’den önce gidin','Önce bir tur bakın, sonra pazarlık','Bomonti’de kahve'],s:'Eviniz için tek bir parça seçin.',a:'Belirli bir bütçeyle en ilginç eşyayı bulan kazanır.',ip:['Nakit taşıyın','Yağmurda tezgâh azalır']});
E('barinak','Barınakta gönüllü gün','Belediye barınakları','X','dinlen','223',180,0,'g','a',2,{rez:1,
 oz:'Köpek gezdirmek, mama taşımak. Günün sonunda en iyi hissettiren etkinlik.',
 yap:['Barınağı arayıp ziyaret ve gönüllü saatini sorun','Eski kıyafet giyin','Mama ve eski battaniye götürün'],s:'Birlikte iyilik yapmak unutulmuyor.',a:'Araba paylaşıp daha çok mama taşıyın.',ip:['Tetanos aşınız güncel olsun','Isırık ya da tırmalamada yarayı 15 dakika sabunlu suyla yıkayıp aynı gün sağlık kuruluşuna başvurun']});

/* ---------- Günübirlik ---------- */
E('agva','Ağva ve Şile','Şile','U','uzak','332',600,2,'g','a',1,{k:[41.1370,29.8570],iyi:[5,6,7,8,9,10],
 oz:'Göksu Deresi’nde kano, Gelin Kayası, Şile feneri. Bir gece kalınırsa tam tatil.',
 yap:['07.30–08.00 arası yola çıkın','Önce Ağva: kahvaltı ve dere','Öğleden sonra Kilimli yürüyüşü ya da plaj','Dönüşte Şile fenerinde gün batımı'],s:'Dere kenarında iskeleli küçük otel arayın.',a:'Araç paylaşınca çok uygun.',ip:['Karadeniz’de çeken akıntı ölümcüldür: cankurtaransız yerde ve dalgada yüzmeyin','Yaz pazar akşamı dönüş trafiği 3 saati bulabilir']});
E('bursa','Bursa günübirlik','Bursa','U','uzak','223',720,2,'g','i',2,{k:[40.1830,29.0620],
 oz:'Deniz otobüsü ya da araçla: Ulu Cami, Koza Han, iskender, Cumalıkızık. Kışın Uludağ.',
 yap:['Sabah ilk seferi alın','Ulu Cami ve Koza Han','İskender molası','Cumalıkızık ya da teleferik'],s:'Koza Han’da çay, ipek bir hediye.',a:'Kışın kayak günü için turlara bakın.',ip:['Deniz otobüsü rüzgârda iptal olur, dönüş için otobüs yedeği bilin']});
E('sapanca','Sapanca ve Maşukiye','Sakarya, Kocaeli','U','uzak','332',540,2,'g','a',1,{k:[40.6900,30.2700],iyi:[4,5,10,11,12,1],
 oz:'Göl kenarı, dere üstünde alabalık, sonbahar ormanı.',
 yap:['Göl kenarında kahvaltı','Maşukiye’de şelale yürüyüşü','Kışın Kartepe’ye çıkın'],s:'Bungalov kaçamağı için hafta içi seçin.',a:'Kartepe’de kızak.',ip:['Kiralık evde işletme belgesi ve yorum kontrolü yapın','Kar yağınca zincir bulundurun']});
E('edirne','Edirne günübirlik','Edirne','U','uzak','223',720,2,'g','i',2,{k:[41.6780,26.5590],iyi:[4,5,6,9,10],
 oz:'Selimiye, Sultan II. Bayezid Sağlık Müzesi, Meriç köprüsünde gün batımı, tava ciğer.',
 yap:['Erken çıkın','Selimiye ve çarşılar','Ciğer molası','Darüşşifa’daki Sağlık Müzesi','Meriç kıyısında gün batımı'],s:'Karaağaç’ta kahve ile bitirin.',a:'Hekim arkadaşla Sağlık Müzesi başlı başına sebep.',ip:['Selimiye’de restorasyon sürüyor olabilir']});

/* ---------- Evde ---------- */
E('ev-sinema','Evde tema gecesi','Ev','X','ev','333',180,0,'a','k',1,{
 oz:'Bir ülke seçin: filmi, yemeği ve müziği oradan olsun.',
 yap:['Ülkeyi kura ile seçin','Tek bir yemeği birlikte yapın','Filmi 21.00’den önce başlatın'],s:'Telefonlar başka odada.',a:'Herkes bir tabak getirsin.',ip:['Yorgun günde yemeği sipariş edin, film kalsın']});
E('ev-yemek','Tarif düellosu','Ev','X','ev','233',150,1,'a','k',2,{
 oz:'Aynı üç malzeme, iki tabak, bir jüri.',
 yap:['Üç malzemeyi birlikte seçin','45 dakika süre tutun','Sunum, lezzet, yaratıcılık: 10 üzerinden'],s:'Jüri yoksa birbirinizi puanlayın, kavga etmeyin.',a:'İki takım, bir hakem.',ip:['Kaybeden bulaşığı yıkar']});
E('ev-ani','Anı ve plan gecesi','Ev','X','ev','331',120,0,'a','k',1,{
 oz:'Yılın fotoğraflarından 30 tane seçin, gelecek 3 ay için 3 etkinlik yazın.',
 yap:['Ortak albüm oluşturun','Her biriniz 15 fotoğraf seçin','Bu uygulamadan 3 etkinliği plana ekleyin'],s:'Fotoğrafları bastırıp deftere yapıştırın.',a:'Uzaktaki arkadaşla görüntülü yapılabilir.',ip:['Yılda iki kez tekrarlayın']});

/* ---------- Hazır rotalar: R(kimlik, ad, kim, başlangıç, açıklama, duraklar [etkinlik kimliği | null, başlık, dakika, sonrasına yol dk, not], ek) ---------- */
const ROTA=[];
const R=(id,ad,kim,bas,oz,dur,x={})=>ROTA.push({id,ad,kim,bas,oz,dur,...x});
R('r-ilk','İlk buluşma: kaçış yolu açık','s','15:00','Kısa, halka açık, sohbet odaklı. İyi giderse uzar, gitmezse kahvede biter.',[
 ['salt-galata','SALT Galata',50,10,'Ücretsiz; konuşacak konu hazır'],[null,'Karaköy’de kahve',60,10,'Karar noktası: devam mı?'],['vapur-batim','Karaköy’den Kadıköy’e vapur',40,10,'Açık güverte'],['kadikoy-tadim','Çarşıda küçük tadım',90,0,'Hesabı bölüşmek kolay']]);
R('r-yildonumu','Yıl dönümü akşamı','se','15:00','Gündüz sakin, akşam özenli. Yemeği iki hafta önce ayırtın.',[
 ['dolmabahce','Dolmabahçe ya da Resim Müzesi',75,20,'Kış gişe saatine dikkat'],[null,'Eve ya da otele uğrayıp hazırlanma',60,30,'Acele etmemek programın parçası'],['ozel-masa','Ayırttığınız masa',150,10,'Özel günü rezervasyonda yazın'],[null,'Boğaz kenarında kısa yürüyüş',30,0,'']]);
R('r-es-rutin','Eşinle rutini kıran cuma','e','18:00','İş çıkışı, çocuk ya da nöbet arasına sığan dört saat.',[
 ['pera','Pera Müzesi, cuma akşamı',75,10,'Cuma geç saate kadar açık'],[null,'Asmalımescit’te yemek',90,10,'19.30 için yer ayırtın'],['caz','Caz kulübünde ilk set',90,0,'Masa için arayın']],{gun:[5]});
R('r-anadolu','Anadolu yakasında yavaş pazar','se','10:00','Karşıya geçmeden tam gün.',[
 ['kahvalti','Çengelköy’de kahvaltı',90,10,'10.00 için yer ayırtın'],['beylerbeyi','Beylerbeyi Sarayı',75,15,''],['kuzguncuk','Kuzguncuk sokakları',75,20,'Bostan ve ahşap evler'],['salacak','Salacak’ta gün batımı',60,0,'Saati gün batımına göre kaydırın']]);
R('r-tarihi','Tarihi yarımada, yorulmadan','sea','09:00','Üç büyük durak, aralarda yürüyüş en çok 10 dakika.',[
 ['yerebatan','Yerebatan, açılışta',60,5,''],['sultanahmet','Ayasofya ve meydan',75,10,''],[null,'Öğle yemeği',60,10,'Meydandan bir sokak uzaklaşın'],['topkapi','Topkapı Sarayı',150,10,'Önce Harem'],[null,'Gülhane Parkı’nda çay',40,0,'']]);
R('r-yagmur','Yağmurlu gün planı','sea','12:00','Tramvay hattında, neredeyse hiç ıslanmadan.',[
 ['modern','İstanbul Modern',120,10,''],[null,'Karaköy’de geç öğle yemeği',60,10,''],['salt-galata','SALT Galata',45,10,'Kasa dairesi'],['tatli-turu','Baklava molası',40,30,''],['sinema','Atlas 1948 ya da Kadıköy Sineması',140,0,'']]);
R('r-arkadas','Arkadaşlarla yemek ve oyun','a','15:00','Dört ile sekiz kişi arası için.',[
 ['kacis','Kaçış oyunu',75,10,'İki takım, aynı oyun'],['kadikoy-tadim','Kadıköy tadım yarışması',120,10,'Kişi başı sabit bütçe'],['kutu-oyunu','Kutu oyunu kafesi',120,0,'Kaybeden takım tatlı ısmarlar']]);
R('r-ucretsiz','Sıfır bilet günü','sea','11:00','Yalnız İstanbulkart ve çay parası.',[
 ['salt-galata','SALT Galata',60,30,''],['suleymaniye','Süleymaniye ve Haliç terası',75,20,''],[null,'Eminönü’nden Üsküdar’a vapur',25,10,''],['salacak','Salacak’ta gün batımı',75,0,'Termos götürün']]);
R('r-ada','Ada günü','sea','08:30','Kalabalıktan bir vapur önde.',[
 [null,'Vapur: Kadıköy, Bostancı ya da Kabataş',60,0,'Dönüş saatini not edin'],['buyukada','Büyükada turu ve Aya Yorgi',240,10,'Yokuşu öğlen sıcağından önce çıkın'],[null,'Sahilde geç öğle yemeği',75,10,''],[null,'Dönüş vapuru',60,0,'']]);
R('r-kuzey','Kuzeyde orman ve deniz','sea','09:00','Araçlı, doğa ağırlıklı.',[
 ['garipce','Garipçe’de kahvaltı',100,30,'10.00’dan önce'],['belgrad','Belgrad Ormanı parkuru',110,25,'6 km, düz'],['emirgan','Emirgan Korusu',60,5,''],['bebek-emirgan','Sahilde gün batımı yürüyüşü',60,0,'']]);
R('r-nobet','Nöbet sonrası hafif program','sea','14:00','Uykudan sonra, düşük tempo, erken bitiş. Uykusuz araç kullanmayın.',[
 ['bahariye-cay','Çay bahçesi',75,10,''],['moda','Moda’da kısa yürüyüş',60,15,''],[null,'Erken akşam yemeği',60,0,'21.00’de evde']]);
R('r-yazgece','Yaz gecesi','sea','17:30','Haziran ile eylül arası.',[
 [null,'Nişantaşı ya da Maçka Parkı’nda buluşma',60,10,''],[null,'Erken yemek',75,15,''],['acikhava','Harbiye Açıkhava konseri',180,0,'Minder ve ceket']],{ay:[6,7,8,9]});

/* ---------- Mevsim takvimi ---------- */
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const MEVSIM=[
 ['Sahne ve müze ayı. Erken gün batımı, kısa programlar.',['opera-bale','tiyatro','hamam','suleymaniye','buz-pateni']],
 ['14 Şubat için masayı ocakta ayırtın ya da bir gün önce kutlayın. 2027’de Ramazan şubatta başlıyor: iftar saatinde trafik ve masa bulmak zor.',['yemek-atolyesi','caz','seramik','pera','buz-pateni']],
 ['Ramazan Bayramı 9–11 Mart. Ay sonunda erken bahar yürüyüşleri.',['modern','arkeoloji','kuzguncuk','kutu-oyunu','sinema']],
 ['Yılın en dolu ayı: laleler, film festivali, ay sonunda erguvanlar.',['emirgan','film-festivali','yildiz','kuzguncuk','bebek-emirgan']],
 ['Erguvan zamanı ay başında. Kurban Bayramı 16–19 Mayıs; adalar henüz kalabalık değil.',['uzun-bogaz','heybeliada','rumeli-hisari','polonezkoy','arboretum']],
 ['Uzun akşamlar ve açık hava sahneleri başlıyor.',['acikhava','burgazada','kanlica','vapur-batim','bisiklet']],
 ['Sıcak: sabah erken ya da gün batımından sonra çıkın.',['mehtap','acikhava','kano-sup','agva','yerebatan']],
 ['Şehir boşalır, trafik hafifler. Müzeler sakin.',['burgazada','camlica','mehtap','ozel-tekne','moda']],
 ['Denizin en güzel ayı; kalabalık biter, sıcaklık kalır.',['buyukada','kano-sup','uzun-bogaz','garipce','balat']],
 ['Tiyatro sezonu açılır, orman renk değiştirmeye başlar.',['belgrad','tiyatro','polonezkoy','miniaturk','edirne']],
 ['İlk iki hafta arboretum ve Belgrad Ormanı en renkli dönemde.',['arboretum','belgrad','kitap-plak','konser','hamam']],
 ['Işıklar, kış pistleri, yılbaşı hediyesi için atölyeler.',['seramik','buz-pateni','galata','opera-bale','ev-ani']]];
const OZEL=[['2027-02-08','2027-02-08','Ramazan başlangıcı','İftar saati öncesi yola çıkmayın'],['2027-02-14','2027-02-14','Sevgililer Günü','Pazar; rezervasyonu ocakta yapın'],['2027-03-09','2027-03-11','Ramazan Bayramı','Müzelerin çoğu ilk gün kapalı olabilir'],['2027-04-08','2027-04-18','46. İstanbul Film Festivali','İKSV duyurusu'],['2027-04-23','2027-04-23','23 Nisan','Cuma, üç günlük hafta sonu'],['2027-05-16','2027-05-19','Kurban Bayramı','Son gün 19 Mayıs ile çakışıyor'],['2027-08-30','2027-08-30','Zafer Bayramı','Pazartesi, üç günlük hafta sonu'],['2027-10-29','2027-10-29','Cumhuriyet Bayramı','Cuma; akşam Boğaz’da gösteri olabilir']];
