import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'cooking-prep-actions',
    title: 'الطبخ والتحضير والتذوق — Kochen, Vorbereiten & Abschmecken',
    questions: [
      {
        id: 1,
        questionGerman: 'Was kochst du und wer hilft dir in der Küche?',
        questionArabic: 'ماذا تطبخ ومن يساعدك في المطبخ؟',
        answers: [
          { german: 'Ich koche heute Abend.', arabic: 'سأطبخ هذا المساء.' },
          { german: 'Ich koche morgen für Freunde.', arabic: 'سأطبخ غدًا للأصدقاء.' },
          { german: 'Ich koche gern Pasta.', arabic: 'أحب طهي المعكرونة.' },
          { german: 'Ich koche mit wenig Fett.', arabic: 'أطبخ بقليل من الدهون.' },
          { german: 'Wer kocht heute das Mittagessen?', arabic: 'من سيطبخ الغداء اليوم؟' },
          { german: 'Mein Vater kocht heute.', arabic: 'أبي سيطبخ اليوم.' },
          { german: 'Ich helfe ihm in der Küche.', arabic: 'أساعده في المطبخ.' },
          { german: 'Meine Mutter macht einen frischen Salat.', arabic: 'أمي تحضر سلطة طازجة.' },
          { german: 'Meine Mutter kocht heute Gemüsesuppe.', arabic: 'أمي تطبخ اليوم شوربة خضار.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie ist das Rezept und wie lange muss das kochen?',
        questionArabic: 'كيف هي الوصفة وكم يجب أن يُسلق الطعام؟',
        answers: [
          { german: 'Das Rezept ist einfach.', arabic: 'الوصفة بسيطة.' },
          { german: 'Wie viel Mehl brauchst du?', arabic: 'كم تحتاج من الطحين؟' },
          { german: 'Wie lange muss das kochen?', arabic: 'كم يجب أن يُسلق؟' },
          { german: 'Ich habe genug gekocht.', arabic: 'طبخت بما يكفي.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wie bereitet man Gemüse, Kartoffeln und Zwiebeln vor?',
        questionArabic: 'كيف نجهز الخضروات والبطاطس والبصل؟',
        answers: [
          { german: 'Zuerst wasche ich das Gemüse.', arabic: 'أغسل الخضروات أولًا.' },
          { german: 'Danach schneide ich die Tomaten.', arabic: 'بعد ذلك أقطع الطماطم.' },
          { german: 'Ich schneide die Zwiebeln klein.', arabic: 'أقطع البصل إلى قطع صغيرة.' },
          { german: 'Ich schäle die Kartoffeln.', arabic: 'أقشر البطاطس.' },
          { german: 'Ich habe die Kartoffeln geschält.', arabic: 'قشرت البطاطس.' },
          { german: 'Ich habe mich geschnitten.', arabic: 'جرحت نفسي.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Wie brät und bäckt man Gerichte richtig?',
        questionArabic: 'كيف نقلي ونخبز الأطباق بشكل صحيح؟',
        answers: [
          { german: 'Wir brauchen etwas Öl zum Braten.', arabic: 'نحتاج إلى بعض الزيت للقلي.' },
          { german: 'Ich brate ein Ei in der Pfanne.', arabic: 'أقلي بيضة في المقلاة.' },
          { german: 'Das Fleisch muss noch braten.', arabic: 'اللحم يحتاج شويًا.' },
          { german: 'Der Fisch ist noch nicht gar.', arabic: 'السمك لم ينضج بعد.' },
          { german: 'Das Gemüse ist schon gar.', arabic: 'الخضروات نضجت بالفعل.' },
          { german: 'Der Teig ist fertig.', arabic: 'العجين جاهز.' },
          { german: 'Ich backe einen Kuchen.', arabic: 'سأخبز كعكة.' },
          { german: 'Der Kuchen ist im Backofen.', arabic: 'الكعكة في الفرن.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Wie würzt und probiert man das Essen?',
        questionArabic: 'كيف نتبل الطعام ونتذوقه؟',
        answers: [
          { german: 'Bitte gib mir den Pfeffer.', arabic: 'من فضلك أعطني الفلفل الأسود.' },
          { german: 'Ich habe das Salz vergessen.', arabic: 'نسيت الملح.' },
          { german: 'Die Suppe braucht noch Salz.', arabic: 'الشوربة تحتاج ملحًا.' },
          { german: 'Ich rühre die Soße um.', arabic: 'أحرك الصلصة.' },
          { german: 'Ich probiere die Soße.', arabic: 'سأتذوق الصلصة.' },
          { german: 'Es schmeckt zu salzig.', arabic: 'طعمه مالح جدًا.' },
          { german: 'Ich habe das Essen verbrannt.', arabic: 'أحرقت الطعام.' },
          { german: 'Das Essen ist lecker.', arabic: 'الطعام لذيذ.' }
        ]
      }
    ]
  },
  {
    id: 'tableware-cookware',
    title: 'أدوات المائدة وأواني الطهي — Tischgeschirr, Töpfe & Pfannen',
    questions: [
      {
        id: 6,
        questionGerman: 'Wo liegen Teller, Gabel, Messer und Löffel auf dem Tisch?',
        questionArabic: 'أين توضع الأطباق والشوكة والسكين والملعقة على المائدة؟',
        answers: [
          { german: 'Ich stelle die Teller auf den Tisch.', arabic: 'أضع الأطباق على المائدة.' },
          { german: 'Die Gabel liegt links vom Teller.', arabic: 'الشوكة على يسار الطبق.' },
          { german: 'Das Messer liegt rechts vom Teller.', arabic: 'السكين على يمين الطبق.' },
          { german: 'Für die Suppe brauche ich einen Löffel.', arabic: 'للشوربة أحتاج إلى ملعقة.' },
          { german: 'Der Suppenlöffel ist größer als der Teelöffel.', arabic: 'ملعقة الشوربة أكبر من ملعقة الشاي.' },
          { german: 'Ich rühre den Zucker mit dem Teelöffel um.', arabic: 'أقلّب السكر بملعقة الشاي.' }
        ]
      },
      {
        id: 7,
        questionGerman: 'Welche Gläser, Tassen und Behälter nutzt man beim Essen?',
        questionArabic: 'ما الأكواب والفناجين والأوعية المستخدمة وقت الطعام؟',
        answers: [
          { german: 'Bitte gib mir ein Glas Wasser.', arabic: 'من فضلك أعطني كوب ماء.' },
          { german: 'Morgens trinke ich eine Tasse Kaffee.', arabic: 'في الصباح أشرب فنجان قهوة.' },
          { german: 'Die Tasse steht auf der Untertasse.', arabic: 'الفنجان موضوع على طبقه.' },
          { german: 'Auf dem Tisch steht eine Karaffe Wasser.', arabic: 'على المائدة دورق ماء.' },
          { german: 'Der Salat ist in der Schüssel.', arabic: 'السلطة في الوعاء العميق.' },
          { german: 'Ich bringe den Tee auf dem Tablett.', arabic: 'أحضر الشاي على صينية التقديم.' },
          { german: 'Bitte leg eine Serviette neben den Teller.', arabic: 'من فضلك ضع منديلًا بجانب الطبق.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Welche Töpfe, Pfannen und Backformen braucht man zum Kochen?',
        questionArabic: 'ما الحلل والمقالي وقوالب الخبز التي نحتاجها للطبخ؟',
        answers: [
          { german: 'Das Wasser kocht im Topf.', arabic: 'الماء يغلي في الحلة.' },
          { german: 'Im Schnellkochtopf gart Fleisch schneller.', arabic: 'في حلة الضغط ينضج اللحم أسرع.' },
          { german: 'Wir braten das Gemüse in der Pfanne.', arabic: 'نقلي الخضار في المقلاة.' },
          { german: 'Mach bitte den Deckel auf den Topf.', arabic: 'ضع غطاء الحلة من فضلك.' },
          { german: 'Ich fette die Backform mit Butter ein.', arabic: 'أدهن قالب الكيك بالزبدة.' },
          { german: 'Die Plätzchen liegen auf dem Backblech.', arabic: 'البسكويت على صاج الفرن.' },
          { german: 'Wir mischen den Teig in der Rührschüssel.', arabic: 'نخلط العجين في بولة الخفق.' }
        ]
      }
    ]
  },
  {
    id: 'prep-tools-measuring',
    title: 'أدوات التحضير والقياس والفتح — Vorbereiten, Messen & Öffnen',
    questions: [
      {
        id: 9,
        questionGerman: 'Womit schält, reibt, schneidet und zerdrückt man Zutaten?',
        questionArabic: 'بماذا نقشر ونبشر ونقطع ونهرس المكونات؟',
        answers: [
          { german: 'Mit dem Schäler schäle ich die Kartoffeln.', arabic: 'بالقشارة أقشّر البطاطس.' },
          { german: 'Ich schneide Zwiebeln auf dem Schneidebrett.', arabic: 'أقطّع البصل على لوح التقطيع.' },
          { german: 'Ich reibe den Käse mit der Reibe.', arabic: 'أبشر الجبن بالمبشرة.' },
          { german: 'Die Knoblauchpresse ist leicht zu reinigen.', arabic: 'هراسة الثوم سهلة التنظيف.' },
          { german: 'Wir zerstoßen Gewürze im Mörser.', arabic: 'ندق التوابل في الهون.' },
          { german: 'Mit dem Nudelholz rolle ich den Teig aus.', arabic: 'بالنشابة أفرد العجين.' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Womit rührt, wendet, siebt und misst man in der Küche?',
        questionArabic: 'بماذا نقلّب ونصفّي ونقيس في المطبخ؟',
        answers: [
          { german: 'Mit der Schöpfkelle fülle ich die Teller.', arabic: 'بالمغرفة أملأ الأطباق.' },
          { german: 'Ich schlage die Eier mit dem Schneebesen.', arabic: 'أخفق البيض بمضرب البيض اليدوي.' },
          { german: 'Ich wende den Pfannkuchen mit dem Pfannenwender.', arabic: 'أقلب الفطيرة بسباتولة الطهي.' },
          { german: 'Ich gieße die Nudeln durch das Sieb.', arabic: 'أصفي المكرونة في المصفاة.' },
          { german: 'Ich messe 200 Milliliter im Messbecher.', arabic: 'أقيس 200 مل في الكوب المعياري.' },
          { german: 'Die Küchenwaage wiegt das Mehl genau.', arabic: 'ميزان المطبخ يزن الدقيق بدقة.' },
          { german: 'Wo liegt der Dosenöffner?', arabic: 'أين فتاحة المعلبات؟' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Wie öffnet man Flaschen und Gläser und gießt Heißes sicher ab?',
        questionArabic: 'كيف نفتح الزجاجات والبرطمانات ونصفي السوائل الساخنة بأمان؟',
        answers: [
          { german: 'Der Flaschenöffner liegt in der Schublade.', arabic: 'فتاحة الزجاجات موجودة في الدرج.' },
          { german: 'Das Glas sitzt fest, ich klopfe leicht auf den Deckel.', arabic: 'البرطمان محكم الإغلاق، أطرق برفق على الغطاء.' },
          { german: 'Ich gieße das heiße Wasser vorsichtig ab.', arabic: 'أسكب الماء الساخن بحذر.' }
        ]
      }
    ]
  },
  {
    id: 'kitchen-appliances',
    title: 'الأجهزة الكهربائية — Großgeräte & Kleingeräte',
    questions: [
      {
        id: 12,
        questionGerman: 'Wie benutzt man Herd, Ofen, Mikrowelle und Kühlschrank?',
        questionArabic: 'كيف نستخدم البوتاجاز والفرن والميكروويف والثلاجة؟',
        answers: [
          { german: 'Ich schalte den Herd auf Stufe drei.', arabic: 'أشغّل البوتاجاز على الدرجة الثالثة.' },
          { german: 'Der Ofen muss vorgeheizt werden.', arabic: 'يجب تسخين الفرن مسبقًا.' },
          { german: 'Ich wärme das Essen in der Mikrowelle auf.', arabic: 'أعيد تسخين الطعام في الميكروويف.' },
          { german: 'Die Milch steht im Kühlschrank.', arabic: 'الحليب موجود في الثلاجة.' },
          { german: 'Das Fleisch liegt im Gefrierschrank.', arabic: 'اللحم موجود في الديب فريزر.' },
          { german: 'Mach bitte die Dunstabzugshaube an.', arabic: 'شغّل شفاط المطبخ من فضلك.' }
        ]
      },
      {
        id: 13,
        questionGerman: 'Welche Geräte helfen beim Frittieren, Grillen und Mixen?',
        questionArabic: 'ما الأجهزة التي تساعد في القلي والشواء والخلط؟',
        answers: [
          { german: 'In der Heißluftfritteuse braucht man kaum Öl.', arabic: 'في القلاية الهوائية نحتاج زيتًا قليلًا جدًا.' },
          { german: 'Wir grillen Hähnchen auf dem Grill.', arabic: 'نشوي دجاجًا على الشواية.' },
          { german: 'Wir pürieren die Suppe mit dem Mixer.', arabic: 'نخلط الشوربة بالخلاط.' },
          { german: 'Die Küchenmaschine knetet den Teig.', arabic: 'محضر الطعام يعجن العجين.' },
          { german: 'Der Entsafter presst frischen Apfelsaft.', arabic: 'عصارة الفواكه تعصر عصير تفاح طازجًا.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Welche Geräte nutzt man für Kaffee, Tee und Wasser?',
        questionArabic: 'ما الأجهزة المستخدمة للقهوة والشاي والماء؟',
        answers: [
          { german: 'Der Wasserkocher kocht das Wasser schnell.', arabic: 'الغلاية تغلي الماء بسرعة.' },
          { german: 'Die Kaffeemaschine ist morgens mein Retter.', arabic: 'ماكينة القهوة منقذي في الصباح.' },
          { german: 'Ich mahle die Bohnen in der Kaffeemühle.', arabic: 'أطحن الحبوب في مطحنة القهوة.' },
          { german: 'Der Milchaufschäumer macht Schaum für Cappuccino.', arabic: 'صانع الرغوة يعمل رغوة للكابتشينو.' },
          { german: 'Wir wechseln den Wasserfilter jeden Monat.', arabic: 'نغيّر فلتر المياه كل شهر.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Wie stellst du Timer und Temperatur beim Backen ein?',
        questionArabic: 'كيف تضبط المؤقت ودرجة الحرارة عند الخبز؟',
        answers: [
          { german: 'Ich stelle den Timer auf zwanzig Minuten.', arabic: 'أضبط المؤقت على عشرين دقيقة.' },
          { german: 'Wir backen bei 180 Grad Ober- und Unterhitze.', arabic: 'نخبز على درجة حرارة 180 حرارة علوية وسفلية.' }
        ]
      }
    ]
  },
  {
    id: 'furniture-storage-cleaning',
    title: 'أثاث المطبخ والحفظ والتنظيف — Möbel, Aufbewahrung & Abwasch',
    questions: [
      {
        id: 16,
        questionGerman: 'Wo stehen Spüle, Arbeitsplatte und Küchenschränke?',
        questionArabic: 'أين توجد الحوض والرخامة ودواليب المطبخ؟',
        answers: [
          { german: 'Die Spüle ist direkt unter dem Fenster.', arabic: 'حوض المطبخ موجود مباشرة تحت النافذة.' },
          { german: 'Der Wasserhahn tropft ein bisschen.', arabic: 'صنبور المياه ينقّط قليلًا.' },
          { german: 'Wir wischen die Arbeitsplatte nach dem Kochen ab.', arabic: 'نمسح سطح العمل بعد الطبخ.' },
          { german: 'Die Gläser sind im Küchenschrank.', arabic: 'الأكواب موجودة في دولاب المطبخ.' },
          { german: 'Die großen Töpfe stehen im Unterschrank.', arabic: 'الحلل الكبيرة موجودة في الدولاب السفلي.' }
        ]
      },
      {
        id: 17,
        questionGerman: 'Wie bewahrt man Lebensmittel und Reste richtig auf?',
        questionArabic: 'كيف نحفظ الطعام والبواقي بشكل صحيح؟',
        answers: [
          { german: 'Reis und Nudeln bleiben in der Vorratsdose frisch.', arabic: 'الأرز والمكرونة يبقيان طازجين في علبة الحفظ.' },
          { german: 'Das Brot liegt im Brotkasten.', arabic: 'الخبز موجود في علبة حفظ الخبز.' },
          { german: 'Wir frieren das Gemüse im Gefrierbeutel ein.', arabic: 'نجمّد الخضار في أكياس التفريز.' },
          { german: 'Ich decke die Schüssel mit Frischhaltefolie ab.', arabic: 'أغطي الوعاء بنايلون التغليف.' },
          { german: 'Wir wickeln den Fisch in Alufolie ein.', arabic: 'نلف السمك في ورق الألومنيوم.' },
          { german: 'Auf das Blech kommt immer Backpapier.', arabic: 'نضع دائمًا ورق الزبدة على الصاج.' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Wie spült, wischt und räumt man die Küche nach dem Essen auf?',
        questionArabic: 'كيف نغسل الأطباق ونمسح ونرتب المطبخ بعد الأكل؟',
        answers: [
          { german: 'Ich spüle danach das Geschirr.', arabic: 'سأغسل الأطباق بعد ذلك.' },
          { german: 'Der Geschirrspüler läuft gerade.', arabic: 'غسالة الأطباق تعمل الآن.' },
          { german: 'Die gewaschenen Teller stehen im Abtropfgestell.', arabic: 'الأطباق المغسولة في حامل التجفيف.' },
          { german: 'Ich wische den Tisch mit einem feuchten Lappen.', arabic: 'أمسح الطاولة بقطعة قماش مبللة.' },
          { german: 'Beim Putzen trage ich Haushaltshandschuhe.', arabic: 'أثناء التنظيف أرتدي قفازات التنظيف.' },
          { german: 'Nimm den Topflappen für den heißen Topf.', arabic: 'استخدم مساكة الحلل للحلة الساخنة.' },
          { german: 'Beim Kochen binde ich eine Schürze um.', arabic: 'أثناء الطبخ أرتدي مريلة المطبخ.' },
          { german: 'Ich muss die Küche aufräumen.', arabic: 'يجب أن أرتب المطبخ.' }
        ]
      },
      {
        id: 19,
        questionGerman: 'Wie entfernt man Fett und Gerüche und entsorgt Essensreste?',
        questionArabic: 'كيف نزيل الدهون والروائح ونتخلص من بقايا الطعام؟',
        answers: [
          { german: 'Mit Spülmittel und heißem Wasser löst sich Fett leicht.', arabic: 'بسائل الجلي والماء الساخن تزول الدهون بسهولة.' },
          { german: 'Wir leeren den Biomüll regelmäßig und lüften die Küche.', arabic: 'نفرغ سلة النفايات العضوية بانتظام ونهوّي المطبخ.' }
        ]
      }
    ]
  }
];

function QuestionRow({ item, renderColoredGermanWord, searchTerm }) {
  const rowRef = useRef(null);
  const arRef = useRef(null);
  const deRef = useRef(null);
  const [stackGerman, setStackGerman] = useState(false);

  useEffect(() => {
    const checkLayout = () => {
      const row = rowRef.current;
      const ar = arRef.current;
      const de = deRef.current;
      if (!row || !ar || !de) return;

      const prevWhiteSpace = de.style.whiteSpace;
      const prevFlexBasis = de.style.flexBasis;
      de.style.whiteSpace = 'nowrap';
      de.style.flexBasis = 'auto';

      const available = row.clientWidth - ar.offsetWidth - 12;
      const needed = de.scrollWidth;

      de.style.whiteSpace = prevWhiteSpace;
      de.style.flexBasis = prevFlexBasis;

      setStackGerman(needed > available || available < 120);
    };

    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, [item.questionArabic, item.questionGerman, searchTerm]);

  return (
    <div
      ref={rowRef}
      className={`question-row ${stackGerman ? 'stacked' : ''}`}
    >
      <div ref={arRef} className="arabic-sentence question-ar">
        {item.questionArabic}
      </div>
      <div ref={deRef} className="german-sentence question-de">
        {renderColoredGermanWord(item.questionGerman)}
      </div>
    </div>
  );
}

export default function SentencesKitchenTools() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openAnswers, setOpenAnswers] = useState({});

  const totalQuestionsCount = categoriesData.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );

  const toggleAnswers = (e, id) => {
    e.stopPropagation();
    setOpenAnswers((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  return (
    <div style={{ padding: '15px 10px 45px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .search-input {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 30px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 20px 18px 26px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .question-row {
          display: flex;
          flex-direction: row;
          direction: rtl;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 12px;
          flex-wrap: nowrap;
        }
        .question-row.stacked {
          flex-wrap: wrap;
          gap: 6px;
        }
        .question-ar {
          flex: 0 0 auto;
          white-space: nowrap;
          text-align: right;
          direction: rtl;
        }
        .question-de {
          flex: 1 1 auto;
          min-width: 0;
          text-align: left;
          direction: ltr;
        }
        .question-row.stacked .question-ar {
          flex: 1 0 100%;
          white-space: normal;
        }
        .question-row.stacked .question-de {
          flex: 1 0 100%;
          text-align: left;
          white-space: normal;
        }
        .answers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px dashed rgba(128, 128, 128, 0.55);
          padding-top: 12px;
        }
        .answer-box {
          border: 1.5px solid rgba(128, 128, 128, 0.65);
          border-radius: 20px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          transition: border-color 0.2s ease;
        }
        .answer-box:hover {
          border-color: #00bfff;
        }
        .german-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          word-break: break-word;
        }
        .toggle-answers-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 20px 6px;
          padding: 5px 18px;
          font-size: 0.85rem;
          font-weight: bold;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .toggle-answers-btn:hover {
          opacity: 0.92;
        }
        .toggle-answers-btn.show {
          background-color: #16a34a;
        }
        .toggle-answers-btn.hide {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">أسئلة وأجوبة: المطبخ وأدواته باللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الأسئلة المتاحة: <span>{totalQuestionsCount}</span> سؤال
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="ابحث في الأسئلة أو الإجابات (عربي / ألماني)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {categoriesData.map((category) => {
        const query = searchTerm.trim().toLowerCase();
        const filteredQuestions = category.questions.filter((item) => {
          if (!query) return true;
          const inQuestion =
            item.questionGerman.toLowerCase().includes(query) ||
            item.questionArabic.includes(searchTerm);
          const inAnswers = item.answers.some(
            (ans) =>
              ans.german.toLowerCase().includes(query) ||
              ans.arabic.includes(searchTerm)
          );
          return inQuestion || inAnswers;
        });

        if (filteredQuestions.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
            <div className="cards-container">
              {filteredQuestions.map((item) => {
                const isOpen = !!openAnswers[item.id];

                return (
                  <div
                    key={item.id}
                    className="vocab-card"
                    onClick={() => speakGerman(item.questionGerman)}
                  >
                    <div className="item-number">{item.id}</div>
                    <div className="audio-icon">🔊</div>

                    <QuestionRow
                      item={item}
                      renderColoredGermanWord={renderColoredGermanWord}
                      searchTerm={searchTerm}
                    />

                    {isOpen && (
                      <div className="answers-list">
                        {item.answers.map((ans, idx) => (
                          <div
                            key={idx}
                            className="answer-box"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakGerman(ans.german);
                            }}
                          >
                            <div className="arabic-sentence">{ans.arabic}</div>
                            <div className="german-sentence">
                              {renderColoredGermanWord(ans.german)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={`toggle-answers-btn ${isOpen ? 'hide' : 'show'}`}
                      onClick={(e) => toggleAnswers(e, item.id)}
                    >
                      {isOpen ? 'إخفاء الإجابات' : 'إظهار الإجابات'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}