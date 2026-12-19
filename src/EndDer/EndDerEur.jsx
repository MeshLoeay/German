import React, { useState } from 'react';

const eurWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Ingenieur', arabic: 'المهندس', sentences: [{ german: 'Der Ingenieur plant die Brücke.', arabic: 'المهندس يخطط للجسر.' }, { german: 'Der Ingenieur prüft die Statik.', arabic: 'المهندس يفحص الاتزان الإنشائي.' }, { german: 'Der Ingenieur arbeitet im Büro.', arabic: 'المهندس يعمل في المكتب.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Friseur', arabic: 'الحلاق / مصفف الشعر', sentences: [{ german: 'Der Friseur schneidet die Haare.', arabic: 'الحلاق يقص الشعر.' }, { german: 'Der Friseur hat einen Termin.', arabic: 'لدى الحلاق موعد.' }, { german: 'Der Friseur arbeitet sauber.', arabic: 'الحلاق يعمل بنظافة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Monteur', arabic: 'فني التركيب', sentences: [{ german: 'Der Monteur baut die Küche auf.', arabic: 'فني التركيب يركب المطبخ.' }, { german: 'Der Monteur bringt Werkzeug mit.', arabic: 'يحضر العدة معه.' }, { german: 'Der Monteur testet das Gerät.', arabic: 'يجرب الجهاز.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Chauffeur', arabic: 'السائق الخاص', sentences: [{ german: 'Der Chauffeur wartet am Eingang.', arabic: 'السائق ينتظر عند المدخل.' }, { german: 'Der Chauffeur fährt ruhig.', arabic: 'يقود بهدوء.' }, { german: 'Der Wagen ist bereit.', arabic: 'السيارة جاهزة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Amateur', arabic: 'الهاوي', sentences: [{ german: 'Der Amateur spielt aus Freude.', arabic: 'الهاوي يلعب بدافع المتعة.' }, { german: 'Der Amateur trainiert abends.', arabic: 'يتدرب مساءً.' }, { german: 'Der Fortschritt ist sichtbar.', arabic: 'التقدم واضح.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Regisseur', arabic: 'المخرج', sentences: [{ german: 'Der Regisseur dreht eine Szene.', arabic: 'المخرج يصور مشهدًا.' }, { german: 'Der Regisseur gibt Anweisungen.', arabic: 'يعطي تعليمات.' }, { german: 'Der Schnitt folgt später.', arabic: 'المونتاج يأتي لاحقًا.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Redakteur', arabic: 'المحرر', sentences: [{ german: 'Der Redakteur prüft den Text.', arabic: 'المحرر يراجع النص.' }, { german: 'Der Redakteur wählt Überschriften.', arabic: 'يختار العناوين.' }, { german: 'Der Beitrag erscheint heute.', arabic: 'التقرير يُنشر اليوم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Kontrolleur', arabic: 'المراقب / المفتش', sentences: [{ german: 'Der Kontrolleur prüft die Tickets.', arabic: 'المفتش يفحص التذاكر.' }, { german: 'Der Kontrolleur geht durch den Zug.', arabic: 'يمر عبر القطار.' }, { german: 'Der Ablauf ist freundlich.', arabic: 'التعامل ودي.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Masseur', arabic: 'أخصائي التدليك', sentences: [{ german: 'Der Masseur löst Verspannungen.', arabic: 'يفك التشنجات.' }, { german: 'Der Raum ist ruhig.', arabic: 'الغرفة هادئة.' }, { german: 'Der Termin dauert vierzig Minuten.', arabic: 'الجلسة أربعون دقيقة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -eur) — الأشهر واليومي', german: 'der Dekorateur', arabic: 'منسق الديكور', sentences: [{ german: 'Der Dekorateur gestaltet das Fenster.', arabic: 'ينسق واجهة العرض.' }, { german: 'Der Dekorateur wählt Farben.', arabic: 'يختار الألوان.' }, { german: 'Der Raum wirkt einladend.', arabic: 'المكان يبدو جذابًا.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Unternehmer', arabic: 'رائد الأعمال (للمقارنة بدون -eur)', sentences: [{ german: 'Der Gründer startet das Projekt.', arabic: 'المؤسس يبدأ المشروع.' }, { german: 'Der Plan ist klar.', arabic: 'الخطة واضحة.' }, { german: 'Der Markt wächst.', arabic: 'السوق ينمو.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Exporteur', arabic: 'المصدّر', sentences: [{ german: 'Der Exporteur liefert ins Ausland.', arabic: 'المصدّر يشحن للخارج.' }, { german: 'Der Exporteur prüft Zollpapiere.', arabic: 'يفحص أوراق الجمارك.' }, { german: 'Der Versand ist pünktlich.', arabic: 'الشحن في الموعد.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Importeur', arabic: 'المستورد', sentences: [{ german: 'Der Importeur bestellt Waren.', arabic: 'المستورد يطلب بضائع.' }, { german: 'Der Importeur vergleicht Lieferanten.', arabic: 'يقارن الموردين.' }, { german: 'Der Lagerbestand steigt.', arabic: 'المخزون يرتفع.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Spediteur', arabic: 'شركة/وكيل الشحن', sentences: [{ german: 'Der Spediteur organisiert den Transport.', arabic: 'ينظم النقل.' }, { german: 'Der Lkw fährt früh los.', arabic: 'الشاحنة تنطلق مبكرًا.' }, { german: 'Der Termin steht fest.', arabic: 'الموعد مؤكد.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Auktionator', arabic: 'منظم المزاد (للمقارنة)', sentences: [{ german: 'Der Saal ist voll.', arabic: 'القاعة ممتلئة.' }, { german: 'Der Preis steigt.', arabic: 'السعر يرتفع.' }, { german: 'Der Zuschlag erfolgt.', arabic: 'تتم الترسية.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Restaurateur', arabic: 'مرمّم الأعمال الفنية', sentences: [{ german: 'Der Restaurateur reinigt das Bild.', arabic: 'يرمم اللوحة.' }, { german: 'Der Restaurateur arbeitet vorsichtig.', arabic: 'يعمل بحذر شديد.' }, { german: 'Der Rahmen bleibt original.', arabic: 'الإطار يبقى أصليًا.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Graveur', arabic: 'النقّاش / الحفّار', sentences: [{ german: 'Der Graveur graviert den Ring.', arabic: 'ينقش الخاتم.' }, { german: 'Der Graveur prüft die Tiefe.', arabic: 'يفحص العمق.' }, { german: 'Der Auftrag ist fertig.', arabic: 'الطلب جاهز.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Friseurmeister', arabic: 'أستاذ حلاقة (للمقارنة)', sentences: [{ german: 'Der Salon ist gut gebucht.', arabic: 'الصالون محجوز جيدًا.' }, { german: 'Der Schnitt sitzt.', arabic: 'القصة متقنة.' }, { german: 'Der Kunde ist zufrieden.', arabic: 'الزبون راضٍ.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Konfekteur', arabic: 'صانع الملابس الجاهزة', sentences: [{ german: 'Der Betrieb näht Serien.', arabic: 'المصنع يخيط دفعات.' }, { german: 'Der Stoff ist leicht.', arabic: 'القماش خفيف.' }, { german: 'Der Schnitt passt.', arabic: 'المقاس مناسب.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -eur) — أعمال وصناعة وإدارة', german: 'der Dompteur', arabic: 'مروّض الحيوانات', sentences: [{ german: 'Der Dompteur gibt klare Signale.', arabic: 'يعطي إشارات واضحة.' }, { german: 'Der Zirkus beginnt gleich.', arabic: 'العرض يبدأ حالًا.' }, { german: 'Der Applaus ist laut.', arabic: 'التصفيق مرتفع.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Animateur', arabic: 'منشط ترفيهي', sentences: [{ german: 'Der Animateur organisiert Spiele.', arabic: 'ينظم ألعابًا.' }, { german: 'Der Animateur begrüßt Gäste.', arabic: 'يرحب بالضيوف.' }, { german: 'Der Tag ist abwechslungsreich.', arabic: 'اليوم متنوع.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Jongleur', arabic: 'لاعب الخفة بالكرات', sentences: [{ german: 'Der Jongleur wirft drei Bälle.', arabic: 'يقذف ثلاث كرات.' }, { german: 'Der Jongleur hält den Rhythmus.', arabic: 'يحافظ على الإيقاع.' }, { german: 'Der Trick klappt.', arabic: 'الخدعة تنجح.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Souffleur', arabic: 'الملقّن المسرحي', sentences: [{ german: 'Der Souffleur hilft im Notfall.', arabic: 'يساعد عند الحاجة.' }, { german: 'Der Text liegt bereit.', arabic: 'النص جاهز.' }, { german: 'Der Auftritt läuft glatt.', arabic: 'العرض يسير بسلاسة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Coiffeur', arabic: 'مصفف شعر (سويسري/فرنسي)', sentences: [{ german: 'Der Termin ist um vier.', arabic: 'الموعد في الرابعة.' }, { german: 'Der Stil ist modern.', arabic: 'الأسلوب عصري.' }, { german: 'Der Spiegel ist sauber.', arabic: 'المرآة نظيفة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Saboteur', arabic: 'المخرّب', sentences: [{ german: 'Der Saboteur stört den Ablauf.', arabic: 'يعطل سير العمل.' }, { german: 'Der Schaden wird geprüft.', arabic: 'يتم فحص الضرر.' }, { german: 'Der Schutz steigt.', arabic: 'الإجراءات الأمنية تزيد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Deserteur', arabic: 'الفار من الخدمة', sentences: [{ german: 'Der Fall wird aktenkundig.', arabic: 'يتم تسجيل الواقعة.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }, { german: 'Der Prozess läuft.', arabic: 'الإجراء مستمر.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Flaneur', arabic: 'المتجول بهدوء', sentences: [{ german: 'Der Flaneur schlendert durch Gassen.', arabic: 'يتجول بين الأزقة.' }, { german: 'Der Flaneur hat keine Eile.', arabic: 'لا يستعجل.' }, { german: 'Der Abend ist mild.', arabic: 'المساء معتدل.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Connaisseur', arabic: 'الخبير المتذوق', sentences: [{ german: 'Der Connaisseur erkennt Qualität.', arabic: 'يميز الجودة.' }, { german: 'Der Geschmack ist fein.', arabic: 'المذاق رفيع.' }, { german: 'Der Rat ist gefragt.', arabic: 'رأيه مطلوب.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Poseur', arabic: 'المتفاخر / المتصنع', sentences: [{ german: 'Der Poseur sucht Aufmerksamkeit.', arabic: 'يبحث عن الانتباه.' }, { german: 'Der Auftritt wirkt gestellt.', arabic: 'الظهور يبدو متصنعًا.' }, { german: 'Der Saal schmunzelt.', arabic: 'الحضور يبتسم.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -eur) — خدمات وترفيه ومصطلحات', german: 'der Voyeur', arabic: 'المتلصص', sentences: [{ german: 'Der Begriff stammt aus dem Französischen.', arabic: 'المصطلح فرنسي الأصل.' }, { german: 'Der Kontext ist psychologisch.', arabic: 'السياق نفسي.' }, { german: 'Der Artikel erklärt mehr.', arabic: 'المقال يشرح أكثر.' }] }
];

const pureEurWordsData = eurWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('eur')
);

function buildEurSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function EurWordsPage() {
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

  const renderColoredEurWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('eur') && noun.length > 3;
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

      if (lowerCore.endsWith('eur') && core.length > 3) {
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

  const filteredData = pureEurWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -eur)</h1>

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
          const sentences = buildEurSentences(item);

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
                  <div className="german-word">{renderColoredEurWord(item.german)}</div>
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