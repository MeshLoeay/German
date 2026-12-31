import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'city-directions',
    title: 'المدينة والاتجاهات والخدمات — Stadt & Wegbeschreibung',
    questions: [
      {
        id: 1,
        questionGerman: 'Wie fragt man nach dem Weg und beschreibt Richtungen in der Stadt?',
        questionArabic: 'كيف نسأل عن الطريق ونصف الاتجاهات في المدينة؟',
        answers: [
          { german: 'Entschuldigung, wie komme ich zum Stadtzentrum?', arabic: 'عذرًا، كيف أصل إلى وسط المدينة؟' },
          { german: 'Gehen Sie geradeaus und dann nach links.', arabic: 'اذهب مباشرة ثم انعطف إلى اليسار.' },
          { german: 'Biegen Sie dann an der Ampel rechts ab.', arabic: 'ثم انعطف يمينًا عند إشارة المرور.' },
          { german: 'Es ist gleich um die Ecke.', arabic: 'إنه قريب جدًا عند الزاوية.' },
          { german: 'Können Sie mir den Weg auf der Karte zeigen?', arabic: 'هل يمكنك أن تريني الطريق على الخريطة؟' },
          { german: 'Ich glaube, ich bin falsch.', arabic: 'أظن أنني في الطريق الخطأ.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wo befinden sich wichtige Orte wie Bahnhof, Bank, Apotheke und Polizei?',
        questionArabic: 'أين تقع الأماكن المهمة مثل المحطة والبنك والصيدلية والشرطة؟',
        answers: [
          { german: 'Wo befindet sich das nächste Krankenhaus?', arabic: 'أين يقع أقرب مستشفى؟' },
          { german: 'Die Post ist neben der Bank.', arabic: 'مكتب البريد بجانب البنك.' },
          { german: 'Die Apotheke befindet sich gegenüber dem Supermarkt.', arabic: 'تقع الصيدلية مقابل السوبر ماركت.' },
          { german: 'Die Polizeistation ist neben dem Rathaus.', arabic: 'قسم الشرطة بجانب مبنى البلدية.' },
          { german: 'Das Kino ist zwischen dem Café und der Bank.', arabic: 'السينما بين المقهى والبنك.' },
          { german: 'Wo kann ich Geld abheben?', arabic: 'أين يمكنني سحب المال؟' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wie lange dauert der Weg zu Fuß und was beachtet man an Ampeln?',
        questionArabic: 'كم يستغرق الطريق سيرًا على الأقدام وماذا نراعي عند الإشارات؟',
        answers: [
          { german: 'Das Museum ist nur fünf Minuten zu Fuß entfernt.', arabic: 'المتحف يبعد خمس دقائق فقط سيرًا على الأقدام.' },
          { german: 'Sie können einfach zu Fuß gehen.', arabic: 'يمكنك الذهاب بسهولة سيرًا على الأقدام.' },
          { german: 'Die Fußgängerampel ist rot.', arabic: 'إشارة مرور المشاة حمراء.' },
          { german: 'Jetzt ist die Ampel grün.', arabic: 'الآن إشارة المرور خضراء.' },
          { german: 'Die Brücke führt über den Fluss.', arabic: 'الجسر يمر فوق النهر.' }
        ]
      }
    ]
  },
  {
    id: 'airport-flights',
    title: 'المطار والرحلات والأمتعة — Flughafen & Flüge',
    questions: [
      {
        id: 4,
        questionGerman: 'Was fragt man beim Check-in, zur Sicherheitskontrolle und zum Gate?',
        questionArabic: 'ماذا نسأل عند تسجيل الوصول والتفتيش الأمني والبوابة؟',
        answers: [
          { german: 'Wo ist der Check-in-Schalter?', arabic: 'أين مكتب تسجيل الوصول؟' },
          { german: 'Ich möchte einchecken.', arabic: 'أريد تسجيل الوصول.' },
          { german: 'Wo ist das Gate?', arabic: 'أين البوابة؟' },
          { german: 'Wo ist die Sicherheitskontrolle?', arabic: 'أين نقطة التفتيش الأمني؟' },
          { german: 'Bitte legen Sie die Flüssigkeiten heraus.', arabic: 'من فضلكم أخرجوا السوائل.' },
          { german: 'Ich möchte einen Fensterplatz.', arabic: 'أريد مقعدًا عند النافذة.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Wie fragt man nach Gepäck, Passkontrolle und Bordkarte?',
        questionArabic: 'كيف نسأل عن الأمتعة ومراقبة الجوازات وبطاقة الصعود؟',
        answers: [
          { german: 'Wie viel Gepäck darf ich mitnehmen?', arabic: 'كم وزن الأمتعة المسموح؟' },
          { german: 'Mein Koffer ist zu schwer.', arabic: 'حقيبتي ثقيلة جدًا.' },
          { german: 'Wo ist die Gepäckausgabe?', arabic: 'أين استلام الأمتعة؟' },
          { german: 'Die Passkontrolle ist dort.', arabic: 'مراقبة الجوازات هناك.' },
          { german: 'Wo bekomme ich die Bordkarte?', arabic: 'أين أحصل على بطاقة الصعود؟' },
          { german: 'Gibt es einen Direktflug?', arabic: 'هل توجد رحلة مباشرة؟' }
        ]
      }
    ]
  },
  {
    id: 'trains-public-transport',
    title: 'القطارات والنقل العام — Züge, Bus & U-Bahn',
    questions: [
      {
        id: 6,
        questionGerman: 'Wie kauft man Fahrkarten und fragt nach Gleis, Umsteigen und Abfahrt?',
        questionArabic: 'كيف نشتري التذاكر ونسأل عن الرصيف وتبديل القطار والانطلاق؟',
        answers: [
          { german: 'Wann fährt der nächste Zug?', arabic: 'متى القطار القادم؟' },
          { german: 'Ich brauche eine Fahrkarte nach München.', arabic: 'أحتاج تذكرة إلى ميونخ.' },
          { german: 'Auf welchem Gleis fährt der Zug?', arabic: 'من أي رصيف ينطلق القطار؟' },
          { german: 'Muss ich unterwegs umsteigen?', arabic: 'هل يجب أن أغير القطار أثناء الطريق؟' },
          { german: 'Mit einer Monatskarte fährt man viel günstiger als mit Einzeltickets.', arabic: 'باشتراك شهري يتنقل المرء بسعر أرخص بكثير من التذاكر الفردية.' },
          { german: 'Vor der Fahrt muss man die Fahrkarte am Automaten entwerten.', arabic: 'قبل الرحلة يجب ختم التذكرة في الماكينة.' }
        ]
      },
      {
        id: 7,
        questionGerman: 'Wie fährt man mit Bus, Straßenbahn, U-Bahn und Taxi im Alltag?',
        questionArabic: 'كيف نتنقل بالحافلة والترام والمترو والتاكسي في الحياة اليومية؟',
        answers: [
          { german: 'Die Linie 5 fährt direkt zum Bahnhof.', arabic: 'الخط رقم 5 يذهب مباشرة إلى محطة القطار.' },
          { german: 'In der Straßenbahn biete ich älteren Menschen meinen Sitzplatz an.', arabic: 'في الترام أعرض مقعدي لكبار السن.' },
          { german: 'Ich möchte ein Taxi rufen.', arabic: 'أريد استدعاء تاكسي.' },
          { german: 'Können Sie mich zum Hotel bringen?', arabic: 'هل يمكنك توصيلي إلى الفندق؟' },
          { german: 'Wie viel kostet die Fahrt zum Hotel?', arabic: 'كم تكلف الرحلة إلى الفندق؟' },
          { german: 'Der letzte Bus fährt um elf Uhr abends.', arabic: 'آخر حافلة تنطلق الساعة الحادية عشرة مساءً.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Was passiert, wenn dein Handy-Akku leer ist und der Schaffner kontrolliert?',
        questionArabic: 'ماذا يحدث إذا فرغت بطارية هاتفك والمحصل يفتش التذاكر؟',
        answers: [
          { german: 'Mein Handy-Akku ist leider leer, aber ich habe die Buchungsnummer.', arabic: 'للأسف بطارية هاتفي فارغة، لكن معي رقم الحجز.' },
          { german: 'Wer ohne gültige Fahrkarte fährt, muss eine hohe Strafe zahlen.', arabic: 'من يركب بدون تذكرة سارية يجب أن يدفع غرامة كبيرة.' },
          { german: 'Ich habe mein Ticket auf dem Handy.', arabic: 'تذكرتي على هاتفي.' }
        ]
      }
    ]
  },
  {
    id: 'booking-tickets-refunds',
    title: 'الحجز والتذاكر والتأمين والاسترداد — Buchung & Tarife',
    questions: [
      {
        id: 9,
        questionGerman: 'Wie bucht, ändert oder storniert man eine Reise?',
        questionArabic: 'كيف نحجز أو نعدل أو نلغي رحلة؟',
        answers: [
          { german: 'Ich möchte eine Reise buchen.', arabic: 'أريد حجز رحلة.' },
          { german: 'Die Buchung ist bestätigt.', arabic: 'الحجز مؤكد.' },
          { german: 'Ich brauche eine Bestätigung per E-Mail.', arabic: 'أحتاج تأكيدًا بالبريد الإلكتروني.' },
          { german: 'Kann ich die Buchung ändern?', arabic: 'هل يمكنني تغيير الحجز؟' },
          { german: 'Ich möchte den Flug stornieren.', arabic: 'أريد إلغاء الرحلة.' },
          { german: 'Die Buchungsnummer ist auf dem Ticket.', arabic: 'رقم الحجز على التذكرة.' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Welche Fragen stellt man zu Endpreis, Ratenzahlung, Versicherung und Rückerstattung?',
        questionArabic: 'ما الأسئلة التي تُطرح عن السعر النهائي والتقسيط والتأمين واسترداد المال؟',
        answers: [
          { german: 'Ist das der Endpreis?', arabic: 'هل هذا السعر النهائي؟' },
          { german: 'Sind die Steuern inbegriffen?', arabic: 'هل الضرائب مشمولة؟' },
          { german: 'Kann ich in Raten zahlen?', arabic: 'هل يمكنني الدفع بالتقسيط؟' },
          { german: 'Ich brauche eine Versicherung für die Reise.', arabic: 'أحتاج تأمينًا للسفر.' },
          { german: 'Gibt es einen Frühbucherrabatt?', arabic: 'هل يوجد خصم الحجز المبكر؟' },
          { german: 'Die Rückerstattung dauert eine Woche.', arabic: 'استرداد المبلغ يستغرق أسبوعًا.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Worauf achtest du bei Stornierungsbedingungen und Zusatzkosten?',
        questionArabic: 'على ماذا تنتبه في شروط الإلغاء والتكاليف الإضافية؟',
        answers: [
          { german: 'Die Stornierung kostet Geld.', arabic: 'الإلغاء يكلف مالًا.' },
          { german: 'Die Versicherung kostet extra.', arabic: 'التأمين يكلف إضافيًا.' },
          { german: 'Ich habe die Gebühr nicht gesehen.', arabic: 'لم أرَ الرسوم.' }
        ]
      }
    ]
  },
  {
    id: 'driving-rules-breakdown',
    title: 'القيادة وقوانين المرور والأعطال — Auto, Verkehr & Panne',
    questions: [
      {
        id: 12,
        questionGerman: 'Welche Verkehrsregeln gelten auf der Autobahn, an Kreuzungen und beim Parken?',
        questionArabic: 'ما قواعد المرور السارية على الطريق السريع وعند التقاطعات والركن؟',
        answers: [
          { german: 'Alle Personen im Auto müssen sich mit dem Gurt anschnallen.', arabic: 'يجب على جميع الأشخاص في السيارة ربط حزام الأمان.' },
          { german: 'Während der Fahrt darf man das Handy nicht in die Hand nehmen.', arabic: 'أثناء القيادة لا يُسمح بإمساك الهاتف باليد.' },
          { german: 'In dieser Straße gilt ein Tempolimit von dreißig Kilometern pro Stunde.', arabic: 'يسري في هذا الشارع حد أقصى للسرعة يبلغ ثلاثين كيلومترًا في الساعة.' },
          { german: 'Am Zebrastreifen muss man immer für Fußgänger anhalten.', arabic: 'عند ممر المشاة يجب التوقف دائمًا للمشاة.' },
          { german: 'An der Kreuzung hat das Auto von rechts Vorfahrt.', arabic: 'عند التقاطع تكون الأولوية للسيارة القادمة من اليمين.' },
          { german: 'Vergiss nicht, einen Parkschein am Automaten zu ziehen!', arabic: 'لا تنسَ سحب تذكرة انتظار السيارات من الماكينة!' }
        ]
      },
      {
        id: 13,
        questionGerman: 'Was sagt man bei Tanken, Mietwagen, Panne und Unfall?',
        questionArabic: 'ماذا نقول عند التزود بالوقود وتأجير السيارات والأعطال والحوادث؟',
        answers: [
          { german: 'Wo ist die nächste Tankstelle?', arabic: 'أين أقرب محطة وقود؟' },
          { german: 'Bitte volltanken.', arabic: 'املأ الخزان من فضلك.' },
          { german: 'Bei der Rückgabe des Mietwagens muss der Tank wieder voll sein.', arabic: 'عند إعادة السيارة المستأجرة يجب أن يكون خزان الوقود ممتلئًا مجددًا.' },
          { german: 'Die Batterie von meinem Auto ist leer, der Motor startet nicht.', arabic: 'بطارية سيارتي فارغة، والمحرك لا يعمل.' },
          { german: 'Der Reifen ist platt.', arabic: 'الإطار مثقوب.' },
          { german: 'Ich brauche einen Abschleppdienst.', arabic: 'أحتاج خدمة سحب سيارات.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Was machst du bei einer Panne oder einem Unfall auf der Autobahn?',
        questionArabic: 'ماذا تفعل عند عطل أو حادث على الطريق السريع؟',
        answers: [
          { german: 'Ich halte vorsichtig an und rufe einen Abschleppdienst.', arabic: 'أتوقف بحذر وأتصل بخدمة سحب السيارات.' },
          { german: 'Ich hatte einen Unfall und brauche die Versicherungsnummer.', arabic: 'تعرضت لحادث وأحتاج رقم التأمين.' },
          { german: 'Wegen eines Unfalls ist die Autobahn in Richtung Süden gesperrt.', arabic: 'بسبب حادث مروري تم إغلاق الطريق السريع باتجاه الجنوب.' }
        ]
      }
    ]
  },
  {
    id: 'travel-problems-complaints',
    title: 'مشاكل السفر والتأخير والشكاوى — Probleme & Beschwerden',
    questions: [
      {
        id: 15,
        questionGerman: 'Wie reagiert man auf Verspätungen, Ausfälle und verpasste Anschlüsse?',
        questionArabic: 'كيف نتصرف عند التأخير وإلغاء الرحلات وفوات قطار الربط؟',
        answers: [
          { german: 'Ich habe meinen Zug leider verpasst.', arabic: 'للأسف، فاتني القطار.' },
          { german: 'Der Flug wurde gestrichen.', arabic: 'ألغيت الرحلة.' },
          { german: 'Ich brauche eine Ersatzverbindung.', arabic: 'أحتاج ربطًا بديلًا.' },
          { german: 'Wegen einer Störung fährt die U-Bahn heute leider nicht.', arabic: 'بسبب عطل فني لا يعمل المترو اليوم للأسف.' },
          { german: 'Stattdessen wurden Ersatzbusse für die Fahrgäste eingesetzt.', arabic: 'وبدلًا من ذلك تم تشغيل حافلات بديلة للركاب.' },
          { german: 'Ich brauche eine Bestätigung für die Verspätung.', arabic: 'أحتاج تأكيدًا للتأخير.' }
        ]
      },
      {
        id: 16,
        questionGerman: 'Was sagt man bei Gepäckverlust, falschen Tickets und Beschwerden?',
        questionArabic: 'ماذا نقول عند فقدان الأمتعة أو التذاكر الخاطئة وتقديم الشكاوى؟',
        answers: [
          { german: 'Ich habe mein Gepäck verloren.', arabic: 'فقدت أمتعتي.' },
          { german: 'Meine Tasche ist beschädigt.', arabic: 'حقيبتي تالفة.' },
          { german: 'Das Ticket ist ungültig.', arabic: 'التذكرة غير صالحة.' },
          { german: 'Ich möchte eine Entschädigung.', arabic: 'أريد تعويضًا.' },
          { german: 'Ich werde eine Beschwerde schreiben.', arabic: 'سأكتب شكوى.' },
          { german: 'Danke, dass Sie mir geholfen haben.', arabic: 'شكرًا لأنكم ساعدتموني.' }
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

export default function SentencesTravelTransport() {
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

      <h1 className="page-title">أسئلة وأجوبة: السفر والمواصلات والقيادة باللغة الألمانية</h1>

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