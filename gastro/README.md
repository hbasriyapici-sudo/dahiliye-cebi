# Gastro Rehberi

Gastroenteroloji uzmanı için çevrimdışı çalışan Türkçe başvuru uygulaması. Dahiliye Cebi'nden bağımsızdır; kendi içeriği, önbelleği (`gr-`) ve kayıt anahtarları (`gr:`) vardır.

| Tür | Kimlik | Dosya |
|---|---|---|
| Konu | `k-` | `js/konu-ust.js`, `konu-alt.js`, `konu-kc.js`, `konu-pb.js` |
| Protokol | `p-` | `js/protokol.js` |
| Karar algoritması | `a-` | `js/algoritma.js` |
| Vaka (kurgusal) | `v-` | `js/vaka.js` |
| Kılavuz özeti | `g-` | `js/kilavuz.js` |
| Sınıflama ve tablo | `n-` | `js/sinif.js` |
| Hesaplayıcı | düz ad | `js/hesap.js` |

İçerik dili ve yardımcılar `js/temel.js`, arayüz `js/app.js`, biçem ve kabuk `index.html` içindedir. Derleme adımı yoktur.

Her kılavuz kartında doğrulanma durumu yazar (tam metin, özet, ikincil kaynak, yalnız künye). Açıklaması uygulamada `#n-kaynak` sayfasındadır.

Denetim: `node gastro/test/kontrol.js`. İçerik değişince `sw.js` içindeki `VERSION` artırılır.
