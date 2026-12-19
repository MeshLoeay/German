import React, { useState } from 'react';

const enzWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Konferenz', arabic: 'المؤتمر', sentences: [{ german: 'Die Konferenz beginnt pünktlich.', arabic: 'المؤتمر يبدأ في موعده.' }, { german: 'Die Gäste sitzen.', arabic: 'الضيوف جالسون.' }, { german: 'Das Thema ist klar.', arabic: 'الموضوع واضح.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Kompetenz', arabic: 'الكفاءة / الاختصاص', sentences: [{ german: 'Die Kompetenz zählt hier.', arabic: 'الكفاءة مهمة هنا.' }, { german: 'Die Arbeit klappt.', arabic: 'العمل ناجح.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Insolvenz', arabic: 'الإفلاس / الإعسار', sentences: [{ german: 'Die Insolvenz droht selten.', arabic: 'الإفلاس نادر الحدوث.' }, { german: 'Die Akten liegen vor.', arabic: 'الملفات متاحة.' }, { german: 'Das Gericht prüft.', arabic: 'المحكمة تراجع.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Existenz', arabic: 'الوجود', sentences: [{ german: 'Die Existenz ist sicher.', arabic: 'الوجود مؤكد.' }, { german: 'Die Basis hält.', arabic: 'الأساس ثابت.' }, { german: 'Das Leben geht weiter.', arabic: 'الحياة مستمرة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Präsenz', arabic: 'الحضور / التواجد', sentences: [{ german: 'Die Präsenz ist stark.', arabic: 'الحضور قوي.' }, { german: 'Die Bühne wirkt.', arabic: 'المسرح مؤثر.' }, { german: 'Das Bild bleibt.', arabic: 'المشهد راسخ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Frequenz', arabic: 'التردد', sentences: [{ german: 'Die Frequenz steigt.', arabic: 'التردد يرتفع.' }, { german: 'Die Welle läuft.', arabic: 'الموجة تسري.' }, { german: 'Das Signal ist klar.', arabic: 'الإشارة واضحة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Tendenz', arabic: 'الاتجاه / الميول', sentences: [{ german: 'Die Tendenz ist positiv.', arabic: 'الاتجاه إيجابي.' }, { german: 'Die Zahlen wachsen.', arabic: 'الأرقام ترتفع.' }, { german: 'Das Jahr hilft.', arabic: 'العام داعم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Differenz', arabic: 'الفرق / الاختلاف', sentences: [{ german: 'Die Differenz ist klein.', arabic: 'الفرق بسيط.' }, { german: 'Die Werte stimmen.', arabic: 'القيم صحيحة.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة مناسبة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Konsequenz', arabic: 'النتيجة / العاقبة', sentences: [{ german: 'Die Konsequenz ist klar.', arabic: 'النتيجة واضحة.' }, { german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Das Handeln folgt.', arabic: 'التصرف يأتي بعدها.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -enz) — تواصل وعمل ومجتمع', german: 'die Intelligenz', arabic: 'الذكاء', sentences: [{ german: 'Die Intelligenz hilft beim Lösen.', arabic: 'الذكاء يساعد في الحل.' }, { german: 'Die Ideen sind frisch.', arabic: 'الأفكار جديدة.' }, { german: 'Das Modell lernt.', arabic: 'النموذج يتعلم.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Effizienz', arabic: 'الكفاءة التشغيلية', sentences: [{ german: 'Die Effizienz steigt.', arabic: 'الكفاءة ترتفع.' }, { german: 'Die Schritte sparen Zeit.', arabic: 'الخطوات توفر الوقت.' }, { german: 'Das Tool läuft.', arabic: 'الأداة تعمل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Transparenz', arabic: 'الشفافية', sentences: [{ german: 'Die Transparenz schafft Vertrauen.', arabic: 'الشفافية تبني الثقة.' }, { german: 'Die Daten sind offen.', arabic: 'البيانات مفتوحة.' }, { german: 'Das Team stimmt.', arabic: 'الفريق متوافق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Referenz', arabic: 'المرجع / التوصية', sentences: [{ german: 'Die Referenz ist stark.', arabic: 'المرجع قوي.' }, { german: 'Die Liste stimmt.', arabic: 'القائمة صحيحة.' }, { german: 'Das Profil überzeugt.', arabic: 'الملف مقنع.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Residenz', arabic: 'الإقامة / المقر الرسمي', sentences: [{ german: 'Die Residenz liegt ruhig.', arabic: 'المقر يقع في هدوء.' }, { german: 'Die Tore öffnen.', arabic: 'البوابات تفتح.' }, { german: 'Das Haus glänzt.', arabic: 'المبنى يلمع.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Sequenz', arabic: 'التسلسل', sentences: [{ german: 'Die Sequenz ist kurz.', arabic: 'التسلسل قصير.' }, { german: 'Die Bilder folgen.', arabic: 'الصور متتابعة.' }, { german: 'Das Video läuft.', arabic: 'الفيديو يعمل.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Essenz', arabic: 'الجوهر / الخلاصة', sentences: [{ german: 'Die Essenz bleibt einfach.', arabic: 'الخلاصة بسيطة.' }, { german: 'Die Punkte reichen.', arabic: 'النقاط كافية.' }, { german: 'Das Buch fasst zusammen.', arabic: 'الكتاب يلخص.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Lizenz', arabic: 'الترخيص / الرخصة', sentences: [{ german: 'Die Lizenz gilt ein Jahr.', arabic: 'الرخصة سارية لعام.' }, { german: 'Die Datei ist aktiv.', arabic: 'الملف نشط.' }, { german: 'Das System prüft.', arabic: 'النظام يتحقق.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Permanenz', arabic: 'الديمومة', sentences: [{ german: 'Die Permanenz hilft.', arabic: 'الديمومة مفيدة.' }, { german: 'Die Arbeit bleibt.', arabic: 'العمل مستمر.' }, { german: 'Das Ziel steht.', arabic: 'الهدف ثابت.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Potenz', arabic: 'القدرة / القوة', sentences: [{ german: 'Die Potenz wächst.', arabic: 'القدرة تزداد.' }, { german: 'Die Werte steigen.', arabic: 'القيم ترتفع.' }, { german: 'Das Netz hält.', arabic: 'الشبكة صامدة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -enz) — صحة وتقنية وجودة', german: 'die Solvenz', arabic: 'الملاءة المالية', sentences: [{ german: 'Die Solvenz ist gut.', arabic: 'الملاءة جيدة.' }, { german: 'Die Zahlen stimmen.', arabic: 'الأرقام سليمة.' }, { german: 'Das Konto deckt.', arabic: 'الحساب يغطي.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Konvergenz', arabic: 'التقارب', sentences: [{ german: 'Die Konvergenz wächst.', arabic: 'التقارب يزداد.' }, { german: 'Die Linien treffen sich.', arabic: 'الخطوط تلتقي.' }, { german: 'Das Bild klärt sich.', arabic: 'الصورة تتضح.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Divergenz', arabic: 'التباعد / الاختلاف', sentences: [{ german: 'Die Divergenz ist klein.', arabic: 'الاختلاف بسيط.' }, { german: 'Die Kurven trennen sich.', arabic: 'المنحنيات تفترق.' }, { german: 'Das Modell prüft.', arabic: 'النموذج يفحص.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Prädikenz', arabic: 'المرجع (تُستبدل بـ die Tendenz-Frage)', sentences: [{ german: 'Die Akten stimmen.', arabic: 'الملفات سليمة.' }, { german: 'Die Punkte stehen.', arabic: 'النقاط واضحة.' }, { german: 'Das Büro hilft.', arabic: 'المكتب يساعد.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Abstinenz', arabic: 'الامتناع / الاعتدال', sentences: [{ german: 'Die Abstinenz hilft.', arabic: 'الامتناع يساعد.' }, { german: 'Die Routine steht.', arabic: 'الروتين ثابت.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Frequenz-Differenz', arabic: 'فرق التردد (تعبيري)', sentences: [{ german: 'Die Werte passen.', arabic: 'القيم مناسبة.' }, { german: 'Die Welle läuft.', arabic: 'الموجة تسري.' }, { german: 'Das Gerät misst.', arabic: 'الجهاز يقيس.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Emergenz', arabic: 'الظهور / الانبثاق', sentences: [{ german: 'Die Emergenz fällt auf.', arabic: 'الظهور لافت.' }, { german: 'Die Muster wachsen.', arabic: 'الأنماط تتكون.' }, { german: 'Das System lernt.', arabic: 'النظام يتعلم.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Transzendenz', arabic: 'التجاوز / السمو', sentences: [{ german: 'Die Frage bleibt tief.', arabic: 'السؤال عميق.' }, { german: 'Die Texte wirken.', arabic: 'النصوص مؤثرة.' }, { german: 'Das Buch inspiriert.', arabic: 'الكتاب يلهم.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Immanenz', arabic: 'المحايثة / الكمون', sentences: [{ german: 'Die Theorie erklärt es.', arabic: 'النظرية تفسره.' }, { german: 'Die Begriffe passen.', arabic: 'المصطلحات مناسبة.' }, { german: 'Das Seminar läuft.', arabic: 'الندوة مستمرة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Koexistenz', arabic: 'التعايش', sentences: [{ german: 'Die Koexistenz hilft.', arabic: 'التعايش يساعد.' }, { german: 'Die Regeln schützen.', arabic: 'القواعد تحمي.' }, { german: 'Das Land wächst.', arabic: 'البلد ينمو.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -enz) — قانون وطب ومنطق', german: 'die Präferenz', arabic: 'الأولوية / التفضيل', sentences: [{ german: 'Die Präferenz ist klar.', arabic: 'التفضيل واضح.' }, { german: 'Die Auswahl passt.', arabic: 'الاختيار مناسب.' }, { german: 'Das Menü zeigt sie.', arabic: 'القائمة تعرضه.' }] }
];

export default function DieEnzWordsPage() {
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
      const lastToken = tokens[tokens.length - 1] || '';
      const hasEnding = lastToken.toLowerCase().endsWith('enz') && lastToken.length > 3;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -3);
        const ending = lastToken.slice(-3);
        return (
          <span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            {prefixTokens.length > 0 && <span style={{ color: '#ffffff' }}>{prefixTokens.join('-')}-</span>}
            <span style={{ color: '#ffffff' }}>{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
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
      if (lower.endsWith('enz') && core.length > 3) {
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

  const filteredData = enzWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -enz)</h1>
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