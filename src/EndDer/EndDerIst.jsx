import React, { useState } from 'react';

const istWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Journalist', arabic: 'الصحفي', sentences: [{ german: 'Der Journalist schreibt den Artikel.', arabic: 'الصحفي يكتب المقال.' }, { german: 'Der Journalist stellt Fragen.', arabic: 'الصحفي يطرح أسئلة.' }, { german: 'Der Journalist ist vor Ort.', arabic: 'الصحفي في المكان.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Tourist', arabic: 'السائح', sentences: [{ german: 'Der Tourist macht Fotos.', arabic: 'السائح يلتقط صورًا.' }, { german: 'Der Tourist sucht das Hotel.', arabic: 'السائح يبحث عن الفندق.' }, { german: 'Der Tourist hat einen Stadtplan.', arabic: 'مع السائح خريطة المدينة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Polizist', arabic: 'شرطي', sentences: [{ german: 'Der Polizist regelt den Verkehr.', arabic: 'الشرطي ينظم المرور.' }, { german: 'Der Polizist hilft den Kindern.', arabic: 'الشرطي يساعد الأطفال.' }, { german: 'Der Polizist trägt Uniform.', arabic: 'الشرطي يرتدي زيًا رسميًا.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Zahnarzt', arabic: 'طبيب الأسنان (للمقارنة)', sentences: [{ german: 'Der Dentist prüft die Zähne.', arabic: 'طبيب الأسنان يفحص الأسنان.' }, { german: 'Der Termin ist um zehn.', arabic: 'الموعد في العاشرة.' }, { german: 'Der Patient wartet kurz.', arabic: 'المريض ينتظر قليلًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Pianist', arabic: 'عازف البيانو', sentences: [{ german: 'Der Pianist spielt ein Stück.', arabic: 'عازف البيانو يعزف مقطوعة.' }, { german: 'Der Pianist übt jeden Tag.', arabic: 'يتدرب كل يوم.' }, { german: 'Der Pianist bekommt Applaus.', arabic: 'يحصل على تصفيق.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Gitarrist', arabic: 'عازف الجيتار', sentences: [{ german: 'Der Gitarrist stimmt die Saiten.', arabic: 'عازف الجيتار يضبط الأوتار.' }, { german: 'Der Gitarrist steht auf der Bühne.', arabic: 'يقف على المسرح.' }, { german: 'Der Gitarrist spielt laut.', arabic: 'يعزف بصوت واضح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Artist', arabic: 'فنان استعراضي / بهلوان', sentences: [{ german: 'Der Artist zeigt einen Sprung.', arabic: 'الفنان يقدم قفزة.' }, { german: 'Der Artist trainiert lange.', arabic: 'يتدرب طويلًا.' }, { german: 'Der Artist begeistert das Publikum.', arabic: 'يبهر الجمهور.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Spezialist', arabic: 'الأخصائي', sentences: [{ german: 'Der Spezialist löst das Problem.', arabic: 'الأخصائي يحل المشكلة.' }, { german: 'Der Spezialist berät das Team.', arabic: 'يقدم استشارة للفريق.' }, { german: 'Der Spezialist kennt sich aus.', arabic: 'لديه خبرة واسعة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Optimist', arabic: 'المتفائل', sentences: [{ german: 'Der Optimist sieht Chancen.', arabic: 'المتفائل يرى الفرص.' }, { german: 'Der Optimist bleibt ruhig.', arabic: 'يبقى هادئًا.' }, { german: 'Der Optimist motiviert andere.', arabic: 'يحفز الآخرين.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ist) — الأشهر واليومي', german: 'der Pessimist', arabic: 'المتشائم', sentences: [{ german: 'Der Pessimist erwartet Probleme.', arabic: 'المتشائم يتوقع المشاكل.' }, { german: 'Der Pessimist zweifelt oft.', arabic: 'يشك كثيرًا.' }, { german: 'Der Pessimist ist vorsichtig.', arabic: 'حذر جدًا.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Florist', arabic: 'بائع الزهور / منسق زهور', sentences: [{ german: 'Der Florist bindet einen Strauß.', arabic: 'منسق الزهور يربط باقة.' }, { german: 'Der Florist wählt frische Rosen.', arabic: 'يختار ورودًا طازجة.' }, { german: 'Der Florist arbeitet im Laden.', arabic: 'يعمل في المحل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Optiker', arabic: 'أخصائي بصريات (للمقارنة)', sentences: [{ german: 'Der Augenoptiker misst die Sehkraft.', arabic: 'فاحص النظر يقيس الرؤية.' }, { german: 'Der Rahmen passt gut.', arabic: 'الإطار مناسب جدًا.' }, { german: 'Der Kunde testet die Brille.', arabic: 'الزبون يجرب النظارة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Jurist', arabic: 'الحقوقي / القانوني', sentences: [{ german: 'Der Jurist prüft den Vertrag.', arabic: 'القانوني يراجع العقد.' }, { german: 'Der Jurist kennt die Gesetze.', arabic: 'يعرف القوانين.' }, { german: 'Der Jurist schreibt ein Gutachten.', arabic: 'يكتب رأيًا قانونيًا.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Linguist', arabic: 'اللغوي', sentences: [{ german: 'Der Linguist analysiert Dialekte.', arabic: 'اللغوي يحلل اللهجات.' }, { german: 'Der Linguist vergleicht Wörter.', arabic: 'يقارن الكلمات.' }, { german: 'Der Linguist forscht an Universitäten.', arabic: 'يبحث في الجامعات.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Physiker', arabic: 'فيزيائي (للمقارنة)', sentences: [{ german: 'Der Physiker misst die Energie.', arabic: 'الفيزيائي يقيس الطاقة.' }, { german: 'Der Versuch läuft stabil.', arabic: 'التجربة مستقرة.' }, { german: 'Der Bericht ist fertig.', arabic: 'التقرير جاهز.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Chemiker', arabic: 'كيميائي (للمقارنة)', sentences: [{ german: 'Der Chemiker testet die Probe.', arabic: 'الكيميائي يختبر العينة.' }, { german: 'Der Laborraum ist sauber.', arabic: 'المختبر نظيف.' }, { german: 'Der Ablauf ist sicher.', arabic: 'الإجراء آمن.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Cartoonist', arabic: 'رسام كاريكاتير', sentences: [{ german: 'Der Cartoonist zeichnet witzige Szenen.', arabic: 'يرسم مشاهد طريفة.' }, { german: 'Der Cartoonist arbeitet digital.', arabic: 'يعمل رقميًا.' }, { german: 'Der Cartoonist trifft den Punkt.', arabic: 'يصيب الفكرة بدقة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Kolumnist', arabic: 'كاتب عمود صحفي', sentences: [{ german: 'Der Kolumnist kommentiert den Tag.', arabic: 'يعلق على أحداث اليوم.' }, { german: 'Der Kolumnist schreibt pointiert.', arabic: 'يكتب بأسلوب مركز.' }, { german: 'Der Text erscheint wöchentlich.', arabic: 'ينشر النص أسبوعيًا.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Stylist', arabic: 'منسق مظهر / ستايلست', sentences: [{ german: 'Der Stylist wählt das Outfit.', arabic: 'يختار الزي.' }, { german: 'Der Stylist achtet auf Farben.', arabic: 'ينتبه للألوان.' }, { german: 'Der Auftritt wirkt stimmig.', arabic: 'الظهور يبدو متناسقًا.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ist) — مهن وتخصصات', german: 'der Maschinist', arabic: 'مشغل آلات', sentences: [{ german: 'Der Maschinist startet die Anlage.', arabic: 'يشغل المنظومة.' }, { german: 'Der Maschinist prüft den Druck.', arabic: 'يفحص الضغط.' }, { german: 'Der Maschinist trägt Gehörschutz.', arabic: 'يرتدي واقي أذن.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Realist', arabic: 'الواقعي', sentences: [{ german: 'Der Realist plant mit Fakten.', arabic: 'الواقعي يخطط بالحقائق.' }, { german: 'Der Realist bleibt nüchtern.', arabic: 'يبقى موضوعيًا.' }, { german: 'Der Realist erkennt Risiken.', arabic: 'يدرك المخاطر.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Idealist', arabic: 'المثالي', sentences: [{ german: 'Der Idealist glaubt an Wandel.', arabic: 'المثالي يؤمن بالتغيير.' }, { german: 'Der Idealist hat hohe Ziele.', arabic: 'لديه أهداف عالية.' }, { german: 'Der Idealist inspiriert andere.', arabic: 'يلهم الآخرين.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Egoist', arabic: 'الأناني', sentences: [{ german: 'Der Egoist teilt ungern.', arabic: 'الأناني لا يحب المشاركة.' }, { german: 'Der Egoist achtet nur auf sich.', arabic: 'ينتبه لنفسه فقط.' }, { german: 'Der Egoist verliert Freunde.', arabic: 'يفقد أصدقاء.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Altruist', arabic: 'الإيثاري', sentences: [{ german: 'Der Altruist hilft freiwillig.', arabic: 'الإيثاري يساعد طواعية.' }, { german: 'Der Altruist denkt an das Team.', arabic: 'يفكر في الفريق.' }, { german: 'Der Altruist spendet Zeit.', arabic: 'يتبرع بالوقت.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Terrorist', arabic: 'إرهابي', sentences: [{ german: 'Der Terrorist verbreitet Angst.', arabic: 'ينشر الخوف.' }, { german: 'Der Fall wird untersucht.', arabic: 'الحالة قيد التحقيق.' }, { german: 'Der Schutz bleibt hoch.', arabic: 'الحماية تبقى مرتفعة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Extremist', arabic: 'المتطرف', sentences: [{ german: 'Der Extremist lehnt Kompromisse ab.', arabic: 'يرفض التسويات.' }, { german: 'Der Extremist radikalisiert Gruppen.', arabic: 'يستقطب مجموعات.' }, { german: 'Der Staat beobachtet die Szene.', arabic: 'الدولة تراقب المشهد.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Aktivist', arabic: 'الناشط', sentences: [{ german: 'Der Aktivist organisiert Aktionen.', arabic: 'الناشط ينظم تحركات.' }, { german: 'Der Aktivist sammelt Unterschriften.', arabic: 'يجمع توقيعات.' }, { german: 'Der Aktivist spricht öffentlich.', arabic: 'يتحدث علنًا.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Pazifist', arabic: 'الداعي للسلام', sentences: [{ german: 'Der Pazifist lehnt Gewalt ab.', arabic: 'يرفض العنف.' }, { german: 'Der Pazifist sucht Dialog.', arabic: 'يبحث عن الحوار.' }, { german: 'Der Pazifist fordert Frieden.', arabic: 'يطالب بالسلام.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Pragmatist', arabic: 'البراغماتي / العملي', sentences: [{ german: 'Der Pragmatist wählt den direkten Weg.', arabic: 'يختار الطريق المباشر.' }, { german: 'Der Pragmatist löst Konflikte.', arabic: 'يحل النزاعات.' }, { german: 'Der Pragmatist spart Zeit.', arabic: 'يوفر الوقت.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -ist) — توجهات وأفكار', german: 'der Zyniker', arabic: 'الساخر (للمقارنة)', sentences: [{ german: 'Der Zynist klingt oft hart.', arabic: 'الساخر يبدو قاسيًا غالبًا.' }, { german: 'Der Ton ist spöttisch.', arabic: 'النبرة تهكمية.' }, { german: 'Der Satz trifft genau.', arabic: 'الجملة تصيب بدقة.' }] }
];

const pureIstWordsData = istWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ist')
);

function buildIstSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IstWordsPage() {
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

  const renderColoredIstWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ist') && noun.length > 3;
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

      if (lowerCore.endsWith('ist') && core.length > 3) {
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

  const filteredData = pureIstWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ist)</h1>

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
          const sentences = buildIstSentences(item);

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
                  <div className="german-word">{renderColoredIstWord(item.german)}</div>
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