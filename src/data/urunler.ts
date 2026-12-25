import type { Urun } from "../types";

// Kaynak: isletme-taslak.xlsx (ÜRÜN BİLGİSİ ve VARYANT sayfaları)
// Fiyatlar TL ve KDV dahildir.
export const URUNLER: Urun[] = [
  {
    "sku": "KD-KLF-01",
    "ad": "Kumaş Kitap Kılıfı",
    "kategori": "kilif",
    "secenekler": [
      "Boy",
      "Renk ve desen"
    ],
    "bilgi": {
      "Ölçüler": "Standart Boy: 13,5 × 21 cm\nBüyük Boy: 19 × 27 cm",
      "Kutu içeriği": "1 adet kumaş kitap kılıfı, iç astar ve koruyucu dolgu malzemesi, ön cep bölmesi ve elastik kapama lastiği.",
      "Kullanım ve saklama": "30°C'de hassas programda veya elde yıkanabilir; ağartıcı kullanmayınız. Formunu koruması için nemden uzak, kuru ve serin bir ortamda saklayınız.",
      "Kullanım ömrü": "Son kullanma tarihi bulunmamaktadır. Doğru yıkama ve saklama koşullarında ortalama 3–5 yıl kullanım ömrüne sahiptir.",
      "Kargo ve teslimat": "150 TL üzeri siparişlerde kargo ücretsizdir. Siparişiniz aynı gün (15:00'e kadar) kargoya verilir; ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; kullanılmamış, yıkanmamış, lekesiz ve orijinal ambalajı bozulmamış olmak şartıyla ücretsiz iade edilebilir.",
      "Menşei": "Türkiye"
    },
    "aciklama": "Kitaplarını çantanda taşırken köşelerinin kıvrılmasından ve yıpranmasından sıkıldıysan bu kumaş kılıf tam sana göre! Yumuşak dokusu ve koruyucu iç dolgusuyla kitaplarını güvenle sarar; ön cebine ise ayracını veya kalemini kolayca koyabilirsin. Hem standart hem büyük boy kitapların için ideal boyutuyla okumayı her yerde keyfe dönüştürür.",
    "varyantlar": [
      { "sku": "KD-KLF-01-STD-SYH", "secim": ["Standart Boy", "Siyah"], "fiyat": 249.9, "indirimli": 199.92, "stok": 12 },
      { "sku": "KD-KLF-01-STD-LCV", "secim": ["Standart Boy", "Lacivert"], "fiyat": 249.9, "indirimli": 199.92, "stok": 14 },
      { "sku": "KD-KLF-01-STD-CCK", "secim": ["Standart Boy", "Çiçek Desenli"], "fiyat": 269.9, "indirimli": 215.92, "stok": 16 },
      { "sku": "KD-KLF-01-STD-BRD", "secim": ["Standart Boy", "Bordo"], "fiyat": 249.9, "indirimli": 199.92, "stok": 18 },
      { "sku": "KD-KLF-01-BYK-SYH", "secim": ["Büyük Boy", "Siyah"], "fiyat": 289.9, "indirimli": 231.92, "stok": 42 },
      { "sku": "KD-KLF-01-BYK-LCV", "secim": ["Büyük Boy", "Lacivert"], "fiyat": 289.9, "indirimli": 231.92, "stok": 13 },
      { "sku": "KD-KLF-01-BYK-CCK", "secim": ["Büyük Boy", "Çiçek Desenli"], "fiyat": 309.9, "indirimli": 247.92, "stok": 32 },
      { "sku": "KD-KLF-01-BYK-BRD", "secim": ["Büyük Boy", "Bordo"], "fiyat": 289.9, "indirimli": 231.92, "stok": 21 }
    ]
  },
  {
    "sku": "KD-KLF-02",
    "ad": "Deri Kitap Kılıfı",
    "kategori": "kilif",
    "secenekler": [
      "Boy",
      "Renk"
    ],
    "bilgi": {
      "Ölçüler": "Standart Boy: 13,5 × 21 cm\nBüyük Boy: 19 × 27 cm",
      "Kutu içeriği": "1 adet suni deri / özel dokulu kitap kılıfı, süet dokulu iç yüzey, kalem tutucu bölme ve çıtçıtlı kapama mekanizması.",
      "Kullanım ve saklama": "Temizliği hafif nemli ve yumuşak bir bezle silinerek yapılmalıdır; alkol veya kimyasal temizleyici kullanmayınız. Direkt güneş ışığından ve ısı kaynaklarından uzak tutunuz.",
      "Kullanım ömrü": "Son kullanma tarihi bulunmamaktadır. Kuru ortamda ve direkt güneş ışığından uzak saklandığında 5 yıl ve üzeri kullanım ömrüne sahiptir.",
      "Kargo ve teslimat": "150 TL üzeri siparişlerde kargo ücretsizdir. Siparişiniz aynı gün (15:00'e kadar) kargoya verilir; ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; üzerinde çizik/deformasyon bulunmaması, kullanılmamış olması ve özel hediye kutusunun zarar görmemesi koşuluyla iade edilebilir.",
      "Menşei": "Türkiye"
    },
    "aciklama": "Okuma keyfine şıklık ve prestij katmak ister misin? Özel dokulu suni deri yüzeyi ve süet iç astarıyla kitaplarını adeta bir mücevher gibi korur. Çıtçıtlı kapama mekanizması ve entegre kalem tutucu bölmesiyle not alarak okumayı sevenlerin favorisi olacak; üstelik sevdiklerin için de harika bir hediye seçeneği!",
    "varyantlar": [
      { "sku": "KD-KLF-02-STD-KHV", "secim": ["Standart Boy", "Kahverengi"], "fiyat": 449.9, "indirimli": 359.92, "stok": 53 },
      { "sku": "KD-KLF-02-STD-BRD", "secim": ["Standart Boy", "Bordo"], "fiyat": 449.9, "indirimli": 359.92, "stok": 65 },
      { "sku": "KD-KLF-02-BYK-KHV", "secim": ["Büyük Boy", "Kahverengi"], "fiyat": 499.9, "indirimli": 399.92, "stok": 12 },
      { "sku": "KD-KLF-02-BYK-BRD", "secim": ["Büyük Boy", "Bordo"], "fiyat": 499.9, "indirimli": 399.92, "stok": 12 }
    ]
  },
  {
    "sku": "KD-AYR-01",
    "ad": "Metal Kitap Ayracı",
    "kategori": "ayrac",
    "secenekler": [
      "Model"
    ],
    "bilgi": {
      "Ölçüler": "Sabit boy: 5 x 15 cm",
      "Kutu içeriği": "1 adet paslanmaz metal kitap ayracı, dekoratif uç püskülü ve özel koruma kartonu.",
      "Kullanım ve saklama": "Kimyasal temizleyiciler ve parfüm ile temasından kaçınınız; kuru bir bezle silerek temizleyiniz. Çizilmemesi için kendi koruma kartı ile kuru ortamda muhafaza ediniz.",
      "Kullanım ömrü": "Paslanmaz metal yapısı sayesinde raf ömrü sınırsızdır. Normal kullanımda 10 yıl ve üzeri kullanım ömrü sunar.",
      "Kargo ve teslimat": "150 TL altı siparişlerde standart kargo ücreti uygulanır (150 TL ve üzeri alışverişlerde ücretsizdir). Ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; çizilmemiş, bükülmemiş, püskülü/koruma kartonu zarar görmemiş ve orijinal paketinde olmak kaydıyla iade edilebilir.",
      "Menşei": "Türkiye"
    },
    "aciklama": "Kaldığın sayfayı sıradan kâğıtlarla işaretlemeyi bırakmanın zamanı geldi! Zarif tüy, yaprak ve minimalist çizgili tasarımlarıyla bu metal ayraç, kitabının arasında şık bir aksesuar gibi durur. Paslanmaz dayanıklı yapısı ve ucundaki dekoratif püskülüyle yıllarca okuma serüvenine eşlik etmeye hazır.",
    "varyantlar": [
      { "sku": "KD-AYR-01-GLD-TUY", "secim": ["Gold - Tüy Desenli"], "fiyat": 119.9, "indirimli": 95.92, "stok": 43 },
      { "sku": "KD-AYR-01-GMS-TUY", "secim": ["Gümüş - Tüy Desenli"], "fiyat": 119.9, "indirimli": 95.92, "stok": 32 },
      { "sku": "KD-AYR-01-BRZ-YPR", "secim": ["Antik Bronz - Yaprak Desenli"], "fiyat": 129.9, "indirimli": 103.92, "stok": 56 },
      { "sku": "KD-AYR-01-SYH-MNM", "secim": ["Siyah - Minimalist Çizgili"], "fiyat": 119.9, "indirimli": 95.92, "stok": 32 }
    ]
  },
  {
    "sku": "KD-AYR-02",
    "ad": "Mıknatıslı Kitap Ayracı",
    "kategori": "ayrac",
    "secenekler": [
      "Boy",
      "Desen"
    ],
    "bilgi": {
      "Ölçüler": "Standart Boy: 5 × 15 cm\nBüyük Boy: 5 × 25 cm",
      "Kutu içeriği": "1 adet kalın gramajlı (350 gr) mat selefon kaplı karton kitap ayracı.",
      "Kullanım ve saklama": "Su ve sıvı temasından koruyunuz; sadece kuru bezle tozunu alınız. Bükülmemesi için düz bir zeminde veya kitap arasında, nemden uzak saklayınız.",
      "Kullanım ömrü": "Nemden ve direkt güneş ışığından korunduğu sürece raf ömrü sınırsızdır. Kullanım sıklığına bağlı olarak 1–3 yıl kullanım ömrüne sahiptir.",
      "Kargo ve teslimat": "150 TL altı siparişlerde standart kargo ücreti uygulanır (150 TL ve üzeri alışverişlerde ücretsizdir). Ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; katlanmamış, yıpranmamış, kenarları ezilmemiş ve koruyucu ambalajı açılmamış olmak şartıyla iade edilebilir.",
      "Menşei": "Türkiye"
    },
    "aciklama": "Okuma molalarına biraz neşe ve renk katmaya ne dersin? Birbirinden tatlı kedili ve huzur veren botanik desenleriyle kitaplarının arasından sana gülümseyecek. Kalın ve mat dokulu özel yüzeyi sayesinde kolayca yıpranmaz, iki farklı boy seçeneğiyle her boyuttaki kitabına tam uyum sağlar.",
    "varyantlar": [
      { "sku": "KD-AYR-02-STD-BKS", "secim": ["Standart Boy", "Baykuşlu Desen"], "fiyat": 79.9, "indirimli": 63.92, "stok": 25 },
      { "sku": "KD-AYR-02-STD-KED", "secim": ["Standart Boy", "Kedili Desen"], "fiyat": 79.9, "indirimli": 63.92, "stok": 12 },
      { "sku": "KD-AYR-02-STD-BTN", "secim": ["Standart Boy", "Botanik Desen"], "fiyat": 79.9, "indirimli": 63.92, "stok": 54 },
      { "sku": "KD-AYR-02-BYK-BKS", "secim": ["Büyük Boy", "Baykuşlu Desen"], "fiyat": 89.9, "indirimli": 71.92, "stok": 19 },
      { "sku": "KD-AYR-02-BYK-KED", "secim": ["Büyük Boy", "Kedili Desen"], "fiyat": 89.9, "indirimli": 71.92, "stok": 52 },
      { "sku": "KD-AYR-02-BYK-BTN", "secim": ["Büyük Boy", "Botanik Desen"], "fiyat": 89.9, "indirimli": 71.92, "stok": 42 }
    ]
  },
  {
    "sku": "KD-ISK-01",
    "ad": "Mandallı Kitap Okuma Işığı",
    "kategori": "isik",
    "secenekler": [
      "Gövde rengi",
      "Işık rengi"
    ],
    "bilgi": {
      "Ölçüler": "En - Boy: 4 × 10 cm\nMaks. Mandal Genişliği: 2,5 cm",
      "Kutu içeriği": "1 adet mandallı LED kitap okuma lambası, esnek boyun mekanizması ve 1 adet CR2032 düğme pil.",
      "Kullanım ve saklama": "Mandalı kitabın kapağına veya kalın sayfa grubuna sabitleyerek kullanınız. Uzun süre kullanılmayacaksa pil akmasına karşı pilini çıkarıp kuru ortamda saklayınız.",
      "Kullanım ömrü": "LED ömrü ortalama 10.000 saattir. Uzun süre kullanılmayacaksa pilinin çıkarılarak saklanması önerilir (2 yıl garantilidir).",
      "Kargo ve teslimat": "150 TL üzeri siparişlerde kargo ücretsizdir. Siparişiniz 24 saat içinde kargoya verilir; ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; orijinal blister/karton ambalajı zarar görmemiş, darbe almamış ve tüm parçaları (pil dahil) eksiksiz olmak koşuluyla iade edilebilir.",
      "Menşei": "Çin"
    },
    "aciklama": "Gece geç saatlere kadar kitap okumayı seviyor ama ışığı açık bırakıp kimseyi rahatsız etmek istemiyor musun? Kompakt ve hafif tasarımıyla kitabının kapağına saniyeler içinde mandallayabilir, esnek boynu sayesinde ışığı tam istediğin açıya ayarlayabilirsin. İster sıcak sarı ister net beyaz ışık seçeneğiyle gözlerini yormadan okumanın tadını çıkar!",
    "varyantlar": [
      { "sku": "KD-ISK-01-SYH-SRI", "secim": ["Siyah", "Sarı Işık"], "fiyat": 219.9, "indirimli": 175.92, "stok": 48 },
      { "sku": "KD-ISK-01-SYH-BYZ", "secim": ["Siyah", "Beyaz Işık"], "fiyat": 219.9, "indirimli": 175.92, "stok": 27 },
      { "sku": "KD-ISK-01-BYZ-SRI", "secim": ["Beyaz", "Sarı Işık"], "fiyat": 219.9, "indirimli": 175.92, "stok": 23 },
      { "sku": "KD-ISK-01-BYZ-BYZ", "secim": ["Beyaz", "Beyaz Işık"], "fiyat": 219.9, "indirimli": 175.92, "stok": 23 }
    ]
  },
  {
    "sku": "KD-ISK-02",
    "ad": "Şarjlı Esnek Boyunlu Kitap Işığı",
    "kategori": "isik",
    "secenekler": [
      "Gövde rengi"
    ],
    "bilgi": {
      "Ölçüler": "En - Boy: 5 × 12 cm\nMaks. Mandal Genişliği: 2,5 cm",
      "Kutu içeriği": "1 adet geniş açılı LED okuma ışığı, kademeli parlaklık ayarı, 3 adet AAA pil ve kullanım kılavuzu.",
      "Kullanım ve saklama": "Darbelere ve sıvı temasına karşı koruyunuz; temizliğini kuru bezle yapınız. Uzun süreli depolamada pilleri çıkararak oda sıcaklığında ve nemsiz ortamda muhafaza ediniz",
      "Kullanım ömrü": "LED ömrü ortalama 15.000 saattir. Pilleri çıkarılmış halde kuru ortamda saklandığında raf ömrü sınırsızdır (2 yıl garantilidir).",
      "Kargo ve teslimat": "150 TL üzeri siparişlerde kargo ücretsizdir. Siparişiniz 24 saat içinde kargoya verilir; ortalama teslimat süresi 1–3 iş günüdür.",
      "İade koşulları": "Teslimattan itibaren 14 gün içinde; orijinal kutusu, kullanım kılavuzu ve pilleri eksiksiz olarak, üründe kullanıcı kaynaklı hasar bulunmaması şartıyla iade edilebilir.",
      "Menşei": "Çin"
    },
    "aciklama": "Karanlıkta okuma keyfini bir üst seviyeye taşı! Geniş açılı aydınlatması ve kademeli parlaklık ayarıyla sayfanın her köşesini eşit şekilde aydınlatır, göz yorgunluğunu en aza indirir. Esnek gövdesiyle dilediğin şekli verebilir, tatilde, yolculukta veya yatakta dilediğin an kendi okuma köşeni yaratabilirsin.",
    "varyantlar": [
      { "sku": "KD-ISK-02-SYH-3MD", "secim": ["Siyah"], "fiyat": 349.9, "indirimli": 279.92, "stok": 56 },
      { "sku": "KD-ISK-02-BYZ-3MD", "secim": ["Beyaz"], "fiyat": 349.9, "indirimli": 279.92, "stok": 23 },
      { "sku": "KD-ISK-02-PMB-3MD", "secim": ["Pembe"], "fiyat": 349.9, "indirimli": 279.92, "stok": 23 },
      { "sku": "KD-ISK-02-MAV-3MD", "secim": ["Mavi"], "fiyat": 349.9, "indirimli": 279.92, "stok": 17 }
    ]
  }
];

// Excel yalnızca "standart kargo ücreti" diyor; 35 TL vize ödevindeki kargo gideridir.
export const KARGO = { ucretsizAltLimit: 150, ucret: 35 };
