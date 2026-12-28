import { ISLETME } from "./isletme";
import { KARGO } from "./urunler";

interface Bolum {
  baslik: string;
  metin?: string[];
  liste?: string[];
}

export interface Politika {
  id: string;
  ad: string;
  giris: string;
  bolumler: Bolum[];
  // Verilirse ürünlerin bu başlıktaki bilgisi sayfanın sonunda ürün ürün listelenir.
  urunBilgisi?: { baslik: string; alan: string };
}

const { "E-posta": eposta, Telefon: telefon, "Çalışma saatleri": saatler } = ISLETME.iletisim;

// İade süreleri ve masrafları Mesafeli Sözleşmeler Yönetmeliği'nin 9, 12 ve 13. maddelerine göre yazıldı.
export const POLITIKALAR: Politika[] = [
  {
    id: "iade-politikasi",
    ad: "İade Politikası",
    giris: "Ürünü teslim aldığın günden itibaren 14 gün içinde, gerekçe göstermeden iade edebilirsin.",
    bolumler: [
      {
        baslik: "Nasıl iade edilir?",
        liste: [
          `14 gün dolmadan ${eposta} adresine sipariş numaranı ve iade etmek istediğin ürünü yaz.`,
          "Sana iade kargosunun hangi firmayla gönderileceğini bildirelim.",
          "Ürünü, kutusundan çıkan her parçayla birlikte paketle ve bildirimden sonraki 14 gün içinde kargoya ver.",
        ],
      },
      {
        baslik: "İade kargosu",
        metin: [
          "Bildirdiğimiz kargo firmasıyla gönderirsen iade ücretsizdir. Bulunduğun yerde bu firmanın şubesi yoksa ürünü adresinden aldırırız.",
        ],
      },
      {
        baslik: "Paranın iadesi",
        metin: [
          "Ürünü bildirdiğimiz kargoya verdiğin günden itibaren en geç 14 gün içinde, ödediğin tutarı teslimat ücretiyle birlikte aynı ödeme yöntemine tek seferde iade ederiz. Başka bir firmayla gönderirsen süre, ürün bize ulaşınca başlar.",
        ],
      },
      {
        baslik: "Hasarlı veya yanlış ürün",
        metin: [
          "Ürün hasarlı, kusurlu ya da siparişinden farklı geldiyse aşağıdaki koşullar aranmaz. Fotoğrafıyla birlikte bize yaz; değişim, onarım, indirim veya para iadesinden birini seçebilirsin.",
        ],
      },
    ],
    urunBilgisi: { baslik: "Ürüne göre iade koşulları", alan: "İade koşulları" },
  },
  {
    id: "kargo-ve-teslimat",
    ad: "Kargo ve Teslimat",
    giris: `${KARGO.ucretsizAltLimit} TL ve üzeri siparişlerde kargo ücretsiz, altında ${KARGO.ucret} TL. Siparişin ortalama 1–3 iş gününde elinde olur.`,
    bolumler: [
      {
        baslik: "Kargo ücreti",
        metin: [
          `Ücret, indirimden sonraki ürün toplamına göre hesaplanır. Sepetin ${KARGO.ucretsizAltLimit} TL'nin altındaysa ne kadar eksik kaldığını sepette görürsün.`,
        ],
      },
      {
        baslik: "Teslim alırken",
        metin: [
          "Paket ezik veya açılmış görünüyorsa kargo görevlisine tutanak tuttur ve bize haber ver. Tutanak yoksa da hasarlı ürün için bize başvurabilirsin.",
        ],
      },
      {
        baslik: "Gecikme",
        metin: [
          `Siparişin 3 iş gününde gelmediyse ${eposta} adresine sipariş numaranı yaz. Teslimat yasal olarak en geç 30 gün içinde yapılır; bu süre aşılırsa siparişi iptal edip paranı geri alabilirsin.`,
        ],
      },
    ],
    urunBilgisi: { baslik: "Ürüne göre kargoya veriliş", alan: "Kargo ve teslimat" },
  },
  {
    id: "garanti",
    ad: "Garanti ve Bakım",
    giris: "Okuma ışıkları 2 yıl garantilidir. Kusurlu çıkan her ürün için de teslimattan itibaren 2 yıl boyunca yasal hakların geçerlidir.",
    bolumler: [
      {
        baslik: "Kusurlu üründe hakların",
        metin: ["Üründe kullanımdan kaynaklanmayan bir kusur çıkarsa şunlardan birini isteyebilirsin:"],
        liste: ["Ücretsiz onarım", "Ayıpsız benzeriyle değişim", "Kusur oranında indirim", "Ürünü geri verip paranı alma"],
      },
      {
        baslik: "Garantinin kapsamadıkları",
        liste: [
          "Biten piller",
          "Düşürme, ezilme veya sıvı teması sonucu oluşan hasar",
          "Yıkama ve saklama önerilerine uyulmaması",
          "Zamanla oluşan normal renk değişimi ve aşınma",
        ],
      },
      {
        baslik: "Başvuru",
        metin: [`Sipariş numaranı ve sorunu gösteren bir fotoğrafı ${eposta} adresine gönder.`],
      },
    ],
    urunBilgisi: { baslik: "Ürüne göre kullanım ve saklama", alan: "Kullanım ve saklama" },
  },
  {
    id: "gizlilik-politikasi",
    ad: "Gizlilik Politikası",
    giris: "Siteyi gezerken veya sepetini doldururken senden ad, adres ya da kart bilgisi istemiyoruz.",
    bolumler: [
      {
        baslik: "Tarayıcında saklananlar",
        metin: [
          "Sepetindeki ürünler ve adetleri, sayfayı kapatınca kaybolmasın diye kendi tarayıcında saklanır. Bu bilgi bize gönderilmez. Sepeti boşaltarak veya tarayıcının site verilerini temizleyerek silebilirsin.",
        ],
      },
      {
        baslik: "Çerezler ve izleme",
        metin: ["Sitede reklam veya ziyaretçi ölçümü için çerez kullanmıyoruz ve seni başka sitelerde izlemiyoruz."],
      },
      {
        baslik: "Barındırma",
        metin: [
          "Site GitHub Pages üzerinde yayınlanır. GitHub, güvenlik amacıyla ziyaretçilerin IP adresini kaydedebilir. Sosyal medya bağlantılarına tıkladığında ilgili sitenin kendi gizlilik kuralları geçerli olur.",
        ],
      },
      {
        baslik: "Bize yazdığında",
        metin: [
          "E-posta veya telefonla paylaştığın bilgileri yalnızca sorunu çözmek, sipariş ve iade işlemlerini yürütmek için kullanırız. Reklam amacıyla kimseyle paylaşmayız.",
        ],
      },
      {
        baslik: "Hakların",
        metin: [
          `6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. maddesine göre hakkında hangi bilgileri tuttuğumuzu öğrenebilir, düzeltilmesini veya silinmesini isteyebilirsin. Bunun için ${eposta} adresine yazman yeterli.`,
        ],
      },
    ],
  },
  {
    id: "kullanim-sartlari",
    ad: "Kullanım Şartları",
    giris: `Bu şartlar ${ISLETME.ad} sitesini kullanırken ve buradan alışveriş yaparken geçerlidir.`,
    bolumler: [
      {
        baslik: "Ürünler ve fiyatlar",
        metin: [
          "Fiyatlar Türk lirasıdır ve KDV dahildir. İndirimli fiyat ile ilk fiyat ürün sayfasında birlikte gösterilir. Ekran ayarlarına bağlı olarak ürünün rengi fotoğraftakinden biraz farklı görünebilir.",
        ],
      },
      {
        baslik: "Sipariş",
        metin: [
          "Bir üründen en fazla stoktaki adet kadar sipariş verebilirsin. Kargo ücreti ve ödenecek toplam, siparişi tamamlamadan önce sepette görünür. Siparişin alındığında sana bir sipariş numarası verilir.",
          "Ürün stokta kalmadıysa veya fiyatta açık bir yazım hatası varsa sana haber verir, ödediğin tutarı iade ederiz.",
        ],
      },
      {
        baslik: "Site içeriği",
        metin: [
          "Sitedeki logo, metin ve görselleri izin almadan ticari amaçla kullanamazsın. Ürün sayfalarının bağlantısını dilediğin gibi paylaşabilirsin.",
        ],
      },
      {
        baslik: "Anlaşmazlıklar",
        metin: [
          `Bir sorun olursa önce bize ulaş: ${eposta} veya ${telefon} (${saatler.toLowerCase()}). Çözemezsek yaşadığın yerdeki tüketici hakem heyetine veya tüketici mahkemesine başvurabilirsin.`,
        ],
      },
    ],
  },
];
