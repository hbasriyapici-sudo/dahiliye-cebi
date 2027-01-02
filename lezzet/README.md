# Semt Sofrası

İstanbul için semt semt yeme içme rehberi. Dahiliye Cebi ve Gastro Rehberi'nden bağımsızdır; kendi önbelleği (`ss-`) ve kayıt anahtarları (`ss:`) vardır. Derleme adımı yoktur.

- **Keşfet**: tür, semt, yaka, bütçe ve duruma göre süzme, arama, "Bana bir yer seç"
- **Semtler**: her semtte ne yenir, hangi mekân, hangi ipucu
- **Lezzetler**: yemeğin iyisi nasıl anlaşılır, nerede yenir; balık takvimi
- **Rotalar**: durak durak, Google Haritalar bağlantılı
- **Listem**: gidilecekler, gidilenler, puan, not, kendi mekânını ekleme, yedek

| Dosya | İçerik |
|---|---|
| `js/veri.js` | Mekânlar, lezzetler, balık takvimi, rotalar (satır biçimi dosyanın başında) |
| `js/app.js` | Arayüz |
| `index.html` | Kabuk ve biçem |

## Kaynak ve güncelleme

Seçki Ocak 2027'de derlendi. Michelin bilgisi 3 Aralık 2026'da açıklanan 2027 seçkisindendir. Diğerleri yerel rehberlerin arama özetlerinden alındı, sayfaların tamamı okunamadı ve mekânlar yerinde denenmedi. `k` işareti olmayan mekân uygulamada "Teyit et" etiketiyle görünür.

Mekân adı ya da semt kimliği değişirse kullanıcının o mekâna ait kaydı kopar.

Değişiklikten sonra `node lezzet/test/kontrol.js` çalıştırın ve `sw.js` içindeki `VERSION` değerini artırın.
