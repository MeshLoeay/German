import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'home-overview',
    title: 'المنزل والغرف والمرافق — Zuhause & Zimmer',
    questions: [
      {
        id: 1,
        questionGerman: 'Wo bist du und wie ist dein Zuhause?',
        questionArabic: 'أين أنت وكيف هو منزلك؟',
        answers: [
          { german: 'Ich bin zu Hause.', arabic: 'أنا في المنزل.' },
          { german: 'Mein Zuhause ist sehr gemütlich.', arabic: 'منزلي مريح جدًا.' },
          { german: 'Ich wohne allein.', arabic: 'أعيش بمفردي.' },
          { german: 'Ich fühle mich zu Hause sehr wohl.', arabic: 'أشعر براحة كبيرة في المنزل.' },
          { german: 'Hier ist es immer gemütlich.', arabic: 'المكان هنا مريح دائمًا.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie groß und wie sauber ist dein Zimmer?',
        questionArabic: 'ما حجم غرفتك وكيف هي نظافتها؟',
        answers: [
          { german: 'Mein Zimmer ist groß.', arabic: 'غرفتي كبيرة.' },
          { german: 'Mein Zimmer ist sehr sauber.', arabic: 'غرفتي نظيفة جدًا.' },
          { german: 'Mein Zimmer ist nicht sehr groß.', arabic: 'غرقتي ليست كبيرة جدًا.' },
          { german: 'Mein Zimmer hat ein großes Fenster.', arabic: 'غرقتي تحتوي على نافذة كبيرة.' },
          { german: 'Das Haus ist jetzt sauber und ordentlich.', arabic: 'المنزل الآن نظيف ومرتب.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wo liegen Küche, Badezimmer und Schlafzimmer?',
        questionArabic: 'أين يقع المطبخ والحمام وغرفة النوم؟',
        answers: [
          { german: 'Die Küche ist neben dem Wohnzimmer.', arabic: 'المطبخ بجوار غرفة المعيشة.' },
          { german: 'Die Küche ist neben dem Esszimmer.', arabic: 'المطبخ بجانب غرفة الطعام.' },
          { german: 'Das Badezimmer ist im ersten Stock.', arabic: 'الحمام في الطابق الأول.' },
          { german: 'Das Badezimmer ist neben der Küche.', arabic: 'الحمام بجانب المطبخ.' },
          { german: 'Das Schlafzimmer ist sehr ruhig.', arabic: 'غرفة النوم هادئة جدًا.' },
          { german: 'Das Kinderzimmer ist oben.', arabic: 'غرفة الأطفال في الأعلى.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Was gibt es sonst noch im Haus oder in der Wohnung?',
        questionArabic: 'ماذا يوجد أيضًا في المنزل أو الشقة؟',
        answers: [
          { german: 'Das Haus hat drei Schlafzimmer.', arabic: 'يحتوي المنزل على ثلاث غرف نوم.' },
          { german: 'Wir haben einen kleinen Garten.', arabic: 'لدينا حديقة صغيرة.' },
          { german: 'Wir haben einen Balkon.', arabic: 'لدينا شرفة.' },
          { german: 'Wir haben auch einen Keller.', arabic: 'لدينا أيضًا قبو في المنزل.' },
          { german: 'Die Garage ist hinter dem Haus.', arabic: 'الجراج خلف المنزل.' },
          { german: 'Im Badezimmer gibt es eine Dusche.', arabic: 'يوجد دش في الحمام.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Wo sind Schlüssel, Brille, Schuhe und Jacke?',
        questionArabic: 'أين المفاتيح والنظارة والحذاء والسترة؟',
        answers: [
          { german: 'Wo sind meine Schlüssel?', arabic: 'أين مفاتيحي؟' },
          { german: 'Wo hast du meine Brille gesehen?', arabic: 'أين رأيت نظارتي؟' },
          { german: 'Sie liegt auf dem Tisch.', arabic: 'إنها موجودة على الطاولة.' },
          { german: 'Im Flur stehen meine Schuhe.', arabic: 'حذائي موجود في الممر.' },
          { german: 'Meine Jacke hängt im Flur.', arabic: 'سترتي معلقة في الممر.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Wie sind Fenster, Tür, Licht und Heizung?',
        questionArabic: 'ما حالة النافذة والباب والضوء والتدفئة؟',
        answers: [
          { german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' },
          { german: 'Die Tür ist abgeschlossen.', arabic: 'الباب مغلق بالمفتاح.' },
          { german: 'Die Tür ist noch offen.', arabic: 'الباب ما زال مفتوحًا.' },
          { german: 'Das Internet funktioniert nicht.', arabic: 'الإنترنت لا يعمل.' },
          { german: 'Das Wasser ist zu kalt.', arabic: 'الماء بارد جدًا.' },
          { german: 'Die Heizung funktioniert wieder.', arabic: 'التدفئة تعمل مجددًا.' }
        ]
      },
      {
        id: 7,
        questionGerman: 'Hast du Haustiere zu Hause?',
        questionArabic: 'هل لديك حيوانات أليفة في المنزل؟',
        answers: [
          { german: 'Ich habe einen Hund.', arabic: 'لدي كلب.' },
          { german: 'Unsere Katze schläft auf dem Sofa.', arabic: 'قطتنا تنام على الأريكة.' },
          { german: 'Ich mag Tiere sehr.', arabic: 'أحب الحيوانات كثيرًا.' }
        ]
      }
    ]
  },
  {
    id: 'housing-rent-furniture',
    title: 'السكن والإيجار والأثاث — Wohnung, Miete & Möbel',
    questions: [
      {
        id: 8,
        questionGerman: 'In welchem Stock wohnst du und gibt es einen Aufzug?',
        questionArabic: 'في أي طابق تسكن وهل يوجد مصعد؟',
        answers: [
          { german: 'Unsere Wohnung ist im Erdgeschoss.', arabic: 'شقتنا في الطابق الأرضي.' },
          { german: 'Wir wohnen im ersten Stock.', arabic: 'نسكن في الطابق الأول.' },
          { german: 'Ich wohne im zweiten Stock.', arabic: 'أسكن في الطابق الثاني.' },
          { german: 'Ich wohne im dritten Stock.', arabic: 'أسكن في الطابق الثالث.' },
          { german: 'Das Haus hat einen Aufzug.', arabic: 'البيت به مصعد.' },
          { german: 'Der Aufzug ist neu.', arabic: 'المصعد جديد.' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Wie groß ist die Wohnung und wie hoch ist die Miete?',
        questionArabic: 'كم مساحة الشقة وكم يبلغ الإيجار؟',
        answers: [
          { german: 'Wie groß ist die Wohnung?', arabic: 'كم مساحة الشقة؟' },
          { german: 'Meine Wohnung hat drei Zimmer.', arabic: 'شقتي بها ثلاث غرف.' },
          { german: 'Die Miete ist hoch.', arabic: 'الإيجار مرتفع.' },
          { german: 'Die Wohnung kostet 800 Euro.', arabic: 'الشقة تكلف 800 يورو.' },
          { german: 'Die Miete ist am Monatsende fällig.', arabic: 'الإيجار مستحق في نهاية الشهر.' },
          { german: 'Der Vermieter kommt heute.', arabic: 'صاحب العقار سيأتي اليوم.' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Ist die Wohnung möbliert und wann zieht ihr um?',
        questionArabic: 'هل الشقة مفروشة ومتى ستنتقلون؟',
        answers: [
          { german: 'Das Zimmer ist möbliert.', arabic: 'الغرفة مفروشة.' },
          { german: 'Die Wohnung ist unmöbliert.', arabic: 'الشقة بدون أثاث.' },
          { german: 'Wir wohnen zur Miete.', arabic: 'نسكن بالإيجار.' },
          { german: 'Wir ziehen nächsten Monat um.', arabic: 'سننتقل الشهر القادم.' },
          { german: 'Ich teile die Wohnung mit einem Freund.', arabic: 'أشارك الشقة مع صديق.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Welche Möbel stehen in der Wohnung?',
        questionArabic: 'ما الأثاث الموجود في الشقة؟',
        answers: [
          { german: 'Das Sofa steht im Wohnzimmer.', arabic: 'الأريكة في غرفة المعيشة.' },
          { german: 'Der Tisch ist aus Holz.', arabic: 'الطاولة من الخشب.' },
          { german: 'Ich habe einen Schreibtisch.', arabic: 'لدي مكتب.' },
          { german: 'Ich brauche einen neuen Schrank.', arabic: 'أحتاج خزانة جديدة.' },
          { german: 'Das Bett ist sehr bequem.', arabic: 'السرير مريح جدًا.' },
          { german: 'Die Lampe ist kaputt.', arabic: 'المصباح معطل.' }
        ]
      }
    ]
  },
  {
    id: 'housework-cleaning',
    title: 'الأعمال المنزلية والتنظيف — Hausarbeit & Putzen',
    questions: [
      {
        id: 12,
        questionGerman: 'Was machst du mit der Wäsche?',
        questionArabic: 'ماذا تفعل بالملابس والغسيل؟',
        answers: [
          { german: 'Ich muss die Wäsche waschen.', arabic: 'يجب أن أغسل الملابس.' },
          { german: 'Die Waschmaschine ist kaputt.', arabic: 'الغسالة معطلة.' },
          { german: 'Die Wäsche ist schmutzig.', arabic: 'الملابس متسخة.' },
          { german: 'Die Wäsche ist trocken.', arabic: 'الملابس جفت.' },
          { german: 'Ich hänge die Wäsche auf.', arabic: 'سأعلق الملابس.' },
          { german: 'Ich bügele meine Hemden.', arabic: 'أكوي قمصاني.' },
          { german: 'Ich wechsle die Bettwäsche.', arabic: 'سأغير ملاءات السرير.' }
        ]
      },
      {
        id: 13,
        questionGerman: 'Wie sieht es in der Küche und mit dem Geschirr aus?',
        questionArabic: 'كيف هو الوضع في المطبخ ومع الأطباق؟',
        answers: [
          { german: 'Ich spüle das Geschirr.', arabic: 'سأغسل الأطباق.' },
          { german: 'Das Geschirr ist noch schmutzig.', arabic: 'الأطباق لا تزال متسخة.' },
          { german: 'Der Abwasch ist erledigt.', arabic: 'غسيل الأطباق انتهى.' },
          { german: 'Der Geschirrspüler ist voll.', arabic: 'غسالة الأطباق ممتلئة.' },
          { german: 'Die Spülmaschine läuft.', arabic: 'غسالة الأطباق تعمل.' },
          { german: 'Der Kühlschrank ist leer.', arabic: 'الثلاجة فارغة.' },
          { german: 'Wir müssen Lebensmittel kaufen.', arabic: 'يجب أن نشتري المواد الغذائية.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Wer bringt den Müll raus und wo ist die Mülltonne?',
        questionArabic: 'من يخرج القمامة وأين حاوية القمامة؟',
        answers: [
          { german: 'Kannst du den Müll rausbringen?', arabic: 'هل يمكنك إخراج القمامة؟' },
          { german: 'Ich muss den Müll rausbringen.', arabic: 'يجب أن أخرج القمامة.' },
          { german: 'Der Müll muss raus.', arabic: 'القمامة يجب أن تخرج.' },
          { german: 'Wo steht die Mülltonne?', arabic: 'أين حاوية القمامة؟' },
          { german: 'Wir trennen den Müll.', arabic: 'نفصل القمامة.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Wann und wie putzt du die Wohnung?',
        questionArabic: 'متى وكيف تنظف الشقة؟',
        answers: [
          { german: 'Ich putze jeden Samstag das Haus.', arabic: 'أنظف المنزل كل يوم سبت.' },
          { german: 'Ich putze die Fenster am Samstag.', arabic: 'أنظف النوافذ يوم السبت.' },
          { german: 'Der Boden muss gewischt werden.', arabic: 'يجب مسح الأرضية.' },
          { german: 'Ich sauge den Teppich.', arabic: 'سأكنس السجادة بالمكنسة الكهربائية.' },
          { german: 'Ich habe Staub gewischt.', arabic: 'مسحت الغبار.' },
          { german: 'Ich kaufe Putzmittel.', arabic: 'سأشتري مواد التنظيف.' },
          { german: 'Alles ist sauber und ordentlich.', arabic: 'كل شيء نظيف ومرتب.' }
        ]
      },
      {
        id: 16,
        questionGerman: 'Was muss im Bad repariert oder gereinigt werden?',
        questionArabic: 'ماذا يجب تنظيفه أو إصلاحه في الحمام؟',
        answers: [
          { german: 'Das Bad muss gereinigt werden.', arabic: 'يجب تنظيف الحمام.' },
          { german: 'Das Bad riecht schlecht.', arabic: 'الحمام رائحته سيئة.' },
          { german: 'Der Abfluss ist verstopft.', arabic: 'البالوعة مسدودة.' },
          { german: 'Der Eimer ist im Bad.', arabic: 'الدلو في الحمام.' }
        ]
      }
    ]
  },
  {
    id: 'neighbors-hausordnung',
    title: 'الجيران ونظام المبنى — Nachbarn & Hausordnung',
    questions: [
      {
        id: 17,
        questionGerman: 'Wie sind deine Nachbarn?',
        questionArabic: 'كيف هم جيرانك؟',
        answers: [
          { german: 'Mein Nachbar ist freundlich.', arabic: 'جاري ودود.' },
          { german: 'Die Nachbarn sind neu hier.', arabic: 'الجيران جدد هنا.' },
          { german: 'Er grüßt mich jeden Morgen.', arabic: 'هو يحييني كل صباح.' },
          { german: 'Die Nachbarn helfen einander.', arabic: 'الجيران يساعدون بعضهم.' },
          { german: 'Er ist sehr hilfsbereit.', arabic: 'هو مستعد للمساعدة جدًا.' },
          { german: 'Wir leben friedlich zusammen.', arabic: 'نعيش معًا بسلام.' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Welche Regeln gelten für Ruhe und Hausordnung?',
        questionArabic: 'ما القواعد الخاصة بالهدوء ونظام المبنى؟',
        answers: [
          { german: 'Die Nachbarn sind laut.', arabic: 'الجيران صاخبون.' },
          { german: 'Die Musik ist zu laut.', arabic: 'الموسيقى عالية جدًا.' },
          { german: 'Bitte seien Sie leiser.', arabic: 'من فضلكم اخفضوا الصوت.' },
          { german: 'Bitte macht keinen Lärm.', arabic: 'من فضلكم لا تحدثوا ضجيجًا.' },
          { german: 'Wir haben eine Hausordnung.', arabic: 'لدينا نظام للمبنى.' },
          { german: 'Im Haus darf man nicht rauchen.', arabic: 'التدخين ممنوع في المبنى.' }
        ]
      },
      {
        id: 19,
        questionGerman: 'Was macht man bei Problemen im Haus?',
        questionArabic: 'ماذا نفعل عند وجود مشاكل في المبنى؟',
        answers: [
          { german: 'Wir haben Probleme mit dem Nachbarn.', arabic: 'لدينا مشاكل مع الجار.' },
          { german: 'Ich habe mich beim Nachbarn beschwert.', arabic: 'قدمت شكوى عند الجار.' },
          { german: 'Ich habe eine Beschwerde geschrieben.', arabic: 'كتبت شكوى.' },
          { german: 'Er hat sich entschuldigt.', arabic: 'لقد اعتذر.' },
          { german: 'Der Hausmeister hilft uns.', arabic: 'مدير المبنى يساعدنا.' },
          { german: 'Ich habe die Hausverwaltung angerufen.', arabic: 'اتصلت بإدارة المبنى.' }
        ]
      },
      {
        id: 20,
        questionGerman: 'Wo trifft man die Nachbarn und was teilt man?',
        questionArabic: 'أين نلتقي بالجيران وماذا نتشارك؟',
        answers: [
          { german: 'Wir treffen uns im Treppenhaus.', arabic: 'نلتقي في بئر السلم.' },
          { german: 'Wir sehen uns oft im Aufzug.', arabic: 'نلتقي كثيرًا في المصعد.' },
          { german: 'Der Aufzug ist wieder kaputt.', arabic: 'المصعد معطل مرة أخرى.' },
          { german: 'Kannst du mir Salz leihen?', arabic: 'هل يمكنك إقراضي ملحًا؟' },
          { german: 'Wir teilen den Garten.', arabic: 'نتشارك الحديقة.' }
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

export default function SentencesHome() {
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

      <h1 className="page-title">أسئلة وأجوبة: المنزل والسكن والجيران باللغة الألمانية</h1>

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