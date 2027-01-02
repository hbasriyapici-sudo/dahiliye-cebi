# Birlikte İstanbul

Sevgiliyle, eşle ya da arkadaşla İstanbul'da yapılacak etkinlikleri öneren ve günü planlayan, çevrimdışı çalışan uygulama. Klasördeki diğer uygulamalardan bağımsızdır; önbelleği `bi-`, kayıt anahtarları `bi:` ile başlar. Derleme adımı yoktur.

- **Bul**: kiminle, tarih, süre, bütçe, hava, yaka, tür ve tempoya göre öneri; o gün kapalı ya da mevsimi dışında olanları ayırır
- **Rotalar**: saatleri hesaplanmış hazır günler, tek dokunuşla plana alınır
- **Planım**: saatli akış, kapalı gün ve gün batımı uyarısı, WhatsApp ve Google Takvim bağlantısı
- **Takvim**: aylara göre öneri ve özel günler
- **Defter**: favoriler, yapılanlar, puan, not ve yedek

## İçerik (`js/veri.js`)

`E(kimlik, ad, semt, yaka, tür, uygunluk, dakika, bütçe, vakit, mekân, tempo, ek)`

| Alan | Değer |
|---|---|
| yaka | `A` Avrupa, `N` Anadolu, `D` Adalar, `U` şehir dışı, `X` her iki yaka |
| uygunluk | üç rakam, sırasıyla sevgili, eş, arkadaş; 0 uygun değil, 3 çok uygun |
| vakit | `g` gündüz, `b` gün batımı, `a` akşam; birlikte yazılabilir |
| mekân | `a` açık, `k` kapalı, `i` ikisi |
| `kap` / `gun` | kapalı günler / yalnız açık olduğu günler (0 pazar) |
| `ay` / `iyi` | yalnız bu aylarda / en iyi aylar |
| `aralik` | ilk ve son tarih |
| `d` | kaynaktan doğrulanmış ya da çelişkili bilgi notu |

Özel günler (`OZEL`) 2027 içindir, her yıl yenilenmelidir. Kimlikleri değiştirmeyin: kullanıcı kayıtları onlara bağlıdır.

Denetim: `node istanbul/test/kontrol.js`. İçerik değişince `sw.js` içindeki `VERSION` artırılır ve "Bilgiler ne kadar güncel?" metnindeki tarih (`js/app.js`) güncellenir.
