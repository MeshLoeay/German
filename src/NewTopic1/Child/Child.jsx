import React, { useState, useEffect, useRef } from 'react';

const kidsAndEducationData = [
  // 1. الطفولة والمراحل العمرية — Kindheit & Altersstufen
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'das Kind',
    pluralWord: 'die Kinder',
    arabic: 'الطفل',
    sentences: [
      { german: 'Das Kind spielt im Garten.', arabic: 'الطفل يلعب في الحديقة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'das Baby',
    pluralWord: 'die Babys',
    arabic: 'الرضيع',
    sentences: [
      { german: 'Das Baby schläft ruhig.', arabic: 'الرضيع ينام بهدوء.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'der Säugling',
    pluralWord: 'die Säuglinge',
    arabic: 'الرضيع',
    sentences: [
      { german: 'Der Säugling braucht viel Pflege.', arabic: 'الرضيع يحتاج إلى رعاية كبيرة.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'das Kleinkind',
    pluralWord: 'die Kleinkinder',
    arabic: 'الطفل الصغير',
    sentences: [
      { german: 'Das Kleinkind lernt gerade laufen.', arabic: 'الطفل الصغير يتعلم المشي الآن.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'der Junge',
    pluralWord: 'die Jungen',
    arabic: 'الولد',
    sentences: [
      { german: 'Der Junge fährt gern Fahrrad.', arabic: 'الولد يحب ركوب الدراجة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'das Mädchen',
    pluralWord: 'die Mädchen',
    arabic: 'البنت',
    sentences: [
      { german: 'Das Mädchen malt ein Bild.', arabic: 'البنت ترسم لوحة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'der Jugendliche',
    pluralWord: 'die Jugendlichen',
    arabic: 'المراهق',
    sentences: [
      { german: 'Viele Jugendliche treiben Sport.', arabic: 'كثير من المراهقين يمارسون الرياضة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'der Teenager',
    pluralWord: 'die Teenager',
    arabic: 'المراهق',
    sentences: [
      { german: 'Der Teenager hört gern Musik.', arabic: 'المراهق يحب سماع الموسيقى.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'der Erwachsene',
    pluralWord: 'die Erwachsenen',
    arabic: 'الراشد',
    sentences: [
      { german: 'Erwachsene tragen Verantwortung.', arabic: 'الراشدون يتحملون المسؤولية.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'الطفولة والمراحل العمرية — Kindheit & Altersstufen',
    german: 'das Neugeborene',
    pluralWord: 'die Neugeborenen',
    arabic: 'المولود الجديد',
    sentences: [
      { german: 'Das Neugeborene ist sehr klein.', arabic: 'المولود الجديد صغير جدًا.' }
    ]
  },

  // 2. الحمل والولادة والرعاية الطبية — Schwangerschaft, Geburt & Pflege
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Schwangerschaft',
    pluralWord: 'die Schwangerschaften',
    arabic: 'الحمل',
    sentences: [
      { german: 'Die Schwangerschaft dauert etwa neun Monate.', arabic: 'الحمل يستمر حوالي تسعة أشهر.' }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Geburt',
    pluralWord: 'die Geburten',
    arabic: 'الولادة',
    sentences: [
      { german: 'Die Geburt verlief ohne Probleme.', arabic: 'الولادة مرت دون مشاكل.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Entbindung',
    pluralWord: 'die Entbindungen',
    arabic: 'الوضع',
    sentences: [
      { german: 'Die Entbindung fand im Krankenhaus statt.', arabic: 'تم الوضع في المستشفى.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Hebamme',
    pluralWord: 'die Hebammen',
    arabic: 'القابلة',
    sentences: [
      { german: 'Die Hebamme hilft der Mutter.', arabic: 'القابلة تساعد الأم.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Windel',
    pluralWord: 'die Windeln',
    arabic: 'الحفاضة',
    sentences: [
      { german: 'Wir wechseln die Windel regelmäßig.', arabic: 'نغيّر الحفاضة بانتظام.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'der Schnuller',
    pluralWord: 'die Schnuller',
    arabic: 'المصاصة',
    sentences: [
      { german: 'Das Baby beruhigt sich mit dem Schnuller.', arabic: 'يهدأ الرضيع بالمصاصة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Flasche',
    pluralWord: 'die Flaschen',
    arabic: 'الرضاعة',
    sentences: [
      { german: 'Das Baby trinkt aus der Flasche.', arabic: 'الرضيع يشرب من الرضاعة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Babynahrung',
    pluralWord: '',
    arabic: 'غذاء الرضيع',
    sentences: [
      { german: 'Babynahrung muss gut kontrolliert werden.', arabic: 'يجب فحص غذاء الرضيع جيدًا.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'der Kinderwagen',
    pluralWord: 'die Kinderwagen',
    arabic: 'عربة الأطفال',
    sentences: [
      { german: 'Wir spazieren mit dem Kinderwagen.', arabic: 'نتنزه بعربة الأطفال.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'der Kinderarzt',
    pluralWord: 'die Kinderärzte',
    arabic: 'طبيب الأطفال',
    sentences: [
      { german: 'Wir haben einen Termin beim Kinderarzt.', arabic: 'لدينا موعد عند طبيب الأطفال.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'الحمل والولادة والرعاية الطبية — Geburt & Pflege',
    german: 'die Impfung',
    pluralWord: 'die Impfungen',
    arabic: 'التطعيم',
    sentences: [
      { german: 'Die Impfung schützt vor Krankheiten.', arabic: 'التطعيم يحمي من الأمراض.' }
    ]
  },

  // 3. النمو والمهارات — Entwicklung & Fähigkeiten
  {
    id: 22,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'die Entwicklung',
    pluralWord: 'die Entwicklungen',
    arabic: 'النمو',
    sentences: [
      { german: 'Die Entwicklung des Kindes ist gut.', arabic: 'نمو الطفل جيد.' }
    ]
  },
  {
    id: 23,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'das Wachstum',
    pluralWord: '',
    arabic: 'النمو',
    sentences: [
      { german: 'Gesundes Essen unterstützt das Wachstum.', arabic: 'الأكل الصحي يدعم النمو.' }
    ]
  },
  {
    id: 24,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'das Krabbeln',
    pluralWord: '',
    arabic: 'الحبو',
    sentences: [
      { german: 'Nach dem Krabbeln kommt das Laufen.', arabic: 'بعد الحبو يأتي المشي.' }
    ]
  },
  {
    id: 25,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'das Laufen',
    pluralWord: '',
    arabic: 'المشي',
    sentences: [
      { german: 'Das Laufen fällt ihm schon leicht.', arabic: 'المشي أصبح سهلًا عليه بالفعل.' }
    ]
  },
  {
    id: 26,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'das Sprechen',
    pluralWord: '',
    arabic: 'الكلام',
    sentences: [
      { german: 'Das Sprechen verbessert sich täglich.', arabic: 'الكلام يتحسن يوميًا.' }
    ]
  },
  {
    id: 27,
    categoryNum: 3,
    categoryTitle: 'النمو والمهارات — Entwicklung & Fähigkeiten',
    german: 'das Spielen',
    pluralWord: '',
    arabic: 'اللعب',
    sentences: [
      { german: 'Beim Spielen lernen Kinder viel.', arabic: 'أثناء اللعب يتعلم الأطفال كثيرًا.' }
    ]
  },

  // 4. الألعاب — Spielzeug
  {
    id: 28,
    categoryNum: 4,
    categoryTitle: 'الألعاب — Spielzeug',
    german: 'das Spielzeug',
    pluralWord: 'die Spielzeuge',
    arabic: 'اللعبة',
    sentences: [
      { german: 'Räum bitte dein Spielzeug auf.', arabic: 'رتّب ألعابك من فضلك.' }
    ]
  },
  {
    id: 29,
    categoryNum: 4,
    categoryTitle: 'الألعاب — Spielzeug',
    german: 'die Puppe',
    pluralWord: 'die Puppen',
    arabic: 'الدمية',
    sentences: [
      { german: 'Sie spielt gern mit ihrer Puppe.', arabic: 'هي تحب اللعب بدميتها.' }
    ]
  },
  {
    id: 30,
    categoryNum: 4,
    categoryTitle: 'الألعاب — Spielzeug',
    german: 'der Teddybär',
    pluralWord: 'die Teddybären',
    arabic: 'دبدوب',
    sentences: [
      { german: 'Der Teddybär liegt im Bett.', arabic: 'الدبدوب موجود في السرير.' }
    ]
  },
  {
    id: 31,
    categoryNum: 4,
    categoryTitle: 'الألعاب — Spielzeug',
    german: 'das Puzzle',
    pluralWord: 'die Puzzles',
    arabic: 'الأحجية المصورة (البازل)',
    sentences: [
      { german: 'Wir machen zusammen ein Puzzle.', arabic: 'نركّب بازل معًا.' }
    ]
  },
  {
    id: 32,
    categoryNum: 4,
    categoryTitle: 'الألعاب — Spielzeug',
    german: 'das Lego',
    pluralWord: '',
    arabic: 'الليغو',
    sentences: [
      { german: 'Er baut ein Haus aus Lego.', arabic: 'هو يبني منزلًا من الليغو.' }
    ]
  },

  // 5. التربية والقيم — Erziehung & Werte
  {
    id: 33,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Erziehung',
    pluralWord: 'die Erziehungen',
    arabic: 'التربية',
    sentences: [
      { german: 'Erziehung braucht Geduld und Liebe.', arabic: 'التربية تحتاج إلى صبر وحب.' }
    ]
  },
  {
    id: 34,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Disziplin',
    pluralWord: 'die Disziplinen',
    arabic: 'الانضباط',
    sentences: [
      { german: 'Disziplin hilft beim Lernen.', arabic: 'الانضباط يساعد في التعلم.' }
    ]
  },
  {
    id: 35,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Belohnung',
    pluralWord: 'die Belohnungen',
    arabic: 'المكافأة',
    sentences: [
      { german: 'Für gute Arbeit gibt es eine Belohnung.', arabic: 'على العمل الجيد توجد مكافأة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Bestrafung',
    pluralWord: 'die Bestrafungen',
    arabic: 'العقاب',
    sentences: [
      { german: 'Eine Bestrafung sollte fair sein.', arabic: 'العقاب يجب أن يكون عادلًا.' }
    ]
  },
  {
    id: 37,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Regel',
    pluralWord: 'die Regeln',
    arabic: 'القاعدة',
    sentences: [
      { german: 'Alle müssen die Regeln beachten.', arabic: 'الجميع يجب أن يلتزم بالقواعد.' }
    ]
  },
  {
    id: 38,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Grenze',
    pluralWord: 'die Grenzen',
    arabic: 'الحد',
    sentences: [
      { german: 'Kinder brauchen klare Grenzen.', arabic: 'الأطفال يحتاجون إلى حدود واضحة.' }
    ]
  },
  {
    id: 39,
    categoryNum: 5,
    categoryTitle: 'التربية والقيم — Erziehung & Werte',
    german: 'die Verantwortung',
    pluralWord: 'die Verantwortungen',
    arabic: 'المسؤولية',
    sentences: [
      { german: 'Sie übernimmt Verantwortung für das Team.', arabic: 'هي تتحمل المسؤولية عن الفريق.' }
    ]
  },

  // 6. المدرسة والأنشطة والعلاقات — Schule, Freizeit & Beziehungen
  {
    id: 40,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'der Kindergarten',
    pluralWord: 'die Kindergärten',
    arabic: 'الروضة',
    sentences: [
      { german: 'Der Kindergarten ist um die Ecke.', arabic: 'الروضة على ناصية الشارع.' }
    ]
  },
  {
    id: 41,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'die Grundschule',
    pluralWord: 'die Grundschulen',
    arabic: 'المدرسة الابتدائية',
    sentences: [
      { german: 'Mit sechs Jahren kommt man in die Grundschule.', arabic: 'في سن السادسة يدخل الطفل المدرسة الابتدائية.' }
    ]
  },
  {
    id: 42,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'die Hausaufgaben',
    pluralWord: '',
    arabic: 'الواجبات',
    sentences: [
      { german: 'Ich mache nachmittags meine Hausaufgaben.', arabic: 'أحل واجباتي بعد الظهر.' }
    ]
  },
  {
    id: 43,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'der Schulranzen',
    pluralWord: 'die Schulranzen',
    arabic: 'حقيبة المدرسة',
    sentences: [
      { german: 'Der Schulranzen ist heute schwer.', arabic: 'حقيبة المدرسة ثقيلة اليوم.' }
    ]
  },
  {
    id: 44,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'das Pausenbrot',
    pluralWord: 'die Pausenbrote',
    arabic: 'ساندويتش الاستراحة',
    sentences: [
      { german: 'Ich habe ein Pausenbrot eingepackt.', arabic: 'وضعت ساندويتش الاستراحة في الحقيبة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'das Zeugnis',
    pluralWord: 'die Zeugnisse',
    arabic: 'الشهادة',
    sentences: [
      { german: 'Das Zeugnis ist sehr gut.', arabic: 'الشهادة ممتازة جدًا.' }
    ]
  },
  {
    id: 46,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'das Verhalten',
    pluralWord: '',
    arabic: 'السلوك',
    sentences: [
      { german: 'Ihr Verhalten war vorbildlich.', arabic: 'سلوكها كان مثاليًا.' }
    ]
  },
  {
    id: 47,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'die Freundschaft',
    pluralWord: 'die Freundschaften',
    arabic: 'الصداقة',
    sentences: [
      { german: 'Eine gute Freundschaft ist wertvoll.', arabic: 'الصداقة الجيدة ثمينة.' }
    ]
  },
  {
    id: 48,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'der Spielplatz',
    pluralWord: 'die Spielplätze',
    arabic: 'الملعب',
    sentences: [
      { german: 'Wir gehen auf den Spielplatz.', arabic: 'نذهب إلى الملعب.' }
    ]
  },
  {
    id: 49,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'die Kinderbetreuung',
    pluralWord: 'die Kinderbetreuungen',
    arabic: 'رعاية الأطفال',
    sentences: [
      { german: 'Die Kinderbetreuung ist gut organisiert.', arabic: 'رعاية الأطفال منظمة جيدًا.' }
    ]
  },
  {
    id: 50,
    categoryNum: 6,
    categoryTitle: 'المدرسة والأنشطة والعلاقات — Schule & Beziehungen',
    german: 'die Adoption',
    pluralWord: 'die Adoptionen',
    arabic: 'التبني',
    sentences: [
      { german: 'Die Adoption wurde offiziell bestätigt.', arabic: 'تم تأكيد التبني رسميًا.' }
    ]
  }
];

function SentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function KinderUndErziehungSentencesPage() {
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
      const cleanText = text
        .replace(/[|/–—]+/g, ', ')
        .replace(/[()]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakCardContent = (item) => {
    const parts = [item.german];
    if (item.pluralWord) parts.push(item.pluralWord);
    speakGerman(parts.join(', '));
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

  const filteredData = kidsAndEducationData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.pluralWord && item.pluralWord.toLowerCase().includes(searchTerm.toLowerCase())) ||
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
          gap: 10px;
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
        .plural-row {
          width: 100%;
          margin-top: 8px;
          padding: 8px 14px;
          border-radius: 30px 6px;
          border: 1px dashed rgba(249, 115, 22, 0.65);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .plural-label {
          font-size: 0.85rem;
          font-weight: 800;
          color: #f97316;
        }
        .plural-value {
          direction: ltr;
          text-align: left;
          font-size: 0.9rem;
          font-weight: 800;
          color: #f97316;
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
      `}
      </style>

      <h1 className="page-title">الطفولة والنمو والألعاب والتربية (1 - 50)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو لعبة أو تربية أو جملة..."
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
                onClick={() => speakCardContent(item)}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">
                    {renderColoredGermanWord(item.german)}
                  </div>
                </div>

                {item.pluralWord && (
                  <div
                    className="plural-row"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGerman(item.pluralWord);
                    }}
                  >
                    <span className="plural-label">الجمع</span>
                    <span className="plural-value">{item.pluralWord}</span>
                  </div>
                )}

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <SentenceRow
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