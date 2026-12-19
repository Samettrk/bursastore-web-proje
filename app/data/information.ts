interface Information {
  title: string
  description: string
  sections: { title: string; body: string }[]
}

export const information: Record<string, Information> = {
  hakkimizda: {
    title:'Hakkımızda',description:'BursaStore eğitim projesinin amacı ve kapsamı.',
    sections:[
      {title:'Yeşil beyaz taraftar vitrini',body:'Bu web programlama projesi, taraftar giyiminden aksesuara uzanan bir mağaza deneyimini örnekler. Katalog, sepet, üyelik ve sipariş senaryoları ders kapsamında uygulanmıştır.'},
      {title:'Koleksiyonlar',body:'Sezon formaları, günlük giyim, çocuk ve bebek, ev tekstili ve aksesuar gruplarını gezebilirsiniz. Uygun örnek formalara isim ve numara yazdırma önizlemesi eklenebilir.'}
    ]
  },
  'sik-sorulan-sorular': {
    title:'Sık Sorulan Sorular',description:'Üyelik, forma baskısı, kargo ve demo ödeme hakkında yanıtlar.',
    sections:[
      {title:'Üyelik ücretsiz mi?',body:'Örnek üyelikte ücret alınmaz. Siparişleri, favorileri ve adresleri hesabınızda görebilirsiniz.'},
      {title:'Üye olmadan sipariş verebilir miyim?',body:'Sepeti misafir olarak oluşturabilirsiniz. Teslimat adımında bir örnek hesapla giriş yapmanız gerekir.'},
      {title:'Formaya baskı nasıl eklenir?',body:'Baskıya açık üründe isim ve numarayı yazın. Forma arka görünümündeki önizlemeyi kontrol edin.'},
      {title:'Kargo ücreti nasıl hesaplanır?',body:'Örnek sepet ürün tutarı indirimden sonra 3.500 TL veya üzerindeyse kargo ücretsizdir.'},
      {title:'Nasıl ödeme yaparım?',body:'Örnek kart, havale ve kapıda ödeme seçenekleri demo içindir. Banka veya kart numarası girilmez.'},
      {title:'Siparişi nasıl iptal ederim?',body:'Sipariş hazırlık aşamasındaysa hesabınızdan ayrıntıyı açıp iptal işlemini onaylayın.'},
      {title:'Demo indirim kodları hangileri?',body:'Sepette BURSA10 veya TIMSAH100 kodlarından birini deneyebilirsiniz.'}
    ]
  },
  'gizlilik-ve-guvenlik': {
    title:'Gizlilik ve Güvenlik',description:'Örnek üyelik, tarayıcı depolaması ve Firebase çalışma biçimleri.',
    sections:[
      {title:'Örnek veriler',body:'Yerel çalışma modunda örnek üyelik, sepet ve sipariş verileri bu tarayıcıda tutulur. Firebase modunda giriş yapan kullanıcının örnek kayıtları yapılandırılan projeye yazılır.'},
      {title:'Son bakılan ürünler',body:'Son bakılan ürünlerin katalog numaraları bu sekmenin tarayıcı oturumunda saklanır.'},
      {title:'Ödeme ve iletişim',body:'Gerçek kart veya banka bilgisi girilmez. İletişim ve bülten formları yerel simülasyondur.'}
    ]
  },
  'iade-ve-degisim': {
    title:'İade ve Değişim',description:'Teslim edilmiş örnek siparişlerde iade akışı.',
    sections:[
      {title:'İade kaydı',body:'Teslim edilmiş örnek sipariş ayrıntısında iade açıklamasını yazın. İsim ve numara baskılı kalemler örnek iade akışının dışındadır.'},
      {title:'Takip',body:'Hesapta görünen durum, örnek iade talebinizin kaydını gösterir.'}
    ]
  },
  'kullanim-kosullari': {
    title:'Kullanım Koşulları',description:'BursaStore eğitim demosunda örnek hesap, sipariş ve görsellerin kullanımı.',
    sections:[
      {title:'Eğitim amaçlı kullanım',body:'Bu mağaza ders kapsamında hazırlanmış bir uygulamadır. Katalogdaki ürünler ve fiyatlar örnektir. Sepeti onaylamak yalnızca örnek bir sipariş kaydı oluşturur.'},
      {title:'Örnek bilgiler',body:'Üyelik, adres ve iletişim alanlarında sentetik bilgiler kullanın. Kart numarası, banka bilgisi veya gerçek teslimat adresi girmeyin.'},
      {title:'Görseller',body:'Katalog ve vitrinlerdeki örnek çizimler eğitim demosundaki ürünleri temsil eder.'}
    ]
  },
  'uyelik-sozlesmesi': {
    title:'Üyelik Sözleşmesi',description:'Eğitim projesinin örnek üyelik koşulları.',
    sections:[
      {title:'Demo hesap',body:'Örnek bilgiler kullanın. Hesap, sepet, adres, favori, sipariş ve yorum senaryolarını denemek içindir.'},
      {title:'Hesabı kapatma',body:'Üyelik bilgileri sayfasında şifrenizi doğrulayarak hesabınızı ve bağlı örnek kayıtları silebilirsiniz.'}
    ]
  },
  'mesafeli-satis-sozlesmesi': {
    title:'Mesafeli Satış Sözleşmesi',description:'Eğitim projesindeki örnek sipariş koşulları.',
    sections:[
      {title:'Sipariş senaryosu',body:'Sepette görülen fiyat ve kargo, eğitim amaçlı örnek hesaplamadır. Onay işlemi örnek bir sipariş kaydı oluşturur.'},
      {title:'Ödeme ve teslimat',body:'Demo mağazada tahsilat, faturalama veya fiziksel teslimat yapılmaz.'}
    ]
  },
  'siparis-ve-teslimat': {
    title:'Sipariş ve Teslimat',description:'Örnek kargo seçenekleri, ücretsiz gönderim eşiği ve takip.',
    sections:[
      {title:'Kargo seçimi',body:'Adres seçildikten sonra Yurtiçi Kargo veya Mağazadan teslim seçilebilir.'},
      {title:'Sipariş takibi',body:'Onay sayfasındaki numarayı hesap ayrıntısında veya Kargom Nerede sayfasında kullanın.'}
    ]
  },
  kvkk: {
    title:'KVKK Aydınlatma Metni',description:'Eğitim amaçlı veri işleme bilgilendirmesi.',
    sections:[
      {title:'Örnek kayıtlar',body:'Projede iletişim, adres ve alışveriş alanları sentetik veriyle denenmek için tasarlanmıştır.'},
      {title:'Kayıtların silinmesi',body:'Yerel modda tarayıcı depolamasını temizleyebilirsiniz. Hesap içindeki silme işlemi, yapılandırılan oturum modundaki hesabı kaldırır.'}
    ]
  }
}
