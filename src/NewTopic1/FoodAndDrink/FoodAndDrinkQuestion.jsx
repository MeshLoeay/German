import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'hunger-drinks',
    title: 'الجوع والعطش والمشروبات — Hunger, Durst & Getränke',
    questions: [
      {
        id: 1,
        questionGerman: 'Was möchtest du essen, wenn du Hunger hast?',
        questionArabic: 'ماذا تريد أن تأكل عندما تكون جائعًا؟',
        answers: [
          { german: 'Ich habe großen Hunger.', arabic: 'أنا جائع جدًا.' },
          { german: 'Ich möchte etwas essen.', arabic: 'أريد أن أكل شيئًا.' },
          { german: 'Ich möchte ein Stück Käse.', arabic: 'أريد قطعة من الجبن.' },
          { german: 'Ich möchte eine große Pizza.', arabic: 'أريد بيتزا كبيرة.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Was möchtest du trinken, wenn du Durst hast?',
        questionArabic: 'ماذا تريد أن تشرب عندما تكون عطشانًا؟',
        answers: [
          { german: 'Ich habe großen Durst.', arabic: 'أنا عطشان جدًا.' },
          { german: 'Ich möchte ein Glas Wasser.', arabic: 'أريد كوبًا من الماء.' },
          { german: 'Ich möchte eine Flasche Wasser kaufen.', arabic: 'أريد شراء زجاجة ماء.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wie sind Wasser, Saft und Milch?',
        questionArabic: 'كيف هي المياه والعصير والحليب؟',
        answers: [
          { german: 'Das Wasser ist sehr kalt.', arabic: 'الماء بارد جدًا.' },
          { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
          { german: 'Ja, der Saft ist frisch.', arabic: 'نعم، العصير طازج.' },
          { german: 'Der Saft ist kalt.', arabic: 'العصير بارد.' },
          { german: 'Die Milch steht im Kühlschrank.', arabic: 'الحليب موجود في الثلاجة.' },
          { german: 'Die Milch ist sauer geworden.', arabic: 'الحليب فسد.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Trinkst du lieber Kaffee oder Tee?',
        questionArabic: 'هل تفضل القهوة أم الشاي؟',
        answers: [
          { german: 'Ja, ich trinke jeden Morgen Kaffee.', arabic: 'نعم، أشرب القهوة كل صباح.' },
          { german: 'Ich mag schwarzen Kaffee.', arabic: 'أحب القهوة السادة.' },
          { german: 'Der Kaffee ist noch heiß.', arabic: 'القهوة ما زالت ساخنة.' },
          { german: 'Ich trinke lieber Tee.', arabic: 'أفضل شرب الشاي.' },
          { german: 'Der Tee ist sehr lecker.', arabic: 'الشاي لذيذ جدًا.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Möchtest du Zucker im Tee?',
        questionArabic: 'هل تريد سكرًا في الشاي؟',
        answers: [
          { german: 'Nein, bitte ohne Zucker.', arabic: 'لا، من فضلك بدون سكر.' },
          { german: 'Ich nehme einen Löffel Zucker.', arabic: 'سآخذ ملعقة من السكر.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Wie bestellst du Kaffee ohne Koffein oder mit Hafermilch?',
        questionArabic: 'كيف تطلب قهوة بدون كافيين أو بحليب الشوفان؟',
        answers: [
          { german: 'Ich hätte gern einen Kaffee mit Hafermilch.', arabic: 'أود قهوة بحليب الشوفان لو سمحت.' },
          { german: 'Gibt es auch entkoffeinierten Kaffee?', arabic: 'هل يوجد أيضًا قهوة منزوعة الكافيين؟' },
          { german: 'Bitte mit wenig Schaum.', arabic: 'برغوة قليلة من فضلك.' }
        ]
      }
    ]
  },
  {
    id: 'shopping-bakery',
    title: 'التسوق والمخبز والأسعار — Einkaufen & Bäckerei',
    questions: [
      {
        id: 7,
        questionGerman: 'Wie fragt man nach dem Preis und nach Angeboten?',
        questionArabic: 'كيف نسأل عن السعر والعروض؟',
        answers: [
          { german: 'Wie viel kostet das?', arabic: 'كم يتكلف هذا؟' },
          { german: 'Das ist zu teuer', arabic: 'هذا غالي الثمن' },
          { german: 'Gibt es Rabatt darauf?', arabic: 'هل يوجد خصم على هذا؟' },
          { german: 'Das ist im Angebot', arabic: 'هذا عليه عرض (تخفيض)' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Wo bezahlt man und braucht man eine Tüte?',
        questionArabic: 'أين ندفع وهل نحتاج كيسًا؟',
        answers: [
          { german: 'Wo ist die Kasse?', arabic: 'أين خزينة الدفع (الكاشير)؟' },
          { german: 'Ich brauche eine Tüte', arabic: 'أحتاج كيساً (للتسوق)' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Was bestellt man in der Bäckerei?',
        questionArabic: 'ماذا نطلب في المخبز؟',
        answers: [
          { german: 'Wo ist die Bäckerei?', arabic: 'أين المخبز؟' },
          { german: 'Haben Sie frisches Brot?', arabic: 'هل لديكم خبز طازج؟' },
          { german: 'Fünf Brötchen, bitte', arabic: 'خمس أرغفة خبز صغيرة لو سمحت' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Was kauft man im Supermarkt oder auf dem Markt?',
        questionArabic: 'ماذا نشتري من السوبر ماركت أو السوق؟',
        answers: [
          { german: 'Ein Kilo Tomaten, bitte', arabic: 'كيلو طماطم لو سمحت' },
          { german: 'Sind die Äpfel frisch?', arabic: 'هل التفاح طازج؟' },
          { german: 'Ich suche Bio-Produkte', arabic: 'أبحث عن منتجات عضوية' },
          { german: 'Geflügel oder Rind?', arabic: 'دواجن أم لحم بقري؟' },
          { german: 'Haben Sie zuckerfreie Getränke?', arabic: 'هل لديكم مشروبات خالية من السكر؟' }
        ]
      }
    ]
  },
  {
    id: 'diet-allergies-taste',
    title: 'الأنظمة الغذائية والحساسية والمذاق — Ernährung, Allergien & Geschmack',
    questions: [
      {
        id: 11,
        questionGerman: 'Welche Hinweise gibt es zu Ernährung und Allergien?',
        questionArabic: 'ما الملاحظات الخاصة بالنظام الغذائي والحساسية؟',
        answers: [
          { german: 'Ich bin Vegetarier', arabic: 'أنا نباتي' },
          { german: 'Ich habe eine Allergie gegen...', arabic: 'لدي حساسية من...' },
          { german: 'Ich bin allergisch gegen Nüsse', arabic: 'لدي حساسية ضد المكسرات' },
          { german: 'Ohne Zwiebeln, bitte', arabic: 'بدون بصل لو سمحت' },
          { german: 'Ohne Eis, bitte', arabic: 'بدون ثلج لو سمحت' }
        ]
      },
      {
        id: 12,
        questionGerman: 'Wie schmeckt das Essen und wann bist du satt?',
        questionArabic: 'كيف طعم الطعام ومتى تكون شبعانًا؟',
        answers: [
          { german: 'Das Essen riecht sehr gut.', arabic: 'رائحة الطعام جميلة جدًا.' },
          { german: 'Das Essen schmeckt wunderbar.', arabic: 'الطعام مذاقه رائع.' },
          { german: 'Das schmeckt hervorragend', arabic: 'طعمه ممتاز ورائع للغاية' },
          { german: 'Sehr lecker, danke!', arabic: 'لذيذ جداً، شكراً!' },
          { german: 'Das Essen ist kalt', arabic: 'الطعام بارد' },
          { german: 'Ich bin satt und zufrieden', arabic: 'أنا شبعان ومسرور' },
          { german: 'Ich bin schon satt.', arabic: 'لقد شبعت بالفعل.' }
        ]
      }
    ]
  },
  {
    id: 'meals-fruits-vegetables',
    title: 'الوجبات والفواكه والخضروات — Mahlzeiten, Obst & Gemüse',
    questions: [
      {
        id: 13,
        questionGerman: 'Was isst man zum Frühstück, Mittagessen und Abendessen?',
        questionArabic: 'ماذا نأكل في الإفطار والغداء والعشاء؟',
        answers: [
          { german: 'Zum Frühstück esse ich gern Eier.', arabic: 'أحب تناول البيض على الإفطار.' },
          { german: 'Das Mittagessen steht auf dem Tisch.', arabic: 'الغداء موجود على الطاولة.' },
          { german: 'Heute gibt es Reis mit Gemüse.', arabic: 'اليوم لدينا أرز بالخضروات.' },
          { german: 'Das Hähnchen schmeckt sehr gut.', arabic: 'الدجاج مذاقه جيد جدًا.' },
          { german: 'Heute bestellen wir eine Pizza.', arabic: 'سنطلب بيتزا اليوم.' },
          { german: 'Ich esse gern Nudeln.', arabic: 'أحب تناول المعكرونة.' },
          { german: 'Die Suppe ist noch warm.', arabic: 'الحساء ما زال دافئًا.' },
          { german: 'Wir essen heute Abend zusammen.', arabic: 'سنتناول العشاء معًا اليوم.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Wie schmecken Äpfel, Orangen, Erdbeeren, Bananen und Zitronen?',
        questionArabic: 'كيف مذاق التفاح والبرتقال والفراولة والموز والليمون؟',
        answers: [
          { german: 'Die Äpfel sind rot und süß.', arabic: 'التفاح أحمر وحلو المذاق.' },
          { german: 'Die Orangen sind süß.', arabic: 'البرتقال حلو.' },
          { german: 'Die Erdbeeren sind sehr süß.', arabic: 'الفراولة حلوة جدًا.' },
          { german: 'Die Bananen sind noch grün.', arabic: 'الموز لا يزال أخضر.' },
          { german: 'Die Trauben schmecken sehr gut.', arabic: 'العنب مذاقه جيد جدًا.' },
          { german: 'Die Zitrone ist sehr sauer.', arabic: 'الليمونة حامضة جدًا.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Welche Gemüse und Gewürze braucht man für das Essen?',
        questionArabic: 'ما الخضروات والتوابل التي نحتاجها للطعام؟',
        answers: [
          { german: 'Die Tomaten sind rot.', arabic: 'الطماطم حمراء.' },
          { german: 'Der Salat ist sehr frisch.', arabic: 'السلطة طازجة جدًا.' },
          { german: 'Salat mit Olivenöl schmeckt lecker.', arabic: 'السلطة بزيت الزيتون مذاقها لذيذ.' },
          { german: 'Die Karotten sind noch frisch.', arabic: 'الجزر ما زال طازجًا.' },
          { german: 'Die Paprika ist frisch und knackig.', arabic: 'الفلفل الرومي طازج ومقرمش.' },
          { german: 'Wir brauchen Kartoffeln für das Essen.', arabic: 'نحتاج إلى البطاطس للطعام.' },
          { german: 'Wir brauchen Zwiebeln und Knoblauch.', arabic: 'نحتاج إلى بصل وثوم.' },
          { german: 'Ich brauche Salz und Pfeffer.', arabic: 'أحتاج ملحًا وفلفلًا.' },
          { german: 'Wir brauchen etwas Öl zum Braten.', arabic: 'نحتاج إلى بعض الزيت للقلي.' }
        ]
      },
      {
        id: 16,
        questionGerman: 'Was gibt es bei Fleisch, Fisch, Milchprodukten und Süßigkeiten?',
        questionArabic: 'ما الذي يقال عن اللحوم والأسماك والألبان والحلويات؟',
        answers: [
          { german: 'Das Fleisch ist frisch.', arabic: 'اللحم طازج.' },
          { german: 'Der Fisch schmeckt gut.', arabic: 'السمك لذيذ.' },
          { german: 'Ich kaufe frische Eier.', arabic: 'أشتري بيضًا طازجًا.' },
          { german: 'Der Käse riecht stark.', arabic: 'الجبن رائحته قوية.' },
          { german: 'Der Honig ist sehr süß.', arabic: 'العسل حلو جدًا.' },
          { german: 'Ich backe am Wochenende einen Apfelkuchen.', arabic: 'أخبز كعكة تفاح في عطلة نهاية الأسبوع.' },
          { german: 'Schokolade ist meine Lieblingssüßigkeit.', arabic: 'الشوكولاتة هي الحلوى المفضلة لدي.' }
        ]
      }
    ]
  },
  {
    id: 'cooking-kitchen-table',
    title: 'الطبخ والمطبخ وترتيب المائدة — Kochen, Küche & Tisch',
    questions: [
      {
        id: 17,
        questionGerman: 'Wie bereitet man Zutaten und Gerichte zu?',
        questionArabic: 'كيف نجهز المكونات والأطباق؟',
        answers: [
          { german: 'Ich koche gerne zu Hause', arabic: 'أحب الطبخ في المنزل' },
          { german: 'Ich schäle die Kartoffeln.', arabic: 'أقشر البطاطس.' },
          { german: 'Ich schneide die Zwiebeln klein.', arabic: 'أقطع البصل إلى قطع صغيرة.' },
          { german: 'Das Wasser im Topf kocht schon.', arabic: 'الماء في القدر يغلي بالفعل.' },
          { german: 'Ich brate ein Ei in der Pfanne.', arabic: 'أقلي بيضة في المقلاة.' },
          { german: 'Den Ofen vorheizen', arabic: 'تسخين الفرن مسبقاً' },
          { german: 'Das Fleisch anbraten', arabic: 'تحمير اللحم' },
          { german: 'Die Suppe umrühren', arabic: 'تقليب الشوربة' },
          { german: 'Mit Salz würzen', arabic: 'التتبيل بالملح' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Welche Küchenutensilien und Rezepte braucht man?',
        questionArabic: 'ما أدوات المطبخ والوصفات التي نحتاجها؟',
        answers: [
          { german: 'das Rezept', arabic: 'الوصفة' },
          { german: 'Bitte gib mir das Messer.', arabic: 'من فضلك أعطني السكين.' },
          { german: 'Ich brauche eine große Schüssel.', arabic: 'أحتاج إلى وعاء كبير.' },
          { german: 'Wo ist der große Topf?', arabic: 'أين القدر الكبير؟' },
          { german: 'Die Pfanne steht auf dem Herd.', arabic: 'المقلاة موجودة على الموقد.' },
          { german: 'Der Kuchen ist im Backofen.', arabic: 'الكعكة في الفرن.' }
        ]
      },
      {
        id: 19,
        questionGerman: 'Wie deckt man den Tisch und räumt nach dem Essen auf?',
        questionArabic: 'كيف نرتب المائدة ونغسل الأطباق بعد الأكل؟',
        answers: [
          { german: 'Das Essen ist gleich fertig.', arabic: 'الطعام سيكون جاهزًا بعد قليل.' },
          { german: 'Den Tisch decken', arabic: 'إعداد وترتيب المائدة' },
          { german: 'Der Tisch ist schon gedeckt.', arabic: 'الطاولة مجهزة بالفعل.' },
          { german: 'Guten Appetit!', arabic: 'بالهناء والشفاء!' },
          { german: 'Danke, gleichfalls!', arabic: 'شكرًا، وأنت أيضًا!' },
          { german: 'Das Geschirr abwaschen', arabic: 'غسل الأطباق' }
        ]
      },
      {
        id: 20,
        questionGerman: 'Wie ersetzt man eine Zutat, wenn sie im Rezept fehlt?',
        questionArabic: 'كيف نستبدل مكونًا إذا كان ناقصًا في الوصفة؟',
        answers: [
          { german: 'Statt Butter können wir Öl nehmen.', arabic: 'بدلًا من الزبدة يمكننا استخدام الزيت.' },
          { german: 'Ich habe keine Sahne, aber Milch ist da.', arabic: 'ليس لدي كريمة، لكن الحليب موجود.' }
        ]
      },
      {
        id: 21,
        questionGerman: 'Was machst du, wenn der Herd kaputt ist oder du dich schneidest?',
        questionArabic: 'ماذا تفعل إذا تعطل الموقد أو جرحت نفسك؟',
        answers: [
          { german: 'Ich wasche die Wunde sofort und klebe ein Pflaster.', arabic: 'أغسل الجرح فورًا وأضع لاصقًا طبيًا.' },
          { german: 'Dann machen wir heute kalte Küche oder Salat.', arabic: 'إذن نكتفي اليوم بأطباق باردة أو سلطة.' }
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

export default function SentencesFoodKitchen() {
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

      <h1 className="page-title">أسئلة وأجوبة: الطعام والتسوق والمطبخ باللغة الألمانية</h1>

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