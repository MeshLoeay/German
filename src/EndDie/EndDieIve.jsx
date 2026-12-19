import React, { useState } from 'react';

const iveWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Initiative', arabic: 'المبادرة', sentences: [{ german: 'Die Initiative startet bald.', arabic: 'المبادرة تبدأ قريبًا.' }, { german: 'Die Teams helfen.', arabic: 'الفرق تساعد.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Perspektive', arabic: 'المنظور / الرؤية', sentences: [{ german: 'Die Perspektive hilft.', arabic: 'المنظور يفيد.' }, { german: 'Die Ideen wachsen.', arabic: 'الأفكار تنمو.' }, { german: 'Das Bild klärt sich.', arabic: 'الصورة تتضح.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Alternative', arabic: 'البديل', sentences: [{ german: 'Die Alternative passt.', arabic: 'البديل مناسب.' }, { german: 'Die Kosten sinken.', arabic: 'التكاليف تنخفض.' }, { german: 'Das Team wählt.', arabic: 'الفريق يختار.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Direktive', arabic: 'التوجيه / التعليمات', sentences: [{ german: 'Die Direktive ist klar.', arabic: 'التعليمات واضحة.' }, { german: 'Die Schritte folgen.', arabic: 'الخطوات تتبعها.' }, { german: 'Das Büro arbeitet.', arabic: 'المكتب يعمل.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Präventive', arabic: 'الإجراء الوقائي', sentences: [{ german: 'Die Maßnahme schützt.', arabic: 'الإجراء يحمي.' }, { german: 'Die Tests laufen.', arabic: 'الاختبارات مستمرة.' }, { german: 'Das Risiko sinkt.', arabic: 'الخطر يقل.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Offensive', arabic: 'الهجوم / الحملة', sentences: [{ german: 'Die Offensive beginnt.', arabic: 'الحملة تبدأ.' }, { german: 'Die Pläne greifen.', arabic: 'الخطط فعالة.' }, { german: 'Das Tempo steigt.', arabic: 'الوتيرة ترتفع.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Defensive', arabic: 'الدفاع / الخطة الدفاعية', sentences: [{ german: 'Die Defensive hält.', arabic: 'الدفاع متماسك.' }, { german: 'Die Linien stehen.', arabic: 'الخطوط ثابتة.' }, { german: 'Das Tor bleibt leer.', arabic: 'المرمى نظيف.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Kooperative', arabic: 'التعاونية', sentences: [{ german: 'Die Gruppe wächst.', arabic: 'المجموعة تنمو.' }, { german: 'Die Mitglieder teilen.', arabic: 'الأعضاء يتشاركون.' }, { german: 'Das Projekt läuft.', arabic: 'المشروع مستمر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Prerogative', arabic: 'الامتياز الخاص', sentences: [{ german: 'Die Regel gilt.', arabic: 'القاعدة سارية.' }, { german: 'Die Rechte stehen.', arabic: 'الحقوق واضحة.' }, { german: 'Das Amt prüft.', arabic: 'الجهة تراجع.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ive) — مبادرات وإدارة وتخطيط', german: 'die Exekutive', arabic: 'السلطة التنفيذية', sentences: [{ german: 'Die Arbeit läuft.', arabic: 'العمل مستمر.' }, { german: 'Die Gesetze greifen.', arabic: 'القوانين سارية.' }, { german: 'Das Land steht.', arabic: 'الدولة مستقرة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Legislative', arabic: 'السلطة التشريعية', sentences: [{ german: 'Die Sitzung beginnt.', arabic: 'الجلسة تبدأ.' }, { german: 'Die Entwürfe liegen vor.', arabic: 'المسودات جاهزة.' }, { german: 'Das Wort zählt.', arabic: 'الكلمة حاسمة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Judikative', arabic: 'السلطة القضائية', sentences: [{ german: 'Die Richter prüfen.', arabic: 'القضاة يراجعون.' }, { german: 'Die Akten stimmen.', arabic: 'الملفات مكتملة.' }, { german: 'Das Urteil fällt.', arabic: 'الحكم يصدر.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Perspektive', arabic: 'الزاوية البصرية', sentences: [{ german: 'Die Kamera dreht.', arabic: 'الكاميرا تصور.' }, { german: 'Die Linien passen.', arabic: 'الخطوط متناسقة.' }, { german: 'Das Bild wirkt.', arabic: 'المشهد مؤثر.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Narrative', arabic: 'السردية / الخطاب القصصي', sentences: [{ german: 'Die Geschichte fesselt.', arabic: 'القصة تشد الانتباه.' }, { german: 'Die Szenen folgen.', arabic: 'المشاهد تتتابع.' }, { german: 'Das Ende bleibt.', arabic: 'النهاية راسخة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Spekulative', arabic: 'التكهنات المالية', sentences: [{ german: 'Die Kurse schwanken.', arabic: 'الأسعار تتقلب.' }, { german: 'Die Berichte warnen.', arabic: 'التقارير تحذر.' }, { german: 'Das Risiko steigt.', arabic: 'المخاطرة تزيد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Restriktive', arabic: 'القيود التنظيمية', sentences: [{ german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Die Grenzen stehen.', arabic: 'الحدود واضحة.' }, { german: 'Das System prüft.', arabic: 'النظام يتحقق.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Appellative', arabic: 'الوظيفة الندائية', sentences: [{ german: 'Die Worte rufen.', arabic: 'الكلمات تدعو.' }, { german: 'Die Leser hören.', arabic: 'القراء ينتبهون.' }, { german: 'Das Plakat wirkt.', arabic: 'الملصق مؤثر.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Korrelative', arabic: 'العلاقة التلازمية', sentences: [{ german: 'Die Werte steigen.', arabic: 'القيم ترتفع.' }, { german: 'Die Kurven folgen.', arabic: 'المنحنيات تتبع.' }, { german: 'Das Modell passt.', arabic: 'النموذج مناسب.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Prospektive', arabic: 'النظرة المستقبلية', sentences: [{ german: 'Die Studie blickt vor.', arabic: 'الدراسة تستشرف.' }, { german: 'Die Daten helfen.', arabic: 'البيانات تساعد.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ive) — قانون وإعلام وتقنية', german: 'die Retrospektive', arabic: 'الاستعراض الماضي', sentences: [{ german: 'Die Schau erinnert.', arabic: 'المعرض يذكّر.' }, { german: 'Die Fotos zeigen.', arabic: 'الصور تعرض.' }, { german: 'Das Jahr endet.', arabic: 'العام ينتهي.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Imperative', arabic: 'صيغ الأمر (جمع/مصطلح)', sentences: [{ german: 'Die Formen sind kurz.', arabic: 'الصيغ قصيرة.' }, { german: 'Die Verben stehen.', arabic: 'الأفعال واضحة.' }, { german: 'Das Üben hilft.', arabic: 'التدريب يفيد.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Konjunktive', arabic: 'صيغ الشرط/الاحتمال', sentences: [{ german: 'Die Regeln sind klar.', arabic: 'القواعد واضحة.' }, { german: 'Die Sätze passen.', arabic: 'الجمل صحيحة.' }, { german: 'Das Lesen hilft.', arabic: 'القراءة تفيد.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Relative', arabic: 'الضمائر/الجمل الموصولة', sentences: [{ german: 'Die Sätze verbinden.', arabic: 'الجمل تربط.' }, { german: 'Die Pronomen stimmen.', arabic: 'الضمائر صحيحة.' }, { german: 'Das Bild bleibt.', arabic: 'المعنى واضح.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Deklarative', arabic: 'الجمل الخبرية', sentences: [{ german: 'Die Aussagen sind fest.', arabic: 'العبارات واضحة.' }, { german: 'Die Fakten stehen.', arabic: 'الحقائق ثابتة.' }, { german: 'Das Buch hilft.', arabic: 'الكتاب مفيد.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Interrogative', arabic: 'أدوات الاستفهام', sentences: [{ german: 'Die Fragen starten.', arabic: 'الأسئلة تبدأ.' }, { german: 'Die Antworten folgen.', arabic: 'الإجابات تتبع.' }, { german: 'Das Gespräch lebt.', arabic: 'الحوار مستمر.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Additive', arabic: 'الإضافات التراكمية', sentences: [{ german: 'Die Werte addieren sich.', arabic: 'القيم تُجمع.' }, { german: 'Die Schritte zählen.', arabic: 'الخطوات مهمة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة جاهزة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Subjektive', arabic: 'الآراء الذاتية', sentences: [{ german: 'Die Eindrücke variieren.', arabic: 'الانطباعات تختلف.' }, { german: 'Die Worte zeigen es.', arabic: 'الكلمات توضحه.' }, { german: 'Das Gefühl bleibt.', arabic: 'الإحساس باقٍ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Objektive', arabic: 'المعطيات الموضوعية', sentences: [{ german: 'Die Zahlen helfen.', arabic: 'الأرقام تساعد.' }, { german: 'Die Tests laufen.', arabic: 'الاختبارات مستمرة.' }, { german: 'Das Urteil steht.', arabic: 'الحكم واضح.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Integrative', arabic: 'النهج التكاملي', sentences: [{ german: 'Die Arbeit verbindet.', arabic: 'العمل يجمع.' }, { german: 'Die Teams wachsen.', arabic: 'الفرق تنمو.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ive) — لغة وعلوم ومصطلحات', german: 'die Innovative', arabic: 'الأفكار المبتكرة', sentences: [{ german: 'Die Ideen wirken.', arabic: 'الأفكار مؤثرة.' }, { german: 'Die Tests starten.', arabic: 'التجارب تبدأ.' }, { german: 'Das Produkt lebt.', arabic: 'المنتج ينجح.' }] }
];

export default function DieIveWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ive') && noun.length > 3;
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
      if (lower.endsWith('ive') && core.length > 3) {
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

  const filteredData = iveWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ive)</h1>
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