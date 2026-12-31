import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'restaurant-booking-menu',
    title: 'المطعم والحجز والترشيحات — Restaurant, Reservierung & Menü',
    questions: [
      {
        id: 1,
        questionGerman: 'Wie reserviert man einen Tisch und fragt nach freien Plätzen?',
        questionArabic: 'كيف نحجز طاولة ونسأل عن الأماكن الفارغة؟',
        answers: [
          { german: 'Ich möchte einen Tisch reservieren.', arabic: 'أريد حجز طاولة.' },
          { german: 'Für zwei Personen, bitte.', arabic: 'لشخصين من فضلك.' },
          { german: 'Haben Sie einen Tisch frei?', arabic: 'هل لديكم طاولة فاضية؟' },
          { german: 'Wir haben nicht reserviert.', arabic: 'لم نحجز.' },
          { german: 'Wie lange müssen wir warten?', arabic: 'كم يجب أن ننتظر؟' },
          { german: 'Können wir draußen sitzen?', arabic: 'هل يمكننا الجلوس في الخارج؟' },
          { german: 'Der Tisch am Fenster ist frei.', arabic: 'الطاولة التي عند الشباك خالية.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie fragt man nach Speisekarte, Tagesgericht und Empfehlungen?',
        questionArabic: 'كيف نسأل عن قائمة الطعام وطبق اليوم والترشيحات؟',
        answers: [
          { german: 'Können wir bitte die Speisekarte haben?', arabic: 'هل يمكننا قائمة الطعام من فضلكم؟' },
          { german: 'Was ist die Spezialität des Hauses?', arabic: 'ما تخصص المطعم؟' },
          { german: 'Was ist das Tagesgericht?', arabic: 'ما هو طبق اليوم؟' },
          { german: 'Was ist Ihre Empfehlung des Tages?', arabic: 'ما هو ترشيحكم لليوم؟' },
          { german: 'Können Sie mir das empfehlen?', arabic: 'هل يمكنكم أن تنصحوني بهذا؟' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Was bestellt man als Vorspeise, Hauptgericht und Nachspeise?',
        questionArabic: 'ماذا نطلب كمقبلات وطبق رئيسي وتحلية؟',
        answers: [
          { german: 'Ich möchte eine Vorspeise.', arabic: 'أريد مقبلات.' },
          { german: 'Als Vorspeise nehmen wir Salat.', arabic: 'كمقبلات نأخذ سلطة.' },
          { german: 'Als Hauptgericht nehme ich Fisch.', arabic: 'كطبق رئيسي سآخذ سمكًا.' },
          { german: 'Ich möchte ein Schnitzel.', arabic: 'أريد شنيتزل.' },
          { german: 'Und als Nachtisch ein Eis.', arabic: 'وكحلوى مثلجات.' },
          { german: 'Möchten Sie noch eine Nachspeise?', arabic: 'هل تريدون تحلية إضافية؟' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Wie wünscht man den Gargrad bei Fleisch und Sonderwünsche beim Essen?',
        questionArabic: 'كيف نطلب درجة استواء اللحم والطلبات الخاصة في الطعام؟',
        answers: [
          { german: 'Ich hätte das Steak gern medium.', arabic: 'أفضل الستيك متوسط الاستواء من فضلك.' },
          { german: 'Bitte ohne scharfe Soße und mit extra Zitrone.', arabic: 'بدون صلصة حارة ومع ليمون إضافي من فضلك.' },
          { german: 'Können wir bitte eine Box für die Reste haben?', arabic: 'هل يمكننا علبة لبقايا الطعام من فضلكم؟' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Wie bewertet man den Service und beschwert sich bei Problemen?',
        questionArabic: 'كيف نقيّم الخدمة ونشتكي عند وجود مشاكل؟',
        answers: [
          { german: 'Der Kellner ist sehr freundlich.', arabic: 'النادل ودود جدًا.' },
          { german: 'Vielen Dank für den Service', arabic: 'شكراً على الخدمة الممتازة' },
          { german: 'Das Essen ist kalt', arabic: 'الطعام بارد' },
          { german: 'Das Essen kam zu spät.', arabic: 'الطعام جاء متأخرًا.' },
          { german: 'Ich habe das nicht bestellt.', arabic: 'لم أطلب هذا.' },
          { german: 'Der Tisch ist nicht sauber.', arabic: 'الطاولة غير نظيفة.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Wie bezahlt man im Restaurant und gibt Trinkgeld?',
        questionArabic: 'كيف ندفع الحساب في المطعم ونعطي بقشيشًا؟',
        answers: [
          { german: 'Die Rechnung, bitte.', arabic: 'الحساب من فضلك.' },
          { german: 'Zusammen oder getrennt?', arabic: 'معاً أم الحساب منفصل؟' },
          { german: 'Wir möchten getrennt zahlen.', arabic: 'نريد الدفع منفصلين.' },
          { german: 'Kann ich mit Karte zahlen?', arabic: 'هل أستطيع الدفع بالبطاقة؟' },
          { german: 'Nur Barzahlung', arabic: 'الدفع نقداً فقط' },
          { german: 'Stimmt so, der Rest ist Trinkgeld.', arabic: 'تمام هكذا، والباقي بقشيش.' },
          { german: 'Wir kommen gern wieder.', arabic: 'سنعود بسرور.' }
        ]
      }
    ]
  },
  {
    id: 'cafe-drinks-desserts',
    title: 'المقهى والقهوة والحلويات — Café, Kaffee & Kuchen',
    questions: [
      {
        id: 7,
        questionGerman: 'Wie ist das Café und wann öffnet oder schließt es?',
        questionArabic: 'كيف هو المقهى ومتى يفتح أو يغلق؟',
        answers: [
          { german: 'Wir treffen uns im Café.', arabic: 'نلتقي في المقهى.' },
          { german: 'Das Café liegt im Zentrum.', arabic: 'المقهى في المركز.' },
          { german: 'Das Café hat eine Terrasse.', arabic: 'المقهى به تراس.' },
          { german: 'Das Café schließt um sechs.', arabic: 'المقهى يغلق في السادسة.' },
          { german: 'Das Café ist heute geschlossen.', arabic: 'المقهى مغلق اليوم.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Wie bestellst du Kaffee, Espresso, Cappuccino oder Tee?',
        questionArabic: 'كيف تطلب قهوة أو إسبريسو أو كابتشينو أو شايًا؟',
        answers: [
          { german: 'Einen Kaffee mit Milch, bitte.', arabic: 'قهوة بالحليب من فضلك.' },
          { german: 'Ein doppelter Espresso macht mich wach.', arabic: 'إسبريسو مزدوج يصحيني.' },
          { german: 'Wir bestellen zwei Cappuccinos.', arabic: 'نطلب اثنين كابتشينو.' },
          { german: 'Ich nehme lieber einen heißen Tee.', arabic: 'أفضل شايًا ساخنًا.' },
          { german: 'Der Kaffee ist zu heiß.', arabic: 'القهوة ساخنة جدًا.' },
          { german: 'Der Kaffee schmeckt bitter.', arabic: 'طعم القهوة مُر.' },
          { german: 'Einen Kaffee zum Mitnehmen, bitte.', arabic: 'قهوة تيك أواي من فضلك.' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Welche Kuchen, Torten und Eissorten gibt es im Café?',
        questionArabic: 'ما أنواع الكيك والتورتة والمثلجات المتوفرة في المقهى؟',
        answers: [
          { german: 'Ein Stück Schokoladenkuchen, bitte.', arabic: 'قطعة كيك بالشوكولاتة من فضلك.' },
          { german: 'Der Kuchen ist frisch gebacken.', arabic: 'الكعكة خُبزت طازجة.' },
          { german: 'Der Kuchen ist schon ausverkauft.', arabic: 'الكعكة نفدت بالفعل.' },
          { german: 'Ich nehme die Schokoladentorte.', arabic: 'سآخذ تورتة الشوكولاتة.' },
          { german: 'Ein frisches Croissant zum Kaffee ist perfekt.', arabic: 'كرواسون طازج مع القهوة مثالي.' },
          { german: 'Ich nehme ein Eis mit Schokolade.', arabic: 'سآخذ مثلجات بالشوكولاتة.' }
        ]
      }
    ]
  },
  {
    id: 'nutrition-allergies',
    title: 'التغذية والحساسية والمكونات — Ernährung & Allergien',
    questions: [
      {
        id: 10,
        questionGerman: 'Welche Fragen stellt man zu Vegetarisch, Halal und Zutaten?',
        questionArabic: 'ما الأسئلة التي تُطرح عن الأكل النباتي والحلال والمكونات؟',
        answers: [
          { german: 'Haben Sie vegetarische Gerichte?', arabic: 'هل لديكم أطباق نباتية؟' },
          { german: 'Ist das Halal?', arabic: 'هل هذا حلال؟' },
          { german: 'Enthält das Schweinefleisch?', arabic: 'هل يحتوي على لحم خنزير؟' },
          { german: 'Enthält das Alkohol?', arabic: 'هل يحتوي على كحول؟' },
          { german: 'Kann ich die Zutaten erfahren?', arabic: 'هل يمكنني معرفة المكونات؟' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Wie erklärt man Allergien, Unverträglichkeiten und Diäten?',
        questionArabic: 'كيف تشرح الحساسية وعدم التحمل والحميات الغذائية؟',
        answers: [
          { german: 'Ich habe eine Laktoseintoleranz.', arabic: 'لدي عدم تحمل اللاكتوز.' },
          { german: 'Ich vertrage kein Gluten.', arabic: 'لا أتحمل الغلوتين.' },
          { german: 'Ich bin allergisch gegen Nüsse', arabic: 'لدي حساسية ضد المكسرات' },
          { german: 'Ich habe eine Erdnussallergie.', arabic: 'لدي حساسية من الفول السوداني.' },
          { german: 'Ich mache eine Diät.', arabic: 'أتبع حمية.' },
          { german: 'Ich brauche einen Ernährungsplan.', arabic: 'أحتاج خطة غذائية.' }
        ]
      },
      {
        id: 12,
        questionGerman: 'Wie fragt man nach Leitungswasser oder Kreuzkontamination in der Küche?',
        questionArabic: 'كيف نسأل عن ماء الصنبور أو التلامس الغذائي في المطبخ؟',
        answers: [
          { german: 'Kann ich bitte ein Glas Leitungswasser bekommen?', arabic: 'هل يمكنني كوب ماء من الصنبور من فضلكم؟' },
          { german: 'Wird das in einer separaten Pfanne zubereitet?', arabic: 'هل يُحضّر هذا في مقلاة منفصلة؟' }
        ]
      }
    ]
  },
  {
    id: 'delivery-takeaway',
    title: 'التوصيل والطلبات الخارجية — Lieferservice & Mitnehmen',
    questions: [
      {
        id: 13,
        questionGerman: 'Wie bestellt man online und fragt nach Lieferzeit und Kosten?',
        questionArabic: 'كيف نطلب أونلاين ونسأل عن وقت التوصيل والتكلفة؟',
        answers: [
          { german: 'Ich möchte eine Bestellung aufgeben.', arabic: 'أريد تقديم طلب.' },
          { german: 'Liefern Sie auch nach Hause?', arabic: 'هل توصلون إلى المنزل أيضًا؟' },
          { german: 'Die Lieferung kostet drei Euro.', arabic: 'التوصيل يكلف ثلاثة يوروهات.' },
          { german: 'Wie lange dauert die Lieferung?', arabic: 'كم تستغرق التوصيل؟' },
          { german: 'Die Bestellung ist unterwegs.', arabic: 'الطلب في الطريق.' },
          { german: 'Bitte klingeln Sie zweimal.', arabic: 'من فضلكم ارنوا الجرس مرتين.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Was sagt man bei Fehlern, fehlenden Artikeln und Quittung?',
        questionArabic: 'ماذا نقول عند وجود خطأ أو نقص أو طلب إيصال؟',
        answers: [
          { german: 'Das Essen ist kalt angekommen.', arabic: 'وصل الطعام باردًا.' },
          { german: 'Ich habe eine falsche Bestellung bekommen.', arabic: 'تلقيت طلبًا خاطئًا.' },
          { german: 'Das Getränk fehlt.', arabic: 'المشروب ناقص.' },
          { german: 'Ich brauche eine Quittung.', arabic: 'أحتاج إيصالًا.' },
          { german: 'Ich bin mit der Lieferung zufrieden.', arabic: 'أنا راضٍ عن التوصيل.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Wie ändert oder storniert man eine Lieferbestellung noch rechtzeitig?',
        questionArabic: 'كيف نعدل أو نلغي طلب التوصيل في الوقت المناسب؟',
        answers: [
          { german: 'Kann ich die Lieferadresse noch ändern?', arabic: 'هل يمكنني تغيير عنوان التوصيل بعد؟' },
          { german: 'Ich möchte die Bestellung stornieren, weil sie noch nicht zubereitet wurde.', arabic: 'أريد إلغاء الطلب لأنه لم يُحضّر بعد.' }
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

export default function SentencesRestaurantCafe() {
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

      <h1 className="page-title">أسئلة وأجوبة: المطعم والمقهى والتوصيل باللغة الألمانية</h1>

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