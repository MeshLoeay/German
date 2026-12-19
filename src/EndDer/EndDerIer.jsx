import React, { useState } from 'react';

const ierWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Offizier', arabic: 'الضابط', sentences: [{ german: 'Der Offizier leitet die Einheit.', arabic: 'الضابط يقود الوحدة.' }, { german: 'Der Offizier trägt Uniform.', arabic: 'يرتدي زيًا رسميًا.' }, { german: 'Der Offizier prüft den Plan.', arabic: 'يفحص الخطة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Passagier', arabic: 'الراكب', sentences: [{ german: 'Der Passagier steigt in den Zug.', arabic: 'الراكب يصعد إلى القطار.' }, { german: 'Der Passagier hat ein Ticket.', arabic: 'مع الراكب تذكرة.' }, { german: 'Der Passagier sucht seinen Platz.', arabic: 'يبحث عن مقعده.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Kavalier', arabic: 'الفارس / الرجل اللبق', sentences: [{ german: 'Der Kavalier öffnet die Tür.', arabic: 'يفتح الباب بلباقة.' }, { german: 'Der Ton ist höflich.', arabic: 'الأسلوب مهذب.' }, { german: 'Der Abend beginnt.', arabic: 'الأمسية تبدأ.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Kurier', arabic: 'الساعي / مندوب التوصيل', sentences: [{ german: 'Der Kurier bringt das Paket.', arabic: 'المندوب يحضر الطرد.' }, { german: 'Der Kurier klingelt kurz.', arabic: 'يرن الجرس سريعًا.' }, { german: 'Der Empfang ist bestätigt.', arabic: 'تم تأكيد الاستلام.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Juwelier', arabic: 'الصائغ / بائع المجوهرات', sentences: [{ german: 'Der Juwelier prüft den Ring.', arabic: 'الصائغ يفحص الخاتم.' }, { german: 'Der Laden liegt im Zentrum.', arabic: 'المحل في الوسط.' }, { german: 'Der Schein ist fertig.', arabic: 'الفاتورة جاهزة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Bankier', arabic: 'المصرفي', sentences: [{ german: 'Der Bankier berät Kunden.', arabic: 'المصرفي يقدم استشارات.' }, { german: 'Der Termin ist im Turm.', arabic: 'الموعد في المبنى.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Barbier', arabic: 'الحلاق التقليدي', sentences: [{ german: 'Der Barbier arbeitet mit Messer.', arabic: 'يعمل بدقة عالية.' }, { german: 'Der Stuhl ist bequem.', arabic: 'الكرسي مريح.' }, { german: 'Der Laden ist alt.', arabic: 'المحل قديم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Pionier', arabic: 'الرائد / المبادر', sentences: [{ german: 'Der Pionier testet neue Wege.', arabic: 'الرائد يختبر طرقًا جديدة.' }, { german: 'Der Mut zahlt sich aus.', arabic: 'الشجاعة تؤتي ثمارها.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Turnier', arabic: 'البطولة (للمقارنة — das)', sentences: [{ german: 'Der Spielplan steht fest.', arabic: 'جدول المباريات محدد.' }, { german: 'Der Start ist um neun.', arabic: 'البداية في التاسعة.' }, { german: 'Der Platz ist bereit.', arabic: 'الملعب جاهز.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ier) — الأشهر واليومي', german: 'der Quartier', arabic: 'الحي / المقر (للمقارنة — das)', sentences: [{ german: 'Der Weg ist kurz.', arabic: 'الطريق قصير.' }, { german: 'Der Hof ist ruhig.', arabic: 'الفناء هادئ.' }, { german: 'Der Schlüssel liegt bereit.', arabic: 'المفتاح جاهز.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Financier', arabic: 'المموّل', sentences: [{ german: 'Der Financier deckt die Kosten.', arabic: 'المموّل يغطي التكاليف.' }, { german: 'Der Vertrag ist geprüft.', arabic: 'العقد مراجع.' }, { german: 'Der Start steht bevor.', arabic: 'البداية وشيكة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Füsilier', arabic: 'جندي مشاة (تاريخي)', sentences: [{ german: 'Der Begriff stammt aus der Militärgeschichte.', arabic: 'المصطلح عسكري تاريخي.' }, { german: 'Der Text beschreibt Uniformen.', arabic: 'النص يصف الزي.' }, { german: 'Der Band liegt vor.', arabic: 'المجلد متاح.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Grenadier', arabic: 'جندي قاذف قنابل (تاريخي)', sentences: [{ german: 'Der Name taucht in Chroniken auf.', arabic: 'يظهر في السجلات.' }, { german: 'Der Fokus ist historisch.', arabic: 'التركيز تاريخي.' }, { german: 'Der Saal zeigt Exponate.', arabic: 'القاعة تعرض قطعًا.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Kürassier', arabic: 'فارس مدرع (تاريخي)', sentences: [{ german: 'Der Harnisch war schwer.', arabic: 'الدرع كان ثقيلًا.' }, { german: 'Der Bericht ist alt.', arabic: 'التقرير قديم.' }, { german: 'Der Katalog erklärt mehr.', arabic: 'الكتالوج يوضح أكثر.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Kanonier', arabic: 'مدفعي', sentences: [{ german: 'Der Posten war fest.', arabic: 'الموقع كان ثابتًا.' }, { german: 'Der Text ist historisch.', arabic: 'النص تاريخي.' }, { german: 'Der Plan liegt vor.', arabic: 'الخطة متاحة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Artillerist', arabic: 'مدفعي (للمقارنة بدون -ier)', sentences: [{ german: 'Der Dienstplan steht.', arabic: 'جدول الخدمة جاهز.' }, { german: 'Der Platz ist gesichert.', arabic: 'المكان مؤمّن.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Pompier', arabic: 'رجل إطفاء (فرنسي/سويسري)', sentences: [{ german: 'Der Einsatz läuft schnell.', arabic: 'التدخل سريع.' }, { german: 'Der Wagen fährt los.', arabic: 'السيارة تنطلق.' }, { german: 'Der Lagebericht steht.', arabic: 'تقرير الموقف جاهز.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Portier', arabic: 'موظف الاستقبال / البواب', sentences: [{ german: 'Der Portier begrüßt Gäste.', arabic: 'يرحب بالضيوف.' }, { german: 'Der Schlüssel liegt bereit.', arabic: 'المفتاح جاهز.' }, { german: 'Der Dienst ist rund um die Uhr.', arabic: 'الخدمة على مدار الساعة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Croupier', arabic: 'موزع ورق اللعب', sentences: [{ german: 'Der Tisch ist eröffnet.', arabic: 'الطاولة مفتوحة.' }, { german: 'Der Ablauf folgt Regeln.', arabic: 'السير يتبع قواعد.' }, { german: 'Der Raum ist ruhig.', arabic: 'الغرفة هادئة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ier) — مهن ومصطلحات إضافية', german: 'der Fournier', arabic: 'قشرة خشب (للمقارنة)', sentences: [{ german: 'Der Ton ist warm.', arabic: 'اللون دافئ.' }, { german: 'Der Schnitt ist dünn.', arabic: 'الشريحة رقيقة.' }, { german: 'Der Tisch glänzt.', arabic: 'الطاولة تلمع.' }] }
];

const pureIerWordsData = ierWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ier')
);

function buildIerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IerWordsPage() {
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

  const renderColoredIerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ier') && noun.length > 3;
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

      if (lowerCore.endsWith('ier') && core.length > 3) {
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

  const filteredData = pureIerWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ier)</h1>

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
          const sentences = buildIerSentences(item);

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
                  <div className="german-word">{renderColoredIerWord(item.german)}</div>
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