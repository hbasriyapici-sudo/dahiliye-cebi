# Dahiliye Cebi

Dahiliye asistanları için mesai ve nöbette kullanılan, çevrimdışı çalışan cep başvurusu.

- **Konu** anlatımları: özet, tanı ve tedavi, "neden, nasıl?", kritik noktalar
- **Karar algoritmaları**: soru soru ilerleyen yatak başı yollar
- **Vakalar**: kurgusal, gerekçeli çoktan seçmeli sorular
- **Acil protokoller**: zaman çizelgesi hâlinde basamaklar ve dozlar
- **Hesaplayıcılar**: sonuç, yorum ve sonraki adım
- **Bilgi notları**: doz ayarı, antidot, sıvı, EKG, perioperatif ilaç, laboratuvar tabloları
- Tam metin arama, favoriler, sayfa başına kişisel not ve yedekleme

Klinik karar desteğidir, hekim değerlendirmesinin yerine geçmez. Hangi kılavuzun tam metinden, hangisinin ikincil özetten işlendiği uygulamadaki "Güncelleme kaydı ve kaynak durumu" sayfasında (`n-kaynak`) yazar. Veriler yalnız kullanıcının tarayıcısında durur; hasta kimliği girilmemelidir.

> `gastro/` klasöründe bundan bağımsız ikinci bir uygulama vardır: **Gastro Rehberi**, gastroenteroloji uzmanı için. Ayrıntı: [gastro/README.md](gastro/README.md).
>
> `lezzet/` klasöründe de tıpla ilgisi olmayan üçüncü bir uygulama vardır: **Semt Sofrası**, İstanbul yeme içme rehberi. Ayrıntı: [lezzet/README.md](lezzet/README.md).
>
> `istanbul/` klasöründe dördüncü bir uygulama vardır: **Birlikte İstanbul**, etkinlik rehberi ve gün planlayıcı. Ayrıntı: [istanbul/README.md](istanbul/README.md).

## Yapı

Derleme adımı yoktur; dosyalar olduğu gibi yayımlanır.

| Dosya | İçerik |
|---|---|
| `index.html` | Kabuk ve biçem |
| `js/temel.js` | Yardımcılar, yandal listesi, içerik dili |
| `js/konu-*.js` | Konu anlatımları (`KONU`) |
| `js/algoritma.js`, `js/vaka.js` | Karar algoritmaları (`ALG`) ve vakalar (`VAKA`); dil `js/temel.js` içinde |
| `js/protokol.js`, `js/protokol-ek.js` | Acil protokoller |
| `js/hesap.js`, `js/hesap-ek.js` | Hesaplayıcılar |
| `js/bilgi.js` | Bilgi notları (`BILGI`) |
| `js/app.js` | Arayüz, arama, notlar |
| `sw.js` | Çevrimdışı önbellek |

## İçerik yazma

`KONU(id, başlık, yandal, arama etiketleri, kaynak, metin)` metninde satır başı işaretleri:

```
= özet
# bölüm başlığı
- madde            - ! uyarı maddesi
başlık | başlık    (ardışık "a | b" satırları tablo olur; iki tablo arasında boş satır bırakın)
? neden, nasıl
! kritik nokta
**kalın**   [[id]] veya [[id|metin]] sayfa bağlantısı
```

Ek protokollerde `PRT(...)`: `=` giriş cümlesi, `# zaman | başlık` basamak, `-` madde.

Her değişiklikten sonra:

1. `node test/kontrol.js` (kimlikler, bağlantılar, tablolar, hesaplayıcı değerleri)
2. `sw.js` içindeki `VERSION` değerini artırın; yeni dosya eklediyseniz `SHELL` listesine ve `index.html`'e yazın
3. Kılavuz değiştiyse `n-kaynak` sayfasını güncelleyin
