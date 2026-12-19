import React, { useState } from 'react';

const sionWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Diskussion', arabic: 'النقاش', sentences: [{ german: 'Die Diskussion läuft ruhig.', arabic: 'النقاش يسير بهدوء.' }, { german: 'Die Argumente passen.', arabic: 'الحجج مناسبة.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Mission', arabic: 'المهمة', sentences: [{ german: 'Die Mission beginnt früh.', arabic: 'المهمة تبدأ مبكرًا.' }, { german: 'Die Teams arbeiten.', arabic: 'الفرق تعمل.' }, { german: 'Das Ergebnis zählt.', arabic: 'النتيجة مهمة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Version', arabic: 'الإصدار / النسخة', sentences: [{ german: 'Die Version ist neu.', arabic: 'الإصدار جديد.' }, { german: 'Die Fehler sind weg.', arabic: 'الأخطاء انتهت.' }, { german: 'Das Update läuft.', arabic: 'التحديث يعمل.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Dimension', arabic: 'البُعد', sentences: [{ german: 'Die Dimension ist groß.', arabic: 'البُعد كبير.' }, { german: 'Die Linien stimmen.', arabic: 'الخطوط دقيقة.' }, { german: 'Das Modell steht.', arabic: 'النموذج جاهز.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Vision', arabic: 'الرؤية', sentences: [{ german: 'Die Vision inspiriert.', arabic: 'الرؤية ملهمة.' }, { german: 'Die Pläne wachsen.', arabic: 'الخطط تتطور.' }, { german: 'Das Projekt lebt.', arabic: 'المشروع حي.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Pension', arabic: 'المعاش / النُزل', sentences: [{ german: 'Die Pension liegt ruhig.', arabic: 'النُزل يقع في هدوء.' }, { german: 'Die Zimmer sind hell.', arabic: 'الغرف مشرقة.' }, { german: 'Das Frühstück wartet.', arabic: 'الإفطار جاهز.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Provision', arabic: 'العمولة', sentences: [{ german: 'Die Provision stimmt.', arabic: 'العمولة مضبوطة.' }, { german: 'Die Zahlen liegen vor.', arabic: 'الأرقام متاحة.' }, { german: 'Das Konto wächst.', arabic: 'الحساب ينمو.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Session', arabic: 'الجلسة', sentences: [{ german: 'Die Session dauert kurz.', arabic: 'الجلسة قصيرة.' }, { german: 'Die Notizen helfen.', arabic: 'الملاحظات تفيد.' }, { german: 'Das Team lernt.', arabic: 'الفريق يتعلم.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Passion', arabic: 'الشغف', sentences: [{ german: 'Die Passion treibt uns.', arabic: 'الشغف يدفعنا.' }, { german: 'Die Arbeit macht Spaß.', arabic: 'العمل ممتع.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -sion) — حوار وتواصل ومجتمع', german: 'die Kollision', arabic: 'الاصطدام', sentences: [{ german: 'Die Kollision war leicht.', arabic: 'الاصطدام كان خفيفًا.' }, { german: 'Die Wagen stehen.', arabic: 'السيارات متوقفة.' }, { german: 'Das Licht blinkt.', arabic: 'الضوء يومض.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Progression', arabic: 'التدرج / التقدم', sentences: [{ german: 'Die Progression ist sichtbar.', arabic: 'التقدم واضح.' }, { german: 'Die Übungen steigen.', arabic: 'التمارين تتصاعد.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Fusion', arabic: 'الاندماج', sentences: [{ german: 'Die Fusion ist geplant.', arabic: 'الاندماج مخطط له.' }, { german: 'Die Verträge stehen.', arabic: 'العقود جاهزة.' }, { german: 'Das Büro prüft.', arabic: 'المكتب يراجع.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Expansion', arabic: 'التوسع', sentences: [{ german: 'Die Expansion läuft gut.', arabic: 'التوسع يسير جيدًا.' }, { german: 'Die Märkte wachsen.', arabic: 'الأسواق تنمو.' }, { german: 'Das Jahr hilft.', arabic: 'العام داعم.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Division', arabic: 'القسم / الشعبة', sentences: [{ german: 'Die Division arbeitet eng.', arabic: 'القسم يعمل بتنسيق.' }, { german: 'Die Ziele stehen.', arabic: 'الأهداف واضحة.' }, { german: 'Das Projekt zieht an.', arabic: 'المشروع يتسارع.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Invasion', arabic: 'الاجتياح / الغزو', sentences: [{ german: 'Die Invasion endete früh.', arabic: 'الاجتياح انتهى مبكرًا.' }, { german: 'Die Karten zeigen es.', arabic: 'الخرائط توضحه.' }, { german: 'Das Buch berichtet.', arabic: 'الكتاب يروي.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Konversion', arabic: 'التحويل', sentences: [{ german: 'Die Konversion klappt.', arabic: 'التحويل ناجح.' }, { german: 'Die Datei ist fertig.', arabic: 'الملف جاهز.' }, { german: 'Das Tool hilft.', arabic: 'الأداة تساعد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Revision', arabic: 'المراجعة / التنقيح', sentences: [{ german: 'Die Revision ist gründlich.', arabic: 'المراجعة دقيقة.' }, { german: 'Die Notizen stimmen.', arabic: 'الملاحظات صحيحة.' }, { german: 'Das Skript steht.', arabic: 'النص جاهز.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Suspension', arabic: 'التعليق / الإيقاف المؤقت', sentences: [{ german: 'Die Suspension gilt kurz.', arabic: 'الإيقاف مؤقت.' }, { german: 'Die Regeln erklären es.', arabic: 'القواعد توضحه.' }, { german: 'Das System wartet.', arabic: 'النظام ينتظر.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Transmission', arabic: 'النقل / الإرسال', sentences: [{ german: 'Die Transmission läuft.', arabic: 'الإرسال مستمر.' }, { german: 'Die Signale sind klar.', arabic: 'الإشارات واضحة.' }, { german: 'Das Netz hält.', arabic: 'الشبكة ثابتة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -sion) — قرارات وإدارة ومشاريع', german: 'die Okklusion', arabic: 'الانسداد / الإطباق', sentences: [{ german: 'Die Okklusion ist geprüft.', arabic: 'الإطباق مفحوص.' }, { german: 'Die Werte stimmen.', arabic: 'القيم صحيحة.' }, { german: 'Das Gerät zeigt es.', arabic: 'الجهاز يوضحه.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Depression', arabic: 'الاكتئاب', sentences: [{ german: 'Die Depression braucht Hilfe.', arabic: 'الاكتئاب يحتاج دعمًا.' }, { german: 'Die Gespräche helfen.', arabic: 'الجلسات تساعد.' }, { german: 'Das Team begleitet.', arabic: 'الفريق يتابع.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Aggression', arabic: 'العدوانية', sentences: [{ german: 'Die Aggression schadet.', arabic: 'العدوانية تضر.' }, { german: 'Die Ruhe hilft.', arabic: 'الهدوء يفيد.' }, { german: 'Das Gespräch endet.', arabic: 'الحوار ينتهي.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Impression', arabic: 'الانطباع', sentences: [{ german: 'Die Impression bleibt.', arabic: 'الانطباع راسخ.' }, { german: 'Die Farben wirken.', arabic: 'الألوان مؤثرة.' }, { german: 'Das Bild passt.', arabic: 'المشهد مناسب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Expression', arabic: 'التعبير', sentences: [{ german: 'Die Expression ist stark.', arabic: 'التعبير قوي.' }, { german: 'Die Worte treffen.', arabic: 'الكلمات مؤثرة.' }, { german: 'Das Werk lebt.', arabic: 'العمل حي.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Illusion', arabic: 'الوهم', sentences: [{ german: 'Die Illusion verblasst.', arabic: 'الوهم يتلاشى.' }, { german: 'Die Fakten zählen.', arabic: 'الحقائق هي الأساس.' }, { german: 'Das Licht klärt.', arabic: 'الضوء يكشف.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Explosion', arabic: 'الانفجار', sentences: [{ german: 'Die Explosion war laut.', arabic: 'الانفجار كان مدويًا.' }, { german: 'Die Fenster klirrten.', arabic: 'النوافذ اهتزت.' }, { german: 'Das Gebiet sperrt.', arabic: 'المنطقة مغلقة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Erosion', arabic: 'التآكل / الانجراف', sentences: [{ german: 'Die Erosion schreitet voran.', arabic: 'التآكل يتقدم.' }, { german: 'Die Steine lösen sich.', arabic: 'الصخور تتفتت.' }, { german: 'Das Ufer sinkt.', arabic: 'الضفة تنخفض.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Repression', arabic: 'القمع', sentences: [{ german: 'Die Repression sinkt.', arabic: 'القمع يتراجع.' }, { german: 'Die Stimmen wachsen.', arabic: 'الأصوات ترتفع.' }, { german: 'Das Gesetz ändert sich.', arabic: 'القانون يتغير.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Emulsion', arabic: 'المستحلب', sentences: [{ german: 'Die Emulsion ist glatt.', arabic: 'المستحلب ناعم.' }, { german: 'Die Tropfen binden.', arabic: 'القطرات تتماسك.' }, { german: 'Das Glas steht.', arabic: 'العبوة جاهزة.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -sion) — مشاعر وطب وإعلام', german: 'die Kompression', arabic: 'الضغط', sentences: [{ german: 'Die Kompression spart Platz.', arabic: 'الضغط يوفر المساحة.' }, { german: 'Die Datei schrumpft.', arabic: 'الملف يصغر.' }, { german: 'Das Archiv läuft.', arabic: 'الأرشيف يعمل.' }] }
];

export default function DieSionWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('sion') && noun.length > 4;
      const stem = hasEnding ? noun.slice(0, -4) : noun;
      const ending = hasEnding ? noun.slice(-4) : '';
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
      if (lower.endsWith('sion') && core.length > 4) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -4)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-4)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = sionWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -sion)</h1>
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