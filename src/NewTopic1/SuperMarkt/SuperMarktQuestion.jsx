import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'supermarket-hours-sections',
    title: 'السوبرماركت والمواعيد والأقسام — Supermarkt, Zeiten & Gänge',
    questions: [
      {
        id: 1,
        questionGerman: 'Wann öffnet und schließt der Supermarkt und wo sind die Abteilungen?',
        questionArabic: 'متى يفتح ويغلق السوبرماركت وأين توجد الأقسام؟',
        answers: [
          { german: 'Der Supermarkt öffnet um sieben Uhr.', arabic: 'يفتح السوبرماركت الساعة السابعة.' },
          { german: 'Der Supermarkt hat bis acht geöffnet.', arabic: 'السوبرماركت مفتوح حتى الثامنة.' },
          { german: 'Das Geschäft schließt um acht Uhr.', arabic: 'المتجر يغلق الساعة الثامنة.' },
          { german: 'Der Supermarkt ist heute geschlossen.', arabic: 'السوبرماركت مغلق اليوم.' },
          { german: 'Wo ist die Gemüseabteilung?', arabic: 'أين قسم الخضروات؟' },
          { german: 'Wo sind die Milchprodukte?', arabic: 'أين منتجات الألبان؟' },
          { german: 'Der Reis steht im zweiten Gang.', arabic: 'الأرز موجود في الممر الثاني.' },
          { german: 'Die Milch steht im Kühlregal.', arabic: 'الحليب موجود في رف التبريد.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Was braucht man zum Einkaufen und wie fragt man nach Produkten?',
        questionArabic: 'ماذا نحتاج للتسوق وكيف نسأل عن المنتجات؟',
        answers: [
          { german: 'Hast du eine Einkaufsliste?', arabic: 'هل لديك قائمة مشتريات؟' },
          { german: 'Ich brauche einen Einkaufswagen.', arabic: 'أحتاج إلى عربة تسوق.' },
          { german: 'Für wenige Sachen nehme ich einen Einkaufskorb.', arabic: 'للأشياء القليلة آخذ سلة تسوق.' },
          { german: 'Ist dieses Produkt noch verfügbar?', arabic: 'هل هذا المنتج ما زال متوفرًا؟' },
          { german: 'Haben Sie eine andere Größe?', arabic: 'هل لديكم مقاس آخر؟' },
          { german: 'Das Regal ist leer.', arabic: 'الرف فارغ.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Welche Lebensmittel kauft man bei Milchprodukten, Backwaren und Fleisch?',
        questionArabic: 'ما المواد الغذائية التي نشتريها من الألبان والمخبوزات واللحوم؟',
        answers: [
          { german: 'Ich kaufe Eier und Käse.', arabic: 'سأشتري بيضًا وجبنًا.' },
          { german: 'Ich brauche noch eine Packung Butter.', arabic: 'أحتاج إلى عبوة زبدة أخرى.' },
          { german: 'Ich kaufe frisches Brot beim Bäcker.', arabic: 'أشتري خبزًا طازجًا من الخباز.' },
          { german: 'Ich möchte vier Brötchen.', arabic: 'أريد أربعة أرغفة صغيرة.' },
          { german: 'Ich brauche 500 Gramm Hackfleisch.', arabic: 'أحتاج 500 جرام لحم مفروم.' },
          { german: 'Der Lachs ist heute im Angebot.', arabic: 'السلمون عليه عرض اليوم.' },
          { german: 'Die Pommes liegen in der Tiefkühltruhe.', arabic: 'البطاطس المجمدة في الفريزر.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Welche Obst-, Gemüse-, Vorrats- und Pflegeartikel stehen auf der Liste?',
        questionArabic: 'ما أصناف الفاكهة والخضروات والبقالة والعناية الموجودة في القائمة؟',
        answers: [
          { german: 'Ich nehme zwei Kilo Tomaten.', arabic: 'سآخذ كيلوين من الطماطم.' },
          { german: 'Auf dem Markt ist das Obst sehr frisch.', arabic: 'الفاكهة في السوق طازجة جدًا.' },
          { german: 'Wir kaufen zwei Packungen Nudeln.', arabic: 'نشتري عبوتين من المكرونة.' },
          { german: 'Ich kaufe Mineralwasser ohne Kohlensäure.', arabic: 'أشتري مياهًا معدنية بدون غازات.' },
          { german: 'Ich brauche ein neues Shampoo.', arabic: 'أحتاج شامبو جديدًا.' },
          { german: 'Ich brauche eine Tube Zahnpasta.', arabic: 'أحتاج أنبوب معجون أسنان.' },
          { german: 'Das Waschmittel ist im Angebot.', arabic: 'مسحوق الغسيل عليه عرض.' }
        ]
      }
    ]
  },
  {
    id: 'prices-offers-discounts',
    title: 'الأسعار والعروض والخصومات — Preise, Angebote & Rabatte',
    questions: [
      {
        id: 5,
        questionGerman: 'Wie fragt man nach dem Preis und nach günstigeren Alternativen?',
        questionArabic: 'كيف نسأل عن السعر وعن بدائل أرخص؟',
        answers: [
          { german: 'Wie viel kostet das?', arabic: 'كم سعر هذا؟' },
          { german: 'Wie viel kostet ein Liter Milch?', arabic: 'كم سعر لتر الحليب؟' },
          { german: 'Das ist mir zu teuer.', arabic: 'هذا غالٍ جدًا بالنسبة لي.' },
          { german: 'Haben Sie etwas Günstigeres?', arabic: 'هل لديكم شيء أرخص؟' },
          { german: 'Ja, dieses Produkt ist billiger.', arabic: 'نعم، هذا المنتج أرخص.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Wie fragt man nach Angeboten, Rabatten und Kundenkarten?',
        questionArabic: 'كيف نسأل عن العروض والخصومات وبطاقات العملاء؟',
        answers: [
          { german: 'Wo finde ich die Angebote?', arabic: 'أين أجد العروض؟' },
          { german: 'Auf dieses Produkt gibt es Rabatt.', arabic: 'على هذا المنتج يوجد خصم.' },
          { german: 'Gibt es eine Rabattkarte?', arabic: 'هل توجد بطاقة خصم؟' },
          { german: 'Brauche ich eine Kundenkarte?', arabic: 'هل أحتاج إلى بطاقة العميل؟' },
          { german: 'Haben Sie eine Payback-Karte?', arabic: 'هل لديك بطاقة Payback؟' }
        ]
      }
    ]
  },
  {
    id: 'cashier-service-checkout',
    title: 'التعامل عند الكاشير والوزن والأكياس — Kasse, Band & Tüten',
    questions: [
      {
        id: 7,
        questionGerman: 'Wie begrüßt der Kassierer und was sagt man beim Auflegen der Waren?',
        questionArabic: 'كيف يحيّي الكاشير وماذا يُقال عند وضع الأغراض على السير؟',
        answers: [
          { german: 'Guten Tag! Kann ich Ihnen helfen?', arabic: 'أهلًا! هل يمكنني مساعدتك؟' },
          { german: 'Haben Sie alles gefunden?', arabic: 'هل وجدت كل ما تحتاجه؟' },
          { german: 'Bitte legen Sie alles aufs Band.', arabic: 'من فضلك ضع كل شيء على السير المتحرك.' },
          { german: 'Bitte den Warentrenner dahinter legen.', arabic: 'من فضلك ضع الفاصل خلف أغراضك.' },
          { german: 'Ist das Obst schon gewogen?', arabic: 'هل تم وزن الفاكهة بالفعل؟' },
          { german: 'Bitte wiegen Sie das Gemüse zuerst.', arabic: 'من فضلك زن الخضروات أولًا.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Welche Fragen stellt der Kassierer zu Tüten, Pfand und Kassenbon?',
        questionArabic: 'ما الأسئلة التي يسألها الكاشير عن الأكياس والتأمين والإيصال؟',
        answers: [
          { german: 'Möchten Sie eine Tüte?', arabic: 'هل تريد كيسًا؟' },
          { german: 'Brauchen Sie eine größere Tüte?', arabic: 'هل تحتاج إلى كيس أكبر؟' },
          { german: 'Haben Sie einen Pfandbon?', arabic: 'هل لديك إيصال استرجاع الزجاجات/العبوات؟' },
          { german: 'Das Pfand wird abgezogen.', arabic: 'سيتم خصم مبلغ التأمين (الـ Pfand).' },
          { german: 'Möchten Sie den Bon ausgedruckt oder digital?', arabic: 'هل تريد الإيصال مطبوعًا أم رقميًا؟' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Wie nutzt man den Pfandautomaten und die SB-Kasse?',
        questionArabic: 'كيف نستخدم ماكينة إرجاع العبوات الفارغة والكاشير الذاتي؟',
        answers: [
          { german: 'Der Pfandautomat nimmt keine Dosen an.', arabic: 'ماكينة إرجاع العبوات لا تقبل العلب المعدنية.' },
          { german: 'An der SB-Kasse scanne ich die Waren selbst.', arabic: 'في الكاشير الذاتي أقوم بمسح المنتجات بنفسي.' }
        ]
      }
    ]
  },
  {
    id: 'payment-cash-change',
    title: 'الدفع والبطاقات والنقود والباقي — Zahlung, Karte & Wechselgeld',
    questions: [
      {
        id: 10,
        questionGerman: 'Wie läuft die Kartenzahlung am Terminal ab?',
        questionArabic: 'كيف تتم عملية الدفع بالبطاقة على الجهاز؟',
        answers: [
          { german: 'Bar oder mit Karte?', arabic: 'نقدًا أم بالبطاقة؟' },
          { german: 'Bitte stecken Sie Ihre Karte ein.', arabic: 'من فضلك أدخل البطاقة.' },
          { german: 'Bitte halten Sie Ihre Karte an das Gerät.', arabic: 'من فضلك قرّب بطاقتك من الجهاز.' },
          { german: 'Kontaktlos bezahlen geht auch.', arabic: 'الدفع اللاتلامسي متاح أيضًا.' },
          { german: 'Bitte geben Sie Ihre PIN ein.', arabic: 'من فضلك أدخل الرقم السري.' },
          { german: 'Die Zahlung wurde akzeptiert.', arabic: 'تم قبول عملية الدفع.' },
          { german: 'Die Zahlung wurde abgelehnt.', arabic: 'تم رفض عملية الدفع.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Was sagt man bei Bargeld, Scheinen und Wechselgeld?',
        questionArabic: 'ماذا نقول عند الدفع النقدي والأوراق النقدية والباقي؟',
        answers: [
          { german: 'Das macht 15,50 Euro.', arabic: 'الحساب 15.50 يورو.' },
          { german: 'Sie geben mir 20 Euro.', arabic: 'أعطيتني 20 يورو.' },
          { german: 'Hier ist Ihr Wechselgeld.', arabic: 'هذا هو الباقي.' },
          { german: 'Haben Sie es passend?', arabic: 'هل لديك المبلغ بالضبط؟' },
          { german: 'Leider kann ich nicht wechseln.', arabic: 'للأسف لا أستطيع صرف النقود.' },
          { german: 'Ich nehme nur Scheine bis 50 Euro.', arabic: 'أقبل الأوراق النقدية حتى 50 يورو فقط.' },
          { german: 'Der Schein ist leider beschädigt.', arabic: 'للأسف الورقة النقدية تالفة.' }
        ]
      },
      {
        id: 12,
        questionGerman: 'Gibt es einen Mindestbetrag für Kartenzahlung oder Gutscheine?',
        questionArabic: 'هل يوجد حد أدنى للدفع بالبطاقة أو استخدام قسائم الشراء؟',
        answers: [
          { german: 'Kartenzahlung ist erst ab fünf Euro möglich.', arabic: 'الدفع بالبطاقة متاح ابتداءً من خمسة يورو فقط.' },
          { german: 'Kann ich diesen Gutschein hier einlösen?', arabic: 'هل يمكنني استخدام قسيمة الشراء هذه هنا؟' }
        ]
      }
    ]
  },
  {
    id: 'issues-returns-goodbye',
    title: 'المشاكل والإرجاع وإنهاء التعامل — Probleme, Umtausch & Abschied',
    questions: [
      {
        id: 13,
        questionGerman: 'Wie reagiert man auf falsche Preise, Barcode-Fehler und abgelaufene Ware?',
        questionArabic: 'كيف نتعامل مع الأسعار الخاطئة ومشاكل الباركود والمنتجات منتهية الصلاحية؟',
        answers: [
          { german: 'Der Preis stimmt nicht.', arabic: 'السعر غير صحيح.' },
          { german: 'Ich überprüfe den Preis kurz.', arabic: 'سأتحقق من السعر سريعًا.' },
          { german: 'Der Barcode lässt sich nicht scannen.', arabic: 'لا يمكن مسح الباركود.' },
          { german: 'Ich muss den Artikel manuell eingeben.', arabic: 'يجب أن أدخل المنتج يدويًا.' },
          { german: 'Der Joghurt ist abgelaufen.', arabic: 'الزبادي انتهت صلاحيته.' },
          { german: 'Dieser Artikel hat keinen Preis.', arabic: 'هذا المنتج ليس عليه سعر.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Wie funktionieren Rückgabe, Umtausch und Verabschiedung?',
        questionArabic: 'كيف يتم الإرجاع والاستبدال وتوديع العميل؟',
        answers: [
          { german: 'Möchten Sie diesen Artikel zurückgeben?', arabic: 'هل تريد إرجاع هذا المنتج؟' },
          { german: 'Umtausch ist nur mit Kassenbon möglich.', arabic: 'الاستبدال ممكن فقط مع إيصال الشراء.' },
          { german: 'Die Kasse schließt gleich.', arabic: 'الكاشير سيغلق بعد قليل.' },
          { german: 'Vielen Dank für Ihren Einkauf.', arabic: 'شكرًا جزيلًا على شرائك.' },
          { german: 'Einen schönen Tag noch!', arabic: 'أتمنى لك يومًا سعيدًا!' },
          { german: 'Schönes Wochenende!', arabic: 'عطلة نهاية أسبوع سعيدة!' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Wie fragt man nach einer Vorbestellung oder einem beschädigten Produkt?',
        questionArabic: 'كيف نسأل عن طلب مسبق أو منتج تالف؟',
        answers: [
          { german: 'Die Verpackung ist schon offen, ich nehme lieber eine andere.', arabic: 'العبوة مفتوحة بالفعل، سآخذ واحدة أخرى أفضل.' },
          { german: 'Ich habe gestern eine Platte vorbestellt, kann ich sie abholen?', arabic: 'حجزت صينية مسبقًا أمس، هل يمكنني استلامها؟' }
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

export default function SentencesSupermarketCheckout() {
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

      <h1 className="page-title">أسئلة وأجوبة: السوبرماركت والكاشير والدفع باللغة الألمانية</h1>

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