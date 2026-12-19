import React, { useState } from 'react';

const logeWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Psychologe', arabic: 'عالم النفس / الأخصائي النفسي', sentences: [{ german: 'Der Psychologe hört aufmerksam zu.', arabic: 'الأخصائي النفسي يستمع بانتباه.' }, { german: 'Der Psychologe führt Gespräche.', arabic: 'يجري جلسات حوار.' }, { german: 'Der Psychologe hilft bei Stress.', arabic: 'يساعد في التعامل مع الضغط.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Biologe', arabic: 'عالم الأحياء', sentences: [{ german: 'Der Biologe untersucht Pflanzen.', arabic: 'عالم الأحياء يفحص النباتات.' }, { german: 'Der Biologe arbeitet im Labor.', arabic: 'يعمل في المختبر.' }, { german: 'Der Biologe schützt Arten.', arabic: 'يحمي الأنواع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Archäologe', arabic: 'عالم الآثار', sentences: [{ german: 'Der Archäologe gräbt alte Mauern aus.', arabic: 'ينقّب عن جدران قديمة.' }, { german: 'Der Archäologe dokumentiert Funde.', arabic: 'يوثق المكتشفات.' }, { german: 'Der Archäologe arbeitet im Museum.', arabic: 'يعمل في المتحف.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Soziologe', arabic: 'عالم الاجتماع', sentences: [{ german: 'Der Soziologe analysiert Gruppen.', arabic: 'يحلل المجموعات.' }, { german: 'Der Soziologe wertet Umfragen aus.', arabic: 'يقيّم الاستطلاعات.' }, { german: 'Der Soziologe forscht in Städten.', arabic: 'يبحث في المدن.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Ökologe', arabic: 'عالم البيئة', sentences: [{ german: 'Der Ökologe prüft Gewässer.', arabic: 'يفحص المسطحات المائية.' }, { german: 'Der Ökologe berät Gemeinden.', arabic: 'يقدم مشورة للبلديات.' }, { german: 'Der Ökologe sammelt Daten.', arabic: 'يجمع بيانات.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Geologe', arabic: 'عالم الجيولوجيا', sentences: [{ german: 'Der Geologe untersucht Gestein.', arabic: 'يفحص الصخور.' }, { german: 'Der Geologe erstellt Karten.', arabic: 'يعد خرائط.' }, { german: 'Der Geologe prüft den Boden.', arabic: 'يفحص التربة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Neurologe', arabic: 'طبيب الأعصاب', sentences: [{ german: 'Der Neurologe prüft Reflexe.', arabic: 'يفحص المنعكسات.' }, { german: 'Der Neurologe bespricht Befunde.', arabic: 'يناقش النتائج.' }, { german: 'Der Termin ist in der Klinik.', arabic: 'الموعد في العيادة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Kardiologe', arabic: 'طبيب القلب', sentences: [{ german: 'Der Kardiologe schreibt ein EKG.', arabic: 'يجري تخطيط قلب.' }, { german: 'Der Kardiologe erklärt Werte.', arabic: 'يشرح القراءات.' }, { german: 'Der Patient ist ruhig.', arabic: 'المريض هادئ.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Dermatologe', arabic: 'طبيب الجلدية', sentences: [{ german: 'Der Dermatologe prüft die Haut.', arabic: 'يفحص الجلد.' }, { german: 'Der Dermatologe empfiehlt Pflege.', arabic: 'ينصح بعناية مناسبة.' }, { german: 'Der Termin war pünktlich.', arabic: 'الموعد كان في وقته.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -loge) — الأشهر واليومي', german: 'der Urologe', arabic: 'طبيب المسالك البولية', sentences: [{ german: 'Der Urologe berät Patienten.', arabic: 'يقدم استشارة للمرضى.' }, { german: 'Der Praxisraum ist hell.', arabic: 'العيادة مضاءة.' }, { german: 'Der Befund liegt vor.', arabic: 'التقرير متاح.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Onkologe', arabic: 'طبيب الأورام', sentences: [{ german: 'Der Onkologe plant Therapien.', arabic: 'يخطط للعلاجات.' }, { german: 'Der Onkologe arbeitet im Team.', arabic: 'يعمل ضمن فريق.' }, { german: 'Der Austausch ist eng.', arabic: 'التنسيق وثيق.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Radiologe', arabic: 'طبيب الأشعة', sentences: [{ german: 'Der Radiologe deutet Aufnahmen.', arabic: 'يقرأ الصور الطبية.' }, { german: 'Der Bericht geht an die Praxis.', arabic: 'يرسل التقرير للعيادة.' }, { german: 'Der Ablauf ist schnell.', arabic: 'الإجراء سريع.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Pathologe', arabic: 'طبيب علم الأمراض', sentences: [{ german: 'Der Pathologe prüft Gewebe.', arabic: 'يفحص الأنسجة.' }, { german: 'Der Befund ist präzise.', arabic: 'النتيجة دقيقة.' }, { german: 'Der Laborweg ist klar.', arabic: 'مسار المختبر واضح.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Orthopäde', arabic: 'طبيب عظام (للمقارنة بدون -loge)', sentences: [{ german: 'Der Arzt prüft das Gelenk.', arabic: 'الطبيب يفحص المفصل.' }, { german: 'Der Verband sitzt fest.', arabic: 'الضمادة ثابتة.' }, { german: 'Der Termin folgt nächste Woche.', arabic: 'الموعد الأسبوع القادم.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Gynäkologe', arabic: 'طبيب نسائية', sentences: [{ german: 'Der Facharzt führt Vorsorge durch.', arabic: 'يجري فحصًا وقائيًا.' }, { german: 'Der Raum ist diskret.', arabic: 'الغرفة توفر خصوصية.' }, { german: 'Der Termin ist gebucht.', arabic: 'الموعد محجوز.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Allergologe', arabic: 'أخصائي الحساسية', sentences: [{ german: 'Der Allergologe testet Auslöser.', arabic: 'يختبر مسببات الحساسية.' }, { german: 'Der Plan hilft im Alltag.', arabic: 'الخطة تساعد يوميًا.' }, { german: 'Der Befund ist klar.', arabic: 'النتيجة واضحة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Pulmologe', arabic: 'طبيب الصدر والرئة', sentences: [{ german: 'Der Pulmologe misst die Atmung.', arabic: 'يقيس التنفس.' }, { german: 'Der Test dauert kurz.', arabic: 'الفحص قصير.' }, { german: 'Der Rat ist praktisch.', arabic: 'النصيحة عملية.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Nephrologe', arabic: 'طبيب الكلى', sentences: [{ german: 'Der Nephrologe prüft Laborwerte.', arabic: 'يفحص نتائج التحاليل.' }, { german: 'Der Verlauf wird kontrolliert.', arabic: 'تتم متابعة الحالة.' }, { german: 'Der Termin steht fest.', arabic: 'الموعد مؤكد.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Hämatologe', arabic: 'أخصائي أمراض الدم', sentences: [{ german: 'Der Hämatologe wertet Blutbilder aus.', arabic: 'يحلل صور الدم.' }, { german: 'Der Bericht ist ausführlich.', arabic: 'التقرير مفصل.' }, { german: 'Der Rückruf folgt.', arabic: 'الاتصال لاحقًا.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -loge) — طب وتخصصات سريرية', german: 'der Endokrinologe', arabic: 'طبيب الغدد الصماء', sentences: [{ german: 'Der Endokrinologe prüft Hormone.', arabic: 'يفحص الهرمونات.' }, { german: 'Der Plan wird angepasst.', arabic: 'يتم تعديل الخطة.' }, { german: 'Der Termin ist früh.', arabic: 'الموعد مبكر.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Astronom', arabic: 'فلكي (للمقارنة بدون -loge)', sentences: [{ german: 'Der Blick gilt den Sternen.', arabic: 'الأنظار تتجه للنجوم.' }, { german: 'Der Himmel ist klar.', arabic: 'السماء صافية.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Meteorologe', arabic: 'خبير الأرصاد الجوية', sentences: [{ german: 'Der Meteorologe prognostiziert Regen.', arabic: 'يتوقع هطول المطر.' }, { german: 'Der Bericht läuft im Radio.', arabic: 'النشرة تُذاع في الراديو.' }, { german: 'Der Wind nimmt zu.', arabic: 'الرياح تشتد.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Philologe', arabic: 'عالم فقه اللغة', sentences: [{ german: 'Der Philologe deutet alte Texte.', arabic: 'يفسر نصوصًا قديمة.' }, { german: 'Der Vergleich ist genau.', arabic: 'المقارنة دقيقة.' }, { german: 'Der Band steht im Regal.', arabic: 'المجلد على الرف.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Ethnologe', arabic: 'عالم الأعراق / الإثنولوجيا', sentences: [{ german: 'Der Ethnologe erforscht Kulturen.', arabic: 'يدرس الثقافات.' }, { german: 'Der Bericht ist sachlich.', arabic: 'التقرير موضوعي.' }, { german: 'Der Vortrag ist offen.', arabic: 'المحاضرة مفتوحة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Anthropologe', arabic: 'عالم الأنثروبولوجيا', sentences: [{ german: 'Der Anthropologe vergleicht Gesellschaften.', arabic: 'يقارن المجتمعات.' }, { german: 'Der Fokus liegt auf Entwicklung.', arabic: 'التركيز على التطور.' }, { german: 'Der Artikel ist neu.', arabic: 'المقال جديد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Zoologe', arabic: 'عالم الحيوان', sentences: [{ german: 'Der Zoologe beobachtet Tiere.', arabic: 'يراقب الحيوانات.' }, { german: 'Der Park ist groß.', arabic: 'الحديقة واسعة.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Botaniker', arabic: 'عالم نبات (للمقارنة بدون -loge)', sentences: [{ german: 'Der Garten hat seltene Arten.', arabic: 'الحديقة بها أنواع نادرة.' }, { german: 'Der Boden ist feucht.', arabic: 'التربة رطبة.' }, { german: 'Der Rundgang startet.', arabic: 'الجولة تبدأ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Kriminologe', arabic: 'عالم الجريمة', sentences: [{ german: 'Der Kriminologe analysiert Muster.', arabic: 'يحلل الأنماط.' }, { german: 'Der Kurs ist gut besucht.', arabic: 'الدورة تشهد حضورًا.' }, { german: 'Der Text ist klar.', arabic: 'النص واضح.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Ideologe', arabic: 'صاحب الفكر الأيديولوجي', sentences: [{ german: 'Der Ton ist bestimmt.', arabic: 'النبرة حازمة.' }, { german: 'Der Text diskutiert Begriffe.', arabic: 'النص يناقش مفاهيم.' }, { german: 'Der Kontext zählt.', arabic: 'السياق مهم.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -loge) — علوم وفلك ولغة', german: 'der Graphologe', arabic: 'محلل الخطوط', sentences: [{ german: 'Der Graphologe prüft Schriftzüge.', arabic: 'يفحص أشكال الكتابة.' }, { german: 'Der Bericht ist kurz.', arabic: 'التقرير مختصر.' }, { german: 'Der Termin ist vorbei.', arabic: 'الموعد انتهى.' }] }
];

const pureLogeWordsData = logeWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('loge')
);

function buildLogeSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function LogeWordsPage() {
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

  const renderColoredLogeWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('loge') && noun.length > 4;
      const stem = hasEnding ? noun.slice(0, -4) : noun;
      const ending = hasEnding ? noun.slice(-4) : '';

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

      if (lowerCore.endsWith('loge') && core.length > 4) {
        const stem = core.slice(0, -4);
        const ending = core.slice(-4);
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

  const filteredData = pureLogeWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -loge)</h1>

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
          const sentences = buildLogeSentences(item);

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
                  <div className="german-word">{renderColoredLogeWord(item.german)}</div>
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