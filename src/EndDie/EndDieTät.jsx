import React, { useState } from 'react';

const taetWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Qualität', arabic: 'الجودة', sentences: [{ german: 'Die Qualität stimmt.', arabic: 'الجودة ممتازة.' }, { german: 'Die Prüfung läuft.', arabic: 'الفحص مستمر.' }, { german: 'Das Produkt hält.', arabic: 'المنتج متين.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Realität', arabic: 'الواقع', sentences: [{ german: 'Die Realität zeigt es.', arabic: 'الواقع يوضحه.' }, { german: 'Die Pläne ändern sich.', arabic: 'الخطط تتغير.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف ثابت.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Identität', arabic: 'الهوية', sentences: [{ german: 'Die Identität bleibt.', arabic: 'الهوية محفوظة.' }, { german: 'Die Karte prüft es.', arabic: 'البطاقة تتحقق منه.' }, { german: 'Das Konto steht.', arabic: 'الحساب جاهز.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Solidarität', arabic: 'التضامن', sentences: [{ german: 'Die Solidarität hilft.', arabic: 'التضامن يساعد.' }, { german: 'Die Gruppe steht auf.', arabic: 'المجموعة تقف معًا.' }, { german: 'Das Signal wirkt.', arabic: 'الرسالة واضحة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Diversität', arabic: 'التنوع', sentences: [{ german: 'Die Diversität bereichert.', arabic: 'التنوع يثري.' }, { german: 'Die Ideen wachsen.', arabic: 'الأفكار تنمو.' }, { german: 'Das Team lernt.', arabic: 'الفريق يتعلم.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Mentalität', arabic: 'العقلية / الذهنية', sentences: [{ german: 'Die Mentalität prägt.', arabic: 'العقلية تشكّل السلوك.' }, { german: 'Die Arbeit ändert sich.', arabic: 'العمل يتغير.' }, { german: 'Das Klima passt.', arabic: 'الأجواء مناسبة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Loyalität', arabic: 'الولاء / الإخلاص', sentences: [{ german: 'Die Loyalität zählt.', arabic: 'الإخلاص مهم.' }, { german: 'Die Freunde bleiben.', arabic: 'الأصدقاء يبقون.' }, { german: 'Das Wort hält.', arabic: 'الكلمة ثابتة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Autorität', arabic: 'السلطة / المرجعية', sentences: [{ german: 'Die Autorität ist klar.', arabic: 'المرجعية واضحة.' }, { german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Das Amt entscheidet.', arabic: 'الجهة تقرر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Humanität', arabic: 'الإنسانية', sentences: [{ german: 'Die Humanität leitet.', arabic: 'الإنسانية تقود.' }, { german: 'Die Hilfe kommt.', arabic: 'المساعدة تصل.' }, { german: 'Das Recht bleibt.', arabic: 'الحق باقٍ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -tät) — جودة وقيم ومجتمع', german: 'die Neutralität', arabic: 'الحياد', sentences: [{ german: 'Die Neutralität hilft.', arabic: 'الحياد يساعد.' }, { german: 'Die Runde hört zu.', arabic: 'الجلسة تستمع.' }, { german: 'Das Urteil steht.', arabic: 'القرار صدر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Aktivität', arabic: 'النشاط', sentences: [{ german: 'Die Aktivität steigt.', arabic: 'النشاط يرتفع.' }, { german: 'Die App misst es.', arabic: 'التطبيق يقيسه.' }, { german: 'Das Team startet.', arabic: 'الفريق يبدأ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Kapazität', arabic: 'السعة / الطاقة الاستيعابية', sentences: [{ german: 'Die Kapazität reicht.', arabic: 'السعة كافية.' }, { german: 'Die Server laufen.', arabic: 'الخوادم تعمل.' }, { german: 'Das Netz hält.', arabic: 'الشبكة صامدة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Produktivität', arabic: 'الإنتاجية', sentences: [{ german: 'Die Produktivität wächst.', arabic: 'الإنتاجية تنمو.' }, { german: 'Die Pause hilft.', arabic: 'الراحة تفيد.' }, { german: 'Das Tool spart Zeit.', arabic: 'الأداة توفر الوقت.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Flexibilität', arabic: 'المرونة', sentences: [{ german: 'Die Flexibilität lohnt sich.', arabic: 'المرونة مفيدة.' }, { german: 'Die Pläne passen.', arabic: 'الخطط تتكيف.' }, { german: 'Das System bleibt.', arabic: 'النظام ثابت.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Stabilität', arabic: 'الاستقرار / الثبات', sentences: [{ german: 'Die Stabilität ist hoch.', arabic: 'الثبات عالٍ.' }, { german: 'Die Verbindung hält.', arabic: 'الاتصال مستقر.' }, { german: 'Das Gebäude steht.', arabic: 'المبنى راسخ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Mobilität', arabic: 'التنقل / الحركية', sentences: [{ german: 'Die Mobilität wächst.', arabic: 'التنقل يزداد.' }, { german: 'Die Bahn fährt.', arabic: 'القطار يتحرك.' }, { german: 'Das Ticket gilt.', arabic: 'التذكرة سارية.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Priorität', arabic: 'الأولوية', sentences: [{ german: 'Die Priorität ist klar.', arabic: 'الأولوية واضحة.' }, { german: 'Die Aufgabe wartet.', arabic: 'المهمة تنتظر.' }, { german: 'Das Team liefert.', arabic: 'الفريق ينجز.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Spezialität', arabic: 'التخصص / طبق مميز', sentences: [{ german: 'Die Spezialität schmeckt.', arabic: 'الطبق المميز لذيذ.' }, { german: 'Die Küche ist voll.', arabic: 'المطبخ مشغول.' }, { german: 'Das Lokal empfiehlt.', arabic: 'المكان يرشحه.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Aktualität', arabic: 'الحداثة / المواكبة', sentences: [{ german: 'Die Aktualität zählt.', arabic: 'المواكبة مهمة.' }, { german: 'Die Daten sind neu.', arabic: 'البيانات حديثة.' }, { german: 'Das Feed lädt.', arabic: 'الخلاصة تتحدث.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -tät) — عمل وتقنية ونشاط', german: 'die Kreativität', arabic: 'الإبداع', sentences: [{ german: 'Die Kreativität hilft.', arabic: 'الإبداع يساعد.' }, { german: 'Die Ideen wachsen.', arabic: 'الأفكار تنمو.' }, { german: 'Das Design wirkt.', arabic: 'التصميم مؤثر.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Universität', arabic: 'الجامعة', sentences: [{ german: 'Die Universität öffnet.', arabic: 'الجامعة تفتح.' }, { german: 'Die Vorlesung beginnt.', arabic: 'المحاضرة تبدأ.' }, { german: 'Das Semester läuft.', arabic: 'الفصل الدراسي مستمر.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Fakultät', arabic: 'الكلية', sentences: [{ german: 'Die Fakultät ist groß.', arabic: 'الكلية كبيرة.' }, { german: 'Die Kurse starten.', arabic: 'المقررات تبدأ.' }, { german: 'Das Büro hilft.', arabic: 'المكتب يساعد.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Nationalität', arabic: 'الجنسية', sentences: [{ german: 'Die Nationalität steht dort.', arabic: 'الجنسية مذكورة هناك.' }, { german: 'Die Formulare passen.', arabic: 'النماذج مطابقة.' }, { german: 'Das Amt prüft.', arabic: 'المكتب يراجع.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Majorität', arabic: 'الأغلبية العددية', sentences: [{ german: 'Die Majorität stimmt.', arabic: 'الأغلبية توافق.' }, { german: 'Die Stimmen zählen.', arabic: 'الأصوات تُحسب.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة مؤكدة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Minorität', arabic: 'الأقلية العددية', sentences: [{ german: 'Die Minorität spricht.', arabic: 'الأقلية تتحدث.' }, { german: 'Die Punkte bleiben.', arabic: 'النقاط باقية.' }, { german: 'Das Protokoll läuft.', arabic: 'المحضر يُسجّل.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Souveränität', arabic: 'السيادة', sentences: [{ german: 'Die Souveränität gilt.', arabic: 'السيادة قائمة.' }, { german: 'Die Grenzen stehen.', arabic: 'الحدود واضحة.' }, { german: 'Das Recht schützt.', arabic: 'القانون يحمي.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Legalität', arabic: 'المشروعية / القانونية', sentences: [{ german: 'Die Legalität ist geprüft.', arabic: 'القانونية مؤكدة.' }, { german: 'Die Akten stimmen.', arabic: 'الملفات سليمة.' }, { german: 'Das Urteil folgt.', arabic: 'الحكم يصدر.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Kontinuität', arabic: 'الاستمرارية', sentences: [{ german: 'Die Kontinuität hilft.', arabic: 'الاستمرارية مفيدة.' }, { german: 'Die Routine steht.', arabic: 'الروتين ثابت.' }, { german: 'Das Projekt wächst.', arabic: 'المشروع ينمو.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Elektrizität', arabic: 'الكهرباء', sentences: [{ german: 'Die Elektrizität fließt.', arabic: 'الكهرباء تسري.' }, { german: 'Die Leitung hält.', arabic: 'الخط سليم.' }, { german: 'Das Licht geht an.', arabic: 'النور يضاء.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -tät) — علوم وقانون ومفاهيم', german: 'die Quantität', arabic: 'الكمية', sentences: [{ german: 'Die Quantität steigt.', arabic: 'الكمية ترتفع.' }, { german: 'Die Daten zeigen es.', arabic: 'البيانات توضحها.' }, { german: 'Das Lager füllt sich.', arabic: 'المخزن يمتلئ.' }] }
];

export default function DieTaetWordsPage() {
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
      const tokens = noun.split('-');
      const firstToken = tokens[0] || '';
      const hasEnding = firstToken.toLowerCase().endsWith('tät') && firstToken.length > 3;

      if (hasEnding) {
        const stem = firstToken.slice(0, -3);
        const ending = firstToken.slice(-3);
        const rest = tokens.slice(1).join('-');
        return (
          <span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            <span style={{ color: '#ffffff' }}>{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            {rest && <span style={{ color: '#ffffff' }}>-{rest}</span>}
          </span>
        );
      }

      return (
        <span>
          <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{noun}</span>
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
      if (lower.endsWith('tät') && core.length > 3) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -3)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-3)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = taetWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -tät)</h1>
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