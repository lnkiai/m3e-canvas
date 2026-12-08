<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.png" />
    <img src="docs/readme/banner-light.png" width="800" alt="M3E Canvas" />
  </picture>
</p>

<p align="center">
  <strong>Tarayıcıda Material 3 Expressive ekranları tasarlayın, birbirine bağlayın, akışı deneyin ve yapay zekâ kodlama aracınız için bir istem kopyalayın.</strong>
</p>

<p align="center">
  <a href="https://github.com/lnkiai/m3e-canvas/stargazers"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/github/stars/lnkiai/m3e-canvas?style=flat-square&logo=github&logoColor=white&color=6750A4&labelColor=1D1B20" /><img alt="GitHub stars" src="https://img.shields.io/github/stars/lnkiai/m3e-canvas?style=for-the-badge&logo=github&logoColor=white&color=6750A4&labelColor=1D1B20" /></picture></a>
  <a href="https://github.com/sponsors/lnkiai"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/github/sponsors/lnkiai?style=flat-square&logo=githubsponsors&logoColor=white&color=7D5260&labelColor=1D1B20" /><img alt="Sponsors" src="https://img.shields.io/github/sponsors/lnkiai?style=for-the-badge&logo=githubsponsors&logoColor=white&color=7D5260&labelColor=1D1B20" /></picture></a>
  <a href="LICENSE"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/badge/license-MIT-625B71?style=flat-square&labelColor=1D1B20" /><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-625B71?style=for-the-badge&labelColor=1D1B20" /></picture></a>
  <br />
  <a href="https://m3.material.io/"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/badge/Material_3-Expressive-6750A4?style=flat-square&logo=materialdesign&logoColor=white&labelColor=1D1B20" /><img alt="Material 3 Expressive" src="https://img.shields.io/badge/Material_3-Expressive-6750A4?style=for-the-badge&logo=materialdesign&logoColor=white&labelColor=1D1B20" /></picture></a>
  <a href="https://nextjs.org/"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/badge/Next.js-16-625B71?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=1D1B20" /><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-625B71?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=1D1B20" /></picture></a>
  <a href="https://react.dev/"><picture><source media="(max-width: 767px)" srcset="https://img.shields.io/badge/React-19-625B71?style=flat-square&logo=react&logoColor=61DAFB&labelColor=1D1B20" /><img alt="React 19" src="https://img.shields.io/badge/React-19-625B71?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=1D1B20" /></picture></a>
</p>

<p align="center">
  <a href="https://trendshift.io/repositories/208608"><img alt="Trendshift: #1 repository of the day" src="https://trendshift.io/api/badge/trendshift/repositories/208608/daily" width="250" height="55" /></a>
</p>

<p align="center"><a href="README.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh.md">中文</a> · <a href="README.ko.md">한국어</a> · <strong>Türkçe</strong></p>

<p align="center"><img src="docs/readme/demo.gif" alt="Opening a project in M3E Canvas, sketching the Pantry recipe app, tapping through its screens, copying the prompt, Claude Code building it in a terminal, and the finished app running on a phone; then an agent asked over MCP designs an app, which opens as a new project" /></p>

<p align="center">Ekranları tasarlayın, akışı deneyin, istemi kopyalayın ve yapay zekâ kodlama aracınızın uygulamayı oluşturmasını sağlayın. İsterseniz MCP üzerinden ajanınızdan tasarlamasını isteyin. (<a href="docs/readme/demo.mp4">mp4</a>)</p>

M3E Canvas, gerçek Material 3 Expressive bileşenleriyle uygulama ekranları tasarlamak için ücretsiz ve açık kaynaklı bir araçtır. Tamamen tarayıcınızda çalışır; hesap, sunucu veya kurulum gerekmez. Tasarımınız, Claude Code, Codex, Gemini CLI veya Cursor gibi istem kabul eden yapay zekâ kodlama araçlarının çalışan bir uygulamaya dönüştürebileceği ayrıntılı bir istem haline gelir.

<p align="center"><a href="https://lnkiai.github.io/m3e-canvas/"><img src="docs/readme/ui/open-en.png" height="56" alt="Open the app" /></a></p>

## <img src="docs/readme/ui/icon-how.png" width="32" height="32" align="absmiddle" alt="" /> Nasıl çalışır?

<picture>
  <source media="(max-width: 767px)" srcset="docs/readme/cards/how-narrow.png" />
  <img src="docs/readme/cards/how-wide.png" alt="The three steps: building a screen from the parts panel, tapping through it in the preview, and copying the prompt" />
</picture>

1. **Tasarlayın:** Bileşenleri telefon veya masaüstü ekranlarına sürükleyin. Bileşenler birbirine ve 4dp ızgarasına hizalanır.
2. **Akışı deneyin:** Bileşenleri ekranlara bağlayın ve geçişler dahil akışı denemek için Preview düğmesine basın.
3. **İstemi kopyalayın:** Tasarımınız desteklenen dillerden birinde kısa bir teknik açıklamaya dönüşür. Yapay zekâ kodlama aracınıza yapıştırın.

Bu işi ajanınıza da bırakabilirsiniz: [MCP sunucusu](packages/mcp) bağlıyken ekranları isteyin ve onları burada açan bir bağlantı alın. Bağlantıyı ajana geri verin; uygulamayı oluştursun.

## <img src="docs/readme/ui/icon-features.png" width="32" height="32" align="absmiddle" alt="" /> Neler sunuyor?

<picture>
  <source media="(max-width: 767px)" srcset="docs/readme/cards/features-narrow.png" />
  <img src="docs/readme/cards/features-wide.png" alt="Six features: a part's own panel, linked screens, the Theme tab, the projects page, the Ask an AI dialog and the MCP guide" />
</picture>

<img src="docs/readme/ui/feature-parts.png" width="24" height="24" align="absmiddle" alt="" /> **Gerçek M3 Expressive bileşenleri:** Düğmeler, FAB'ler, çubuklar, sekmeler, kartlar, listeler, paneller, seçiciler, karuseller, yükleme göstergeleri ve daha fazlası. Her bileşenin metin, stil, boyut ve dokunma davranışı için ayrı paneli bulunur.

<img src="docs/readme/ui/feature-flow.png" width="24" height="24" align="absmiddle" alt="" /> **Ekranlar ve akış:** Telefon ve masaüstü ekranları, kaydırılabilir ekranlar, seçtiğiniz geçişle başka ekranları açan dokunma ve kaydırma hareketleri, tüm akışı gösteren oklar.

<img src="docs/readme/ui/feature-theme.png" width="24" height="24" align="absmiddle" alt="" /> **Tema tek bir yerde:** Renk, şekil, tipografi ve hareket; yedi palet veya kendi temel renginiz, açık ve koyu tema, üç kontrast düzeyi, köşe stilleri, yazı tipleri ve Expressive yay animasyonu.

<img src="docs/readme/ui/feature-projects.png" width="24" height="24" align="absmiddle" alt="" /> **Projeler:** Her tasarımı tarayıcınızda bir proje olarak saklayın. Proje sayfasında ekranları listeleyin, arayın, yeniden adlandırın, çoğaltın, tümünü tek dosyaya aktarın veya bir dosya ya da bağlantıdan açın.

<img src="docs/readme/ui/feature-ai.png" width="24" height="24" align="absmiddle" alt="" /> **İsteğe bağlı yapay zekâ yardımı:** Kendi anahtarınızla tasarım taslağı veya not oluşturun ya da paylaşım bağlantısıyla yanıt veren kodlama ajanı için talimat kopyalayın. Anahtarlar tarayıcınızdan çıkmaz.

<img src="docs/readme/ui/feature-mcp.png" width="24" height="24" align="absmiddle" alt="" /> **MCP entegrasyonu:** [`m3e-canvas`](packages/mcp) MCP sunucusunu bağlayın; ajanınız ekranları tasarlar ve tamamladığınız ekranlardan uygulamayı oluşturur: `npx -y m3e-canvas@latest setup`

<details>
<summary><b>Tüm özellikler</b></summary>

- **Bileşenler:** Düğmeler, simgeli düğmeler, FAB ve genişletilmiş FAB'ler, FAB menüleri, bölünmüş düğmeler, chip'ler, üst uygulama çubukları, gezinme çubukları ve rayları, kayan araç çubukları, sekmeler, arama çubukları, kartlar, liste öğeleri, kutular, alt paneller, iletişim kutuları, snackbar'lar, metin alanları, açılır listeler, anahtarlar, onay kutuları, radyo düğmeleri, kaydırıcılar, tarih ve saat seçiciler, metin, görseller, karuseller, kamera ve harita yer tutucuları, ayırıcılar, şekil değiştiren yükleme göstergesi ve dalgalı ilerleme göstergeleri. Her bileşenin metin, stil, boyut ve hizalama paneli ile dokunma davranışı için tetikleyici sekmesi vardır.
- **Manyetik bağlantılar:** Düğmeleri, chip'leri veya liste öğelerini birbirine yaklaştırınca bağlantılı bir gruba dönüşürler; birleşen köşeler yumuşatılır.
- **Telefon ve masaüstü ekranları:** İstediğiniz kadar ekran ekleyin. Ekran etiketinden 412×892 telefon ve 1280×800 masaüstü arasında geçiş yapın. Çubuklar genişler, gezinme çubuğu raya ve tekrar çubuğa dönüşür, bileşenler yeniden yerleştirilir. Aynı adlı ekranlar istemde iki genişlikte tek ekran olarak açıklanır.
- **Kaydırılabilir ekranlar:** Ekranı cihazdan uzun yapın; önizlemede içerik çubukların altında kayar. Alt kenardaki tutamacı sürükleyin veya ekran panelinde 1x–3x seçin.
- **Dokunarak ve kaydırarak gezinme:** Dokunulabilir bileşenlere, uygulama çubuğu simgelerine veya gezinme hedeflerine hedef ekran (ya da geri) ve geçiş (herhangi bir kenardan kayma, solma, genişleme veya geçiş yok) atayın. Ekranlar kaydırma hareketiyle başka ekranları da açabilir. Önizleme tüm geçişleri oynatır; geri dönüş ters yönde çalışır.
- **Katmanlar ve gruplar:** Her ekranın katman panelinde üst üste binme sırasını değiştirin. Bileşenleri gruplandırarak konumlarını koruyup birlikte taşıyın; tüm seçimi ekranlar arasında kopyalayıp yapıştırın.
- **Tema:** Yedi palet veya ince ayar yapılabilen tam Material 3 şemasına dönüşen temel renk; açık ve koyu, üç kontrast düzeyi ve dinamik renk. Tüm bileşenlerde kare, yuvarlatılmış veya tamamen yuvarlak köşeler. Roboto, Roboto Flex, Roboto Serif veya sistem yazı tipi. Önizlemede de kullanılan standart veya Expressive yay hareketi.
- **İstem:** Tasarımın tamamını veya tek bir ekranı, bileşen davranışlarına ilişkin notlarınızla birlikte Japonca, İngilizce, Çince ya da Korece kısa bir açıklamaya dönüştürün. Satırlar, örtüşmeler ve hizalı kart ızgaraları açıkça belirtilir; oluşturulan düzen bunları korur. Hedef olarak Android veya web seçin, kopyalamadan önce metni düzenleyin ya da ekranı PNG olarak kaydedin.
- **Düzenleme:** Tek düğmeyle çubukları kenarlara, FAB'ı köşeye hizalayın; komşu öğeleri birleştirin, kalanları 16dp kenar boşluklarıyla sıralayın. Geri almak için tekrar basın.
- **Yapay zekâ yardımcısı (isteğe bağlı):** OpenAI, Claude, Gemini veya DeepSeek için kendi anahtarınızla bir cümleden tasarım taslağı, bileşen davranış notu veya ekran açıklaması oluşturun. Her yeniden yazma işlemi geri alınabilir. İstek tarayıcınızdan doğrudan sağlayıcıya gider.
- **Paylaşım bağlantıları:** Tasarımınızı başka birinin çalışma alanında açan bağlantıyı veya Claude Code, Codex ya da başka bir ajan için talimatı kopyalayın. Ajan [agent.md](public/agent.md) dosyasını okur, tarif ettiğiniz tasarımı oluşturur ve böyle bir bağlantıyla yanıt verir.
- **Projeler:** İstediğiniz kadar tasarım saklayın. Her biri tarayıcınızda bir projedir. Proje listesinde açma, yeniden adlandırma, çoğaltma, dosyaya kaydetme, silme veya JSON dosyası ya da bağlantıdan ekleme işlemleri yapılabilir. Açtığınız bağlantı mevcut tasarımı değiştirmek yerine ayrı bir proje olur. **Export all** tüm projeleri tek dosyaya kaydeder; dosyayı açarak listeyi başka bir tarayıcıda geri yükleyebilirsiniz.
- **MCP:** [`m3e-canvas`](packages/mcp) MCP sunucusunu Claude Code, Codex veya başka bir MCP istemcisine bağlayın. Ajan ekranları tasarlayıp bunları açan bir bağlantı veya çok büyük tasarımlarda JSON dosyası verir: `npx -y m3e-canvas@latest setup`. Tamamladığınız tasarımın bağlantısını verdiğinizde, aracın oluşturduğu istemi alıp uygulamayı geliştirir. Kendi makinenizde çalışır ve dışarı veri göndermez.
- **Diğer özellikler:** Hizalama kılavuzları ve 4dp ızgara, geri alma ve yineleme, klavye kısayolları, klavyeyle kullanılabilen bileşen paneli, favoriler, uygulama olarak kurulum ve tarayıcıda otomatik kayıt.
- **Telefonda:** Tek sabit ekran ve alt panelleri olan yalnızca düğmelerle kullanılan düzenleyici. Tam düzenleyici masaüstü tarayıcıları içindir.

</details>

## <img src="docs/readme/ui/icon-keyboard.png" width="32" height="32" align="absmiddle" alt="" /> Klavye kısayolları

| Tuş | İşlem |
| --- | --- |
| `V` / `H` | Seçme / el aracı (kaydırmak için `Space` tuşunu basılı tutun) |
| Tekerlek, `Ctrl` + tekerlek | Kaydırma, yakınlaştırma |
| `+` `-` `0` | Yakınlaştır, uzaklaştır, ekrana sığdır |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Geri al / yinele |
| `Ctrl+C` / `Ctrl+V` | Bileşenleri kopyala / yapıştır (ekranlar arasında da) |
| `Ctrl+D` | Çoğalt |
| `Ctrl+G` / `Ctrl+Shift+G` | Grupla / grubu çöz |
| `Shift` + tıklama | Seçime ekle |
| Ok tuşları (`Shift` = 8dp) | Küçük adımlarla taşı |
| `Ctrl` + sürükleme | Hizalamadan taşı (kılavuz ve 4dp ızgara olmadan) |
| `Delete` | Bileşeni veya ekranı sil |
| `P` | Önizleme |

## <img src="docs/readme/ui/icon-run.png" width="32" height="32" align="absmiddle" alt="" /> Yerel olarak çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

Uygulama statik bir Next.js çıktısıdır. Bir alt yol altında barındırmak için (örneğin GitHub Pages proje sitesi) derleme sırasında `NEXT_PUBLIC_BASE_PATH=/your-repo` değerini ayarlayın. `.github/workflows/deploy.yml` bunu yapar ve `main` dalına her push işleminde `out/` dizinini GitHub Pages'da yayımlar.

## <img src="docs/readme/ui/icon-contribute.png" width="32" height="32" align="absmiddle" alt="" /> Katkıda bulunma

Hata bildirimleri, bileşen istekleri ve pull request'ler memnuniyetle karşılanır. [CONTRIBUTING.md](CONTRIBUTING.md) kurulumu, kuralları (İngilizce yorumlar, her metin için dört dil) ve değişiklik türlerinin ilgili dosyalarını açıklar. Sorular için [Discussions](https://github.com/lnkiai/m3e-canvas/discussions) bölümünü kullanın.

## <img src="docs/readme/ui/icon-support.png" width="32" height="32" align="absmiddle" alt="" /> Destek

M3E Canvas ücretsizdir, MIT lisanslıdır ve böyle kalacaktır. Size zaman kazandırıyorsa [GitHub üzerinden projeyi destekleyebilirsiniz](https://github.com/sponsors/lnkiai). Bu destek yeni bileşenler, istem geliştirme ve katkı incelemeleri için harcanan zamana yardımcı olur. Hiçbir özellik sponsorluğa bağlı değildir.

<p><a href="https://github.com/sponsors/lnkiai"><img src="docs/readme/ui/sponsor-en.png" height="48" alt="Sponsor on GitHub" /></a></p>

Projeyi sürdüren sponsorlara teşekkürler:

<!-- sponsors:start -->
<p><a href="https://github.com/YspritanHyzygy" title="YspritanHyzygy"><img src="docs/readme/people/YspritanHyzygy.png" width="52" height="52" alt="YspritanHyzygy" /></a></p>
<!-- sponsors:end -->

## <img src="docs/readme/ui/icon-thanks.png" width="32" height="32" align="absmiddle" alt="" /> Teşekkürler

Kod, fikir ve incelemelerle katkıda bulunan herkese teşekkürler:

<!-- contributors:start -->
<p><a href="https://github.com/CQMHV" title="CQMHV"><img src="docs/readme/people/CQMHV.png" width="52" height="52" alt="CQMHV" /></a> <a href="https://github.com/miaoledor" title="miaoledor"><img src="docs/readme/people/miaoledor.png" width="52" height="52" alt="miaoledor" /></a> <a href="https://github.com/Cokedog320" title="Cokedog320"><img src="docs/readme/people/Cokedog320.png" width="52" height="52" alt="Cokedog320" /></a> <a href="https://github.com/Grenish" title="Grenish"><img src="docs/readme/people/Grenish.png" width="52" height="52" alt="Grenish" /></a> <a href="https://github.com/YspritanHyzygy" title="YspritanHyzygy"><img src="docs/readme/people/YspritanHyzygy.png" width="52" height="52" alt="YspritanHyzygy" /></a> <a href="https://github.com/andrewwbuilds" title="andrewwbuilds"><img src="docs/readme/people/andrewwbuilds.png" width="52" height="52" alt="andrewwbuilds" /></a> <a href="https://github.com/rishabhiskawai" title="rishabhiskawai"><img src="docs/readme/people/rishabhiskawai.png" width="52" height="52" alt="rishabhiskawai" /></a> <a href="https://github.com/aakash-kharb" title="aakash-kharb"><img src="docs/readme/people/aakash-kharb.png" width="52" height="52" alt="aakash-kharb" /></a> <a href="https://github.com/rahul05ranjan" title="rahul05ranjan"><img src="docs/readme/people/rahul05ranjan.png" width="52" height="52" alt="rahul05ranjan" /></a> <a href="https://github.com/j-token" title="j-token"><img src="docs/readme/people/j-token.png" width="52" height="52" alt="j-token" /></a> <a href="https://github.com/solquin" title="solquin"><img src="docs/readme/people/solquin.png" width="52" height="52" alt="solquin" /></a> <a href="https://github.com/FlyGues2889" title="FlyGues2889"><img src="docs/readme/people/FlyGues2889.png" width="52" height="52" alt="FlyGues2889" /></a> <a href="https://github.com/xiehuanyi" title="xiehuanyi"><img src="docs/readme/people/xiehuanyi.png" width="52" height="52" alt="xiehuanyi" /></a> <a href="https://github.com/Razshy" title="Razshy"><img src="docs/readme/people/Razshy.png" width="52" height="52" alt="Razshy" /></a></p>
<!-- contributors:end -->

## <img src="docs/readme/ui/icon-credits.png" width="32" height="32" align="absmiddle" alt="" /> Kaynaklar ve atıflar

- Yükleme göstergesi şekilleri ve animasyon modeli: [material-components-android](https://github.com/material-components/material-components-android) (Apache-2.0) via [Aler1x/m3-loading-indicator](https://github.com/Aler1x/m3-loading-indicator). `NOTICE` dosyasına bakın.
- Simgeler: [Material Symbols](https://fonts.google.com/icons) (Apache-2.0). Yazı tipleri Google Fonts üzerinden yüklenir.

## <img src="docs/readme/ui/icon-seealso.png" width="32" height="32" align="absmiddle" alt="" /> Ayrıca bakınız

- [matraic/m3e](https://github.com/matraic/m3e) – React bağlayıcıları ve simge paketiyle Lit web bileşenleri olarak Material 3 Expressive (MIT). Burada tasarladığınız ekranları geliştirmek için uygun bir seçenek.
- [Beer CSS](https://www.beercss.com/) – Saf CSS çatısı olarak Material Design 3 (MIT). Burada tasarladığınız ekranın web sürümünü geliştirmenin başka bir yolu.

## <img src="docs/readme/ui/icon-contact.png" width="32" height="32" align="absmiddle" alt="" /> İletişim

İş birliği veya basın gibi issue kapsamına girmeyen konular için iletişime geçin:

<p><a href="mailto:info@lnkiai.com"><img src="docs/readme/ui/contact-mail.png" height="48" alt="info@lnkiai.com" /></a><a href="https://x.com/lnkiai"><img src="docs/readme/ui/contact-x.png" height="48" alt="@lnkiai on X" /></a></p>

## <img src="docs/readme/ui/icon-license.png" width="32" height="32" align="absmiddle" alt="" /> Lisans

MIT © lnkiai
