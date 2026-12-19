import React, { useState } from 'react';

const atWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Mandat', arabic: 'التفويض / الولاية', sentences: [{ german: 'Das Mandat gilt lange.', arabic: 'التفويض سارٍ لفترة طويلة.' }, { german: 'Das Parlament prüft es.', arabic: 'البرلمان يراجعه.' }, { german: 'Der Termin steht.', arabic: 'الموعد محدد.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Referat', arabic: 'عرض تقديمي / تقرير', sentences: [{ german: 'Das Referat ist klar.', arabic: 'العرض واضح.' }, { german: 'Das Publikum hört zu.', arabic: 'الجمهور يستمع.' }, { german: 'Der Beamer läuft.', arabic: 'البروجكتور شغال.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Plakat', arabic: 'ملصق إعلاني', sentences: [{ german: 'Das Plakat hängt dort.', arabic: 'الملصق معلّق هناك.' }, { german: 'Das Bild ist bunt.', arabic: 'الصورة ملوّنة.' }, { german: 'Der Text ist kurz.', arabic: 'النص قصير.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Zertifikat', arabic: 'الشهادة / الاعتماد', sentences: [{ german: 'Das Zertifikat ist gültig.', arabic: 'الشهادة سارية.' }, { german: 'Das Siegel ist echt.', arabic: 'الختم أصلي.' }, { german: 'Der Name stimmt.', arabic: 'الاسم صحيح.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Attestat', arabic: 'شهادة طبية / إفادة', sentences: [{ german: 'Das Attestat liegt vor.', arabic: 'الإفادة متاحة.' }, { german: 'Das Büro prüft es.', arabic: 'المكتب يفحصها.' }, { german: 'Der Stempel fehlt nicht.', arabic: 'الختم موجود.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Konsulat', arabic: 'القنصلية', sentences: [{ german: 'Das Konsulat öffnet früh.', arabic: 'القنصلية تفتح مبكرًا.' }, { german: 'Das Formular ist fertig.', arabic: 'الاستمارة جاهزة.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Protektorat', arabic: 'المحمية / الوصاية', sentences: [{ german: 'Das Thema ist historisch.', arabic: 'الموضوع تاريخي.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Der Atlas zeigt es.', arabic: 'الأطلس يوضحه.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Direktorat', arabic: 'الإدارة العامة', sentences: [{ german: 'Das Direktorat tagt heute.', arabic: 'الإدارة تجتمع اليوم.' }, { german: 'Das Schreiben folgt.', arabic: 'الخطاب يصدر لاحقًا.' }, { german: 'Der Raum ist groß.', arabic: 'القاعة كبيرة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Sekretariat', arabic: 'السكرتارية / الأمانة', sentences: [{ german: 'Das Sekretariat hilft gern.', arabic: 'السكرتارية تساعد بكل سرور.' }, { german: 'Das Telefon klingelt.', arabic: 'الهاتف يرن.' }, { german: 'Der Tisch ist voll.', arabic: 'المكتب مليء.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -at) — مصطلحات وقرارات وعقود', german: 'das Dekanat', arabic: 'العمادة', sentences: [{ german: 'Das Dekanat ist offen.', arabic: 'العمادة مفتوحة.' }, { german: 'Das Blatt liegt dort.', arabic: 'الورقة هناك.' }, { german: 'Der Antrag läuft.', arabic: 'الطلب مستمر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Destillat', arabic: 'المقطّر / خلاصة التقطير', sentences: [{ german: 'Das Destillat ist rein.', arabic: 'المقطّر نقي.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Der Geruch ist mild.', arabic: 'الرائحة خفيفة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Kondensat', arabic: 'المتكثف', sentences: [{ german: 'Das Kondensat tropft leise.', arabic: 'المتكثف يتساقط بهدوء.' }, { german: 'Das Rohr ist kalt.', arabic: 'الأنبوب بارد.' }, { german: 'Der Tank füllt sich.', arabic: 'الخزان يمتلئ.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Konzentrat', arabic: 'المركز / خلاصة مركزة', sentences: [{ german: 'Das Konzentrat ist stark.', arabic: 'المركز قوي.' }, { german: 'Das Wasser verdünnt es.', arabic: 'الماء يخففه.' }, { german: 'Der Geschmack bleibt.', arabic: 'الطعم ثابت.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Filtrat', arabic: 'الرشاحة / السائل المصفى', sentences: [{ german: 'Das Filtrat ist klar.', arabic: 'السائل صافٍ.' }, { german: 'Das Glas hält es.', arabic: 'الزجاج يحتفظ به.' }, { german: 'Der Test endet.', arabic: 'الاختبار ينتهي.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Substrat', arabic: 'الركيزة / الوسط', sentences: [{ german: 'Das Substrat ist feucht.', arabic: 'الركيزة رطبة.' }, { german: 'Das Beet wächst gut.', arabic: 'الحوض ينمو جيدًا.' }, { german: 'Der Boden passt.', arabic: 'التربة مناسبة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Resultat', arabic: 'النتيجة / المحصلة', sentences: [{ german: 'Das Resultat überzeugt.', arabic: 'النتيجة مقنعة.' }, { german: 'Das Team feiert.', arabic: 'الفريق يحتفل.' }, { german: 'Der Bericht steht.', arabic: 'التقرير جاهز.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Format', arabic: 'الصيغة / التنسيق', sentences: [{ german: 'Das Format ist modern.', arabic: 'التنسيق حديث.' }, { german: 'Das Bild passt.', arabic: 'الصورة مناسبة.' }, { german: 'Der Export läuft.', arabic: 'التصدير شغال.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Habitat', arabic: 'الموطن الطبيعي', sentences: [{ german: 'Das Habitat ist geschützt.', arabic: 'الموطن محمي.' }, { german: 'Das Klima ist mild.', arabic: 'المناخ معتدل.' }, { german: 'Der Wald bleibt.', arabic: 'الغابة باقية.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Quadrat', arabic: 'المربع', sentences: [{ german: 'Das Quadrat ist gleichmäßig.', arabic: 'المربع متساوي الأضلاع.' }, { german: 'Das Blatt zeigt es.', arabic: 'الورقة توضحه.' }, { german: 'Der Winkel stimmt.', arabic: 'الزاوية صحيحة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -at) — علوم وتقنية وبيئة', german: 'das Duplikat', arabic: 'النسخة المطابقة', sentences: [{ german: 'Das Duplikat liegt bereit.', arabic: 'النسخة جاهزة.' }, { german: 'Das Original bleibt.', arabic: 'الأصل محفوظ.' }, { german: 'Der Code stimmt.', arabic: 'الرمز صحيح.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Projektmandat', arabic: 'تفويض المشروع', sentences: [{ german: 'Das Mandat ist klar.', arabic: 'التفويض واضح.' }, { german: 'Das Team startet.', arabic: 'الفريق يبدأ.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Abschlussreferat', arabic: 'العرض الختامي', sentences: [{ german: 'Das Referat dauert zehn Minuten.', arabic: 'العرض يستغرق عشر دقائق.' }, { german: 'Das Blatt hilft.', arabic: 'الورقة تساعد.' }, { german: 'Der Applaus folgt.', arabic: 'التصفيق يأتي.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Filmplakat', arabic: 'ملصق الفيلم', sentences: [{ german: 'Das Plakat fällt auf.', arabic: 'الملصق لافت.' }, { german: 'Das Kino öffnet.', arabic: 'السينما تفتح.' }, { german: 'Der Abend beginnt.', arabic: 'المساء يبدأ.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Sprachzertifikat', arabic: 'شهادة اللغة', sentences: [{ german: 'Das Zertifikat hilft sehr.', arabic: 'الشهادة تفيد كثيرًا.' }, { german: 'Das Niveau passt.', arabic: 'المستوى مناسب.' }, { german: 'Der Antrag läuft.', arabic: 'الطلب مستمر.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Rohformat', arabic: 'الصيغة الخام', sentences: [{ german: 'Das Format ist groß.', arabic: 'الصيغة كبيرة.' }, { german: 'Das Studio speichert es.', arabic: 'الاستوديو يحفظها.' }, { german: 'Der Schnitt folgt.', arabic: 'المونتاج لاحقًا.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Endergebnis-Resultat', arabic: 'محصلة النتيجة', sentences: [{ german: 'Das Resultat stimmt.', arabic: 'المحصلة صحيحة.' }, { german: 'Das Team prüft es.', arabic: 'الفريق يفحصها.' }, { german: 'Der Bericht steht.', arabic: 'التقرير جاهز.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Generalkonsulat', arabic: 'القنصلية العامة', sentences: [{ german: 'Das Konsulat liegt zentral.', arabic: 'القنصلية في الوسط.' }, { german: 'Das Amt hilft.', arabic: 'المكتب يساعد.' }, { german: 'Der Termin passt.', arabic: 'الموعد مناسب.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Schulreferat', arabic: 'تقرير مدرسي', sentences: [{ german: 'Das Referat ist fertig.', arabic: 'التقرير جاهز.' }, { german: 'Das Heft liegt da.', arabic: 'الدفتر هناك.' }, { german: 'Der Vortrag läuft.', arabic: 'العرض مستمر.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Werbeplakat', arabic: 'ملصق دعائي', sentences: [{ german: 'Das Plakat ist neu.', arabic: 'الملصق جديد.' }, { german: 'Das Licht trifft es.', arabic: 'الضوء يقع عليه.' }, { german: 'Der Weg ist voll.', arabic: 'الطريق مزدحم.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -at) — مركبات ومصطلحات إضافية', german: 'das Prüfungsattestat', arabic: 'إفادة امتحان', sentences: [{ german: 'Das Attestat ist gültig.', arabic: 'الإفادة سارية.' }, { german: 'Das Büro schickt es.', arabic: 'المكتب يرسلها.' }, { german: 'Der Termin endet.', arabic: 'الموعد ينتهي.' }] }
];

export default function DasAtWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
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

  const renderColoredWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('at') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';
      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>}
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
      if (core.toLowerCase() === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = atWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 30px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #22c55e; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #22c55e; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 24px; line-height: 1; z-index: 2; pointer-events: none; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 6px; gap: 10px; }
        .item-number { position: absolute; top: -10px; left: 20px; width: 22px; height: 22px; border-radius: 50%; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; white-space: nowrap; }
        .sentences-box { width: 100%; margin-top: 16px; margin-bottom: 10px; padding-top: 12px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 20px; }
        .sentence-row { position: relative; width: 100%; padding: 16px 16px 12px 16px; border-radius: 25px 8px; border: 1.5px solid rgba(148, 163, 184, 0.7); background: rgba(15, 23, 42, 0.65); display: flex; flex-direction: column; align-items: stretch; gap: 6px; box-sizing: border-box; cursor: pointer; }
        .sentence-speaker { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: #1e293b; border: 1.5px solid rgba(148, 163, 184, 0.85); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; line-height: 1; z-index: 2; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 999px; padding: 5px 18px; font-size: 0.78rem; font-weight: 900; color: #ffffff; cursor: pointer; z-index: 3; white-space: nowrap; line-height: 1.25; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; border-radius: 30px 6px; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">كلمات الأداة المحايدة (das -at)</h1>
      <div className="search-container">
        <input type="text" placeholder="ابحث عن كلمة ألمانية أو عربية..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div className="vocab-card" onClick={() => speakGerman(item.german)}>
                <div className="item-number">{item.id}</div>
                <div className="top-speaker-badge">🔊</div>
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredWord(item.german)}</div>
                </div>
                {isOpen && (
                  <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                    {item.sentences.map((s, idx) => (
                      <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">{renderColoredSentence(s.german)}</div>
                      </div>
                    ))}
                  </div>
                )}
                <button type="button" onClick={(e) => toggleCardSentences(item.id, e)} className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}>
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