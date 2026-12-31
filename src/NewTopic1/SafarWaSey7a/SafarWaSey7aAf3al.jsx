import React, { useEffect, useRef, useState } from 'react';

// القسم 4: أفعال السفر والرحلات والحجز (Reiseverben) - ترقيم من 1 إلى 32
const travelVerbsSectionData = [
  {
    id: 1,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'reisen',
    arabic: 'يسافر',
    sentences: [
      { german: 'Ich reise gern mit dem Zug.', arabic: 'أحب السفر بالقطار.' },
      { german: 'Wir reisen im Juni nach Italien.', arabic: 'نسافر في يونيو إلى إيطاليا.' }
    ]
  },
  {
    id: 2,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'verreisen',
    arabic: 'يسافر بعيدًا',
    sentences: [
      { german: 'Über Weihnachten verreisen wir zu den Eltern.', arabic: 'في الكريسماس نسافر إلى الأهل.' },
      { german: 'Sie verreist oft für ein paar Tage.', arabic: 'هي تسافر كثيرًا لبضعة أيام.' }
    ]
  },
  {
    id: 3,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'fahren',
    arabic: 'يسافر بوسيلة',
    sentences: [
      { german: 'Morgen fahren wir früh los.', arabic: 'غدًا نتحرك مبكرًا.' },
      { german: 'Fährst du mit dem Bus zum Bahnhof?', arabic: 'هل ستذهب بالباص إلى المحطة؟' }
    ]
  },
  {
    id: 4,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'fliegen',
    arabic: 'يطير / يسافر جوًا',
    sentences: [
      { german: 'Wir fliegen direkt nach Berlin.', arabic: 'نسافر جوًا مباشرة إلى برلين.' },
      { german: 'Wann fliegt dein Flugzeug ab?', arabic: 'متى تقلع طائرتك؟' }
    ]
  },
  {
    id: 5,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'segeln',
    arabic: 'يبحر',
    sentences: [
      { german: 'Im Sommer segeln wir auf dem Meer.', arabic: 'في الصيف نبحر في البحر.' },
      { german: 'Er kann gut segeln.', arabic: 'هو يجيد الإبحار.' }
    ]
  },
  {
    id: 6,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'einsteigen',
    arabic: 'يركب',
    sentences: [
      { german: 'Bitte schnell einsteigen, der Zug fährt ab.', arabic: 'الركوب بسرعة من فضلكم، القطار سيتحرك.' },
      { german: 'Wir steigen vorn in den Bus ein.', arabic: 'نركب الباص من الأمام.' }
    ]
  },
  {
    id: 7,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'aussteigen',
    arabic: 'ينزل',
    sentences: [
      { german: 'An der nächsten Station steigen wir aus.', arabic: 'ننزل في المحطة القادمة.' },
      { german: 'Bitte beim Aussteigen aufpassen.', arabic: 'من فضلكم انتبهوا عند النزول.' }
    ]
  },
  {
    id: 8,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'umsteigen',
    arabic: 'يغيّر المواصلة',
    sentences: [
      { german: 'In Köln müssen wir umsteigen.', arabic: 'في كولونيا يجب أن نغيّر المواصلة.' },
      { german: 'Wie oft muss ich umsteigen?', arabic: 'كم مرة يجب أن أغيّر المواصلة؟' }
    ]
  },
  {
    id: 9,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'abfahren',
    arabic: 'يغادر (بوسيلة)',
    sentences: [
      { german: 'Der Bus fährt pünktlich um acht Uhr ab.', arabic: 'الباص يغادر في موعده الساعة الثامنة.' },
      { german: 'Wann fährt der letzte Zug ab?', arabic: 'متى يغادر آخر قطار؟' }
    ]
  },
  {
    id: 10,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'ankommen',
    arabic: 'يصل',
    sentences: [
      { german: 'Wir kommen um zwanzig Uhr an.', arabic: 'نصل الساعة الثامنة مساءً.' },
      { german: 'Bist du gut im Hotel angekommen?', arabic: 'هل وصلت الفندق بسلام؟' }
    ]
  },
  {
    id: 11,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'abfliegen',
    arabic: 'يقلع',
    sentences: [
      { german: 'Unser Flug fliegt morgen um 6 Uhr ab.', arabic: 'رحلتنا تقلع غدًا الساعة 6 صباحًا.' },
      { german: 'Wegen Nebels fliegt die Maschine später ab.', arabic: 'بسبب الضباب تقلع الطائرة لاحقًا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'landen',
    arabic: 'يهبط',
    sentences: [
      { german: 'Wir landen in einer halben Stunde.', arabic: 'نهبط خلال نصف ساعة.' },
      { german: 'Das Flugzeug ist sicher gelandet.', arabic: 'الطائرة هبطت بأمان.' }
    ]
  },
  {
    id: 13,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'verpassen',
    arabic: 'يفوّت',
    sentences: [
      { german: 'Beeil dich, sonst verpassen wir den Zug!', arabic: 'أسرع وإلا سنفوّت القطار!' },
      { german: 'Ich habe den Anschluss verpasst.', arabic: 'فوّتُ مواصلة الربط.' }
    ]
  },
  {
    id: 14,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'warten',
    arabic: 'ينتظر',
    sentences: [
      { german: 'Wir warten am Ausgang auf dich.', arabic: 'ننتظرك عند المخرج.' },
      { german: 'Wie lange mussten Sie warten?', arabic: 'كم من الوقت اضطررتم للانتظار؟' }
    ]
  },
  {
    id: 15,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'buchen',
    arabic: 'يحجز',
    sentences: [
      { german: 'Ich buche das Zimmer online.', arabic: 'أحجز الغرفة أونلاين.' },
      { german: 'Wir haben den Flug früh gebucht.', arabic: 'حجزنا الرحلة مبكرًا.' }
    ]
  },
  {
    id: 16,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'reservieren',
    arabic: 'يحجز',
    sentences: [
      { german: 'Kann ich einen Platz reservieren?', arabic: 'هل يمكنني حجز مقعد؟' },
      { german: 'Wir reservieren einen Tisch für vier.', arabic: 'نحجز طاولة لأربعة أشخاص.' }
    ]
  },
  {
    id: 17,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'stornieren',
    arabic: 'يلغي الحجز',
    sentences: [
      { german: 'Mussten Sie die Reise stornieren?', arabic: 'هل اضطررتم لإلغاء الرحلة؟' },
      { german: 'Ich kann das Hotel kostenlos stornieren.', arabic: 'يمكنني إلغاء الفندق مجانًا.' }
    ]
  },
  {
    id: 18,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'packen',
    arabic: 'يحزم الحقائب',
    sentences: [
      { german: 'Ich packe jetzt meinen Koffer.', arabic: 'أحزم حقيبتي الآن.' },
      { german: 'Hast du alles gepackt?', arabic: 'هل حزمت كل شيء؟' }
    ]
  },
  {
    id: 19,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'auspacken',
    arabic: 'يفك الشنط',
    sentences: [
      { german: 'Nach der Ankunft packen wir die Koffer aus.', arabic: 'بعد الوصول نفك الحقائب.' },
      { german: 'Ich habe die Sachen schon ausgepackt.', arabic: 'لقد أخرجت الأغراض من الشنطة بالفعل.' }
    ]
  },
  {
    id: 20,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'abholen',
    arabic: 'يستقبل / يأخذ من مكان',
    sentences: [
      { german: 'Mein Freund holt mich am Flughafen ab.', arabic: 'صديقي يستقبلني في المطار.' },
      { german: 'Um wie viel Uhr holst du uns ab?', arabic: 'في أي ساعة ستستقبلنا؟' }
    ]
  },
  {
    id: 21,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'besichtigen',
    arabic: 'يزور معلمًا سياحيًا',
    sentences: [
      { german: 'Heute besichtigen wir die Altstadt.', arabic: 'اليوم نزور المدينة القديمة.' },
      { german: 'Wir möchten das Schloss besichtigen.', arabic: 'نود زيارة القصر.' }
    ]
  },
  {
    id: 22,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'besuchen',
    arabic: 'يزور',
    sentences: [
      { german: 'Im Urlaub besuchen wir Freunde.', arabic: 'في الإجازة نزور أصدقاء.' },
      { german: 'Hast du das Museum schon besucht?', arabic: 'هل زرت المتحف من قبل؟' }
    ]
  },
  {
    id: 23,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'erleben',
    arabic: 'يعيش تجربة',
    sentences: [
      { german: 'Auf dieser Reise erleben wir viel Neues.', arabic: 'في هذه الرحلة نعيش أشياء جديدة كثيرة.' },
      { german: 'Das war ein tolles Erlebnis.', arabic: 'كانت تجربة رائعة.' }
    ]
  },
  {
    id: 24,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'erkunden',
    arabic: 'يستكشف',
    sentences: [
      { german: 'Wir erkunden die Insel zu Fuß.', arabic: 'نستكشف الجزيرة سيرًا على الأقدام.' },
      { german: 'Ich erkunde gern neue Städte.', arabic: 'أحب استكشاف مدن جديدة.' }
    ]
  },
  {
    id: 25,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'entdecken',
    arabic: 'يكتشف',
    sentences: [
      { german: 'Wir haben ein kleines Café entdeckt.', arabic: 'اكتشفنا مقهى صغيرًا.' },
      { german: 'In den Bergen entdeckt man schöne Wege.', arabic: 'في الجبال تكتشف مسارات جميلة.' }
    ]
  },
  {
    id: 26,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'fotografieren',
    arabic: 'يصوّر',
    sentences: [
      { german: 'Darf man hier fotografieren?', arabic: 'هل يُسمح بالتصوير هنا؟' },
      { german: 'Wir fotografieren den Sonnenuntergang.', arabic: 'نصوّر الغروب.' }
    ]
  },
  {
    id: 27,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'zelten',
    arabic: 'يخيّم',
    sentences: [
      { german: 'Wir zelten gern am See.', arabic: 'نحب التخييم عند البحيرة.' },
      { german: 'Im Sommer haben wir im Wald gezeltet.', arabic: 'في الصيف خيّمنا في الغابة.' }
    ]
  },
  {
    id: 28,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'umbuchen',
    arabic: 'يغيّر موعد الحجز',
    sentences: [
      { german: 'Kann ich mein Ticket auf Montag umbuchen?', arabic: 'هل يمكنني تغيير حجز تذكرتي ليوم الاثنين؟' },
      { german: 'Wir mussten den Flug umbuchen.', arabic: 'اضطررنا لتغيير موعد الرحلة.' }
    ]
  },
  {
    id: 29,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'einchecken',
    arabic: 'يسجّل الوصول',
    sentences: [
      { german: 'Wir checken um 14 Uhr im Hotel ein.', arabic: 'نسجّل الوصول في الفندق الساعة 14.' },
      { german: 'Ich habe schon online eingecheckt.', arabic: 'لقد سجلت الوصول أونلاين بالفعل.' }
    ]
  },
  {
    id: 30,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'auschecken',
    arabic: 'يسجّل المغادرة',
    sentences: [
      { german: 'Wir müssen bis elf Uhr auschecken.', arabic: 'يجب أن نسجّل المغادرة حتى الساعة الحادية عشرة.' },
      { german: 'Nach dem Auschecken fahren wir zum Bahnhof.', arabic: 'بعد تسجيل المغادرة نذهب إلى المحطة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'wandern',
    arabic: 'يتنزه سيرًا لمسافات',
    sentences: [
      { german: 'Am Sonntag wandern wir in den Alpen.', arabic: 'يوم الأحد نتنزه سيرًا في جبال الألب.' },
      { german: 'Zum Wandern brauche ich gute Schuhe.', arabic: 'للتنزه أحتاج حذاءً جيدًا.' }
    ]
  },
  {
    id: 32,
    categoryNum: 4,
    categoryTitle: 'أفعال السفر والرحلات والحجز',
    german: 'entspannen',
    arabic: 'يسترخي',
    sentences: [
      { german: 'Am Strand kann ich gut entspannen.', arabic: 'على الشاطئ أستطيع الاسترخاء جيدًا.' },
      { german: 'Im Urlaub wollen wir einfach entspannen.', arabic: 'في الإجازة نريد الاسترخاء فقط.' }
    ]
  }
];

function TravelVerbSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const rowEl = rowRef.current;
    const arabicEl = arabicRef.current;
    const germanEl = germanRef.current;
    if (!rowEl || !arabicEl || !germanEl) return;

    const checkWrap = () => {
      const arabicHeight = arabicEl.offsetHeight;
      const germanHeight = germanEl.offsetHeight;
      const rowWidth = rowEl.clientWidth;
      const arabicWidth = arabicEl.scrollWidth;
      const germanWidth = germanEl.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWrap);
      observer.observe(rowEl);
      observer.observe(arabicEl);
      observer.observe(germanEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [sentence.arabic, sentence.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(sentence.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {sentence.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(sentence.german)}
      </div>
    </div>
  );
}

export default function TravelVerbsSectionPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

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
      const cleanText = text.split('/')[0].trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    const article = parts[0]?.toLowerCase();
    const colorMap = {
      der: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    if (colorMap[article]) {
      return (
        <span>
          <span style={{ color: colorMap[article], fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = travelVerbsSectionData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sentences &&
        item.sentences.some(
          (s) =>
            s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.arabic.includes(searchTerm)
        ))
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
          margin-bottom: 24px;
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
          margin-top: 12px;
          margin-bottom: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sentence-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .sentence-row.is-stacked {
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
          flex-shrink: 0;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex: 1;
        }
        .sentence-row.is-stacked .sentence-arabic {
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          width: 100%;
          text-align: left;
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

      <h1 className="page-title">أفعال السفر والرحلات والحجز (1 - 32)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فعل أو قسم أو جملة..."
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
          const sentences = item.sentences || [];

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
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <TravelVerbSentenceRow
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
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