import React, { useState, useEffect, useRef } from 'react';

const familyPeopleData = [
  {
    id: 1,
    article: 'die',
    word: 'Familie',
    pronunciation: 'دي فاميليى',
    arabic: 'العائلة',
    sentences: [
      { german: 'Die Familie ist groß.', arabic: 'العائلة كبيرة.' },
      { german: 'Meine Familie wohnt hier.', arabic: 'عائلتي تسكن هنا.' },
      { german: 'Wir lieben unsere Familie.', arabic: 'نحن نحب عائلتنا.' },
      { german: 'Am Wochenende besucht die Familie oft die Großeltern.', arabic: 'في عطلة نهاية الأسبوع تزور العائلة الأجداد غالباً.' },
      { german: 'Eine starke Familie hilft sich in schwierigen Zeiten.', arabic: 'العائلة المتماسكة تساعد بعضها في الأوقات الصعبة.' }
    ]
  },
  {
    id: 2,
    article: 'die',
    word: 'Großfamilie',
    pronunciation: 'دي غروسفاميليى',
    arabic: 'العائلة الممتدة / الكبيرة',
    sentences: [
      { german: 'Er kommt aus einer Großfamilie.', arabic: 'هو من عائلة كبيرة.' },
      { german: 'In einer Großfamilie ist immer etwas los.', arabic: 'في العائلة الكبيرة دائماً هناك حركة ونشاط.' },
      { german: 'Die Großfamilie trifft sich zum Fest.', arabic: 'العائلة الممتدة تلتقي في العيد.' },
      { german: 'In einer Großfamilie helfen sich alle gegenseitig.', arabic: 'في العائلة الكبيرة يساعد الجميع بعضهم البعض.' },
      { german: 'Sie hat eine sehr große Familie.', arabic: 'لديها عائلة كبيرة جداً.' }
    ]
  },
  {
    id: 3,
    article: 'das',
    word: 'Familienmitglied',
    pronunciation: 'داس فاميلينميتغليت',
    arabic: 'فرد العائلة',
    sentences: [
      { german: 'Jedes Familienmitglied hilft mit.', arabic: 'كل فرد من العائلة يساعد.' },
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Alle sind da.', arabic: 'الجميع موجودون.' },
      { german: 'Jedes Familienmitglied hat eigene Aufgaben im Haushalt.', arabic: 'كل فرد من العائلة لديه مهام خاصة في المنزل.' },
      { german: 'Zum Abendessen sind alle Familienmitglieder am Tisch.', arabic: 'على العشاء يجتمع جميع أفراد العائلة حول المائدة.' }
    ]
  },
  {
    id: 4,
    article: 'die',
    word: 'Eltern',
    pronunciation: 'دي إلترن',
    arabic: 'الوالدان',
    sentences: [
      { german: 'Die Eltern kommen bald.', arabic: 'الوالدان يأتيان قريباً.' },
      { german: 'Meine Eltern wohnen hier.', arabic: 'والداي يسكنان هنا.' },
      { german: 'Die Eltern helfen uns.', arabic: 'الوالدان يساعداننا.' },
      { german: 'Meine Eltern besuchen uns jedes zweite Wochenende.', arabic: 'والداي يزوراننا كل عطلة نهاية أسبوع ثانية.' },
      { german: 'Die Eltern unterstützen ihre Kinder bei jedem Schritt.', arabic: 'الوالدان يدعمان أبناءهما في كل خطوة.' }
    ]
  },
  {
    id: 5,
    article: 'der',
    word: 'Elternteil',
    pronunciation: 'در إلترنتايل',
    arabic: 'الأب أو الأم',
    sentences: [
      { german: 'Jeder Elternteil hilft dem Kind.', arabic: 'كل من الأب أو الأم يساعد الطفل.' },
      { german: 'Ein Elternteil ist heute zu Hause.', arabic: 'أحد الوالدين موجود اليوم في المنزل.' },
      { german: 'Beide Elternteile arbeiten.', arabic: 'كلا الوالدين يعملان.' },
      { german: 'Ein Elternteil begleitet die Kinder zur Schule.', arabic: 'أحد الوالدين يرافق الأطفال إلى المدرسة.' },
      { german: 'Für das Kind ist jeder Elternteil wichtig.', arabic: 'بالنسبة للطفل كل من الأب أو الأم مهم.' }
    ]
  },
  {
    id: 6,
    article: 'die',
    word: 'Elternschaft',
    pronunciation: 'دي إلترنشافت',
    arabic: 'الأبوة والأمومة / الوالدية',
    sentences: [
      { german: 'Die Elternschaft bringt große Freude.', arabic: 'الأبوة والأمومة تجلب فرحاً كبيراً.' },
      { german: 'Elternschaft bedeutet auch Verantwortung.', arabic: 'الوالدية تعني أيضاً مسؤولية.' },
      { german: 'Sie genießen die neue Elternschaft.', arabic: 'هما يستمتعان بالأبوة والأمومة الجديدة.' },
      { german: 'Die Elternschaft verändert den Alltag der Familie.', arabic: 'الأبوة والأمومة تغير الروتين اليومي للعائلة.' },
      { german: 'In der Elternschaft lernen beide viel Neues.', arabic: 'في الوالدية يتعلم كلاهما أشياء جديدة كثيرة.' }
    ]
  },
  {
    id: 7,
    article: 'der',
    word: 'Vater',
    pronunciation: 'در فاتر',
    arabic: 'الأب',
    sentences: [
      { german: 'Der Vater arbeitet viel.', arabic: 'الأب يعمل كثيراً.' },
      { german: 'Mein Vater heißt Thomas.', arabic: 'أبي اسمه توماس.' },
      { german: 'Der Vater kocht heute.', arabic: 'الأب يطبخ اليوم.' },
      { german: 'Mein Vater hilft mir immer bei den Hausaufgaben.', arabic: 'أبي يساعدني دائماً في الواجبات المنزلية.' },
      { german: 'Der Vater fährt uns jeden Morgen zur Schule.', arabic: 'الأب يقلّنا كل صباح إلى المدرسة.' }
    ]
  },
  {
    id: 8,
    article: 'der',
    word: 'Papa',
    pronunciation: 'در بابا',
    arabic: 'بابا',
    sentences: [
      { german: 'Papa kommt gleich.', arabic: 'بابا يأتي حالاً.' },
      { german: 'Papa spielt mit mir.', arabic: 'بابا يلعب معي.' },
      { german: 'Papa liest ein Buch.', arabic: 'بابا يقرأ كتاباً.' },
      { german: 'Papa holt mich heute pünktlich von der Schule ab.', arabic: 'بابا يقلّني اليوم في الموعد من المدرسة.' },
      { german: 'Am Wochenende macht Papa mit uns einen Ausflug.', arabic: 'في عطلة نهاية الأسبوع يقوم بابا معنا برحلة.' }
    ]
  },
  {
    id: 9,
    article: 'die',
    word: 'Mutter',
    pronunciation: 'دي موتر',
    arabic: 'الأم',
    sentences: [
      { german: 'Die Mutter ist nett.', arabic: 'الأم لطيفة.' },
      { german: 'Meine Mutter liest gern.', arabic: 'أمي تحب القراءة.' },
      { german: 'Die Mutter trinkt Kaffee.', arabic: 'الأم تشرب القهوة.' },
      { german: 'Meine Mutter kocht am Sonntag ein besonderes Essen.', arabic: 'أمي تطهو يوم الأحد وجبة مميزة.' },
      { german: 'Die Mutter kümmert sich liebevoll um alle Kinder.', arabic: 'الأم تهتم بحنان بجميع الأطفال.' }
    ]
  },
  {
    id: 10,
    article: 'die',
    word: 'Mama',
    pronunciation: 'دي ماما',
    arabic: 'ماما',
    sentences: [
      { german: 'Mama kocht Suppe.', arabic: 'ماما تطبخ الحساء.' },
      { german: 'Mama hilft mir gern.', arabic: 'ماما تساعدني بسرور.' },
      { german: 'Mama ist zu Hause.', arabic: 'ماما في المنزل.' },
      { german: 'Mama liest mir jeden Abend eine Geschichte vor.', arabic: 'ماما تقرأ لي كل مساء قصة بصوت مسموع.' },
      { german: 'Mama hat mir ein warmes Frühstück gemacht.', arabic: 'ماما أعدّت لي فطوراً دافئاً.' }
    ]
  },
  {
    id: 11,
    article: 'der',
    word: 'Stiefvater',
    pronunciation: 'در شتيففاتر',
    arabic: 'زوج الأم (الربيب / الأب الروحي)',
    sentences: [
      { german: 'Der Stiefvater hilft mir.', arabic: 'زوج الأم يساعدني.' },
      { german: 'Mein Stiefvater ist geduldig.', arabic: 'زوج أمي صبور.' },
      { german: 'Der Stiefvater kocht gern.', arabic: 'زوج الأم يحب الطبخ.' },
      { german: 'Mein Stiefvater unterstützt mich bei meinen Plänen.', arabic: 'زوج أمي يدعمني في خططي.' },
      { german: 'Wir machen mit dem Stiefvater oft Ausflüge.', arabic: 'نقوم مع زوج الأم غالباً برحلات.' }
    ]
  },
  {
    id: 12,
    article: 'die',
    word: 'Stiefmutter',
    pronunciation: 'دي شتيفموتر',
    arabic: 'زوجة الأب (الـمُربّية)',
    sentences: [
      { german: 'Die Stiefmutter ist freundlich.', arabic: 'زوجة الأب ودودة.' },
      { german: 'Meine Stiefmutter hilft uns.', arabic: 'زوجة أبي تساعدنا.' },
      { german: 'Die Stiefmutter lacht gern.', arabic: 'زوجة الأب تحب الضحك.' },
      { german: 'Meine Stiefmutter kocht jeden Tag frisches Essen.', arabic: 'زوجة أبي تطهو كل يوم طعاماً طازجاً.' },
      { german: 'Die Stiefmutter hört mir immer aufmerksam zu.', arabic: 'زوجة الأب تستمع إليّ دائماً بانتباه.' }
    ]
  },
  {
    id: 13,
    article: 'der',
    word: 'Sohn',
    pronunciation: 'در زون',
    arabic: 'الابن',
    sentences: [
      { german: 'Der Sohn spielt Fußball.', arabic: 'الابن يلعب كرة القدم.' },
      { german: 'Unser Sohn ist zehn.', arabic: 'ابننا عمره عشر سنوات.' },
      { german: 'Der Sohn lernt Deutsch.', arabic: 'الابن يتعلم الألمانية.' },
      { german: 'Der Sohn räumt jeden Samstag sein Zimmer auf.', arabic: 'الابن يرتب غرفته كل يوم سبت.' },
      { german: 'Unser ältester Sohn studiert Medizin in Berlin.', arabic: 'ابننا الأكبر يدرس الطب في برلين.' }
    ]
  },
  {
    id: 14,
    article: 'die',
    word: 'Tochter',
    pronunciation: 'دي توختر',
    arabic: 'الابنة',
    sentences: [
      { german: 'Die Tochter malt gern.', arabic: 'الابنة تحب الرسم.' },
      { german: 'Meine Tochter geht schlafen.', arabic: 'ابنتي تذهب للنوم.' },
      { german: 'Die Tochter singt schön.', arabic: 'الابنة تغني بشكل جميل.' },
      { german: 'Die Tochter spielt jeden Nachmittag Klavier.', arabic: 'الابنة تعزف البيانو كل عصراً.' },
      { german: 'Meine Tochter möchte später als Ärztin arbeiten.', arabic: 'ابنتي ترغب في العمل كطبيبة لاحقاً.' }
    ]
  },
  {
    id: 15,
    article: 'das',
    word: 'Einzelkind',
    pronunciation: 'داس آينتسلكينت',
    arabic: 'الابن الوحيد',
    sentences: [
      { german: 'Er ist Einzelkind.', arabic: 'هو ابن وحيد.' },
      { german: 'Das Einzelkind spielt allein.', arabic: 'الابن الوحيد يلعب بمفرده.' },
      { german: 'Das Einzelkind malt gern.', arabic: 'الابن الوحيد يحب الرسم.' },
      { german: 'Als Einzelkind verbringt sie viel Zeit mit ihren Eltern.', arabic: 'بصفتها ابنة وحيدة تقضي وقتاً طويلاً مع والديها.' },
      { german: 'Das Einzelkind freut sich über Besuch von Freunden.', arabic: 'الابن الوحيد يفرح بزيارة الأصدقاء.' }
    ]
  },
  {
    id: 16,
    article: 'das',
    word: 'Adoptivkind',
    pronunciation: 'داس أدوبتيفكينت',
    arabic: 'الطفل المتبنى',
    sentences: [
      { german: 'Das Kind ist geliebt.', arabic: 'الطفل محبوب.' },
      { german: 'Die Eltern freuen sich.', arabic: 'الوالدان يفرحان.' },
      { german: 'Es geht gut.', arabic: 'الأمور تسير بخير.' },
      { german: 'Das Adoptivkind wächst in einer liebevollen Familie auf.', arabic: 'الطفل المتبنى ينشأ في عائلة محبة.' },
      { german: 'Alle kümmern sich gut um das Adoptivkind.', arabic: 'الجميع يعتنون جيداً بالطفل المتبنى.' }
    ]
  },
  {
    id: 17,
    article: 'die',
    word: 'Geschwister',
    pronunciation: 'دي غشفستر',
    arabic: 'الأشقاء',
    sentences: [
      { german: 'Die Geschwister spielen zusammen.', arabic: 'الأشقاء يلعبون معاً.' },
      { german: 'Ich habe Geschwister.', arabic: 'لدي أشقاء.' },
      { german: 'Die Geschwister lachen laut.', arabic: 'الأشقاء يضحكون بصوت عالٍ.' },
      { german: 'Meine Geschwister und ich verstehen uns sehr gut.', arabic: 'أنا وأشقائي نتفاهم بشكل جيد جداً.' },
      { german: 'Die Geschwister teilen sich oft das Zimmer.', arabic: 'الأشقاء يتشاركون غالباً الغرفة.' }
    ]
  },
  {
    id: 18,
    article: 'der',
    word: 'Bruder',
    pronunciation: 'در بروذر',
    arabic: 'الأخ',
    sentences: [
      { german: 'Der Bruder ist jung.', arabic: 'الأخ شاب.' },
      { german: 'Mein Bruder fährt Rad.', arabic: 'أخي يقود الدراجة.' },
      { german: 'Der Bruder hilft mir.', arabic: 'الأخ يساعدني.' },
      { german: 'Mein Bruder wohnt in einer anderen Stadt.', arabic: 'أخي يسكن في مدينة أخرى.' },
      { german: 'Der Bruder hat mir gestern beim Umzug geholfen.', arabic: 'الأخ ساعدني أمس في الانتقال.' }
    ]
  },
  {
    id: 19,
    article: 'die',
    word: 'Schwester',
    pronunciation: 'دي شفستر',
    arabic: 'الأخت',
    sentences: [
      { german: 'Die Schwester lacht laut.', arabic: 'الأخت تضحك بصوت عالٍ.' },
      { german: 'Meine Schwester schreibt Briefe.', arabic: 'أختي تكتب رسائل.' },
      { german: 'Die Schwester trinkt Tee.', arabic: 'الأخت تشرب الشاي.' },
      { german: 'Meine Schwester arbeitet als Lehrerin an einer Grundschule.', arabic: 'أختي تعمل معلمة في مدرسة ابتدائية.' },
      { german: 'Wir telefonieren mit der Schwester fast jeden Abend.', arabic: 'نتحدث هاتفياً مع الأخت شبه كل مساء.' }
    ]
  },
  {
    id: 20,
    article: 'der',
    word: 'Halbbruder',
    pronunciation: 'در هالببرودر',
    arabic: 'الأخ غير الشقيق',
    sentences: [
      { german: 'Mein Halbbruder kommt heute.', arabic: 'أخي غير الشقيق يأتي اليوم.' },
      { german: 'Er ist freundlich.', arabic: 'هو لطيف.' },
      { german: 'Er spielt Klavier.', arabic: 'هو يعزف البيانو.' },
      { german: 'Mein Halbbruder wohnt in einer anderen Stadt und besucht uns.', arabic: 'أخي غير الشقيق يسكن في مدينة أخرى ويزورنا.' },
      { german: 'Wir machen mit dem Halbbruder oft Ausflüge.', arabic: 'نقوم مع الأخ غير الشقيق غالباً برحلات.' }
    ]
  },
  {
    id: 21,
    article: 'die',
    word: 'Halbschwester',
    pronunciation: 'دي هالبشفستر',
    arabic: 'الأخت غير الشقيقة',
    sentences: [
      { german: 'Meine Halbschwester lernt Spanisch.', arabic: 'أختي غير الشقيقة تتعلم الإسبانية.' },
      { german: 'Sie ist nett.', arabic: 'هي لطيفة.' },
      { german: 'Sie kommt morgen.', arabic: 'هي تأتي غداً.' },
      { german: 'Meine Halbschwester spielt gern Tennis im Verein.', arabic: 'أختي غير الشقيقة تحب لعب التنس في النادي.' },
      { german: 'Wir telefonieren mit der Halbschwester jedes Wochenende.', arabic: 'نتحدث هاتفياً مع الأخت غير الشقيقة كل عطلة نهاية أسبوع.' }
    ]
  },
  {
    id: 22,
    article: 'der',
    word: 'Zwilling',
    pronunciation: 'در تسفيلينغ',
    arabic: 'التوأم',
    sentences: [
      { german: 'Der Zwilling sieht ähnlich aus.', arabic: 'التوأم يبدو مشابهاً.' },
      { german: 'Er hat einen Zwilling.', arabic: 'لديه توأم.' },
      { german: 'Der Zwilling lacht viel.', arabic: 'التوأم يضحك كثيراً.' },
      { german: 'Der Zwilling hat dieselbe Stimme wie sein Bruder.', arabic: 'التوأم لديه نفس الصوت مثل أخيه.' },
      { german: 'Manchmal verwechseln Freunde den Zwilling mit dem Bruder.', arabic: 'أحياناً يخلط الأصدقاء بين التوأم وأخيه.' }
    ]
  },
  {
    id: 23,
    article: 'die',
    word: 'Zwillinge',
    pronunciation: 'دي تسفيلينغه',
    arabic: 'التوائم',
    sentences: [
      { german: 'Die Zwillinge sehen fast gleich aus.', arabic: 'التوائم يبدون متشابهين تقريباً.' },
      { german: 'Sie haben Zwillinge bekommen.', arabic: 'لقد رُزقا بتوائم.' },
      { german: 'Die Zwillinge spielen zusammen.', arabic: 'التوائم يلعبون معاً.' },
      { german: 'Die Zwillinge sind heute sechs Jahre alt.', arabic: 'التوائم عمرهم اليوم ست سنوات.' },
      { german: 'Es ist nicht immer leicht, Zwillinge zu erziehen.', arabic: 'ليس سهلاً دائماً تربية التوائم.' }
    ]
  },
  {
    id: 24,
    article: 'der',
    word: 'Zwillingsbruder',
    pronunciation: 'در تسفيلينغسبرودر',
    arabic: 'الأخ التوأم',
    sentences: [
      { german: 'Mein Zwillingsbruder lacht laut.', arabic: 'أخي التوأم يضحك بصوت عالٍ.' },
      { german: 'Er spielt Fußball.', arabic: 'هو يلعب كرة القدم.' },
      { german: 'Wir sind gleich.', arabic: 'نحن متشابهان.' },
      { german: 'Mein Zwillingsbruder und ich haben am selben Tag Geburtstag.', arabic: 'أنا وأخي التوأم عيد ميلادنا في نفس اليوم.' },
      { german: 'Der Zwillingsbruder geht in dieselbe Klasse.', arabic: 'الأخ التوأم يذهب إلى نفس الصف.' }
    ]
  },
  {
    id: 25,
    article: 'die',
    word: 'Zwillingsschwester',
    pronunciation: 'دي تسفيلينغسشفستر',
    arabic: 'الأخت التوأم',
    sentences: [
      { german: 'Meine Zwillingsschwester singt gern.', arabic: 'أختي التوأم تحب الغناء.' },
      { german: 'Sie malt schön.', arabic: 'هي ترسم بشكل جميل.' },
      { german: 'Wir teilen Zimmer.', arabic: 'نحن نتشارك الغرفة.' },
      { german: 'Meine Zwillingsschwester hilft mir immer bei Projekten.', arabic: 'أختي التوأم تساعدني دائماً في المشاريع.' },
      { german: 'Die Zwillingsschwester trägt heute denselben Pullover.', arabic: 'الأخت التوأم ترتدي اليوم نفس الكنزة.' }
    ]
  },
  {
    id: 26,
    article: 'die',
    word: 'Großeltern',
    pronunciation: 'دي غروسإلترن',
    arabic: 'الأجداد',
    sentences: [
      { german: 'Die Großeltern kommen heute.', arabic: 'الأجداد يأتون اليوم.' },
      { german: 'Meine Großeltern leben gesund.', arabic: 'أجدادي يعيشون بصحة جيدة.' },
      { german: 'Wir besuchen Großeltern.', arabic: 'نحن نزور الأجداد.' },
      { german: 'Bei den Großeltern gibt es immer leckeres Essen.', arabic: 'عند الأجداد يوجد دائماً طعام لذيذ.' },
      { german: 'Die Großeltern erzählen gern von früheren Zeiten.', arabic: 'الأجداد يحبون الحكي عن الأوقات السابقة.' }
    ]
  },
  {
    id: 27,
    article: 'der',
    word: 'Großelternteil',
    pronunciation: 'در غروسإلترنتايل',
    arabic: 'الجد أو الجدة',
    sentences: [
      { german: 'Ein Großelternteil erzählt gern Geschichten.', arabic: 'أحد الأجداد يحب حكي القصص.' },
      { german: 'Jedes Großelternteil freut sich über Besuch.', arabic: 'كل جد أو جدة يفرح بالزيارة.' },
      { german: 'Sie besuchen ein Großelternteil am Sonntag.', arabic: 'هم يزورون أحد الأجداد يوم الأحد.' },
      { german: 'Ein Großelternteil wohnt in unserer Nähe.', arabic: 'أحد الأجداد يسكن بالقرب منا.' },
      { german: 'Die Kinder helfen jedem Großelternteil gern.', arabic: 'الأطفال يساعدون كل جد أو جدة بسرور.' }
    ]
  },
  {
    id: 28,
    article: 'der',
    word: 'Großvater',
    pronunciation: 'در غروسفاتر',
    arabic: 'الجد',
    sentences: [
      { german: 'Der Großvater erzählt Geschichten.', arabic: 'الجد يحكي قصصاً.' },
      { german: 'Mein Großvater ist alt.', arabic: 'جدي كبير في السن.' },
      { german: 'Der Großvater geht spazieren.', arabic: 'الجد يذهب للتنزه.' },
      { german: 'Der Großvater hat früher als Ingenieur gearbeitet.', arabic: 'الجد عمل سابقاً كمهندس.' },
      { german: 'Mein Großvater trinkt morgens immer eine Tasse Tee.', arabic: 'جدي يشرب صباحاً دائماً كوباً من الشاي.' }
    ]
  },
  {
    id: 29,
    article: 'der',
    word: 'Opa',
    pronunciation: 'دير أوبا',
    arabic: 'الجد',
    sentences: [
      { german: 'Opa liest Zeitung.', arabic: 'الجد يقرأ الجريدة.' },
      { german: 'Opa kommt morgen.', arabic: 'الجد يأتي غداً.' },
      { german: 'Opa ist lieb.', arabic: 'الجد حنون.' },
      { german: 'Opa spielt mit uns im Garten ein lustiges Spiel.', arabic: 'الجد يلعب معنا في الحديقة لعبة ممتعة.' },
      { german: 'Mein Opa wohnt in einem ruhigen Haus mit Garten.', arabic: 'جدي يسكن في منزل هادئ له حديقة.' }
    ]
  },
  {
    id: 30,
    article: 'die',
    word: 'Großmutter',
    pronunciation: 'دي غروسموتر',
    arabic: 'الجدة',
    sentences: [
      { german: 'Die Großmutter bäckt Kuchen.', arabic: 'الجدة تخبز الكعك.' },
      { german: 'Meine Großmutter wohnt nah.', arabic: 'جدتي تسكن قريباً.' },
      { german: 'Die Großmutter strickt gern.', arabic: 'الجدة تحب الحياكة.' },
      { german: 'Die Großmutter macht für uns oft frische Marmelade.', arabic: 'الجدة تصنع لنا غالباً مربى طازجاً.' },
      { german: 'Am Nachmittag besuchen wir die Großmutter im Garten.', arabic: 'في فترة بعد الظهر نزور الجدة في الحديقة.' }
    ]
  },
  {
    id: 31,
    article: 'die',
    word: 'Oma',
    pronunciation: 'دي أوما',
    arabic: 'الجدة',
    sentences: [
      { german: 'Oma bäckt Kuchen.', arabic: 'الجدة تخبز الكعك.' },
      { german: 'Oma ruft an.', arabic: 'الجدة تتصل هاتفياً.' },
      { german: 'Oma lächelt gern.', arabic: 'الجدة تحب الابتسام.' },
      { german: 'Oma macht für uns immer den besten Apfelkuchen.', arabic: 'الجدة تصنع لنا دائماً أفضل كعكة تفاح.' },
      { german: 'Wir besuchen Oma fast jedes Wochenende.', arabic: 'نزور الجدة شبه كل عطلة نهاية أسبوع.' }
    ]
  },
  {
    id: 32,
    article: 'der',
    word: 'Urgroßvater',
    pronunciation: 'در أورغروسفاتر',
    arabic: 'الجد الأكبر',
    sentences: [
      { german: 'Der Urgroßvater sitzt gern.', arabic: 'الجد الأكبر يحب الجلوس.' },
      { german: 'Mein Urgroßvater ist weise.', arabic: 'جدي الأكبر حكيم.' },
      { german: 'Der Urgroßvater hört Radio.', arabic: 'الجد الأكبر يستمع إلى الراديو.' },
      { german: 'Der Urgroßvater kennt die Geschichte unserer Familie gut.', arabic: 'الجد الأكبر يعرف تاريخ عائلتنا جيداً.' },
      { german: 'Jeden Sonntag besuchen wir den Urgroßvater.', arabic: 'كل يوم أحد نزور الجد الأكبر.' }
    ]
  },
  {
    id: 33,
    article: 'die',
    word: 'Urgroßmutter',
    pronunciation: 'دي أورغروسموتر',
    arabic: 'الجدة الكبرى',
    sentences: [
      { german: 'Die Urgroßmutter ist alt.', arabic: 'الجدة الكبرى مسنة.' },
      { german: 'Meine Urgroßmutter erzählt gern.', arabic: 'جدتي الكبرى تحب الحكي.' },
      { german: 'Die Urgroßmutter lächelt sanft.', arabic: 'الجدة الكبرى تبتسم برقة.' },
      { german: 'Die Urgroßmutter hat noch viele alte Fotos.', arabic: 'الجدة الكبرى لا تزال تملك صوراً قديمة كثيرة.' },
      { german: 'Alle Kinder freuen sich über den Besuch der Urgroßmutter.', arabic: 'جميع الأطفال يفرحون بزيارة الجدة الكبرى.' }
    ]
  },
  {
    id: 34,
    article: 'der',
    word: 'Vatersvater',
    pronunciation: 'در فاترسفاتر',
    arabic: 'جد الأب',
    sentences: [
      { german: 'Der Vatersvater wohnte früher hier.', arabic: 'جد الأب سكن قديماً هنا.' },
      { german: 'Mein Vatersvater war Handwerker.', arabic: 'جد أبي كان حرفياً.' },
      { german: 'Der Vatersvater liebte Musik.', arabic: 'جد الأب أحب الموسيقى.' },
      { german: 'Mein Vatersvater hat mir viele Geschichten über den Vater erzählt.', arabic: 'جد أبي حكى لي قصصاً كثيرة عن الأب.' },
      { german: 'Der Vatersvater hatte eine kleine Werkstatt im Hof.', arabic: 'جد الأب كان لديه ورشة صغيرة في الفناء.' }
    ]
  },
  {
    id: 35,
    article: 'die',
    word: 'Vatersmutter',
    pronunciation: 'دي فاترسموتر',
    arabic: 'جدة الأب',
    sentences: [
      { german: 'Die Vatersmutter backte gern.', arabic: 'جدة الأب كانت تحب الخبز.' },
      { german: 'Meine Vatersmutter war freundlich.', arabic: 'جدة أبي كانت ودودة.' },
      { german: 'Die Vatersmutter pflegte Blumen.', arabic: 'جدة الأب كانت تعتني بالأزهار.' },
      { german: 'Meine Vatersmutter hat immer selbstgemachtes Brot gebacken.', arabic: 'جدة أبي كانت تخبز دائماً خبزاً منزلي الصنع.' },
      { german: 'Die Vatersmutter sprach sehr herzlich mit allen.', arabic: 'جدة الأب كانت تتحدث بودّ كبير مع الجميع.' }
    ]
  },
  {
    id: 36,
    article: 'der',
    word: 'Muttersvater',
    pronunciation: 'در موترسفاتر',
    arabic: 'جد الأم',
    sentences: [
      { german: 'Der Muttersvater ging wandern.', arabic: 'جد الأم كان يذهب للتنزه.' },
      { german: 'Mein Muttersvater las gern.', arabic: 'جد أمي كان يحب القراءة.' },
      { german: 'Der Muttersvater war ruhig.', arabic: 'جد الأم كان هادئاً.' },
      { german: 'Mein Muttersvater hat oft im Garten gearbeitet.', arabic: 'جد أمي عمل غالباً في الحديقة.' },
      { german: 'Der Muttersvater freute sich über jeden Besuch.', arabic: 'جد الأم كان يفرح بكل زيارة.' }
    ]
  },
  {
    id: 37,
    article: 'die',
    word: 'Muttersmutter',
    pronunciation: 'دي موترسموتر',
    arabic: 'جدة الأم',
    sentences: [
      { german: 'Die Muttersmutter kochte Suppe.', arabic: 'جدة الأم كانت تطبخ الحساء.' },
      { german: 'Meine Muttersmutter sang gern.', arabic: 'جدة أمي كانت تحب الغناء.' },
      { german: 'Die Muttersmutter war geduldig.', arabic: 'جدة الأم كانت صبورة.' },
      { german: 'Meine Muttersmutter hat meiner Mutter das Kochen beigebracht.', arabic: 'جدة أمي علّمت أمي الطبخ.' },
      { german: 'Die Muttersmutter hatte immer ein freundliches Lächeln.', arabic: 'جدة الأم كان لديها دائماً ابتسامة لطيفة.' }
    ]
  },
  {
    id: 38,
    article: 'das',
    word: 'Enkelkind',
    pronunciation: 'داس إنكل kind',
    arabic: 'الحفيد أو الحفيدة',
    sentences: [
      { german: 'Das Enkelkind besucht die Großeltern.', arabic: 'الحفيد أو الحفيدة يزور الأجداد.' },
      { german: 'Jedes Enkelkind bekommt ein Geschenk.', arabic: 'كل حفيد أو حفيدة يحصل على هدية.' },
      { german: 'Das Enkelkind spielt im Garten.', arabic: 'الحفيد أو الحفيدة يلعب في الحديقة.' },
      { german: 'Die Großeltern freuen sich über jedes Enkelkind.', arabic: 'الأجداد يفرحون بكل حفيد أو حفيدة.' },
      { german: 'Das Enkelkind verbringt die Ferien hier.', arabic: 'الحفيد أو الحفيدة يقضي الإجازة هنا.' }
    ]
  },
  {
    id: 39,
    article: 'der',
    word: 'Enkel',
    pronunciation: 'در إنكل',
    arabic: 'الحفيد',
    sentences: [
      { german: 'Der Enkel besucht Opa.', arabic: 'الحفيد يزور الجد.' },
      { german: 'Unser Enkel ist klein.', arabic: 'حفيدنا صغير.' },
      { german: 'Der Enkel spielt draußen.', arabic: 'الحفيد يلعب في الخارج.' },
      { german: 'Der Enkel verbringt die Ferien bei den Großeltern.', arabic: 'الحفيد يقضي الإجازة عند الأجداد.' },
      { german: 'Unser Enkel hat heute seinen ersten Schultag.', arabic: 'حفيدنا لديه اليوم أول يوم دراسي.' }
    ]
  },
  {
    id: 40,
    article: 'die',
    word: 'Enkelin',
    pronunciation: 'دي إنكلين',
    arabic: 'الحفيدة',
    sentences: [
      { german: 'Die Enkelin singt gern.', arabic: 'الحفيدة تحب الغناء.' },
      { german: 'Meine Enkelin malt Blumen.', arabic: 'حفيدتي ترسم أزهاراً.' },
      { german: 'Die Enkelin kommt heute.', arabic: 'الحفيدة تأتي اليوم.' },
      { german: 'Die Enkelin bringt der Oma immer frische Blumen mit.', arabic: 'الحفيدة تحضر للجدة دائماً أزهاراً طازجة.' },
      { german: 'Meine Enkelin lernt gerade das Schwimmen im Schwimmbad.', arabic: 'حفيدتي تتعلم حالياً السباحة في المسبح.' }
    ]
  },
  {
    id: 41,
    article: 'der',
    word: 'Urenkel',
    pronunciation: 'در أورإنكل',
    arabic: 'ابن الحفيد',
    sentences: [
      { german: 'Der Urenkel ist klein.', arabic: 'ابن الحفيد صغير.' },
      { german: 'Er lacht viel.', arabic: 'هو يضحك كثيراً.' },
      { german: 'Alle freuen sich.', arabic: 'الجميع يفرحون.' },
      { german: 'Der Urenkel bringt viel Freude in die Familie.', arabic: 'ابن الحفيد يجلب فرحاً كبيراً إلى العائلة.' },
      { german: 'Die Großeltern sehen den Urenkel am Wochenende.', arabic: 'الأجداد يرون ابن الحفيد في عطلة نهاية الأسبوع.' }
    ]
  },
  {
    id: 42,
    article: 'der',
    word: 'Onkel',
    pronunciation: 'در أونكل',
    arabic: 'العم / الخال',
    sentences: [
      { german: 'Der Onkel kommt morgen.', arabic: 'العم يأتي غداً.' },
      { german: 'Mein Onkel fährt Auto.', arabic: 'عمي يقود السيارة.' },
      { german: 'Der Onkel lacht viel.', arabic: 'العم يضحك كثيراً.' },
      { german: 'Mein Onkel hat uns zum Geburtstag eingeladen.', arabic: 'عمي دعانا إلى عيد الميلاد.' },
      { german: 'Der Onkel wohnt seit fünf Jahren in München.', arabic: 'العم يسكن منذ خمس سنوات في ميونخ.' }
    ]
  },
  {
    id: 43,
    article: 'die',
    word: 'Tante',
    pronunciation: 'دي تانته',
    arabic: 'العمّة / الخالة',
    sentences: [
      { german: 'Die Tante kocht gut.', arabic: 'الخالة تطبخ جيداً.' },
      { german: 'Meine Tante ruft an.', arabic: 'خالتي تتصل هاتفياً.' },
      { german: 'Die Tante ist freundlich.', arabic: 'الخالة ودودة.' },
      { german: 'Die Tante schickt uns zu jedem Fest ein Geschenk.', arabic: 'الخالة ترسل لنا في كل عيد هدية.' },
      { german: 'Am Freitag trinken wir mit der Tante Kaffee.', arabic: 'يوم الجمعة نشرب القهوة مع الخالة.' }
    ]
  },
  {
    id: 44,
    article: 'der',
    word: 'Vatersbruder',
    pronunciation: 'در فاترسبروذر',
    arabic: 'عم الأب',
    sentences: [
      { german: 'Der Vatersbruder kommt morgen.', arabic: 'عم الأب يأتي غداً.' },
      { german: 'Mein Vatersbruder wohnt weit.', arabic: 'عم أبي يسكن بعيداً.' },
      { german: 'Der Vatersbruder ist nett.', arabic: 'عم الأب لطيف.' },
      { german: 'Mein Vatersbruder besucht unsere Familie zu großen Festen.', arabic: 'عم أبي يزور عائلتنا في المناسبات الكبيرة.' },
      { german: 'Der Vatersbruder kennt viele alte Familienfotos.', arabic: 'عم الأب يعرف صوراً عائلية قديمة كثيرة.' }
    ]
  },
  {
    id: 45,
    article: 'die',
    word: 'Vatersschwester',
    pronunciation: 'دي فاترسشفستر',
    arabic: 'عمة الأب',
    sentences: [
      { german: 'Die Vatersschwester schreibt Briefe.', arabic: 'عمة الأب تكتب رسائل.' },
      { german: 'Meine Vatersschwester ist freundlich.', arabic: 'عمة أبي ودودة.' },
      { german: 'Die Vatersschwester kommt heute.', arabic: 'عمة الأب تأتي اليوم.' },
      { german: 'Meine Vatersschwester bringt uns oft selbstgemachte Plätzchen.', arabic: 'عمة أبي تحضر لنا غالباً بسكويتاً منزلياً.' },
      { german: 'Die Vatersschwester telefoniert regelmäßig mit meinem Vater.', arabic: 'عمة الأب تتحدث هاتفياً بانتظام مع أبي.' }
    ]
  },
  {
    id: 46,
    article: 'der',
    word: 'Muttersbruder',
    pronunciation: 'در موترسبروذر',
    arabic: 'خال الأم',
    sentences: [
      { german: 'Der Muttersbruder hilft gern.', arabic: 'خال الأم يساعد بسرور.' },
      { german: 'Mein Muttersbruder fährt Auto.', arabic: 'خال أمي يقود السيارة.' },
      { german: 'Der Muttersbruder ist da.', arabic: 'خال الأم موجود.' },
      { german: 'Mein Muttersbruder hat uns bei der Renovierung geholfen.', arabic: 'خال أمي ساعدنا في أعمال التجديد.' },
      { german: 'Der Muttersbruder kommt am Wochenende zum Kaffee.', arabic: 'خال الأم يأتي في عطلة نهاية الأسبوع للقهوة.' }
    ]
  },
  {
    id: 47,
    article: 'die',
    word: 'Muttersschwester',
    pronunciation: 'دي موترسشفستر',
    arabic: 'خالة الأم',
    sentences: [
      { german: 'Die Muttersschwester kocht gern.', arabic: 'خالة الأم تحب الطبخ.' },
      { german: 'Meine Muttersschwester ist lieb.', arabic: 'خالة أمي حنونة.' },
      { german: 'Die Muttersschwester ruft an.', arabic: 'خالة الأم تتصل هاتفياً.' },
      { german: 'Meine Muttersschwester wohnt ganz in der Nähe.', arabic: 'خالة أمي تسكن قريباً جداً.' },
      { german: 'Die Muttersschwester feiert gern mit der ganzen Familie.', arabic: 'خالة الأم تحب الاحتفال مع العائلة بأكملها.' }
    ]
  },
  {
    id: 48,
    article: 'der',
    word: 'Cousin',
    pronunciation: 'در كوزان',
    arabic: 'ابن العم / الخال',
    sentences: [
      { german: 'Der Cousin spielt Gitarre.', arabic: 'ابن العم يعزف الغيتار.' },
      { german: 'Mein Cousin ist sportlich.', arabic: 'ابن عمي رياضي.' },
      { german: 'Der Cousin wohnt hier.', arabic: 'ابن العم يسكن هنا.' },
      { german: 'Mein Cousin und ich gehen zusammen ins Kino.', arabic: 'أنا وابن عمي نذهب معاً إلى السينما.' },
      { german: 'Der Cousin hat im Sommer seine Prüfung bestanden.', arabic: 'ابن العم نجح في امتحانه في الصيف.' }
    ]
  },
  {
    id: 49,
    article: 'die',
    word: 'Cousine',
    pronunciation: 'دي كوزينه',
    arabic: 'ابنة العم / الخال',
    sentences: [
      { german: 'Die Cousine tanzt gern.', arabic: 'ابنة العم تحب الرقص.' },
      { german: 'Meine Cousine spricht Englisch.', arabic: 'ابنة عمي تتحدث الإنجليزية.' },
      { german: 'Die Cousine kommt mit.', arabic: 'ابنة العم تأتي معنا.' },
      { german: 'Meine Cousine besucht uns in den Herbstferien.', arabic: 'ابنة عمي تزورنا في إجازة الخريف.' },
      { german: 'Die Cousine arbeitet als Grafikerin in einer Agentur.', arabic: 'ابنة العم تعمل مصممة جرافيك في وكالة.' }
    ]
  },
  {
    id: 50,
    article: 'der',
    word: 'Neffe',
    pronunciation: 'در نيفه',
    arabic: 'ابن الأخ / الأخت',
    sentences: [
      { german: 'Der Neffe ist fleißig.', arabic: 'ابن الأخ مجتهد.' },
      { german: 'Mein Neffe spielt Schach.', arabic: 'ابن أخي يلعب الشطرنج.' },
      { german: 'Der Neffe wächst schnell.', arabic: 'ابن الأخ يكبر بسرعة.' },
      { german: 'Mein Neffe hat heute sein erstes Zeugnis bekommen.', arabic: 'ابن أخي حصل اليوم على شهادته الأولى.' },
      { german: 'Der Neffe spielt gern mit seinem neuen Zug.', arabic: 'ابن الأخ يحب اللعب بقطاره الجديد.' }
    ]
  },
  {
    id: 51,
    article: 'die',
    word: 'Nichte',
    pronunciation: 'دي نيشته',
    arabic: 'بنت الأخ / الأخت',
    sentences: [
      { german: 'Die Nichte malt gern.', arabic: 'بنت الأخت تحب الرسم.' },
      { german: 'Meine Nichte ist süß.', arabic: 'بنت أختي لطيفة.' },
      { german: 'Die Nichte liest Bücher.', arabic: 'بنت الأخت تقرأ كتباً.' },
      { german: 'Meine Nichte feiert am Samstag ihren achten Geburtstag.', arabic: 'بنت أختي تحتفل يوم السبت بعيد ميلادها الثامن.' },
      { german: 'Die Nichte lernt in der Schule schon Französisch.', arabic: 'بنت الأخت تتعلم في المدرسة بالفعل الفرنسية.' }
    ]
  },
  {
    id: 52,
    article: 'die',
    word: 'Verwandtschaft',
    pronunciation: 'دي فيرفانتشافت',
    arabic: 'القرابة',
    sentences: [
      { german: 'Die Verwandtschaft ist groß.', arabic: 'القرابة / الأقارب كثر.' },
      { german: 'Wir sind verwandt.', arabic: 'نحن أقارب.' },
      { german: 'Alle treffen sich.', arabic: 'الجميع يلتقون.' },
      { german: 'Unsere Verwandtschaft wohnt in verschiedenen Städten.', arabic: 'أقاربنا يسكنون في مدن مختلفة.' },
      { german: 'Bei großen Feiern kommt die ganze Verwandtschaft zusammen.', arabic: 'في الاحتفالات الكبيرة يجتمع كل الأقارب.' }
    ]
  },
  {
    id: 53,
    article: 'der',
    word: 'Verwandte',
    pronunciation: 'در فرفانته',
    arabic: 'القريب',
    sentences: [
      { german: 'Der Verwandte kommt bald.', arabic: 'القريب يأتي قريباً.' },
      { german: 'Ein Verwandter wohnt dort.', arabic: 'قريب يسكن هناك.' },
      { german: 'Der Verwandte ist da.', arabic: 'القريب موجود.' },
      { german: 'Ein Verwandter von uns hat in Hamburg ein Geschäft.', arabic: 'أحد أقاربنا لديه متجر في هامبورغ.' },
      { german: 'Der Verwandte besucht uns während der Feiertage.', arabic: 'القريب يزورنا خلال أيام الأعياد.' }
    ]
  },
  {
    id: 54,
    article: 'die',
    word: 'Verwandten',
    pronunciation: 'دي فرفانتن',
    arabic: 'الأقارب',
    sentences: [
      { german: 'Die Verwandten kommen heute.', arabic: 'الأقارب يأتون اليوم.' },
      { german: 'Viele Verwandte wohnen dort.', arabic: 'كثير من الأقارب يسكنون هناك.' },
      { german: 'Wir besuchen Verwandte.', arabic: 'نحن نزور الأقارب.' },
      { german: 'An Feiertagen treffen wir oft viele Verwandte.', arabic: 'في أيام الأعياد نلتقي غالباً بكثير من الأقارب.' },
      { german: 'Die Verwandten freuen sich über unsere Einladung.', arabic: 'الأقارب يفرحون بدعوتنا.' }
    ]
  },
  {
    id: 55,
    article: 'der',
    word: 'Schwiegervater',
    pronunciation: 'در شفيغرباتر',
    arabic: 'أبو الزوج / الزوجة (الحمى)',
    sentences: [
      { german: 'Der Schwiegervater trinkt Tee.', arabic: 'الحمى يشرب الشاي.' },
      { german: 'Mein Schwiegervater ist nett.', arabic: 'حماي لطيف.' },
      { german: 'Der Schwiegervater kommt heute.', arabic: 'الحمى يأتي اليوم.' },
      { german: 'Mein Schwiegervater kennt sich gut mit Autos aus.', arabic: 'حماي خبير جيداً بالسيارات.' },
      { german: 'Der Schwiegervater hilft uns oft im Garten.', arabic: 'الحمى يساعدنا غالباً في الحديقة.' }
    ]
  },
  {
    id: 56,
    article: 'die',
    word: 'Schwiegermutter',
    pronunciation: 'دي شفيغرموتر',
    arabic: 'أم الزوج / الزوجة (الحماة)',
    sentences: [
      { german: 'Die Schwiegermutter kocht gut.', arabic: 'الحماة تطبخ جيداً.' },
      { german: 'Meine Schwiegermutter ruft an.', arabic: 'حماتي تتصل هاتفياً.' },
      { german: 'Die Schwiegermutter ist herzlich.', arabic: 'الحماة ودودة القلب.' },
      { german: 'Die Schwiegermutter hat uns ein leckeres Mittagessen gekocht.', arabic: 'الحماة طبخت لنا غداءً لذيذاً.' },
      { german: 'Wir besuchen die Schwiegermutter am Sonntagnachmittag.', arabic: 'نزور الحماة عصر يوم الأحد.' }
    ]
  },
  {
    id: 57,
    article: 'der',
    word: 'Schwiegersohn',
    pronunciation: 'در شفيغرزون',
    arabic: 'زوج الابنة (النسيب)',
    sentences: [
      { german: 'Der Schwiegersohn hilft gern.', arabic: 'زوج الابنة يساعد بسرور.' },
      { german: 'Unser Schwiegersohn ist freundlich.', arabic: 'زوج ابنتنا لطيف.' },
      { german: 'Der Schwiegersohn kommt mit.', arabic: 'زوج الابنة يأتي معنا.' },
      { german: 'Der Schwiegersohn hat den schweren Schrank getragen.', arabic: 'زوج الابنة حمل الخزانة الثقيلة.' },
      { german: 'Unser Schwiegersohn arbeitet als Techniker.', arabic: 'زوج ابنتنا يعمل كفني.' }
    ]
  },
  {
    id: 58,
    article: 'die',
    word: 'Schwiegertochter',
    pronunciation: 'دي شفيغرتوختر',
    arabic: 'زوجة الابن (الكنة)',
    sentences: [
      { german: 'Die Schwiegertochter lächelt freundlich.', arabic: 'زوجة الابن تبتسم بلطف.' },
      { german: 'Unsere Schwiegertochter ist nett.', arabic: 'زوجة ابننا لطيفة.' },
      { german: 'Die Schwiegertochter kommt heute.', arabic: 'زوجة الابن تأتي اليوم.' },
      { german: 'Die Schwiegertochter bringt frisches Obst zum Kaffee mit.', arabic: 'زوجة الابن تحضر فاكهة طازجة مع القهوة.' },
      { german: 'Wir verstehen uns mit der Schwiegertochter sehr gut.', arabic: 'نتفاهم مع زوجة الابن بشكل جيد جداً.' }
    ]
  },
  {
    id: 59,
    article: 'der',
    word: 'Schwager',
    pronunciation: 'در شفاغر',
    arabic: 'أخو الزوج / الزوجة',
    sentences: [
      { german: 'Der Schwager kommt mit.', arabic: 'أخو الزوج يأتي معنا.' },
      { german: 'Mein Schwager ist nett.', arabic: 'أخو زوجي لطيف.' },
      { german: 'Der Schwager trinkt Kaffee.', arabic: 'أخو الزوج يشرب القهوة.' },
      { german: 'Mein Schwager hilft uns beim Aufbau der Möbel.', arabic: 'أخو زوجي يساعدنا في تركيب الأثاث.' },
      { german: 'Der Schwager wohnt mit seiner Familie im Süden.', arabic: 'أخو الزوج يسكن مع عائلته في الجنوب.' }
    ]
  },
  {
    id: 60,
    article: 'die',
    word: 'Schwägerin',
    pronunciation: 'دي شفيغرين',
    arabic: 'أخت الزوج / الزوجة',
    sentences: [
      { german: 'Die Schwägerin lacht gern.', arabic: 'أخت الزوج تحب الضحك.' },
      { german: 'Meine Schwägerin backt Kuchen.', arabic: 'أخت زوجي تخبز الكعك.' },
      { german: 'Die Schwägerin ruft an.', arabic: 'أخت الزوج تتصل هاتفياً.' },
      { german: 'Meine Schwägerin hat uns zu einem Essen eingeladen.', arabic: 'أخت زوجي دعتنا إلى وجبة طعام.' },
      { german: 'Die Schwägerin arbeitet in einer großen Bibliothek.', arabic: 'أخت الزوج تعمل في مكتبة كبيرة.' }
    ]
  },
  {
    id: 61,
    article: 'der',
    word: 'Ehemann',
    pronunciation: 'در إيهمان',
    arabic: 'الزوج',
    sentences: [
      { german: 'Der Ehemann arbeitet spät.', arabic: 'الزوج يعمل متأخراً.' },
      { german: 'Mein Ehemann kauft ein.', arabic: 'زوجي يتسوق.' },
      { german: 'Der Ehemann ist geduldig.', arabic: 'الزوج صبور.' },
      { german: 'Mein Ehemann holt mich nach der Arbeit ab.', arabic: 'زوجي يقلّني بعد العمل.' },
      { german: 'Der Ehemann hat zum Hochzeitstag Blumen gekauft.', arabic: 'الزوج اشترى أزهاراً بمناسبة ذكرى الزواج.' }
    ]
  },
  {
    id: 62,
    article: 'die',
    word: 'Ehefrau',
    pronunciation: 'دي إيهفراو',
    arabic: 'الزوجة',
    sentences: [
      { german: 'Die Ehefrau fährt Auto.', arabic: 'الزوجة تقود السيارة.' },
      { german: 'Meine Ehefrau kocht Suppe.', arabic: 'زوجتي تطبخ الحساء.' },
      { german: 'Die Ehefrau lächelt freundlich.', arabic: 'الزوجة تبتسم بلطف.' },
      { german: 'Meine Ehefrau organisiert gerne kleine Familienfeiern.', arabic: 'زوجتي تنظم بحب حفلات عائلية صغيرة.' },
      { german: 'Die Ehefrau arbeitet halbtags in einem Büro.', arabic: 'الزوجة تعمل بدوام جزئي في مكتب.' }
    ]
  },
  {
    id: 63,
    article: 'der',
    word: 'Ehepartner',
    pronunciation: 'در إيهبارتنر',
    arabic: 'شريك الحياة / الزوج أو الزوجة',
    sentences: [
      { german: 'Mein Ehepartner hilft mir immer.', arabic: 'شريك حياتي يساعدني دائماً.' },
      { german: 'Der Ehepartner kommt heute früher.', arabic: 'شريك الحياة يأتي اليوم أبكر.' },
      { german: 'Sie unterstützen ihre Ehepartner.', arabic: 'هم يدعمون شركاء حياتهم.' },
      { german: 'Im Formular gibt man den Namen des Ehepartners an.', arabic: 'في الاستمارة يُكتب اسم شريك الحياة.' },
      { german: 'Wir planen den Urlaub mit dem Ehepartner.', arabic: 'نخطط للإجازة مع شريك الحياة.' }
    ]
  },
  {
    id: 64,
    article: 'das',
    word: 'Ehepaar',
    pronunciation: 'داس إيهبار',
    arabic: 'الزوجان',
    sentences: [
      { german: 'Das Ehepaar spaziert gern.', arabic: 'الزوجان يتنزهان بحب.' },
      { german: 'Das Ehepaar wohnt hier.', arabic: 'الزوجان يسكنان هنا.' },
      { german: 'Sie sind Ehepaar.', arabic: 'هما زوجان.' },
      { german: 'Das junge Ehepaar hat gerade eine Wohnung gemietet.', arabic: 'الزوجان الشابان استأجرا للتو شقة.' },
      { german: 'Das Ehepaar reist im Urlaub gern ans Meer.', arabic: 'الزوجان يحبان السفر إلى البحر في الإجازة.' }
    ]
  },
  {
    id: 65,
    article: 'das',
    word: 'Paar',
    pronunciation: 'داس بار',
    arabic: 'الزوج / الثنائي',
    sentences: [
      { german: 'Das Paar geht spazieren.', arabic: 'الثنائي يذهب للتنزه.' },
      { german: 'Das Paar lächelt glücklich.', arabic: 'الثنائي يبتسم بسعادة.' },
      { german: 'Ein Paar wohnt hier.', arabic: 'زوجان يسكنان هنا.' },
      { german: 'Das Paar hat gestern eine kleine Feier organisiert.', arabic: 'الثنائي نظم أمس حفلاً صغيراً.' },
      { german: 'Wir kennen das Paar schon seit vielen Jahren.', arabic: 'نحن نعرف الثنائي منذ سنوات عديدة.' }
    ]
  },
  {
    id: 66,
    article: 'der',
    word: 'Partner',
    pronunciation: 'در بارتنر',
    arabic: 'الشريك',
    sentences: [
      { german: 'Der Partner kocht heute.', arabic: 'الشريك يطبخ اليوم.' },
      { german: 'Mein Partner hilft mir.', arabic: 'شريكي يساعدني.' },
      { german: 'Der Partner ist da.', arabic: 'الشريك موجود.' },
      { german: 'Mein Partner und ich teilen uns die Hausarbeit.', arabic: 'أنا وشريكي نتقاسم الأعمال المنزلية.' },
      { german: 'Der Partner hat für das Wochenende ein Hotel gebucht.', arabic: 'الشريك حجز فندقاً لعطلة نهاية الأسبوع.' }
    ]
  },
  {
    id: 67,
    article: 'die',
    word: 'Partnerin',
    pronunciation: 'دي بارتنرين',
    arabic: 'الشريكة',
    sentences: [
      { german: 'Die Partnerin kommt bald.', arabic: 'الشريكة تأتي قريباً.' },
      { german: 'Meine Partnerin fährt Rad.', arabic: 'شريكتي تقود الدراجة.' },
      { german: 'Die Partnerin ist nett.', arabic: 'الشريكة لطيفة.' },
      { german: 'Meine Partnerin arbeitet als Architektin in Berlin.', arabic: 'شريكتي تعمل مهندسة معمارية في برلين.' },
      { german: 'Wir planen mit der Partnerin den nächsten Urlaub.', arabic: 'نخطط مع الشريكة للإجازة القادمة.' }
    ]
  },
  {
    id: 68,
    article: 'der',
    word: 'Verlobte',
    pronunciation: 'در فيرلوبته',
    arabic: 'الخطيب',
    sentences: [
      { german: 'Mein Verlobter kommt heute.', arabic: 'خطيبي يأتي اليوم.' },
      { german: 'Der Verlobte ist nett.', arabic: 'الخطيب لطيف.' },
      { german: 'Der Verlobte ruft an.', arabic: 'الخطيب يتصل هاتفياً.' },
      { german: 'Mein Verlobter hilft mir bei der Planung der Hochzeit.', arabic: 'خطيبي يساعدني في التخطيط لحفل الزفاف.' },
      { german: 'Der Verlobte wohnt nicht weit von meiner Wohnung.', arabic: 'الخطيب يسكن غير بعيد عن شقتي.' }
    ]
  },
  {
    id: 69,
    article: 'die',
    word: 'Verlobte',
    pronunciation: 'دي فيرلوبته',
    arabic: 'الخطيبة',
    sentences: [
      { german: 'Meine Verlobte lächelt gern.', arabic: 'خطيبتي تحب الابتسام.' },
      { german: 'Die Verlobte kommt mit.', arabic: 'الخطيبة تأتي معنا.' },
      { german: 'Die Verlobte ist freundlich.', arabic: 'الخطيبة ودودة.' },
      { german: 'Meine Verlobte hat schon die Einladungen geschrieben.', arabic: 'خطيبتي كتبت بالفعل الدعوات.' },
      { german: 'Wir suchen mit der Verlobten eine schöne Wohnung.', arabic: 'نبحث مع الخطيبة عن شقة جميلة.' }
    ]
  },
  {
    id: 70,
    article: 'die',
    word: 'Verlobung',
    pronunciation: 'دي فيرلوبونغ',
    arabic: 'الخطوبة',
    sentences: [
      { german: 'Die Verlobung war schön.', arabic: 'الخطوبة كانت جميلة.' },
      { german: 'Wir feiern Verlobung.', arabic: 'نحن نحتفل بالخطوبة.' },
      { german: 'Die Verlobung ist neu.', arabic: 'الخطوبة جديدة.' },
      { german: 'Zur Verlobung haben wir die engsten Familien eingeladen.', arabic: 'إلى الخطوبة دعونا العائلات الأقرب.' },
      { german: 'Die Verlobung fand letzten Monat zu Hause statt.', arabic: 'الخطوبة تمت الشهر الماضي في المنزل.' }
    ]
  },
  {
    id: 71,
    article: '',
    word: 'verlobt',
    pronunciation: 'فيرلوبت',
    arabic: 'مخطوب',
    sentences: [
      { german: 'Wir sind verlobt.', arabic: 'نحن مخطوبان.' },
      { german: 'Sie ist verlobt.', arabic: 'هي مخطوبة.' },
      { german: 'Er ist verlobt.', arabic: 'هو مخطوب.' },
      { german: 'Die beiden sind seit dem Frühjahr verlobt.', arabic: 'كلاهما مخطوبان منذ الربيع.' },
      { german: 'Unser Cousin ist verlobt und plant die Hochzeit.', arabic: 'ابن عمنا مخطوب ويخطط لحفل الزفاف.' }
    ]
  },
  {
    id: 72,
    article: 'die',
    word: 'Braut',
    pronunciation: 'دي براوت',
    arabic: 'العروس',
    sentences: [
      { german: 'Die Braut trägt Weiß.', arabic: 'العروس ترتدي الأبيض.' },
      { german: 'Die Braut strahlt vor Freude.', arabic: 'العروس تشع فرحاً.' },
      { german: 'Die Braut ist schön.', arabic: 'العروس جميلة.' },
      { german: 'Die Braut bekommt heute einen Strauß weißer Blumen.', arabic: 'العروس تحصل اليوم على باقة من الأزهار البيضاء.' },
      { german: 'Alle Gäste gratulieren der Braut herzlich.', arabic: 'جميع الضيوف يهنئون العروس بحرارة.' }
    ]
  },
  {
    id: 73,
    article: 'der',
    word: 'Bräutigam',
    pronunciation: 'در برويتيغام',
    arabic: 'العريس',
    sentences: [
      { german: 'Der Bräutigam wartet dort.', arabic: 'العريس ينتظر هناك.' },
      { german: 'Der Bräutigam trägt Anzug.', arabic: 'العريس يرتدي بدلة.' },
      { german: 'Der Bräutigam ist glücklich.', arabic: 'العريس سعيد.' },
      { german: 'Der Bräutigam hat die Ringe für die Feier gekauft.', arabic: 'العريس اشترى الخواتم للحفل.' },
      { german: 'Der Bräutigam hält heute eine kurze Rede.', arabic: 'العريس يلقي اليوم كلمة قصيرة.' }
    ]
  },
  {
    id: 74,
    article: 'die',
    word: 'Hochzeit',
    pronunciation: 'دي هوختسايت',
    arabic: 'الزفاف',
    sentences: [
      { german: 'Die Hochzeit ist morgen.', arabic: 'الزفاف غداً.' },
      { german: 'Wir gehen zur Hochzeit.', arabic: 'نحن نذهب إلى الزفاف.' },
      { german: 'Die Hochzeit ist groß.', arabic: 'الزفاف كبير.' },
      { german: 'Zur Hochzeit kommen viele Freunde und Verwandte.', arabic: 'إلى الزفاف يأتي كثير من الأصدقاء والأقارب.' },
      { german: 'Die Hochzeit findet im Sommer im Garten statt.', arabic: 'الزفاف يقام في الصيف في الحديقة.' }
    ]
  },
  {
    id: 75,
    article: 'die',
    word: 'Ehe',
    pronunciation: 'دي إيهه',
    arabic: 'الزواج',
    sentences: [
      { german: 'Die Ehe braucht Vertrauen.', arabic: 'الزواج يحتاج إلى الثقة.' },
      { german: 'Ihre Ehe ist glücklich.', arabic: 'زواجهما سعيد.' },
      { german: 'Eine Ehe dauert lange.', arabic: 'الزواج يستمر طويلاً.' },
      { german: 'Eine gute Ehe basiert auf Respekt und Kommunikation.', arabic: 'الزواج الجيد يقوم على الاحترام والتواصل.' },
      { german: 'Sie feiern dieses Jahr zwanzig Jahre Ehe.', arabic: 'هما يحتفلان هذا العام بعشرين عاماً من الزواج.' }
    ]
  },
  {
    id: 76,
    article: '',
    word: 'verheiratet',
    pronunciation: 'فيرهايراتت',
    arabic: 'متزوج',
    sentences: [
      { german: 'Sie sind verheiratet.', arabic: 'هما متزوجان.' },
      { german: 'Er ist verheiratet.', arabic: 'هو متزوج.' },
      { german: 'Wir sind verheiratet.', arabic: 'نحن متزوجون.' },
      { german: 'Ich bin verheiratet und habe zwei Kinder.', arabic: 'أنا متزوج ولدي طفلان.' },
      { german: 'Meine Schwester ist seit drei Jahren verheiratet.', arabic: 'أختي متزوجة منذ ثلاث سنوات.' }
    ]
  },
  {
    id: 77,
    article: '',
    word: 'ledig',
    pronunciation: 'ليديش',
    arabic: 'أعزب',
    sentences: [
      { german: 'Er ist ledig.', arabic: 'هو أعزب.' },
      { german: 'Sie ist ledig.', arabic: 'هي عزباء.' },
      { german: 'Ich bin ledig.', arabic: 'أنا أعزب.' },
      { german: 'Im Antrag habe ich ledig als Familienstand angekreuzt.', arabic: 'في الطلب وضعت علامة أمام أعزب كحالة اجتماعية.' },
      { german: 'Mein Bruder ist noch ledig und wohnt allein.', arabic: 'أخي لا يزال أعزب ويسكن وحده.' }
    ]
  },
  {
    id: 78,
    article: 'der',
    word: 'Single',
    pronunciation: 'در سينغل',
    arabic: 'الأعزب',
    sentences: [
      { german: 'Er ist noch Single.', arabic: 'هو لا يزال أعزب.' },
      { german: 'Der Single kocht schnell.', arabic: 'الأعزب يطبخ بسرعة.' },
      { german: 'Der Single wohnt zentral.', arabic: 'الأعزب يسكن في المركز.' },
      { german: 'Als Single kann er seine Zeit sehr flexibel planen.', arabic: 'كأعزب يمكنه تخطيط وقته بمرونة كبيرة.' },
      { german: 'Viele Singles treffen sich am Wochenende mit Freunden.', arabic: 'كثير من العزاب يلتقون في عطلة نهاية الأسبوع مع الأصدقاء.' }
    ]
  },
  {
    id: 79,
    article: 'die',
    word: 'Scheidung',
    pronunciation: 'دي شايدونغ',
    arabic: 'الطلاق',
    sentences: [
      { german: 'Die Scheidung ist schwer.', arabic: 'الطلاق صعب.' },
      { german: 'Es gab Scheidung.', arabic: 'حدث طلاق.' },
      { german: 'Die Scheidung dauert manchmal.', arabic: 'الطلاق يستغرق أحياناً.' },
      { german: 'Nach der Scheidung suchen beide einen ruhigen Neuanfang.', arabic: 'بعد الطلاق يبحث كلاهما عن بداية جديدة هادئة.' },
      { german: 'Bei einer Scheidung stehen oft die Kinder im Mittelpunkt.', arabic: 'في الطلاق يكون الأطفال غالباً في صدارة الاهتمام.' }
    ]
  },
  {
    id: 80,
    article: '',
    word: 'geschieden',
    pronunciation: 'غيشيدن',
    arabic: 'مطلق',
    sentences: [
      { german: 'Er ist geschieden.', arabic: 'هو مطلق.' },
      { german: 'Sie ist geschieden.', arabic: 'هي مطلقة.' },
      { german: 'Das ist privat.', arabic: 'هذا أمر خاص.' },
      { german: 'Sie ist seit einem Jahr geschieden und lebt mit dem Kind.', arabic: 'هي مطلقة منذ عام وتعيش مع الطفل.' },
      { german: 'Er ist geschieden, aber beide verstehen sich gut.', arabic: 'هو مطلق، لكن كلاهما يتفاهم جيداً.' }
    ]
  },
  {
    id: 81,
    article: 'der',
    word: 'Witwer',
    pronunciation: 'در فيتفر',
    arabic: 'الأرمل',
    sentences: [
      { german: 'Der Nachbar ist Witwer.', arabic: 'الجار أرمل.' },
      { german: 'Der Witwer wohnt allein.', arabic: 'الأرمل يسكن وحده.' },
      { german: 'Der Witwer ist ruhig.', arabic: 'الأرمل هادئ.' },
      { german: 'Der Witwer freut sich über Hilfe im Haushalt.', arabic: 'الأرمل يفرح بالمساعدة في شؤون المنزل.' },
      { german: 'Unsere Familie besucht den Witwer regelmäßig.', arabic: 'عائلتنا تزور الأرمل بانتظام.' }
    ]
  },
  {
    id: 82,
    article: 'die',
    word: 'Witwe',
    pronunciation: 'دي فيتفه',
    arabic: 'الأرملة',
    sentences: [
      { german: 'Die Dame ist Witwe.', arabic: 'السيدة أرملة.' },
      { german: 'Die Witwe liest gern.', arabic: 'الأرملة تحب القراءة.' },
      { german: 'Die Witwe hat Garten.', arabic: 'الأرملة لديها حديقة.' },
      { german: 'Die Witwe bekommt Unterstützung von ihren Kindern.', arabic: 'الأرملة تتلقى دعماً من أبنائها.' },
      { german: 'Wir kaufen für die Witwe manchmal Lebensmittel ein.', arabic: 'نشتري للأرملة أحياناً مواد غذائية.' }
    ]
  },
  {
    id: 83,
    article: '',
    word: 'verwitwet',
    pronunciation: 'فيرفيتفت',
    arabic: 'أرمل',
    sentences: [
      { german: 'Sie ist verwitwet.', arabic: 'هي أرملة.' },
      { german: 'Er ist verwitwet.', arabic: 'هو أرمل.' },
      { german: 'Die Familie hilft.', arabic: 'العائلة تساعد.' },
      { german: 'Unsere Nachbarin ist verwitwet und wohnt im Erdgeschoss.', arabic: 'جارتنا أرملة وتسكن في الطابق الأرضي.' },
      { german: 'Er ist verwitwet und freut sich über Gesellschaft.', arabic: 'هو أرمل ويفرح بالرفقة.' }
    ]
  },
  {
    id: 84,
    article: 'die',
    word: 'Waise',
    pronunciation: 'دي فايزه',
    arabic: 'اليتيم',
    sentences: [
      { german: 'Das Kind ist Waise.', arabic: 'الطفل يتيم.' },
      { german: 'Wir helfen Waisen.', arabic: 'نحن نساعد الأيتام.' },
      { german: 'Die Waise braucht Liebe.', arabic: 'اليتيم يحتاج إلى الحب.' },
      { german: 'Der Verein unterstützt Kinder, die eine Waise sind.', arabic: 'الجمعية تدعم الأطفال الذين هم في حكم اليتيم.' },
      { german: 'Viele Menschen spenden gern für Waisen und Familien.', arabic: 'كثير من الناس يتبرعون بسرور للأيتام والعائلات.' }
    ]
  },
  {
    id: 85,
    article: 'die',
    word: 'Pflegefamilie',
    pronunciation: 'دي بفليغيفاميليى',
    arabic: 'الأسرة الحاضنة',
    sentences: [
      { german: 'Die Pflegefamilie hilft gern.', arabic: 'الأسرة الحاضنة تساعد بسرور.' },
      { german: 'Das Kind lebt dort.', arabic: 'الطفل يعيش هناك.' },
      { german: 'Sie sind herzlich.', arabic: 'هم ودودون.' },
      { german: 'Eine Pflegefamilie gibt Kindern ein sicheres Zuhause.', arabic: 'الأسرة الحاضنة تمنح الأطفال منزلاً آمناً.' },
      { german: 'Die Pflegefamilie unterstützt das Kind im Alltag.', arabic: 'الأسرة الحاضنة تدعم الطفل في الحياة اليومية.' }
    ]
  },
  {
    id: 86,
    article: 'der',
    word: 'Pate',
    pronunciation: 'در باته',
    arabic: 'عرّاب الطفل',
    sentences: [
      { german: 'Der Pate kommt heute.', arabic: 'عرّاب الطفل يأتي اليوم.' },
      { german: 'Er ist nett.', arabic: 'هو لطيف.' },
      { german: 'Er bringt Geschenk.', arabic: 'هو يحضر هدية.' },
      { german: 'Der Pate begleitet das Kind bei wichtigen Festen.', arabic: 'عرّاب الطفل يرافق الطفل في المناسبات المهمة.' },
      { german: 'Mein Freund ist der Pate unseres Sohnes.', arabic: 'صديقي هو عرّاب ابننا.' }
    ]
  },
  {
    id: 87,
    article: 'die',
    word: 'Patin',
    pronunciation: 'دي باتين',
    arabic: 'عرّابة الطفل',
    sentences: [
      { german: 'Die Patin ist da.', arabic: 'عرّابة الطفل موجودة.' },
      { german: 'Sie ist freundlich.', arabic: 'هي ودودة.' },
      { german: 'Sie schenkt Buch.', arabic: 'هي تهدي كتاباً.' },
      { german: 'Die Patin liest dem Kind oft vor.', arabic: 'عرّابة الطفل تقرأ للطفل غالباً بصوت مسموع.' },
      { german: 'Meine Schwester ist die Patin der kleinen Tochter.', arabic: 'أختي هي عرّابة الابنة الصغيرة.' }
    ]
  },
  {
    id: 88,
    article: 'das',
    word: 'Patenkind',
    pronunciation: 'داس باتنكينت',
    arabic: 'الطفل المعمّد',
    sentences: [
      { german: 'Das Kind malt gern.', arabic: 'الطفل يحب الرسم.' },
      { german: 'Wir besuchen es.', arabic: 'نحن نزوره.' },
      { german: 'Es ist fröhlich.', arabic: 'هو مرح.' },
      { german: 'Ich habe meinem Patenkind zum Geburtstag ein Spiel geschenkt.', arabic: 'أهديت لطفلي لعبة في عيد ميلاده.' },
      { german: 'Das Patenkind kommt am Sonntag zu Besuch.', arabic: 'الطفل يأتي يوم الأحد للزيارة.' }
    ]
  },
  {
    id: 89,
    article: 'der',
    word: 'Patenonkel',
    pronunciation: 'در باتن أونكل',
    arabic: 'العراب / الأب الروحي',
    sentences: [
      { german: 'Der Patenonkel kommt zum Geburtstag.', arabic: 'العراب يأتي إلى عيد الميلاد.' },
      { german: 'Mein Patenonkel ist sehr nett.', arabic: 'عرابي لطيف جداً.' },
      { german: 'Der Patenonkel schenkt ein Buch.', arabic: 'العراب يهدي كتاباً.' },
      { german: 'Der Patenonkel hilft mir oft bei Fragen.', arabic: 'العراب يساعدني غالباً في الأسئلة.' },
      { german: 'Wir treffen den Patenonkel am Wochenende.', arabic: 'نقابل العراب في عطلة نهاية الأسبوع.' }
    ]
  },
  {
    id: 90,
    article: 'die',
    word: 'Patentante',
    pronunciation: 'دي باتن تانته',
    arabic: 'العرابة / الأم الروحية',
    sentences: [
      { german: 'Die Patentante besucht uns heute.', arabic: 'العرابة تزورنا اليوم.' },
      { german: 'Meine Patentante ist herzlich.', arabic: 'عرابتي ودودة القلب.' },
      { german: 'Die Patentante bringt Kuchen mit.', arabic: 'العرابة تحضر كعكاً معها.' },
      { german: 'Die Patentante gratuliert mir immer zum Geburtstag.', arabic: 'العرابة تهنئني دائماً بعيد ميلادي.' },
      { german: 'Ich telefoniere gern mit meiner Patentante.', arabic: 'أتحدث هاتفياً بسرور مع عرابتي.' }
    ]
  },
  {
    id: 91,
    article: 'das',
    word: 'Baby',
    pronunciation: 'داس بيبي',
    arabic: 'الرضيع',
    sentences: [
      { german: 'Das Baby schläft jetzt.', arabic: 'الرضيع ينام الآن.' },
      { german: 'Das Baby trinkt Milch.', arabic: 'الرضيع يشرب الحليب.' },
      { german: 'Das Baby weint leise.', arabic: 'الرضيع يبكي بهدوء.' },
      { german: 'Das Baby ist erst vier Monate alt.', arabic: 'الرضيع عمره أربعة أشهر فقط.' },
      { german: 'Wir sind ganz leise, weil das Baby schläft.', arabic: 'نحن هادئون تماماً لأن الرضيع نائم.' }
    ]
  },
  {
    id: 92,
    article: 'das',
    word: 'Kind',
    pronunciation: 'داس كينت',
    arabic: 'الطفل',
    sentences: [
      { german: 'Das Kind spielt gern.', arabic: 'الطفل يحب اللعب.' },
      { german: 'Das Kind schläft ruhig.', arabic: 'الطفل ينام بهدوء.' },
      { german: 'Das Kind isst Apfel.', arabic: 'الطفل يأكل تفاحة.' },
      { german: 'Das Kind freut sich auf das Wochenende.', arabic: 'الطفل يفرح بقدوم عطلة نهاية الأسبوع.' },
      { german: 'Jedes Kind braucht Liebe und Aufmerksamkeit.', arabic: 'كل طفل يحتاج إلى الحب والاهتمام.' }
    ]
  },
  {
    id: 93,
    article: 'die',
    word: 'Kinder',
    pronunciation: 'دي كيندر',
    arabic: 'الأطفال',
    sentences: [
      { german: 'Die Kinder spielen draußen.', arabic: 'الأطفال يلعبون في الخارج.' },
      { german: 'Die Kinder lernen schnell.', arabic: 'الأطفال يتعلمون بسرعة.' },
      { german: 'Wir haben Kinder.', arabic: 'لدينا أطفال.' },
      { german: 'Die Kinder malen am Tisch bunte Bilder.', arabic: 'الأطفال يرسمون على الطاولة لوحات ملونة.' },
      { german: 'Die Kinder gehen um acht Uhr ins Bett.', arabic: 'الأطفال يذهبون إلى الفراش في الساعة الثامنة.' }
    ]
  },
  {
    id: 94,
    article: 'der',
    word: 'Junge',
    pronunciation: 'در يونغه',
    arabic: 'الولد',
    sentences: [
      { german: 'Der Junge läuft schnell.', arabic: 'الولد يركض بسرعة.' },
      { german: 'Der Junge trinkt Milch.', arabic: 'الولد يشرب الحليب.' },
      { german: 'Der Junge hat einen Ball.', arabic: 'الولد لديه كرة.' },
      { german: 'Der Junge spielt mit seinen Freunden im Park.', arabic: 'الولد يلعب مع أصدقائه في الحديقة.' },
      { german: 'Ein kluger Junge beantwortet die Frage sofort.', arabic: 'ولد ذكي يجيب على السؤال فوراً.' }
    ]
  },
  {
    id: 95,
    article: 'das',
    word: 'Mädchen',
    pronunciation: 'داس ميدشن',
    arabic: 'البنت',
    sentences: [
      { german: 'Das Mädchen singt gern.', arabic: 'البنت تحب الغناء.' },
      { german: 'Das Mädchen malt ein Bild.', arabic: 'البنت ترسم لوحة.' },
      { german: 'Das Mädchen lacht fröhlich.', arabic: 'البنت تضحك بمرح.' },
      { german: 'Das Mädchen liest vor dem Schlafengehen ein Buch.', arabic: 'البنت تقرأ كتاباً قبل النوم.' },
      { german: 'Das kleine Mädchen winkt uns vom Fenster zu.', arabic: 'البنت الصغيرة تلوّح لنا من النافذة.' }
    ]
  },
  {
    id: 96,
    article: 'die',
    word: 'Kindheit',
    pronunciation: 'دي كينتهايت',
    arabic: 'الطفولة',
    sentences: [
      { german: 'Die Kindheit war schön.', arabic: 'الطفولة كانت جميلة.' },
      { german: 'Ich erinnere mich.', arabic: 'أنا أتذكر.' },
      { german: 'Das bleibt im Gedächtnis.', arabic: 'هذا يبقى في الذاكرة.' },
      { german: 'An meine Kindheit auf dem Land habe ich schöne Erinnerungen.', arabic: 'لديّ ذكريات جميلة عن طفولتي في الريف.' },
      { german: 'In der Kindheit spielen Kinder oft stundenlang draußen.', arabic: 'في الطفولة يلعب الأطفال غالباً لساعات في الخارج.' }
    ]
  },
  {
    id: 97,
    article: 'der',
    word: 'Jugendliche',
    pronunciation: 'در يوغندليخه',
    arabic: 'المراهق',
    sentences: [
      { german: 'Der Jugendliche fährt Skate.', arabic: 'المراهق يتزلج.' },
      { german: 'Der Jugendliche hört Musik.', arabic: 'المراهق يستمع للموسيقى.' },
      { german: 'Der Jugendliche ist sportlich.', arabic: 'المراهق رياضي.' },
      { german: 'Der Jugendliche trainiert dreimal pro Woche im Verein.', arabic: 'المراهق يتدرب ثلاث مرات في الأسبوع في النادي.' },
      { german: 'Ein Jugendlicher hat den Platz im Bus angeboten.', arabic: 'مراهق عرض المقعد في الحافلة.' }
    ]
  },
  {
    id: 98,
    article: 'die',
    word: 'Jugendlichen',
    pronunciation: 'دي يوغندليخن',
    arabic: 'الشباب / المراهقون',
    sentences: [
      { german: 'Die Jugendlichen treiben Sport.', arabic: 'الشباب يمارسون الرياضة.' },
      { german: 'Viele Jugendliche lernen Musik.', arabic: 'كثير من الشباب يتعلمون الموسيقى.' },
      { german: 'Die Jugendlichen sind aktiv.', arabic: 'الشباب نشيطون.' },
      { german: 'Die Jugendlichen treffen sich im Jugendzentrum.', arabic: 'الشباب يلتقون في مركز الشباب.' },
      { german: 'Viele Jugendliche nutzen das Internet für Projekte.', arabic: 'كثير من الشباب يستخدمون الإنترنت للمشاريع.' }
    ]
  },
  {
    id: 99,
    article: 'der',
    word: 'Teenager',
    pronunciation: 'در تينيجر',
    arabic: 'المراهق',
    sentences: [
      { german: 'Der Teenager hört gern Musik.', arabic: 'المراهق يحب الاستماع للموسيقى.' },
      { german: 'Unser Teenager geht in die Schule.', arabic: 'مراهقنا يذهب إلى المدرسة.' },
      { german: 'Der Teenager spielt gern Videospiele.', arabic: 'المراهق يحب لعب ألعاب الفيديو.' },
      { german: 'Viele Teenager verbringen viel Zeit mit Freunden.', arabic: 'كثير من المراهقين يقضون وقتاً طويلاً مع الأصدقاء.' },
      { german: 'Der Teenager möchte bald den Führerschein machen.', arabic: 'المراهق يرغب في استخراج رخصة القيادة قريباً.' }
    ]
  },
  {
    id: 100,
    article: 'die',
    word: 'Jugend',
    pronunciation: 'دي يوغنت',
    arabic: 'الشباب (المرحلة)',
    sentences: [
      { german: 'Die Jugend ist aktiv.', arabic: 'الشباب نشيط.' },
      { german: 'Viele träumen viel.', arabic: 'كثيرون يحلمون كثيراً.' },
      { german: 'Die Zeit vergeht.', arabic: 'الوقت يمر.' },
      { german: 'In der Jugend sucht man oft nach eigenen Zielen.', arabic: 'في مرحلة الشباب يبحث المرء غالباً عن أهدافه الخاصة.' },
      { german: 'Die Jugend bringt frische Ideen in viele Bereiche.', arabic: 'مرحلة الشباب تجلب أفكاراً جديدة إلى مجالات كثيرة.' }
    ]
  },
  {
    id: 101,
    article: 'der',
    word: 'Erwachsene',
    pronunciation: 'در إرفاكسنه',
    arabic: 'البالغ',
    sentences: [
      { german: 'Der Erwachsene zahlt Eintritt.', arabic: 'البالغ يدفع رسوم الدخول.' },
      { german: 'Er ist schon erwachsen.', arabic: 'هو بالغ بالفعل.' },
      { german: 'Der Erwachsene arbeitet voll.', arabic: 'البالغ يعمل بدوام كامل.' },
      { german: 'Ein Erwachsener braucht pro Nacht etwa sieben Stunden Schlaf.', arabic: 'البالغ يحتاج في الليلة الواحدة إلى حوالي سبع ساعات من النوم.' },
      { german: 'Der Erwachsene trägt Verantwortung für seine Familie.', arabic: 'البالغ يتحمل مسؤولية عائلته.' }
    ]
  },
  {
    id: 102,
    article: 'die',
    word: 'Erwachsene',
    pronunciation: 'دي إرفاكسنه',
    arabic: 'البالغة',
    sentences: [
      { german: 'Sie ist schon erwachsen.', arabic: 'هي بالغة بالفعل.' },
      { german: 'Die Erwachsene zahlt den normalen Preis.', arabic: 'البالغة تدفع السعر العادي.' },
      { german: 'Als Erwachsene trifft sie eigene Entscheidungen.', arabic: 'كبالغة تتخذ قراراتها الخاصة.' },
      { german: 'Die junge Erwachsene wohnt jetzt allein.', arabic: 'الشابة البالغة تسكن الآن بمفردها.' },
      { german: 'Viele Erwachsene lernen noch eine Sprache.', arabic: 'كثير من البالغين يتعلمون لغة أخرى.' }
    ]
  },
  {
    id: 103,
    article: '',
    word: 'erwachsen',
    pronunciation: 'إرفاكسن',
    arabic: 'بالغ، راشد',
    sentences: [
      { german: 'Die Kinder sind erwachsen.', arabic: 'الأبناء بالغون / راشدون.' },
      { german: 'Er ist erwachsen.', arabic: 'هو بالغ.' },
      { german: 'Sie arbeiten schon.', arabic: 'هم يعملون بالفعل.' },
      { german: 'Unsere Kinder sind jetzt erwachsen und wohnen selbstständig.', arabic: 'أبناؤنا الآن راشدون ويسكنون بشكل مستقل.' },
      { german: 'Als erwachsene Person trifft man eigene Entscheidungen.', arabic: 'كشخص بالغ يتخذ المرء قراراته الخاصة.' }
    ]
  },
  {
    id: 104,
    article: 'der',
    word: 'Mann',
    pronunciation: 'در مان',
    arabic: 'الرجل / الزوج',
    sentences: [
      { german: 'Der Mann wartet draußen.', arabic: 'الرجل ينتظر في الخارج.' },
      { german: 'Der Mann liest Zeitung.', arabic: 'الرجل يقرأ الجريدة.' },
      { german: 'Dieser Mann ist freundlich.', arabic: 'هذا الرجل لطيف.' },
      { german: 'Der Mann fragt nach dem Weg zum Bahnhof.', arabic: 'الرجل يسأل عن الطريق إلى محطة القطار.' },
      { german: 'Ein Mann hilft der alten Dame mit den Taschen.', arabic: 'رجل يساعد السيدة العجوز في حمل الحقائب.' }
    ]
  },
  {
    id: 105,
    article: 'die',
    word: 'Frau',
    pronunciation: 'دي فراو',
    arabic: 'المرأة / الزوجة',
    sentences: [
      { german: 'Die Frau kauft Obst.', arabic: 'المرأة تشتري فاكهة.' },
      { german: 'Die Frau spricht Deutsch.', arabic: 'المرأة تتحدث الألمانية.' },
      { german: 'Die Frau geht einkaufen.', arabic: 'المرأة تذهب للتسوق.' },
      { german: 'Die Frau arbeitet als Ärztin im Krankenhaus.', arabic: 'المرأة تعمل طبيبة في المستشفى.' },
      { german: 'Eine freundliche Frau hat uns den Weg gezeigt.', arabic: 'امرأة لطيفة أرتنا الطريق.' }
    ]
  },
  {
    id: 106,
    article: 'der',
    word: 'Herr',
    pronunciation: 'در هير',
    arabic: 'السيد',
    sentences: [
      { german: 'Herr Weber ist da.', arabic: 'السيد فيبر موجود.' },
      { german: 'Der Herr wartet hier.', arabic: 'السيد ينتظر هنا.' },
      { german: 'Guten Tag, Herr Müller.', arabic: 'مرحباً، سيد مولر.' },
      { german: 'Herr Schmidt hat uns heute Morgen angerufen.', arabic: 'السيد شميت اتصل بنا هذا الصباح.' },
      { german: 'Der Herr möchte einen Termin für Montag vereinbaren.', arabic: 'السيد يرغب في تحديد موعد ليوم الاثنين.' }
    ]
  },
  {
    id: 107,
    article: 'die',
    word: 'Dame',
    pronunciation: 'دي دامه',
    arabic: 'السيدة',
    sentences: [
      { german: 'Die Dame fragt höflich.', arabic: 'السيدة تسأل بأدب.' },
      { german: 'Die Dame liest ein Buch.', arabic: 'السيدة تقرأ كتاباً.' },
      { german: 'Diese Dame ist nett.', arabic: 'هذه السيدة لطيفة.' },
      { german: 'Die Dame sitzt vorne im Bus und liest.', arabic: 'السيدة تجلس في مقدمة الحافلة وتقرأ.' },
      { german: 'Eine ältere Dame hat nach der Uhrzeit gefragt.', arabic: 'سيدة مسنة سألت عن الوقت.' }
    ]
  },
  {
    id: 108,
    article: 'der',
    word: 'Mensch',
    pronunciation: 'در مينش',
    arabic: 'الإنسان',
    sentences: [
      { german: 'Jeder Mensch braucht Ruhe.', arabic: 'كل إنسان يحتاج إلى الهدوء.' },
      { german: 'Der Mensch lernt täglich.', arabic: 'الإنسان يتعلم يومياً.' },
      { german: 'Er ist ein Mensch.', arabic: 'هو إنسان.' },
      { german: 'Jeder Mensch hat eigene Stärken und Schwächen.', arabic: 'كل إنسان لديه نقاط قوة ونقاط ضعف خاصة به.' },
      { german: 'Ein freundlicher Mensch macht den Tag heller.', arabic: 'الإنسان اللطيف يجعل اليوم أكثر إشراقاً.' }
    ]
  },
  {
    id: 109,
    article: 'die',
    word: 'Person',
    pronunciation: 'دي بيرزون',
    arabic: 'الشخص',
    sentences: [
      { german: 'Eine Person wartet draußen.', arabic: 'شخص ينتظر في الخارج.' },
      { german: 'Jede Person hat Rechte.', arabic: 'كل شخص لديه حقوق.' },
      { german: 'Die Person ist freundlich.', arabic: 'الشخص ودود.' },
      { german: 'Für diese Veranstaltung sind noch zwei Plätze pro Person frei.', arabic: 'لهذه الفعالية لا يزال هناك مكانان شاغران لكل شخص.' },
      { german: 'Eine Person aus dem Team beantwortet gleich Ihre Frage.', arabic: 'شخص من الفريق سيجيب عن سؤالك حالاً.' }
    ]
  },
  {
    id: 110,
    article: 'die',
    word: 'Leute',
    pronunciation: 'دي لويته',
    arabic: 'الناس',
    sentences: [
      { german: 'Viele Leute sind da.', arabic: 'كثير من الناس موجودون.' },
      { german: 'Die Leute warten draußen.', arabic: 'الناس ينتظرون في الخارج.' },
      { german: 'Die Leute sind freundlich.', arabic: 'الناس ودودون.' },
      { german: 'Am Wochenende sind viele Leute im Stadtpark.', arabic: 'في عطلة نهاية الأسبوع يوجد كثير من الناس في حديقة المدينة.' },
      { german: 'Die Leute hier helfen einander sehr gern.', arabic: 'الناس هنا يحبون مساعدة بعضهم البعض كثيراً.' }
    ]
  },
  {
    id: 111,
    article: 'der',
    word: 'Senior',
    pronunciation: 'در زينيور',
    arabic: 'كبير السن',
    sentences: [
      { german: 'Der Senior sitzt dort.', arabic: 'كبير السن يجلس هناك.' },
      { german: 'Er ist freundlich.', arabic: 'هو لطيف.' },
      { german: 'Wir helfen gern.', arabic: 'نحن نساعد بسرور.' },
      { german: 'Der Senior freut sich über ein freundliches Gespräch im Park.', arabic: 'كبير السن يفرح بحديث لطيف في الحديقة.' },
      { german: 'Ein Senior braucht manchmal Hilfe beim Einkaufen.', arabic: 'كبير السن يحتاج أحياناً إلى مساعدة في التسوق.' }
    ]
  },
  {
    id: 112,
    article: 'die',
    word: 'Seniorin',
    pronunciation: 'دي زينيورين',
    arabic: 'كبيرة السن',
    sentences: [
      { german: 'Die Seniorin geht langsam.', arabic: 'كبيرة السن تمشي ببطء.' },
      { german: 'Sie lächelt freundlich.', arabic: 'هي تبتسم بلطف.' },
      { german: 'Die Seniorin liest Zeitung.', arabic: 'كبيرة السن تقرأ الجريدة.' },
      { german: 'Die Seniorin bekommt einen Sitzplatz im Bus angeboten.', arabic: 'كبيرة السن يُعرض عليها مقعد للجلوس في الحافلة.' },
      { german: 'Wir besuchen die Seniorin am Nachmittag zu Hause.', arabic: 'نزور كبيرة السن في فترة بعد الظهر في المنزل.' }
    ]
  },
  {
    id: 113,
    article: 'der',
    word: 'Rentner',
    pronunciation: 'در رينتنر',
    arabic: 'المتقاعد',
    sentences: [
      { german: 'Der Rentner liest gern.', arabic: 'المتقاعد يحب القراءة.' },
      { german: 'Er geht spazieren.', arabic: 'هو يذهب للتنزه.' },
      { german: 'Der Rentner hat Zeit.', arabic: 'المتقاعد لديه وقت.' },
      { german: 'Seit letztem Jahr ist mein Nachbar ein zufriedener Rentner.', arabic: 'منذ العام الماضي أصبح جاري متقاعداً راضياً.' },
      { german: 'Der Rentner reist jetzt gern mit seiner Frau.', arabic: 'المتقاعد يسافر الآن بسرور مع زوجته.' }
    ]
  },
  {
    id: 114,
    article: 'die',
    word: 'Rentnerin',
    pronunciation: 'دي رينتنرين',
    arabic: 'المتقاعدة',
    sentences: [
      { german: 'Die Rentnerin malt gern.', arabic: 'المتقاعدة تحب الرسم.' },
      { german: 'Sie trinkt Kaffee.', arabic: 'هي تشرب القهوة.' },
      { german: 'Die Rentnerin ist fit.', arabic: 'المتقاعدة لائقة صحياً.' },
      { german: 'Die Rentnerin nimmt zweimal pro Woche an Gymnastik teil.', arabic: 'المتقاعدة تشارك مرتين في الأسبوع في التمارين الرياضية.' },
      { german: 'Sie hat nach der Rente viel Zeit für ihre Hobbys.', arabic: 'لديها بعد التقاعد وقت كثير لهواياتها.' }
    ]
  },
  {
    id: 115,
    article: 'der',
    word: 'Freund',
    pronunciation: 'در فروينت',
    arabic: 'الصديق',
    sentences: [
      { german: 'Der Freund kommt heute.', arabic: 'الصديق يأتي اليوم.' },
      { german: 'Mein Freund hilft mir.', arabic: 'صديقي يساعدني.' },
      { german: 'Der Freund lacht viel.', arabic: 'الصديق يضحك كثيراً.' },
      { german: 'Mein bester Freund wohnt direkt nebenan.', arabic: 'أفضل صديق لي يسكن في الجوار مباشرة.' },
      { german: 'Wir treffen den Freund am Abend im Café.', arabic: 'نقابل الصديق في المساء في المقهى.' }
    ]
  },
  {
    id: 239,
    article: 'der',
    word: 'Kumpel',
    pronunciation: 'كومبل',
    arabic: 'صديق / صاحبي (عامية)',
    sentences: [
      { german: 'Mein Kumpel kommt heute.', arabic: 'صاحبي سيأتي اليوم.' },
      { german: 'Er ist ein guter Kumpel.', arabic: 'هو صديق جيد.' },
      { german: 'Wir treffen uns mit Kumpeln.', arabic: 'سنلتقي مع الأصدقاء.' },
      { german: 'Mein Kumpel hilft mir beim Umzug.', arabic: 'صاحبي يساعدني في النقل.' },
      { german: 'Hast du Zeit für einen Kaffee, Kumpel?', arabic: 'هل لديك وقت لقهوة يا صاحبي؟' }
    ]
  }
  ,
  {
    id: 116,
    article: 'die',
    word: 'Freundin',
    pronunciation: 'دي فرويندين',
    arabic: 'الصديقة',
    sentences: [
      { german: 'Die Freundin ruft an.', arabic: 'الصديقة تتصل هاتفياً.' },
      { german: 'Meine Freundin ist nett.', arabic: 'صديقتي لطيفة.' },
      { german: 'Die Freundin lernt Deutsch.', arabic: 'الصديقة تتعلم الألمانية.' },
      { german: 'Meine Freundin und ich machen am Samstag einen Ausflug.', arabic: 'أنا وصديقتي نقوم برحلة يوم السبت.' },
      { german: 'Die Freundin hat mir einen guten Rat gegeben.', arabic: 'الصديقة أعطتني نصيحة جيدة.' }
    ]
  },
  {
    id: 117,
    article: 'der',
    word: 'Freundeskreis',
    pronunciation: 'در فرويندسكرايس',
    arabic: 'دائرة الأصدقاء',
    sentences: [
      { german: 'Mein Freundeskreis ist groß.', arabic: 'دائرة أصدقائي كبيرة.' },
      { german: 'Wir treffen uns.', arabic: 'نحن نلتقي.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'In meinem Freundeskreis sind Menschen aus verschiedenen Ländern.', arabic: 'في دائرة أصدقائي يوجد أشخاص من دول مختلفة.' },
      { german: 'Wir feiern Silvester gemeinsam im großen Freundeskreis.', arabic: 'نحتفل برأس السنة معاً في دائرة أصدقاء كبيرة.' }
    ]
  },
  {
    id: 118,
    article: 'die',
    word: 'Freundschaft',
    pronunciation: 'دي فروينتشافت',
    arabic: 'الصداقة',
    sentences: [
      { german: 'Die Freundschaft hält lange.', arabic: 'الصداقة تدوم طويلاً.' },
      { german: 'Wahre Freunde helfen.', arabic: 'الأصدقاء الحقيقيون يساعدون.' },
      { german: 'Das ist wertvoll.', arabic: 'هذا ثمين.' },
      { german: 'Unsere Freundschaft besteht schon seit der Schulzeit.', arabic: 'صداقتنا مستمرة منذ أيام المدرسة.' },
      { german: 'Eine echte Freundschaft zeigt sich in schweren Tagen.', arabic: 'الصداقة الحقيقية تظهر في الأيام الصعبة.' }
    ]
  },
  {
    id: 119,
    article: 'der',
    word: 'Bekannte',
    pronunciation: 'در بكانته',
    arabic: 'أحد المعارف',
    sentences: [
      { german: 'Der Bekannte grüßt mich.', arabic: 'أحد المعارف يحييني.' },
      { german: 'Ein Bekannter arbeitet dort.', arabic: 'أحد المعارف يعمل هناك.' },
      { german: 'Ich kenne Bekannte.', arabic: 'أنا أعرف معارف.' },
      { german: 'Ein Bekannter hat mir diesen Kurs empfohlen.', arabic: 'أحد المعارف رشّح لي هذه الدورة.' },
      { german: 'Wir haben den Bekannten zufällig in der Stadt getroffen.', arabic: 'قابلنا أحد المعارف بالصدفة في المدينة.' }
    ]
  },
  {
    id: 120,
    article: 'die',
    word: 'Bekannte',
    pronunciation: 'دي بكانته',
    arabic: 'المعرفة (امرأة)',
    sentences: [
      { german: 'Eine Bekannte kommt heute.', arabic: 'إحدى المعارف تأتي اليوم.' },
      { german: 'Die Bekannte ist nett.', arabic: 'المعرفة لطيفة.' },
      { german: 'Ich kenne sie.', arabic: 'أنا أعرفها.' },
      { german: 'Eine Bekannte von mir arbeitet in diesem Geschäft.', arabic: 'إحدى معارفي تعمل في هذا المتجر.' },
      { german: 'Wir haben die Bekannte auf dem Markt getroffen.', arabic: 'قابلنا المعرفة في السوق.' }
    ]
  },
  {
    id: 121,
    article: 'der',
    word: 'Fremde',
    pronunciation: 'در فريمده',
    arabic: 'الغريب',
    sentences: [
      { german: 'Ein Fremder fragt hier.', arabic: 'غريب يسأل هنا.' },
      { german: 'Der Fremde kennt uns nicht.', arabic: 'الغريب لا يعرفنا.' },
      { german: 'Der Fremde sucht Hilfe.', arabic: 'الغريب يبحث عن مساعدة.' },
      { german: 'Ein Fremder hat uns nach dem Weg zum Rathaus gefragt.', arabic: 'غريب سألنا عن الطريق إلى مبنى البلدية.' },
      { german: 'Man soll einem Fremden freundlich und vorsichtig begegnen.', arabic: 'ينبغي مقابلة الغريب بلطف وحذر.' }
    ]
  },
  {
    id: 122,
    article: 'der',
    word: 'Gast',
    pronunciation: 'در غاست',
    arabic: 'الضيف',
    sentences: [
      { german: 'Der Gast kommt bald.', arabic: 'الضيف يأتي قريباً.' },
      { german: 'Der Gast trinkt Wasser.', arabic: 'الضيف يشرب ماءً.' },
      { german: 'Jeder Gast ist willkommen.', arabic: 'كل ضيف مرحب به.' },
      { german: 'Der Gast hat uns ein schönes Geschenk mitgebracht.', arabic: 'الضيف أحضر لنا هدية جميلة.' },
      { german: 'Wir bereiten für den Gast ein gemütliches Zimmer vor.', arabic: 'نجهز للضيف غرفة مريحة.' }
    ]
  },
  {
    id: 123,
    article: 'die',
    word: 'Gäste',
    pronunciation: 'دي غيسته',
    arabic: 'الضيوف',
    sentences: [
      { german: 'Die Gäste kommen am Abend.', arabic: 'الضيوف يأتون في المساء.' },
      { german: 'Alle Gäste sind willkommen.', arabic: 'جميع الضيوف مرحب بهم.' },
      { german: 'Die Gäste freuen sich.', arabic: 'الضيوف يفرحون.' },
      { german: 'Wir haben viele Gäste zum Essen eingeladen.', arabic: 'دعونا ضيوفاً كثيرين إلى الطعام.' },
      { german: 'Die Gäste sitzen im Wohnzimmer und trinken Kaffee.', arabic: 'الضيوف يجلسون في غرفة المعيشة ويشربون القهوة.' }
    ]
  },
  {
    id: 124,
    article: 'der',
    word: 'Besucher',
    pronunciation: 'در بيزوخر',
    arabic: 'الزائر',
    sentences: [
      { german: 'Der Besucher kommt heute.', arabic: 'الزائر يأتي اليوم.' },
      { german: 'Der Besucher macht Fotos.', arabic: 'الزائر يلتقط صوراً.' },
      { german: 'Der Besucher ist willkommen.', arabic: 'الزائر مرحب به.' },
      { german: 'Der Besucher hat viele Fragen über das Museum gestellt.', arabic: 'الزائر طرح أسئلة كثيرة عن المتحف.' },
      { german: 'Heute Nachmittag erwarten wir einen Besucher aus Wien.', arabic: 'بعد ظهر اليوم ننتظر زائراً من فيينا.' }
    ]
  },
  {
    id: 125,
    article: 'der',
    word: 'Nachbar',
    pronunciation: 'در ناخبار',
    arabic: 'الجار',
    sentences: [
      { german: 'Der Nachbar grüßt freundlich.', arabic: 'الجار يحيي بلطف.' },
      { german: 'Unser Nachbar hat einen Hund.', arabic: 'جارنا لديه كلب.' },
      { german: 'Der Nachbar gießt Blumen.', arabic: 'الجار يسقي الأزهار.' },
      { german: 'Der Nachbar hat uns gestern ein Paket angenommen.', arabic: 'الجار استلم لنا أمس طرداً بريدياً.' },
      { german: 'Wir haben einen sehr hilfsbereiten Nachbarn.', arabic: 'لدينا جار متعاون جداً.' }
    ]
  },
  {
    id: 126,
    article: 'die',
    word: 'Nachbarin',
    pronunciation: 'دي ناخبارين',
    arabic: 'الجارة',
    sentences: [
      { german: 'Die Nachbarin ist nett.', arabic: 'الجارة لطيفة.' },
      { german: 'Unsere Nachbarin backt gern.', arabic: 'جارتنا تحب الخبز.' },
      { german: 'Die Nachbarin winkt uns.', arabic: 'الجارة تلوّح لنا.' },
      { german: 'Die Nachbarin kümmert sich um unsere Pflanzen im Urlaub.', arabic: 'الجارة تعتني بنباتاتنا أثناء الإجازة.' },
      { german: 'Manchmal trinken wir mit der Nachbarin einen Tee.', arabic: 'أحياناً نشرب مع الجارة شاياً.' }
    ]
  },
  {
    id: 127,
    article: 'der',
    word: 'Mitbewohner',
    pronunciation: 'در ميتبيفونر',
    arabic: 'شريك السكن',
    sentences: [
      { german: 'Der Mitbewohner kocht Pasta.', arabic: 'شريك السكن يطبخ معكرونة.' },
      { german: 'Mein Mitbewohner ist ordentlich.', arabic: 'شريك سكني منظم.' },
      { german: 'Der Mitbewohner kommt spät.', arabic: 'شريك السكن يأتي متأخراً.' },
      { german: 'Mein Mitbewohner und ich putzen zusammen die Küche.', arabic: 'أنا وشريك سكني ننظف المطبخ معاً.' },
      { german: 'Der Mitbewohner studiert Informatik an der Universität.', arabic: 'شريك السكن يدرس علوم الحاسوب في الجامعة.' }
    ]
  },
  {
    id: 128,
    article: 'die',
    word: 'Mitbewohnerin',
    pronunciation: 'دي ميتبيفونرين',
    arabic: 'شريكة السكن',
    sentences: [
      { german: 'Die Mitbewohnerin trinkt Tee.', arabic: 'شريكة السكن تشرب الشاي.' },
      { german: 'Meine Mitbewohnerin ist nett.', arabic: 'شريكة سكني لطيفة.' },
      { german: 'Die Mitbewohnerin lernt gerade.', arabic: 'شريكة السكن تذاكر حالياً.' },
      { german: 'Meine Mitbewohnerin hat heute frisches Brot gekauft.', arabic: 'شريكة سكني اشترت اليوم خبزاً طازجاً.' },
      { german: 'Wir trinken mit der Mitbewohnerin abends oft Tee.', arabic: 'نشرب مساءً غالباً شاياً مع شريكة السكن.' }
    ]
  },
  {
    id: 129,
    article: 'der',
    word: 'Bewohner',
    pronunciation: 'در بيفونر',
    arabic: 'الساكن',
    sentences: [
      { german: 'Der Bewohner wohnt hier.', arabic: 'الساكن يسكن هنا.' },
      { german: 'Alle Bewohner sind ruhig.', arabic: 'جميع السكان هادئون.' },
      { german: 'Der Bewohner öffnet Tür.', arabic: 'الساكن يفتح الباب.' },
      { german: 'Die Bewohner des Hauses treffen sich im Hof.', arabic: 'سكان المبنى يلتقون في الفناء.' },
      { german: 'Jeder Bewohner hat einen eigenen Schlüssel für das Haus.', arabic: 'كل ساكن لديه مفتاح خاص للمبنى.' }
    ]
  },
  {
    id: 130,
    article: 'der',
    word: 'Einwohner',
    pronunciation: 'در آينفونر',
    arabic: 'المقيم',
    sentences: [
      { german: 'Die Stadt hat Einwohner.', arabic: 'المدينة لديها سكان.' },
      { german: 'Der Einwohner fährt Rad.', arabic: 'المقيم يقود الدراجة.' },
      { german: 'Er ist Einwohner.', arabic: 'هو مقيم.' },
      { german: 'Diese Stadt hat über eine Million Einwohner.', arabic: 'هذه المدينة يقطنها أكثر من مليون نسمة.' },
      { german: 'Viele Einwohner nutzen gern die öffentlichen Verkehrsmittel.', arabic: 'كثير من السكان يستخدمون وسائل النقل العام بسرور.' }
    ]
  },
  {
    id: 131,
    article: 'der',
    word: 'Bürger',
    pronunciation: 'در بورغر',
    arabic: 'المواطن',
    sentences: [
      { german: 'Jeder Bürger hat Stimme.', arabic: 'كل مواطن له صوت.' },
      { german: 'Der Bürger zahlt Steuern.', arabic: 'المواطن يدفع الضرائب.' },
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Die Bürger können an der Wahl teilnehmen.', arabic: 'يمكن للمواطنين المشاركة في الانتخابات.' },
      { german: 'Jeder Bürger hat Rechte und Pflichten im Staat.', arabic: 'كل مواطن له حقوق وواجبات في الدولة.' }
    ]
  },
  {
    id: 132,
    article: 'der',
    word: 'Ausländer',
    pronunciation: 'در آوسليندر',
    arabic: 'الأجنبي',
    sentences: [
      { german: 'Er lernt Deutsch.', arabic: 'هو يتعلم الألمانية.' },
      { german: 'Viele Ausländer arbeiten hier.', arabic: 'كثير من الأجانب يعملون هنا.' },
      { german: 'Er kommt aus.', arabic: 'هو قادم من الخارج.' },
      { german: 'Viele Menschen aus dem Ausland leben gern in dieser Stadt.', arabic: 'كثير من القادمين من الخارج يحبون العيش في هذه المدينة.' },
      { german: 'Sprachkurse helfen neuen Bewohnern beim schnellen Einstieg.', arabic: 'دورات اللغة تساعد السكان الجدد على الاندماج السريع.' }
    ]
  },
  {
    id: 133,
    article: 'der',
    word: 'Tourist',
    pronunciation: 'در توريست',
    arabic: 'السائح',
    sentences: [
      { german: 'Der Tourist macht Fotos.', arabic: 'السائح يلتقط صوراً.' },
      { german: 'Der Tourist hat Stadtplan.', arabic: 'السائح معه خريطة المدينة.' },
      { german: 'Viele Touristen kommen.', arabic: 'كثير من السياح يأتون.' },
      { german: 'Der Tourist sucht den Weg zum historischen Zentrum.', arabic: 'السائح يبحث عن الطريق إلى المركز التاريخي.' },
      { german: 'Im Sommer besuchen viele Touristen diese schöne Küste.', arabic: 'في الصيف يزور كثير من السياح هذا الساحل الجميل.' }
    ]
  },
  {
    id: 134,
    article: 'der',
    word: 'Chef',
    pronunciation: 'در شيف',
    arabic: 'المدير',
    sentences: [
      { german: 'Der Chef kommt gleich.', arabic: 'المدير يأتي حالاً.' },
      { german: 'Mein Chef ist fair.', arabic: 'مديري عادل.' },
      { german: 'Der Chef schreibt E-Mails.', arabic: 'المدير يكتب رسائل بريد إلكتروني.' },
      { german: 'Der Chef hat heute eine wichtige Besprechung geleitet.', arabic: 'المدير أدار اليوم اجتماعاً مهماً.' },
      { german: 'Mein Chef lobt uns oft für gute Arbeit.', arabic: 'مديري يثني علينا غالباً مقابل العمل الجيد.' }
    ]
  },
  {
    id: 135,
    article: 'die',
    word: 'Chefin',
    pronunciation: 'دي شيفين',
    arabic: 'المديرة',
    sentences: [
      { german: 'Die Chefin kommt bald.', arabic: 'المديرة تأتي قريباً.' },
      { german: 'Meine Chefin ist freundlich.', arabic: 'مديرتي ودودة.' },
      { german: 'Die Chefin prüft Pläne.', arabic: 'المديرة تراجع الخطط.' },
      { german: 'Die Chefin hat unseren Vorschlag sehr gelobt.', arabic: 'المديرة أثنت كثيراً على اقتراحنا.' },
      { german: 'Meine Chefin plant das nächste Projekt für Montag.', arabic: 'مديرتي تخطط للمشروع القادم ليوم الاثنين.' }
    ]
  },
  {
    id: 136,
    article: 'der',
    word: 'Kollege',
    pronunciation: 'در كوليغه',
    arabic: 'الزميل',
    sentences: [
      { german: 'Der Kollege hilft mir.', arabic: 'الزميل يساعدني.' },
      { german: 'Mein Kollege trinkt Kaffee.', arabic: 'زميلي يشرب القهوة.' },
      { german: 'Der Kollege ist pünktlich.', arabic: 'الزميل مواظب في المواعيد.' },
      { german: 'Mein Kollege hat mir das neue Programm erklärt.', arabic: 'زميلي شرح لي البرنامج الجديد.' },
      { german: 'Wir essen mit dem Kollegen in der Pause.', arabic: 'نتناول الطعام مع الزميل في الاستراحة.' }
    ]
  },
  {
    id: 137,
    article: 'die',
    word: 'Kollegin',
    pronunciation: 'دي كوليغين',
    arabic: 'الزميلة',
    sentences: [
      { german: 'Die Kollegin hilft mir.', arabic: 'الزميلة تساعدني.' },
      { german: 'Meine Kollegin ist nett.', arabic: 'زميلتي لطيفة.' },
      { german: 'Die Kollegin telefoniert gerade.', arabic: 'الزميلة تتحدث هاتفياً الآن.' },
      { german: 'Meine Kollegin hat mir heute Morgen geholfen.', arabic: 'زميلتي ساعدتني هذا الصباح.' },
      { german: 'Die Kollegin arbeitet im selben Büro wie ich.', arabic: 'الزميلة تعمل في نفس المكتب مثلي.' }
    ]
  },
  {
    id: 138,
    article: 'der',
    word: 'Mitarbeiter',
    pronunciation: 'در ميتأربايتر',
    arabic: 'الموظف',
    sentences: [
      { german: 'Der Mitarbeiter arbeitet konzentriert.', arabic: 'الموظف يعمل بتركيز.' },
      { german: 'Der Mitarbeiter ist hilfsbereit.', arabic: 'الموظف متعاون.' },
      { german: 'Er kommt pünktlich.', arabic: 'هو يأتي في الموعد.' },
      { german: 'Der Mitarbeiter hat uns am Empfang freundlich geholfen.', arabic: 'الموظف ساعدنا في الاستقبال بلطف.' },
      { german: 'Alle Mitarbeiter nehmen am Training am Freitag teil.', arabic: 'جميع الموظفين يشاركون في التدريب يوم الجمعة.' }
    ]
  },
  {
    id: 139,
    article: 'der',
    word: 'Lehrer',
    pronunciation: 'در ليرر',
    arabic: 'المعلم',
    sentences: [
      { german: 'Der Lehrer erklärt gut.', arabic: 'المعلم يشرح جيداً.' },
      { german: 'Unser Lehrer ist geduldig.', arabic: 'معلمنا صبور.' },
      { german: 'Der Lehrer schreibt an.', arabic: 'المعلم يكتب على السبورة.' },
      { german: 'Der Lehrer gibt uns für morgen eine leichte Übung auf.', arabic: 'المعلم يعطينا لغدٍ تدريباً سهلاً.' },
      { german: 'Unser Lehrer beantwortet jede Frage sehr klar.', arabic: 'معلمنا يجيب عن كل سؤال بوضوح تام.' }
    ]
  },
  {
    id: 140,
    article: 'die',
    word: 'Lehrerin',
    pronunciation: 'دي ليررين',
    arabic: 'المدرسة',
    sentences: [
      { german: 'Die Lehrerin erklärt geduldig.', arabic: 'المدرسة تشرح بصبر.' },
      { german: 'Unsere Lehrerin ist nett.', arabic: 'مدرستنا لطيفة.' },
      { german: 'Die Lehrerin korrigiert die Texte.', arabic: 'المدرسة تصحح النصوص.' },
      { german: 'Die Lehrerin gibt uns gute Tipps für das Lernen.', arabic: 'المدرسة تعطينا نصائح جيدة للتعلم.' },
      { german: 'Meine Lehrerin hat mir heute geholfen.', arabic: 'مدرستي ساعدتني اليوم.' }
    ]
  },
  {
    id: 141,
    article: 'der',
    word: 'Schüler',
    pronunciation: 'در شولر',
    arabic: 'التلميذ',
    sentences: [
      { german: 'Der Schüler lernt fleißig.', arabic: 'التلميذ يتعلم بجد.' },
      { german: 'Der Schüler hat ein Heft.', arabic: 'التلميذ لديه دفتر.' },
      { german: 'Der Schüler hört zu.', arabic: 'التلميذ يستمع.' },
      { german: 'Der Schüler macht jeden Tag seine Hausaufgaben.', arabic: 'التلميذ يحل واجباته المنزلية كل يوم.' },
      { german: 'Ein neuer Schüler sitzt heute in der ersten Reihe.', arabic: 'تلميذ جديد يجلس اليوم في الصف الأول.' }
    ]
  },
  {
    id: 142,
    article: 'der',
    word: 'Mitschüler',
    pronunciation: 'در ميتشولر',
    arabic: 'زميل الدراسة',
    sentences: [
      { german: 'Der Mitschüler hilft mir.', arabic: 'زميل الدراسة يساعدني.' },
      { german: 'Mein Mitschüler ist nett.', arabic: 'زميل دراستي لطيف.' },
      { german: 'Wir lernen zusammen.', arabic: 'نحن نذاكر معاً.' },
      { german: 'Mein Mitschüler erklärt mir immer die Matheaufgaben.', arabic: 'زميل دراستي يشرح لي دائماً مسائل الرياضيات.' },
      { german: 'Nach der Schule gehen wir mit dem Mitschüler nach Hause.', arabic: 'بعد المدرسة نذهب مع زميل الدراسة إلى المنزل.' }
    ]
  },
  {
    id: 143,
    article: 'der',
    word: 'Student',
    pronunciation: 'در شتودنت',
    arabic: 'الطالب',
    sentences: [
      { german: 'Der Student lernt für die Prüfung.', arabic: 'الطالب يذاكر للامتحان.' },
      { german: 'Der Student wohnt im Wohnheim.', arabic: 'الطالب يسكن في السكن الجامعي.' },
      { german: 'Er ist Student.', arabic: 'هو طالب جامعي.' },
      { german: 'Der Student schreibt eine Arbeit in der Bibliothek.', arabic: 'الطالب يكتب بحثاً في المكتبة.' },
      { german: 'Ein Student hat mir den Weg gezeigt.', arabic: 'طالب جامعي أراني الطريق.' }
    ]
  },
  {
    id: 144,
    article: 'die',
    word: 'Studentin',
    pronunciation: 'دي شتودنتين',
    arabic: 'الطالبة',
    sentences: [
      { german: 'Die Studentin spricht gut Deutsch.', arabic: 'الطالبة تتحدث الألمانية جيداً.' },
      { german: 'Meine Studentin ist fleißig.', arabic: 'طالبتي مجتهدة.' },
      { german: 'Die Studentin hat heute ein Seminar.', arabic: 'الطالبة لديها اليوم حلقة دراسية.' },
      { german: 'Die Studentin arbeitet neben dem Studium.', arabic: 'الطالبة تعمل بجانب الدراسة.' },
      { german: 'Wir treffen die Studentin in der Mensa.', arabic: 'نقابل الطالبة في مطعم الجامعة.' }
    ]
  },
  {
    id: 145,
    article: 'der',
    word: 'Arzt',
    pronunciation: 'در آرتست',
    arabic: 'الطبيب',
    sentences: [
      { german: 'Der Arzt hilft Patienten.', arabic: 'الطبيب يساعد المرضى.' },
      { german: 'Der Arzt ist freundlich.', arabic: 'الطبيب ودود.' },
      { german: 'Ich gehe zum Arzt.', arabic: 'أذهب إلى الطبيب.' },
      { german: 'Der Arzt hat mir ein Rezept für die Apotheke gegeben.', arabic: 'الطبيب أعطاني وصفة طبية للصيدلية.' },
      { german: 'Unser Arzt erklärt die Behandlung sehr ruhig.', arabic: 'طبيبنا يشرح العلاج بهدوء شديد.' }
    ]
  },
  {
    id: 146,
    article: 'die',
    word: 'Ärztin',
    pronunciation: 'دي إيرتستين',
    arabic: 'الدكتورة',
    sentences: [
      { german: 'Die Ärztin untersucht den Patienten.', arabic: 'الدكتورة تفحص المريض.' },
      { german: 'Die Ärztin ist freundlich.', arabic: 'الدكتورة ودودة.' },
      { german: 'Ich habe einen Termin bei der Ärztin.', arabic: 'لدي موعد عند الدكتورة.' },
      { german: 'Die Ärztin erklärt alles sehr klar und ruhig.', arabic: 'الدكتورة تشرح كل شيء بوضوح وهدوء شديد.' },
      { german: 'Unsere Ärztin arbeitet in der Klinik.', arabic: 'دكتورتنا تعمل في العيادة.' }
    ]
  },
  {
    id: 147,
    article: 'die',
    word: 'Hebamme',
    pronunciation: 'دي هيبامه',
    arabic: 'الداية / القابلة',
    sentences: [
      { german: 'Die Hebamme hilft uns.', arabic: 'القابلة تساعدنا.' },
      { german: 'Sie ist erfahren.', arabic: 'هي ذات خبرة.' },
      { german: 'Sie kommt vorbei.', arabic: 'هي تمر لزيارتنا.' },
      { german: 'Die Hebamme hat uns nach der Geburt viele Tipps gegeben.', arabic: 'القابلة أعطتنا نصائح كثيرة بعد الولادة.' },
      { german: 'Die Hebamme besucht die Familie regelmäßig zu Hause.', arabic: 'القابلة تزور العائلة بانتظام في المنزل.' }
    ]
  },
  {
    id: 148,
    article: 'der',
    word: 'Babysitter',
    pronunciation: 'در بيبيزيتر',
    arabic: 'جليس الأطفال',
    sentences: [
      { german: 'Der Babysitter kommt bald.', arabic: 'جليس الأطفال يأتي قريباً.' },
      { german: 'Er ist zuverlässig.', arabic: 'هو موثوق.' },
      { german: 'Die Kinder spielen.', arabic: 'الأطفال يلعبون.' },
      { german: 'Der Babysitter passt heute Abend auf die Kinder auf.', arabic: 'جليس الأطفال يعتني مساء اليوم بالأطفال.' },
      { german: 'Wir haben einen guten Babysitter für Freitag gefunden.', arabic: 'وجدنا جليس أطفال جيداً ليوم الجمعة.' }
    ]
  },
  {
    id: 149,
    article: 'der',
    word: 'Polizist',
    pronunciation: 'در بوليتسيست',
    arabic: 'الشرطي',
    sentences: [
      { german: 'Der Polizist hilft uns.', arabic: 'الشرطي يساعدنا.' },
      { german: 'Der Polizist steht dort.', arabic: 'الشرطي يقف هناك.' },
      { german: 'Der Polizist ist aufmerksam.', arabic: 'الشرطي منتبه.' },
      { german: 'Der Polizist regelt den Verkehr an der Kreuzung.', arabic: 'الشرطي ينظم حركة المرور عند التقاطع.' },
      { german: 'Ein Polizist hat dem Kind über die Straße geholfen.', arabic: 'شرطي ساعد الطفل على عبور الشارع.' }
    ]
  },
  {
    id: 150,
    article: 'der',
    word: 'Verkäufer',
    pronunciation: 'در فركاوفر',
    arabic: 'البائع',
    sentences: [
      { german: 'Der Verkäufer berät gern.', arabic: 'البائع يقدم المشورة بسرور.' },
      { german: 'Der Verkäufer ist nett.', arabic: 'البائع لطيف.' },
      { german: 'Der Verkäufer zeigt Schuhe.', arabic: 'البائع يعرض أحذية.' },
      { german: 'Der Verkäufer hat mir die richtige Größe gezeigt.', arabic: 'البائع أراني المقاس المناسب.' },
      { german: 'Ein freundlicher Verkäufer hilft uns im Geschäft.', arabic: 'بائع لطيف يساعدنا في المتجر.' }
    ]
  },
  {
    id: 151,
    article: 'der',
    word: 'Kunde',
    pronunciation: 'در كونده',
    arabic: 'العميل',
    sentences: [
      { german: 'Der Kunde bezahlt bar.', arabic: 'العميل يدفع نقداً.' },
      { german: 'Der Kunde hat Fragen.', arabic: 'العميل لديه أسئلة.' },
      { german: 'Der Kunde wartet kurz.', arabic: 'العميل ينتظر قليلاً.' },
      { german: 'Der Kunde möchte das Produkt heute umtauschen.', arabic: 'العميل يرغب في استبدال المنتج اليوم.' },
      { german: 'Jeder Kunde bekommt bei uns eine freundliche Beratung.', arabic: 'كل عميل يحصل لدينا على استشارة ودودة.' }
    ]
  },
  {
    id: 152,
    article: 'das',
    word: 'Vorbild',
    pronunciation: 'داس فوربيلت',
    arabic: 'القدوة',
    sentences: [
      { german: 'Er ist Vorbild.', arabic: 'هو قدوة.' },
      { german: 'Das Vorbild hilft.', arabic: 'القدوة تساعد.' },
      { german: 'Sie ist toll.', arabic: 'هي رائعة.' },
      { german: 'Für viele jüngere Kollegen ist sie ein großes Vorbild.', arabic: 'بالنسبة لكثير من الزملاء الأصغر سناً هي قدوة كبيرة.' },
      { german: 'Ein gutes Vorbild motiviert andere durch Taten.', arabic: 'القدوة الحسنة تحفز الآخرين بالأفعال.' }
    ]
  },
  {
    id: 153,
    article: 'der',
    word: 'Held',
    pronunciation: 'در هيلت',
    arabic: 'البطل',
    sentences: [
      { german: 'Der Held hilft anderen.', arabic: 'البطل يساعد الآخرين.' },
      { german: 'Er ist mutig.', arabic: 'هو شجاع.' },
      { german: 'Die Kinder jubeln.', arabic: 'الأطفال يهتفون.' },
      { german: 'Für die Kinder ist der Feuerwehrmann ein echter Held.', arabic: 'بالنسبة للأطفال رجل الإطفاء بطل حقيقي.' },
      { german: 'In der Geschichte gibt es einen mutigen Helden.', arabic: 'في القصة يوجد بطل شجاع.' }
    ]
  },
  {
    id: 154,
    article: 'die',
    word: 'Heldin',
    pronunciation: 'دي هيلدين',
    arabic: 'البطلة',
    sentences: [
      { german: 'Sie ist Heldin.', arabic: 'هي بطلة.' },
      { german: 'Die Heldin ist stark.', arabic: 'البطلة قوية.' },
      { german: 'Das Buch gefällt.', arabic: 'الكتاب يعجبني.' },
      { german: 'Die Heldin im Buch löst jedes Rätsel klug.', arabic: 'البطلة في الكتاب تحل كل لغز بذكاء.' },
      { german: 'Viele bewundern sie als mutige Heldin des Alltags.', arabic: 'كثيرون يعجبون بها كبطلة شجاعة في الحياة اليومية.' }
    ]
  },
  {
    id: 155,
    article: 'der',
    word: 'Star',
    pronunciation: 'در شتار',
    arabic: 'النجم',
    sentences: [
      { german: 'Der Star singt live.', arabic: 'النجم يغني مباشرة.' },
      { german: 'Viele Fans warten.', arabic: 'كثير من المعجبين ينتظرون.' },
      { german: 'Das Konzert beginnt.', arabic: 'الحفل يبدأ.' },
      { german: 'Der Star gibt heute Abend ein großes Konzert in der Halle.', arabic: 'النجم يحيي مساء اليوم حفلاً كبيراً في القاعة.' },
      { german: 'Nach dem Auftritt unterschreibt der Star viele Autogramme.', arabic: 'بعد العرض يوقّع النجم تواقيع كثيرة.' }
    ]
  },
  {
    id: 156,
    article: 'der',
    word: 'Fan',
    pronunciation: 'در فان',
    arabic: 'المعجب',
    sentences: [
      { german: 'Der Fan jubelt laut.', arabic: 'المعجب يهتف بصوت عالٍ.' },
      { german: 'Er ist Fan.', arabic: 'هو مشجع / معجب.' },
      { german: 'Die Fans singen.', arabic: 'المشجعون يغنون.' },
      { german: 'Als großer Fan besucht er jedes Heimspiel der Mannschaft.', arabic: 'كمشجع كبير يحضر كل مباراة على أرض الفريق.' },
      { german: 'Viele Fans tragen heute das Trikot ihres Vereins.', arabic: 'كثير من المشجعين يرتدون اليوم قميص ناديهم.' }
    ]
  },
  {
    id: 157,
    article: 'der',
    word: 'Name',
    pronunciation: 'در نامه',
    arabic: 'الاسم',
    sentences: [
      { german: 'Wie ist Name?', arabic: 'ما هو الاسم؟' },
      { german: 'Mein Name ist Omar.', arabic: 'اسمي عمر.' },
      { german: 'Der Name klingt schön.', arabic: 'الاسم يبدو جميلاً.' },
      { german: 'Bitte schreiben Sie Ihren Namen deutlich auf das Blatt.', arabic: 'يرجى كتابة اسمكم بوضوح على الورقة.' },
      { german: 'Ich habe den Namen des Buches leider vergessen.', arabic: 'لقد نسيت اسم الكتاب للأسف.' }
    ]
  },
  {
    id: 158,
    article: 'der',
    word: 'Vorname',
    pronunciation: 'در فورنامه',
    arabic: 'الاسم الأول',
    sentences: [
      { german: 'Mein Vorname ist Sara.', arabic: 'اسمي الأول سارة.' },
      { german: 'Der Vorname ist kurz.', arabic: 'الاسم الأول قصير.' },
      { german: 'Wie lautet Vorname?', arabic: 'ما هو الاسم الأول؟' },
      { german: 'Im Formular steht zuerst der Vorname und dann der Nachname.', arabic: 'في الاستمارة يُكتب أولاً الاسم الأول ثم اسم العائلة.' },
      { german: 'Viele rufen mich hier beim Vornamen.', arabic: 'كثيرون ينادونني هنا بالاسم الأول.' }
    ]
  },
  {
    id: 159,
    article: 'der',
    word: 'Nachname',
    pronunciation: 'در ناخنامه',
    arabic: 'اسم العائلة',
    sentences: [
      { german: 'Mein Nachname ist Hassan.', arabic: 'اسم عائلتي حسن.' },
      { german: 'Der Nachname ist bekannt.', arabic: 'اسم العائلة معروف.' },
      { german: 'Buchstabieren Sie Nachname.', arabic: 'تهجّوا اسم العائلة.' },
      { german: 'Können Sie mir bitte Ihren Nachnamen buchstabieren?', arabic: 'هل يمكنكم فضلاً تهجئة اسم عائلتكم لي؟' },
      { german: 'Unser Nachname steht an der Klingel.', arabic: 'اسم عائلتنا مكتوب على الجرس.' }
    ]
  },
  {
    id: 160,
    article: 'der',
    word: 'Familienname',
    pronunciation: 'در فاميليننامه',
    arabic: 'اسم العائلة',
    sentences: [
      { german: 'Der Familienname steht dort.', arabic: 'اسم العائلة مكتوب هناك.' },
      { german: 'Unser Name ist kurz.', arabic: 'اسمنا قصير.' },
      { german: 'Bitte richtig schreiben.', arabic: 'يرجى الكتابة بشكل صحيح.' },
      { german: 'Der Familienname wird im Ausweis zuerst genannt.', arabic: 'اسم العائلة يُذكر أولاً في البطاقة الشخصية.' },
      { german: 'Können Sie Ihren Familiennamen bitte wiederholen?', arabic: 'هل يمكنكم تكرار اسم عائلتكم فضلاً؟' }
    ]
  },
  {
    id: 161,
    article: 'der',
    word: 'Spitzname',
    pronunciation: 'در شبيتسنامه',
    arabic: 'اللقب',
    sentences: [
      { german: 'Er hat Spitznamen.', arabic: 'لديه لقب.' },
      { german: 'Der Spitzname ist lustig.', arabic: 'اللقب مضحك.' },
      { german: 'Alle nennen ihn.', arabic: 'الجميع ينادونه.' },
      { german: 'Mein Spitzname aus der Schulzeit gefällt mir immer noch.', arabic: 'لقبي من أيام المدرسة لا يزال يعجبني.' },
      { german: 'Seine Freunde geben ihm oft einen netten Spitznamen.', arabic: 'أصدقاؤه يعطونه غالباً لقباً لطيفاً.' }
    ]
  },
  {
    id: 162,
    article: 'die',
    word: 'Adresse',
    pronunciation: 'دي أدريسه',
    arabic: 'العنوان',
    sentences: [
      { german: 'Wie ist Adresse?', arabic: 'ما هو العنوان؟' },
      { german: 'Ich schreibe Adresse.', arabic: 'أنا أكتب العنوان.' },
      { german: 'Die Adresse ist neu.', arabic: 'العنوان جديد.' },
      { german: 'Bitte schicken Sie mir Ihre aktuelle Adresse per E-Mail.', arabic: 'يرجى إرسال عنوانكم الحالي لي عبر البريد الإلكتروني.' },
      { german: 'Wir haben die neue Adresse schon im Telefon gespeichert.', arabic: 'لقد حفظنا العنوان الجديد بالفعل في الهاتف.' }
    ]
  },
  {
    id: 163,
    article: 'die',
    word: 'E-Mail-Adresse',
    pronunciation: 'دي إيميل أدريسه',
    arabic: 'عنوان البريد الإلكتروني',
    sentences: [
      { german: 'Wie ist deine E-Mail-Adresse?', arabic: 'ما عنوان بريدك الإلكتروني؟' },
      { german: 'Ich schicke dir eine E-Mail.', arabic: 'سأرسل لك بريداً إلكترونياً.' },
      { german: 'Die E-Mail-Adresse ist richtig.', arabic: 'عنوان البريد الإلكتروني صحيح.' },
      { german: 'Bitte geben Sie Ihre E-Mail-Adresse für die Bestätigung an.', arabic: 'يرجى إدخال عنوان بريدكم الإلكتروني للتأكيد.' },
      { german: 'Ich habe ihre E-Mail-Adresse gespeichert.', arabic: 'لقد حفظت عنوان بريدها الإلكتروني.' }
    ]
  },
  {
    id: 164,
    article: 'die',
    word: 'Telefonnummer',
    pronunciation: 'دي تيليفوننومر',
    arabic: 'رقم التليفون',
    sentences: [
      { german: 'Wie ist deine Telefonnummer?', arabic: 'ما رقم تليفونك؟' },
      { german: 'Ich habe seine Telefonnummer.', arabic: 'لديّ رقم تليفونه.' },
      { german: 'Die Telefonnummer ist neu.', arabic: 'رقم التليفون جديد.' },
      { german: 'Bitte schreiben Sie Ihre Telefonnummer auf das Formular.', arabic: 'يرجى كتابة رقم تليفونكم على الاستمارة.' },
      { german: 'Ich rufe dich unter dieser Telefonnummer an.', arabic: 'سأتصل بك على رقم التليفون هذا.' }
    ]
  },
  {
    id: 165,
    article: 'die',
    word: 'Nationalität',
    pronunciation: 'دي ناتسيوناليتيت',
    arabic: 'الجنسية',
    sentences: [
      { german: 'Welche Nationalität haben Sie?', arabic: 'ما هي جنسيتكم؟' },
      { german: 'Die Nationalität steht dort.', arabic: 'الجنسية مكتوبة هناك.' },
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Im Kurs sind Menschen mit verschiedener Nationalität.', arabic: 'في الدورة يوجد أشخاص من جنسيات مختلفة.' },
      { german: 'Für die Anmeldung brauchen wir auch die Nationalität.', arabic: 'للتسجيل نحتاج أيضاً إلى الجنسية.' }
    ]
  },
  {
    id: 166,
    article: 'das',
    word: 'Geschlecht',
    pronunciation: 'داس غيشليشت',
    arabic: 'الجنس (ذكر/أنثى)',
    sentences: [
      { german: 'Das Geschlecht steht oben.', arabic: 'الجنس مكتوب في الأعلى.' },
      { german: 'Bitte Feld ausfüllen.', arabic: 'يرجى تعبئة الحقل.' },
      { german: 'Das ist klar.', arabic: 'هذا واضح.' },
      { german: 'Auf vielen Formularen gibt es ein Feld für das Geschlecht.', arabic: 'في استمارات كثيرة يوجد حقل للجنس.' },
      { german: 'Bei der Statistik wird das Geschlecht erfasst.', arabic: 'في الإحصاء يتم تسجيل الجنس.' }
    ]
  },
  {
    id: 167,
    article: 'der',
    word: 'Familienstand',
    pronunciation: 'در فاميلينشتانت',
    arabic: 'الحالة الاجتماعية',
    sentences: [
      { german: 'Der Familienstand fehlt noch.', arabic: 'الحالة الاجتماعية لا تزال ناقصة.' },
      { german: 'Bitte hier eintragen.', arabic: 'يرجى التسجيل هنا.' },
      { german: 'Das ist einfach.', arabic: 'هذا سهل.' },
      { german: 'Auf dem Formular fragt man nach dem Familienstand.', arabic: 'في الاستمارة يُسأل عن الحالة الاجتماعية.' },
      { german: 'Bei einer Änderung geben wir den Familienstand an.', arabic: 'عند حدوث تغيير نذكر الحالة الاجتماعية.' }
    ]
  },
  {
    id: 168,
    article: 'das',
    word: 'Alter',
    pronunciation: 'داس ألتر',
    arabic: 'العمر',
    sentences: [
      { german: 'Wie hoch ist Alter?', arabic: 'كم يبلغ العمر؟' },
      { german: 'Das Alter spielt Rolle.', arabic: 'العمر يلعب دوراً.' },
      { german: 'Sein Alter passt.', arabic: 'عمره مناسب.' },
      { german: 'In jedem Alter kann man eine neue Sprache lernen.', arabic: 'في أي عمر يمكن للمرء تعلم لغة جديدة.' },
      { german: 'Im Formular müssen wir unser Alter angeben.', arabic: 'في الاستمارة يجب أن نذكر عمرنا.' }
    ]
  },
  {
    id: 169,
    article: 'die',
    word: 'Herkunft',
    pronunciation: 'دي هيركونفت',
    arabic: 'الأصل',
    sentences: [
      { german: 'Die Herkunft ist interessant.', arabic: 'الأصل مثير للاهتمام.' },
      { german: 'Jeder hat Herkunft.', arabic: 'كل شخص له أصل.' },
      { german: 'Wir respektieren alle.', arabic: 'نحن نحترم الجميع.' },
      { german: 'In unserem Team treffen Menschen unterschiedlicher Herkunft zusammen.', arabic: 'في فريقنا يلتقي أشخاص من أصول مختلفة.' },
      { german: 'Unabhängig von der Herkunft behandeln wir alle fair.', arabic: 'بغض النظر عن الأصل نعامل الجميع بإنصاف.' }
    ]
  },
  {
    id: 170,
    article: 'die',
    word: 'Heimat',
    pronunciation: 'دي هايمات',
    arabic: 'الوطن',
    sentences: [
      { german: 'Die Heimat bleibt wichtig.', arabic: 'الوطن يبقى مهماً.' },
      { german: 'Ich denke gern.', arabic: 'أنا أفكر بسرور.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Für viele Menschen bedeutet Heimat Familie und Sicherheit.', arabic: 'بالنسبة لكثير من الناس يعني الوطن العائلة والأمان.' },
      { german: 'In den Ferien reisen wir manchmal in die Heimat.', arabic: 'في الإجازات نسافر أحياناً إلى الوطن.' }
    ]
  },
  {
    id: 171,
    article: 'die',
    word: 'Heimatstadt',
    pronunciation: 'دي هايماتشتات',
    arabic: 'مسقط الرأس / مدينة الموطن',
    sentences: [
      { german: 'Meine Heimatstadt ist klein.', arabic: 'مسقط رأسي صغير.' },
      { german: 'Ich besuche oft meine Heimatstadt.', arabic: 'أزور مسقط رأسي غالباً.' },
      { german: 'Die Heimatstadt liegt am Fluss.', arabic: 'مدينة الموطن تقع على النهر.' },
      { german: 'In meiner Heimatstadt wohnen noch viele Verwandte.', arabic: 'في مسقط رأسي لا يزال يسكن أقارب كثيرون.' },
      { german: 'Ich habe schöne Erinnerungen an meine Heimatstadt.', arabic: 'لديّ ذكريات جميلة عن مسقط رأسي.' }
    ]
  },
  {
    id: 172,
    article: 'das',
    word: 'Zuhause',
    pronunciation: 'داس تسوهاوزه',
    arabic: 'البيت (الموطن)',
    sentences: [
      { german: 'Zu Hause ist ruhig.', arabic: 'في البيت الجو هادئ.' },
      { german: 'Ich bin gern.', arabic: 'أنا أحب أن أكون.' },
      { german: 'Wir kommen heim.', arabic: 'نحن نعود إلى البيت.' },
      { german: 'Nach einem langen Arbeitstag freue ich mich auf mein Zuhause.', arabic: 'بعد يوم عمل طويل أفرح بعودتي إلى بيتي.' },
      { german: 'Zu Hause fühlen wir uns immer sicher und wohl.', arabic: 'في البيت نشعر دائماً بالأمان والارتياح.' }
    ]
  },
  {
    id: 173,
    article: 'der',
    word: 'Haushalt',
    pronunciation: 'در هاوسهالت',
    arabic: 'الأسرة / شؤون البيت',
    sentences: [
      { german: 'Wir teilen uns den Haushalt.', arabic: 'نتقاسم شؤون البيت.' },
      { german: 'Der Haushalt macht viel Arbeit.', arabic: 'شؤون البيت تتطلب عملاً كثيراً.' },
      { german: 'Er hilft im Haushalt.', arabic: 'هو يساعد في شؤون البيت.' },
      { german: 'Am Samstag machen wir zusammen den Haushalt.', arabic: 'يوم السبت نقوم معاً بأعمال البيت.' },
      { german: 'Jeder hilft ein wenig im Haushalt.', arabic: 'كل شخص يساعد قليلاً في شؤون البيت.' }
    ]
  },
  {
    id: 174,
    article: 'die',
    word: 'Gemeinschaft',
    pronunciation: 'دي غيماينشافت',
    arabic: 'الجماعة',
    sentences: [
      { german: 'Die Gemeinschaft hilft uns.', arabic: 'الجماعة تساعدنا.' },
      { german: 'Wir halten zusammen.', arabic: 'نحن متماسكون.' },
      { german: 'Das ist stark.', arabic: 'هذا قوي.' },
      { german: 'In einer starken Gemeinschaft fühlt sich niemand allein.', arabic: 'في جماعة قوية لا يشعر أحد بالوحدة.' },
      { german: 'Die Gemeinschaft organisiert jedes Jahr ein Sommerfest.', arabic: 'الجماعة تنظم كل عام حفلاً صيفياً.' }
    ]
  },
  {
    id: 175,
    article: 'die',
    word: 'Gesellschaft',
    pronunciation: 'دي غيزيلشافت',
    arabic: 'المجتمع',
    sentences: [
      { german: 'Die Gesellschaft verändert sich.', arabic: 'المجتمع يتغير.' },
      { german: 'Wir leben zusammen.', arabic: 'نحن نعيش معاً.' },
      { german: 'Die Gesellschaft braucht Hilfe.', arabic: 'المجتمع يحتاج إلى المساعدة.' },
      { german: 'Ehrenamtliche Arbeit ist wichtig für unsere Gesellschaft.', arabic: 'العمل التطوعي مهم لمجتمعنا.' },
      { german: 'In einer offenen Gesellschaft respektieren sich alle.', arabic: 'في المجتمع المنفتح يحترم الجميع بعضهم.' }
    ]
  },
  {
    id: 176,
    article: 'die',
    word: 'Gruppe',
    pronunciation: 'دي غروبه',
    arabic: 'المجموعة',
    sentences: [
      { german: 'Die Gruppe lernt zusammen.', arabic: 'المجموعة تتعلم معاً.' },
      { german: 'Die Gruppe ist klein.', arabic: 'المجموعة صغيرة.' },
      { german: 'Unsere Gruppe wartet.', arabic: 'مجموعتنا تنتظر.' },
      { german: 'Unsere Gruppe trifft sich jeden Mittwoch im Kursraum.', arabic: 'مجموعتنا تلتقي كل يوم أربعاء في قاعة الدورة.' },
      { german: 'In der Gruppe können alle gut Deutsch üben.', arabic: 'في المجموعة يمكن للجميع التدرب جيداً على الألمانية.' }
    ]
  },
  {
    id: 177,
    article: 'die',
    word: 'Generation',
    pronunciation: 'دي غينيراتسيون',
    arabic: 'الجيل',
    sentences: [
      { german: 'Jede Generation lernt anders.', arabic: 'كل جيل يتعلم بشكل مختلف.' },
      { german: 'Die junge Generation hilft.', arabic: 'الجيل الشاب يساعد.' },
      { german: 'Das ist Generation.', arabic: 'هذا جيل.' },
      { german: 'Die nächste Generation wächst mit moderner Technik auf.', arabic: 'الجيل القادم ينشأ مع التقنية الحديثة.' },
      { german: 'Zwischen den Generationen gibt es oft spannende Gespräche.', arabic: 'بين الأجيال توجد غالباً حوارات شيقة.' }
    ]
  },
  {
    id: 178,
    article: 'die',
    word: 'Vorfahren',
    pronunciation: 'دي فورفارن',
    arabic: 'الأسلاف',
    sentences: [
      { german: 'Unsere Vorfahren lebten hier.', arabic: 'أجدادنا عاشوا هنا.' },
      { german: 'Das ist interessant.', arabic: 'هذا مثير للاهتمام.' },
      { german: 'Wir erinnern uns.', arabic: 'نحن نتذكر.' },
      { german: 'Wir haben alte Dokumente über unsere Vorfahren gefunden.', arabic: 'وجدنا وثائق قديمة عن أسلافنا.' },
      { german: 'Viele Geschichten handeln vom Leben unserer Vorfahren.', arabic: 'قصص كثيرة تتحدث عن حياة أسلافنا.' }
    ]
  },
  {
    id: 179,
    article: 'die',
    word: 'Nachkommen',
    pronunciation: 'دي ناخكومن',
    arabic: 'الذرية',
    sentences: [
      { german: 'Die Nachkommen lernen viel.', arabic: 'الأحفاد / الذرية يتعلمون كثيراً.' },
      { german: 'Die Familie wächst.', arabic: 'العائلة تكبر.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Unsere Nachkommen sollen eine gute Zukunft haben.', arabic: 'يجب أن يكون لذريتنا مستقبل جيد.' },
      { german: 'Die Nachkommen bewahren die alten Traditionen.', arabic: 'الذرية تحافظ على التقاليد القديمة.' }
    ]
  },
  {
    id: 180,
    article: 'die',
    word: 'Geburt',
    pronunciation: 'دي غيبورت',
    arabic: 'الولادة',
    sentences: [
      { german: 'Die Geburt war pünktlich.', arabic: 'الولادة كانت في موعدها.' },
      { german: 'Alle freuen sich.', arabic: 'الجميع يفرحون.' },
      { german: 'Die Geburt ist bald.', arabic: 'الولادة قريبة.' },
      { german: 'Nach der Geburt des Babys hat die Familie viel Besuch.', arabic: 'بعد ولادة الرضيع تستقبل العائلة زيارات كثيرة.' },
      { german: 'Die Geburt fand im Krankenhaus ohne Probleme statt.', arabic: 'الولادة تمت في المستشفى دون مشاكل.' }
    ]
  },
  {
    id: 181,
    article: 'der',
    word: 'Geburtstag',
    pronunciation: 'در غيبورتستاغ',
    arabic: 'عيد الميلاد',
    sentences: [
      { german: 'Heute ist mein Geburtstag.', arabic: 'اليوم عيد ميلادي.' },
      { german: 'Alles Gute zum Geburtstag!', arabic: 'كل عام وأنت بخير بمناسبة عيد الميلاد!' },
      { german: 'Der Geburtstag ist morgen.', arabic: 'عيد الميلاد غداً.' },
      { german: 'Zum Geburtstag bekomme ich ein Buch und Blumen.', arabic: 'في عيد الميلاد أحصل على كتاب وأزهار.' },
      { german: 'Wir feiern den Geburtstag am Abend mit Freunden.', arabic: 'نحتفل بعيد الميلاد في المساء مع الأصدقاء.' }
    ]
  },
  {
    id: 182,
    article: 'das',
    word: 'Leben',
    pronunciation: 'داس ليبن',
    arabic: 'الحياة',
    sentences: [
      { german: 'Das Leben ist schön.', arabic: 'الحياة جميلة.' },
      { german: 'Das Leben geht weiter.', arabic: 'الحياة تستمر.' },
      { german: 'Ich liebe Leben.', arabic: 'أنا أحب الحياة.' },
      { german: 'Ein gesundes Leben braucht Bewegung und gute Ernährung.', arabic: 'الحياة الصحية تحتاج إلى الحركة والتغذية الجيدة.' },
      { german: 'Das Leben in der Stadt ist oft sehr lebendig.', arabic: 'الحياة في المدينة تكون غالباً حيوية جداً.' }
    ]
  },
  {
    id: 183,
    article: 'der',
    word: 'Tod',
    pronunciation: 'در توت',
    arabic: 'الموت',
    sentences: [
      { german: 'Der Tod gehört dazu.', arabic: 'الموت جزء من ذلك.' },
      { german: 'Wir trauern still.', arabic: 'نحن نحزن بصمت.' },
      { german: 'Das ist traurig.', arabic: 'هذا محزن.' },
      { german: 'Nach dem Tod des Großvaters blieb die Erinnerung lebendig.', arabic: 'بعد وفاة الجد بقيت الذكرى حية.' },
      { german: 'In solchen Momenten halten die Menschen zusammen.', arabic: 'في مثل هذه اللحظات يتكاتف الناس.' }
    ]
  },
  {
    id: 184,
    article: 'das',
    word: 'Familienfest',
    pronunciation: 'داس فاميلينفيست',
    arabic: 'حفلة عائلية',
    sentences: [
      { german: 'Das Familienfest ist morgen.', arabic: 'الحفلة العائلية غداً.' },
      { german: 'Alle freuen sich.', arabic: 'الجميع يفرحون.' },
      { german: 'Es gibt Kuchen.', arabic: 'يوجد كعك.' },
      { german: 'Beim Familienfest treffen sich alle Generationen gemeinsam.', arabic: 'في الحفلة العائلية تلتقي جميع الأجيال معاً.' },
      { german: 'Wir planen das Familienfest für den nächsten Monat.', arabic: 'نخطط للحفلة العائلية للشهر القادم.' }
    ]
  },
  {
    id: 185,
    article: 'das',
    word: 'Familienessen',
    pronunciation: 'داس فاميلينإيسن',
    arabic: 'وجبة عائلية',
    sentences: [
      { german: 'Das Familienessen schmeckt gut.', arabic: 'الوجبة العائلية لذيذة.' },
      { german: 'Wir essen zusammen.', arabic: 'نحن نأكل معاً.' },
      { german: 'Es ist gemütlich.', arabic: 'الأجواء مريحة.' },
      { german: 'Am Freitag haben wir ein großes Familienessen vorbereitet.', arabic: 'يوم الجمعة أعددنا وجبة عائلية كبيرة.' },
      { german: 'Beim Familienessen sprechen wir über die vergangene Woche.', arabic: 'أثناء الوجبة العائلية نتحدث عن الأسبوع الماضي.' }
    ]
  },
  {
    id: 186,
    article: 'das',
    word: 'Familienfoto',
    pronunciation: 'داس فاميلينفوتو',
    arabic: 'صورة العائلة',
    sentences: [
      { german: 'Das Familienfoto ist schön.', arabic: 'صورة العائلة جميلة.' },
      { german: 'Wir machen Foto.', arabic: 'نحن نلتقط صورة.' },
      { german: 'Alle lächeln darauf.', arabic: 'الجميع يبتسمون فيها.' },
      { german: 'Das neue Familienfoto hängt im Wohnzimmer an der Wand.', arabic: 'صورة العائلة الجديدة معلقة في غرفة المعيشة على الحائط.' },
      { german: 'Wir schicken den Großeltern ein schönes Familienfoto.', arabic: 'نرسل للأجداد صورة عائلية جميلة.' }
    ]
  },
  {
    id: 187,
    article: 'die',
    word: 'Feier',
    pronunciation: 'دي فاير',
    arabic: 'الاحتفال',
    sentences: [
      { german: 'Die Feier beginnt bald.', arabic: 'الاحتفال يبدأ قريباً.' },
      { german: 'Alle sind fröhlich.', arabic: 'الجميع مرحون.' },
      { german: 'Es wird gefeiert.', arabic: 'يتم الاحتفال.' },
      { german: 'Zur Feier des Tages gibt es Musik und gutes Essen.', arabic: 'احتفالاً بالمناسبة توجد موسيقى وطعام جيد.' },
      { german: 'Die Feier dauert bis spät in den Abend.', arabic: 'الاحتفال يستمر حتى وقت متأخر من المساء.' }
    ]
  },
  {
    id: 188,
    article: 'das',
    word: 'Fest',
    pronunciation: 'داس فيست',
    arabic: 'العيد / المهرجان',
    sentences: [
      { german: 'Das Fest ist schön.', arabic: 'العيد / المهرجان جميل.' },
      { german: 'Wir feiern Fest.', arabic: 'نحن نحتفل بالعيد.' },
      { german: 'Alle kommen gern.', arabic: 'الجميع يأتون بسرور.' },
      { german: 'An diesem Fest besucht die ganze Familie die Verwandten.', arabic: 'في هذا العيد تزور العائلة بأكملها الأقارب.' },
      { german: 'Auf dem Fest gibt es viele Spiele für die Kinder.', arabic: 'في المهرجان توجد ألعاب كثيرة للأطفال.' }
    ]
  },
  {
    id: 189,
    article: 'der',
    word: 'Besuch',
    pronunciation: 'در بيزوخ',
    arabic: 'الزيارة',
    sentences: [
      { german: 'Wir bekommen Besuch.', arabic: 'نحن نستقبل ضيوفاً / زيارة.' },
      { german: 'Der Besuch kommt heute.', arabic: 'الزيارة / الضيوف يأتون اليوم.' },
      { german: 'Das ist nett.', arabic: 'هذا لطيف.' },
      { german: 'Am Wochenende bekommen wir Besuch von den Eltern.', arabic: 'في عطلة نهاية الأسبوع نستقبل زيارة من الوالدين.' },
      { german: 'Der Besuch hat uns viel Freude gemacht.', arabic: 'الزيارة أدخلت علينا فرحاً كبيراً.' }
    ]
  },
  {
    id: 190,
    article: 'die',
    word: 'Einladung',
    pronunciation: 'دي آينلادونغ',
    arabic: 'الدعوة',
    sentences: [
      { german: 'Danke für Einladung.', arabic: 'شكراً على الدعوة.' },
      { german: 'Wir nehmen an.', arabic: 'نحن نقبل.' },
      { german: 'Die Einladung kam.', arabic: 'الدعوة وصلت.' },
      { german: 'Wir haben eine Einladung zum Geburtstag unserer Freundin bekommen.', arabic: 'تلقينا دعوة إلى عيد ميلاد صديقتنا.' },
      { german: 'Die Einladung steht schon im Kalender für Samstag.', arabic: 'الدعوة مسجلة بالفعل في التقويم ليوم السبت.' }
    ]
  },
  {
    id: 191,
    article: 'das',
    word: 'Geschenk',
    pronunciation: 'داس غيشينك',
    arabic: 'الهدية',
    sentences: [
      { german: 'Das Geschenk ist schön.', arabic: 'الهدية جميلة.' },
      { german: 'Ich kaufe Geschenk.', arabic: 'أنا أشتري هدية.' },
      { german: 'Er freut sich.', arabic: 'هو يفرح.' },
      { german: 'Wir haben für die Gastgeber ein kleines Geschenk gekauft.', arabic: 'اشترينا للمضيفين هدية صغيرة.' },
      { german: 'Das Geschenk war liebevoll verpackt.', arabic: 'الهدية كانت مغلفة بعناية ومحبة.' }
    ]
  },
  {
    id: 192,
    article: 'der',
    word: 'Brief',
    pronunciation: 'در بريف',
    arabic: 'الرسالة',
    sentences: [
      { german: 'Ich schreibe Brief.', arabic: 'أنا أكتب رسالة.' },
      { german: 'Der Brief kommt an.', arabic: 'الرسالة تصل.' },
      { german: 'Er liest Brief.', arabic: 'هو يقرأ الرسالة.' },
      { german: 'Die Großmutter hat uns einen langen Brief geschickt.', arabic: 'الجدة أرسلت لنا رسالة طويلة.' },
      { german: 'Ich werfe den Brief heute Nachmittag in den Briefkasten.', arabic: 'أضع الرسالة بعد ظهر اليوم في صندوق البريد.' }
    ]
  },
  {
    id: 193,
    article: 'die',
    word: 'Beziehung',
    pronunciation: 'دي بيتسيهونغ',
    arabic: 'العلاقة',
    sentences: [
      { german: 'Die Beziehung ist gut.', arabic: 'العلاقة جيدة.' },
      { german: 'Vertrauen ist wichtig.', arabic: 'الثقة مهمة.' },
      { german: 'Sie reden offen.', arabic: 'هما يتحدثان بصراحة.' },
      { german: 'Eine gute Beziehung braucht Zeit und offene Gespräche.', arabic: 'العلاقة الجيدة تحتاج إلى الوقت والحوار المفتوح.' },
      { german: 'Wir haben eine enge Beziehung zu unseren Großeltern.', arabic: 'لدينا علاقة وثيقة بأجدادنا.' }
    ]
  },
  {
    id: 194,
    article: 'die',
    word: 'Liebe',
    pronunciation: 'دي ليبه',
    arabic: 'الحب',
    sentences: [
      { german: 'Die Liebe verbindet uns.', arabic: 'الحب يجمعنا.' },
      { german: 'Familie gibt Liebe.', arabic: 'العائلة تمنح الحب.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Mit viel Liebe kocht die Mutter das Essen.', arabic: 'بحب كبير تطهو الأم الطعام.' },
      { german: 'Liebe und Geduld helfen in jedem Zuhause.', arabic: 'الحب والصبر يساعدان في كل منزل.' }
    ]
  },
  {
    id: 195,
    article: 'die',
    word: 'Zuneigung',
    pronunciation: 'دي تسونايغونغ',
    arabic: 'المودة',
    sentences: [
      { german: 'Sie zeigt Zuneigung.', arabic: 'هي تظهر مودة.' },
      { german: 'Das ist herzlich.', arabic: 'هذا ودي.' },
      { german: 'Alle spüren es.', arabic: 'الجميع يشعرون بذلك.' },
      { german: 'Kleine Gesten zeigen oft große Zuneigung im Alltag.', arabic: 'اللفتات الصغيرة تظهر غالباً مودة كبيرة في الحياة اليومية.' },
      { german: 'Zwischen den Geschwistern herrscht viel Zuneigung.', arabic: 'بين الأشقاء تسود مودة كبيرة.' }
    ]
  },
  {
    id: 196,
    article: 'das',
    word: 'Vertrauen',
    pronunciation: 'داس فيرتراون',
    arabic: 'الثقة',
    sentences: [
      { german: 'Vertrauen ist wichtig.', arabic: 'الثقة مهمة.' },
      { german: 'Ich vertraue dir.', arabic: 'أنا أثق بك.' },
      { german: 'Das hilft sehr.', arabic: 'هذا يساعد كثيراً.' },
      { german: 'Vertrauen wächst durch Ehrlichkeit und Zuverlässigkeit.', arabic: 'الثقة تنمو بالصدق والموثوقية.' },
      { german: 'Zwischen uns gibt es ein starkes Vertrauen.', arabic: 'بيننا توجد ثقة قوية.' }
    ]
  },
  {
    id: 197,
    article: 'der',
    word: 'Respekt',
    pronunciation: 'در ريسبيكت',
    arabic: 'الاحترام',
    sentences: [
      { german: 'Respekt ist wichtig.', arabic: 'الاحترام مهم.' },
      { german: 'Wir behandeln alle.', arabic: 'نحن نعامل الجميع.' },
      { german: 'Das gehört dazu.', arabic: 'هذا جزء من ذلك.' },
      { german: 'Gegenseitiger Respekt ist die Basis für jedes Gespräch.', arabic: 'الاحترام المتبادل هو أساس كل حوار.' },
      { german: 'Die Kinder zeigen Respekt gegenüber älteren Menschen.', arabic: 'الأطفال يظهرون احتراماً تجاه كبار السن.' }
    ]
  },
  {
    id: 198,
    article: 'die',
    word: 'Hilfe',
    pronunciation: 'دي هيلفه',
    arabic: 'المساعدة',
    sentences: [
      { german: 'Ich brauche Hilfe.', arabic: 'أنا أحتاج إلى مساعدة.' },
      { german: 'Danke für Hilfe.', arabic: 'شكراً على المساعدة.' },
      { german: 'Wir helfen gern.', arabic: 'نحن نساعد بسرور.' },
      { german: 'Wenn jemand Hilfe braucht, sind wir sofort da.', arabic: 'عندما يحتاج أحد إلى مساعدة، نكون هناك فوراً.' },
      { german: 'Seine Hilfe hat uns heute viel Zeit gespart.', arabic: 'مساعدته وفّرت علينا اليوم وقتاً كثيراً.' }
    ]
  },
  {
    id: 199,
    article: 'der',
    word: 'Rat',
    pronunciation: 'در رات',
    arabic: 'النصيحة',
    sentences: [
      { german: 'Das ist Rat.', arabic: 'هذه نصيحة.' },
      { german: 'Danke für Rat.', arabic: 'شكراً على النصيحة.' },
      { german: 'Der Rat hilft.', arabic: 'النصيحة تساعد.' },
      { german: 'Mein Vater gibt mir oft einen guten Rat.', arabic: 'أبي يعطيني غالباً نصيحة جيدة.' },
      { german: 'Ich folge deinem Rat und übe jeden Tag.', arabic: 'أنا أتبع نصيحتك وأتدرب كل يوم.' }
    ]
  },
  {
    id: 200,
    article: 'die',
    word: 'Freude',
    pronunciation: 'دي فرويده',
    arabic: 'الفرحة',
    sentences: [
      { german: 'Das macht Freude.', arabic: 'هذا يبعث على الفرح.' },
      { german: 'Große Freude herrscht.', arabic: 'تسود فرحة كبيرة.' },
      { german: 'Wir freuen uns.', arabic: 'نحن نفرح.' },
      { german: 'Die Freude der Kinder war bei dem Geschenk groß.', arabic: 'فرحة الأطفال كانت كبيرة عند رؤية الهدية.' },
      { german: 'Es ist eine Freude, mit so netten Menschen zu arbeiten.', arabic: 'من دواعي الفرح العمل مع أناس لطفاء كهؤلاء.' }
    ]
  },
  {
    id: 201,
    article: 'der',
    word: 'Stolz',
    pronunciation: 'در شتولتس',
    arabic: 'الفخر',
    sentences: [
      { german: 'Die Eltern sind stolz.', arabic: 'الوالدان فخوران.' },
      { german: 'Ich bin stolz.', arabic: 'أنا فخور.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Die Eltern sind sehr stolz auf den guten Abschluss.', arabic: 'الوالدان فخوران جداً بالتخرج الجيد.' },
      { german: 'Mit berechtigtem Stolz zeigt sie ihr erstes Projekt.', arabic: 'بفخر مبرر تعرض مشروعها الأول.' }
    ]
  },
  {
    id: 202,
    article: 'die',
    word: 'Geduld',
    pronunciation: 'دي غيدولت',
    arabic: 'الصبر',
    sentences: [
      { german: 'Geduld ist wichtig.', arabic: 'الصبر مهم.' },
      { german: 'Hab bitte Geduld.', arabic: 'تحلَّ بالصبر فضلاً.' },
      { german: 'Das braucht Geduld.', arabic: 'هذا يحتاج إلى صبر.' },
      { german: 'Beim Sprachenlernen braucht man viel Geduld und Übung.', arabic: 'في تعلم اللغات يحتاج المرء إلى صبر وممارسة كثيرة.' },
      { german: 'Der Lehrer hat viel Geduld mit allen Lernenden.', arabic: 'المعلم لديه صبر كبير مع جميع المتعلمين.' }
    ]
  },
  {
    id: 203,
    article: 'die',
    word: 'Sorge',
    pronunciation: 'دي زورغه',
    arabic: 'القلق',
    sentences: [
      { german: 'Mach dir Sorgen.', arabic: 'لا تقلق.' },
      { german: 'Es gibt Sorge.', arabic: 'يوجد قلق.' },
      { german: 'Wir reden darüber.', arabic: 'نتحدث عن ذلك.' },
      { german: 'Die Eltern machen sich manchmal Sorgen um die Zukunft.', arabic: 'الوالدان يقلقان أحياناً بشأن المستقبل.' },
      { german: 'Ein offenes Gespräch nimmt oft die größte Sorge.', arabic: 'الحديث الصريح يزيل غالباً أكبر قلق.' }
    ]
  },
  {
    id: 204,
    article: 'die',
    word: 'Erinnerung',
    pronunciation: 'دي إرينرونغ',
    arabic: 'الذكرى',
    sentences: [
      { german: 'Schöne Erinnerung bleibt.', arabic: 'الذكرى الجميلة تبقى.' },
      { german: 'Das ist Erinnerung.', arabic: 'هذه ذكرى.' },
      { german: 'Wir schauen Fotos.', arabic: 'نحن نشاهد الصور.' },
      { german: 'Dieses Foto ist eine schöne Erinnerung an unsere Reise.', arabic: 'هذه الصورة ذكرى جميلة لرحلتنا.' },
      { german: 'An den ersten Schultag habe ich eine klare Erinnerung.', arabic: 'لديّ ذكرى واضحة عن اليوم الدراسي الأول.' }
    ]
  },
  {
    id: 205,
    article: 'die',
    word: 'Erziehung',
    pronunciation: 'دي إرتسيهونغ',
    arabic: 'التربية',
    sentences: [
      { german: 'Erziehung braucht Geduld.', arabic: 'التربية تحتاج إلى الصبر.' },
      { german: 'Die Eltern sprechen.', arabic: 'الوالدان يتحدثان.' },
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Eine liebevolle Erziehung stärkt das Selbstvertrauen der Kinder.', arabic: 'التربية الحنونة تقوي ثقة الأطفال بأنفسهم.' },
      { german: 'Eltern und Schule arbeiten bei der Erziehung zusammen.', arabic: 'الوالدان والمدرسة يتعاونان في التربية.' }
    ]
  },
  {
    id: 206,
    article: '',
    word: 'erziehen',
    pronunciation: 'إرتسيهن',
    arabic: 'يربي / ينشئ الأطفال',
    sentences: [
      { german: 'Die Eltern erziehen ihre Kinder.', arabic: 'الوالدان يربيان أطفالهما.' },
      { german: 'Kinder mit Geduld erziehen.', arabic: 'تربية الأطفال بالصبر.' },
      { german: 'Sie erziehen die Kinder gemeinsam.', arabic: 'هما يربيان الأطفال معاً.' },
      { german: 'Eltern möchten ihre Kinder gut erziehen.', arabic: 'الوالدان يرغبان في تربية أطفالهما تربية جيدة.' },
      { german: 'Es ist wichtig, Kinder mit Liebe zu erziehen.', arabic: 'من المهم تربية الأطفال بحب.' }
    ]
  },
  {
    id: 207,
    article: '',
    word: 'aufwachsen',
    pronunciation: 'آوففاكسن',
    arabic: 'يكبر / ينشأ',
    sentences: [
      { german: 'Die Kinder wachsen hier auf.', arabic: 'الأطفال يكبرون هنا.' },
      { german: 'Er ist auf dem Land aufgewachsen.', arabic: 'هو نشأ في الريف.' },
      { german: 'Sie wächst in einer großen Familie auf.', arabic: 'هي تكبر في عائلة كبيرة.' },
      { german: 'Kinder sollen gesund und glücklich aufwachsen.', arabic: 'ينبغي أن يكبر الأطفال بصحة وسعادة.' },
      { german: 'Ich bin in dieser Stadt aufgewachsen.', arabic: 'أنا نشأت في هذه المدينة.' }
    ]
  },
  {
    id: 208,
    article: '',
    word: 'geboren',
    pronunciation: 'غيبورن',
    arabic: 'مولود',
    sentences: [
      { german: 'Ich bin in Kairo geboren.', arabic: 'أنا مولود في القاهرة.' },
      { german: 'Das Baby ist heute geboren.', arabic: 'الرضيع وُلد اليوم.' },
      { german: 'Wann bist du geboren?', arabic: 'متى وُلدت؟' },
      { german: 'Mein Bruder ist im Mai geboren.', arabic: 'أخي وُلد في شهر مايو.' },
      { german: 'Sie ist in Berlin geboren und aufgewachsen.', arabic: 'هي وُلدت ونشأت في برلين.' }
    ]
  },
  {
    id: 209,
    article: '',
    word: 'geboren sein',
    pronunciation: 'غيبورن زاين',
    arabic: 'يكون مولودًا',
    sentences: [
      { german: 'Er ist in München geboren.', arabic: 'هو مولود في ميونخ.' },
      { german: 'Wann bist du geboren?', arabic: 'متى أنت مولود؟' },
      { german: 'Sie ist hier geboren.', arabic: 'هي مولودة هنا.' },
      { german: 'Unsere Kinder sind im Ausland geboren.', arabic: 'أبناؤنا مولودون في الخارج.' },
      { german: 'Mein Großvater ist auf dem Land geboren.', arabic: 'جدي مولود في الريف.' }
    ]
  },
  {
    id: 210,
    article: '',
    word: 'wohnen',
    pronunciation: 'فونن',
    arabic: 'يسكن / يقيم',
    sentences: [
      { german: 'Ich wohne in einer Wohnung.', arabic: 'أنا أسكن في شقة.' },
      { german: 'Wo wohnst du?', arabic: 'أين تسكن؟' },
      { german: 'Sie wohnen zusammen.', arabic: 'هما يسكنان معاً.' },
      { german: 'Meine Eltern wohnen seit zwanzig Jahren hier.', arabic: 'والداي يسكنان هنا منذ عشرين عاماً.' },
      { german: 'Er wohnt nicht weit von der Universität.', arabic: 'هو يسكن غير بعيد عن الجامعة.' }
    ]
  },
  {
    id: 211,
    article: '',
    word: 'leben',
    pronunciation: 'ليبن',
    arabic: 'يعيش',
    sentences: [
      { german: 'Wir leben hier gern.', arabic: 'نحن نحب العيش هنا.' },
      { german: 'Die Großeltern leben gesund.', arabic: 'الأجداد يعيشون بصحة جيدة.' },
      { german: 'Er lebt allein.', arabic: 'هو يعيش وحده.' },
      { german: 'Viele Menschen leben gern in einer ruhigen Stadt.', arabic: 'كثير من الناس يحبون العيش في مدينة هادئة.' },
      { german: 'Sie leben mit ihren Kindern im Grünen.', arabic: 'هم يعيشون مع أطفالهم وسط المساحات الخضراء.' }
    ]
  },
  {
    id: 212,
    article: '',
    word: 'verwöhnen / pflegen',
    pronunciation: 'فيرفونن / بفليغن',
    arabic: 'يرعى / يعتني بـ',
    sentences: [
      { german: 'Die Eltern pflegen die Großeltern.', arabic: 'الوالدان يعتنيان بالأجداد.' },
      { german: 'Oma verwöhnt die Kinder gern.', arabic: 'الجدة تحب تدليل الأطفال.' },
      { german: 'Wir pflegen den Garten.', arabic: 'نحن نعتني بالحديقة.' },
      { german: 'Sie pflegt ihre kranke Mutter mit viel Geduld.', arabic: 'هي تعتني بأمها المريضة بصبر كبير.' },
      { german: 'Zu Hause werden alle liebevoll gepflegt.', arabic: 'في المنزل يحظى الجميع برعاية حنونة.' }
    ]
  },
  {
    id: 213,
    article: '',
    word: 'kennenlernen',
    pronunciation: 'كيننليرنن',
    arabic: 'يتعرف على',
    sentences: [
      { german: 'Ich möchte dich gern kennenlernen.', arabic: 'أود أن أتعرف عليك.' },
      { german: 'Wir haben uns im Kurs kennengelernt.', arabic: 'تعرفنا على بعضنا في الدورة.' },
      { german: 'Sie lernt neue Leute kennen.', arabic: 'هي تتعرف على أناس جدد.' },
      { german: 'Es freut mich, Sie kennenzulernen.', arabic: 'يسعدني التعرف عليكم.' },
      { german: 'Dort lernt man viele freundliche Menschen kennen.', arabic: 'هناك يتعرف المرء على أناس ودودين كثيرين.' }
    ]
  },
  {
    id: 214,
    article: '',
    word: 'sich verabreden',
    pronunciation: 'زيش فيرآبريدن',
    arabic: 'يتفق على ميعاد مقابلة',
    sentences: [
      { german: 'Wir verabreden uns für morgen.', arabic: 'نتفق على مقابلة ليوم غد.' },
      { german: 'Ich habe mich mit einem Freund verabredet.', arabic: 'اتفقت على مقابلة مع صديق.' },
      { german: 'Sie verabreden sich im Café.', arabic: 'هما يتفقان على اللقاء في المقهى.' },
      { german: 'Hast du heute Zeit, dich zu verabreden?', arabic: 'هل لديك وقت اليوم للاتفاق على موعد؟' },
      { german: 'Wir verabreden uns oft am Wochenende.', arabic: 'نتفق غالباً على لقاء في عطلة نهاية الأسبوع.' }
    ]
  },
  {
    id: 215,
    article: '',
    word: 'Zeit verbringen',
    pronunciation: 'تسايت فيربرينغن',
    arabic: 'يقضي وقتًا',
    sentences: [
      { german: 'Wir verbringen gern Zeit zusammen.', arabic: 'نحب قضاء الوقت معاً.' },
      { german: 'Er verbringt viel Zeit mit seiner Familie.', arabic: 'هو يقضي وقتاً طويلاً مع عائلته.' },
      { german: 'Sie verbringen den Urlaub am Meer.', arabic: 'هما يقضيان الإجازة على البحر.' },
      { german: 'Am Wochenende verbringe ich gern Zeit mit Freunden.', arabic: 'في عطلة نهاية الأسبوع أحب قضاء الوقت مع الأصدقاء.' },
      { german: 'Es ist schön, Zeit mit den Großeltern zu verbringen.', arabic: 'من الجميل قضاء الوقت مع الأجداد.' }
    ]
  },
  {
    id: 216,
    article: '',
    word: 'lieben',
    pronunciation: 'ليبن',
    arabic: 'أن يُحبّ',
    sentences: [
      { german: 'Ich liebe dich.', arabic: 'أنا أحبك.' },
      { german: 'Wir lieben Musik.', arabic: 'نحن نحب الموسيقى.' },
      { german: 'Kinder lieben Spiele.', arabic: 'الأطفال يحبون الألعاب.' },
      { german: 'Wir lieben es, am Wochenende Zeit mit der Familie zu verbringen.', arabic: 'نحن نحب قضاء الوقت مع العائلة في عطلة نهاية الأسبوع.' },
      { german: 'Sie lieben ihren Garten und pflegen ihn gern.', arabic: 'هما يحبان حديقتهما ويعتنيان بها بسرور.' }
    ]
  },
  {
    id: 217,
    article: '',
    word: 'heiraten',
    pronunciation: 'هابيراتن',
    arabic: 'أن يتزوج',
    sentences: [
      { german: 'Sie heiraten bald.', arabic: 'هما يتزوجان قريباً.' },
      { german: 'Wir heiraten sommer.', arabic: 'نحن نتزوج في الصيف.' },
      { german: 'Alle gratulieren.', arabic: 'الجميع يهنئون.' },
      { german: 'Mein Bruder und seine Freundin heiraten im nächsten Monat.', arabic: 'أخي وصديقته يتزوجان الشهر القادم.' },
      { german: 'Sie möchten im kleinen Kreis heiraten.', arabic: 'يرغبان في الزواج في نطاق صغير.' }
    ]
  },
  {
    id: 218,
    article: '',
    word: 'sich freuen',
    pronunciation: 'زيش فروين',
    arabic: 'أن يفرح',
    sentences: [
      { german: 'Ich freue mich.', arabic: 'أنا أفرح.' },
      { german: 'Wir freuen uns.', arabic: 'نحن نفرح.' },
      { german: 'Das Kind freut.', arabic: 'الطفل يفرح.' },
      { german: 'Wir freuen uns sehr auf den Besuch unserer Verwandten.', arabic: 'نفرح كثيراً بزيارة أقاربنا.' },
      { german: 'Sie freut sich über die gute Nachricht.', arabic: 'هي تفرح بالخبر الجيد.' }
    ]
  },
  {
    id: 219,
    article: '',
    word: 'gratulieren',
    pronunciation: 'غراتوليرن',
    arabic: 'أن يُهنّئ',
    sentences: [
      { german: 'Ich gratuliere dir.', arabic: 'أنا أهنئك.' },
      { german: 'Wir gratulieren herzlich.', arabic: 'نحن نهنئ بحرارة.' },
      { german: 'Alle gratulieren.', arabic: 'الجميع يهنئون.' },
      { german: 'Wir gratulieren unserem Freund zum neuen Job.', arabic: 'نحن نهنئ صديقنا بالوظيفة الجديدة.' },
      { german: 'Die Familie gratuliert der Schwester zum Geburtstag.', arabic: 'العائلة تهنئ الأخت بعيد ميلادها.' }
    ]
  },
  {
    id: 220,
    article: '',
    word: 'sich entschuldigen',
    pronunciation: 'زيش إنتشولديغن',
    arabic: 'أن يعتذر',
    sentences: [
      { german: 'Ich entschuldige mich.', arabic: 'أنا أعتذر.' },
      { german: 'Er entschuldigt sich.', arabic: 'هو يعتذر.' },
      { german: 'Das ist nett.', arabic: 'هذا لطيف.' },
      { german: 'Er hat sich für die Verspätung freundlich entschuldigt.', arabic: 'لقد اعتذر بلطف عن التأخير.' },
      { german: 'Wenn man einen Fehler macht, entschuldigt man sich.', arabic: 'عندما يرتكب المرء خطأً، يعتذر.' }
    ]
  },
  {
    id: 221,
    article: '',
    word: 'Angst haben',
    pronunciation: 'آنغست هابن',
    arabic: 'أن يخاف',
    sentences: [
      { german: 'Ich habe Angst.', arabic: 'أنا أخاف.' },
      { german: 'Das Kind hat Angst.', arabic: 'الطفل يخاف.' },
      { german: 'Hab keine Angst.', arabic: 'لا تخف.' },
      { german: 'Viele Kinder haben im Dunkeln ein bisschen Angst.', arabic: 'كثير من الأطفال يخافون قليلاً في الظلام.' },
      { german: 'Vor dem Sprechen muss man keine Angst haben.', arabic: 'ليس هناك داعٍ للخوف من التحدث.' }
    ]
  },
  {
    id: 222,
    article: '',
    word: 'zusammen',
    pronunciation: 'تسيوزامّن',
    arabic: 'معاً',
    sentences: [
      { german: 'Wir lernen zusammen.', arabic: 'نحن نذاكر معاً.' },
      { german: 'Sie essen zusammen.', arabic: 'هما يأكلان معاً.' },
      { german: 'Das macht Spaß.', arabic: 'هذا ممتع.' },
      { german: 'Am Freitag kochen wir zusammen ein leckeres Abendessen.', arabic: 'يوم الجمعة نطبخ معاً عشاءً لذيذاً.' },
      { german: 'Die Familie verbringt den Urlaub gern zusammen.', arabic: 'العائلة تحب قضاء الإجازة معاً.' }
    ]
  },
  {
    id: 223,
    article: '',
    word: 'allein',
    pronunciation: 'ألاين',
    arabic: 'وحده، بمفرده',
    sentences: [
      { german: 'Er wohnt allein.', arabic: 'هو يسكن وحده.' },
      { german: 'Ich bin allein.', arabic: 'أنا وحدي.' },
      { german: 'Sie lernt allein.', arabic: 'هي تذاكر بمفردها.' },
      { german: 'Heute Abend bin ich allein zu Hause und lese.', arabic: 'مساء اليوم أنا وحدي في المنزل وأقرأ.' },
      { german: 'Manchmal geht er gern allein im Park spazieren.', arabic: 'أحياناً يذهب بمفرده للتنزه في الحديقة.' }
    ]
  },
  {
    id: 224,
    article: '',
    word: 'schwanger',
    pronunciation: 'شفانغر',
    arabic: 'حامل',
    sentences: [
      { german: 'Sie ist schwanger.', arabic: 'هي حامل.' },
      { german: 'Alle freuen sich.', arabic: 'الجميع يفرحون.' },
      { german: 'Es geht gut.', arabic: 'الأمور تسير بخير.' },
      { german: 'Meine Schwester ist schwanger und bekommt im Herbst ein Baby.', arabic: 'أختي حامل وسترزق بطفل رضيع في الخريف.' },
      { german: 'Sie ruht sich am Nachmittag gern ein wenig aus.', arabic: 'هي تحب أن ترتاح قليلاً في فترة بعد الظهر.' }
    ]
  },
  {
    id: 225,
    article: '',
    word: 'nett',
    pronunciation: 'نِت',
    arabic: 'لطيف / ودود',
    sentences: [
      { german: 'Sie ist nett.', arabic: 'هي لطيفة.' },
      { german: 'Der Nachbar ist nett.', arabic: 'الجار لطيف.' },
      { german: 'Das ist nett.', arabic: 'هذا لطيف.' },
      { german: 'Unsere neue Kollegin ist sehr nett und hilfsbereit.', arabic: 'زميلتنا الجديدة لطيفة جداً ومتعاونة.' },
      { german: 'Alle Leute hier sind nett zu uns.', arabic: 'جميع الناس هنا لطفاء معنا.' }
    ]
  },
  {
    id: 226,
    article: '',
    word: 'freundlich',
    pronunciation: 'فرويندليش',
    arabic: 'لطيف / ودود',
    sentences: [
      { german: 'Er ist freundlich.', arabic: 'هو ودود.' },
      { german: 'Die Frau ist freundlich.', arabic: 'المرأة ودودة.' },
      { german: 'Das Lächeln ist freundlich.', arabic: 'الابتسامة ودودة.' },
      { german: 'Die Verkäuferin im Laden hat uns freundlich begrüßt.', arabic: 'البائعة في المتجر استقبلتنا بترحاب وود.' },
      { german: 'Ein freundliches Wort hilft oft am Morgen.', arabic: 'الكلمة الودودة تساعد غالباً في الصباح.' }
    ]
  },
  {
    id: 227,
    article: '',
    word: 'höflich',
    pronunciation: 'هوفليش',
    arabic: 'مهذب',
    sentences: [
      { german: 'Der Junge ist höflich.', arabic: 'الولد مهذب.' },
      { german: 'Sie fragt höflich.', arabic: 'هي تسأل بأدب.' },
      { german: 'Das ist höflich.', arabic: 'هذا مهذب.' },
      { german: 'Der Gast war sehr höflich und hat sich bedankt.', arabic: 'الضيف كان مهذباً جداً وشكرنا.' },
      { german: 'In Gesprächen bleiben wir immer höflich und ruhig.', arabic: 'في المحادثات نبقى دائماً مهذبين وهادئين.' }
    ]
  },
  {
    id: 228,
    article: '',
    word: 'unhöflich',
    pronunciation: 'أونهوفليش',
    arabic: 'غير مهذب',
    sentences: [
      { german: 'Das ist unhöflich.', arabic: 'هذا غير مهذب.' },
      { german: 'Sei nicht unhöflich.', arabic: 'لا تكن غير مهذب.' },
      { german: 'Er antwortet kurz.', arabic: 'هو يجيب باقتضاب.' },
      { german: 'Es ist unhöflich, andere Menschen mitten im Satz zu unterbrechen.', arabic: 'من غير المهذب مقاطعة الآخرين في منتصف الجملة.' },
      { german: 'Wir möchten im Gespräch nicht unhöflich wirken.', arabic: 'لا نريد أن نبدو غير مهذبين في الحديث.' }
    ]
  },
  {
    id: 229,
    article: '',
    word: 'glücklich',
    pronunciation: 'غلوكلِيش',
    arabic: 'سعيد',
    sentences: [
      { german: 'Die Kinder sind glücklich.', arabic: 'الأطفال سعداء.' },
      { german: 'Ich bin glücklich.', arabic: 'أنا سعيد.' },
      { german: 'Sie lächelt glücklich.', arabic: 'هي تبتسم بسعادة.' },
      { german: 'Die Familie ist glücklich über das neue Zuhause.', arabic: 'العائلة سعيدة بالمنزل الجديد.' },
      { german: 'Mit einem guten Buch bin ich abends glücklich.', arabic: 'مع كتاب جيد أكون سعيداً في المساء.' }
    ]
  },
  {
    id: 230,
    article: '',
    word: 'zufrieden',
    pronunciation: 'تسوفريدن',
    arabic: 'راضٍ وقانع',
    sentences: [
      { german: 'Ich bin zufrieden.', arabic: 'أنا راضٍ.' },
      { german: 'Der Kunde ist zufrieden.', arabic: 'العميل راضٍ.' },
      { german: 'Sie sind zufrieden.', arabic: 'هم راضون.' },
      { german: 'Mit dem Ergebnis der Prüfung bin ich sehr zufrieden.', arabic: 'أنا راضٍ جداً عن نتيجة الامتحان.' },
      { german: 'Der Großvater ist mit seinem ruhigen Leben zufrieden.', arabic: 'الجد راضٍ عن حياته الهادئة.' }
    ]
  },
  {
    id: 231,
    article: '',
    word: 'traurig',
    pronunciation: 'تراوريش',
    arabic: 'حزين',
    sentences: [
      { german: 'Das Kind ist traurig.', arabic: 'الطفل حزين.' },
      { german: 'Warum bist traurig?', arabic: 'لماذا أنت حزين؟' },
      { german: 'Sie schaut traurig.', arabic: 'هي تنظر بحزن.' },
      { german: 'Er war traurig, weil sein Freund weggezogen ist.', arabic: 'كان حزيناً لأن صديقه انتقل للسكن بعيداً.' },
      { german: 'Wenn jemand traurig ist, trösten wir ihn.', arabic: 'عندما يكون أحد حزيناً، نواسيه.' }
    ]
  },
  {
    id: 232,
    article: '',
    word: 'müde',
    pronunciation: 'موده',
    arabic: 'متعب، نعسان',
    sentences: [
      { german: 'Ich bin müde.', arabic: 'أنا متعب / نعسان.' },
      { german: 'Das Baby ist müde.', arabic: 'الرضيع نعسان.' },
      { german: 'Wir sind müde.', arabic: 'نحن متعبون.' },
      { german: 'Nach der langen Arbeit bin ich heute Abend sehr müde.', arabic: 'بعد العمل الطويل أنا متعب جداً مساء اليوم.' },
      { german: 'Wenn du müde bist, geh lieber früh schlafen.', arabic: 'إذا كنت متعباً، فمن الأفضل أن تذهب للنوم مبكراً.' }
    ]
  },
  {
    id: 233,
    article: '',
    word: 'krank',
    pronunciation: 'كرانك',
    arabic: 'مريض',
    sentences: [
      { german: 'Mein Bruder ist krank.', arabic: 'أخي مريض.' },
      { german: 'Ich bin krank.', arabic: 'أنا مريض.' },
      { german: 'Er bleibt Bett.', arabic: 'هو يبقى في الفراش.' },
      { german: 'Weil sie heute krank ist, bleibt sie zu Hause.', arabic: 'لأنها مريضة اليوم، تبقى في المنزل.' },
      { german: 'Wenn jemand krank ist, bringen wir ihm Tee.', arabic: 'عندما يكون أحد مريضاً، نحضر له شاياً.' }
    ]
  },
  {
    id: 234,
    article: '',
    word: 'gesund',
    pronunciation: 'غيزونت',
    arabic: 'سليم وصحي',
    sentences: [
      { german: 'Opa ist gesund.', arabic: 'الجد بصحة جيدة.' },
      { german: 'Obst ist gesund.', arabic: 'الفاكهة صحية.' },
      { german: 'Bleib bitte gesund!', arabic: 'ابقَ بصحة جيدة فضلاً!' },
      { german: 'Tägliche Bewegung und gutes Essen halten uns gesund.', arabic: 'الحركة اليومية والطعام الجيد يبقياننا بصحة جيدة.' },
      { german: 'Zum Glück sind alle in der Familie gesund.', arabic: 'لحسن الحظ الجميع في العائلة بصحة جيدة.' }
    ]
  },
  {
    id: 235,
    article: '',
    word: 'verliebt',
    pronunciation: 'فِرليبت',
    arabic: 'واقع في الحب',
    sentences: [
      { german: 'Sie sind verliebt.', arabic: 'هما واقعان في الحب.' },
      { german: 'Er ist verliebt.', arabic: 'هو واقع في الحب.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Die beiden sind schon lange verliebt und planen die Zukunft.', arabic: 'كلاهما واقعان في الحب منذ فترة طويلة ويخططان للمستقبل.' },
      { german: 'Man sieht, dass sie sehr verliebt sind.', arabic: 'يبدو واضحاً أنهما واقعان في الحب بشدة.' }
    ]
  },
  {
    id: 236,
    article: '',
    word: 'stolz',
    pronunciation: 'شتولتس',
    arabic: 'فخور',
    sentences: [
      { german: 'Ich bin stolz.', arabic: 'أنا فخور.' },
      { german: 'Die Mutter ist stolz.', arabic: 'الأم فخورة.' },
      { german: 'Er ist stolz.', arabic: 'هو فخور.' },
      { german: 'Meine Eltern sind stolz auf meine Fortschritte im Deutschkurs.', arabic: 'والداي فخوران بتقدمي في دورة اللغة الألمانية.' },
      { german: 'Sie ist stolz auf ihre eigene kleine Wohnung.', arabic: 'هي فخورة بشقتها الصغيرة الخاصة.' }
    ]
  },
  {
    id: 237,
    article: '',
    word: 'nervös',
    pronunciation: 'نِرفوس',
    arabic: 'متوتر',
    sentences: [
      { german: 'Ich bin nervös.', arabic: 'أنا متوتر.' },
      { german: 'Er ist nervös.', arabic: 'هو متوتر.' },
      { german: 'Atme tief ein.', arabic: 'خذ نفساً عميقاً.' },
      { german: 'Vor der Prüfung bin ich immer ein bisschen nervös.', arabic: 'قبل الامتحان أكون دائماً متوتراً قليلاً.' },
      { german: 'Sie war vor dem ersten Gespräch etwas nervös.', arabic: 'كانت متوترة بعض الشيء قبل المحادثة الأولى.' }
    ]
  },
  {
    id: 238,
    article: '',
    word: 'aufgeregt',
    pronunciation: 'آوفغيريغت',
    arabic: 'منفعل',
    sentences: [
      { german: 'Das Kind ist aufgeregt.', arabic: 'الطفل منفعل / متحمس.' },
      { german: 'Wir sind aufgeregt.', arabic: 'نحن متحمسون.' },
      { german: 'Heute ist Fest.', arabic: 'اليوم احتفال.' },
      { german: 'Vor dem Geburtstag sind die Kinder immer sehr aufgeregt.', arabic: 'قبل عيد الميلاد يكون الأطفال دائماً متحمسين جداً.' },
      { german: 'Er ist vor der Reise ein wenig aufgeregt.', arabic: 'هو متحمس بعض الشيء قبل السفر.' }
    ]
  }
];

function FamilySentenceRow({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const rowEl = rowRef.current;
    const arabicEl = arabicRef.current;
    const germanEl = germanRef.current;
    if (!rowEl || !arabicEl || !germanEl) return;

    const checkWrap = () => {
      const arabicHeight = arabicEl.offsetHeight;
      const germanHeight = germanEl.offsetHeight;
      const rowWidth = rowEl.clientWidth;
      const arabicWidth = arabicEl.scrollWidth;
      const germanWidth = germanEl.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWrap);
      observer.observe(rowEl);
      observer.observe(arabicEl);
      observer.observe(germanEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [sentence.arabic, sentence.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(sentence.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {sentence.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(sentence.german)}
      </div>
    </div>
  );
}

export default function FamilyPeoplePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (item) => {
    const fullText = item.article ? `${item.article} ${item.word}` : item.word;
    const parts = fullText.split(' ');
    const article = parts[0]?.toLowerCase();
    const colorMap = {
      der: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    if (colorMap[article]) {
      return (
        <span>
          <span style={{ color: colorMap[article], fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ fontWeight: 'bold' }}>{fullText}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = familyPeopleData.filter((item) => {
    const fullGerman = item.article ? `${item.article} ${item.word}` : item.word;
    return (
      fullGerman.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      (item.sentences &&
        item.sentences.some(
          (s) =>
            s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.arabic.includes(searchTerm)
        ))
    );
  });

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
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
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 18px 16px 14px 16px;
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
          margin-bottom: 15px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .top-speaker-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-bottom: 6px;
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
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
        .sentences-box {
          width: 100%;
          margin-top: 12px;
          margin-bottom: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sentence-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .sentence-row.is-stacked {
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
          flex-shrink: 0;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex: 1;
        }
        .sentence-row.is-stacked .sentence-arabic {
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          width: 100%;
          text-align: left;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 999px;
          padding: 5px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          line-height: 1.25;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">العائلة والناس 👨‍👩‍👧‍👦</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فرد من العائلة أو كلمة أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const fullGerman = item.article ? `${item.article} ${item.word}` : item.word;
          const isOpen = !!openCards[item.id];
          const sentences = item.sentences || [];

          return (
            <div
              key={item.id}
              className="vocab-card"
              onClick={() => speakGerman(fullGerman)}
            >
              <div className="item-number">{item.id}</div>

              <div className="top-speaker-badge">
                <span className="speaker-flip-left">🔊</span>
              </div>

              <div className="vocab-main-row">
                <div className="arabic-word">{item.arabic}</div>
                <div className="german-word">{renderColoredGermanWord(item)}</div>
              </div>

              {isOpen && sentences.length > 0 && (
                <div
                  className="sentences-box"
                  onClick={(e) => e.stopPropagation()}
                >
                  {sentences.map((s, idx) => (
                    <FamilySentenceRow
                      key={idx}
                      sentence={s}
                      speakGerman={speakGerman}
                      renderColoredSentence={renderColoredSentence}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={(e) => toggleCardSentences(item.id, e)}
                className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
              >
                {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}