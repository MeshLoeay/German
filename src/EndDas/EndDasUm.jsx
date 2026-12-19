import React, { useState } from 'react';

const umWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Museum', arabic: 'المتحف', sentences: [{ german: 'Das Museum öffnet früh.', arabic: 'المتحف يفتح مبكرًا.' }, { german: 'Das Museum zeigt Kunst.', arabic: 'المتحف يعرض فنًا.' }, { german: 'Das Ticket ist gültig.', arabic: 'التذكرة سارية.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Zentrum', arabic: 'المركز / الوسط', sentences: [{ german: 'Das Zentrum ist nah.', arabic: 'المركز قريب.' }, { german: 'Das Zentrum ist belebt.', arabic: 'المركز حيوي.' }, { german: 'Das Rathaus liegt dort.', arabic: 'البلدية هناك.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Studium', arabic: 'الدراسة الجامعية', sentences: [{ german: 'Das Studium dauert Jahre.', arabic: 'الدراسة تستغرق سنوات.' }, { german: 'Das Semester beginnt bald.', arabic: 'الفصل يبدأ قريبًا.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Datum', arabic: 'التاريخ', sentences: [{ german: 'Das Datum steht oben.', arabic: 'التاريخ في الأعلى.' }, { german: 'Das Formular ist fertig.', arabic: 'النموذج جاهز.' }, { german: 'Das Jahr wechselt.', arabic: 'السنة تتغير.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Album', arabic: 'الألبوم', sentences: [{ german: 'Das Album liegt im Regal.', arabic: 'الألبوم على الرف.' }, { german: 'Das Foto ist scharf.', arabic: 'الصورة واضحة.' }, { german: 'Das Cover ist schlicht.', arabic: 'الغلاف بسيط.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Visum', arabic: 'التأشيرة', sentences: [{ german: 'Das Visum ist genehmigt.', arabic: 'التأشيرة موافق عليها.' }, { german: 'Das Dokument liegt vor.', arabic: 'الوثيقة متاحة.' }, { german: 'Das Datum passt.', arabic: 'التاريخ مناسب.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Auditorium', arabic: 'قاعة المحاضرات', sentences: [{ german: 'Das Auditorium ist voll.', arabic: 'القاعة ممتلئة.' }, { german: 'Das Mikrofon läuft.', arabic: 'الميكروفون يعمل.' }, { german: 'Das Seminar startet.', arabic: 'الندوة تبدأ.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Gymnasium', arabic: 'المدرسة الثانوية (ألمانيا)', sentences: [{ german: 'Das Gymnasium liegt im Viertel.', arabic: 'المدرسة في الحي.' }, { german: 'Das Schuljahr beginnt.', arabic: 'العام الدراسي يبدأ.' }, { german: 'Das Gebäude ist alt.', arabic: 'المبنى قديم.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Forum', arabic: 'المنتدى / المنبر', sentences: [{ german: 'Das Forum ist aktiv.', arabic: 'المنتدى نشط.' }, { german: 'Das Thema passt gut.', arabic: 'الموضوع مناسب.' }, { german: 'Das Gespräch läuft.', arabic: 'النقاش مستمر.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -um) — الأشهر واليومي', german: 'das Podium', arabic: 'المنصة', sentences: [{ german: 'Das Podium steht bereit.', arabic: 'المنصة جاهزة.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }, { german: 'Das Publikum wartet.', arabic: 'الجمهور ينتظر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Vakuum', arabic: 'الفراغ / التفريغ', sentences: [{ german: 'Das Vakuum ist dicht.', arabic: 'الفراغ محكم.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Das Gerät läuft.', arabic: 'الجهاز يعمل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Spektrum', arabic: 'الطيف', sentences: [{ german: 'Das Spektrum ist breit.', arabic: 'الطيف واسع.' }, { german: 'Das Licht zeigt Farben.', arabic: 'الضوء يظهر الألوان.' }, { german: 'Das Bild ist klar.', arabic: 'الصورة واضحة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Quantum', arabic: 'الكمّ / المقدار', sentences: [{ german: 'Das Quantum ist klein.', arabic: 'المقدار صغير.' }, { german: 'Das Modell erklärt es.', arabic: 'النموذج يشرحه.' }, { german: 'Das Feld ist spannend.', arabic: 'المجال مشوّق.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Serum', arabic: 'المصل', sentences: [{ german: 'Das Serum liegt kühl.', arabic: 'المصل محفوظ باردًا.' }, { german: 'Das Labor testet es.', arabic: 'المختبر يختبره.' }, { german: 'Das Etikett ist klar.', arabic: 'الملصق واضح.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Faktum', arabic: 'الحقيقة / الواقعة', sentences: [{ german: 'Das Faktum steht fest.', arabic: 'الواقعة ثابتة.' }, { german: 'Das Protokoll nennt es.', arabic: 'المحضر يذكرها.' }, { german: 'Das Urteil folgt.', arabic: 'الحكم يتبع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Ultimatum', arabic: 'الإنذار الأخير', sentences: [{ german: 'Das Ultimatum läuft ab.', arabic: 'الإنذار ينتهي قريبًا.' }, { german: 'Das Schreiben ist klar.', arabic: 'الخطاب واضح.' }, { german: 'Das Treffen steht.', arabic: 'الاجتماع قائم.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Minimum', arabic: 'الحد الأدنى', sentences: [{ german: 'Das Minimum ist erreicht.', arabic: 'تم بلوغ الحد الأدنى.' }, { german: 'Das Konto zeigt Null.', arabic: 'الحساب يظهر صفرًا.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Maximum', arabic: 'الحد الأقصى', sentences: [{ german: 'Das Maximum liegt hoch.', arabic: 'الحد الأقصى مرتفع.' }, { german: 'Das Limit ist gesetzt.', arabic: 'السقف محدد.' }, { german: 'Das System warnt.', arabic: 'النظام ينبه.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Optimum', arabic: 'الأمثل', sentences: [{ german: 'Das Optimum ist schwer.', arabic: 'الأمثل صعب.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة مناسبة.' }, { german: 'Das Team freut sich.', arabic: 'الفريق سعيد.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -um) — علوم وتقنية وطب', german: 'das Pendulum', arabic: 'البندول (علمي/نادر)', sentences: [{ german: 'Das Pendulum schwingt ruhig.', arabic: 'البندول يتأرجح بهدوء.' }, { german: 'Das Modell ist alt.', arabic: 'النموذج قديم.' }, { german: 'Das Bild hilft.', arabic: 'الصورة تساعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Kompendium', arabic: 'المرجع المختصر', sentences: [{ german: 'Das Kompendium ist hilfreich.', arabic: 'المرجع مفيد.' }, { german: 'Das Buch liegt bereit.', arabic: 'الكتاب جاهز.' }, { german: 'Das Kapitel ist klar.', arabic: 'الفصل واضح.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Kolloquium', arabic: 'حلقة نقاش أكاديمية', sentences: [{ german: 'Das Kolloquium beginnt pünktlich.', arabic: 'تبدأ الحلقة في موعدها.' }, { german: 'Das Thema ist aktuell.', arabic: 'الموضوع معاصر.' }, { german: 'Das Publikum fragt.', arabic: 'الحضور يسأل.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Plenum', arabic: 'الجلسة العامة', sentences: [{ german: 'Das Plenum stimmt ab.', arabic: 'الجلسة تصوّت.' }, { german: 'Das Ergebnis steht fest.', arabic: 'النتيجة مؤكدة.' }, { german: 'Das Protokoll folgt.', arabic: 'المحضر لاحقًا.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Solarium', arabic: 'مقصورة التسمير', sentences: [{ german: 'Das Solarium ist geschlossen.', arabic: 'المقصورة مغلقة.' }, { german: 'Das Studio ist neu.', arabic: 'المركز جديد.' }, { german: 'Das Licht ist aus.', arabic: 'الإضاءة مطفأة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Planetarium', arabic: 'القبة السماوية', sentences: [{ german: 'Das Planetarium zeigt Sterne.', arabic: 'القبة تعرض النجوم.' }, { german: 'Das Ticket ist gebucht.', arabic: 'التذكرة محجوزة.' }, { german: 'Das Dach ist rund.', arabic: 'السقف دائري.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Aquarium', arabic: 'حوض السمك', sentences: [{ german: 'Das Aquarium steht im Flur.', arabic: 'الحوض في المدخل.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Licht leuchtet.', arabic: 'الإضاءة تضيء.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Terrarium', arabic: 'حوض الزواحف', sentences: [{ german: 'Das Terrarium ist warm.', arabic: 'الحوض دافئ.' }, { german: 'Das Glas ist sauber.', arabic: 'الزجاج نظيف.' }, { german: 'Das Zimmer ist ruhig.', arabic: 'الغرفة هادئة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Kuratorium', arabic: 'مجلس الأمناء', sentences: [{ german: 'Das Kuratorium tagt heute.', arabic: 'المجلس منعقد اليوم.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }, { german: 'Das Papier liegt vor.', arabic: 'الملف متاح.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Refugium', arabic: 'الملاذ', sentences: [{ german: 'Das Refugium ist ruhig.', arabic: 'الملاذ هادئ.' }, { german: 'Das Haus liegt abseits.', arabic: 'المنزل منعزل.' }, { german: 'Das Licht bleibt an.', arabic: 'النور يظل مضاءً.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -um) — أكاديمي ومصطلحات', german: 'das Votum', arabic: 'التصويت / الرأي', sentences: [{ german: 'Das Votum ist eindeutig.', arabic: 'الرأي واضح.' }, { german: 'Das Gremium entscheidet.', arabic: 'اللجنة تقرر.' }, { german: 'Das Protokoll zählt.', arabic: 'المحضر يعتمد.' }] }
];

const pureUmWordsData = umWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('um')
);

export default function DasUmWordsPage() {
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

  const renderColoredUmWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('um') && noun.length > 2;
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
      const lowerCore = core.toLowerCase();

      if (lowerCore === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lowerCore.endsWith('um') && core.length > 2) {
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

  const filteredData = pureUmWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -um)</h1>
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
                  <div className="german-word">{renderColoredUmWord(item.german)}</div>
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