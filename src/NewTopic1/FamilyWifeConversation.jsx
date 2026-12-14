import React, { useState } from 'react';

const familyConversationsData = [
  {
    id: 1,
    titleAr: 'من أنتِ؟',
    titleDe: 'Wer bist du?',
    lines: [
      { german: 'Loeay, mein Schatz, ich liebe dich!', arabic: 'لؤي حبيبي أنا أحبك!' },
      { german: 'Was willst du? Weg von meinem Geld!', arabic: 'ماذا تريدين؟ ابتعدي عن نقودي!' },
      { german: 'Du bist mein Mann, also ist es mein Geld!', arabic: 'أنت زوجي، إذًا هي نقودي!' },
      { german: 'Nein, ich kenne dich nicht! Wer bist du?', arabic: 'لا، أنا لا أعرفك! من أنتِ؟' }
    ]
  },
  {
    id: 2,
    titleAr: 'السيارة والخطر',
    titleDe: 'Das Auto und die Gefahr',
    lines: [
      { german: 'Mein lieber Mann, ich will dein Auto.', arabic: 'زوجي العزيز، أريد سيارتك.' },
      { german: 'Nein.', arabic: 'لا.' },
      { german: 'Hast du Angst um mich, dass ich einen Unfall mache?', arabic: 'هل تخاف عليّ من أن أتسبب في حادث؟' },
      { german: 'Nein, ich habe Angst um die Menschen und das Auto zusammen!', arabic: 'لا، أنا خائف على الأشخاص والسيارة الاثنين معًا!' }
    ]
  },
  {
    id: 3,
    titleAr: 'طلب النقود من الأخ',
    titleDe: 'Nach Geld fragen',
    lines: [
      { german: 'Mein schöner Bruder Loeay, ich bin deine Schwester.', arabic: 'أخي لؤي الجميل، أنا أختك.' },
      { german: 'Was willst du?', arabic: 'ماذا تريدين؟' },
      { german: 'Ich will Geld.', arabic: 'أريد نقودًا.' },
      { german: 'Nein.', arabic: 'لا.' }
    ]
  },
  {
    id: 4,
    titleAr: 'طلب الملابس الجديدة',
    titleDe: 'Nach neuen Klamotten fragen',
    lines: [
      { german: 'Meine liebe Schwester, ich bin deine Schwester.', arabic: 'أختي العزيزة، أنا أختك.' },
      { german: 'Was willst du?', arabic: 'ماذا تريدين؟' },
      { german: 'Ich will deine neuen Kleider.', arabic: 'أريد ملابسك الجديدة.' },
      { german: 'Nein, du Bettlerin!', arabic: 'لا أيتها المتسولة!' }
    ]
  },
  {
    id: 5,
    titleAr: 'بطاقة البنك',
    titleDe: 'Die Bankkarte',
    lines: [
      { german: 'Gib mir mal kurz deine Bankkarte.', arabic: 'هات كارت البنك بتاعك ثانية.' },
      { german: 'Wofür denn schon wieder?', arabic: 'عشان إيه تاني؟' },
      { german: 'Nur ein kleines Kleid kaufen.', arabic: 'أشتري فستان صغير بس.' },
      { german: 'Klein?! Letztes Mal war es ein halbes Gehalt!', arabic: 'صغير؟! المرة اللي فاتت كان نص المرتب!' }
    ]
  },
  {
    id: 6,
    titleAr: 'على الحساب',
    titleDe: 'Auf meine Kosten',
    lines: [
      { german: 'Ich habe heute etwas für uns bestellt.', arabic: 'أنا طلبت حاجة لينا النهاردة.' },
      { german: 'Sehr lieb von dir! Was gibt es?', arabic: 'يا سلام على الذوق! أكل إيه؟' },
      { german: 'Pizza, und du zahlst.', arabic: 'بيتزا، وأنت اللي هتدفع.' },
      { german: 'Aha! Das ist also „für uns“!', arabic: 'آها! ده اسمه «لينا» بقى!' }
    ]
  },
  {
    id: 7,
    titleAr: 'الحمية الغذائية',
    titleDe: 'Die Diät',
    lines: [
      { german: 'Ab heute mache ich Diät.', arabic: 'من النهاردة هعمل دايت.' },
      { german: 'Wirklich? Schon wieder?', arabic: 'بجد؟ تاني؟' },
      { german: 'Ja, nur Salat und Wasser.', arabic: 'آه، سلطة ومية بس.' },
      { german: 'Und was ist das Stück Kuchen in deiner Hand?', arabic: 'وإيه حتة الكيك اللي في إيدك دي؟' }
    ]
  },
  {
    id: 8,
    titleAr: 'تأخير الرد',
    titleDe: 'Späte Antwort',
    lines: [
      { german: 'Warum hast du zwei Stunden nicht geantwortet?', arabic: 'مردتش ليه بقى لك ساعتين؟' },
      { german: 'Ich habe geschlafen!', arabic: 'كنت نايم!' },
      { german: 'Und warum bist du online?', arabic: 'وأونلاين ليه طيب؟' },
      { german: 'Das ist ein Bug im System!', arabic: 'ده عيب تقني في السيستم!' }
    ]
  },
  {
    id: 9,
    titleAr: 'مفاتيح البيت',
    titleDe: 'Die Hausschlüssel',
    lines: [
      { german: 'Hast du deinen Schlüssel dabei?', arabic: 'مفتاحك معاك؟' },
      { german: 'Nein, ich habe ihn vergessen.', arabic: 'لأ، نسيته.' },
      { german: 'Und wer macht mir auf, wenn ich später komme?', arabic: 'ومين هيفتح لي لما أرجع متأخر؟' },
      { german: 'Die Geister machen dir bestimmt auf!', arabic: 'أكيد العفاريت هيفتحوا لك!' }
    ]
  },
  {
    id: 10,
    titleAr: 'دور التنظيف',
    titleDe: 'Putztag',
    lines: [
      { german: 'Heute ist dein Tag zum Aufräumen.', arabic: 'النهاردة دورك تروّق.' },
      { german: 'Warum immer ich?', arabic: 'اشمعنى أنا دايمًا؟' },
      { german: 'Weil ich gestern gekocht habe.', arabic: 'عشان أنا طبخت امبارح.' },
      { german: 'Ein Stück Brot ist kein Kochen!', arabic: 'لقمة عيش مش طبخ!' }
    ]
  },
  {
    id: 11,
    titleAr: 'في المطبخ',
    titleDe: 'In der Küche',
    lines: [
      { german: 'Riechst du das? Es brennt!', arabic: 'شامم الريحة؟ الأكل بيتحرق!' },
      { german: 'Ich habe doch nur kurz aufs Handy geschaut!', arabic: 'ما أنا بصيت في الموبايل ثانية بس!' },
      { german: 'Die Pfanne ist schwarz!', arabic: 'الطاسة بقت فحمة!' },
      { german: 'Das ist jetzt „Grillgeschmack“!', arabic: 'ده بقى اسمه «طعم المشوي»!' }
    ]
  },
  {
    id: 12,
    titleAr: 'الاستعداد للخروج',
    titleDe: 'Fertig in fünf Minuten',
    lines: [
      { german: 'Bist du fertig? Wir müssen los!', arabic: 'جاهز؟ لازم نمشي!' },
      { german: 'Noch fünf Minuten!', arabic: 'خمس دقايق بس!' },
      { german: 'Das hast du vor einer halben Stunde gesagt.', arabic: 'أنت قايل كده من نص ساعة.' },
      { german: 'Die Zeit vergeht halt schnell!', arabic: 'الوقت بيجري بقى!' }
    ]
  },
  {
    id: 13,
    titleAr: 'البطانية في الشتاء',
    titleDe: 'Die Decke im Winter',
    lines: [
      { german: 'Warum hast du die ganze Decke genommen?', arabic: 'واخد البطانية كلها لوحدك ليه؟' },
      { german: 'Mir war kalt!', arabic: 'كنت بردان!' },
      { german: 'Und ich bin hier zu Eis geworden!', arabic: 'وأنا هنا بقيت تلجة!' },
      { german: 'Komm näher, dann wird dir warm.', arabic: 'قرب شوية وهتدفي.' }
    ]
  },
  {
    id: 14,
    titleAr: 'مشكلة في التلفزيون',
    titleDe: 'Kein Bild am Fernseher',
    lines: [
      { german: 'Der Fernseher geht nicht an!', arabic: 'التلفزيون مش بيشتغل!' },
      { german: 'Hast du den Stecker reingesteckt?', arabic: 'حطيت الفيشة في الكهرباء؟' },
      { german: 'Ach... ich dachte, er läuft mit WLAN!', arabic: 'آه... أنا فكرته شغال بالواي فاي!' },
      { german: 'Manchmal frage ich mich echt, warum ich dich geheiratet habe!', arabic: 'أحيانًا بسأل نفسي بجد ليه اتجوزتك!' }
    ]
  },
  {
    id: 15,
    titleAr: 'تأخير الغداء',
    titleDe: 'Das Essen dauert',
    lines: [
      { german: 'Wie lange dauert das Essen noch?', arabic: 'الأكل فاضل له قد إيه؟' },
      { german: 'Gleich, nur noch zehn Minuten.', arabic: 'شوية، عشر دقايق بس.' },
      { german: 'Das hast du vor einer Stunde gesagt!', arabic: 'أنت قايل كده من ساعة!' },
      { german: 'Die Zeit ist schnell in der Küche!', arabic: 'الوقت سريع في المطبخ!' }
    ]
  },
  {
    id: 16,
    titleAr: 'نسيان طلب مهم',
    titleDe: 'Etwas Wichtiges vergessen',
    lines: [
      { german: 'Hast du das Brot gekauft?', arabic: 'اشتريت العيش؟' },
      { german: 'Ähm... ich habe Schokolade gekauft.', arabic: 'إمم... أنا اشتريت شوكولاتة.' },
      { german: 'Wie soll ich ohne Brot frühstücken?!', arabic: 'هفطر إزاي من غير عيش؟!' },
      { german: 'Mit Schokolade natürlich!', arabic: 'بالشوكولاتة طبعًا!' }
    ]
  },
  {
    id: 17,
    titleAr: 'الترتيب قبل الضيوف',
    titleDe: 'Aufräumen vor Gästen',
    lines: [
      { german: 'In zehn Minuten kommen Gäste!', arabic: 'الضيوف جايين كمان عشر دقايق!' },
      { german: 'Wohin mit all diesen Sachen?!', arabic: 'نودي الحاجات دي كلها فين؟!' },
      { german: 'Schnell in den Schrank damit!', arabic: 'بسرعة في الدولاب!' },
      { german: 'Perfekt, wie neu!', arabic: 'ممتاز، كأنه جديد!' }
    ]
  },
  {
    id: 18,
    titleAr: 'الواي فاي فصل',
    titleDe: 'Das WLAN ist weg',
    lines: [
      { german: 'Das WLAN geht nicht! Familie in Gefahr!', arabic: 'الواي فاي فاصل! العيلة في خطر!' },
      { german: 'Hast du den Router ausgemacht?', arabic: 'أنت طفيت الراوتر؟' },
      { german: 'Ich wollte nur Staub wischen!', arabic: 'أنا كنت بمسح التراب بس!' },
      { german: 'Das ist ein Staatsverbrechen im Haus!', arabic: 'دي جريمة عظمى في البيت!' }
    ]
  },
  {
    id: 19,
    titleAr: 'أين حذائي الثاني؟',
    titleDe: 'Wo ist der zweite Schuh?',
    lines: [
      { german: 'Ich habe nur einen Schuh!', arabic: 'معايا فردة حذاء واحدة بس!' },
      { german: 'Wo ist der andere?', arabic: 'الفردة التانية فين؟' },
      { german: 'Vielleicht ist er ausgewandert!', arabic: 'يمكن هاجرت!' },
      { german: 'Schau mal unter dem Tisch, du Genie!', arabic: 'بص تحت الترابيزة يا عبقري!' }
    ]
  },
  {
    id: 20,
    titleAr: 'مشكلة الملح في الأكل',
    titleDe: 'Zu viel Salz im Essen',
    lines: [
      { german: 'Wer hat das Salzfass ins Essen geworfen?!', arabic: 'مين اللي وقع الملاحة في الأكل؟!' },
      { german: 'Ich habe nur ein bisschen gestreut!', arabic: 'أنا رشيت شوية صغيرين بس!' },
      { german: 'Das ist kein Essen, das ist das Tote Meer!', arabic: 'ده مش أكل، ده البحر الميت!' },
      { german: 'Dann trink viel Wasser dazu!', arabic: 'اشرب معاه مية كتير بقى!' }
    ]
  },
  {
    id: 21,
    titleAr: 'خناقة الريموت',
    titleDe: 'Streit um die Fernbedienung',
    lines: [
      { german: 'Gib mir die Fernbedienung zurück!', arabic: 'هات الريموت تاني!' },
      { german: 'Nein, ich schaue gerade!', arabic: 'لأ، أنا بتفرج دلوقتي!' },
      { german: 'Du schläfst doch mit offenen Augen!', arabic: 'ده أنت نايم وعينيك مفتوحة!' },
      { german: 'Ich kontrolliere nur die Qualität!', arabic: 'أنا براجع الجودة بس!' }
    ]
  },
  {
    id: 22,
    titleAr: 'نسيان قفل الشباك',
    titleDe: 'Fenster offen gelassen',
    lines: [
      { german: 'Warum ist das Fenster offen und es regnet?!', arabic: 'الشباك مفتوح ليه والدنيا بتمطر؟!' },
      { german: 'Ich wollte frische Luft für die Gardinen!', arabic: 'كنت عايز أدي الستارة هوا نضيف!' },
      { german: 'Jetzt sind sie nass bis auf die Knochen!', arabic: 'ده اتبلت لحد العظم!' },
      { german: 'Sie sparen jetzt das Waschen!', arabic: 'كده وفرنا الغسيل!' }
    ]
  },
  {
    id: 23,
    titleAr: 'من خلّص الحليب؟',
    titleDe: 'Wer hat die Milch leer gemacht?',
    lines: [
      { german: 'Die Milchpackung ist leer, aber im Kühlschrank!', arabic: 'علبة اللبن فاضية بس محطوطة في التلاجة!' },
      { german: 'Wer macht so was?!', arabic: 'مين بيعمل كده؟!' },
      { german: 'Ich wollte ihr Hoffnung geben!', arabic: 'كنت بديها أمل!' },
      { german: 'Hoffnung macht keinen Kaffee!', arabic: 'الأمل مش بيعمل قهوة!' }
    ]
  },
  {
    id: 24,
    titleAr: 'تأخير الاستحمام',
    titleDe: 'Zu lange im Bad',
    lines: [
      { german: 'Du bist im Bad! Worüber denkst du nach?', arabic: 'أنت في الحمام! بتفكر في إيه؟' },
      { german: 'Ich denke über das Leben nach!', arabic: 'بفكر في الحياة!' },
      { german: 'Denk draußen, ich muss dringend rein!', arabic: 'فكر بره، أنا محتاج أدخل ضروري!' },
      { german: 'Große Gedanken brauchen Zeit!', arabic: 'الأفكار العظيمة محتاجة وقت!' }
    ]
  },
  {
    id: 25,
    titleAr: 'مشكلة المنبه في الصباح',
    titleDe: 'Der Wecker am Morgen',
    lines: [
      { german: 'Dein Wecker klingelt seit einer Stunde!', arabic: 'المنبه بتاعك بيرن من ساعة!' },
      { german: 'Er singt mir ein schönes Morgenlied!', arabic: 'بيغني لي أغنية صباحية حلوة!' },
      { german: 'Die Nachbarn singen gleich mit!', arabic: 'الجيران هيغنوا معاه كمان شوية!' },
      { german: 'Dann wird es ein Radio für die Straße!', arabic: 'يبقى كده بقينا راديو للشارع!' }
    ]
  },
  {
    id: 26,
    titleAr: 'اتهام كاذب على الكيك',
    titleDe: 'Wer war es?',
    lines: [
      { german: 'Wo ist das letzte Stück Schokokuchen?', arabic: 'فين آخر حتة كيك شوكولاتة؟' },
      { german: 'Ich habe sie nicht gesehen!', arabic: 'أنا مشفتهاش!' },
      { german: 'Warum hast du Schokolade an der Nase?!', arabic: 'طب ليه في شوكولاتة على مناخيرك؟!' },
      { german: 'Das ist... ein Schatten!', arabic: 'ده... ظل!' }
    ]
  },
  {
    id: 27,
    titleAr: 'خناقة المواعين',
    titleDe: 'Wer spült das Geschirr?',
    lines: [
      { german: 'Der Berg Geschirr wird immer größer!', arabic: 'جبل المواعين بيكبر أكتر وأكتر!' },
      { german: 'Ich sehe keinen Berg, nur Kunst!', arabic: 'أنا مش شايف جبل، أنا شايف فن!' },
      { german: 'Kunst wäscht sich nicht von allein!', arabic: 'الفن مش بيغسل نفسه لوحده!' },
      { german: 'Dann nennen wir es „moderne Kunst“!', arabic: 'خلاص نسميه «فن حديث»!' }
    ]
  },
  {
    id: 28,
    titleAr: 'شحن اللابتوب',
    titleDe: 'Der Laptop lädt nicht',
    lines: [
      { german: 'Mein Laptop lädt überhaupt nicht!', arabic: 'اللابتوب بتاعي مش بيشحن خالص!' },
      { german: 'Ist das Kabel in der Steckdose?', arabic: 'السلك محطوط في الفيشة؟' },
      { german: 'Nein, es hängt in der Luft.', arabic: 'لأ، معلق في الهوا.' },
      { german: 'Kein Wunder, die Luft hat keinen Strom!', arabic: 'يا سلام، الهوا ما فيهوش كهرباء!' }
    ]
  },
  {
    id: 29,
    titleAr: 'اختفاء الفردة التانية',
    titleDe: 'Die verschwundene Socke',
    lines: [
      { german: 'Wo ist meine andere Socke?!', arabic: 'فردة الشراب التانية بتاعتي فين؟!' },
      { german: 'Vielleicht ist sie in den Urlaub gefahren.', arabic: 'يمكن طلعت إجازة.' },
      { german: 'Ohne mich?! Das ist Verrat!', arabic: 'من غيري؟! دي خيانة!' },
      { german: 'Sie schickt dir bestimmt eine Karte!', arabic: 'أكيد هتبعت لك كارت معايدة!' }
    ]
  },
  {
    id: 30,
    titleAr: 'جوع بعد الغداء بخمس دقائق',
    titleDe: 'Schon wieder Hunger',
    lines: [
      { german: 'Was gibt es heute zum Essen?', arabic: 'هناكل إيه النهاردة؟' },
      { german: 'Wir haben doch vor fünf Minuten gegessen!', arabic: 'ده إحنا لسه واكلين من خمس دقايق!' },
      { german: 'Das war das Vorspiel für den Hunger!', arabic: 'ده كان تسخين للجوع!' },
      { german: 'Dein Magen hat ein kurzes Gedächtnis!', arabic: 'معدتك ذاكرتها قصيرة جدًا!' }
    ]
  },
  {
    id: 31,
    titleAr: 'مش نايم ده تركيز',
    titleDe: 'Ich schlafe nicht!',
    lines: [
      { german: 'Du schläfst ja beim Fernsehen!', arabic: 'ده أنت نايم وأنت بتتفرج!' },
      { german: 'Ich schlafe nicht, ich höre mit den Augen zu!', arabic: 'أنا مش نايم، أنا بسمع وعيني مقفولة!' },
      { german: 'Und warum schnarchst du?!', arabic: 'وأنت بتشخر ليه طيب؟!' },
      { german: 'Das ist... ein tiefer Atemzug!', arabic: 'ده... نفس عميق!' }
    ]
  },
  {
    id: 32,
    titleAr: 'فويس نوت طويل جدًا',
    titleDe: 'Eine sehr lange Sprachnachricht',
    lines: [
      { german: 'Ich habe dir eine Sprachnachricht geschickt!', arabic: 'بعت لك رسالة صوتية!' },
      { german: 'Warum ist sie vier Minuten lang?!', arabic: 'طويلة أربع دقايق ليه؟!' },
      { german: 'Es gab viele Details zu erzählen!', arabic: 'كان في تفاصيل كتير لازم تتحكي!' },
      { german: 'Schick mir bitte eine Zusammenfassung in einem Satz!', arabic: 'ابعت لي ملخص في جملة واحدة من فضلك!' }
    ]
  },
  {
    id: 33,
    titleAr: 'فين نظارتي وهي فوق الرأس',
    titleDe: 'Wo ist meine Brille?',
    lines: [
      { german: 'Hat jemand meine Brille gesehen?', arabic: 'حد شاف النضارة بتاعتي؟' },
      { german: 'Sie ist doch auf deinem Kopf!', arabic: 'ما هي فوق راسك أصلًا!' },
      { german: 'Warum hat sie sich da versteckt?!', arabic: 'وهي استخبت هناك ليه؟!' },
      { german: 'Sie wollte mal oben sein!', arabic: 'حبت تغير جو وتطلع فوق!' }
    ]
  },
  {
    id: 34,
    titleAr: 'رسالة في الجروب الغلط',
    titleDe: 'Falsche Gruppe erwischt',
    lines: [
      { german: 'Oh nein, ich habe in die Familiengruppe geschrieben!', arabic: 'يا ساتر، أنا كتبت في جروب العيلة بالغلط!' },
      { german: 'Was hast du denn geschickt?!', arabic: 'بعت إيه طيب؟!' },
      { german: '„Ich koche heute nicht, wir bestellen!“', arabic: '«أنا مش هطبخ النهاردة، إحنا هنطلب أكل!»' },
      { german: 'Alle warten jetzt auf das Essen!', arabic: 'الكل مستني الأكل دلوقتي!' }
    ]
  }
];

export default function FamilieGesprachePage() {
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
      das: '#22c55e',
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
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = familyConversationsData.filter(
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
        .page-title {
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
          direction: ltr;
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 20px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
          cursor: pointer;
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
          cursor: pointer;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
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
          cursor: pointer;
        }
        .question-block {
          width: 100%;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          cursor: pointer;
        }
        .question-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 1.0rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .question-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 1.05rem;
          font-weight: 900;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answers-box {
          width: 100%;
          margin-top: 10px;
          margin-bottom: 6px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .answer-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          box-sizing: border-box;
          cursor: pointer;
          transition: border-color 0.18s ease;
        }
        .answer-row:hover {
          border-color: #00bfff;
        }
        .answer-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answer-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 0.95rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
      `}</style>

      <h1 className="page-title">محادثات العائلة باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div
            key={conv.id}
            className="vocab-card"
            onClick={() => speakGerman(conv.titleDe)}
          >
            <div
              className="item-number"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              {conv.id}
            </div>

            <div
              className="top-speaker-badge"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              <span className="speaker-flip-left">🔊</span>
            </div>

            <div
              className="question-block"
              onClick={(e) => {
                e.stopPropagation();
                speakGerman(conv.titleDe);
              }}
            >
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>

            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div
                  key={idx}
                  className="answer-row"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(line.german);
                  }}
                >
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