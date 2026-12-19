import React, { useState } from 'react';

const lerWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Sportler', arabic: 'الرياضي', sentences: [{ german: 'Der Sportler trainiert jeden Morgen.', arabic: 'الرياضي يتدرب كل صباح.' }, { german: 'Der Sportler achtet auf Schlaf.', arabic: 'يهتم بالنوم الكافي.' }, { german: 'Der Sportler gewinnt das Rennen.', arabic: 'يفوز بالسباق.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Künstler', arabic: 'الفنان', sentences: [{ german: 'Der Künstler malt im Atelier.', arabic: 'الفنان يرسم في المرسم.' }, { german: 'Der Künstler zeigt neue Werke.', arabic: 'يعرض أعمالًا جديدة.' }, { german: 'Der Künstler liebt Details.', arabic: 'يحب التفاصيل.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Wissenschaftler', arabic: 'العالم / الباحث', sentences: [{ german: 'Der Wissenschaftler prüft Daten.', arabic: 'الباحث يفحص البيانات.' }, { german: 'Der Wissenschaftler schreibt Berichte.', arabic: 'يكتب تقارير علمية.' }, { german: 'Der Wissenschaftler arbeitet im Labor.', arabic: 'يعمل في المختبر.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Tischler', arabic: 'النجار', sentences: [{ german: 'Der Tischler baut Schränke.', arabic: 'النجار يصنع خزائن.' }, { german: 'Der Tischler misst genau.', arabic: 'يقيس بدقة.' }, { german: 'Der Tischler nutzt Holz.', arabic: 'يستخدم الخشب.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Sattler', arabic: 'السرّاج / صانع الجلود', sentences: [{ german: 'Der Sattler näht Leder.', arabic: 'يخيط الجلد.' }, { german: 'Der Sattler repariert Sitze.', arabic: 'يصلح المقاعد.' }, { german: 'Der Laden ist klein.', arabic: 'المحل صغير.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Händler', arabic: 'التاجر', sentences: [{ german: 'Der Händler bietet Ware an.', arabic: 'التاجر يعرض بضاعة.' }, { german: 'Der Händler nennt faire Preise.', arabic: 'يذكر أسعارًا عادلة.' }, { german: 'Der Stand ist offen.', arabic: 'الكشك مفتوح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Siedler', arabic: 'المستوطن / الوافد للاستقرار', sentences: [{ german: 'Der Siedler baut ein Haus.', arabic: 'يبني منزلًا.' }, { german: 'Der Boden ist fruchtbar.', arabic: 'الأرض خصبة.' }, { german: 'Der Weg ist lang.', arabic: 'الطريق طويل.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Wechsler', arabic: 'الصراف', sentences: [{ german: 'Der Wechsler prüft Scheine.', arabic: 'يفحص الأوراق النقدية.' }, { german: 'Der Kurs steht fest.', arabic: 'السعر محدد.' }, { german: 'Der Schalter öffnet.', arabic: 'الشباك يفتح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Fälscher', arabic: 'المزوّر', sentences: [{ german: 'Der Fall wird untersucht.', arabic: 'القضية قيد التحقيق.' }, { german: 'Der Stempel ist auffällig.', arabic: 'الختم ملفت.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ler) — الأشهر واليومي', german: 'der Sammler', arabic: 'الهاوي / الجامع', sentences: [{ german: 'Der Sammler sucht seltene Stücke.', arabic: 'يبحث عن قطع نادرة.' }, { german: 'Der Schrank ist voll.', arabic: 'الخزانة ممتلئة.' }, { german: 'Der Katalog hilft.', arabic: 'الفهرس يساعد.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Zöllner', arabic: 'مأمور الجمارك', sentences: [{ german: 'Der Zöllner prüft das Gepäck.', arabic: 'يفحص الأمتعة.' }, { german: 'Der Pass liegt bereit.', arabic: 'الجواز جاهز.' }, { german: 'Der Übergang ist ruhig.', arabic: 'المعبر هادئ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Glöckner', arabic: 'قارع الجرس', sentences: [{ german: 'Der Glöckner läutet pünktlich.', arabic: 'يقرع الجرس في موعده.' }, { german: 'Der Turm ist hoch.', arabic: 'البرج مرتفع.' }, { german: 'Der Klang ist tief.', arabic: 'الصوت عميق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Schäffler', arabic: 'صانع البراميل (إقليمي)', sentences: [{ german: 'Der Handwerker arbeitet mit Holz.', arabic: 'الحرفي يعمل بالخشب.' }, { german: 'Der Hof ist ruhig.', arabic: 'الفناء هادئ.' }, { german: 'Der Beruf ist alt.', arabic: 'المهنة قديمة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Wirtschaftsler', arabic: 'مختص اقتصادي (نادر)', sentences: [{ german: 'Der Begriff ist selten.', arabic: 'المصطلح نادر.' }, { german: 'Der Text erklärt mehr.', arabic: 'النص يوضح أكثر.' }, { german: 'Der Fokus ist fachlich.', arabic: 'التركيز تخصصي.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Dörfler', arabic: 'ابن القرية / القروي', sentences: [{ german: 'Der Dörfler kennt die Wege.', arabic: 'يعرف الطرق جيدًا.' }, { german: 'Der Ort ist klein.', arabic: 'البلدة صغيرة.' }, { german: 'Der Morgen ist ruhig.', arabic: 'الصباح هادئ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Städter', arabic: 'ابن المدينة', sentences: [{ german: 'Der Städter nutzt die Bahn.', arabic: 'يستخدم القطار.' }, { german: 'Der Verkehr ist dicht.', arabic: 'المرور كثيف.' }, { german: 'Der Weg ist schnell.', arabic: 'الطريق سريع.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Bergler', arabic: 'متسلق / ساكن الجبال', sentences: [{ german: 'Der Bergler kennt das Wetter.', arabic: 'يعرف أحوال الطقس.' }, { german: 'Der Pfad ist steil.', arabic: 'المسار شديد الانحدار.' }, { german: 'Der Blick ist weit.', arabic: 'المنظر واسع.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Weltler', arabic: 'عالمي التوجه (نادر)', sentences: [{ german: 'Der Begriff ist umgangssprachlich.', arabic: 'المصطلح عامي.' }, { german: 'Der Kontext zählt.', arabic: 'السياق مهم.' }, { german: 'Der Satz ist kurz.', arabic: 'الجملة قصيرة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Heimler', arabic: 'مقيم في سكن (نادر)', sentences: [{ german: 'Der Ausdruck ist selten.', arabic: 'التعبير نادر.' }, { german: 'Der Raum ist schlicht.', arabic: 'الغرفة بسيطة.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ler) — مهن وتخصصات إضافية', german: 'der Freiler', arabic: 'مستقل (نادر)', sentences: [{ german: 'Der Begriff taucht selten auf.', arabic: 'المصطلح نادر.' }, { german: 'Der Fokus liegt auf Arbeit.', arabic: 'التركيز على العمل.' }, { german: 'Der Text hilft.', arabic: 'النص يساعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Leichtathletikler', arabic: 'لاعب ألعاب قوى', sentences: [{ german: 'Der Athlet läuft schnell.', arabic: 'العداء يركض بسرعة.' }, { german: 'Der Start ist pünktlich.', arabic: 'الانطلاق في موعده.' }, { german: 'Der Rekord wackelt.', arabic: 'الرقم القياسي مهدد.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Fussballler', arabic: 'لاعب كرة قدم (إدخال إضافي)', sentences: [{ german: 'Der Spieler trainiert hart.', arabic: 'اللاعب يتدرب بجد.' }, { german: 'Der Platz ist nass.', arabic: 'الملعب مبلل.' }, { german: 'Der Anpfiff folgt.', arabic: 'صافرة البداية قريبة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Hochschuler', arabic: 'جامعي (نادر)', sentences: [{ german: 'Der Begriff ist selten.', arabic: 'المصطلح نادر.' }, { german: 'Der Campus ist groß.', arabic: 'الحرم الجامعي واسع.' }, { german: 'Der Kurs beginnt.', arabic: 'المحاضرة تبدأ.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Wandler', arabic: 'المحوّل (تقني)', sentences: [{ german: 'Der Wandler regelt Spannung.', arabic: 'المحوّل ينظم الجهد.' }, { german: 'Der Test läuft stabil.', arabic: 'الاختبار مستقر.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Bastler', arabic: 'الهاوي اليدوي / المصلّح', sentences: [{ german: 'Der Bastler repariert Radios.', arabic: 'يصلح أجهزة الراديو.' }, { german: 'Der Tisch ist voll.', arabic: 'الطاولة مليئة.' }, { german: 'Der Plan klappt.', arabic: 'الخطة تنجح.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Tüftler', arabic: 'المبتكر العملي / المخترع الصغير', sentences: [{ german: 'Der Tüftler sucht Lösungen.', arabic: 'يبحث عن حلول.' }, { german: 'Der Prototyp läuft.', arabic: 'النموذج يعمل.' }, { german: 'Der Erfolg freut ihn.', arabic: 'النجاح يسعده.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Grübler', arabic: 'كثير التفكير / المتأمل', sentences: [{ german: 'Der Grübler wägt Optionen ab.', arabic: 'يوازن بين الخيارات.' }, { german: 'Der Abend ist still.', arabic: 'المساء هادئ.' }, { german: 'Der Entschluss reift.', arabic: 'القرار ينضج.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Spiegler', arabic: 'صانع المرايا', sentences: [{ german: 'Der Handwerker schleift Glas.', arabic: 'يصقل الزجاج.' }, { german: 'Der Raum ist hell.', arabic: 'الغرفة مضاءة.' }, { german: 'Der Rand ist glatt.', arabic: 'الحافة ناعمة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Schwindler', arabic: 'المحتال', sentences: [{ german: 'Der Fall ist bekannt.', arabic: 'القضية معروفة.' }, { german: 'Der Beleg fehlt.', arabic: 'الإثبات ناقص.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -ler) — إضافات ومفردات متقدمة', german: 'der Heuchler', arabic: 'المنافق', sentences: [{ german: 'Der Ton wirkt unecht.', arabic: 'النبرة تبدو غير صادقة.' }, { german: 'Der Text warnt davor.', arabic: 'النص يحذر من ذلك.' }, { german: 'Der Kontext zählt.', arabic: 'السياق مهم.' }] }
];

const pureLerWordsData = lerWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('ler')
);

function buildLerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function LerWordsPage() {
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

  const renderColoredLerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ler') && noun.length > 3;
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

      if (lowerCore.endsWith('ler') && core.length > 3) {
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

  const filteredData = pureLerWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ler)</h1>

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
          const sentences = buildLerSentences(item);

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
                  <div className="german-word">{renderColoredLerWord(item.german)}</div>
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