import React, { useState } from 'react';

const ismusWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Tourismus', arabic: 'السياحة', sentences: [{ german: 'Der Tourismus wächst in dieser Stadt.', arabic: 'السياحة تنمو في هذه المدينة.' }, { german: 'Der Tourismus bringt viele Gäste.', arabic: 'السياحة تجلب ضيوفًا كثيرين.' }, { german: 'Der Tourismus ist wichtig für das Land.', arabic: 'السياحة مهمة للبلد.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Optimismus', arabic: 'التفاؤل', sentences: [{ german: 'Der Optimismus hilft in schweren Zeiten.', arabic: 'التفاؤل يساعد في الأوقات الصعبة.' }, { german: 'Der Optimismus ist ansteckend.', arabic: 'التفاؤل معدٍ.' }, { german: 'Der Optimismus prägt das Team.', arabic: 'التفاؤل يطبع الفريق.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Pessimismus', arabic: 'التشاؤم', sentences: [{ german: 'Der Pessimismus bremst neue Ideen.', arabic: 'التشاؤم يعطل الأفكار الجديدة.' }, { german: 'Der Pessimismus hilft selten.', arabic: 'التشاؤم نادرًا ما يفيد.' }, { german: 'Der Pessimismus ist unbegründet.', arabic: 'التشاؤم بلا مبرر.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Realismus', arabic: 'الواقعية', sentences: [{ german: 'Der Realismus ist bei der Planung wichtig.', arabic: 'الواقعية مهمة في التخطيط.' }, { german: 'Der Realismus schützt vor Enttäuschung.', arabic: 'الواقعية تحمي من خيبة الأمل.' }, { german: 'Der Realismus zeigt klare Grenzen.', arabic: 'الواقعية تظهر حدودًا واضحة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Journalismus', arabic: 'الصحافة', sentences: [{ german: 'Der Journalismus braucht gute Quellen.', arabic: 'الصحافة تحتاج مصادر جيدة.' }, { german: 'Der Journalismus informiert die Öffentlichkeit.', arabic: 'الصحافة تطلع الجمهور.' }, { german: 'Der Journalismus verändert sich digital.', arabic: 'الصحافة تتغير رقميًا.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Sportismus', arabic: 'هوس الرياضة', sentences: [{ german: 'Der Begriff taucht selten auf.', arabic: 'المصطلح يظهر نادرًا.' }, { german: 'Der Fokus liegt auf Bewegung.', arabic: 'التركيز ينصب على الحركة.' }, { german: 'Der Trend wechselt schnell.', arabic: 'الاتجاه يتغير بسرعة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Egoismus', arabic: 'الأنانية', sentences: [{ german: 'Der Egoismus stört die Zusammenarbeit.', arabic: 'الأنانية تعطل التعاون.' }, { german: 'Der Egoismus denkt nur an sich.', arabic: 'الأنانية تفكر في نفسها فقط.' }, { german: 'Der Egoismus schafft Distanz.', arabic: 'الأنانية تخلق مسافة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Altruismus', arabic: 'الإيثار', sentences: [{ german: 'Der Altruismus zeigt sich im Alltag.', arabic: 'الإيثار يظهر في الحياة اليومية.' }, { german: 'Der Altruismus hilft anderen ohne Gegenleistung.', arabic: 'الإيثار يساعد الآخرين بلا مقابل.' }, { german: 'Der Altruismus stärkt Gemeinschaften.', arabic: 'الإيثار يقوي المجتمعات.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Perfektionismus', arabic: 'الكمالية / المبالغة في الإتقان', sentences: [{ german: 'Der Perfektionismus kostet oft Zeit.', arabic: 'الكمالية تكلف وقتًا كثيرًا.' }, { german: 'Der Perfektionismus prüft jedes Detail.', arabic: 'الكمالية تفحص كل تفصيل.' }, { german: 'Der Perfektionismus kann bremsen.', arabic: 'الكمالية قد تعرقل.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ismus) — الأشهر واليومي', german: 'der Minimalismus', arabic: 'البساطة / التقليلية', sentences: [{ german: 'Der Minimalismus spart Platz und Geld.', arabic: 'البساطة توفر المساحة والمال.' }, { german: 'Der Minimalismus reduziert den Alltag.', arabic: 'البساطة تقلل تعقيد اليوم.' }, { german: 'Der Minimalismus ist beliebt.', arabic: 'البساطة محبوبة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Kapitalismus', arabic: 'الرأسمالية', sentences: [{ german: 'Der Kapitalismus basiert auf Markt und Eigentum.', arabic: 'الرأسمالية تقوم على السوق والملكية.' }, { german: 'Der Kapitalismus fördert Wettbewerb.', arabic: 'الرأسمالية تشجع المنافسة.' }, { german: 'Der Kapitalismus wird kontrovers diskutiert.', arabic: 'الرأسمالية تُناقش بجدل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Sozialismus', arabic: 'الاشتراكية', sentences: [{ german: 'Der Sozialismus betont Gemeineigentum.', arabic: 'الاشتراكية تركز على الملكية العامة.' }, { german: 'Der Sozialismus hat eine lange Geschichte.', arabic: 'للاشتراكية تاريخ طويل.' }, { german: 'Der Sozialismus diskutiert Umverteilung.', arabic: 'الاشتراكية تناقش إعادة التوزيع.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Liberalismus', arabic: 'الليبرالية', sentences: [{ german: 'Der Liberalismus betont Freiheit.', arabic: 'الليبرالية تركز على الحرية.' }, { german: 'Der Liberalismus schützt Bürgerrechte.', arabic: 'الليبرالية تحمي حقوق المواطنين.' }, { german: 'Der Liberalismus hat viele Strömungen.', arabic: 'لليبرالية تيارات كثيرة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Konservatismus', arabic: 'المحافظة', sentences: [{ german: 'Der Konservatismus bewahrt Traditionen.', arabic: 'المحافظة تحفظ التقاليد.' }, { german: 'Der Konservatismus setzt auf Stabilität.', arabic: 'المحافظة تعتمد على الاستقرار.' }, { german: 'Der Konservatismus ist eine politische Richtung.', arabic: 'المحافظة توجه سياسي.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Föderalismus', arabic: 'الفيدرالية', sentences: [{ german: 'Der Föderalismus prägt Deutschland.', arabic: 'الفيدرالية تطبع ألمانيا.' }, { german: 'Der Föderalismus teilt Zuständigkeiten.', arabic: 'الفيدرالية تقسم الاختصاصات.' }, { german: 'Der Föderalismus stärkt Regionen.', arabic: 'الفيدرالية تقوي الأقاليم.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Patriotismus', arabic: 'الوطنية', sentences: [{ german: 'Der Patriotismus zeigt Verbundenheit.', arabic: 'الوطنية تظهر الارتباط.' }, { german: 'Der Patriotismus unterscheidet sich vom Nationalismus.', arabic: 'تختلف الوطنية عن القومية المتطرفة.' }, { german: 'Der Patriotismus ist im Sport sichtbar.', arabic: 'الوطنية واضحة في الرياضة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Kosmopolitismus', arabic: 'العالمية / الكوزموبوليتية', sentences: [{ german: 'Der Kosmopolitismus denkt global.', arabic: 'العالمية تفكر عالميًا.' }, { german: 'Der Kosmopolitismus schätzt Vielfalt.', arabic: 'العالمية تقدر التنوع.' }, { german: 'Der Kosmopolitismus passt zu Großstädten.', arabic: 'تناسب المدن الكبرى.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Protektionismus', arabic: 'الحمائية التجارية', sentences: [{ german: 'Der Protektionismus nutzt Zölle.', arabic: 'الحمائية تستخدم الرسوم الجمركية.' }, { german: 'Der Protektionismus schützt heimische Branchen.', arabic: 'تحمي القطاعات المحلية.' }, { german: 'Der Protektionismus bremst Importe.', arabic: 'تبطئ الواردات.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Konsumismus', arabic: 'النزعة الاستهلاكية', sentences: [{ german: 'Der Konsumismus fördert ständiges Kaufen.', arabic: 'الاستهلاكية تشجع الشراء المستمر.' }, { german: 'Der Konsumismus steht oft in der Kritik.', arabic: 'تواجه انتقادات متكررة.' }, { german: 'Der Konsumismus prägt Werbung.', arabic: 'تطبع الإعلانات.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ismus) — اقتصاد ومجتمع', german: 'der Kolonialismus', arabic: 'الاستعمار', sentences: [{ german: 'Der Kolonialismus veränderte Weltkarten.', arabic: 'الاستعمار غيّر خرائط العالم.' }, { german: 'Der Kolonialismus ist ein Geschichtsthema.', arabic: 'الاستعمار موضوع تاريخي.' }, { german: 'Der Kolonialismus hat Spätfolgen.', arabic: 'للاستعمار آثار متأخرة.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Humanismus', arabic: 'الإنسانية (فكر/عصر)', sentences: [{ german: 'Der Humanismus stellt den Menschen ins Zentrum.', arabic: 'الإنسانية تضع الإنسان في المركز.' }, { german: 'Der Humanismus prägte Bildung.', arabic: 'طبعت التعليم.' }, { german: 'Der Humanismus schätzt Vernunft.', arabic: 'تقدّر العقل.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Idealismus', arabic: 'المثالية', sentences: [{ german: 'Der Idealismus glaubt an hohe Werte.', arabic: 'المثالية تؤمن بالقيم العليا.' }, { german: 'Der Idealismus ist in der Philosophie wichtig.', arabic: 'مهمة في الفلسفة.' }, { german: 'Der Idealismus braucht Praxis.', arabic: 'تحتاج إلى ممارسة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Romantismus', arabic: 'الرومانسية (تيار)', sentences: [{ german: 'Der Romantismus betont Gefühl und Natur.', arabic: 'تؤكد العاطفة والطبيعة.' }, { german: 'Der Romantismus zeigt sich in der Kunst.', arabic: 'تظهر في الفن.' }, { german: 'Der Begriff ist seltener als Romantik.', arabic: 'أقل شيوعًا من كلمة Romantik.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Surrealismus', arabic: 'السريالية', sentences: [{ german: 'Der Surrealismus nutzt Traumbilder.', arabic: 'السريالية تستخدم صور الأحلام.' }, { german: 'Der Surrealismus ist eine Kunstrichtung.', arabic: 'السريالية مدرسة فنية.' }, { german: 'Der Surrealismus überrascht den Blick.', arabic: 'تفاجئ النظر.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Expressionismus', arabic: 'التعبيرية', sentences: [{ german: 'Der Expressionismus malt mit starken Farben.', arabic: 'التعبيرية ترسم بألوان قوية.' }, { german: 'Der Expressionismus zeigt innere Spannung.', arabic: 'تظهر توترًا داخليًا.' }, { german: 'Der Expressionismus prägte das Theater.', arabic: 'طبعت المسرح.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Impressionismus', arabic: 'الانطباعية', sentences: [{ german: 'Der Impressionismus fängt Licht ein.', arabic: 'الانطباعية تلتقط الضوء.' }, { german: 'Der Impressionismus arbeitet mit kurzen Pinselstrichen.', arabic: 'تعمل بضربات فرشاة قصيرة.' }, { german: 'Der Impressionismus ist weltweit bekannt.', arabic: 'معروفة عالميًا.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Kubismus', arabic: 'التكعيبية', sentences: [{ german: 'Der Kubismus zerlegt Formen.', arabic: 'التكعيبية تفكك الأشكال.' }, { german: 'Der Kubismus zeigt mehrere Perspektiven.', arabic: 'تظهر زوايا متعددة.' }, { german: 'Der Kubismus veränderte die Malerei.', arabic: 'غيّرت الرسم.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Pragmatismus', arabic: 'البراغماتية / النفعية العملية', sentences: [{ german: 'Der Pragmatismus sucht Lösungen.', arabic: 'البراغماتية تبحث عن حلول.' }, { german: 'Der Pragmatismus ist im Alltag nützlich.', arabic: 'مفيدة في الحياة اليومية.' }, { german: 'Der Pragmatismus vermeidet Dogmen.', arabic: 'تتجنب الجمود.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Skeptizismus', arabic: 'الشكية', sentences: [{ german: 'Der Skeptizismus hinterfragt Behauptungen.', arabic: 'الشكية تشكك في الادعاءات.' }, { german: 'Der Skeptizismus verlangt Beweise.', arabic: 'تتطلب أدلة.' }, { german: 'Der Skeptizismus schützt vor Täuschung.', arabic: 'تحمي من الخداع.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -ismus) — فن وفلسفة وثقافة', german: 'der Zynismus', arabic: 'السخرية اللاذعة / التشاؤم الساخر', sentences: [{ german: 'Der Zynismus klingt oft bitter.', arabic: 'السخرية اللاذعة تبدو مرارة.' }, { german: 'Der Zynismus zerstört Vertrauen.', arabic: 'تدمر الثقة.' }, { german: 'Der Zynismus ist leicht zu erkennen.', arabic: 'سهل تمييزها.' }] }
];

function buildIsmusSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IsmusWordsPage() {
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

  const renderColoredIsmusWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ismus') && noun.length > 5;
      const stem = hasEnding ? noun.slice(0, -5) : noun;
      const ending = hasEnding ? noun.slice(-5) : '';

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

      if (lowerCore.endsWith('ismus') && core.length > 5) {
        const stem = core.slice(0, -5);
        const ending = core.slice(-5);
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

  const filteredData = ismusWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ismus)</h1>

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
          const sentences = buildIsmusSentences(item);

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
                  <div className="german-word">{renderColoredIsmusWord(item.german)}</div>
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