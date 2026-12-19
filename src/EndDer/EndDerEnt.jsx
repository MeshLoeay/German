import React, { useState } from 'react';

const entWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Student', arabic: 'الطالب الجامعي', sentences: [{ german: 'Der Student lernt für die Prüfung.', arabic: 'الطالب يذاكر للامتحان.' }, { german: 'Der Student besucht das Seminar.', arabic: 'الطالب يحضر الندوة.' }, { german: 'Der Student wohnt im Wohnheim.', arabic: 'الطالب يسكن في السكن الجامعي.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Patient', arabic: 'المريض', sentences: [{ german: 'Der Patient wartet beim Arzt.', arabic: 'المريض ينتظر عند الطبيب.' }, { german: 'Der Patient nimmt die Tabletten.', arabic: 'المريض يتناول الأقراص.' }, { german: 'Der Patient erholt sich gut.', arabic: 'المريض يتعافى جيدًا.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Präsident', arabic: 'الرئيس', sentences: [{ german: 'Der Präsident hält eine Rede.', arabic: 'الرئيس يلقي خطابًا.' }, { german: 'Der Präsident empfängt Gäste.', arabic: 'الرئيس يستقبل ضيوفًا.' }, { german: 'Der Präsident unterzeichnet das Gesetz.', arabic: 'الرئيس يوقع القانون.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Konsument', arabic: 'المستهلك', sentences: [{ german: 'Der Konsument vergleicht Preise.', arabic: 'المستهلك يقارن الأسعار.' }, { german: 'Der Konsument achtet auf Qualität.', arabic: 'المستهلك يهتم بالجودة.' }, { german: 'Der Konsument kauft online.', arabic: 'المستهلك يشتري عبر الإنترنت.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Klient', arabic: 'العميل / الموكّل', sentences: [{ german: 'Der Klient hat einen Termin.', arabic: 'العميل لديه موعد.' }, { german: 'Der Klient bespricht den Fall.', arabic: 'العميل يناقش الحالة.' }, { german: 'Der Klient ist zufrieden.', arabic: 'العميل راضٍ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Dirigent', arabic: 'قائد الأوركسترا', sentences: [{ german: 'Der Dirigent leitet das Konzert.', arabic: 'قائد الأوركسترا يدير الحفل.' }, { german: 'Der Dirigent gibt den Einsatz.', arabic: 'يعطي إشارة البدء.' }, { german: 'Der Dirigent probt mit dem Team.', arabic: 'يتدرب مع الفرقة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Absolvent', arabic: 'الخريج', sentences: [{ german: 'Der Absolvent erhält sein Zeugnis.', arabic: 'الخريج يحصل على شهادته.' }, { german: 'Der Absolvent sucht eine Stelle.', arabic: 'الخريج يبحث عن وظيفة.' }, { german: 'Der Absolvent feiert mit Familie.', arabic: 'يحتفل مع العائلة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Assistent', arabic: 'المساعد', sentences: [{ german: 'Der Assistent bereitet die Folien vor.', arabic: 'المساعد يجهز الشرائح.' }, { german: 'Der Assistent notiert Punkte.', arabic: 'يدوّن النقاط.' }, { german: 'Der Assistent hilft im Labor.', arabic: 'يساعد في المختبر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Konkurrent', arabic: 'المنافس', sentences: [{ german: 'Der Konkurrent bringt ein neues Produkt.', arabic: 'المنافس يطرح منتجًا جديدًا.' }, { german: 'Der Konkurrent senkt die Preise.', arabic: 'يخفض الأسعار.' }, { german: 'Der Markt bleibt spannend.', arabic: 'السوق يبقى مثيرًا.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ent) — الأشهر واليومي', german: 'der Kontinent', arabic: 'القارة', sentences: [{ german: 'Der Kontinent hat viele Klimazonen.', arabic: 'للقارة مناطق مناخية متعددة.' }, { german: 'Der Kontinent wächst historisch.', arabic: 'تتطور القارة تاريخيًا.' }, { german: 'Der Flug überquert die Küste.', arabic: 'الرحلة تعبر الساحل.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Dozent', arabic: 'المحاضر', sentences: [{ german: 'Der Dozent erklärt das Thema.', arabic: 'المحاضر يشرح الموضوع.' }, { german: 'Der Dozent teilt das Skript.', arabic: 'يشارك الملخص.' }, { german: 'Der Dozent beantwortet Fragen.', arabic: 'يجيب عن الأسئلة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Regent', arabic: 'الحاكم / الوصي على العرش', sentences: [{ german: 'Der Regent führt die Geschäfte.', arabic: 'يتولى إدارة الحكم.' }, { german: 'Der Regent trifft Gesandte.', arabic: 'يستقبل المبعوثين.' }, { german: 'Der Hof bleibt wachsam.', arabic: 'البلاط يبقى متيقظًا.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Agent', arabic: 'الوكيل', sentences: [{ german: 'Der Agent verhandelt den Vertrag.', arabic: 'الوكيل يفاوض على العقد.' }, { german: 'Der Agent vertritt den Künstler.', arabic: 'يمثل الفنان.' }, { german: 'Der Agent prüft Termine.', arabic: 'يراجع المواعيد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Opponent', arabic: 'المعارض / الخصم', sentences: [{ german: 'Der Opponent kritisiert den Entwurf.', arabic: 'المعارض ينتقد المسودة.' }, { german: 'Der Opponent stellt Gegenfragen.', arabic: 'يطرح أسئلة مضادة.' }, { german: 'Der Debattenstil bleibt sachlich.', arabic: 'أسلوب النقاش يبقى موضوعيًا.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Exponent', arabic: 'الأس / الممثل الأبرز', sentences: [{ german: 'Der Exponent steht in der Formel.', arabic: 'الأس موجود في المعادلة.' }, { german: 'Der Wert steigt schnell.', arabic: 'القيمة ترتفع بسرعة.' }, { german: 'Der Graph zeigt den Trend.', arabic: 'الرسم يوضح الاتجاه.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Quotient', arabic: 'خارج القسمة', sentences: [{ german: 'Der Quotient ergibt sich aus der Division.', arabic: 'خارج القسمة ناتج القسمة.' }, { german: 'Der Wert ist genau.', arabic: 'القيمة دقيقة.' }, { german: 'Der Schritt folgt sofort.', arabic: 'الخطوة التالية فورية.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Koeffizient', arabic: 'المعامل', sentences: [{ german: 'Der Koeffizient steht vor der Variable.', arabic: 'المعامل يسبق المتغير.' }, { german: 'Der Faktor bleibt gleich.', arabic: 'العامل يبقى ثابتًا.' }, { german: 'Der Test bestätigt das.', arabic: 'الاختبار يؤكد ذلك.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Konduktant', arabic: 'الناقل (للمقارنة)', sentences: [{ german: 'Der Strom fließt sicher.', arabic: 'التيار يسري بأمان.' }, { german: 'Der Draht ist isoliert.', arabic: 'السلك معزول.' }, { german: 'Der Kreis ist geschlossen.', arabic: 'الدائرة مغلقة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Rezensent', arabic: 'الناقد / المراجع', sentences: [{ german: 'Der Rezensent bewertet den Film.', arabic: 'الناقد يقيّم الفيلم.' }, { german: 'Der Rezensent nennt Stärken.', arabic: 'يذكر نقاط القوة.' }, { german: 'Der Text erscheint online.', arabic: 'يُنشر النص أونلاين.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ent) — علوم ومجتمع وإدارة', german: 'der Abonnent', arabic: 'المشترك', sentences: [{ german: 'Der Abonnent liest den Newsletter.', arabic: 'المشترك يقرأ النشرة.' }, { german: 'Der Abonnent verwaltet sein Konto.', arabic: 'يدير حسابه.' }, { german: 'Der Versand klappt pünktlich.', arabic: 'الإرسال يتم في الموعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Konzendent', arabic: 'المانح للامتياز', sentences: [{ german: 'Der Vertrag regelt die Rechte.', arabic: 'العقد ينظم الحقوق.' }, { german: 'Der Termin steht fest.', arabic: 'الموعد محدد.' }, { german: 'Der Anhang ist vollständig.', arabic: 'الملحق مكتمل.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Kontrahent', arabic: 'الخصم في التعاقد', sentences: [{ german: 'Der Kontrahent prüft die Klauseln.', arabic: 'الطرف المقابل يفحص البنود.' }, { german: 'Der Entwurf liegt vor.', arabic: 'المسودة متاحة.' }, { german: 'Der Dialog geht weiter.', arabic: 'الحوار مستمر.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Stipendiat', arabic: 'صاحب المنحة (للمقارنة)', sentences: [{ german: 'Der Antrag ist genehmigt.', arabic: 'الطلب موافق عليه.' }, { german: 'Der Start ist im Herbst.', arabic: 'البداية في الخريف.' }, { german: 'Der Bericht folgt später.', arabic: 'التقرير يصل لاحقًا.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Korrespondent', arabic: 'المراسل الصحفي', sentences: [{ german: 'Der Korrespondent berichtet aus Berlin.', arabic: 'المراسل يغطي من برلين.' }, { german: 'Der Beitrag läuft live.', arabic: 'التقرير يُبث مباشرًا.' }, { german: 'Der Ton ist klar.', arabic: 'الصوت واضح.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Patentanwalt', arabic: 'محامي براءات (للمقارنة)', sentences: [{ german: 'Der Schutz gilt international.', arabic: 'الحماية سارية دوليًا.' }, { german: 'Der Antrag ist eingereicht.', arabic: 'تم تقديم الطلب.' }, { german: 'Der Termin ist gebucht.', arabic: 'تم حجز الموعد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Kommittent', arabic: 'العميل المفوّض بالبيع', sentences: [{ german: 'Der Kommittent liefert die Ware.', arabic: 'يسلم البضاعة.' }, { german: 'Der Verkauf läuft über den Händler.', arabic: 'البيع يتم عبر التاجر.' }, { german: 'Der Preis ist vereinbart.', arabic: 'السعر متفق عليه.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Emittent', arabic: 'المُصدِر (للأسهم/السندات)', sentences: [{ german: 'Der Emittent veröffentlicht Infos.', arabic: 'المُصدِر ينشر البيانات.' }, { german: 'Der Markt reagiert ruhig.', arabic: 'السوق يتفاعل بهدوء.' }, { german: 'Der Prospekt ist online.', arabic: 'النشرة متاحة أونلاين.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Interessent', arabic: 'المهتم / الراغب في الشراء', sentences: [{ german: 'Der Interessent bittet um Infos.', arabic: 'المهتم يطلب معلومات.' }, { german: 'Der Termin passt gut.', arabic: 'الموعد مناسب جدًا.' }, { german: 'Der Rückruf folgt bald.', arabic: 'الاتصال قريبًا.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Dirigentenstab', arabic: 'عصا القيادة (للمقارنة)', sentences: [{ german: 'Der Takt bleibt gleich.', arabic: 'الإيقاع يبقى ثابتًا.' }, { german: 'Der Saal ist voll.', arabic: 'القاعة ممتلئة.' }, { german: 'Der Applaus ist lang.', arabic: 'التصفيق طويل.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -ent) — مصطلحات إضافية', german: 'der Rezipient', arabic: 'المتلقي', sentences: [{ german: 'Der Rezipient deutet die Botschaft.', arabic: 'المتلقي يفسر الرسالة.' }, { german: 'Der Kontext hilft dabei.', arabic: 'السياق يساعد في ذلك.' }, { german: 'Der Text bleibt verständlich.', arabic: 'النص يبقى واضحًا.' }] }
];

const pureEntWordsData = entWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ent')
);

function buildEntSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function EntWordsPage() {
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

  const renderColoredEntWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ent') && noun.length > 3;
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

      if (lowerCore.endsWith('ent') && core.length > 3) {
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

  const filteredData = pureEntWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ent)</h1>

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
          const sentences = buildEntSentences(item);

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
                  <div className="german-word">{renderColoredEntWord(item.german)}</div>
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