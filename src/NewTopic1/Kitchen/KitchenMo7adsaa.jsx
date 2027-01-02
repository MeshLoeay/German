import React, { useState } from 'react';

const kitchenDialogeData = [
  {
    id: 1,
    sourceGroup: 'Tableware',
    titleAr: 'تجهيز السفرة',
    titleDe: 'Den Tisch decken',
    lines: [
      { german: 'Kannst du bitte den Tisch decken?', arabic: 'هل يمكنك تجهيز السفرة من فضلك؟' },
      { german: 'Ja, ich stelle die Teller und das Besteck hin.', arabic: 'نعم، أضع الأطباق وأدوات المائدة.' },
      { german: 'Die Gabel liegt links und das Messer rechts.', arabic: 'الشوكة على اليسار والسكين على اليمين.' },
      { german: 'Super, ich hole noch die Servietten.', arabic: 'رائع، وسأحضر المناديل أيضًا.' }
    ]
  },
  {
    id: 2,
    sourceGroup: 'Tableware',
    titleAr: 'الملاعق للشوربة والقهوة',
    titleDe: 'Löffel für Suppe und Kaffee',
    lines: [
      { german: 'Welchen Löffel brauche ich für die Suppe?', arabic: 'أي ملعقة أحتاجها للشوربة؟' },
      { german: 'Nimm den Suppenlöffel, er ist größer.', arabic: 'خذ ملعقة الشوربة فهي أكبر.' },
      { german: 'Und für den Kaffee danach?', arabic: 'وللقهوة بعد الأكل؟' },
      { german: 'Den Teelöffel oder Kaffeelöffel neben der Tasse.', arabic: 'ملعقة الشاي أو القهوة بجانب الفنجان.' }
    ]
  },
  {
    id: 3,
    sourceGroup: 'Tableware',
    titleAr: 'تقديم المشروبات',
    titleDe: 'Getränke servieren',
    lines: [
      { german: 'Hast du noch saubere Trinkgläser?', arabic: 'هل لديك أكواب شرب نظيفة؟' },
      { german: 'Ja, sie stehen im Schrank, und Wasser ist in der Karaffe.', arabic: 'نعم، في الخزانة، والماء في الدورق.' },
      { german: 'Bringst du auch Becher für die Kinder?', arabic: 'هل ستحضر أكوابًا للأطفال أيضًا؟' },
      { german: 'Ja, auf dem Tablett mit Strohhalmen.', arabic: 'نعم، على الصينية مع الشفاطات.' }
    ]
  },
  {
    id: 4,
    sourceGroup: 'Tableware',
    titleAr: 'الخبز والملح والفلفل',
    titleDe: 'Brot, Salz und Pfeffer',
    lines: [
      { german: 'Wo ist der Brotkorb?', arabic: 'أين سلة الخبز؟' },
      { german: 'Er steht in der Mitte auf der Tischdecke.', arabic: 'في المنتصف على مفرش الطاولة.' },
      { german: 'Reichst du mir bitte den Salzstreuer?', arabic: 'هل تناولني الملاحة من فضلك؟' },
      { german: 'Hier, und der Pfefferstreuer steht daneben.', arabic: 'تفضل، ومرشة الفلفل بجانبها.' }
    ]
  },
  {
    id: 5,
    sourceGroup: 'Tableware',
    titleAr: 'الأكل الآسيوي والفطور',
    titleDe: 'Stäbchen und Eierbecher',
    lines: [
      { german: 'Essen wir den Reis heute mit Stäbchen?', arabic: 'هل نأكل الأرز اليوم بعيدان الطعام؟' },
      { german: 'Ja, wenn du möchtest, sonst mit der Gabel.', arabic: 'نعم إذا أردت، وإلا بالشوكة.' },
      { german: 'Und morgen früh gibt es gekochte Eier.', arabic: 'وغدًا صباحًا يوجد بيض مسلوق.' },
      { german: 'Dann stelle ich schon mal die Eierbecher bereit.', arabic: 'إذًا سأجهز حوامل البيض من الآن.' }
    ]
  },
  {
    id: 6,
    sourceGroup: 'Cookware',
    titleAr: 'سلق الماء والطبخ',
    titleDe: 'Wasser kochen und braten',
    lines: [
      { german: 'Ist das Wasser im Topf schon heiß?', arabic: 'هل غلى الماء في الحلة؟' },
      { german: 'Fast, mach bitte den Deckel drauf.', arabic: 'تقريبًا، ضع الغطاء عليها من فضلك.' },
      { german: 'Und was machen wir mit dem Gemüse?', arabic: 'وماذا نفعل بالخضار؟' },
      { german: 'Wir braten es kurz in der Pfanne an.', arabic: 'نشوّحه سريعًا في المقلاة.' }
    ]
  },
  {
    id: 7,
    sourceGroup: 'Cookware',
    titleAr: 'الصلصة والخبز في الفرن',
    titleDe: 'Soße und Backen',
    lines: [
      { german: 'In welchem Topf machst du die Soße?', arabic: 'في أي وعاء ستعد الصلصة؟' },
      { german: 'In der Kasserolle, und das Fleisch im Schnellkochtopf.', arabic: 'في الكاسرول، واللحم في حلة الضغط.' },
      { german: 'Hast du die Backform schon eingefettet?', arabic: 'هل دهنت قالب الكيك؟' },
      { german: 'Ja, der Teig ist in der Rührschüssel und kommt aufs Backblech.', arabic: 'نعم، العجين في بولة الخفق وسيذهب لصاج الفرن.' }
    ]
  },
  {
    id: 8,
    sourceGroup: 'PrepTools',
    titleAr: 'تجهيز الخضار والبطاطس',
    titleDe: 'Gemüse vorbereiten',
    lines: [
      { german: 'Kannst du die Kartoffeln schälen?', arabic: 'هل يمكنك تقشير البطاطس؟' },
      { german: 'Ja, ich nehme den Schäler und das Schneidebrett.', arabic: 'نعم، سآخذ القشارة ولوح التقطيع.' },
      { german: 'Vorsicht, das Messerset ist sehr scharf.', arabic: 'انتبه، طقم السكاكين حاد جدًا.' },
      { german: 'Kein Problem, ich habe den Wetzstahl gar nicht gebraucht.', arabic: 'لا مشكلة، لم أحتج للمسن أصلًا.' }
    ]
  },
  {
    id: 9,
    sourceGroup: 'PrepTools',
    titleAr: 'بشر الجبن وتقطيع الدجاج',
    titleDe: 'Käse reiben und Hähnchen teilen',
    lines: [
      { german: 'Wo finde ich die Reibe für den Käse?', arabic: 'أين أجد المبشرة للجبن؟' },
      { german: 'In der Schublade neben der Knoblauchpresse.', arabic: 'في الدرج بجانب هراسة الثوم.' },
      { german: 'Und wie teilen wir das Hähnchen?', arabic: 'وكيف نقسّم الدجاجة؟' },
      { german: 'Mit der Geflügelschere, und für das Fleisch den Fleischklopfer.', arabic: 'بمقص الدجاج، ولترقيق اللحم استخدم المطرقة.' }
    ]
  },
  {
    id: 10,
    sourceGroup: 'PrepTools',
    titleAr: 'التوابل والعجين',
    titleDe: 'Gewürze und Teig ausrollen',
    lines: [
      { german: 'Wie zerstoßen wir die Gewürze?', arabic: 'كيف نطحن التوابل؟' },
      { german: 'Im Mörser, das gibt mehr Aroma.', arabic: 'في الهون، هذا يعطي نكهة أقوى.' },
      { german: 'Und danach?', arabic: 'وبعد ذلك؟' },
      { german: 'Rollen wir den Teig mit dem Nudelholz aus.', arabic: 'نفرد العجين بالنشابة.' }
    ]
  },
  {
    id: 11,
    sourceGroup: 'StirMeasure',
    titleAr: 'التقليب والخفق على النار',
    titleDe: 'Rühren und Schlagen',
    lines: [
      { german: 'Soll ich mit einem Metalllöffel rühren?', arabic: 'هل أقلّب بملعقة معدنية؟' },
      { german: 'Nein, nimm den Kochlöffel, damit die Pfanne nicht kratzt.', arabic: 'لا، خذ ملعقة الطهي الخشبية حتى لا تُخدش المقلاة.' },
      { german: 'Ich schlage jetzt die Eier mit dem Schneebesen.', arabic: 'أخفق البيض الآن بمضرب البيض اليدوي.' },
      { german: 'Gut, und bestreiche den Teig danach mit dem Pinsel.', arabic: 'جيد، ثم ادهن العجين بالفرشاة.' }
    ]
  },
  {
    id: 12,
    sourceGroup: 'StirMeasure',
    titleAr: 'التصفية والغرف',
    titleDe: 'Abgießen und Schöpfen',
    lines: [
      { german: 'Sind die Nudeln gar?', arabic: 'هل نضجت المكرونة؟' },
      { german: 'Ja, gieße sie bitte durch das Sieb ab.', arabic: 'نعم، صفّها في المصفاة من فضلك.' },
      { german: 'Und die Suppe?', arabic: 'والشوربة؟' },
      { german: 'Fülle die Teller mit der Schöpfkelle.', arabic: 'املأ الأطباق بالمغرفة.' }
    ]
  },
  {
    id: 13,
    sourceGroup: 'StirMeasure',
    titleAr: 'المقادير وفتح العلب',
    titleDe: 'Messen und Dosen öffnen',
    lines: [
      { german: 'Wie viel Milch brauche ich für das Rezept?', arabic: 'كم حليبًا أحتاج للوصفة؟' },
      { german: 'Miss 200 Milliliter im Messbecher und wiege das Mehl.', arabic: 'قِس 200 مل في الكوب المعياري وزنِ الدقيق بالميزان.' },
      { german: 'Soll ich die Bohnen-Dose öffnen?', arabic: 'هل أفتح علبة الفاصوليا؟' },
      { german: 'Ja, mit dem Dosenöffner, und nutze den Trichter fürs Öl.', arabic: 'نعم، بفتاحة المعلبات، واستخدم القمع للزيت.' }
    ]
  },
  {
    id: 14,
    sourceGroup: 'Appliances',
    titleAr: 'تشغيل الفرن والميكروويف',
    titleDe: 'Ofen und Mikrowelle nutzen',
    lines: [
      { german: 'Auf welcher Stufe steht der Herd?', arabic: 'على أي درجة البوتاجاز؟' },
      { german: 'Auf Stufe drei, und der Backofen heizt schon vor.', arabic: 'على الدرجة الثالثة، والفرن يسخن مسبقًا.' },
      { german: 'Kann ich das Essen von gestern schnell warm machen?', arabic: 'هل يمكنني تسخين أكل الأمس بسرعة؟' },
      { german: 'Ja, in der Mikrowelle, und mach die Dunstabzugshaube an.', arabic: 'نعم، في الميكروويف، وشغّل شفاط المطبخ.' }
    ]
  },
  {
    id: 15,
    sourceGroup: 'Appliances',
    titleAr: 'الثلاجة وغسالة الأطباق',
    titleDe: 'Kühlschrank und Spülmaschine',
    lines: [
      { german: 'Wo ist die Milch?', arabic: 'أين الحليب؟' },
      { german: 'Im Kühlschrank, und das Fleisch liegt im Gefrierschrank.', arabic: 'في الثلاجة، واللحم في الديب فريزر.' },
      { german: 'Ist die Spülmaschine schon fertig?', arabic: 'هل انتهت غسالة الأطباق؟' },
      { german: 'Ja, wir können den Geschirrspüler jetzt ausräumen.', arabic: 'نعم، يمكننا تفريغ غسالة الأطباق الآن.' }
    ]
  },
  {
    id: 16,
    sourceGroup: 'Appliances',
    titleAr: 'القلي الصحي والشواء',
    titleDe: 'Heißluftfritteuse und Grill',
    lines: [
      { german: 'Wie machen wir die Pommes heute?', arabic: 'كيف نعمل البطاطس اليوم؟' },
      { german: 'In der Heißluftfritteuse, da braucht man kaum Öl.', arabic: 'في القلاية الهوائية، نحتاج زيتًا قليلًا جدًا.' },
      { german: 'Und das Hähnchen?', arabic: 'والدجاج؟' },
      { german: 'Auf dem Grill oder Tischgrill, und der Reiskocher läuft schon.', arabic: 'على الشواية، وطباخ الأرز يعمل بالفعل.' }
    ]
  },
  {
    id: 17,
    sourceGroup: 'Appliances',
    titleAr: 'الفطور السريع',
    titleDe: 'Schnelles Frühstück',
    lines: [
      { german: 'Wer macht heute das Frühstück?', arabic: 'مَن سيُعد الفطور اليوم؟' },
      { german: 'Ich: die Eier sind im Eierkocher und das Brot im Toaster.', arabic: 'أنا: البيض في السلاّقة والخبز في التوستر.' },
      { german: 'Machen wir auch warme Sandwiches?', arabic: 'هل نعمل ساندويتشات ساخنة أيضًا؟' },
      { german: 'Ja, im Sandwichmaker, und das Gemüse im Dampfgarer.', arabic: 'نعم، في صانعة الساندويتش، والخضار بالبخار.' }
    ]
  },
  {
    id: 18,
    sourceGroup: 'Appliances',
    titleAr: 'الخلط والعجن والعصير',
    titleDe: 'Mixen und Entsaften',
    lines: [
      { german: 'Wie pürieren wir die heiße Suppe?', arabic: 'كيف نخلط الشوربة الساخنة؟' },
      { german: 'Mit dem Stabmixer, und für Smoothies den Standmixer.', arabic: 'بالهاند بلندر، وللسموذي الخلاط الدورقي.' },
      { german: 'Wer knetet den Teig?', arabic: 'مَن سيعجن العجين؟' },
      { german: 'Die Küchenmaschine, und der Entsafter macht frischen Saft.', arabic: 'محضر الطعام، والعصارة تعمل عصيرًا طازجًا.' }
    ]
  },
  {
    id: 19,
    sourceGroup: 'Appliances',
    titleAr: 'تحضير القهوة والشاي',
    titleDe: 'Kaffee und Tee zubereiten',
    lines: [
      { german: 'Hast du schon Wasser aufgekocht?', arabic: 'هل غليت الماء؟' },
      { german: 'Ja, der Wasserkocher war sehr schnell.', arabic: 'نعم، الغلاية كانت سريعة جدًا.' },
      { german: 'Ich mahle noch die Bohnen in der Kaffeemühle.', arabic: 'سأطحن الحبوب في مطحنة القهوة.' },
      { german: 'Super, die Kaffeemaschine und der Milchaufschäumer sind bereit.', arabic: 'رائع، ماكينة القهوة وصانع الرغوة جاهزان.' }
    ]
  },
  {
    id: 20,
    sourceGroup: 'Furniture',
    titleAr: 'تصميم ومساحة المطبخ',
    titleDe: 'Küchenbereich und Möbel',
    lines: [
      { german: 'Wo steht der Tisch in eurer Küche?', arabic: 'أين تقف الطاولة في مطبخكم؟' },
      { german: 'In der Mitte mit vier Stühlen, und die Spüle ist am Fenster.', arabic: 'في المنتصف مع أربعة كراسي، والحوض عند النافذة.' },
      { german: 'Tropft der Wasserhahn noch?', arabic: 'هل ما زال الصنبور ينقّط؟' },
      { german: 'Ein bisschen, aber wir wischen die Arbeitsplatte trotzdem ab.', arabic: 'قليلًا، لكننا نمسح سطح العمل على أي حال.' }
    ]
  },
  {
    id: 21,
    sourceGroup: 'Furniture',
    titleAr: 'ترتيب الدواليب',
    titleDe: 'Schränke aufräumen',
    lines: [
      { german: 'Wohin kommen die Tassen?', arabic: 'أين نضع الفناجين؟' },
      { german: 'In den Hängeschrank oben.', arabic: 'في الدولاب العلوي.' },
      { german: 'Und die großen Töpfe?', arabic: 'والحلل الكبيرة؟' },
      { german: 'In den Unterschrank, und die Gläser in den Küchenschrank.', arabic: 'في الدولاب السفلي، والأكواب في دولاب المطبخ.' }
    ]
  },
  {
    id: 22,
    sourceGroup: 'Storage',
    titleAr: 'حفظ الطعام والتجفيف',
    titleDe: 'Aufbewahren und Abtropfen',
    lines: [
      { german: 'Wo bewahren wir Reis und Brot auf?', arabic: 'أين نحفظ الأرز والخبز؟' },
      { german: 'Reis in der Vorratsdose und Brot im Brotkasten.', arabic: 'الأرز في علبة الحفظ والخبز في علبة الخبز.' },
      { german: 'Wohin mit den nassen Tellern?', arabic: 'أين نضع الأطباق المبللة؟' },
      { german: 'Ins Abtropfgestell neben dem Küchenrollenhalter.', arabic: 'في حامل التجفيف بجانب حامل مناديل المطبخ.' }
    ]
  },
  {
    id: 23,
    sourceGroup: 'Storage',
    titleAr: 'التغليف والتفريز',
    titleDe: 'Einfrieren und Verpacken',
    lines: [
      { german: 'Wie frieren wir das Gemüse ein?', arabic: 'كيف نجمّد الخضار؟' },
      { german: 'In Gefrierbeuteln, und den Fisch wickeln wir in Alufolie.', arabic: 'في أكياس التفريز، ونلف السمك بورق الألومنيوم.' },
      { german: 'Deckst du die Schüssel ab?', arabic: 'هل ستغطي الوعاء؟' },
      { german: 'Ja, mit Frischhaltefolie, und Backpapier kommt aufs Blech.', arabic: 'نعم، بنايلون التغليف، وورق الزبدة على الصاج.' }
    ]
  },
  {
    id: 24,
    sourceGroup: 'Cleaning',
    titleAr: 'التنظيف والقمامة',
    titleDe: 'Saubermachen und Müll',
    lines: [
      { german: 'Der Mülleimer ist voll, hast du einen Müllbeutel?', arabic: 'سلة المهملات ممتلئة، هل معك كيس قمامة؟' },
      { german: 'Ja, ich bringe den Müll gleich zur Mülltonne.', arabic: 'نعم، سآخذ القمامة إلى الحاوية حالًا.' },
      { german: 'Wie spülen wir die Gläser am besten?', arabic: 'ما أفضل طريقة لغسل الأكواب؟' },
      { german: 'Mit Spülmittel, Küchenschwamm und Spülbürste.', arabic: 'بسائل الأطباق والإسفنجة وفرشاة الغسيل.' }
    ]
  },
  {
    id: 25,
    sourceGroup: 'Cleaning',
    titleAr: 'الحماية أثناء الطبخ والتنظيف',
    titleDe: 'Schutz beim Putzen und Kochen',
    lines: [
      { german: 'Ich putze jetzt das Bad und die Spüle.', arabic: 'سأنظف الآن الحمام والحوض.' },
      { german: 'Zieh lieber Haushaltshandschuhe an.', arabic: 'الأفضل أن ترتدي قفازات التنظيف.' },
      { german: 'Und für den heißen Topf?', arabic: 'وللحلة الساخنة؟' },
      { german: 'Nimm den Topflappen, und beim Kochen eine Schürze.', arabic: 'خذ الماسك الحراري، وعند الطبخ ارتدِ مريلة.' }
    ]
  },
  {
    id: 26,
    sourceGroup: 'Appliances',
    titleAr: 'الحرارة والتهوية والآيس كريم',
    titleDe: 'Temperatur, Luft und Eis',
    lines: [
      { german: 'Ist das Fleisch innen schon gar?', arabic: 'هل نضج اللحم من الداخل؟' },
      { german: 'Das Fleischthermometer zeigt die genaue Temperatur.', arabic: 'ميزان حرارة اللحوم يظهر الحرارة الدقيقة.' },
      { german: 'Hier ist es ziemlich warm in der Küche.', arabic: 'الجو حار جدًا هنا في المطبخ.' },
      { german: 'Ich mache den Standventilator an, und danach gibt es Eis.', arabic: 'سأشغّل المروحة، وبعدها نأكل آيس كريم.' }
    ]
  },
  {
    id: 27,
    sourceGroup: 'HalalHaram',
    titleAr: 'الخمر والنبيذ حرام',
    titleDe: 'Alkohol und Wein sind verboten',
    lines: [
      { german: 'Ist in dieser Soße Wein oder Alkohol?', arabic: 'هل في هذه الصلصة نبيذ أو كحول؟' },
      { german: 'Nein, im Islam sind Alkohol und Wein verboten.', arabic: 'لا، في الإسلام الخمر والنبيذ حرام.' },
      { german: 'Was trinken wir stattdessen?', arabic: 'ماذا نشرب بدلًا من ذلك؟' },
      { german: 'Nur Saft, Tee oder Wasser.', arabic: 'فقط عصيرًا أو شايًا أو ماءً.' }
    ]
  },
  {
    id: 28,
    sourceGroup: 'HalalHaram',
    titleAr: 'لحم الخنزير حرام',
    titleDe: 'Schweinefleisch ist verboten',
    lines: [
      { german: 'Ist in diesem Gericht Schweinefleisch?', arabic: 'هل في هذا الطبق لحم خنزير؟' },
      { german: 'Ja, im Islam ist Schweinefleisch verboten.', arabic: 'نعم، في الإسلام لحم الخنزير حرام.' },
      { german: 'Dann esse ich es nicht.', arabic: 'إذًا لن آكله.' },
      { german: 'Gute Entscheidung, wir essen nur Halal-Fleisch.', arabic: 'قرار سليم، نحن نأكل لحمًا حلالًا فقط.' }
    ]
  }
];

export default function KuecheDialogePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFullConversation = (conv) => {
    const fullText = [conv.titleDe, ...conv.lines.map((line) => line.german)].join('. ');
    speakGerman(fullText);
  };

  const renderColoredGerman = (textStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#ffffff',
      die: '#ec4899'
    };

    return textStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>{' '}
        </React.Fragment>
      );
    });
  };

  const filteredData = kitchenDialogeData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { direction: ltr; position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 20px 16px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; color: inherit; background: transparent; box-sizing: border-box; user-select: none; transition: border-color 0.2s ease; margin-bottom: 15px; cursor: pointer; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; font-size: 24px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 26px; height: 22px; padding: 0 6px; border-radius: 12px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; cursor: pointer; }
        .question-block { width: 100%; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; cursor: pointer; }
        .question-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 1.0rem; font-weight: 800; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .question-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 1.05rem; font-weight: 900; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
        .answers-box { width: 100%; margin-top: 10px; margin-bottom: 6px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 10px; }
        .answer-row { width: 100%; padding: 10px 14px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); background: transparent; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; box-sizing: border-box; cursor: pointer; transition: border-color 0.18s ease; }
        .answer-row:hover { border-color: #00bfff; }
        .answer-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 0.92rem; font-weight: 700; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .answer-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 0.95rem; font-weight: 800; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
      `}</style>

      <h1 className="page-title">محادثات أدوات وأجهزة ومستلزمات المطبخ</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن أداة، جهاز، رقم، أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div key={conv.id} className="vocab-card" onClick={() => speakGerman(conv.titleDe)}>
            <div className="item-number" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              {conv.id}
            </div>
            <div className="top-speaker-badge" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              <span>🔊</span>
            </div>
            <div className="question-block" onClick={(e) => { e.stopPropagation(); speakGerman(conv.titleDe); }}>
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>
            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div key={idx} className="answer-row" onClick={(e) => { e.stopPropagation(); speakGerman(line.german); }}>
                  <div className="answer-german">{renderColoredGerman(line.german)}</div>
                  <div className="answer-arabic">{line.arabic}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}