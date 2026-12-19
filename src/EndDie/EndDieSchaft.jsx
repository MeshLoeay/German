import React, { useState } from 'react';

const schaftWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Freundschaft', arabic: 'الصداقة', sentences: [{ german: 'Die Freundschaft hält lange.', arabic: 'الصداقة تدوم طويلًا.' }, { german: 'Die Zeit stärkt sie.', arabic: 'الوقت يقوّيها.' }, { german: 'Das Vertrauen bleibt.', arabic: 'الثقة باقية.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Gesellschaft', arabic: 'المجتمع / الشركة', sentences: [{ german: 'Die Gesellschaft verändert sich.', arabic: 'المجتمع يتغير.' }, { german: 'Die Menschen wirken mit.', arabic: 'الناس يشاركون.' }, { german: 'Das Thema bleibt.', arabic: 'الموضوع مستمر.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Gemeinschaft', arabic: 'المجتمع المحلي / الجماعة', sentences: [{ german: 'Die Gemeinschaft hilft sich.', arabic: 'الجماعة تتعاون.' }, { german: 'Die Nachbarn treffen sich.', arabic: 'الجيران يلتقون.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Nachbarschaft', arabic: 'الجوار / الحي', sentences: [{ german: 'Die Nachbarschaft ist ruhig.', arabic: 'الحي هادئ.' }, { german: 'Die Straßen sind sauber.', arabic: 'الشوارع نظيفة.' }, { german: 'Das Haus liegt nah.', arabic: 'المنزل قريب.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Partnerschaft', arabic: 'الشراكة', sentences: [{ german: 'Die Partnerschaft trägt Früchte.', arabic: 'الشراكة تثمر.' }, { german: 'Die Ziele passen.', arabic: 'الأهداف متوافقة.' }, { german: 'Das Team arbeitet.', arabic: 'الفريق يعمل.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Verwandtschaft', arabic: 'القرابة / الأقارب', sentences: [{ german: 'Die Verwandtschaft kommt zu Besuch.', arabic: 'الأقارب يأتون للزيارة.' }, { german: 'Die Tafel ist gedeckt.', arabic: 'المائدة جاهزة.' }, { german: 'Das Gespräch läuft.', arabic: 'الحديث مستمر.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Kameradschaft', arabic: 'الرفقة / الزمالة', sentences: [{ german: 'Die Kameradschaft zählt.', arabic: 'الرفقة مهمة.' }, { german: 'Die Gruppe hält zusammen.', arabic: 'المجموعة متماسكة.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Feindschaft', arabic: 'العداء', sentences: [{ german: 'Die Feindschaft schadet allen.', arabic: 'العداء يضر الجميع.' }, { german: 'Die Worte waren hart.', arabic: 'الكلمات كانت قاسية.' }, { german: 'Das Gespräch endet.', arabic: 'الحوار ينتهي.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Mitgliedschaft', arabic: 'العضوية', sentences: [{ german: 'Die Mitgliedschaft läuft ein Jahr.', arabic: 'العضوية سارية لعام.' }, { german: 'Die Karte gilt.', arabic: 'البطاقة سارية.' }, { german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -schaft) — علاقات ومجتمع', german: 'die Kundschaft', arabic: 'الزبائن / العملاء', sentences: [{ german: 'Die Kundschaft ist zufrieden.', arabic: 'الزبائن راضون.' }, { german: 'Die Beratung hilft.', arabic: 'الاستشارة مفيدة.' }, { german: 'Das Geschäft wächst.', arabic: 'المتجر ينمو.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Wissenschaft', arabic: 'العلم / البحث العلمي', sentences: [{ german: 'Die Wissenschaft forscht weiter.', arabic: 'العلم يواصل البحث.' }, { german: 'Die Daten helfen.', arabic: 'البيانات تساعد.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Wirtschaft', arabic: 'الاقتصاد', sentences: [{ german: 'Die Wirtschaft erholt sich.', arabic: 'الاقتصاد يتعافى.' }, { german: 'Die Preise schwanken.', arabic: 'الأسعار تتذبذب.' }, { german: 'Das Wachstum kehrt.', arabic: 'النمو يعود.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Landwirtschaft', arabic: 'الزراعة', sentences: [{ german: 'Die Landwirtschaft braucht Regen.', arabic: 'الزراعة تحتاج مطرًا.' }, { german: 'Die Felder blühen.', arabic: 'الحقول تزهر.' }, { german: 'Das Jahr ist gut.', arabic: 'السنة جيدة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Forstwirtschaft', arabic: 'حراجة الغابات', sentences: [{ german: 'Die Forstwirtschaft schützt Bäume.', arabic: 'حراجة الغابات تحمي الأشجار.' }, { german: 'Die Wege sind frei.', arabic: 'الطرق سالكة.' }, { german: 'Das Holz wächst.', arabic: 'الخشب ينمو.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Mannschaft', arabic: 'الفريق الرياضي', sentences: [{ german: 'Die Mannschaft trainiert hart.', arabic: 'الفريق يتدرب بقوة.' }, { german: 'Die Taktik passt.', arabic: 'الخطة مناسبة.' }, { german: 'Das Spiel beginnt.', arabic: 'المباراة تبدأ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Belegschaft', arabic: 'طاقم الموظفين', sentences: [{ german: 'Die Belegschaft ist motiviert.', arabic: 'الموظفون متحمسون.' }, { german: 'Die Schicht beginnt.', arabic: 'الوردية تبدأ.' }, { german: 'Das Werk läuft.', arabic: 'المصنع يعمل.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Gewerkschaft', arabic: 'النقابة العمالية', sentences: [{ german: 'Die Gewerkschaft verhandelt.', arabic: 'النقابة تتفاوض.' }, { german: 'Die Rechte zählen.', arabic: 'الحقوق مهمة.' }, { german: 'Das Ergebnis folgt.', arabic: 'النتيجة تصدر.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Botschaft', arabic: 'السفارة / الرسالة', sentences: [{ german: 'Die Botschaft ist klar.', arabic: 'الرسالة واضحة.' }, { german: 'Die Tür öffnet.', arabic: 'الباب يفتح.' }, { german: 'Das Büro hilft.', arabic: 'المكتب يساعد.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Körperschaft', arabic: 'هيئة اعتبارية', sentences: [{ german: 'Die Körperschaft tagt heute.', arabic: 'الهيئة تجتمع اليوم.' }, { german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Das Statut steht.', arabic: 'النظام قائم.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -schaft) — علوم وتخصصات ومؤسسات', german: 'die Ärzteschaft', arabic: 'هيئة الأطباء', sentences: [{ german: 'Die Ärzteschaft berät.', arabic: 'هيئة الأطباء تتشاور.' }, { german: 'Die Klinik ist voll.', arabic: 'العيادة ممتلئة.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Landschaft', arabic: 'الطبيعة / المشهد الطبيعي', sentences: [{ german: 'Die Landschaft ist grün.', arabic: 'الطبيعة خضراء.' }, { german: 'Die Berge glänzen.', arabic: 'الجبال تلمع.' }, { german: 'Das Tal liegt still.', arabic: 'الوادي هادئ.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Eigenschaft', arabic: 'الصفة / الخاصية', sentences: [{ german: 'Die Eigenschaft ist selten.', arabic: 'الصفة نادرة.' }, { german: 'Die Funktion hilft.', arabic: 'الوظيفة تفيد.' }, { german: 'Das Modell passt.', arabic: 'النموذج مناسب.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Botschaftsarbeit', arabic: 'تعبير إضافي (استبدل لاحقًا)', sentences: [{ german: 'Die Arbeit läuft gut.', arabic: 'العمل يسير جيدًا.' }, { german: 'Die Akte liegt vor.', arabic: 'الملف متاح.' }, { german: 'Das Büro prüft.', arabic: 'المكتب يفحص.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Errungenschaft', arabic: 'الإنجاز / المكتسب', sentences: [{ german: 'Die Errungenschaft bleibt.', arabic: 'الإنجاز باقٍ.' }, { german: 'Die Mühe lohnt sich.', arabic: 'المجهود يستحق.' }, { german: 'Das Ziel steht.', arabic: 'الهدف متحقق.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Schwangerschaft', arabic: 'الحمل', sentences: [{ german: 'Die Schwangerschaft verläuft ruhig.', arabic: 'الحمل يسير بهدوء.' }, { german: 'Die Kontrolle steht.', arabic: 'الفحص محدد.' }, { german: 'Das Team begleitet.', arabic: 'الفريق يتابع.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Rechenschaft', arabic: 'المحاسبة / المساءلة', sentences: [{ german: 'Die Rechenschaft folgt.', arabic: 'المساءلة تأتي.' }, { german: 'Die Zahlen stimmen.', arabic: 'الأرقام صحيحة.' }, { german: 'Das Protokoll liegt vor.', arabic: 'المحضر متاح.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Bürgschaft', arabic: 'الكفالة / الضمان', sentences: [{ german: 'Die Bürgschaft gilt.', arabic: 'الكفالة سارية.' }, { german: 'Die Bank prüft.', arabic: 'البنك يفحص.' }, { german: 'Der Vertrag steht.', arabic: 'العقد جاهز.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Leidenschaft', arabic: 'الشغف', sentences: [{ german: 'Die Leidenschaft treibt an.', arabic: 'الشغف يدفع للأمام.' }, { german: 'Die Arbeit wächst.', arabic: 'العمل ينمو.' }, { german: 'Das Projekt lebt.', arabic: 'المشروع حي.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Hinterlassenschaft', arabic: 'التركة / الإرث', sentences: [{ german: 'Die Hinterlassenschaft ist groß.', arabic: 'التركة كبيرة.' }, { german: 'Die Akte klärt es.', arabic: 'الملف يوضحه.' }, { german: 'Das Haus bleibt.', arabic: 'المنزل باقٍ.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -schaft) — حالات وقانون وممتلكات', german: 'die Bereitschaft', arabic: 'الاستعداد / الجاهزية', sentences: [{ german: 'Die Bereitschaft ist hoch.', arabic: 'الجاهزية عالية.' }, { german: 'Die Gruppe wartet.', arabic: 'المجموعة مستعدة.' }, { german: 'Das Team startet.', arabic: 'الفريق يبدأ.' }] }
];

export default function DieSchaftWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('schaft') && noun.length > 6;
      const stem = hasEnding ? noun.slice(0, -6) : noun;
      const ending = hasEnding ? noun.slice(-6) : '';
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
      if (lower.endsWith('schaft') && core.length > 6) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -6)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-6)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = schaftWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -schaft)</h1>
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