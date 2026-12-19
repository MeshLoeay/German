import React, { useState } from 'react';

const urWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Kultur', arabic: 'الثقافة', sentences: [{ german: 'Die Kultur verbindet Menschen.', arabic: 'الثقافة تربط الناس.' }, { german: 'Die Kunst wächst.', arabic: 'الفن ينمو.' }, { german: 'Das Museum zeigt sie.', arabic: 'المتحف يعرضها.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Natur', arabic: 'الطبيعة', sentences: [{ german: 'Die Natur ist ruhig.', arabic: 'الطبيعة هادئة.' }, { german: 'Die Bäume blühen.', arabic: 'الأشجار تزهر.' }, { german: 'Das Wasser glänzt.', arabic: 'الماء يلمع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Figur', arabic: 'الشكل / الشخصية', sentences: [{ german: 'Die Figur ist bekannt.', arabic: 'الشخصية معروفة.' }, { german: 'Die Linie stimmt.', arabic: 'الخط مضبوط.' }, { german: 'Das Bild bleibt.', arabic: 'الصورة راسخة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Spur', arabic: 'الأثر / المسار', sentences: [{ german: 'Die Spur führt weiter.', arabic: 'الأثر يقود للأمام.' }, { german: 'Die Steine liegen dort.', arabic: 'الأحجار هناك.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Kur', arabic: 'العلاج الاستشفائي / المصحة', sentences: [{ german: 'Die Kur hilft sehr.', arabic: 'العلاج الاستشفائي مفيد جدًا.' }, { german: 'Die Luft ist frisch.', arabic: 'الهواء نقي.' }, { german: 'Das Bad wärmt.', arabic: 'الحمام دافئ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Tour', arabic: 'الجولة / الرحلة', sentences: [{ german: 'Die Tour startet früh.', arabic: 'الجولة تبدأ مبكرًا.' }, { german: 'Die Gruppe folgt.', arabic: 'المجموعة تتبع.' }, { german: 'Das Wetter passt.', arabic: 'الطقس مناسب.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Flur', arabic: 'الممر / الرواق (تنويه)', sentences: [{ german: 'Die Tür steht offen.', arabic: 'الباب مفتوح.' }, { german: 'Die Lampe leuchtet.', arabic: 'المصباح مضاء.' }, { german: 'Das Licht hilft.', arabic: 'الضوء يساعد.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Uhr', arabic: 'الساعة', sentences: [{ german: 'Die Uhr tickt leise.', arabic: 'الساعة تدق بهدوء.' }, { german: 'Die Zeit läuft.', arabic: 'الوقت يمر.' }, { german: 'Das Zifferblatt glänzt.', arabic: 'الميناء يلمع.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Schur', arabic: 'الجزّ / القصّ', sentences: [{ german: 'Die Schur ist fertig.', arabic: 'الجزّ انتهى.' }, { german: 'Die Wolle liegt bereit.', arabic: 'الصوف جاهز.' }, { german: 'Das Schaf ruht.', arabic: 'الخروف يرتاح.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ur) — ثقافة وطبيعة وحياة', german: 'die Zensur', arabic: 'الرقابة', sentences: [{ german: 'Die Zensur prüft Texte.', arabic: 'الرقابة تفحص النصوص.' }, { german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Das Blatt wartet.', arabic: 'الملف ينتظر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Struktur', arabic: 'الهيكل / البنية', sentences: [{ german: 'Die Struktur ist klar.', arabic: 'البنية واضحة.' }, { german: 'Die Teile passen.', arabic: 'الأجزاء متناسقة.' }, { german: 'Das System hält.', arabic: 'النظام متماسك.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Agentur', arabic: 'الوكالة', sentences: [{ german: 'Die Agentur plant Events.', arabic: 'الوكالة تخطط للفعاليات.' }, { german: 'Die Teams arbeiten.', arabic: 'الفرق تعمل.' }, { german: 'Das Büro öffnet.', arabic: 'المكتب يفتح.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Zivilkultur', arabic: 'الثقافة المدنية', sentences: [{ german: 'Die Regeln helfen.', arabic: 'القواعد تساعد.' }, { german: 'Die Stadt wächst.', arabic: 'المدينة تنمو.' }, { german: 'Das Leben läuft.', arabic: 'الحياة مستمرة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Diktatur', arabic: 'الديكتاتورية', sentences: [{ german: 'Die Diktatur begrenzt Freiheit.', arabic: 'الديكتاتورية تقيد الحرية.' }, { german: 'Die Stimme schweigt.', arabic: 'الصوت يخفت.' }, { german: 'Das Gesetz ändert sich.', arabic: 'القانون يتغير.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Architektur', arabic: 'العمارة', sentences: [{ german: 'Die Architektur fasziniert.', arabic: 'العمارة مذهلة.' }, { german: 'Die Bögen stehen.', arabic: 'الأقواس قائمة.' }, { german: 'Das Haus glänzt.', arabic: 'المبنى يلمع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Literatur', arabic: 'الأدب', sentences: [{ german: 'Die Literatur erzählt Geschichten.', arabic: 'الأدب يروي القصص.' }, { german: 'Die Seiten fesseln.', arabic: 'الصفحات تجذب القارئ.' }, { german: 'Das Buch bleibt.', arabic: 'الكتاب باقٍ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Partitur', arabic: 'النوتة الموسيقية الكاملة', sentences: [{ german: 'Die Partitur liegt offen.', arabic: 'النوتة مفتوحة.' }, { german: 'Die Noten stimmen.', arabic: 'النوتات دقيقة.' }, { german: 'Das Orchester spielt.', arabic: 'الأوركسترا تعزف.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Konjunktur', arabic: 'الانتعاش الاقتصادي / الدورة الاقتصادية', sentences: [{ german: 'Die Konjunktur zieht an.', arabic: 'النشاط الاقتصادي يتحسن.' }, { german: 'Die Märkte reagieren.', arabic: 'الأسواق تتفاعل.' }, { german: 'Das Jahr hilft.', arabic: 'العام داعم.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Prozedur', arabic: 'الإجراء', sentences: [{ german: 'Die Prozedur dauert kurz.', arabic: 'الإجراء قصير.' }, { german: 'Die Schritte stehen.', arabic: 'الخطوات واضحة.' }, { german: 'Das Formular passt.', arabic: 'النموذج صحيح.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ur) — قانون وإدارة ومجتمع', german: 'die Signatur', arabic: 'التوقيع', sentences: [{ german: 'Die Signatur fehlt noch.', arabic: 'التوقيع ناقص.' }, { german: 'Die Datei ist fertig.', arabic: 'الملف جاهز.' }, { german: 'Das Dokument gilt.', arabic: 'المستند سارٍ.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Rezeptur', arabic: 'التركيبة / الوصفة', sentences: [{ german: 'Die Rezeptur ist alt.', arabic: 'التركيبة قديمة.' }, { german: 'Die Zutaten passen.', arabic: 'المكونات متوافقة.' }, { german: 'Das Ergebnis schmeckt.', arabic: 'النتيجة لذيذة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Temperatur', arabic: 'درجة الحرارة', sentences: [{ german: 'Die Temperatur sinkt.', arabic: 'درجة الحرارة تنخفض.' }, { german: 'Die Luft kühlt ab.', arabic: 'الهواء يبرد.' }, { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Frisur', arabic: 'تسريحة الشعر', sentences: [{ german: 'Die Frisur sitzt gut.', arabic: 'التسريحة مرتبة.' }, { german: 'Die Haare glänzen.', arabic: 'الشعر يلمع.' }, { german: 'Das Bild passt.', arabic: 'المظهر جميل.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Glasur', arabic: 'الطلاء اللامع / التزجيج', sentences: [{ german: 'Die Glasur glänzt.', arabic: 'الطلاء يلمع.' }, { german: 'Die Schicht ist dünn.', arabic: 'الطبقة رقيقة.' }, { german: 'Das Stück trocknet.', arabic: 'القطعة تجف.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Mixtur', arabic: 'المزيج', sentences: [{ german: 'Die Mixtur wirkt schnell.', arabic: 'المزيج فعال بسرعة.' }, { german: 'Die Tropfen fallen.', arabic: 'القطرات تنزل.' }, { german: 'Das Glas ist klar.', arabic: 'الكأس صافٍ.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Tortur', arabic: 'العذاب / المشقة الشديدة', sentences: [{ german: 'Die Tortur endet bald.', arabic: 'المشقة تنتهي قريبًا.' }, { german: 'Die Pause naht.', arabic: 'الراحة تقترب.' }, { german: 'Das Ziel hilft.', arabic: 'الهدف يدعم.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Zuchtspur', arabic: 'أثر (استبدل بـ die Spur)', sentences: [{ german: 'Die Linie bleibt.', arabic: 'الخط باقٍ.' }, { german: 'Die Daten zeigen es.', arabic: 'البيانات توضحه.' }, { german: 'Das Feld stimmt.', arabic: 'الحقل صحيح.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Karikatur', arabic: 'الكاريكاتير', sentences: [{ german: 'Die Karikatur trifft genau.', arabic: 'الكاريكاتير دقيق.' }, { german: 'Die Linien lachen.', arabic: 'الخطوط ساخرة.' }, { german: 'Das Blatt erscheint.', arabic: 'الصفحة تُنشر.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Miniatur', arabic: 'المنمنمة / النموذج المصغر', sentences: [{ german: 'Die Miniatur ist fein.', arabic: 'النموذج المصغر دقيق.' }, { german: 'Die Details stimmen.', arabic: 'التفاصيل واضحة.' }, { german: 'Das Regal trägt sie.', arabic: 'الرف يحملها.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ur) — تقنية وصحة وقياس', german: 'die Statur', arabic: 'القامة / البنية الجسدية', sentences: [{ german: 'Die Statur wirkt stark.', arabic: 'البنية تبدو قوية.' }, { german: 'Die Haltung ist gerade.', arabic: 'الوقفة مستقيمة.' }, { german: 'Das Bild bleibt.', arabic: 'المشهد راسخ.' }] }
];

export default function DieUrWordsPage() {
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

  const renderColoredDieWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'die') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ur') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';
      return (
        <span>
          <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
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
      const lower = core.toLowerCase();

      if (lower === 'die') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lower.endsWith('ur') && core.length > 2) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -2)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-2)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = urWordsData.filter(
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
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #f472b6; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #f472b6; }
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ur)</h1>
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
                  <div className="german-word">{renderColoredDieWord(item.german)}</div>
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