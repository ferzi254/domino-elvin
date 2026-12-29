/* PROQRAM: proqramın öz birləşmələri («Söz birləşmələri» mövzusu). KARTLAR: kartların şəklindən köçürülənlər («Öz sözlərim»).
   Birləşmələr «|» ilə ayrılır (içində vergül ola bilər), KARTLAR-da hər sətir bir kartdır.
   sozler.js-dən sonra, kok.js-dən əvvəl yüklənir. */
(function (g) {
  const PROQRAM = `
Qaynana yeməyi|Yanmış plov|Duzsuz xörək|Acgöz qonaq|Son tikə|Dadlı söhbət
Gecə qəlyanaltısı|Soyuducunun qapısı|Qazmaq savaşı|Şirin çay|Limonlu çay|Bişməmiş yumurta
Pendir çörək|Kabab tüstüsü|Doymaq bilməyən adam|Dolma bükən nənə|Qoz mürəbbəsi|Xəmir yoğuran əllər
Duzlu balıq|İsti təndir çörəyi|Ağızda əriyən paxlava|Yarımçıq pəhriz|Bazar ertəsi pəhrizi|Boş qazan
Şit zarafat|Acı soğan|Turşumuş süd|Kartof soyan əsgər|Tort üstündə şam|Pişik yuxusu
Tənbəl pişik|Yaş it|Danışan tutuquşu|Kor yarasa|Qaçan toyuq|Xoruz səsi
Toyuq hini|Eşşək inadı|Dəvə karvanı|Balıq yaddaşı|Tısbağa yürüşü|Qarışqa yuvası
Milçək vızıltısı|Ağcaqanad gecəsi|Ac canavar|Hiyləgər tülkü|Qorxaq dovşan|Fil xortumu
Zürafə boynu|Pinqvin yerişi|Meymun balası|Dəli dana|Quzu dərisində canavar|Qızıl balıq
İlan zəhəri|Qurbağa xoru|Timsah göz yaşı|Pələng cizgisi|Taksi növbəsi|Son avtobus
Qatar bileti|Boş benzin çəni|Partlamış təkər|Qırmızı işıq|Ehtiyat təkər|Dayanacaq davası
Geri yanalma|Köhnə Jiquli|Təyyarə yeməyi|İtmiş çamodan|Metro izdihamı|Pəncərə kənarı
Sürücülük imtahanı|Cərimə qəbzi|Motosiklet səsi|Uzun yol söhbəti|Velosiped zənciri|Gəmi kapitanı
Lift qorxusu|Tərs yol|Sərnişin oturacağı|Sükan arxası|Naviqator səsi|Dönmə işığı
Siqnal verən sürücü|Məktəb zəngi|Ev tapşırığı|Köçürmə vərəqi|Lövhə qarşısında|Arxa parta
Sərt müəllim|Valideyn iclası|İki qiyməti|Buraxılış gecəsi|Dərsdən qaçmaq|Yay tətili
Sinif rəhbəri|Əlaçı şagird|Yarımçıq qələm|Riyaziyyat qorxusu|Kitabxana sükutu|Tələbə yataqxanası
İmtahan həyəcanı|Diplom işi|Yoxlama yazısı|Bufet növbəsi|Rəngli karandaş|Məktəb çantası
Təbaşir tozu|Beden dərsi|Fiziki tərbiyə müəllimi|Birinci sentyabr|Xor dərsi|Köhnə gündəlik
Son zəng|Ölü batareya|Sındırılmış ekran|Unudulmuş parol|Səhv zəng|Wi-Fi şifrəsi
Selfi çubuğu|Səsli mesaj|Oxunmamış mesajlar|Saxta profil|Simsiz qulaqlıq|Telefon asılılığı
Qara siyahı|Qrup çatı|Canlı yayım|Bəyənmə düyməsi|Gecə rejimi|Yaddaş doludur
Şarj kabeli|Uçuş rejimi|Televizor pultu|Paltaryuyanın səsi|Köhnə radio|Robot tozsoran
Səhv ünvan|Video zəng|Spam məktub|Rəqəmsal saat|Bəy otağı|Gəlin buketi
Xına gecəsi|Toy rəqsi|Tamada sağlığı|Pul səpmək|İlk rəqs|Bal ayı
Elçi daşı|Şirin çay süfrəsi|Bacanaq söhbəti|Baldız paxıllığı|Əmioğlu toyu|Uzaq qohum
Qonşu dedi-qodusu|Ailə sirri|Evin kiçiyi|Əkiz qardaşlar|Nənə nağılı|Baba papağı
Uşaq arabası|Körpə gülüşü|İlk addım|Süd dişi|Oyuncaq davası|Dayə axtarışı
Ayaqyalın gəzmək|Tərsinə köynək|Deşik corab|Tək corab|Dar şalvar|Dikdaban əzabı
Ütüsüz şalvar|Dəb dəlisi|Papaqsız kişi|Qış paltosu|Yaş çətir|Saxta dırnaq
Qıvrım saç|Keçəl baş|Uzun kirpik|Rəngli saç|Bığ yağı|Saqqal modası
Güzgü qarşısında|Qızıl boyunbağı|Yun jaket|İdman ayaqqabısı|Cırılmış cib|Sökülmüş düymə
Bərbər söhbəti|Ətir iyi|Üz maskası|Makiyaj çantası|Bazar paltarı|Ürək döyüntüsü
Kəpənəklər uçuşur|İlk məhəbbət|Gizli pərəstişkar|Qısqanc sevgili|Sınıq ürək|Sevgi üçbucağı
Şirin yalan|Ağ yalan|Quru söz|Boş vəd|Saxta təbəssüm|Göz yaşı
Daş ürək|Buz kimi baxış|İsti qucaq|Utancaq oğlan|Vəfalı dost|Köhnə dost
Dost xəyanəti|Barışıq çayı|Küsülü uşaq|Təklik qorxusu|Gecə fikirləri|Şirin xəyal
Qorxulu yuxu|Paxıl göz|Bakı küləyi|Dənizkənarı gəzinti|İçərişəhər divarı|Papaq atdı
Yumurta döyüşü|Səməni süfrəsi|Muğam gecəsi|Aşıq sazı|Meyxana gecəsi|Xəzər ləpəsi
Quba alması|Göyçay narı|Lənkəran çayı|Şəki xanı|Gəncə çinarı|Naxçıvan duzu
Şuşa qalası|Qobustan qayaları|Yanar dağ|Çovqan oyunu|Kəlağayı ipəyi|Mis samovar
Tut ağacı altında|Kənd havası|Dağ bulağı|Penalti zərbəsi|Ofsayd qaydası|Boş qapı
Azarkeş mahnısı|Son dəqiqə qolu|Qapıçı əlcəyi|Ehtiyat oyunçu|Zərli kubok|Ağır çəki
Güləş xalçası|Boks əlcəyi|Şahmat atı|Domino taxtası|Nərd zəri|Zərin düşməsi
Hovuz papağı|Batan üzgüçü|Marafon qaçışı|Qızıl medal|Məğlub komanda|Qışqıran məşqçi
Stadion qapısı|Kompüter oyunu|Uduzan ödəyir|Dişçi qorxusu|İynə vurmaq|Ağ xalat
Həkim xətti|Acı dərman|Bitməyən öskürək|Burun axması|Yüksək hərarət|Gipsli ayaq
Ağıl dişi|Baş gicəllənməsi|Yuxusuz gecə|Yuxulu gözlər|Xoruldayan ər|Hıçqırıq tutması
Asqırmaq istəyi|Qaşınan bel|Soyuq duş|Qaynar hamam|Kisə çəkən hamamçı|Köpüklü vanna
Göz damcısı|Qulaq çubuğu|Yara bandı|Vitamin qutusu|Tibb maskası|Müdir otağı
Borc dəftəri|Boş cüzdan|Kredit kartı|İpoteka növbəsi|Bank növbəsi|İş müsahibəsi
Ofis dedi-qodusu|Nahar arası|Tənbəl işçi|Yalançı satıcı|Bazar sövdələşməsi|Endirim növbəsi
Pul kisəsi|Dəmir pul|Saxta pul|Bahalı hədiyyə|Pulsuz nahar|Qaz sayğacı
İşıq pulu|Su kəsintisi|Kirayə ev|Ev yiyəsi|Təmir tozu|Sınıq kran
Damcılayan tavan|Şimşək çaxması|İlk qar|Qar topu|Qar adamı|Buz üstündə
Payız yarpağı|Yaz yağışı|Güclü külək|Tozlu yol|Dəniz ləpəsi|Isti qum
Günəş yanığı|Ay tutulması|Düşən ulduz|Dağ zirvəsi|Qara bulud|Səhər şehi
Qızıl payız|Şaxta babanın saqqalı|Meşə yanğını|Zəlzələ gecəsi|Quyu suyu|Palıd kölgəsi
Kaktus tikanı|Qızılgül tikanı|Çobanyastığı çayı|Günəbaxan tarlası|Göbələk mövsümü|Meşədə azmaq
Yalan maşını|Uçan xalça|Sehrli çıraq|Div anası|Qorxulu nağıl|Ruhlar evi
Gizli qapı|Xəzinə sandığı|Taxta ayaq|Yadplanetli qonaq|Uçan boşqab|Super qəhrəman
Kosmonavt yeməyi|Aya səyahət|Robot xidmətçi|Falçı fincanı|Kofe falı|Cadugər süpürgəsi
Şeytan barmağı|Səhrada ilğım|İtmiş ada|Şüşədə məktub|Köhnə qəsr|Qara pişik
Məşhur dələduz|Bank qarəti|Dilimin ucundadır|Ağzın bal dadsın|Əlin var olsun|Gözün aydın
Yolun açıq olsun|Ayağın yüngül olsun|Gecən xeyrə qalsın|Üstünü ört|Qapını bağla|Ayaqqabını çıxart
Səsini kəs|İşığı söndür|Mənə toxunma|Məni gözləmə|Haradasan indi|Beş dəqiqəyə çatıram
Yoldayam gəlirəm|Bir stəkan su|Birini də iç|Doymamısan ye|Ac deyiləm|Heç nə olmayıb
Sabah başlayacam|Axırıncı dəfədir|Şəklimi çək|Bura bax|Tələsmə yetişərsən|Pulum yoxdur
Dəvədən böyük fil var|Ağac bar verəndə|Bir güllə ilə iki dovşan|Dovşana qaç deyir|İlan vuran ala çatıdan qorxar|İtlə pişik kimi
Burnunu soxmaq|Quyruq bulamaq|Qulaq asmaq|Baş aparmaq|Dil tökmək|Dişini qıcamaq
Göz qoymaq|Ürək yandırmaq|Can atmaq|Ağız büzmək|Qaş qabaq|Barmaq dişləmək
Əldən düşmək|Yel qanadlı|Dərisinə sığmamaq|Ayağını yorğanına görə uzat|Damdan düşən kimi|Süddən ağzı yanan
Köpüyə minmək|Suyu süzülə süzülə|Papağını qabağına qoy|Karaoke ulduzu|Səhnə qorxusu|Məşhur müğənni
Film qəhrəmanı|Hind filmi sonluğu|Türk serialı davası|Kino bileti|Popkorn qoxusu|Komediya filmi
Teatr pərdəsi|Sirk klounu|İp üstündə gəzən|Sehrbaz papağı|Dovşan çıxaran sehrbaz|Köhnə qramofon
Zurna balaban|Nağara ritmi|Saz havası|Gitara teli|Radio aparıcısı|Hava proqnozu aparıcısı
Reklam fasiləsi|Qırmızı xalça|Avtoqraf növbəsi|Rəssam fırçası|Muzey gözətçisi|Əl işi
Köhnə fotoşəkil|Pozulmuş lift|Yuxarı qonşu|Səs salan qonşu|Beşinci mərtəbə|Açar dəliyi
Qapı zəngi|İtmiş açar|Xalça çırpmaq|Qab yumaq növbəsi|Boş dolab|Divanın altı
Tozlu çardaq|Zirzəmi siçanı|Balkonda paltar|Çarpayının altı|Sınıq stəkan|Güzgü qırığı
Hörümçək toru|İşıq kəsilməsi|Şam işığında şam yeməyi|Dağınıq otaq|Yumşaq yastıq|Yastıq davası
Yorğan altı|Köhnə xalça|Bağ evi|Qaynana dili|Gizli siyirmə|Qoşa şeş
İllik abunə|Təkgöz quldur|Qızıl dişli dayı|Mərmər heykəl|Toy maşını|Çaypulu gözləyən taksi
Əlini yumadan oturma|Tərs düşən zərlər|Süfrədən qalxmayan qonaq|Son qutab|Tək qalan corab|Yuxuda danışmaq
Duş altında mahnı|Tualetdə telefon|Güzgüdə rəqs|Şəkil üçün gülümsəmək|Səhv qapını döymək|Zarafatı başa düşməyən
Öz zarafatına gülən|Hər şeyi bilən dayı|Hamıya məsləhət verən bibi|Qapıda bitməyən söhbət|Liftdə yad adam|Xoruldayan qonaq
Nənənin gizli konfeti|Babanın eynəyi|Dondurma beyni dondurdu|Limon yeyən körpə|Çətiri uçan qadın|Yağışda təzə saç
Ağ köynəkdə ketçup|Qayışsız şalvar|Oğurlanmış kartof fri|Qızardılmış soğan iyi|Növbəyə soxulan adam|Son yer davası
Avtobusda yatmaq|Saqqızdan şar|Buzda sürüşən müdir|Pişikdən qorxan it|İtdən qaçan poçtalyon|Balıqsız balıqçı
Milçək ovlayan ata|Tısbağa ilə yarış|Dəvə belində selfi|Toyda yuxulayan uşaq|Tort oğrusu
`;
  const KARTLAR = `
Gilənar mürəbbəsi|Kartof qızartması|Pis qonşu|İşlənmiş telefon|Qış tətili
Nahar fasiləsi|Qarabağ müharibəsi|Canın sağ olsun|Yuxu görürəm|Ailə səadəti
Çobanın çomağı|Maqazin çörəyi|Kasıb oğlan|Dərman pulu|Toyuq lələyi
Yaxamı burax|Risk etmirəm|Pis vərdiş|Babalarımızdan miras|Gözümü aldadım
Basabas marşrut|Sənə saqqal yaraşır|Başına daş düşsün|Bəy tərifi|Atlı qarışqa
Türkün məsəli|Dəlidən doğru xəbər|Üzü qibləyə|Boşalt ciblərini|Şəhidlər xiyabanı
Yastığın yüngül olsun|Gələndə çörək al|Plombir dondurması|Göbələk supu|Pivə boçkası
Nərd taxta|Qarın qulu|Dodaq boyası|Zarafat edirəm|Şam işığı
Siçan tələsi|Dostum cibimdir|Qızıl diş|Qarın ağrısı|Çayın qaşı
Ağ atlı oğlan|Oyunçu aparsın|Təhlükəsizlik kamerası|Bağışlanmaz səhv|Tək əldən səs çıxmaz
Donquldayan ayı|Paza keçdik|Əsgər marşı|Boş oturma!|Kondisioner ustası
Ayı pəncəsi|Reklam vaxtı|Ağstafanın kruqu|Şadlıq sarayı|Telefon xətti
Ana vətən|Gürcü limonadı|Fil dişi|Super market|Can dəsmalı
Tək səbir|Qalx ayağa!|Şəki pitisi|Əllər yuxarı!|Yerişinin xəstəsiyəm
Döyüş əmri|Alın yazısı|Məsafə saxla|Gözüm qaraldı|Bambılılıq eləmə
Kef elə|Toyuq ləvəngisi|Piyada keçidi|Zülmət qaranlıq|Eramızdan əvvəl
Təslim olun|Tanış olaq?|Şəki halvası|Qarımış qız|Yarpaq dolması
Dil pəhlivanı|Rəngin solub|Tələsən təndirə düşər|Nə gündəsən?|Qır qazanı
Meyxana deyişməsi|Bir qutu siqaret|Evin tək oğlu|Dəlixana ilə üzbəüz|Gözüm qamaşdı
Yerə zibil atmayın|Kondisioner işləmir|Kölgəndən qorxma|Evim gözəl evim|Tort resepti
Yaxşı yol|Paltar ipi|Qab şampunu|Bazar çörəyi|Camış qatığı
Keçi məməsi|Nar çiçəyi|Gizli kamera|Bağışla məni|Yuxu dərmanı
Kim harda qaldı?|Gənclər şəhərciyi|Qədim Bakı|Nahar fasiləsi|Kənd qızı
Kafel ustası|Ciyər kababı|Meşəyə insan gəlib|Hava buludludur|Küsmək bizə yaraşmır
Bilyard zalı|Həvəsim ölüb|Sənə inanıram|Qarpız dilimi|Qarın qurultusu
Biri var idi, biri yox idi|Dəriyə qulluq|Hərəyə bir ağac əkək|Ölümdən qayıtdım|Sistem işçisi
TikTok videosu|Taksi sifarişi|Mehriban olun|Gələndə çörək al|Balqabaq tumu
Ağzı göyçək|Eşşək arabası|Pis niyyət|Çatma qaş|Yoğun bağırsaq
Bəy-gəlin maşını|Ziyalı ailə|Nənəmin təndiri|Nervimnən oynama|Olacağa çarə yoxdur
Xalqın gözü tərəzidir|Əlvida gedirəm|Axşam bazarı|Kofe üçü birində|Ağır cinayət
Başdan xarab|Çaynikin lüləyi|Dəri kurtka|Sehrli güzgü|Kənd soveti
Üzüm yarpağı|Pol ağacı|Qoz ağacı|Duz qabı|Zurna səsi
Ayran dönər bir manat|Axtaran tapar|Moruq mürəbbəsi|Get təzədən gəl|Həyat qumardır
Gəl ağac əkək|Dəvəquşu yumurtası|Bayquş ulayır|Pəncərədən daş gəlir|Dəlinin buynuzu olmur
Nanə cövhər|Palatka toyu|Ağıllı ol!|Söz vermişdin|Mavi səma
Gözüm qamaşdı|Mənə ayfon al|Toyda dava|Arxamca gəlmə|Balıq kürüsü
Soyutma balıq|Tut arağı|Xəmir xörəyi|Uşaq bağçası|Siqaret tüstüsü
Əlifba kitabı|Göz qələmi|Ay işığı|Söz yarası|Alt paltarı
Siçan tələsi|Baş ağrısı|Araq butulkası|Şəkər tozu|Quzu kababı
Mətbəx robotu|Elektrikli süpürgə|Şok endirim|Baxışlara bax|Ətin tökülsün
Problem yoxdur|Səhrada su|Yaxın gələcək|Özbək aşı|Dəvə tikanı
Topdan satış|Leyli Məcnun|Cib dəsmalı|İydəli bulaq|Problem yoxdur
Tərin içindəyəm|Duz yükü|Səylərin qırılsın|Zavod direktoru|Qanacağın olsun
Falçıya inanma!|Sürücülük vəsiqəsi|Rüşvət cinayətdir|Saç ustası|Daş hasar
Dollarnan kredit|İncə dərəsi|Can Bakı|Növbəti hədəf|Xəttim pisdi
Zəhləmi tökmə|Böyüklərə hörmət|Gözüm aydın|Uşaqlar gələcəyimizdir|Atları yəhərlə
Balıq yağı|Başdan xarab|Belimi qaşı|Sarımsaq iyi|Burada maşın saxlama
İstifadə müddəti bitib|Səməni halvası|Balıq başdan iylənir|Camaat nə deyər|Quzunu qurda tapşırmaq olmaz
Ayılar armudu sevir|Dağdan sel gəldi|Endirimli mallar|Dost qırılmaz zəncirdir|Ay uşaq, get yat
Xırda pul|Bacanaqlar serialı|Baş soğan|Səhər yeməyi|Ütülü köynək
Çeçələ barmaq|Şou-biznes|Qəpik-quruş|Məktəb illəri|Uğur olsun
Bitdi baş|Telefon ziyandır|Tarix muzeyi|Soyuq əllər, isti ürəklər|Fil qulağında yatıb
Xoş gəlmisiniz|Pulgir adam|Başımı xarab eləmə|İdman sağlamlıqdır|Qarabağ Azərbaycandır
Xeyir-dua ver|Mavi balina|Danışığına fikir ver|Gəlinin fatası|Özündən muğayat ol
Zəhmət olmasa|Yarıyoldan qayıtdım|Pulu xırdala|Bəyin oğurlanması|Qab şampunu
Sənə inanıram|Get yat, gecdi|Dondum soyuqdan|Meymunluq eləmə|Şahmat taxtası
Xəstə adam|Heydər parkı|Yük maşını|Burunun ucu|Əla qiymət
Hisə verilmiş balıq|Hər şey su qiymətinə|Sual-cavab|Danışığına fikir ver|Türk malı
Bəri bax|Əlin ağırdı|Qadın böyük qüvvədir|Zalım fələk|Parıldayan qızıl
Qudalar mahnısı|Semiçka, çipsi, kola|Kasıbın ürəyi açıqdır|Qiymətlər əl yandırır|Qadan alım
Xoşqədəmin verilişi|İnsan uça bilmir|Badımcan turşusu|Noldu, Paşinyan?|Mal həkimi
Üç badam, bir qoz|Dostlar kafesi|Göy qurşağı rəngləri|Bilik yarışı|Bəxtini bir daha sına
Xarı bülbül|Şəhadət barmağı|Gəl barışaq|Zalım fələk|Zarafat götürmürəm
Papanın gül balası|Daxili gözəllik|Vurma cədvəli|Mini yubka|Südəmər körpə
Qarın qutabı|Öpmə, qripəm|Xırda pul|Nöqtə-vergül|Gün işığı
Mələməmiş quzu|Saat neçədir?|Məhlə uşağı|Bizim market|Ay Zaur
Qaydasız döyüş|Gələndə çörək al|Qədir ağacı|Ay məni qınayan|Mənim balam bal dadır
Həyatın qanunu|Bəxtin gətirib|Tərs damar|Cənnət məkan|Şirbalanın məhəbbəti
Özün bilərsən|Dörd çarx|Sevgi etirafı|Vulkan püskürməsi|Ata ocağı
Gözdən pərdə asmaq|Allaha ibadət|Sağ yoldu|Kimin uşağısan?|Topla, qazan
Bu zəngimseli sənə görə qoymuşam|Əncir qurusu|Kül başına|Hava proqnozu|İnan mənə
Latın Amerikası|Çernil ləkəsi|Minnət eləmə|Sahibsiz çanta|Diqqət! Diqqət!
Axırıncı yol|Zövqlər müxtəlifdir|Öz aramızdır|Bacarana can qurban|Hisslərimlə oynama
Nuş olsun|Oğlan evi|Öd kisəsi|Bibimin xalası nəvəsi|May gilası
Şərikli çörək|Həzin musiqi|Sərin su|Çay evi|Bəxt üzüyü
Sarı gəlin|Zəif internet|Boşalmış təkər|Tibb bacısı|Rus ayısı
Qaz pulu|Kişi sözü|Qız qalası|Buludlu hava|Çorniye qlaza
Qaşıq xəngəli|Cənab prezident|Canavar dişi|Yer kökü|Evdar qadın
Artistlik etmə|Ay yazıq|Beş mərtəbə|Kefli beçə|Şeytan-mələk
Şərəf ordeni|Xalq artisti|Qaçdı-tutdu|Mətbəx mebeli|Qarın qutabı
Dəymə düşər|Zeytun yağı|Bərk gedən|Aman ayrılıq|Çoban yastığı
Sünnət toyu|Ailə başçısı|Xırda pul|Odun peçi|Diş çöpü
Körpə səsi|Qar dənəsi|Türk malı|Parnik xiyarı|Təbiəti qoruyaq
Əyri mismar|Yüz faiz|Dolu avtobus|Salam əleyküm|Zibil qutusu
Ölümcül zərbə|Subaylıq sultanlıqdır|Məcazi məna|Azadlıq qəzeti|Gənc müəllim
Küçə davası|Türk serialı|Qarabağ bizimdir|Hövsan qəsəbəsi|Ay canı yanmış
Təpənə dəysin|Öldüm gülməkdən|Yapma ya|Topdan satış|Üzünü turşutmaq
Qurd qapısı|Göz dəyməsin|Quşların cəhcəhi|Plastik əməliyyat|Ölsəm bağışla
Hədiyyə kuponu|Zəhərin olsun!|Etmə eləmə|Türkün məsəli|Qanımı qaraltma!
Vağzalı rəqsi|Baban qurban|Çiynindəki mələklər|Son xəbərdarlıq|Boğazında qalsın
Bir dəri, bir sümük|Dərdimi təzələmə|Sürət qatarı|Ağlamalı kino|Ərköyün övlad
Cavab qaytarma|Həsən keçəl, ya keçəl Həsən|Biabır olduq|Yollar tükənmir|Yarpaqlar tökülür
Sabun qabı|Ana dili|Uzun saqqal|Kontur yoxdu|Bahalı maşın
Torpaq yol|Qaraçı toyu|Şok xəbər|Dəmlənmiş çay|Qonşu qız
Ailə fotosu|Qanacağın, mərifətin olsun|Seni seviyorum|Qılçıqlı balıq|Belimi qaşı
De gəlsin!|Dərdlərimlə başbaşa|Namaz vaxtı|İştaham küsüb|Aramızda qalsın
Hədəfi nişan al|Yaxanı düymələ|Qozbel atın nağılı|Dırmaş nərdivana|Ağlamayana pəpə yoxdur
Sabun köpüyü|Başım gicəllənir|Sağlamlığınızı qoruyun|Əziz dostum|Qıdığım tutur
Bədən tərbiyəsi|Filmin sonu|Yağ ləkəsi|Tər iyi|Salam, necəsən?
Göygöl qoruğu|Qurutdu xəngəl|Sehrli xalat|Neft ölkəsi|Vur çatdasın
Ali təhsilli|Topuqdan don|Məsələnin həlli|Tənha canavar|Bakılı balasıyam
Bəd nəzər|Çatma qaş|Kənd yumurtası|Hərbi hissə|Gəlinin cehizi
Çay daşı|Silikon dodaq|Qaynar qazan|Dəniz ulduzu|Rəngli qələm
Poylu kəndi|Südlü aş|Şəhidlər ölməz|Samovar çayı|Həyat dərsi
Sevgi məktubu|Kitab vərəqi|Turş alça|Yol pulu|Bulaq suyu
İçinə cin girib|Gözümə gün düşür|Quluncumu qır|Toydan sonra nağara|Milli yeməklərimiz
Həcc ziyarəti|Ac qarına|Taleyinlə barış|İnandırıcı gəlmir|Canın sağ olsun
Dəniz mövsümü|Gözəllik qurban tələb edir|Qəsdimə durub|Qarğış tökmə!|Gözlə, gələcəyəm
Asan xidmət|Yağ bıçağı|Buz kimi|Narahat olma|Yaşıl alma
Güclü rəqib|Ağıldan kəm|Siqaret çəkmək qadağandır|Kukla teatrı|Dənizkənarı park
İçki haramdır|Onun arabası var|Budilnik qur|Sən xəttdə qal|Heyvanlar aləmi
İşləməyən dişləməz|Pərdə arxası|Yataq xəstəsi|Yekəbaş özünsən|Yeni tikili
Pivəynən gedər|Ruh əkizi|De sən öl|Atalar üçdən deyib|Yaz çiçəyi
Cırtdan nağılı|Qır qazanı|Səssiz-səmirsiz|Ürəyim parçalanır|Dağların qoynunda
Söyüş söymə|Sağ ol, a dayısı|Evdə kim var?|Dayanacaqda saxla|Sözünü geri al
Əlindən qan ağlayıram|Nar dənəsi|Zəhərli maddə|Havam çatmır|Şərab evi
Həyət evi|Şəxsi mesaj|Turşu xiyar|Acı bibər|Yarım kilo
Zəhləm getmiş|Sərin içkilər|Olmuş hadisə|Təbrik edirik|Bəxt üzüyü
Bazardüzü zirvəsi|Xəzərin sahili|Balıq sezonu|Bir qoşa kimdədir?|Balqabaq tumu
Şam ağacı|Qız qalası|Ailə başçısı|Zəmanət talonu|Çin malı
Dörd fəsil|Ana südü|Gözəllik salonu|Odun peçi|Gün eynəyi
Nə verərsən verərsən|Dağların zirvəsi|Qadın zərifliyi|Həyatın mənası|Payız gəldi
Qızı qaçırtdılar|Qol güləşi|Gözlərim yaşardı|Adəm və Həvva|Kömək edin
Arvadların davası|Xatırla məni|Köhnə kişilər|Ruhu şad olsun|Qaydalara əməl et
Xarici pasport|Cücə çığırtması|Saç ustası|Alış-veriş|Günəbaxan tumu
Dədəmin dədəsi|Şotu gətir|Balıq konservası|Güllü aboy|Başında turp əkir
Oyunçu aparsın|Yataq otağı|Tənək qayçısı|Natiqin maqazini|Kəsə yol
Mal bazarı|Milyonerlər məhəlləsi|Kərpic daxma|Hövsələm daralıb|Romantik hekayə
Ət baltası|Dağ keçisi|Sarımsaq iyi|Hind kinosu|Tənbəl adam
Adını çək, qulağını bur|Qızmar günəş|Ara məsafəsi|Pinqvin kulok|Evə bazarlıq
Zalatoy kalso|Çoban salatı|Yaşın çatmır|Yatıb qalmışam|Qum saatı
Turşu bankası|Yıxılan adam|Yaralı əsgər|Siqaret tüstüsü|Deyingən arvad
Xoş gəlmisiniz|Çay süfrəsi|Şor qoğal|Sabir kişi|Bal arısı
Hörümçək yuvası|Çoban iti|Beton yol|Nisyə dəftəri|Kişi sözü
Kəs səsini|Tualet kağızı|Su quyusu|Can həkimi|Domino daşı
`;
  const acar = (t) => t.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim();
  const gorulen = new Set(); // eyni birləşmə bir neçə kartda ola bilər, oyuna bir dəfə düşür
  const ayir = (m) => m.trim().split(/[|\n]/).map((t) => t.trim()).filter((t) => t && !gorulen.has(acar(t)) && gorulen.add(acar(t)));
  g.SOZLER.KARTLAR = ayir(KARTLAR);
  g.SOZLER.KATEQORIYALAR.unshift({ id: 'ifade', ad: 'Söz birləşmələri', ifade: true, sozler: ayir(PROQRAM) });
  /* Şəkilçili sözlərin kökü: «gözümü aldadım» çıxanda «göz» və «aldatmaq» da qadağandır. «!» — fel kökü */
  g.IFADE_KOK = Object.fromEntries(`
canın:can canı:can yaxamı:yaxa yaxanı:yaxa babalarımızdan:baba gözümü:göz gözüm:göz gözümə:göz gözlərim:göz gözdən:göz aldadım:alda! aldadım:alda! görürəm:gör! burax:burax! başına:baş başdan:baş başımı:baş başım:baş başında:baş
çobanın:çoban sənə:sənə yaraşır:yaraş! yaraşmır:yaraş! düşsün:düş! düşər:düş! düşür:düş! atlı:at atları:at atın:at türkün:türk dəlidən:dəli dəlinin:dəli dəlixana:dəli doğru:doğru qibləyə:qiblə boşalt:boşal! boşalmış:boşal! ciblərini:cib cibimdir:cib yastığın:yastıq
gələndə:gəl! gəlib:gəl! gəlir:gəl! gəlmir:gəl! gəldi:gəl! gəlsin:gəl! gəlmə:gəl! gələcəyəm:gəl! gəlmisiniz:gəl! dostum:dost aparsın:apar! bağışlanmaz:bağışla! bağışla:bağışla! əldən:əl əllər:əl əlin:əl əlindən:əl çıxmaz:çıx! donquldayan:donqulda! keçdik:keç! keçidi:keç! oturma:otur!
ağstafanın:ağstafa ayağa:ayaq qalx:qalx! yerişinin:yeriş xəstəsiyəm:xəstə saxla:saxla! saxlama:saxla! qaraldı:qaral! qaraltma:qaral! eramızdan:era qarımış:qarı! rəngin:rəng solub:sol! tələsən:tələs! təndirə:təndir gündəsən:gün deyişməsi:deyiş! evin:ev evim:ev evdə:ev evə:ev oğlu:oğul qamaşdı:qamaş!
yerə:yer atmayın:at! işləmir:işlə! işləməyən:işlə! işlənmiş:işlə! kölgəndən:kölgə qorxma:qorx! harda:harada qaldı:qal! qalsın:qal! qalmışam:qal! qal:qal! şəhərciyi:şəhər meşəyə:meşə buludludur:bulud küsmək:küs! küsüb:küs! həvəsim:həvəs ölüb:öl! ölümdən:öl! öldüm:öl! ölsəm:öl! ölməz:öl! öl:öl! inanıram:inan! inanma:inan! inan:inan! inandırıcı:inan!
dəriyə:dəri qulluq:qulluq hərəyə:hərə əkək:ək! əkir:ək! qayıtdım:qayıt! ağzı:ağız nənəmin:nənə nervimnən:nerv oynama:oyna! olacağa:olacaq xalqın:xalq tərəzidir:tərəzi gedirəm:get! gedir:get! gedər:get! gedən:get! getmiş:get! gecdi:gec birində:bir çaynikin:çaynik dönər:dönər axtaran:axtar! tapar:tap! qumardır:qumar ulayır:ula! pəncərədən:pəncərə vermişdin:ver! verilmiş:ver! verilişi:veriliş verərsən:ver! ver:ver!
toyda:toy toydan:toy arxamca:arxa elektrikli:elektrik baxışlara:bax! bax:bax! ətin:ət tökülsün:tök! tökmə:tök! tökülür:tök! səhrada:səhra dollarnan:dollar xəttim:xətt xəttdə:xətt xətti:xətt pisdi:pis tərin:tər içindəyəm:iç içinə:iç səylərin:səy qırılsın:qır! qırılmaz:qır! qır:qır qanacağın:qanacaq sürücülük:sür! falçıya:fal rüşvət:rüşvət cinayətdir:cinayət
zəhləmi:zəhlə zəhləm:zəhlə böyüklərə:böyük gələcəyimizdir:gələcək yəhərlə:yəhər belimi:bel qaşı:qaşı bitib:bit! bitdi:bit iylənir:iy iyi:iy deyər:de! deyib:de! deyingən:deyin! quzunu:quzu qurda:qurd tapşırmaq:tapşır! sevir:sev! seviyorum:sev! dağdan:dağ dağların:dağ zəncirdir:zəncir yat:yat! yatıb:yat! illəri:il ziyandır:ziyan muzeyi:muzey qulağında:qulaq qulağını:qulaq sağlamlıqdır:sağlam sağlamlığınızı:sağlam azərbaycandır:azərbaycan
danışığına:danış! gəlinin:gəlin özündən:öz özün:öz özünsən:öz aramızdır:ara aramızda:ara yarıyoldan:yarıyol pulu:pul xırdala:xırda bəyin:bəy oğurlanması:oğurla! dondum:don! soyuqdan:soyuq burunun:burun hisə:his qiymətinə:qiymət ağırdı:ağır qüvvədir:qüvvə parıldayan:parılda! qudalar:quda kasıbın:kasıb açıqdır:açıq yandırır:yan! yanmış:yan! qadan:qada alım:al! xoşqədəmin:xoşqədəm uça:uç! bilmir:bil! bilərsən:bil! noldu:noldu
bəxtini:bəxt bəxtin:bəxt sına:sına! barışaq:barış! barış:barış! götürmürəm:götür! papanın:papa öpmə:öp! qripəm:qrip mələməmiş:mələ! neçədir:neçə qınayan:qına! balam:bala dadır:dad! həyatın:həyat gətirib:gətir! gətir:gətir! şirbalanın:şirbala asmaq:as! allaha:allah yoldu:yol kimin:kim uşağısan:uşaq topla:topla! qazan:qazan zəngimseli:zəng qoymuşam:qoy! başına:baş mənə:mənə musiqi:musiqi
müxtəlifdir:müxtəlif bacarana:bacar! hisslərimlə:hiss bibimin:bibi gilası:gilas şərikli:şərik qaçdı:qaç! qaçırtdılar:qaç! tutdu:tut! tutur:tut! dəymə:dəy! dəysin:dəy! dəyməsin:dəy! ayrılıq:ayrıl! təbiəti:təbiət qoruyaq:qoru! qoruyun:qoru! qoruğu:qoruq bizimdir:bizim təpənə:təpə gülməkdən:gül! üzünü:üz üzü:üz üzbəüz:üz turşutmaq:turş quşların:quş zəhərin:zəhər zəhərli:zəhər qanımı:qan çiynindəki:çiyin boğazında:boğaz
dərdimi:dərd dərdlərimlə:dərd təzələmə:təzələ! ağlamalı:ağla! ağlamayana:ağla! ağlayıram:ağla! qaytarma:qaytar! olduq:ol tükənmir:tükən! qaraçı:qaraçı dəmlənmiş:dəm mərifətin:mərifət başbaşa:baş iştaham:iştaha hədəfi:hədəf düymələ:düymə qozbel:qozbel dırmaş:dırmaş! nərdivana:nərdivan gicəllənir:gicəllən! qıdığım:qıdıq filmin:film necəsən:necə qurutdu:qurut çatdasın:çatda! çatmır:çat! təhsilli:təhsil topuqdan:topuq məsələnin:məsələ balasıyam:bala suyu:su alça:alça
arabası:araba girib:gir! quluncumu:qulunc qarına:qarın taleyinlə:tale qəsdimə:qəsd durub:dur! gözlə:gözlə! ağıldan:ağıl qadağandır:qadağa haramdır:haram dişləməz:diş tikili:tik! pivəynən:pivə atalar:ata üçdən:üç səmirsiz:səmir ürəyim:ürək parçalanır:parçala! qoynunda:qoyun söyüş:söy! söymə:söy! dayanacaqda:dayan! sözünü:söz geri:geri havam:hava bazardüzü:bazardüzü xəzərin:xəzər kimdədir:kim yaşardı:yaşar! arvadların:arvad ruhu:ruh qaydalara:qayda xarici:xarici çığırtması:çığır!
dədəmin:dədə natiqin:natiq hövsələm:hövsələ daralıb:daral! adını:ad çək:çək! çəkmək:çək! bur:bur! yaşın:yaş yıxılan:yıxıl! kəs:kəs! səsini:səs səssiz:səs vurma:vur! vur:vur! qur:qur! yoxdu:yox gündəsən:gün qoşa:qoşa yeməklərimiz:yemək ağıllı:ağıl
qazmaq:qazmaq kitabxana:kitabxana işçi:iş oyunçu:oyun hamamçı:hamam xidmətçi:xidmət yoxlama:yoxla! güllə:güllə gündəlik:gündəlik şəkli:şəkil şəklimi:şəkil qanadlı:qanad atdı:at! gəzinti:gəz! sevgili:sevgili qobustan:qobustan beşinci:beş birinci:bir axırıncı:axır dedi:de! gözləmə:gözlə! gözləyən:gözlə! asılılığı:asılı damcılayan:damcı yanalma:yanal!
qaçan:qaç! uçan:uç! uçuşur:uç! danışan:danış! bişməmiş:biş! turşumuş:turş doymaq:doy! doymamısan:doy! bilməyən:bil! bilən:bil! bükən:bük! yoğuran:yoğur! əriyən:əri! soyan:soy! itmiş:it! partlamış:partla! sındırılmış:sın! sınıq:sın! unudulmuş:unut! oxunmamış:oxu! cırılmış:cır! sökülmüş:sök! pozulmuş:poz! bitməyən:bit! xoruldayan:xorulda! qaşınan:qaşın! çəkən:çək! düşən:düş! verən:ver! verəndə:ver! vuran:vur! salan:sal! gəzən:gəz! yanan:yan! yanar:yan! batan:bat! qışqıran:qışqır! çıxaran:çıx! çıxart:çıx! ödəyir:ödə! deyir:de! deyiləm:deyil qorxar:qorx! çatıram:çat! gəlirəm:gəl! yetişərsən:yetiş! toxunma:toxun! başlayacam:başla! söndür:sön! ört:ört! bağla:bağla! uzat:uzan!
dilimin:dil ucundadır:uc ağzın:ağız ağızda:ağız gözün:göz yolun:yol yoldayam:yol ayağın:ayaq ayağını:ayaq gecən:gecə üstünü:üst üstündə:üst üstə:üst qapını:qapı qapıda:qapı ayaqqabını:ayaqqabı işığı:işıq işığında:işıq pulum:pul dəqiqəyə:dəqiqə stəkan:stəkan dövədən:dəvə dəvədən:dəvə dovşana:dovşan damdan:dam süddən:süd dişini:diş burnunu:burun papağını:papaq yorğanına:yorğan köpüyə:köpük dərisinə:dəri dərisində:dəri qarşısında:qarşı balkonda:balkon divanın:divan çarpayının:çarpayı şüşədə:şüşə meşədə:meşə soyuducunun:soyuducu paltaryuyanın:paltaryuyan babanın:baba nənənin:nənə zərin:zər ruhlar:ruh yuxulu:yuxu yuxusuz:yuxu yuxuda:yuxu yuxulayan:yuxu
gülümsəmək:gülümsə! gülən:gül! zarafatı:zarafat zarafatına:zarafat düşməyən:düş! döymək:döy! güzgüdə:güzgü tualetdə:tualet liftdə:lift çətiri:çətir yağışda:yağış köynəkdə:köynək qayışsız:qayış oğurlanmış:oğurla! qızardılmış:qızar! növbəyə:növbə soxulan:sox! soxmaq:sox! avtobusda:avtobus yatmaq:yat! saqqızdan:saqqız buzda:buz sürüşən:sürüş! pişikdən:pişik qorxan:qorx! itdən:it balıqsız:balıq balıqçı:balıq ovlayan:ov belində:bel yeyən:ye! beyni:beyin dondurdu:don! süfrədən:süfrə qalxmayan:qalx! dişli:diş təkgöz:təkgöz əlini:əl yumadan:yu! qalan:qal! oğrusu:oğru dağınıq:dağıt!
`.trim().split(/\s+/).map((x) => x.split(':')));
})(typeof window !== 'undefined' ? window : globalThis);
