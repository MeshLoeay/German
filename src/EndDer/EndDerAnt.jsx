import React, { useState } from 'react';

const antWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Elefant', arabic: 'الفيل', sentences: [{ german: 'Der Elefant ist sehr groß.', arabic: 'الفيل كبير جدًا.' }, { german: 'Der Elefant trinkt viel Wasser.', arabic: 'الفيل يشرب ماءً كثيرًا.' }, { german: 'Der Elefant lebt in Gruppen.', arabic: 'الفيل يعيش في مجموعات.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Praktikant', arabic: 'المتدرب العملي', sentences: [{ german: 'Der Praktikant lernt den Ablauf.', arabic: 'المتدرب يتعلم سير العمل.' }, { german: 'Der Praktikant hilft im Büro.', arabic: 'المتدرب يساعد في المكتب.' }, { german: 'Der Praktikant stellt Fragen.', arabic: 'المتدرب يطرح أسئلة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Lieferant', arabic: 'المورّد', sentences: [{ german: 'Der Lieferant bringt die Ware.', arabic: 'المورّد يحضر البضاعة.' }, { german: 'Der Lieferant kommt am Morgen.', arabic: 'المورّد يأتي في الصباح.' }, { german: 'Der Lieferant unterschreibt den Schein.', arabic: 'المورّد يوقع الإيصال.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Fabrikant', arabic: 'صاحب المصنع', sentences: [{ german: 'Der Fabrikant prüft die Qualität.', arabic: 'صاحب المصنع يفحص الجودة.' }, { german: 'Der Fabrikant investiert in Technik.', arabic: 'يستثمر في التقنية.' }, { german: 'Der Fabrikant leitet den Betrieb.', arabic: 'يدير المنشأة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Musikant', arabic: 'العازف الشعبي', sentences: [{ german: 'Der Musikant spielt auf dem Platz.', arabic: 'العازف يعزف في الساحة.' }, { german: 'Der Musikant hat ein Akkordeon.', arabic: 'لديه أكورديون.' }, { german: 'Der Musikant unterhält die Gäste.', arabic: 'يمتع الضيوف.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Diamant', arabic: 'الألماس', sentences: [{ german: 'Der Diamant glänzt im Licht.', arabic: 'الألماس يلمع في الضوء.' }, { german: 'Der Diamant ist sehr hart.', arabic: 'الألماس صلب جدًا.' }, { german: 'Der Diamant liegt im Tresor.', arabic: 'الألماس في الخزنة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Migrant', arabic: 'المهاجر', sentences: [{ german: 'Der Migrant sucht Arbeit.', arabic: 'المهاجر يبحث عن عمل.' }, { german: 'Der Migrant lernt Deutsch.', arabic: 'المهاجر يتعلم الألمانية.' }, { german: 'Der Migrant baut ein Leben auf.', arabic: 'يبني حياة جديدة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Demonstrant', arabic: 'المتظاهر', sentences: [{ german: 'Der Demonstrant trägt ein Schild.', arabic: 'المتظاهر يحمل لافتة.' }, { german: 'Der Demonstrant fordert Änderungen.', arabic: 'يطالب بتغييرات.' }, { german: 'Der Demonstrant bleibt friedlich.', arabic: 'يبقى سلميًا.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Konsument', arabic: 'المستهلك (للمقارنة بدون -ant)', sentences: [{ german: 'Der Kunde prüft den Preis.', arabic: 'الزبون يفحص السعر.' }, { german: 'Der Kauf erfolgt online.', arabic: 'الشراء يتم عبر الإنترنت.' }, { german: 'Der Versand startet morgen.', arabic: 'الشحن يبدأ غدًا.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ant) — الأشهر واليومي', german: 'der Dominant', arabic: 'المهيمن', sentences: [{ german: 'Der Faktor wirkt dominant.', arabic: 'العامل يبدو مهيمنًا.' }, { german: 'Der Ton bleibt klar.', arabic: 'النبرة تبقى واضحة.' }, { german: 'Der Punkt steht vorn.', arabic: 'النقطة في المقدمة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Antragsteller', arabic: 'مقدم الطلب (للمقارنة)', sentences: [{ german: 'Der Bewerber sendet die Unterlagen.', arabic: 'المتقدم يرسل المستندات.' }, { german: 'Der Termin steht fest.', arabic: 'الموعد محدد.' }, { german: 'Der Bescheid folgt bald.', arabic: 'القرار يصل قريبًا.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Mandant', arabic: 'الموكّل', sentences: [{ german: 'Der Mandant spricht mit dem Anwalt.', arabic: 'الموكّل يتحدث مع المحامي.' }, { german: 'Der Mandant bringt Belege mit.', arabic: 'يحضر المستندات معه.' }, { german: 'Der Mandant wartet auf den Rat.', arabic: 'ينتظر المشورة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Beklagte', arabic: 'المدعى عليه (للمقارنة)', sentences: [{ german: 'Der Kläger nennt die Gründe.', arabic: 'المدعي يذكر الأسباب.' }, { german: 'Der Richter hört beide Seiten.', arabic: 'القاضي يستمع للطرفين.' }, { german: 'Der Termin findet statt.', arabic: 'الجلسة منعقدة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Kommandant', arabic: 'القائد', sentences: [{ german: 'Der Kommandant gibt den Befehl.', arabic: 'القائد يصدر الأمر.' }, { german: 'Der Kommandant prüft die Lage.', arabic: 'يفحص الوضع.' }, { german: 'Der Kommandant führt die Einheit.', arabic: 'يقود الوحدة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Leutnant', arabic: 'الملازم', sentences: [{ german: 'Der Leutnant leitet den Zug.', arabic: 'الملازم يقود الفصيل.' }, { german: 'Der Leutnant schreibt den Bericht.', arabic: 'يكتب التقرير.' }, { german: 'Der Leutnant ist pünktlich.', arabic: 'في الموعد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Adjutant', arabic: 'المعاون / المرافق', sentences: [{ german: 'Der Adjutant koordiniert Termine.', arabic: 'ينسق المواعيد.' }, { german: 'Der Adjutant begleitet den Leiter.', arabic: 'يرافق المدير.' }, { german: 'Der Adjutant prüft Listen.', arabic: 'يراجع القوائم.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Prokurist', arabic: 'مفوض التوقيع (للمقارنة)', sentences: [{ german: 'Der Bevollmächtigte unterzeichnet.', arabic: 'المفوض يوقع.' }, { german: 'Der Vertrag ist gültig.', arabic: 'العقد سارٍ.' }, { german: 'Der Ordner liegt bereit.', arabic: 'الملف جاهز.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Spekulant', arabic: 'المضارب', sentences: [{ german: 'Der Spekulant beobachtet Kurse.', arabic: 'المضارب يراقب الأسعار.' }, { german: 'Der Spekulant trägt Risiko.', arabic: 'يتحمل مخاطرة.' }, { german: 'Der Spekulant verkauft schnell.', arabic: 'يبيع بسرعة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Emigrant', arabic: 'المهاجر للخارج', sentences: [{ german: 'Der Emigrant verlässt seine Heimat.', arabic: 'يغادر وطنه.' }, { german: 'Der Emigrant plant den Umzug.', arabic: 'يخطط للانتقال.' }, { german: 'Der Emigrant lernt Neues.', arabic: 'يتعلم أشياء جديدة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ant) — أعمال وقانون وإدارة', german: 'der Immigrant', arabic: 'المهاجر الوافد', sentences: [{ german: 'Der Immigrant beantragt ein Visum.', arabic: 'يقدم طلب تأشيرة.' }, { german: 'Der Immigrant sucht Anschluss.', arabic: 'يبحث عن اندماج.' }, { german: 'Der Immigrant arbeitet hart.', arabic: 'يعمل بجد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Quadrant', arabic: 'الربع (هندسة/فلك)', sentences: [{ german: 'Der Quadrant umfasst neunzig Grad.', arabic: 'الربع يشمل تسعين درجة.' }, { german: 'Der Quadrant steht im Diagramm.', arabic: 'الربع ظاهر في الرسم.' }, { german: 'Der Wert ist positiv.', arabic: 'القيمة موجبة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Sekant', arabic: 'القاطع (رياضيات)', sentences: [{ german: 'Der Begriff gehört zur Geometrie.', arabic: 'المصطلح ينتمي للهندسة.' }, { german: 'Der Winkel wird gemessen.', arabic: 'تُقاس الزاوية.' }, { german: 'Der Graph ist klar.', arabic: 'الرسم البياني واضح.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Tangens', arabic: 'الظل (للمقارنة)', sentences: [{ german: 'Der Winkel ist bekannt.', arabic: 'الزاوية معروفة.' }, { german: 'Der Wert stimmt.', arabic: 'القيمة صحيحة.' }, { german: 'Der Rechenweg ist kurz.', arabic: 'خطوات الحل قصيرة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Hydrant', arabic: 'صنبور الإطفاء', sentences: [{ german: 'Der Hydrant steht an der Straße.', arabic: 'صنبور الإطفاء في الشارع.' }, { german: 'Der Hydrant ist rot markiert.', arabic: 'محدد باللون الأحمر.' }, { german: 'Der Hydrant muss frei bleiben.', arabic: 'يجب أن يبقى خاليًا.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Garant', arabic: 'الضامن', sentences: [{ german: 'Der Garant übernimmt Verantwortung.', arabic: 'الضامن يتحمل المسؤولية.' }, { german: 'Der Garant steht im Vertrag.', arabic: 'مذكور في العقد.' }, { german: 'Der Garant gibt Sicherheit.', arabic: 'يوفر أمانًا.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Trabant', arabic: 'القمر التابع / قمر صناعي', sentences: [{ german: 'Der Trabant kreist um den Planeten.', arabic: 'يدور حول الكوكب.' }, { german: 'Der Trabant sendet Signale.', arabic: 'يرسل إشارات.' }, { german: 'Der Trabant ist klein.', arabic: 'صغير الحجم.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Dominikaner', arabic: 'دومينيكاني (للمقارنة)', sentences: [{ german: 'Der Orden hat Tradition.', arabic: 'للرهبانية تقليد.' }, { german: 'Der Bau ist alt.', arabic: 'المبنى قديم.' }, { german: 'Der Hof ist ruhig.', arabic: 'الفناء هادئ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Kormoran', arabic: 'طائر الغاق (للمقارنة)', sentences: [{ german: 'Der Vogel schwimmt im See.', arabic: 'الطائر يسبح في البحيرة.' }, { german: 'Der Flügel trocknet.', arabic: 'الجناح يجف.' }, { german: 'Der Uferweg ist lang.', arabic: 'مسار الشاطئ طويل.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Fasan', arabic: 'طائر التدرج (للمقارنة)', sentences: [{ german: 'Der Vogel lebt im Feld.', arabic: 'الطائر يعيش في الحقل.' }, { german: 'Der Schwanz ist lang.', arabic: 'الذيل طويل.' }, { german: 'Der Morgen ist still.', arabic: 'الصباح هادئ.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -ant) — علوم وطبيعة ومصطلحات', german: 'der Intendant', arabic: 'المدير الفني / المشرف العام', sentences: [{ german: 'Der Intendant plant die Saison.', arabic: 'يخطط للموسم.' }, { german: 'Der Intendant leitet das Haus.', arabic: 'يدير المؤسسة.' }, { german: 'Der Intendant spricht mit Künstlern.', arabic: 'يتحدث مع الفنانين.' }] }
];

const pureAntWordsData = antWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ant')
);

function buildAntSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function AntWordsPage() {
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

  const renderColoredAntWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ant') && noun.length > 3;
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

      if (lowerCore.endsWith('ant') && core.length > 3) {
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

  const filteredData = pureAntWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ant)</h1>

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
          const sentences = buildAntSentences(item);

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
                  <div className="german-word">{renderColoredAntWord(item.german)}</div>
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