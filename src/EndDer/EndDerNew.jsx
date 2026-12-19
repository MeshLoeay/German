import React, { useState } from 'react';

const derCompleteExtrasData = [
  // 1. N-Deklination أجنبية ومهن
  {
    id: 1,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Student',
    arabic: 'الطالب الجامعي',
    sentences: [
      { german: 'Der Student lernt für die Prüfung.', arabic: 'الطالب يذاكر للامتحان.' },
      { german: 'Die Professorin fragt den Studenten.', arabic: 'الأستاذة تسأل الطالب.' },
      { german: 'Der Ausweis des Studenten ist gültig.', arabic: 'بطاقة الطالب سارية.' }
    ]
  },
  {
    id: 2,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Patient',
    arabic: 'المريض',
    sentences: [
      { german: 'Der Patient wartet im Zimmer.', arabic: 'المريض ينتظر في الغرفة.' },
      { german: 'Der Arzt untersucht den Patienten.', arabic: 'الطبيب يفحص المريض.' },
      { german: 'Die Akte des Patienten liegt bereit.', arabic: 'ملف المريض جاهز.' }
    ]
  },
  {
    id: 3,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Präsident',
    arabic: 'الرئيس',
    sentences: [
      { german: 'Der Präsident hält eine Rede.', arabic: 'الرئيس يلقي كلمة.' },
      { german: 'Die Presse begleitet den Präsidenten.', arabic: 'الصحافة ترافق الرئيس.' },
      { german: 'Der Beschluss des Präsidenten ist bekannt.', arabic: 'قرار الرئيس معروف.' }
    ]
  },
  {
    id: 4,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Kandidat',
    arabic: 'المرشح',
    sentences: [
      { german: 'Der Kandidat stellt sein Konzept vor.', arabic: 'المرشح يعرض تصوره.' },
      { german: 'Wir wählen den Kandidaten.', arabic: 'ننتخب المرشح.' },
      { german: 'Die Rede des Kandidaten war kurz.', arabic: 'كلمة المرشح كانت قصيرة.' }
    ]
  },
  {
    id: 5,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Journalist',
    arabic: 'الصحفي',
    sentences: [
      { german: 'Der Journalist schreibt einen Bericht.', arabic: 'الصحفي يكتب تقريرًا.' },
      { german: 'Der Gast spricht mit dem Journalisten.', arabic: 'الضيف يتحدث مع الصحفي.' },
      { german: 'Die Frage des Journalisten ist direkt.', arabic: 'سؤال الصحفي مباشر.' }
    ]
  },
  {
    id: 6,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Soldat',
    arabic: 'الجندي',
    sentences: [
      { german: 'Der Soldat steht auf Posten.', arabic: 'الجندي في موقعه.' },
      { german: 'Der Befehl gilt dem Soldaten.', arabic: 'الأمر يخص الجندي.' },
      { german: 'Die Uniform des Soldaten ist ordentlich.', arabic: 'زي الجندي مرتب.' }
    ]
  },
  {
    id: 7,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Philosoph',
    arabic: 'الفيلسوف',
    sentences: [
      { german: 'Der Philosoph diskutiert Ethik.', arabic: 'الفيلسوف يناقش الأخلاق.' },
      { german: 'Viele lesen den Philosophen.', arabic: 'كثيرون يقرؤون للفيلسوف.' },
      { german: 'Das Werk des Philosophen ist alt.', arabic: 'مؤلف الفيلسوف قديم.' }
    ]
  },
  {
    id: 8,
    group: 'foreign',
    categoryNum: 1,
    categoryTitle: 'N-Deklination — أسماء أجنبية ومهن',
    german: 'der Architekt',
    arabic: 'المهندس المعماري',
    sentences: [
      { german: 'Der Architekt zeichnet den Plan.', arabic: 'المعماري يرسم المخطط.' },
      { german: 'Wir treffen den Architekten.', arabic: 'نقابل المعماري.' },
      { german: 'Der Entwurf des Architekten überzeugt.', arabic: 'تصميم المعماري مقنع.' }
    ]
  },

  // 2. الجنسيات المذكرة
  {
    id: 9,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Franzose',
    arabic: 'الفرنسي',
    sentences: [
      { german: 'Der Franzose spricht fließend.', arabic: 'الفرنسي يتحدث بطلاقة.' },
      { german: 'Ich kenne den Franzosen aus dem Kurs.', arabic: 'أعرف الفرنسي من الدورة.' },
      { german: 'Der Akzent des Franzosen ist charmant.', arabic: 'لكنة الفرنسي جذابة.' }
    ]
  },
  {
    id: 10,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Türke',
    arabic: 'التركي',
    sentences: [
      { german: 'Der Türke betreibt das Café.', arabic: 'التركي يدير المقهى.' },
      { german: 'Wir helfen dem Türken beim Umzug.', arabic: 'نساعد التركي في النقل.' },
      { german: 'Der Tee des Türken ist stark.', arabic: 'شاي التركي ثقيل.' }
    ]
  },
  {
    id: 11,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Russe',
    arabic: 'الروسي',
    sentences: [
      { german: 'Der Russe spielt Schach.', arabic: 'الروسي يلعب الشطرنج.' },
      { german: 'Sie begrüßt den Russen.', arabic: 'تحيي الروسي.' },
      { german: 'Der Plan des Russen ist klar.', arabic: 'خطة الروسي واضحة.' }
    ]
  },
  {
    id: 12,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Pole',
    arabic: 'البولندي',
    sentences: [
      { german: 'Der Pole arbeitet im Team.', arabic: 'البولندي يعمل ضمن الفريق.' },
      { german: 'Ich frage den Polen nach dem Weg.', arabic: 'أسأل البولندي عن الطريق.' },
      { german: 'Der Rat des Polen hilft.', arabic: 'نصيحة البولندي مفيدة.' }
    ]
  },
  {
    id: 13,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Grieche',
    arabic: 'اليوناني',
    sentences: [
      { german: 'Der Grieche kocht gern.', arabic: 'اليوناني يحب الطبخ.' },
      { german: 'Wir besuchen den Griechen.', arabic: 'نزور اليوناني.' },
      { german: 'Der Laden des Griechen ist beliebt.', arabic: 'محل اليوناني محبوب.' }
    ]
  },
  {
    id: 14,
    group: 'nationalities',
    categoryNum: 2,
    categoryTitle: 'الجنسيات والانتماءات المذكرة (der)',
    german: 'der Deutsche',
    arabic: 'الألماني (تصريف صفة)',
    sentences: [
      { german: 'Der Deutsche wohnt in Berlin.', arabic: 'الألماني يسكن في برلين.' },
      { german: 'Ich verstehe den Deutschen gut.', arabic: 'أفهم الألماني جيدًا.' },
      { german: 'Die Antwort des Deutschen war kurz.', arabic: 'رد الألماني كان مختصرًا.' }
    ]
  },

  // 3. فخاخ Genitiv مع der و das Herz
  {
    id: 15,
    group: 'genitiv',
    categoryNum: 3,
    categoryTitle: 'فخاخ Genitiv مع der و das Herz',
    german: 'der Name',
    arabic: 'الاسم (Genitiv: des Namens)',
    sentences: [
      { german: 'Der Name steht oben.', arabic: 'الاسم مكتوب في الأعلى.' },
      { german: 'Ich notiere den Namen.', arabic: 'أدوّن الاسم.' },
      { german: 'Der Klang des Namens ist vertraut.', arabic: 'وقع الاسم مألوف.' }
    ]
  },
  {
    id: 16,
    group: 'genitiv',
    categoryNum: 3,
    categoryTitle: 'فخاخ Genitiv مع der و das Herz',
    german: 'der Gedanke',
    arabic: 'الفكرة (Genitiv: des Gedankens)',
    sentences: [
      { german: 'Der Gedanke ist wichtig.', arabic: 'الفكرة مهمة.' },
      { german: 'Ich teile den Gedanken.', arabic: 'أشارك الفكرة.' },
      { german: 'Die Tiefe des Gedankens fällt auf.', arabic: 'عمق الفكرة ملفت.' }
    ]
  },
  {
    id: 17,
    group: 'genitiv',
    categoryNum: 3,
    categoryTitle: 'فخاخ Genitiv مع der و das Herz',
    german: 'der Buchstabe',
    arabic: 'الحرف (Genitiv: des Buchstabens)',
    sentences: [
      { german: 'Der Buchstabe fehlt.', arabic: 'الحرف ناقص.' },
      { german: 'Ich korrigiere den Buchstaben.', arabic: 'أصحح الحرف.' },
      { german: 'Die Form des Buchstabens ist klar.', arabic: 'شكل الحرف واضح.' }
    ]
  },
  {
    id: 18,
    group: 'genitiv',
    categoryNum: 3,
    categoryTitle: 'فخاخ Genitiv مع der و das Herz',
    german: 'der Wille',
    arabic: 'الإرادة (Genitiv: des Willens)',
    sentences: [
      { german: 'Der Wille zählt.', arabic: 'الإرادة هي الأساس.' },
      { german: 'Ich respektiere den Willen.', arabic: 'أحترم الإرادة.' },
      { german: 'Kraft des Willens hilft oft.', arabic: 'قوة الإرادة تساعد كثيرًا.' }
    ]
  },
  {
    id: 19,
    group: 'genitiv',
    categoryNum: 3,
    categoryTitle: 'فخاخ Genitiv مع der و das Herz',
    german: 'der Glaube',
    arabic: 'الإيمان / الاعتقاد (Genitiv: des Glaubens)',
    sentences: [
      { german: 'Der Glaube gibt Halt.', arabic: 'الإيمان يمنح ثباتًا.' },
      { german: 'Man achtet den Glauben.', arabic: 'يُحترم المعتقد.' },
      { german: 'Im Sinne des Glaubens handeln.', arabic: 'التصرف وفق المعتقد.' }
    ]
  },
  // {
  //   id: 20,
  //   group: 'genitiv',
  //   categoryNum: 3,
  //   categoryTitle: 'فخاخ Genitiv مع der و das Herz',
  //   german: 'das Herz',
  //   arabic: 'القلب (استثناء محايد: des Herzens)',
  //   sentences: [
  //     { german: 'Das Herz schlägt ruhig.', arabic: 'القلب ينبض بهدوء.' },
  //     { german: 'Das Röntgenbild des Herzens ist klar.', arabic: 'صورة القلب واضحة.' },
  //     { german: 'Aus tiefstem Herzen danke ich.', arabic: 'من أعماق القلب أشكرك.' }
  //   ]
  // }
];

const articleColors = {
  der: '#00bfff',
  das: '#22c55e'
};

export default function DerCompleteExtrasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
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

  const renderColoredGerman = (text) => {
    const words = text.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';
      const lower = core.toLowerCase();

      const artColor = articleColors[lower];
      if (artColor) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: artColor, fontWeight: 'bold' }}>{core}</span>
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

  const filteredData = derCompleteExtrasData.filter((item) => {
    const matchesGroup = activeGroup === 'all' || item.group === activeGroup;
    const matchesSearch =
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 12px;
          color: inherit;
        }
        .tabs-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 18px;
          padding: 0 10px;
        }
        .tab-btn {
          border: 1px solid rgba(148, 163, 184, 0.5);
          background: rgba(15, 23, 42, 0.55);
          color: #ffffff;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 800;
          cursor: pointer;
        }
        .tab-btn.active {
          background: #00bfff;
          color: #0f172a;
          border-color: #00bfff;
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
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-bottom: 6px;
          gap: 10px;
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
          font-size: 1.0rem;
          font-weight: 900;
          text-align: right;
        }
        .german-word {
          font-size: 1.02rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          white-space: nowrap;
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

      <h1 className="page-title">إضافات (der) الكاملة — N-Deklination & Genitiv</h1>

      <div className="tabs-row">
        <button
          type="button"
          className={`tab-btn ${activeGroup === 'all' ? 'active' : ''}`}
          onClick={() => setActiveGroup('all')}
        >
          الكل
        </button>
        <button
          type="button"
          className={`tab-btn ${activeGroup === 'foreign' ? 'active' : ''}`}
          onClick={() => setActiveGroup('foreign')}
        >
          أجنبية ومهن
        </button>
        <button
          type="button"
          className={`tab-btn ${activeGroup === 'nationalities' ? 'active' : ''}`}
          onClick={() => setActiveGroup('nationalities')}
        >
          الجنسيات
        </button>
        <button
          type="button"
          className={`tab-btn ${activeGroup === 'genitiv' ? 'active' : ''}`}
          onClick={() => setActiveGroup('genitiv')}
        >
          فخاخ Genitiv
        </button>
      </div>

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
          const showHeading = activeGroup === 'all' && item.categoryNum !== lastCategoryNum;
          if (activeGroup === 'all') {
            lastCategoryNum = item.categoryNum;
          }
          const isOpen = !!openCards[item.id];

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
                <div className="top-speaker-badge">🔊</div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGerman(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item.sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredGerman(s.german)}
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