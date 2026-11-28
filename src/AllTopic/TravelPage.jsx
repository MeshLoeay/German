import React, { useState } from 'react';

// قائمة مفردات السفر، السياحة، الفنادق، المطاعم، التسوق، الاتجاهات والطقس (250 كلمة)
const travelAndHotelData = [
  // مجموعة 1: المفردات الأساسية للسفر
  { id: 1, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Reise', pronunciation: 'دي رايزه', arabic: 'الرحلة' },
  { id: 2, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Urlaub', pronunciation: 'دِر أورلاوب', arabic: 'العطلة' },
  { id: 3, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Ticket', pronunciation: 'داس تيكت', arabic: 'التذكرة' },
  { id: 4, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Pass', pronunciation: 'دِر پاس', arabic: 'جواز السفر' },
  { id: 5, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Koffer', pronunciation: 'دِر كوفر', arabic: 'الحقيبة' },
  { id: 6, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Rucksack', pronunciation: 'دِر روكساك', arabic: 'حقيبة الظهر' },
  { id: 7, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Grenze', pronunciation: 'دي غريبنتسه', arabic: 'الحدود' },
  { id: 8, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Ausland', pronunciation: 'داس أوسلانت', arabic: 'الخارج' },
  { id: 9, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Botschaft', pronunciation: 'دي بوتشافت', arabic: 'السفارة' },
  { id: 10, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Visum', pronunciation: 'داس فيزوم', arabic: 'التأشيرة' },
  { id: 11, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Zoll', pronunciation: 'دِر تسول', arabic: 'الجمارك' },
  { id: 12, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Versicherung', pronunciation: 'دي فرزيشرونغ', arabic: 'التأمين' },
  { id: 13, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Flug', pronunciation: 'دِر فلوغ', arabic: 'الرحلة الجوية' },
  { id: 14, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Flughafen', pronunciation: 'دِر فلوغهافن', arabic: 'المطار' },
  { id: 15, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Terminal', pronunciation: 'داس تيرمينال', arabic: 'الصالة' },
  { id: 16, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Sitzplatz', pronunciation: 'دِر زيتسپلاتس', arabic: 'المقعد' },
  { id: 17, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Gepäck', pronunciation: 'داس غيبك', arabic: 'الأمتعة' },
  { id: 18, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Ankunft', pronunciation: 'دي آنكونفت', arabic: 'الوصول' },
  { id: 19, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Abfahrt', pronunciation: 'دي أبفارت', arabic: 'المغادرة' },
  { id: 20, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Verspätung', pronunciation: 'دي فيرشبيتونغ', arabic: 'التأخير' },
  { id: 21, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Reservierung', pronunciation: 'دي رزيرفيرونغ', arabic: 'الحجز' },
  { id: 22, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Rezeption', pronunciation: 'دي ريتسيبسيون', arabic: 'الاستقبال' },
  { id: 23, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Aufenthalt', pronunciation: 'دِر أوفنتهالت', arabic: 'الإقامة' },
  { id: 24, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Sehenswürdigkeit', pronunciation: 'دي زيهنسفيورديكايت', arabic: 'المعلم السياحي' },
  { id: 25, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Denkmal', pronunciation: 'داس دينكمال', arabic: 'النصب التذكاري' },
  { id: 26, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Führung', pronunciation: 'دي فيورونغ', arabic: 'الجولة' },
  { id: 27, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Reiseführer', pronunciation: 'دِر رايزفيورر', arabic: 'المرشد السياحي' },
  { id: 28, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Postkarte', pronunciation: 'دي پوستكارته', arabic: 'البطاقة البريدية' },
  { id: 29, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Souvenir', pronunciation: 'داس زوفينير', arabic: 'الهدية التذكارية' },
  { id: 30, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Geld', pronunciation: 'داس غيلت', arabic: 'المال' },
  { id: 31, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Währung', pronunciation: 'دي فيرونغ', arabic: 'العملة' },
  { id: 32, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Wechselkurs', pronunciation: 'دِر فيكسل كورس', arabic: 'سعر الصرف' },
  { id: 33, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Kreditkarte', pronunciation: 'دي كريديتكارته', arabic: 'بطاقة الائتمان' },
  { id: 34, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Bargeld', pronunciation: 'داس بارغيلت', arabic: 'النقد' },
  { id: 35, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Trinkgeld', pronunciation: 'داس ترينكغيلت', arabic: 'البقشيش' },
  { id: 36, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Buchung', pronunciation: 'دي بوخونغ', arabic: 'الحجز' },
  { id: 37, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Rundreise', pronunciation: 'دي روندرايزه', arabic: 'الجولة' },
  { id: 38, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'das Abenteuer', pronunciation: 'داس أبنتوير', arabic: 'المغامرة' },
  { id: 39, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'die Unterkunft', pronunciation: 'دي أونتركونفت', arabic: 'المأوى / سكن الإقامة' },
  { id: 40, categoryNum: 1, categoryTitle: 'المفردات الأساسية للسفر', german: 'der Kiosk', pronunciation: 'دِر كيوسك', arabic: 'الكشك' },

  // مجموعة 2: الفنادق ووسائل النقل والمطار
  { id: 41, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Hotel', pronunciation: 'داس هوتيل', arabic: 'الفندق' },
  { id: 42, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Flugkarte', pronunciation: 'دي فلوغكارته', arabic: 'تذكرة الطيران' },
  { id: 43, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Bahnhof', pronunciation: 'دِر باهن هوف', arabic: 'محطة القطار' },
  { id: 44, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Gleis', pronunciation: 'داس غلايس', arabic: 'رصيف القطار' },
  { id: 45, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Flugsteig', pronunciation: 'دِر فلوغشتايغ', arabic: 'بوابة المغادرة (Gate)' },
  { id: 46, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Bordkarte', pronunciation: 'دي بوردكارته', arabic: 'بطاقة الصعود للطائرة' },
  { id: 47, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Personalausweis', pronunciation: 'دِر بيرسونال أوسفايس', arabic: 'بطاقة الهوية الشخصية' },
  { id: 48, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Einzelzimmer', pronunciation: 'داس آينتسل تسيمر', arabic: 'غرفة مفردة' },
  { id: 49, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Doppelzimmer', pronunciation: 'داس دوپل تسيمر', arabic: 'غرفة مزدوجة' },
  { id: 50, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Vollpension', pronunciation: 'دي فول بنسيون', arabic: 'إقامة كاملة مع الوجبات' },
  { id: 51, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Halbpension', pronunciation: 'دي هالب بنسيون', arabic: 'إقامة مع وجبتين' },
  { id: 52, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Mietwagen', pronunciation: 'دِر ميت فاغن', arabic: 'سيارة مستأجرة' },
  { id: 53, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Reiseagentur', pronunciation: 'دي رايزه أجينتور', arabic: 'وكالة السفر' },
  { id: 54, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Tourist', pronunciation: 'دِر تور يست', arabic: 'السائح' },
  { id: 55, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Passkontrolle', pronunciation: 'دي پاس كونتروله', arabic: 'تفتيش الجوازات' },
  { id: 56, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Sicherheitskontrolle', pronunciation: 'دي زيشرهليتس كونتروله', arabic: 'التفتيش الأمني' },
  { id: 57, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Handgepäck', pronunciation: 'داس هاند غيبك', arabic: 'أمتعة اليد' },
  { id: 58, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Gepäckausgabe', pronunciation: 'دي غيبك أوسغابه', arabic: 'منطقة استلام الأمتعة' },
  { id: 59, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Informationsschalter', pronunciation: 'دِر إنفورماسيونس شالتر', arabic: 'مكتب الاستعلامات' },
  { id: 60, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Stadtrundfahrt', pronunciation: 'دي شتاتوند فارت', arabic: 'جولة حول المدينة' },
  { id: 61, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Reiseversicherung', pronunciation: 'دي رايزه فيرزيشرونغ', arabic: 'تأمين السفر' },
  { id: 62, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Schalter', pronunciation: 'دِر شالتر', arabic: 'شباك التذاكر / كاونتر الخدمة' },
  { id: 63, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Konsulat', pronunciation: 'داس كونسولات', arabic: 'القنصلية' },
  { id: 64, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Fahrplan', pronunciation: 'دِر فاهرپلان', arabic: 'جدول مواعيد الرحلات' },
  { id: 65, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Notausgang', pronunciation: 'دِر نوت أوسغانغ', arabic: 'مخرج الطوارئ' },
  { id: 66, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Ferienwohnung', pronunciation: 'دي فيرين فونونغ', arabic: 'شقة مفروشة للعطلات' },
  { id: 67, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Jugendherberge', pronunciation: 'دي يوغند هيربيرغه', arabic: 'بيوت الشباب (سكن اقتصادي)' },
  { id: 68, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Zwischenstopp', pronunciation: 'دِر تسفيشين شتوب', arabic: 'ترانزيت / توقف مؤقت' },
  { id: 69, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Fluggesellschaft', pronunciation: 'دي فلوغ غيزيلشافت', arabic: 'شركة الطيران' },
  { id: 70, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Taxistand', pronunciation: 'دِر تاكسي شتاند', arabic: 'موقف سيارات الأجرة' },
  { id: 71, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Fahrkarte', pronunciation: 'دي فاهركارته', arabic: 'تذكرة المواصلات' },
  { id: 72, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Fahrkartenautomat', pronunciation: 'دِر فاهر كارتن أوتومات', arabic: 'ماكينة شراء التذاكر' },
  { id: 73, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Reiseziel', pronunciation: 'داس رايزه تسيل', arabic: 'وجهة السفر / المقصد' },
  { id: 74, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Hauptsaison', pronunciation: 'دي هاوبت زيسون', arabic: 'موسم الذروة السياحي' },
  { id: 75, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Nebensaison', pronunciation: 'دي نيبن زيسون', arabic: 'الموسم السياحي المنخفض' },
  { id: 76, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Reisebegleiter', pronunciation: 'دِر رايزه بيغلايتر', arabic: 'المرافق في السفر' },
  { id: 77, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Zollbeamte', pronunciation: 'دِر تسول بيآمته', arabic: 'موظف الجمرك' },
  { id: 78, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'die Gepäckaufgabe', pronunciation: 'دي غيبك أوفغابه', arabic: 'شباك تسليم الأمتعة' },
  { id: 79, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'das Fundbüro', pronunciation: 'داس فوند بيورو', arabic: 'مكتب المفقودات' },
  { id: 80, categoryNum: 2, categoryTitle: 'الفنادق ووسائل النقل والمطار', german: 'der Stadtplan', pronunciation: 'دِر شتات پلان', arabic: 'خريطة المدينة' },

  // مجموعة 3: المواصلات العامة والبحرية
  { id: 81, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Bushaltestelle', pronunciation: 'دي بوس هالتشتيله', arabic: 'محطة الحافلة (الباص)' },
  { id: 82, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die U-Bahn', pronunciation: 'دي أوباهن', arabic: 'مترو الأنفاق' },
  { id: 83, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die S-Bahn', pronunciation: 'دي إسباهن', arabic: 'قطار الضواحي السريع' },
  { id: 84, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Fähre', pronunciation: 'دي فيره', arabic: 'العبّارة / الباخرة البحرية' },
  { id: 85, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'das Kreuzfahrtschiff', pronunciation: 'داس كرويتس فارت شيف', arabic: 'السفينة السياحية (الكركروز)' },
  { id: 86, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'der Zug', pronunciation: 'دِر تسوغ', arabic: 'القطار' },
  { id: 87, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Flugnummer', pronunciation: 'دي فلوغ نومر', arabic: 'رقم الرحلة الجوية' },
  { id: 88, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Durchsage', pronunciation: 'دي دورش زاغه', arabic: 'الإعلان الصوتي / النداء' },
  { id: 89, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'der Warteraum', pronunciation: 'دِر فارت راوم', arabic: 'قاعة الانتظار' },
  { id: 90, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Gepäckaufbewahrung', pronunciation: 'دي غيبك أوف بيفاهرونغ', arabic: 'مكتب الأمانات / حفظ الأمتعة' },
  { id: 91, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'der Fahrpreis', pronunciation: 'دِر فاهر برايس', arabic: 'سعر التذكرة / الأجرة' },
  { id: 92, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Gültigkeit', pronunciation: 'دي غيلتيغكايت', arabic: 'صلاحية التذكرة أو الوثيقة' },
  { id: 93, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'das Navi', pronunciation: 'داس نافي', arabic: 'جهاز الملاحة / GPS' },
  { id: 94, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Umbuchung', pronunciation: 'دي أوم بوخونغ', arabic: 'تغيير ميعاد الحجز' },
  { id: 95, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Stornierung', pronunciation: 'دي شتورنيرونغ', arabic: 'إلغاء الحجز' },
  { id: 96, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'der Ausflug', pronunciation: 'دِر أوس فلوغ', arabic: 'النزهة / الرحلة القصيرة' },
  { id: 97, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'das Warten', pronunciation: 'داس فارتن', arabic: 'الانتظار' },
  { id: 98, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'der Notfall', pronunciation: 'دِر نوت فال', arabic: 'حالة الطوارئ' },
  { id: 99, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Einreise', pronunciation: 'دي آين رايزه', arabic: 'الدخول للبلد' },
  { id: 100, categoryNum: 3, categoryTitle: 'المواصلات العامة والبحرية', german: 'die Ausreise', pronunciation: 'دي أوس رايزه', arabic: 'المغادرة من البلد' },

  // مجموعة 4: الشواطئ والطبيعة والإقامة الفندقية
  { id: 101, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Strand', pronunciation: 'دِر شتراند', arabic: 'الشاطئ' },
  { id: 102, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'das Meer', pronunciation: 'داس مير', arabic: 'البحر' },
  { id: 103, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Berg', pronunciation: 'دِر بيرغ', arabic: 'الجبل' },
  { id: 104, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der See', pronunciation: 'دِر زي', arabic: 'البحيرة' },
  { id: 105, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Küste', pronunciation: 'دي كيوسته', arabic: 'الساحل' },
  { id: 106, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Insel', pronunciation: 'دي إينزل', arabic: 'الجزيرة' },
  { id: 107, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Campingplatz', pronunciation: 'دِر كامبينغ بلاتس', arabic: 'موقع التخييم' },
  { id: 108, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'das Wohnmobil', pronunciation: 'داس فون موبيل', arabic: 'سيارة التخييم (الكرفان)' },
  { id: 109, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Sonnenschirm', pronunciation: 'دِر زونن شيرم', arabic: 'مظلة الشمس / الشمسية' },
  { id: 110, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Sonnencreme', pronunciation: 'دي زونن كريم', arabic: 'واقي الشمس' },
  { id: 111, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Auslandskrankenversicherung', pronunciation: 'دي أوسلاندس كرانكن فيرزيشرونغ', arabic: 'التأمين الصحي الدولي' },
  { id: 112, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Zimmer-Schlüssel', pronunciation: 'دِر تسيمر شلوسل', arabic: 'مفتاح الغرفة' },
  { id: 113, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Safe', pronunciation: 'دِر سيف', arabic: 'خزنة الأمانات' },
  { id: 114, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Minibar', pronunciation: 'دي ميني بار', arabic: 'الثلاجة الصغيرة في الغرفة' },
  { id: 115, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Klimaanlage', pronunciation: 'دي كليما أنلاغه', arabic: 'مكيف الهواء' },
  { id: 116, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Meerblick', pronunciation: 'دِر مير بليك', arabic: 'الإطلالة على البحر' },
  { id: 117, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Zimmerservice', pronunciation: 'دِر تسيمر سيرفيس', arabic: 'خدمة الغرف' },
  { id: 118, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Mietwagenanbieter', pronunciation: 'دِر ميت فاغن آنبيتر', arabic: 'شركة تأجير السيارات' },
  { id: 119, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'die Reiseapotheke', pronunciation: 'دي رايزه أبوتيكه', arabic: 'حقيبة الأدوية للسفر' },
  { id: 120, categoryNum: 4, categoryTitle: 'الشواطئ والطبيعة والإقامة', german: 'der Reisescheck', pronunciation: 'دِر رايزه شيك', arabic: 'شيك المسافر' },

  // مجموعة 5: الجبال والغابات والمغامرات الطبيعية
  { id: 121, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Landschaft', pronunciation: 'دي لاندشافت', arabic: 'المنظر الطبيعي' },
  { id: 122, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'das Tal', pronunciation: 'داس تال', arabic: 'الوادى' },
  { id: 123, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Wald', pronunciation: 'دِر فالد', arabic: 'الغابة' },
  { id: 124, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Fluss', pronunciation: 'دِر فلوس', arabic: 'النهر' },
  { id: 125, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Wasserfall', pronunciation: 'دِر فاسرفال', arabic: 'الشلال' },
  { id: 126, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Wüste', pronunciation: 'دي فوسته', arabic: 'الصحراء' },
  { id: 127, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Höhle', pronunciation: 'دي هوهله', arabic: 'الكهف' },
  { id: 128, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'das Nationalpark', pronunciation: 'داس ناشيونال پارك', arabic: 'المنتزه الوطني / المحمية' },
  { id: 129, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Wanderkarte', pronunciation: 'دي فاندير كارته', arabic: 'خريطة مسار المشي لمسافات طويلة' },
  { id: 130, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Wanderweg', pronunciation: 'دِر فاندير فيغ', arabic: 'مسار المشي السياحي' },
  { id: 131, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Liegestuhl', pronunciation: 'دِر ليغه شتول', arabic: 'كرسي الاسترخاء (على الشاطئ)' },
  { id: 132, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'das Handtuch', pronunciation: 'داس هاند توخ', arabic: 'منشفة / فوطة' },
  { id: 133, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Badehose', pronunciation: 'دي باد هوزه', arabic: 'سروال السباحة للرجال' },
  { id: 134, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Badeanzug', pronunciation: 'دِر باد آنتسوغ', arabic: 'ملابس السباحة للنساء' },
  { id: 135, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Sonnenbrille', pronunciation: 'دي زونن بريله', arabic: 'النظارات الشمسية' },
  { id: 136, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Reisebericht', pronunciation: 'دِر رايزه بيريشت', arabic: 'تقرير الرحلة / مدونة السفر' },
  { id: 137, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Reisedauer', pronunciation: 'دي رايزه داور', arabic: 'مدة الرحلة' },
  { id: 138, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'das Fernweh', pronunciation: 'داس فيرن فيه', arabic: 'الحنين إلى السفر والترحال' },
  { id: 139, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'die Erholung', pronunciation: 'دي إرهولونغ', arabic: 'الاستجمام والراحة' },
  { id: 140, categoryNum: 5, categoryTitle: 'الجبال والغابات والمغامرات', german: 'der Urlauber', pronunciation: 'دِر أورلاوبر', arabic: 'المصطاف / السائح في عطلة' },

  // مجموعة 6: الطيران وحالات الطوارئ والقيادة
  { id: 141, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Passagier', pronunciation: 'دِر پاساغير', arabic: 'الراكب / المسافر' },
  { id: 142, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Flugbegleiterin', pronunciation: 'دي فلوغ بيغلايتيرين', arabic: 'مضيفة الطيران' },
  { id: 143, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Pilot', pronunciation: 'دِر پيلوت', arabic: 'طيار' },
  { id: 144, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'das Flugzeug', pronunciation: 'داس فلوغ تسويغ', arabic: 'الطائرة' },
  { id: 145, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Hubschraub', pronunciation: 'دِر هوپ شتراوب', arabic: 'طائرة مروحية (هليكوبتر)' },
  { id: 146, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Landung', pronunciation: 'دي لاندونغ', arabic: 'الهبوط (للطائرة)' },
  { id: 147, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Start', pronunciation: 'دِر شتارت', arabic: 'الإقلاع (للطائرة)' },
  { id: 148, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Autobahnvignette', pronunciation: 'دي أوتوبان فينيته', arabic: 'ملصق رسوم الطرق السريعة' },
  { id: 149, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Tankstelle', pronunciation: 'دي تانك شتيله', arabic: 'محطة وقود السيارات' },
  { id: 150, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Stau', pronunciation: 'دِر شتاو', arabic: 'ازدحام مروري / زحمة سير' },
  { id: 151, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Panne', pronunciation: 'دي پانه', arabic: 'عطل مفاجئ في السيارة' },
  { id: 152, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Abschleppdienst', pronunciation: 'دِر آپ شليپ دينست', arabic: 'خدمة قطر السيارات المعطلة' },
  { id: 153, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Reisekrankheit', pronunciation: 'دي رايزه كرانكهايت', arabic: 'دوار السفر أو البحر' },
  { id: 154, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'das Pflaster', pronunciation: 'داس پفلاستر', arabic: 'لاصة طبية / بندايد' },
  { id: 155, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Höhensonne', pronunciation: 'دي هيهين زونه', arabic: 'أشعة الشمس المرتفعة / الجبلية' },
  { id: 156, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'das Trekking', pronunciation: 'داس تريكيغ', arabic: 'رحلات السير الطويلة في الطبيعة' },
  { id: 157, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Orientierung', pronunciation: 'دي أورينتيرونغ', arabic: 'تحديد الاتجاهات / الاهتداء بالمكان' },
  { id: 158, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'der Kompass', pronunciation: 'دِر كومپاس', arabic: 'البوصلة' },
  { id: 159, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'das Taschenmesser', pronunciation: 'داس تاشين ميسر', arabic: 'سكين جيب متعدد الاستخدامات' },
  { id: 160, categoryNum: 6, categoryTitle: 'الطيران وحالات الطوارئ والقيادة', german: 'die Taschenlampe', pronunciation: 'دي تاشين لامپي', arabic: 'مصباح يدوي' },

  // مجموعة 7: الخدمات السياحية والترفيهية والتنقلات داخل المدن
  { id: 161, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Reiseleiter', pronunciation: 'دِر رايزه لايتر', arabic: 'قائد الرحلة الجماعية' },
  { id: 162, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Ortsangabe', pronunciation: 'دي أورتس آنغابه', arabic: 'تحديد الموقع الجغرافي' },
  { id: 163, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Weltkarte', pronunciation: 'دي فيلت كارته', arabic: 'خريطة العالم' },
  { id: 164, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Globus', pronunciation: 'دِر غلوبوس', arabic: 'الكرة الأرضية' },
  { id: 165, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'das Zelt', pronunciation: 'داس تسيلت', arabic: 'الخيمة (للتخييم)' },
  { id: 166, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Schlafsack', pronunciation: 'دِر شلاف ساك', arabic: 'كيس النوم المخصص للتخييم' },
  { id: 167, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'das Lagerfeuer', pronunciation: 'داس لاغر فوير', arabic: 'نار المخيم' },
  { id: 168, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Ausblick', pronunciation: 'دِر أوس بليك', arabic: 'الإطلالة البانورامية' },
  { id: 169, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Hauptstraße', pronunciation: 'دي هاوبت شتراسه', arabic: 'الشارع الرئيسي' },
  { id: 170, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Seitenstraße', pronunciation: 'دي زايتن شتراسه', arabic: 'شارع جانبي / فرعي' },
  { id: 171, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Fußgängerzone', pronunciation: 'دي فوس غينغر تسونه', arabic: 'منطقة مخصصة للمشاة فقط' },
  { id: 172, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Stadtmitte', pronunciation: 'دي شتات ميته', arabic: 'وسط المدينة / دوان تاون' },
  { id: 173, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Vorstadt', pronunciation: 'دي فور شتات', arabic: 'ضواحي المدينة' },
  { id: 174, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Hafen', pronunciation: 'دِر هافن', arabic: 'الميناء البحري' },
  { id: 175, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Anlegestelle', pronunciation: 'دي آنليغه شتيله', arabic: 'مرسى القوارب أو السفن' },
  { id: 176, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'das Motorboot', pronunciation: 'داس موتور بوت', arabic: 'قارب سُريّ بمحرك' },
  { id: 177, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Seilbahn', pronunciation: 'دي زيل باهن', arabic: 'التلفريك / القطار المعلق' },
  { id: 178, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Treppe', pronunciation: 'دي تريپه', arabic: 'الدرج / السلم' },
  { id: 179, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'der Aufzug', pronunciation: 'دِر أوف تسوغ', arabic: 'المصعد الكهربائي (الأسانسير)' },
  { id: 180, categoryNum: 7, categoryTitle: 'الخدمات السياحية الإضافية', german: 'die Hotelhalle', pronunciation: 'دي هوتيل هاله', arabic: 'بهو الفندق / اللوبي' },

  // مجموعة 8: المطارات والإجراءات الجمركية المتقدمة
  { id: 181, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Metalldetektor', pronunciation: 'دي ميتال ديتكتور', arabic: 'جهاز كشف المعادن' },
  { id: 182, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Zollerklärung', pronunciation: 'دي تسول إيركلارونغ', arabic: 'إقرار جمركي للبضائع' },
  { id: 183, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Sicherheitsbeamte', pronunciation: 'دِر زيشرهايتس بيآمته', arabic: 'رجل الأمن / ضابط التفتيش' },
  { id: 184, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Passkontrollstelle', pronunciation: 'دي پاس كونترول شتيله', arabic: 'نقطة مراقبة جوازات السفر' },
  { id: 185, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'das Visumantragsformular', pronunciation: 'داس فيزوم أنتراتس فورمولار', arabic: 'استمارة طلب تأشيرة الدخول' },
  { id: 186, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Flugzeugkabine', pronunciation: 'دي فلوغ تسويغ كابينه', arabic: 'مقصورة الركاب في الطائرة' },
  { id: 187, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Notausgangssitz', pronunciation: 'دِر نوت أوسغانغس زيتس', arabic: 'مقعد مخرج الطوارئ في الطائرة' },
  { id: 188, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Sicherheitsunterweisung', pronunciation: 'دي زيشرهايتس أونتر فايزونغ', arabic: 'إرشادات وتعليمات الأمان' },
  { id: 189, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Rettungsweste', pronunciation: 'دي ريتونغ فيسته', arabic: 'سترة النجاة (طوارئ الطائرة أو السفينة)' },
  { id: 190, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Sauerstoffmaske', pronunciation: 'دي زاور شتوف ماسكه', arabic: 'قناع الأكسجين للطوارئ' },
  { id: 191, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'das Flugticket', pronunciation: 'داس فلوغ تيكت', arabic: 'تذكرة السفر الجوي' },
  { id: 192, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Online-Check-in', pronunciation: 'دِر أونلاين تشيك إن', arabic: 'تسجيل السفر عبر الإنترنت مسبقاً' },
  { id: 193, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Gepäckanhänger', pronunciation: 'دِر غيبك أن هانغر', arabic: 'بطاقة تعريف الحقائب والأمتعة' },
  { id: 194, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Gewichtsbegrenzung', pronunciation: 'دي غيڤيتس بيغレンزونغ', arabic: 'الحد الأقصى المسموح به للوزن' },
  { id: 195, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'das Uebergepäck', pronunciation: 'داس إيبر غيبك', arabic: 'الأمتعة الزائدة عن الوزن المسموح' },
  { id: 196, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Duty-free-Shop', pronunciation: 'دِر دوتي فري شوب', arabic: 'متجر السوق الحرة في المطار' },
  { id: 197, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Fluggesellschafts-Lounge', pronunciation: 'دي فلوغ غيزيلشافتس لاونج', arabic: 'صالة كبار الشخصيات لشركة الطيران' },
  { id: 198, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Abflughafen', pronunciation: 'دِر أبفلوغ هافن', arabic: 'مطار المغادرة الأصلي' },
  { id: 199, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'der Zielflughafen', pronunciation: 'دِر تسيل فلوغهافن', arabic: 'مطار الوصول النهائي' },
  { id: 200, categoryNum: 8, categoryTitle: 'المطارات والإجراءات الجمركية', german: 'die Grenzpolizei', pronunciation: 'دي غرينتس بوليتساي', arabic: 'شرطة الحدود / أمن المنافذ' },

  // مجموعة 9: المطاعم وطلب الطعام (Im Restaurant)
  { id: 201, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'das Restaurant', pronunciation: 'داس رستوران', arabic: 'المطعم' },
  { id: 202, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'die Speisekarte', pronunciation: 'دي شبيزه كارته', arabic: 'قائمة الطعام' },
  { id: 203, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'die Bestellung', pronunciation: 'دي بيشتيلونغ', arabic: 'الطلب' },
  { id: 204, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'der Kellner', pronunciation: 'دِر كيلنر', arabic: 'الجرسون / النادل' },
  { id: 205, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'die Kellnerin', pronunciation: 'دي كيلنارين', arabic: 'الجرسونة / النادلة' },
  { id: 206, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'das Frühstück', pronunciation: 'داس فروشتوك', arabic: 'وجبة الإفطار' },
  { id: 207, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'das Mittagessen', pronunciation: 'داس ميتاغ إيسن', arabic: 'وجبة الغداء' },
  { id: 208, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'das Abendessen', pronunciation: 'داس آبند إيسن', arabic: 'وجبة العشاء' },
  { id: 209, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'das Buffet', pronunciation: 'داس بوفيه', arabic: 'البوفيه المفتوح' },
  { id: 210, categoryNum: 9, categoryTitle: 'المطاعم وطلب الطعام', german: 'die Rechnung', pronunciation: 'دي ريشنونغ', arabic: 'الفاتورة / الحساب' },

  // مجموعة 10: الطوارئ والصحة عند السفر (Notfälle & Gesundheit)
  { id: 211, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'die Apotheke', pronunciation: 'دي أبوتيكه', arabic: 'الصيدلية' },
  { id: 212, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'das Krankenhaus', pronunciation: 'داس كرانكن هاوس', arabic: 'المستشفى' },
  { id: 213, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'der Arzt', pronunciation: 'دِر آرتست', arabic: 'الطبيب' },
  { id: 214, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'das Medikament', pronunciation: 'داس ميديكامنت', arabic: 'الدواء' },
  { id: 215, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'die Schmerzen', pronunciation: 'دي شميرتسن', arabic: 'الآلام / الأوجاع' },
  { id: 216, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'der Verlust', pronunciation: 'دِر فيرلوست', arabic: 'فقدان شيء / ضياع' },
  { id: 217, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'die Polizei', pronunciation: 'دي بوليتساي', arabic: 'الشرطة' },
  { id: 218, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'der Diebstahl', pronunciation: 'داس ديبشتال', arabic: 'السرقة' },
  { id: 219, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'die Unfallversicherung', pronunciation: 'دي أونفال فيرزيشرونغ', arabic: 'تأمين الحوادث' },
  { id: 220, categoryNum: 10, categoryTitle: 'الطوارئ والصحة عند السفر', german: 'die Rettung', pronunciation: 'دي ريتونغ', arabic: 'الإنقاذ / الإسعاف' },

  // مجموعة 11: التسوق والتذكارات (Einkaufen & Souvenirs)
  { id: 221, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'das Einkaufszentrum', pronunciation: 'داس آينكاوفس تسينتروم', arabic: 'مركز التسوق / المول' },
  { id: 222, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'der Supermarkt', pronunciation: 'دِر سوبرماركت', arabic: 'السوبرماركت' },
  { id: 223, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'der Rabatt', pronunciation: 'دِر رابات', arabic: 'الخصم / التخفيض' },
  { id: 224, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'die Kasse', pronunciation: 'دي كاسه', arabic: 'الخزينة / الكاشير' },
  { id: 225, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'die Größe', pronunciation: 'دي غروسه', arabic: 'المقاس / الحجم' },
  { id: 226, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'die Anprobekabine', pronunciation: 'دي آنپروبه كابينه', arabic: 'غرفة قياس الملابس' },
  { id: 227, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'der Kassenbon', pronunciation: 'دِر كاسين بون', arabic: 'إيصال الدفع / الفاتورة' },
  { id: 228, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'der Umtausch', pronunciation: 'دِر أومتاوش', arabic: 'الاستبدال' },
  { id: 229, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'das Angebot', pronunciation: 'داس آنغيبوت', arabic: 'العرض التجاري' },
  { id: 230, categoryNum: 11, categoryTitle: 'التسوق والتذكارات', german: 'der Laden', pronunciation: 'دِر لادن', arabic: 'المحل / المتجر' },

  // مجموعة 12: السؤال عن الاتجاهات والموقع (Wegbeschreibung & Orientierung)
  { id: 231, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'die Richtung', pronunciation: 'دي ريشتونغ', arabic: 'الاتجاه' },
  { id: 232, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'geradeaus', pronunciation: 'غيراده أوس', arabic: 'مباشرةً / للأمام' },
  { id: 233, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'links', pronunciation: 'لينكس', arabic: 'يساراً' },
  { id: 234, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'rechts', pronunciation: 'ريخست', arabic: 'يميناً' },
  { id: 235, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'die Kreuzung', pronunciation: 'دي كرويتسونغ', arabic: 'التقاطع المروري' },
  { id: 236, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'die Ampel', pronunciation: 'دي أمپل', arabic: 'إشارة المرور الضوئية' },
  { id: 237, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'in der Nähe', pronunciation: 'إن دير نيه', arabic: 'بالقرب من هنا' },
  { id: 238, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'weit weg', pronunciation: 'فايت فيك', arabic: 'بعيد جداً' },
  { id: 239, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'die Adresse', pronunciation: 'دي أدريسه', arabic: 'العنوان' },
  { id: 240, categoryNum: 12, categoryTitle: 'الاتجاهات والموقع', german: 'der Weg', pronunciation: 'دِر فيغ', arabic: 'الطريق' },

  // مجموعة 13: الطقس والمناخ (Wetter & Klima)
  { id: 241, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'das Wetter', pronunciation: 'داس فيتر', arabic: 'الطقس / الجو' },
  { id: 242, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'die Temperatur', pronunciation: 'دي تيمبيراتور', arabic: 'درجة الحرارة' },
  { id: 243, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'die Sonne', pronunciation: 'دي زونه', arabic: 'الشمس' },
  { id: 244, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'sonnig', pronunciation: 'زونيغ', arabic: 'مشمس' },
  { id: 245, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'der Regen', pronunciation: 'دِر ريغن', arabic: 'المطر' },
  { id: 246, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'regnerisch', pronunciation: 'رينيش', arabic: 'ممطر' },
  { id: 247, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'der Schnee', pronunciation: 'دِر شنيه', arabic: 'الثلج' },
  { id: 248, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'der Wind', pronunciation: 'دِر فينت', arabic: 'الرياح' },
  { id: 249, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'die Wolke', pronunciation: 'دي فولكه', arabic: 'السحابة / الغيمة' },
  { id: 250, categoryNum: 13, categoryTitle: 'الطقس والمناخ', german: 'die Wettervorhersage', pronunciation: 'دي فيتر فورهيرزاغه', arabic: 'النشرة الجوية' }
];

export default function GermanTravelPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // دالة تشغيل الصوت عبر متصفح الويب
  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // دالة التمرير السلس للمجموعة في نفس الصفحة
  const scrollToCategory = (categoryNum) => {
    const targetElement = document.getElementById(`category-${categoryNum}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0) {
      const firstWord = parts[0].toLowerCase();
      let wordColor = 'inherit';

      if (firstWord === 'der') wordColor = '#00bfff';
      else if (firstWord === 'das') wordColor = '#22c55e';
      else if (firstWord === 'die') wordColor = '#ec4899';

      if (wordColor !== 'inherit') {
        return (
          <span>
            <span style={{ color: wordColor, fontWeight: 'bold' }}>{parts[0]}</span> {parts.slice(1).join(' ')}
          </span>
        );
      }
    }
    return germanStr;
  };

  const filteredData = travelAndHotelData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // استخراج العناوين الفريدة لعمل أزرار التنقل السريع
  const categoriesList = Array.from(
    new Set(travelAndHotelData.map((item) => JSON.stringify({ num: item.categoryNum, title: item.categoryTitle })))
  ).map((str) => JSON.parse(str));

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 10px;
          color: inherit;
        }
        .toc-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin: 15px auto 25px auto;
          width: 95%;
          max-width: 900px;
        }
        .toc-button {
          background: transparent;
          border: 1px solid currentColor;
          color: inherit;
          padding: 6px 12px;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
          outline: none;
        }
        .toc-button:hover {
          background-color: #00bfff;
          border-color: #00bfff;
          color: #ffffff;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
          width: 100%;
        }
        .search-input {
          width: 90%;
          max-width: 90%;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.88rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          scroll-margin-top: 20px;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 14px 16px 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          min-height: 55px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .item-number {
          position: absolute;
          top: -10px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: bold;
          z-index: 2;
        }
        .pronunciation-wrapper {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          color: #ff3333;
          border: 1px solid #ffffff;
          padding: 2px 14px;
          border-radius: 14px;
          font-size: 0.78rem;
          font-weight: 900;
          z-index: 2;
          white-space: nowrap;
          pointer-events: none;
        }
        .speaker-left {
          position: absolute;
          left: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-130deg);
          font-size: 0.78rem;
          display: inline-block;
        }
        .speaker-right {
          position: absolute;
          right: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-50deg);
          font-size: 0.78rem;
          display: inline-block;
        }
        .arabic-word {
          font-size: 1.1rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
      `}</style>

      <h1 className="page-title">مفردات السفر والسياحة والفنادق (250 كلمة)</h1>

      {/* شريط الأزرار السريعة للتنقل داخل نفس الصفحة */}
      <div className="toc-container">
        {categoriesList.map((cat) => (
          <button
            key={cat.num}
            onClick={() => scrollToCategory(cat.num)}
            className="toc-button"
          >
            {cat.num}. {cat.title}
          </button>
        ))}
      </div>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية، عربية، أو تصنيف..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div id={`category-${item.categoryNum}`} className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.german)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* شريط النطق */}
                <div className="pronunciation-wrapper">
                  <span className="speaker-left">🔊</span>
                  <span>{item.pronunciation}</span>
                  <span className="speaker-right">🔊</span>
                </div>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}