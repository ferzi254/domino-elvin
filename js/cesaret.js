/* «Doğru, yoxsa cəsarət» — hər sətir bir sual / tapşırıq.
   {o} yerinə başqa bir oyunçunun adı düşür (ona görə yalnız şəkilçisiz: «{o} ilə», «{o} üçün»). */
(function (g) {
  const s = (t) => t.trim().split('\n').map((x) => x.trim()).filter(Boolean);
  g.CESARET = {
    dogru: s(`
      Qonşunun toyundan gələn musiqiyə mətbəxdə oynamısan? Kim gördü?
      Hansı sadə işi YouTube-a baxa-baxa edib daha da korlamısan?
      Yol soruşan adama bilmədən səhv yol göstərmisən? Hara gedib çıxdı?
      Ayağını stula çırpanda ona nə deyirsən? Senzura ilə de.
      Anan zəng edəndə səsin necə dəyişir? Göstər.
      «Mən yemirəm» deyib sonra gizlicə qazanın dibini təmizləmisən?
      Kreditlə aldığın ən mənasız şey nədir?
      Toyda zərfə az pul qoyub adını yazmamısan? Neçə manat idi?
      Qonaq gedəndə qapıda ən uzun neçə dəqiqə söhbət etmisən?
      Taksi sürücüsünə özün haqqında uydurduğun ən qəribə peşə nə olub?
      Dolma, plov, kabab: birini ömürlük yeməməlisən. Hansından keçərsən?
      Heç tanımadığın adamın toyuna girib yemək yemisən? Soruşanda nə dedin?
      Zəng gələndə telefona baxıb özü kəsilənə qədər gözləyirsən? Axırıncı dəfə kim idi?
      Ən son kimin statusunu başqasına göstərib «buna bax!» demisən?
      Sevgilinə və ya dostuna yazdığın mesajı ananın telefonuna göndərmisən?
      Kafedə hesab gələndə cibinə əl atmağı neçə saniyə gecikdirirsən?
      Fotonu paylaşandan sonra bəyənmələri neçə dəqiqədən bir yoxlayırsan?
      Kimin adını telefonunda elə yazmısan ki, özü görsə inciyər?
      Diş həkimindən qorxub növbədən qaçmısan?
      Qazmağın üstündə ailədə kiminlə dalaşırsan?
      Heç toyuqdan, qazdan və ya xoruzdan qaçmısan? Kim qalib gəldi?
      Zibili atmağa çıxıb onu özünlə işə və ya dərsə aparmısan?
      Pijamada evdən ən uzağa hara qədər getmisən?
      Kiminsə pişiyinə salam verib sahibinə salam verməyi unutmusan?
      Yolda büdrəyib sonra dönüb günahkar kimi yerə baxmısan?
      Mübahisə bitəndən sonra ağlına gələn ən yaxşı cavab nə olub? İndi de.
      Bir manatın üstündə kiminlə mübahisə etmisən? Kim uddu?
      Yeni ayaqqabı ayağını sıxanda «rahatdır» deyib neçə saat əzab çəkmisən?
      Hansı qohumunun adını həmişə unudursan?
      Hansı yeməyi bişirəndə qonşular pəncərəni bağlayır?
      Gülmək olmaz deyiləndə özünü saxlamaq üçün nə düşünürsən?
      Hansı mahnı çalanda özünü saxlaya bilməyib oynayırsan? Göstər.
      Uşaq vaxtı evdən qaçmaq istəyib hara qədər getmisən? Niyə qayıtdın?
      Futbola baxanda televizora qışqırıb oyunçuya ağıl verirsən? Nümunə göstər.
      Əl yazını özün oxuya bilməyəndə nə edirsən?
      Evdə televizor pultunun üstündə ən böyük dava necə bitib?
      Mağazada endirimdən aldığın və hələ də etiketi üstündə qalan nədir?
      «Bir tikə dadım» deyib kimin yeməyini axıra qədər yemisən?
      Heç güzgüdə özünə göz vurmusan? Bizə də göstər.
      Azca qızdırman olanda özünü necə aparırsan: adi xəstə, yoxsa vəsiyyət yazan? Göstər.
      Nəyə daha çox qışqırırsan: özün yıxılanda, yoxsa telefonun yerə düşəndə?
      Görüşə gedəndə həddən çox ətir vurmusan? Pəncərəni kim açdı?
      Sağlıq deyəndə «qısa danışacağam» deyib neçə dəqiqə danışmısan?
      Yalandan ağlamağı bacarırsan? On saniyən var, sübut et.
      Ən son kimdən xırda bir qisas almısan? Nə etdin?
      «Ac deyiləm» deyib neçə dəqiqə sonra yemisən?
      Qonaqlar gəlməmiş tortun kremini barmaqla dadmısan? İzini necə itirdin?
      Saçını hansı məşhur kimi kəsdirmək istəmisən, axırda kimə oxşamısan?
      Nərddə uduzanda nəyi günahlandırırsan: zərləri, daşları, yoxsa rəqibi?
      Qonşudan Wi-Fi şifrəsini istəmək üçün hansı bəhanə ilə qapısını döyərdin?
      Adını dəyişsən, sənə heç yaraşmayan ad hansı olardı? Hamı bir dəfə elə çağırsın.
      Neçə yaşına qədər qaranlıqdan qorxmusan? Düzünü de, dünən də sayılır.
      Uşaq vaxtı kimə «böyüyəndə səninlə evlənəcəyəm» demisən?
      Özün haqqında uydurduğun ən böyük qəhrəmanlıq əhvalatı hansıdır?
      İşə və ya dərsə getməmək üçün havanı bəhanə etmisən? Nə dedin?
      Kimin dəmlədiyi çay adi sudan fərqlənmir?
      Nəyi hər yerdə axtarıb axırda öz əlində və ya başında tapmısan?
      İtə, pişiyə və ya balığa verdiyin ən gülünc ad nə olub?
      Heç eskalatorda, fırlanan qapıda və ya turniketdə ilişmisən? Kim xilas etdi?
      İdmana başladığın gün neçənci dəqiqədə peşman oldun?
      Mağazada paketə pul verməyib hər şeyi qucağında aparmısan? Yolda nə düşdü?
      Uşaqlıqda qonşunun hansı ağacından gizlicə meyvə dərmisən?
      Qrup şəklində yalnız özünə baxıb «əla çıxıb» demisən? Qalanların gözü açıq idimi?
      Hansı mövzudan heç nə başa düşmürsən, amma başını tərpədib «hə» deyirsən?
      Müəllim «kim cavab verər?» deyəndə gözünü hara gizlədirdin? Göstər.
      Birinin yaşını səhv təxmin edib onu incitmisən? Neçə yaş artıq dedin?
      Səhər yuxudan duranda saçın nəyə oxşayır?
      Kafedə yalnız çay içib hamı ilə bərabər pul ödəmisən? İçində nə dedin?
      Hansı qohumun gələndə konfetləri, telefonunu və özünü gizlədirsən?
      Mesajı oxuyub ən çox neçə gün cavab verməmisən? Kimin idi?
      Hansı yeməyi yeyəndə mütləq üstünə tökürsən?
      Lətifə danışanda axırını unudub nə uydurmusan?
      Böyük yaşında uşaq yelləncəyinə və ya sürüşkəninə minib ilişmisən?
      Ən çox nəyi «axırıncı dəfədir» deyib yenə etmisən?
      Mağazada başqasının arabasını öz araban bilib aparmısan? İçində nə var idi?
      Öz səsini yazıda eşidəndə nə düşünürsən?
      Buradakılardan kimin internetdə nə axtardığını bilmək istərdin? Səncə, nə çıxar?
      Hansı reklama inanıb tamamilə lazımsız bir şey almısan?
      Buradakılardan kimi yuxudan zəngli saat yox, yalnız yemək iyi oyadar?
      Kim şəkil çəkəndə sənin başın və ya ayağın həmişə kadrdan kənarda qalır?
      Buradakılardan kim yolda yatsa, onu oyatmaq əvəzinə şəklini çəkərdin?
      Buradakılardan kim konfeti yeyib kağızını başqasının qabağına qoyur?
      Buradakılardan kim restoranda bir saat menyuya baxıb yenə eyni şeyi sifariş verir?
      Buradakılardan kim «on dəqiqəyə çatıram» deyəndə hələ yataqdadır?
      Buradakılardan kim bir sirri beş dəqiqəyə hamıya yayar?
      Buradakılardan kim sənə borcludur, amma özünü unutmuş kimi göstərir? Məbləği də de.
      Buradakılardan kim film boyu «bu kimdir, indi nə olacaq?» deyə soruşur?
      Buradakılardan kim qorxulu filmə yastığın arxasından baxır?
      Hansınız selfi çəkəndə ən çox vaxt itirir? Barmaqla göstər.
      Buradakılardan kimi toyda sağlıq deməyə buraxmaq təhlükəlidir?
      Buradakılardan kim pişiklə danışıb cavab gözləyir?
      Buradakılardan kiminlə şkaf yığsan, axırda vintlər artıq qalar, dostluq isə bitər?
      On manata hansı biabırçı işi görərdin? Bəs yüz manata?
      Hansını seçərdin: bir ay yalnız soğan yemək, yoxsa bir ay yalnız pıçıltı ilə danışmaq?
      Hansı daha pisdir: güləndə at kimi kişnəmək, yoxsa asqıranda toyuq kimi qaqqıldamaq? Seçdiyini göstər.
      Hansını seçərdin: ayaqlarının yerinə əl, yoxsa əllərinin yerinə ayaq? Kababı necə yeyərdin?
      Hansını seçərdin: getdiyin hər yerdə toy musiqisi çalınsın, yoxsa səsin xoruz səsi olsun?
      Hansı daha qorxuludur: hamı fikirlərini eşitsin, yoxsa hamı internetdə nə axtardığını görsün?
      Qaynanan ilə hansını seçərdin: bir həftə çadırda, yoxsa bir gün liftdə? Hələ yoxdursa, xəyal et.
      Hansını seçərdin: bütün paltarların bir ölçü kiçik olsun, yoxsa bütün ayaqqabıların iki ölçü böyük?
      Hansını seçərdin: hər gün saat üçdə səbəbsiz ağlamaq, yoxsa hər ciddi söhbətdə qəhqəhə çəkmək?
      Hansını seçərdin: barmaqların sosiska olsun, yoxsa saçın makaron? Acanda nə edərdin?
      Bir günlük prezident olsan, ilk hansı gülməli qanunu çıxarardın?
      Sənin adına küçə olsa, orada mütləq hansı mağaza olardı?
      Muzeydə mum heykəlin olsa, hansı pozada dayanardı? Göstər.
      Yadplanetlilər səni oğurlasa, neçə saata geri qaytararlar və niyə?
      Sənin üçün istifadə təlimatı olsa, «Diqqət!» sözündən sonra nə yazılardı?
      Evdə robot qulluqçun olsa, nəyə görə işdən çıxardı?
      Oğru evinə girsə, nəyi görüb gəldiyinə peşman olardı?
      Telefonun danışa bilsəydi, sənin haqqında birinci nəyi açıb deyərdi?
      Yastığın xatirələrini yazsa, kitabının adı nə olardı?
      Soyuducun dil açsa, səndən nədən şikayət edərdi?
      Corabların sənə şikayət məktubu yazsa, birinci cümləsi nə olardı?
      Sirkdə işləsən, hansı nömrə ilə çıxış edərdin?
      Qonaqlar getmək bilməsə, onları bir cümlə ilə necə qaçırardın?
      Gələcəkdən nəvən gəlsə, səndən birinci nəyin hesabını istəyərdi?
      Qonaqlara yeməyi özün bişirsən, neçənci dəqiqədə pizza sifariş verərlər?
      Hansı mənasız işdə dünya çempionu olardın?
      Sənin haqqında lətifə olsa, necə başlayardı? İndi uydur.
      Özünü ikinci əl əşya kimi satışa qoysan, elanda nə yazardın?
      Bir gün heç kim yalan danışa bilməsə, evdən çıxardınmı? Niyə?
      Gülüşün hansı əşyanın səsinə oxşayır? Gül, hamı qərar versin.
      Padşah olsan, növbəsiz keçənlərə hansı gülməli cəzanı verərdin?
      Mətbəx əşyası olsaydın, hansı olardın? Səbəbini ciddi üzlə de.
      Şəkil üçün, müdir üçün və qaynana üçün necə gülümsəyirsən? Üçünü də göstər.
      Qorxanda hansı səsi çıxarırsan? İndi bir dəfə çıxar.
      Xoşun gələn adam sənə yaxınlaşanda özünü necə itirirsən? Göstər.
      Romantik olmaq istəyib hamını güldürdüyün an nə olub?
      İlk qazandığın pulu hansı mənasız şeyə xərcləmisən?
      Yad adamı arxadan dostun bilib qucaqlamısan? O nə dedi?
      Marşrutda «saxla!» deməyə utanıb neçə dayanacaq artıq getmisən?
      Uşaqlıqda hansı böcəyi saxlamısan? Adını nə qoymuşdun?
      Nənən səni qonşulara necə tərifləyir? Bəs həqiqət nədir?
      Kiminsə evində ayaqqabını çıxaranda corabındakı deşiyi necə gizlətmisən?
      Çörək almağa gedib hər şeyi alıb, çörəyi unutmusan?
      Mikrodalğalı soba səs salmasın deyə onu axırıncı saniyədə dayandırırsan? Rekordun nədir?
      Hansı yemək şəklini paylaşmısan, amma özün bişirməmisən?
      Ən son hansı mövzuda balaca uşaqla ciddi-ciddi mübahisə etmisən?
      Təlimatı oxumadan nə yığmısan və axırda nə alınıb?
      Videozəngdə kameranın açıq olduğunu bilməyib nə etmisən?
      Videozəngdə mikrofonun açıq qalanda hamı səndən nə eşidib?
      Kim səni çox ciddi adam sanır? Həqiqəti bilsə, nə deyərdi?
      Fəxr etdiyin, amma heç kimin fikir vermədiyi istedadın hansıdır?
      Sənə yazılan upuzun mesaja yalnız «ok» yazmısan? Kim idi?
      Qonaqlıqda düşmüş tikəni ayağınla divanın altına itələmisən?
      Hansı dadsız şeyi «sağlamdır» deyə özünə sevdirməyə çalışmısan?
      Sənə deyilən ən qəribə kompliment nə olub?
      Ən son nə vaxt səni səbəbsiz gülmək tutub?
      {o} ilə boş adaya düşsən, üçüncü gün aranızda nə baş verər?
      {o} haqqında ilk təəssüratın nə olub? Bəs indi?
      {o} üçün evlilik elanı yaz: üç üstün cəhət, bir gizli qüsur.
      {o} həkim olsa, ona müalicəyə gedərdinmi? Niyə?
      {o} hansı heyvana oxşayır? Sübut da gətir.
      {o} məşhur olsa, jurnalistlərə onun haqqında nə uydurardın?
      {o} ilə bir günlük yerini dəyişsən, birinci nəyi korlayardın?
      {o} səndən yüz manat borc istəsə, hansı bəhanəni deyərdin?
      {o} prezident olsa, ilk əmri nə olardı?
      {o} ilə kinoya getsən, o hansı filmdə yatıb qalar?
      {o} haqqında film çəkilsə, janrı nə olardı və axırda kim sağ qalardı?
      {o} restoran açsa, menyuda nə olardı və sən ora girərdinmi?
      {o} ilə uzun yola çıxsan, neçənci kilometrdə maşından düşərdin?
      {o} gizli agent olsa, onu nə ələ verər?
      {o} sənin müəllimin olsa, dərsdən necə qaçardın?
      {o} üçün adı çox vacib səslənən, amma heç bir işi olmayan vəzifə uydur.
      {o} səhər yuxudan necə durur? Bilmirsənsə, təxmin edib göstər.
      {o} ilə bank yarsan, sizi neçə dəqiqəyə tutarlar və kimin ucbatından?
      {o} üçün ən uyğun mahnı hansıdır? Bir sətir oxu.
      {o} telefonunu sənin yanında unutsa, onun kamerası ilə nə çəkərdin?
      {o} nağılda kim olardı: şahzadə, div, yoxsa danışan eşşək? İzah et.
      {o} sənə hansı hədiyyəni versə, dostluğunuz bitər?
      {o} uşaq bağçasında işləsə, uşaqlar evə nə öyrənib qayıdardı?
      {o} xəbərlərə düşsə, xəbərin başlığı nə olardı?
      Tualetdə telefonla ən uzun neçə dəqiqə oturmusan? Orada nə edirdin?
      Axırıncı dəfə kimə yalan demisən? Nə idi?
      Zombilər gəlsə, buradakılardan birinci kimi onlara verib qaçardın?
      Güzgü qarşısında özünə hansı pozaları verirsən? Birini göstər.
      Çimərkən konsert verirsənmi? Repertuarında nə var?
      Gecə yarısı soyuducunun qarşısında ayaqüstü nə yemisən ki, səhər inkar etmisən?
      Yad adamı tanış bilib salam vermisənmi? Sonra necə canını qurtarmısan?
      Səhvən kiməsə göndərdiyin ən biabırçı mesaj nə olub?
      Buradakılardan kimin gülüşü sənə ən gülməli gəlir? Təqlid et.
      Yerə düşən yeməyi götürüb yemisən? Neçə saniyə keçmişdi?
      Telefonda «yoldayam» deyəndə əslində harada olursan?
      Sənə bir gün padşahlıq versələr, buradakılara hansı vəzifələri verərdin?
      Uşaqlıqda inandığın ən gülməli yalan nə idi?
      İnternetdə son axtardığın şey nədir? Düzünü de, telefonuna baxa bilərik.
      Hansı mahnını sevdiyini deməyə utanırsan? İndi iki sətir oxu.
      Heç özünü xəstəliyə vurmusanmı? Aktyorluğun neçə bal idi?
      Kimin zəngini görüb «sonra yığaram» deyib heç vaxt yığmamısan?
      Hədiyyə aldığın əşyanı başqasına hədiyyə vermisənmi? Tutulmusanmı?
      Toyda ən biabırçı anın nə olub?
      Ən çox neçə gün yuyunmadan qalmısan? Şahid varmı?
      Saçınla bağlı ən böyük fəlakət nə vaxt olub? Kim günahkar idi?
      Buradakılardan kimin telefonunu bir saatlığa almaq istərdin? Birinci nəyə baxardın?
      Yalan danışanda səni nə ələ verir? Göstər.
      Evdə tək qalanda ən qəribə nə edirsən?
      Kiməsə qoyduğun ən gülməli ləqəb hansıdır? Özü bilirmi?
      Heyvan olsaydın, hansı olardın və kimin evində yaşayardın?
      Ən gülməli yıxıldığın yer hara olub? Kim gördü?
      Pişiyin dilini bilsəydin, o sənin haqqında nə deyərdi?
      Şalvarın heç ən pis yerdə cırılıbmı? Necə gizlətmisən?
      Restoranda hesab gələndə hansı hiyləni işlədirsən?
      Dostunun bişirdiyi dadsız yeməyi tərifləmisənmi? Kimin yeməyi idi?
      Dərsdə və ya işdə yuxuya getmisənmi? Səni kim oyadıb?
      Buradakılarla boş adaya düşsən, kim balıq tutar, kim yalnız yeyər?
      Öz-özünə danışanda özünə necə müraciət edirsən?
      Səni hansı cizgi filmi qəhrəmanına oxşadırlar?
      Telefonunun ekranını kiminsə paltarına silmisən? Bildimi?
      Bir milyon manat udsan, bizə neçə manat verərdin? Hər kəsə ayrıca de.
      Ən axmaq qorxun nədir? Hörümçək demə, onu hamı deyir.
      Kiminsə yeməyini gizlincə yeyib «mən deyiləm» demisənmi?
      Görünməz olsaydın, buradakılardan birinci kimi qorxudardın?
      Ən qəribə yuxunu danış. İçində buradakılardan kim var idi?
      Hansı sözü elə çox işlədirsən ki, dostların səni onunla təqlid edir?
      Məktəbdən evə gələndə hansı qiyməti gizlətmisən? Harada?
      Sosial şəbəkədə kimin səhifəsinə gizlincə girib, səhvən köhnə şəklini bəyənmisən?
      Dondurmanı tək yemək üçün hansı yalanı danışmısan?
      Xəritəyə baxa-baxa azmısanmı? Hara gedib çıxmısan?
      Bir gün valideyninin yerinə keçsən, özünə hansı cəzanı verərdin?
      Gecikəndə ən çox işlətdiyin bəhanə nədir? İnandırıcı şəkildə indi de.
      Buradakılardan kim gizli agent olsa, elə birinci gün tutular? Niyə?
      Ən çox pul verib heç istifadə etmədiyin əşya hansıdır?
      Telefonunda eyni pozada neçə selfin var? Pozanı göstər.
      Lətifəni başa düşmədən gülmüsənmi? Nə vaxt?
      Kiməsə əl edib sonra bilmisənmi ki, o sənə yox, arxandakına əl edirmiş?
      Uşaqlıqda böyüyəndə kim olmaq istəyirdin? Ən qəribə variantı de.
      Hansı filmdə ağlamısan, amma «gözümə toz düşdü» demisən?
      Adını unutduğun adamla necə yarım saat söhbət etmisən?
      Üç arzun yerinə yetsə, birini buradakılardan kimə zarafat etmək üçün xərcləyərdin?
      Səni ən tez nə ilə satın almaq olar: dönər, yuxu, yoxsa pul?
      Corabının təkini itirəndə nə edirsən? Düzünü de, indi corabların cütdürmü?
      Birinin dediyini üç dəfə eşitməyib axırda «hə, düzdür» demisənmi? Nəyə razı olmusan?
      Ən qısa pəhrizin neçə saat çəkib? Onu nə pozub?
      Dəvət olunduğun yerə getməmək üçün uydurduğun ən yaxşı səbəb nədir?
      Bu otaqda kim daha çox xoruldayır? Necə bilirsən?
      Əgər həyatın film olsaydı, adı nə olardı və səni kim oynayardı?
      Birinci sevgin üçün etdiyin ən gülünc hərəkət nə olub?
      Səsli mesajını göndərməzdən əvvəl neçə dəfə yenidən yazırsan?
      Heç bağlı qapını itələyib «çək» yazısını sonra görmüsənmi? Kim baxırdı?
      Ən son nə vaxt uşaq kimi inciyib küsmüsən? Nədən ötrü?
      Buradakıların müdiri olsan, birinci kimi işdən çıxarardın? Niyə?
      Hansı yeməyi görəndə tərbiyəni unudursan?
      Alış-verişdə qiyməti görüb «bir az da gəzim» deyib qaçdığın şey nə olub?
      Fikrində kiminlə mübahisə edib qalib gəlmisən? Son cümlən nə idi?
      Özünə aid hansı şəkli silmək üçün pul verərdin?
      Tanınmış adam olsan, hansı qalmaqalla xəbərlərə düşərdin?
      Paltarını tərs geyinib küçəyə çıxmısanmı? Kim xəbər verdi?
      Superqüvvən olsa, onu ən tənbəl hansı iş üçün işlədərdin?
      Buradakı hər kəsi bir yeməyə bənzət.
      Cibində və ya çantanda olan ən qəribə şey nədir? Göstər.
      Mağazada satıcı «kömək edim?» deyəndə niyə qaçırsan?
      Ən uğursuz görüşünü danış. Hansı dəqiqədə qaçmaq istədin?
      Birinin sirrini təsadüfən açmısanmı? Sonra necə düzəltdin?
      Qrup yazışmasında kimin mesajlarını oxumadan keçirsən?
      Dişini fırçalamadan yatdığın gecələr üçün bəhanən nədir?
      Səni gülməkdən yerə yıxan sonuncu şey nə olub?
      Qonaq gələndə evin dağınıqlığını hara doldurub gizlədirsən?
      Müdirin və ya müəllimin haqqında danışanda onun arxanda durduğunu görmüsən?
      Rəqs edəndə ən çox işlətdiyin hərəkət hansıdır? Göstər.
      Hansı yaşda olanda özünü ən «kruto» sayırdın? Necə geyinirdin?
      Otaqdakılardan kim gizlənqaçda birinci tapılar və niyə?
      Telefonunda bir faiz enerji qalsa, axırıncı mesajı kimə yazardın?
      Heç divara, qapıya və ya şüşəyə dəymisənmi? Kimi günahlandırdın?
      Ən çox hansı reklam mahnısı beynində ilişib qalıb? Oxu.
      Yalandan «kitab oxuyuram» deyəndə əslində nə edirsən?
      Buradakılardan kimin geyimini bir gün geyinmək istərdin?
      Səncə bu oyunda ən çox kim yalan deyir? Sübut gətir.
      Uşaqlıqda etdiyin ən böyük dəcəllik hansıdır və kim cəzalandı?
      Hansı zərərsiz heyvan səni qovub?
      Taksidə sürücü ilə danışmamaq üçün nə edirsən?
      Məşhur olsan, imzan necə görünərdi? Havada çək.
      Bir həftə yalnız üç yemək yeyə bilsən, hansıları seçərdin?
      Ağlına gələn ən dəli biznes ideyası nə olub?
      Kiminsə uşağına «çox şirindir» deyib içində başqa şey düşünmüsən?
      Zəngli saatı neçə dəfə təxirə salırsan? Rekordun neçədir?
      Hansı sualı sənə verməyimizdən qorxursan? İndi cavab ver.
      Vaxt maşını olsa, hansı biabırçı anını silməyə gedərdin?
      Səni dostların polisə təsvir etsə, hansı üç əlaməti deyərdilər?
      Kiminsə mesajına «haha» yazanda üzün necə olur? Göstər.
      Hamının sevdiyi, sənin isə dözə bilmədiyin şey nədir?
      Buradakılardan kim qonaqlıqda ən çox yeyib ən az iş görür?
      Müsahibədə özün haqqında dediyin ən böyük şişirtmə nə olub?
      Ən son nəyi sındırıb yerinə səssizcə qoymusan?
      Hansını seçərdin: bir ay internetsiz qalmaq, yoxsa bir ay duzsuz yemək? Niyə?
      Hansı qoxunu heç kim sevmir, amma sənin xoşuna gəlir?
      Evdən çıxanda ütünü söndürdüyünü neçə dəfə yoxlayırsan?
      Buradakılardan kim kosmosa getsə, Yer kürəsi rahat nəfəs alar?
      Ailə yazışma qrupunda ən çox kimin mesajından qaçırsan?
      Liftdə tanımadığın adamla qalanda gözünü hara zilləyirsən? Göstər.
      Kimin toyuna yalnız plov üçün getmisən?
      Pulqabındakı ən köhnə çek nəyin çekidir?
      Sənə «neçə kilosan?» deyəndə neçə kilo azaldırsan?
      Qonaqlıqda axırıncı tikəni götürməzdən əvvəl hansı taktikanı işlədirsən?
      Hansı məşhurla selfi çəkdirmək üçün növbədə beş saat durardın?
      Bərbər saçını korlayanda ona nə demisən, evdə nə demisən?
      Telefonunun brauzerində neçə vərəq açıqdır? İndi say.
      Müəllimə uydurduğun ən fantastik ev tapşırığı bəhanəsi nə olub?
      Bu otaqdakılardan hansı ilə bank yarmağa getməzdin?
      Bir günlük pişik olsan, ilk olaraq nəyi stoldan itələyib salardın?
      Yatanda ağzın açıq qalır? Bunu sənə kim deyib?
      Hansı sözü illərlə səhv tələffüz etmisən?
      Qonaq gələndə evdə yoxmuş kimi səssizcə gizlənmisənmi?
      Birinin adını səhv deyib düzəltmədən neçə vaxt davam etmisən?
      Uşaqlıq şəkillərindən hansını heç vaxt göstərməzsən? Təsvir et.
      Ən son kimin arxasınca «görən nə geyinib» demisən?
      Hansı oyuncağını hələ də atmağa qıymırsan?
      Anan səni tam adınla çağıranda adətən nə etmiş olursan?
      İdman zalına aldığın abunəliklə neçə dəfə getmisən?
      Buradakılardan kim ən gec cavab yazır və sonda yalnız «hə» yazır?
      Avtobusda yatıb dayanacağını ötmüsənmi? Harada ayılmısan?
      Ən biabırçı elektron poçt ünvanın və ya istifadəçi adın nə olub?
      Nənənin hansı xörəyini yeməyib gizlicə nə etmisən?
      Özünü restoran menyusunda təsvir et: adın, tərkibin, qiymətin.
      Həyatından veriliş çəksələr, hansı bölümü efirə buraxmazdılar?
      Hansı qohumun «nə vaxt evlənirsən?» sualı səni qaçırdır? Nə cavab verirsən?
      Kinoteatrda hamı dönüb sənə baxanda nə etmişdin?
      Bir düymə ilə buradakı birinin səsini söndürə bilsən, kimi seçərdin?
      Hansı işi «sabah edərəm» deyib ən uzun müddət uzatmısan?
      Qonaqlıqda nəyi sındırıb heç kimə deməmisən?
      Rəqs edəndə özünü kim kimi hiss edirsən, kənardan kimə oxşayırsan?
      Şəklini neçə filtrdən keçirəndən sonra «filtrsiz» yazmısan?
      Heç öz zarafatına hamıdan çox gülmüsənmi? Zarafatı danış.
      Hansı məktəb ləqəbini hamının unutmasını istəyirsən?
      Buradakılardan kimin parolu yəqin ki, elə «123456»dır?
      Kiminsə pişiyi və ya iti səni daha çox sevsin deyə nə vermisən?
      Restoranda sifarişin səhv gələndə deyirsən, yoxsa sakitcə yeyirsən?
      Ən uzun neçə gün eyni şalvarı geyinmisən?
      Şəkil çəkiləndə qarnını içəri çəkirsənmi? İndi çək, görək.
      Qonşunun sənə tapşırdığı gülün və ya balığın axırı necə olub?
      Telefonla danışa-danışa telefonunu axtarmısanmı?
      Bir gün buradakı biri ilə yerini dəyişsən, kimi seçərdin və ilk nə edərdin?
      Hədiyyəni bəyənməyəndə üzün hansı şəkli alır? Göstər.
      Dostunun borcunu xatırlatmaq üçün hansı incə işarələri vermisən?
      Dişində göyərti qaldığını neçə nəfərlə danışandan sonra bilmisən?
      Səni ən yaxşı kim qorxudub? O an nə etdin?
      Evdə hansı texnika ilə dalaşırsan: printer, paltaryuyan, yoxsa internet?
      Buradakılar bir ailə olsa, kim ata, kim ana, kim ərköyün uşaq olar?
      Kiminsə doğum gününü unudub necə vəziyyətdən çıxmısan?
      Uşaqlıqda pul yığıb aldığın ən faydasız şey nə olub?
      Küçədə özünə baxmaq üçün maşın şüşəsini güzgü kimi işlətmisən? İçində adam var idi?
      Qanadların olsa, birinci hara uçardın və kimin balkonuna qonardın?
      Ən çox kimin yanında özünü ağıllı göstərməyə çalışırsan?
      Sözlərini bilmədiyin ingiliscə mahnını necə oxuyursan? Göstər.
      Dönərçi səni görəndə sifarişini soruşmadan hazırlayırmı?
      Hamamda su birdən soyuyanda hansı sözləri deyirsən? Senzura ilə.
      Buradakılardan kim səni bir dönərə satar?
      Tanışla salamlaşmamaq üçün yolun o biri tərəfinə keçmisən? Kim idi?
      Yastığının altında, yatağının yanında nə saxlayırsan?
      Heç manikenə «bağışlayın» demisənmi?
      Ən son hansı videoya baxa-baxa gecənin üçünü etmisən?
      Buradakılardan hansı reallıq şousuna düşsə, birinci gün evə qaytarılar?
      Birinin danışdığı əhvalatı özünün başına gəlib kimi danışmısanmı?
      Sınaq otağında paltardan çıxa bilməyib ilişmisənmi?
      Tort kəsiləndə hansı tikəni gözünlə əvvəlcədən seçirsən?
      Qıdıqlananda hansı səsi çıxarırsan? Göstər.
      Zəng etməyə ərindiyin üçün yazdığın ən uzun mesaj nə haqda olub?
      Marketdə pulun çatmayanda səbətdən birinci nəyi çıxarırsan?
      Sənə «sakit ol» deyəndə nə baş verir?
      Səhv avtobusa və ya otağa girəndə bunu gizlətmək üçün nə etmisən?
      Ən çox hansı emojini işlədirsən? Onu üzünlə göstər.
      Hansı uşaq mahnısını hələ də əzbər bilirsən? Birinci bəndi oxu.
      Valideynin telefonuna baxmaq istəsə, birinci hansı proqramı gizlədərdin?
      Öz xoruldamağına oyanmısanmı?
      Dünyanın sonuna bir saat qalıb: kimə zəng edirsən, nə yeyirsən?
      Qonaqlıqda yemək masasının yanında «təsadüfən» nə qədər dayanırsan?
      Hansı yalanı elə çox demisən ki, artıq özün də inanırsan?
      Buradakılardan kimin toyunda səhərə qədər oynayardın, kiminkində yalnız yeyərdin?
      Cizgi filmi personajlarından hansına uşaqlıqda aşiq olmusan?
      Evdəki hansı iş üçün «bacarmıram» deyib canını qurtarırsan?
      Nə vaxtsa kimisə səhvən ana, ata və ya müəllim deyə çağırmısanmı?
      Hansı geyimini hamı atmaq istəyir, sən isə müdafiə edirsən?
      Çayı nəlbəkidən içəndə nə qədər səs çıxarırsan? Nümayiş etdir.
      Gülmək olmayan yerdə səni gülmək tutubmu? Harada idi?
      Buradakılardan kiminlə bir həftə eyni evdə qalsan, dava düşər? Nəyin üstündə?
      Nə vaxt «mən dahiyəm» deyib beş dəqiqə sonra peşman olmusan?
      Ən pis hədiyyəni kimdən almısan? Buradadırsa, gözünün içinə baxıb de.
      İş və ya dərs yerində özünü məşğul göstərmək üçün nə edirsən?
      Yemək bişirəndə ən böyük fəlakətin nə olub? Yanğınsöndürən gəldimi?
      Hansı bacarığın var ki, həyatda heç bir işə yaramır? Göstər.
      Pəncərədən baxıb qonşular haqqında hansı əhvalatı uydurmusan?
      Kiminsə telefonundan özünə tərif mesajı yazmısanmı?
      Ayaqqabını hansı biabırçı vəziyyətdə çıxarmalı olmusan?
      Hansı oyunda uduzanda əsəbdən oyunu dağıtmısan?
      Buradakılardan kimi yad planetə elçi göndərsək, müharibə başlayar?
      Qulaqcığında heç nə çalınmaya-çalınmaya, özünü musiqi dinləyən kimi göstərmisən? Kimdən qaçırdın?
      Heç mahnının sözlərini illərlə səhv oxumusanmı? Necə oxuyurdun?
      Haqqında kitab yazılsa, üz qabığında hansı cümlə olardı?
      Ən böyük mübahisən hansı xırda şeyin üstündə olub?
      Həkim «idman edirsən?» soruşanda nə cavab verirsən? Bəs düzü nədir?
      Ən sürətli qaçdığın an nə vaxt olub və səni nə qovurdu?
      Yeni ildə özünə verdiyin hansı sözü bir həftəyə pozmusan?
      Qonşular səndən ən çox nəyə görə şikayət edə bilər?
      «Hazıram, çıxıram» deyəndən neçə dəqiqə sonra evdən çıxırsan?
      Uşaqlıqda dadına baxdığın ən qəribə şey nə olub: təbaşir, qum, yoxsa sabun?
      Paltaryuyan hansı sevimli paltarını korlayıb?
      Hansı idman üçün bahalı geyim alıb cəmi bir dəfə getmisən?
      Buradakılardan kimə pul borc versən, onu bir daha görməzsən?
      Öz ad günündə «heç nə lazım deyil» deyib nə gözləmisən?
      Səhər güzgüyə baxanda ilk sözün nə olur?
      İndi bu otaqdan qaçmağın üçün bir bəhanə uydur. Biz inanaqmı?`),
    cesaret: s(`
      Novruzda qapıya papaq atan, amma verilən payı bəyənməyən uşağı oyna.
      Gəlinin istədiyi çantanın qiymətini görən bəy ol: gülümsə, içindən ağla.
      Dostun saçını çox pis kəsdirib və «necədir?» soruşur. Cavab ver.
      Foto studiyada gülmək istəməyən körpə ol, qalanlar səni güldürməyə çalışsın.
      Mağaza liftinin operatoru ol: hər mərtəbədə nə satıldığını elan et.
      Danışan tərəzi ol: üstünə çıxana çəkisi haqqında nəzakətli yalan de.
      Səhər saat altıda matkapla divar deşən qonşunu və oyanan binanı göstər.
      Yemək çəkən bloger ol: hamı acdır, sən isə hələ işıq axtarırsan.
      Videozəngdə donan adam ol: üzün donsun, səsin isə davam etsin.
      Mağazada pulsuz dadım masasına üçüncü dəfə gələn və tanınmamağa çalışan adamı göstər.
      «İki dəqiqəlik işdir» deyən ustanı, sonra isə həmin ustanı altı saatdan sonra göstər.
      Televizor qarşısında yatan, pultu alanda isə «baxıram!» deyib oyanan atanı oyna.
      Telefonda anana evə niyə gec gələcəyini izah et. Ana çox əsəbidir.
      Taksiçi ol: yolu uzat, siyasətdən və bibinin oğlundan danış.
      Toyda pul səpən dayını oyna. Pul yerinə salfet də olar.
      Bazarda qarpız seç: dinlə, döy, qoxla və satıcı ilə küs.
      Zurnaçı ol, heç bir alət olmadan. Hamı bir dəqiqə oynasın.
      Marşrutda «saxla» deməyə utanan adamı oyna: səsin yalnız üçüncü dəfə çıxsın.
      Uzaq qohum kimi hamı ilə görüş, amma heç kimin adını yadına sala bilmə.
      Səhər yuxudan duran atanı göstər: öskürək, çay, xəbərlər.
      Meyxana de: qafiyən «soyuducu» olsun, qalanlar «hə, hə» desin.
      Plov dəmləyən nənə ol, qazmağa toxunanı danla.
      Qonşu xala kimi pəncərədən bütün məhləyə xəbər yay.
      Toyda ən axırda hələ də oynayan adamı göstər: ayaqqabı əlində, qalstuk başında.
      Kabab manqalının yanında hamıya ağıl verən, amma heç nə etməyən dayını oyna.
      Qaynana kimi evə gir, barmağınla toz yoxla və hökmünü çıxar.
      Televizor pultunu itirən atanı oyna, sonda pult əlində çıxsın.
      Eşşək ol, amma çox ağıllı eşşək. Hamıya məsləhət ver, axırda anqır.
      Elə bir üz düzəlt ki, hamı gülsün. Onu 15 saniyə saxla.
      Danışmadan, yalnız qaşın, gözün və dodağınla sevgini elan et.
      Burnunu tutub himn kimi təntənəli bir uşaq mahnısı oxu.
      Dişlərini göstərmədən gül və kiməsə kompliment de.
      Hər iki əlini cibinə qoy və çiyinlərinlə ləzginka oyna.
      Oturduğun yerdə yalnız ayaqlarınla rəqs et, üzün pasport şəklindəki kimi ciddi qalsın.
      Bir dəqiqə ərzində hamının dediyi axırıncı sözü əks-səda kimi təkrarla.
      Növbən gələnə qədər hər gülənə barmağını silkələyib «ayıbdır!» de.
      Növbən gələnə qədər hər cümlənin sonuna «nənəm canı» əlavə et.
      Növbən gələnə qədər yalnız pıçıltı ilə danış, sanki yanında pələng yatıb.
      Növbən gələnə qədər stulda tərsinə otur, soruşana «indi dəb belədir» de.
      Növbən gələnə qədər suyu və çayı kral kimi iki əllə, ağır-ağır iç.
      Növbən gələnə qədər səninlə danışan hər kəsə hərbi salam ver.
      Sağ əlin sol əlini tanımır. Onları tanış et, sonra dava etsinlər.
      Başınla «hə» işarəsi verə-verə ağzınla «yox» de. Beş suala belə cavab ver, çaşma.
      Yerə uzanıb tavada qızaran sosiska kimi üç dəfə yuvarlan.
      Divan batan gəmidir: əvvəl yeməyi xilas et, sonra özünü.
      Qapını döy, içəri gir və heç kimin sifariş etmədiyi pizzanın pulunu istə.
      Çox danışan bərbər ol və yanındakının saçını havada, toxunmadan kəs.
      Yastıq körpədir: onu sakitləşdir, altını dəyiş və buradakılardan kimə oxşadığını de.
      Görünməz telefonla selfi çək: on saniyədə on fərqli üz göstər.
      Asqırmaq istəyən, amma heç cür asqıra bilməyən adamı oyna.
      Orkestri idarə edərkən milçəyin mane olduğu dirijoru oyna.
      Avtobusda yuxulayan adamı göstər: başın düşsün, axırda yad adamın çiyninə söykən.
      Diş həkimindən çıxmısan, ağzın keyləşib. Telefonla ciddi iş danışığı apar.
      Dar şalvarı geyinməyə çalışan adamı göstər. Şalvar qalib gəlsin.
      Qaynar çaydan ağzı yanan, amma bunu gizlədən adamı oyna. Gözlərin yaşarsın.
      Soğan doğrayan aşpaz ol və ağlaya-ağlaya sevgi hekayəni danış.
      Yuxuda danışan adam kimi buradakı birinin «sirrini» aç. Sirr uydurma olsun.
      Şaxtada donmuş toyuq ol: dimdiyin titrəsin, amma yenə qaqqılda.
      İki addım irəli, bir addım geri get və bunu yeni idman növü kimi təqdim et.
      Uşaq bağçasında tərbiyəçi ol, buradakılar isə yatmaq istəməyən uşaqlardır.
      Kosmosda yemək ye: havada uçan küftələri ağzınla tut.
      Falçı ol: kiminsə stəkanına bax və ona çox xırda bir bəlanı dəhşətli səslə xəbər ver.
      Torpaqdakı kartof ol: səni çıxarmaq istəyəndə müqavimət göstər.
      Ac xoruz ol: otaqda dən axtar, kiminsə düyməsini dən san.
      Hamının gözü qabağında sürüşüb «bilərəkdən etdim» deyən adamı göstər.
      Məktəb müdiri ol: hamını sıraya düz və kimin saqqız çeynədiyini tap.
      Aptekdə utandığın dərmanı pıçıltı ilə istə. Yanındakı aptekçidir, hər şeyi ucadan təkrarlasın.
      İclasda qarnı quruldayan adamı oyna, səsi öskürəklə gizlət.
      Səhv otağa girib çıxmağa utanan və iclasda sona qədər oturan adamı göstər.
      Rus dilini, ingiliscəni və türkcəni qarışdırıb turistə yol göstər.
      Professor kimi danış: çox ağıllı sözlər işlət, amma heç nə izah etmə.
      Ər-arvad mübahisəsini tək oyna: mövzu açıq qalan işıqdır.
      Uşağını əlaçı bilən, sonra gündəliyi açıb qiymətləri görən valideyni oyna.
      Dondurman yerə düşdü. Onunla vidalaşma mərasimi keçir.
      Ayağı keyimiş adam kimi gəz, amma heç nə olmamış kimi davran.
      Mağaza bağlanır, sən isə qapıdasan. Satıcıya yalvar, onu inandır, axırda ağla.
      Məşhur aşpaz kimi omlet bişir, birdən tava alışsın.
      Ağzınla baraban, burnunla gitara, əlinlə sintezator ol: tək adamlıq qrup.
      Görünməz hündürdaban ayaqqabı geyin və daşlı yolda yeri.
      Görünməz ata min, amma at tənbəldir. Onu razı sal.
      Bu gün bilmisən ki, əslində pişiksən. Bu xəbəri ailənə necə deyərdin?
      Xoruzla toyuğun ər-arvad davasını oyna: xoruz yenə gec banlayıb.
      Balıq yaddaşın var: hər üç saniyədən bir hər şeyi unut və hamı ilə yenidən tanış ol.
      Kirpi ol: kimisə qucaqlamaq istə, amma tikanların mane olsun.
      Dəvəquşu ol: hər səsdən qorxub başını yastığın altında gizlət.
      Xərçəng kimi yan-yan gəz, yolunu kəsənə qısqaclarını göstər.
      Tənbəl aslan ol: ovunu elə dilə tut ki, özü ayağına gəlsin.
      Arı ol: otaqda çiçək axtar, axırda ən ətirli adamın başına dolan.
      Leylək ol: bir ayaq üstündə dur və kiməsə körpə gətirdiyini elan et.
      Ana ördək ol: üç nəfəri arxanca düz və birlikdə otağı gəzin.
      Yorğanını heç kimə verməyən ayı ol, kimsə səni oyatmağa çalışsın.
      Min il yatmış mumiya ol: oyan və birinci növbədə Wi-Fi şifrəsini soruş.
      Drakula dişini çəkdirir: həm onu, həm də diş həkimini özün oyna.
      Əhvalı pis olan kloun ol, amma yenə də hamını güldürməyə çalış.
      Pis səsləndirilmiş film ol: əvvəl ağzını tərpət, səsin isə sonra çıxsın.
      Türk serialının qəhrəmanı ol: yaddaşını itirmisən, amma sevgilini gözlərindən tanıyırsan.
      Hind filmində on nəfəri bir yumruqla yıx, sonra mahnı oxu.
      Kovboy ol: silahın banan, atın stul olsun, solundakını duelə çağır.
      Film qəhrəmanı kimi partlayışdan arxaya baxmadan uzaqlaş, sonra yadına düşsün ki, açar orada qalıb.
      Futbolçu kimi oyundan sonra müsahibə ver, amma hər cavabda şorbadan danış.
      Futbol hakimi ol: çox gülənə qırmızı vərəqə göstər, o da etiraz etsin.
      Boksçu kimi şahmat oyna: hər gedişdən sonra qalib gəlmiş kimi sevin.
      Xalça hovuzdur: o başa qədər üz, sonra medalını al.
      Uçurumdan asılan alpinist ol və evə son sözünü çatdır: «Ütünü söndürün».
      Gimnast kimi üç gülünc hərəkət et, hamı barmaqla bal göstərsin.
      Uzununa tullan: qaçış uzun, tullanış beş santimetr, sevinc isə dünya rekordu kimi.
      Kağızdan bığ düzəlt, üzünə tut və hamıya vacib bir elan ver.
      Eynəyi burnunun ucuna düşən yüz yaşlı adam kimi danış. Eynək yoxdursa, barmaqlarınla düzəlt.
      Qaşığı burnunda saxlamağa çalış. Düşəndə qaşığı danla.
      Bir əlinlə başını döyəclə, o birisi ilə qarnını dairəvi ov. Sonra əlləri dəyiş.
      Dizlərini bir-birindən ayırmadan otağın o başına get və qayıt.
      Fil ol: qolunu xortum et, fil səsi çıxar və stəkandan su içməyə çalış.
      Dilini çıxarıb Azərbaycanın üç şəhərinin adını de, qalanlar tapsın.
      Yanaqlarını şişirt və bu vəziyyətdə uşaqlıq xatirəni danış.
      Qələmi burnunla dodağının arasında bığ kimi saxla və polis kimi kimisə dindir.
      Gözlərini yumub öz portretini çək. Hamı şəkildəki adama ad qoysun.
      Sol əlinlə solundakının portretini çək və onu min dollara satmağa çalış.
      Bir nəfəsə nə qədər uzun «aloooo» deyə bilərsən? Kimsə saniyəni saysın.
      Bir nəfəsə nə qədər yemək adı saya bilərsən? Hamı saysın.
      Bir nəfəsə «Qara qayada qarğa qaqqıldayır» cümləsini neçə dəfə deyə bilərsən? Say.
      «Getdim gördüm bir dərədə iki kar, kor, kürkü yırtıq kirpi var» — üç dəfə, hər dəfə daha sürətlə de.
      Əlifbanı de, hər beş hərfdən sonra bir dəfə çömbəl.
      İyirmidən birə qədər geri say, qalanlar isə başqa rəqəmlər deyib səni çaşdırsın.
      Növbə ilə hər kəsin gözünə üç saniyə bax və kimin birinci güldüyünü elan et.
      Hamı on saniyə gözünü yumsun, sən ən pis yerdə gizlən. Tapılanda təəccüblən.
      Üç nəfərə rol ver: xala, dayı və qaynana. Birlikdə bir dəqiqəlik qonaqlıq səhnəsi oynayın.
      Hamını sıraya düz və birinciyə toxun: hamı domino kimi yavaşca əyilsin.
      Hamı ilə birlikdə stadion dalğası düzəlt. Alınana qədər təkrarlayın.
      Qrup şəkli çəkin: hamı ən çirkin üzünü göstərsin, sən rejissorsan.
      Topsuz penalti vur: qapıçı yanındakıdır. Sonra qol olub-olmadığını mübahisə edin.
      Hamıdan bir söz al və o sözlərlə gülməli üzrxahlıq məktubu danış.
      Dairə ilə nağıl danışın, hər kəs bir cümlə. Sən hər dəfə «birdən toyuq gəldi» de.
      Yanındakı ilə yer dəyiş və iki dəqiqə onun kimi danış, otur, gül.
      Yanındakı bir səs seçsin, sən o səslə telefon kimi üç dəfə zəng çal.
      Solundakı bir üz göstərsin, sən onu şişirdib təkrarla, sağındakı isə daha da şişirtsin.
      Sağındakı ilə kürək-kürəyə oturun və əl işlətmədən birlikdə qalxmağa çalışın.
      Biri arxanda dursun, onun əlləri sənin əllərin olsun: belə tort bişir.
      Buradakı üç nəfərin yerişini göstər, hamı kim olduğunu tapsın.
      Buradakı birinin telefonla danışığını təqlid et. O özünü tanıyana qədər davam et.
      Qaşıqla çəngəli danışdır: qaşıq çəngələ elçi gəlib, bıçaq isə qızın atasıdır.
      Ayaqqabın küçədən tapılmış pişikdir: onu əzizlə və buradakılardan ona sahib tap.
      Boş stulu iş müsahibəsinə çağır, ona çətin suallar ver, axırda işə götür.
      Soyuducunun qarşısında dur və ona «sən məni başa düşmürsən» deyib ayrılıq səhnəsi oyna.
      Güzgüyə və ya telefonun ekranına baxıb özünə elə tərif de ki, özün də utanasan.
      Tələsik qaynar çay içən, eyni vaxtda telefonda vacib söhbət edən adamı göstər.
      Yağışda çətirini axtaran adamı oyna: çətir tapılan kimi yağış dayansın.
      Telefonun üzü üstə yerə düşüb. Onu çevirməzdən əvvəlki on saniyəni göstər.
      Lift dayanıb, içəridə bir an susmayan dayı var. Həm onu, həm özünü oyna.
      Ev sahibinin stuluna təsadüfən saqqız yapışdırmısan, o isə indi oturur. Üzünü göstər.
      Gecə ağcaqanadla döyüşü göstər. Yeganə silahın corabdır.
      Pəhriz saxlayanın gecə gizlicə soyuducuya getməsini cinayət filmi kimi oyna.
      Bərbər saçını korlayıb soruşur: «Bəyəndin?» Dilin «hə» desin, üzün «yox».
      Hamı sual versin, sən isə danışmadan cavab ver: bir dəfə fırlansan «hə», iki dəfə fırlansan «yox».
      20 saniyə hamı qəhqəhə çəksin, sən isə hesabat oxuyurmuş kimi ciddi dur.
      {o} üçün təntənəli ad günü sağlığı de, lap ad günü olmasa da.
      {o} ilə tango oyna. Musiqini qalanlar ağızları ilə çalsın.
      {o} kimi otur, danış və gül. Özü qiymət versin.
      {o} haqqında gizli kamera reportajı apar: pıçıltı ilə danış, sonda səni tutsunlar.
      {o} üçün sevgi serenadası oxu, amma sözləri yalnız yemək adları olsun.
      {o} ilə bir-birinizin gözünə baxın. Birinci gülən hamıya su gətirsin.
      {o} ilə axırıncı küftəyə görə yalnız pıçıltı ilə mübahisə edin.
      {o} kral olsun, sən təlxək: otuz saniyəyə onu güldür.
      {o} haqqında üç cümləlik nağıl danış, axırda o balqabağa çevrilsin.
      {o} haqqında televiziya reklamı çək: «Yeni! Endirimdə! Batareyası daxildir!»
      {o} ilə tarixi barışıq səhnəsi oyna: iyirmi ildir küsülüsünüz, səbəb isə qaşıqdır.
      {o} sənə bir heyvan desin, sən onun kimi otağı gəz.
      {o} ilə əl-ələ tutub iki pinqvin kimi mətbəxə gedib qayıdın.
      {o} ilə beş hərəkətdən ibarət gizli salamlaşma uydurun və göstərin.
      {o} ilə razılaşmadan, eyni anda eyni heyvanın adını deməyə çalışın. Üç cəhdiniz var.
      {o} haqqında dörd sətirlik rep de, axırıncı söz «xiyar» olsun.
      {o} sənin uşağındır və səhnədə mahnı oxuyur. Zalda oturub fəxrdən ağla.
      {o} üçün görünməz paltar tik: ölçünü götür, geyindir və podiuma çıxar.
      {o} ilə saat olun: biri böyük əqrəb, biri kiçik. Hamı vaxt desin, siz göstərin.
      {o} meydandakı heykəldir, sən isə ona qonmaq istəyən göyərçin. Oynayın.
      {o} ilə yan-yana oturun: sən maşın sür, o isə hər döngədə qorxudan qışqırsın.
      {o} üçün hamını ayağa qaldırıb alqışlat, səbəbini isə sonra uydur.
      {o} sənin kapitanındır: verdiyi üç gülməli əmri «oldu, kapitan!» deyib yerinə yetir.
      {o} ilə bir-birinizə toxunmadan, yavaş çəkilişdə yastıq döyüşü keçirin.
      30 saniyə toyuq kimi gəz, qaqqılda və sonda görünməz yumurta yumurtla.
      Stəkana sevgi elan et. O səni rədd edir, reaksiyanı göstər.
      Sevdiyin mahnının nəqəratını opera müğənnisi kimi oxu.
      Bazarda pomidor satan kimi qışqıra-qışqıra yanındakı oyunçunu sat.
      Kompüter oyununda donub qalan qəhrəmanı oyna, kimsə səni «yenidən yükləsin».
      Bir dəqiqə robot kimi danış, axırda batareyan bitsin.
      Yastığı on ildir görmədiyin dostun kimi qucaqla və hal-əhval tut.
      Burnunla havada adını yaz, qalanlar hərfləri ucadan desin.
      Futbol şərhçisi kimi otaqdakıların oturuşunu həyəcanla şərh et.
      Dodaqlarını dişlərinin üstünə qatla və dişsiz nənə kimi nağıl danış.
      Ayaqqabını telefon kimi tut və müdirinə niyə gecikdiyini izah et.
      Pişik kimi miyoldaya-miyoldaya kimdənsə yemək istə.
      Ağır atlet kimi görünməz ştanqı qaldır, üçüncü cəhddə rekord qır.
      Hava proqramının aparıcısı ol: sabah bu otaqda hansı hadisələr gözlənilir?
      Ağzına su al və gülmədən bir mahnını zümzümə et. Qalanlar səni güldürsün.
      Yavaşıdılmış çəkilişdə qol vur, sonra yavaş-yavaş sevin.
      Körpə kimi ağla, qalanlar səni nəyin sakitləşdirəcəyini tapsın.
      Tavada qızaran yumurtanı oyna.
      Toy masabəyisi kimi yanındakına elə sağlıq de ki, hamı ağlasın.
      Alnına peçenye qoy və əl vurmadan ağzına çatdır.
      Üç dəqiqə hər cümləni «cənab hakim» ilə bitir.
      Əllərini arxana al, yanındakı sənin əllərin olsun, birlikdə nitq söylə.
      Yalnız «ananas» sözü ilə kiminləsə mübahisə et və qalib gəl.
      Gözübağlı kiminsə üzünə toxunub onun kim olduğunu tap.
      Qorxu filmi aparıcısı kimi soyuducunun içini təsvir et.
      Moda nümayişi keçir: evdə tapdığın üç əşya ən yeni kolleksiyadır.
      Bir limon dilimini üzünü turşutmadan ye. Limon yoxdursa, limonu üzünlə oyna.
      Barmaqlarından iki kukla düzəlt, bir-birinə elçilik etsinlər.
      Musiqisiz yallı get və ən azı iki nəfəri özünə qoş.
      Super qəhrəman ol: gücün tamamilə faydasız bir şey olsun. Elan et.
      Mənzil satan agent kimi stolun altını «dəniz mənzərəli studiya» kimi təriflə.
      «Şüşə şüşəni sındırar» ifadəsini beş dəfə sürətlə de. Səhv etsən, yenidən.
      Ayaqyalın qaynar qumda gəzən, sonra buza basan adamı göstər.
      Dilini çıxarıb ünvanını taksiyə deməyə çalış.
      Köhnə televizor kimi xışılda, qalanlar kanalını dəyişsin, hər kanalda başqa veriliş ol.
      Yanındakının hərəkətlərini bir dəqiqə güzgü kimi təkrarla.
      Uydurma dildə 30 saniyə prezident nitqi söylə, solundakı tərcümə etsin.
      Sevdiyin yeməyin reseptini rep kimi oxu.
      Oturduğun yerdə 20 saniyə at çap, sonda atın səndən inciyib getsin.
      Dirsəyini yalamağa çalış, 15 saniyə təslim olma.
      İlk dəfə telefon görən mağara adamını oyna.
      Kimisə seç və ona vəhşi təbiət verilişindəki kimi arxadan pıçıltı ilə şərh ver.
      Yırğalanan gəmidə dolu çay məcməyisi daşıyan ofisiant ol.
      Hamıya saxta «Oskar» payla, hər birinin nominasiyasını uydur.
      Şüşə otaqda qalmısan: görünməz divarları yoxla, qapını tap, amma qapı kilidli olsun.
      Dodaqlarını tərpətmədən danış: sən kuklasan, yanındakı isə səni oynadandır.
      On il şkafda qalıb bu gün çıxan adam kimi hər şeyə təəccüblən.
      Başına kitab qoy, podiumda yeri, sonda poz ver.
      Qulağını tutub üç dəfə fırlan və düz xətt üzrə təyyarə kimi en.
      Kiçik uşaq kimi mağazada oyuncaq alınması üçün səhnə qur.
      Ayağınla kağıza öz portretini çək. Hamı qiymət versin.
      Pinqvin kimi gəz və xoşuna gələn adama görünməz daş hədiyyə et.
      Bir cümləni əvvəl sevinclə, sonra hönkür-hönkür, sonra qəzəblə de: «Süd bitib».
      Təyyarə stüardı kimi bu evin təhlükəsizlik qaydalarını və çıxışlarını göstər.
      Hər addımında özünə səs effekti ver: otağın o başına get və qayıt.
      Yanındakı haqqında iki sətirlik gülməli şeir qoş, qafiyəsi «kələm» olsun.
      Yanındakının ovcuna baxıb gələn həftə üçün ən gülünc falı aç.
      Növbən gələnə qədər özündən üçüncü şəxsdə danış.
      Görünməz itini gəzdir, it isə səni dartıb aparsın.
      Tualet kağızının reklamını dünyanın ən lüks ətri kimi çək.
      Dedektiv ol və iki dəqiqəyə «axırıncı peçenyeni kim yeyib» işini aç.
      Yoqa müəllimi ol: üç yeni poza uydur, hamı təkrarlasın. Birinin adı «yorğun kartof» olsun.
      Bir dəqiqə boyunca hər suala mahnı oxuyaraq cavab ver.
      Qarşındakı ilə 30 saniyə göz qırpmadan baxış yarışı keçir. Güldürmək icazəlidir.
      Vampir ol, amma qandan qorx.
      Sürücülük imtahanı ver: stul maşın, solundakı isə çox əsəbi müəllimdir.
      Üç müxtəlif gülüş göstər: utancaq, cadugər və traktor kimi.
      Yumurtadan çıxan cücəni əvvəldən axıra qədər oyna.
      Hamı eyni vaxtda sənə sual versin, sən isə yalnız heyvan səsləri ilə cavab ver.
      Divan dağdır: zirvəyə çıx və zəfər nitqi söylə.
      Hər kəsə bir superqüvvə payla, amma hamısı gülməli olsun.
      İki dəqiqə danışanda «r» hərfini demə.
      Öz imzanı burnunla telefonun ekranında çək.
      Bişən popkorn ol: əvvəl tək-tək, sonra dayanmadan partla.
      Saçını və ya papağını elə düzəlt ki, hamı gülsün. Növbən gələnə qədər belə qal.
      Tamaşaçılara gülməli bir sehrbazlıq göstər və alınmasa da təzim et.
      Divara söykənib görünməz stulda otur və orada rahatca qəzet oxu.
      Bir əşya seç, 30 saniyəyə onu min manata sat.
      Paltaryuyan maşının sıxma rejimini bədəninlə göstər.
      Karate ustası kimi havada görünməz kərpicləri sındır, sonuncusu əlini ağrıtsın.
      Pıçıltı ilə qışqır: «Kömək edin, corabım qaçır!»
      Solundakı üçün beş saniyəlik rəqs uydur, hamı təkrarlasın.
      Özün haqqında təcili xəbər buraxılışı apar, sonunda idman xəbərləri də olsun.
      Yerdə görünməz lava var. Yalnız əşyalara toxunaraq otağı keç.
      Səssizcə acı bibər yemiş adamı oyna.
      Kosmonavt kimi pəncərədən baxıb Yerə hesabat ver: «Hyuston, burada qonşu var».
      Əlinə görünməz mikrofon al və buradakı birindən ulduz kimi müsahibə götür.
      Qalanların dediyi üç sözdən indi mahnı uydur və ifa et.
      Tıxacda qalan sürücünü oyna, qalanlar siqnal versin.
      Dişsiz aslan kimi nərildə, hamı qorxmuş kimi etsin.
      Bir çimdik duzu dünyanın ən dadlı yeməyi kimi dad və şərh ver.
      Yeriyərkən özünü qırmızı xalıda say, paparassilərdən gizlən.
      «Mən bu gün…» sözləri ilə inanılmaz bir yalan danış, heç kim gülməsə, qalibsən.
      Avtobusu qaçıran, sonra onun dalınca qaçan adamı yavaş çəkilişdə oyna.
      Növbən gələnə qədər sənə nə desələr, «əfsanəvi!» deyə cavab ver.
      Ən sevmədiyin mahnını gözlərini yumub ürəkdən oxu.
      Stol tennisi oyna: top yoxdur, raketka yoxdur, amma sən uduzursan və əsəbləşirsən.
      Xala, nənə və ya qonşu kimi buradakı birini «niyə belə arıqlamısan?» deyə sorğu-suala tut.
      Kiminsə çiynində oturan tutuquşu ol, onun hər sözünü təkrarla.
      Donmuş heykəl ol, qalanlar pozanı seçib üstünə gülməli ad qoysun.
      Əlifbanı sondan əvvələ say, hər səhvdə bir dəfə hoppan.
      Bütün oyunçuların adını bir cümlədə işlədib qısa nağıl danış.
      Yuxuda gəzən adam kimi otağı dolaş, kimsə səni yavaşca «oyatsın».
      Süpürgə ilə vals oyna. Süpürgə yoxdursa, onu təsəvvür et.
      Qonşudan duz istəməyə gəl, amma otuz saniyə ərzində nə istədiyini deməyə utan.
      Hamının qarşısında özünü 20 saniyə reklam et: qiymət, endirim və zəmanət də olsun.
      Növbən gələnə qədər bir əlini başının üstündə antena kimi saxla və «siqnal» tut.
      Yarışda həm atı, həm də onun üstündəki çapanı eyni anda oyna.
      Hansısa heyvanı elə göstər ki, hamı səhv tapsın.
      Kiməsə çox ciddi üzlə tamamilə mənasız məsləhət ver.
      Gözünü qırpmadan dur, qalanlar isə gülməli üzlər göstərsin. Neçə saniyə dözərsən?
      Buzxanadan çıxarılmış donmuş balıq ol və yavaş-yavaş əri.
      Çaydan ol: qayna, fit çal və axırda sön.
      Naviqator səsi ilə yanındakını mətbəxə qədər apar, bir dəfə də «yolu yenidən hesablayıram» de.
      Ağcaqanad ol, kiməsə yaxınlaş və gecə yuxusunu zəhər et.
      Bankomat ol: kimsə «kartını» versin, sən isə pul əvəzinə məsləhət çıxar.
      Şir təlimçisi ol: şir solundakı oyunçudur, ona üç əmr ver.
      Uçuşdan qorxan sərnişinin təyyarə qalxanda etdiklərini göstər.
      Hamı üçün limuzin qapısı açan mühafizəçi ol, qulağındakı rabitəyə də danış.
      Dəniz kənarında ayağına ləpə dəyən, suyun soyuqluğundan qışqıran adamı oyna.
      Yuxulu xoruz ol: banlamağı unutmusan, indi yadına salırsan.
      Sosial şəbəkə ulduzu kimi bir stəkan suyun «qutu açılışı» videosunu çək.
      Buradakı ən ciddi adamı otuz saniyəyə güldür. Alınmasa, ona təzim et.
      Çəyirtkə kimi tullanaraq otağın ortasına gəl və konsert ver.
      Əsəbi aşpaz ol: solundakının görünməz şorbasını dad və hökm çıxar.
      Aeroportda çantası açılan və içindən qəribə şeylər çıxan sərnişini oyna.
      Futbolda yüngül toxunuşdan yıxılıb üç dəfə fırlanan oyunçunu göstər.
      Hamının ayaqqabısına qiymət verən ekspert ol, hər birinə bir cümlə.
      Səssiz film ulduzu kimi banan qabığında sürüş, sonra ləyaqətlə qalx.
      Yanındakı ilə bir-birinizə toxunmadan güləş tutun.
      Diş həkimindən qorxan adam kimi kresloda otur və həkimi fikrindən daşındır.
      Üç nəfəri heykəl kimi düz, muzey bələdçisi ol və əsərin mənasını izah et.
      Məşhur bir filmin adını üzünlə və səslə göstər, amma söz işlətmə.
      Səhrada susuz qalan dəvə ol: birdən dondurma satan görürsən.
      Mikrofonsuz stendap et: mövzu «mənim corablarım».
      Qaşlarınla rəqs elə, bədənin tərpənməsin.
      Televiktorina aparıcısı ol və buradakı birinə absurd bir milyonluq sual ver.
      Növbəti iki turda hər danışandan əvvəl «diqqət, diqqət!» de.
      Elə əsnə ki, ən azı bir nəfər də əsnəsin.
      Köhnə traktoru işə sal: üç cəhd alınmasın, dördüncüdə getsin.
      Kiminsə saçında görünməz böcək tap və onu xilas et.
      Üzünü mümkün qədər çox büz və bu üzlə hamıya «gözəl gün» arzula.
      Bir dəqiqə ərzində oturan hər kəsə yeni ad və peşə ver.
      Zürafə ol: hündür ağacdan yarpaq ye, sonra yerdəki sudan içməyə çalış.
      Kral kimi taxtına əyləş və üç gülünc fərman ver, hamı əməl etsin.
      Marafonun son yüz metrini qaç, amma finiş lentinin yerinə paltar ipinə iliş.
      Yanındakının diktoru ol: o ağzını açsın, sən onun yerinə danış.
      Telefonunun səsli köməkçisi ol və bütün suallara səhv cavab ver.
      Qutudan çıxan yaylı təlxək ol, kimsə səni qutuya qaytarsın.
      Səhər tezdən işə gedən yuxulu zombini göstər.
      Eskalatora ilk dəfə minən və düşməyə ürək etməyən adamı oyna.
      Şaxta baba kimi hər kəsə görünməz hədiyyə ver, içində nə olduğunu de.
      Milyarder ol, amma buradakılardan bir qəpik istə və səbəbini izah et.
      Otaqdakı bir əşyaya «ad günün mübarək» mahnısını oxu.
      On saniyədə on heyvan adı de, hər birinin səsi ilə.
      Boulinq oyna: görünməz topu at, qalan oyunçular isə yıxılan fiqurlar olsun.
      Peşəkar masajçı kimi yastığa masaj et və onun dərdlərini dinlə.
      Fil ol, siçandan qorx və stulun arxasında gizlənməyə çalış.
      Telefon satıcısı kimi köhnə bir qaşığın yeni modelini təqdim et.
      Gözəllik yarışmasında qalib ol: ağla, tacını düzəlt və dünya sülhü dilə.
      Barmağını qapıya sıxıb söyməmək üçün özünü saxlayan adamı göstər.
      Oturduğun yerdən qalxmadan otaqdakı ən uzaq əşyaya çatmağa çalış.
      Oxuduğun mahnının sözlərini yalnız «la» və «bum» ilə əvəz et, qalanlar tapsın.
      Yarımçıq yüklənən video kimi ilişə-ilişə bir əhvalat danış.
      Dovşan, tısbağa və ilbizin qaçışını tək oyna və sonunda qalibi elan et.
      Solundakının tərifini ver, amma hər tərifi yemək adı ilə bitir.
      İlk dəfə konki sürən adamın buzda keçirdiyi 30 saniyəni göstər.
      Gizli kamera zarafatının qurbanı ol: əvvəl qorx, sonra «bilirdim» de.
      Hamının ən çox işlətdiyi sözləri birləşdirib şüar düzəlt və qışqır.
      Uçan xalçada otur, tıxaca düş və o biri xalça ilə mübahisə et.
      Sehrli lampadan çıxan cin ol, amma arzuları tərsinə yerinə yetir.
      Yanındakı üçün reklam jinqli bəstələ, məhsul onun gülüşüdür.
      Gecə yarısı səssizcə çips paketi açmağa çalışan adamı oyna.
      Tırtıldan kəpənəyə çevril, amma uçmağa tənbəllik et.
      Üç dəfə alqış istə, hər dəfə başqa səbəb göstər.
      Ticarət mərkəzində elan ver: qırx yaşlı «uşaq» itib, anası onu axtarır.
      Əlinə bir əşya götür və onu əvvəl telefon, sonra daraq, sonra gitara kimi işlət.
      Özünü it sərgisində ən cins it kimi təqdim et, bir nəfər də sahibin olsun.
      Divara yapışan dəniz ulduzu ol və söhbətə oradan qoşul.
      Bir cümləlik dedi-qodunu solundakına pıçılda, dairə boyu gəlsin, sonuncu ucadan desin.
      Hamı musiqi aləti olsun, sən isə dirijor. Bir dəqiqəlik simfoniya ifa edin.
      Kofe içməmiş müəllim kimi dərsə başla, mövzu «niyə stul stuldur».
      Uzun yolda «çatdıq?» deyən uşaq və səbri tükənən sürücünü təkbaşına oyna.
      Növbən gələnə qədər yanındakının katibi ol: onunla danışmaq istəyən əvvəl səndən icazə alsın.
      Yanındakına görünməz qrim et və nəticəni hamıya təqdim et.
      Arxanı hamıya çevir və bir əhvalı kürəyinlə göstər, qalanlar tapsın.
      Otaqdakı ən kiçik əşyanı tap və onu muzeyə satmağa çalış.
      Çiyninlə qulağını tutmağa cəhd et, 15 saniyə vaxtın var.
      Ağır eşidən qoca ol: sənə deyilən hər sözü başqa cür başa düş.
      Toyuq, inək və eşşəkdən ibarət xorun hər üç səsini növbə ilə oxu.
      Yanındakına məktub diktə et: «Hörmətli soyuducu, səndən inciyirəm…»
      Görünməz tortu kəs, payla və özünə ən böyük tikəni saxladığını gizlət.
      Yastıqdan körpə düzəlt, onu yatır və kim səs salsa, «şşş» de.
      Hamıya bir sirr açacağını de, 20 saniyə gərginlik yarat və mənasız bir şey söylə.
      Avtomobil siqnalizasiyasının bütün səslərini ardıcıl çıxar.
      Dairə vur və hər kəsə fərqli salamlaşma göstər, heç biri təkrar olmasın.
      Kağız təyyarə düzəlt, uçur və qəzanın səbəbini araşdır.
      Bir ayaq üstündə dur və bu vəziyyətdə sevgi serialından səhnə oyna.
      Qapının arxasına keç və içəri elə daxil ol ki, hamı alqışlasın.
      Musiqi qoyun: o dayananda donmalısan, tərpənsən, bir də başla.
      Görünməz piano daşıyan iki nəfərdən biri ol, ikincisini özün seç.
      Hər oyunçu üçün bir meyvə seç və niyə məhz o olduğunu izah et.
      Boş boşqabdan xəyali spagetti ye, sonuncu makaron bitməsin.
      Yuxudan təzə duran ayı ol, qış bitib, amma sən bunu qəbul etmirsən.
      İclasda stulun qəribə səslə cırıldayır, hamı isə sənə baxır. Vəziyyətdən çıx.
      Bir dəqiqə yalnız sualla danış. Təsdiq cümləsi işlətsən, yenidən başla.
      Hamının önündə özünə mükafat ver və «rəqiblərinə» təşəkkür et.
      Fotoqraf ol: iki nəfəri ən gülünc nişan şəklinə qur.
      Ağac ol: qalanlar havanı desin (külək, qar, şimşək), sən göstər.
      Yanındakı çörək almağa gedir, sən isə «getmə!» deyib ayrılıq səhnəsi oyna.
      Dilini burnuna çatdırmağa çalış, hamı sənə azarkeşlik etsin.
      Kassada növbəsiz keçmək istəyənlə növbədəkiləri təkbaşına canlandır.
      Gözünü yum, yerində üç dəfə dön və qapının harada olduğunu barmağınla göstər.
      Salfeti əlinə al və onu bu gün aldığın diplom kimi fəxrlə hamıya göstər.
      Hər kəsdən saatı soruş, hər cavabdan sonra daha çox həyəcanlan: «Gecikdim!»
      Bir nəfər səni pultla idarə etsin: səs, sürət, geri və pauza düymələri var.
      Nağıldakı sehrli güzgü ol və sual verən hər kəsə acı həqiqəti gülməli de.
      Hamıdan bir hərf al və onlardan yeni söz uydurub mənasını izah et.
      Barmaq boyda balıq tutmusan. Bunu balina tutmuş kimi danış.
      Qonşudan top istəyən uşaqları və əsəbi qonşunu iki səslə oyna.
      Ciddi xəbər aparıcısı kimi son yediyin yeməyi elan et, birdən asqır.
      Sığorta agenti ol: yanındakını çox qəribə bir bəladan sığortala.`)
  };
  g.CESARET_METN = (t, adlar = []) => { const ad = adlar[Math.floor(Math.random() * adlar.length)]; return t.replace(/\{o\}/g, (x, i) => ad || (i ? 'yanındakı' : 'Yanındakı')); };
})(typeof window !== 'undefined' ? window : globalThis);
