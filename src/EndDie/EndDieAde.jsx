import React, { useState } from 'react';

const adeWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Fassade', arabic: 'الواجهة', sentences: [{ german: 'Die Fassade ist neu.', arabic: 'الواجهة جديدة.' }, { german: 'Die Fenster glänzen.', arabic: 'النوافذ تلمع.' }, { german: 'Das Haus wirkt modern.', arabic: 'المنزل يبدو حديثًا.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Parade', arabic: 'الاستعراض / الموكب', sentences: [{ german: 'Die Parade beginnt pünktlich.', arabic: 'الموكب يبدأ في موعده.' }, { german: 'Die Musik spielt.', arabic: 'الموسيقى تعزف.' }, { german: 'Das Publikum jubelt.', arabic: 'الجمهور يهتف.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Promenade', arabic: 'الممشى / الكورنيش', sentences: [{ german: 'Die Promenade ist lang.', arabic: 'الممشى طويل.' }, { german: 'Die Bänke stehen frei.', arabic: 'المقاعد متاحة.' }, { german: 'Das Meer rauscht.', arabic: 'البحر يهدّر.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Arkade', arabic: 'الممر المقوس', sentences: [{ german: 'Die Arkade spendet Schatten.', arabic: 'الممر يوفر الظل.' }, { german: 'Die Bögen sind hoch.', arabic: 'الأقواس عالية.' }, { german: 'Das Licht fällt ein.', arabic: 'الضوء يتسلل.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Esplanade', arabic: 'الساحة المفتوحة', sentences: [{ german: 'Die Esplanade ist breit.', arabic: 'الساحة واسعة.' }, { german: 'Die Wege kreuzen sich.', arabic: 'الممرات تتقاطع.' }, { german: 'Das Wetter passt.', arabic: 'الطقس مناسب.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Barrikade', arabic: 'المتراس / الحاجز', sentences: [{ german: 'Die Barrikade blockiert den Weg.', arabic: 'الحاجز يغلق الطريق.' }, { german: 'Die Schilder warnen.', arabic: 'اللافتات تحذر.' }, { german: 'Das Auto hält.', arabic: 'السيارة تتوقف.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Kaskade', arabic: 'الشلال المتدرج', sentences: [{ german: 'Die Kaskade rauscht laut.', arabic: 'الشلال يهدّر بصوت واضح.' }, { german: 'Die Tropfen sprühen.', arabic: 'القطرات تتطاير.' }, { german: 'Das Wasser glänzt.', arabic: 'الماء يلمع.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Kolonnade', arabic: 'صف الأعمدة', sentences: [{ german: 'Die Kolonnade wirkt majestätisch.', arabic: 'صف الأعمدة مهيب.' }, { german: 'Die Säulen stehen gerade.', arabic: 'الأعمدة مستقيمة.' }, { german: 'Das Dach trägt sie.', arabic: 'السقف يستند إليها.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Ballade', arabic: 'القصيدة الغنائية', sentences: [{ german: 'Die Ballade klingt traurig.', arabic: 'القصيدة الغنائية حزينة.' }, { german: 'Die Gitarre begleitet.', arabic: 'الجيتار يرافقها.' }, { german: 'Das Lied endet.', arabic: 'الأغنية تنتهي.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ade) — عمارة وأماكن ومناسبات', german: 'die Serenade', arabic: 'المقطوعة المسائية', sentences: [{ german: 'Die Serenade ertönt abends.', arabic: 'المقطوعة المسائية تعزف.' }, { german: 'Die Fenster öffnen sich.', arabic: 'النوافذ تُفتح.' }, { german: 'Das Dorf lauscht.', arabic: 'القرية تنصت.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Limonade', arabic: 'الليموناضة', sentences: [{ german: 'Die Limonade ist kalt.', arabic: 'الليموناضة باردة.' }, { german: 'Die Gläser stehen bereit.', arabic: 'الأكواب جاهزة.' }, { german: 'Das Eis schmilzt.', arabic: 'الثلج يذوب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Marmelade', arabic: 'المربى', sentences: [{ german: 'Die Marmelade schmeckt süß.', arabic: 'المربى طعمه حلو.' }, { german: 'Die Brötchen sind warm.', arabic: 'الخبز دافئ.' }, { german: 'Das Frühstück läuft.', arabic: 'الإفطار جارٍ.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Schokolade', arabic: 'الشوكولاتة', sentences: [{ german: 'Die Schokolade ist dunkel.', arabic: 'الشوكولاتة داكنة.' }, { german: 'Die Stücke brechen leicht.', arabic: 'القطع تنكسر بسهولة.' }, { german: 'Das Dessert passt.', arabic: 'الحلوى مناسبة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Marinade', arabic: 'التتبيلة', sentences: [{ german: 'Die Marinade zieht ein.', arabic: 'التتبيلة تتشرب.' }, { german: 'Die Kräuter duften.', arabic: 'الأعشاب تفوح.' }, { german: 'Das Fleisch ruht.', arabic: 'اللحم يرتاح.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Roulade', arabic: 'لفافة اللحم', sentences: [{ german: 'Die Roulade ist zart.', arabic: 'اللفافة طرية.' }, { german: 'Die Soße glänzt.', arabic: 'الصلصة تلمع.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Orangeade', arabic: 'عصير البرتقال الغازي', sentences: [{ german: 'Die Orangeade prickelt.', arabic: 'المشروب فوار.' }, { german: 'Die Flasche ist kühl.', arabic: 'الزجاجة باردة.' }, { german: 'Das Glas füllt sich.', arabic: 'الكوب يمتلئ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Remoulade', arabic: 'صلصة الريمولاد', sentences: [{ german: 'Die Remoulade ist cremig.', arabic: 'الصلصة كريمية.' }, { german: 'Die Kartoffeln warten.', arabic: 'البطاطس جاهزة.' }, { german: 'Das Brot passt.', arabic: 'الخبز مناسب.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Tapenade', arabic: 'معجون الزيتون المتبل', sentences: [{ german: 'Die Tapenade ist würzig.', arabic: 'الصلصة متبلة.' }, { german: 'Die Oliven sind reif.', arabic: 'الزيتون ناضج.' }, { german: 'Das Toast knackt.', arabic: 'الخبز مقرمش.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Brigade', arabic: 'الفرقة / الكتيبة', sentences: [{ german: 'Die Brigade rückt aus.', arabic: 'الفرقة تتحرك.' }, { german: 'Die Helfer arbeiten.', arabic: 'المساعدون يعملون.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ade) — مشروبات وأطعمة وحياة', german: 'die Kanonade', arabic: 'القصف المدفعي', sentences: [{ german: 'Die Kanonade verstummte.', arabic: 'القصف توقف.' }, { german: 'Die Rauchwolken ziehen ab.', arabic: 'سحب الدخان تنقشع.' }, { german: 'Das Tal beruhigt sich.', arabic: 'الوادي يهدأ.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Blockade', arabic: 'الحصار / الانسداد', sentences: [{ german: 'Die Blockade endet bald.', arabic: 'الحصار ينتهي قريبًا.' }, { german: 'Die Straßen öffnen.', arabic: 'الطرق تُفتح.' }, { german: 'Das Leben kehrt zurück.', arabic: 'الحياة تعود.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Charade', arabic: 'اللغز / التمثيل الإيمائي', sentences: [{ german: 'Die Charade macht Spaß.', arabic: 'اللعبة ممتعة.' }, { german: 'Die Gesten helfen.', arabic: 'الإيماءات تساعد.' }, { german: 'Das Team rät.', arabic: 'الفريق يخمن.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Fassade', arabic: 'الواجهة المعمارية', sentences: [{ german: 'Die Fassade glänzt.', arabic: 'الواجهة تلمع.' }, { german: 'Die Lichter gehen an.', arabic: 'الأنوار تضاء.' }, { german: 'Das Haus strahlt.', arabic: 'المنزل يشع.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Kavalkade', arabic: 'موكب الفرسان', sentences: [{ german: 'Die Kavalkade zieht ein.', arabic: 'الموكب يدخل.' }, { german: 'Die Fahnen wehen.', arabic: 'الأعلام ترفرف.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Klimadebatte', arabic: 'نقاش المناخ', sentences: [{ german: 'Die Debatte bleibt sachlich.', arabic: 'النقاش موضوعي.' }, { german: 'Die Daten helfen.', arabic: 'البيانات تساعد.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Sade', arabic: 'مخطوطة ساد', sentences: [{ german: 'Die Texte sind alt.', arabic: 'النصوص قديمة.' }, { german: 'Die Seiten rascheln.', arabic: 'الصفحات تتحرك.' }, { german: 'Das Archiv bleibt.', arabic: 'الأرشيف باقٍ.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Scharade', arabic: 'أحجية الكلمات', sentences: [{ german: 'Die Scharade ist knifflig.', arabic: 'الأحجية دقيقة.' }, { german: 'Die Hinweise passen.', arabic: 'التلميحات مناسبة.' }, { german: 'Das Rätsel löst sich.', arabic: 'اللغز يُحل.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Tirade', arabic: 'سيل من الانتقادات', sentences: [{ german: 'Die Tirade endete schnell.', arabic: 'السيل انتهى سريعًا.' }, { german: 'Die Ruhe kehrt ein.', arabic: 'الهدوء يعود.' }, { german: 'Das Gespräch geht weiter.', arabic: 'الحوار يستمر.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Fassade', arabic: 'المظهر الخارجي', sentences: [{ german: 'Die Fassade trügt manchmal.', arabic: 'المظهر قد يخدع أحيانًا.' }, { german: 'Die Wahrheit zählt.', arabic: 'الحقيقة هي الأهم.' }, { german: 'Das Vertrauen bleibt.', arabic: 'الثقة باقية.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ade) — فن وأدب ومفاهيم', german: 'die Parade', arabic: 'العرض الرسمي', sentences: [{ german: 'Die Parade ist lang.', arabic: 'العرض طويل.' }, { german: 'Die Gruppen marschieren.', arabic: 'المجموعات تسير.' }, { german: 'Das Wetter hält.', arabic: 'الطقس مستقر.' }] }
];

export default function DieAdeWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ade') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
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
      if (lower.endsWith('ade') && core.length > 3) {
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

  const filteredData = adeWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ade)</h1>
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