import React, { useState } from 'react';

const ogeWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Pädagoge', arabic: 'المربي / أخصائي التربية', sentences: [{ german: 'Der Pädagoge fördert Kinder.', arabic: 'المربي يدعم الأطفال.' }, { german: 'Der Pädagoge plant Projekte.', arabic: 'يخطط مشاريع تعليمية.' }, { german: 'Der Pädagoge arbeitet an der Schule.', arabic: 'يعمل في المدرسة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Demagoge', arabic: 'الديماغوجي / مثير الغوغاء', sentences: [{ german: 'Der Demagoge nutzt Emotionen.', arabic: 'يستغل العواطف.' }, { german: 'Der Ton ist manipulativ.', arabic: 'النبرة تلاعبية.' }, { german: 'Der Text warnt davor.', arabic: 'النص يحذر من ذلك.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Sozialpädagoge', arabic: 'أخصائي التربية الاجتماعية', sentences: [{ german: 'Der Sozialpädagoge berät Familien.', arabic: 'يقدم استشارة للأسر.' }, { german: 'Der Sozialpädagoge hilft Jugendlichen.', arabic: 'يساعد الشباب.' }, { german: 'Der Termin ist im Zentrum.', arabic: 'الموعد في المركز.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Heilpädagoge', arabic: 'أخصائي التربية العلاجية', sentences: [{ german: 'Der Heilpädagoge begleitet Kinder.', arabic: 'يواكب الأطفال.' }, { german: 'Der Plan ist individuell.', arabic: 'الخطة فردية.' }, { german: 'Der Fortschritt ist gut.', arabic: 'التقدم جيد.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Medienpädagoge', arabic: 'أخصائي التربية الإعلامية', sentences: [{ german: 'Der Medienpädagoge erklärt Datenschutz.', arabic: 'يشرح حماية البيانات.' }, { german: 'Der Workshop läuft online.', arabic: 'الورشة أونلاين.' }, { german: 'Der Kurs ist beliebt.', arabic: 'الدورة محبوبة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Erlebnispädagoge', arabic: 'أخصائي التعليم التجريبي', sentences: [{ german: 'Der Erlebnispädagoge organisiert Touren.', arabic: 'ينظم رحلات.' }, { german: 'Der Fokus liegt auf Teamarbeit.', arabic: 'التركيز على العمل الجماعي.' }, { german: 'Der Ausflug dauert zwei Tage.', arabic: 'الرحلة يومان.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Sonderpädagoge', arabic: 'أخصائي التربية الخاصة', sentences: [{ german: 'Der Sonderpädagoge passt Methoden an.', arabic: 'يعدّل الأساليب.' }, { german: 'Der Raum ist barrierefrei.', arabic: 'المكان مهيأ للجميع.' }, { german: 'Der Austausch ist eng.', arabic: 'التواصل مستمر.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Musikpädagoge', arabic: 'معلم التربية الموسيقية', sentences: [{ german: 'Der Musikpädagoge gibt Unterricht.', arabic: 'يقدم دروسًا.' }, { german: 'Der Übungsraum ist schalldicht.', arabic: 'غرفة التدريب عازلة للصوت.' }, { german: 'Der Schüler spielt Klavier.', arabic: 'الطالب يعزف البيانو.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Sportpädagoge', arabic: 'أخصائي التربية الرياضية', sentences: [{ german: 'Der Sportpädagoge leitet Kurse.', arabic: 'يدير حصصًا رياضية.' }, { german: 'Der Fokus liegt auf Bewegung.', arabic: 'التركيز على الحركة.' }, { german: 'Der Platz ist bereit.', arabic: 'الملعب جاهز.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -oge) — الأشهر واليومي', german: 'der Sprachpädagoge', arabic: 'أخصائي تعليم اللغات', sentences: [{ german: 'Der Sprachpädagoge übt Dialoge.', arabic: 'يدرب على الحوار.' }, { german: 'Der Wortschatz wächst schnell.', arabic: 'المفردات تنمو بسرعة.' }, { german: 'Der Kurs ist praxisnah.', arabic: 'الدورة عملية.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Pädagogikprofessor', arabic: 'أستاذ تربية (للمقارنة)', sentences: [{ german: 'Der Hörsaal ist voll.', arabic: 'المدرج ممتلئ.' }, { german: 'Der Vortrag beginnt.', arabic: 'المحاضرة تبدأ.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Demagoge', arabic: 'خطيب شعبوي حاد', sentences: [{ german: 'Der Redner sucht Beifall.', arabic: 'الخطيب يبحث عن التصفيق.' }, { german: 'Der Satz ist laut.', arabic: 'الجملة عالية.' }, { german: 'Der Kontext zählt.', arabic: 'السياق مهم.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Sozialpädagoge', arabic: 'مرشد اجتماعي', sentences: [{ german: 'Der Berater hilft vor Ort.', arabic: 'المستشار يساعد ميدانيًا.' }, { german: 'Der Kontakt ist vertraulich.', arabic: 'التواصل سري.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Kunstpädagoge', arabic: 'معلم التربية الفنية', sentences: [{ german: 'Der Lehrer zeigt Techniken.', arabic: 'المعلم يوضح التقنيات.' }, { german: 'Der Tisch ist voll Farben.', arabic: 'الطاولة مليئة بالألوان.' }, { german: 'Der Entwurf ist fertig.', arabic: 'المسودة جاهزة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Theaterpädagoge', arabic: 'أخصائي المسرح التربوي', sentences: [{ german: 'Der Leiter probt Szenen.', arabic: 'يتدرب على مشاهد.' }, { german: 'Der Saal ist ruhig.', arabic: 'القاعة هادئة.' }, { german: 'Der Auftritt klappt.', arabic: 'العرض ينجح.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Erwachsenenpädagoge', arabic: 'أخصائي تعليم الكبار', sentences: [{ german: 'Der Kurs findet abends statt.', arabic: 'الدورة مساءً.' }, { german: 'Der Stoff ist kompakt.', arabic: 'المادة مكثفة.' }, { german: 'Der Austausch hilft.', arabic: 'النقاش مفيد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Berufspädagoge', arabic: 'أخصائي التعليم المهني', sentences: [{ german: 'Der Ausbilder erklärt Werkzeuge.', arabic: 'يشرح الأدوات.' }, { german: 'Der Ablauf ist sicher.', arabic: 'الخطوات آمنة.' }, { german: 'Der Test folgt.', arabic: 'الاختبار لاحقًا.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Umweltpädagoge', arabic: 'أخصائي التربية البيئية', sentences: [{ german: 'Der Rundgang führt in den Wald.', arabic: 'الجولة في الغابة.' }, { german: 'Der Fokus liegt auf Natur.', arabic: 'التركيز على الطبيعة.' }, { german: 'Der Tag ist lehrreich.', arabic: 'اليوم غني بالفائدة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Religionspädagoge', arabic: 'معلم التربية الدينية', sentences: [{ german: 'Der Kurs bespricht Texte.', arabic: 'الدورة تناقش نصوصًا.' }, { german: 'Der Ton ist respektvoll.', arabic: 'النبرة تحترم الجميع.' }, { german: 'Der Raum ist hell.', arabic: 'الغرفة مضاءة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -oge) — سياقات أكاديمية وثقافية', german: 'der Kulturpädagoge', arabic: 'أخصائي التربية الثقافية', sentences: [{ german: 'Der Workshop verbindet Kunst.', arabic: 'الورشة تربط الفنون.' }, { german: 'Der Plan ist offen.', arabic: 'الخطة مرنة.' }, { german: 'Der Abend ist gelungen.', arabic: 'الأمسية ناجحة.' }] }
];

const pureOgeWordsData = ogeWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('oge')
);

function buildOgeSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function OgeWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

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

  const renderColoredOgeWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('oge') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && (
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          )}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';

      const lowerCore = core.toLowerCase();
      if (lowerCore === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      if (lowerCore.endsWith('oge') && core.length > 3) {
        const stem = core.slice(0, -3);
        const ending = core.slice(-3);
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>
          {space}
        </React.Fragment>
      );
    });
  };

  const filteredData = pureOgeWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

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
          padding: 0 10px;
          box-sizing: border-box;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          min-width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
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
          margin-top: 16px;
          margin-bottom: 10px;
          padding-top: 12px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sentence-row {
          position: relative;
          width: 100%;
          padding: 16px 16px 12px 16px;
          border-radius: 25px 8px;
          border: 1.5px solid rgba(148, 163, 184, 0.7);
          background: rgba(15, 23, 42, 0.65);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          cursor: pointer;
        }
        .sentence-speaker {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #1e293b;
          border: 1.5px solid rgba(148, 163, 184, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          line-height: 1;
          z-index: 2;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -oge)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = buildOgeSentences(item);

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.german)}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredOgeWord(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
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
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}