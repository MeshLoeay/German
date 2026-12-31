import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'marriage-relationships',
    title: 'الارتباط والزواج والحياة المشتركة — Ehe & Partnerschaft',
    questions: [
      {
        id: 1,
        questionGerman: 'Wie habt ihr euch kennengelernt und wann heiratet ihr?',
        questionArabic: 'كيف تعرفتم ومتى تتزوجان؟',
        answers: [
          { german: 'Wir haben uns online kennengelernt.', arabic: 'تعرّفنا على بعضنا عبر الإنترنت.' },
          { german: 'Wir kennen uns seit der Schulzeit.', arabic: 'نعرف بعضنا منذ أيام المدرسة.' },
          { german: 'Wir verloben uns im Sommer.', arabic: 'سنخطب في الصيف.' },
          { german: 'Wir haben 2025 geheiratet.', arabic: 'تزوجنا سنة 2025.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie ist euer Beziehungsstatus und wie plant ihr die Hochzeit?',
        questionArabic: 'ما حالة الارتباط وكيف تخططان للزفاف؟',
        answers: [
          { german: 'Wir sind ein Paar.', arabic: 'نحن شريكان.' },
          { german: 'Ich bin verheiratet.', arabic: 'أنا متزوج.' },
          { german: 'Wir sind seit zehn Jahren zusammen.', arabic: 'نحن معًا منذ عشر سنوات.' },
          { german: 'Wir planen die Hochzeit.', arabic: 'نخطط لحفل الزفاف.' },
          { german: 'Die Hochzeit ist im Juni.', arabic: 'الزفاف في يونيو.' },
          { german: 'Wir feiern unsere Hochzeit in Kairo.', arabic: 'نحتفل بزفافنا في القاهرة.' },
          { german: 'Wir feiern unseren Jahrestag.', arabic: 'نحتفل بعيد زواجنا.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wie teilt ihr den Alltag und das Zusammenleben?',
        questionArabic: 'كيف تتقاسمان الحياة اليومية والسكن؟',
        answers: [
          { german: 'Wir wollen zusammenziehen.', arabic: 'نريد أن نسكن معًا.' },
          { german: 'Meine Frau und ich wohnen zusammen.', arabic: 'زوجتي وأنا نسكن معًا.' },
          { german: 'Wir teilen uns die Hausarbeit.', arabic: 'نتقاسم أعمال البيت.' },
          { german: 'Mein Mann kocht heute.', arabic: 'زوجي يطبخ اليوم.' },
          { german: 'Meine Frau arbeitet bis sechs.', arabic: 'زوجتي تعمل حتى السادسة.' },
          { german: 'Wir machen heute einen Ausflug.', arabic: 'سنقوم اليوم بنزهة.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Wie zeigt man Liebe, Vertrauen und Zuneigung?',
        questionArabic: 'كيف يُظهر الشريكان الحب والثقة والاهتمام؟',
        answers: [
          { german: 'Ich liebe dich.', arabic: 'أنا أحبك.' },
          { german: 'Ich habe mich verliebt.', arabic: 'لقد وقعت في الحب.' },
          { german: 'Sie ist in ihn verliebt.', arabic: 'هي مغرمة به.' },
          { german: 'Er denkt viel an sie.', arabic: 'هو يفكر فيها كثيرًا.' },
          { german: 'Sie schreiben sich jeden Tag.', arabic: 'يكتبان لبعضهما كل يوم.' },
          { german: 'Ich habe ihr Blumen gekauft.', arabic: 'اشتريت لها زهورًا.' },
          { german: 'Vertrauen ist sehr wichtig.', arabic: 'الثقة مهمة جدًا.' },
          { german: 'Wir reden offen miteinander.', arabic: 'نتحدث مع بعضنا بصراحة.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Was passiert bei Streit, Trennung oder Scheidung?',
        questionArabic: 'ماذا يحدث عند الخلاف أو الانفصال أو الطلاق؟',
        answers: [
          { german: 'Die Beziehung ist schwierig.', arabic: 'العلاقة صعبة.' },
          { german: 'Wir streiten uns manchmal.', arabic: 'نتشاجر أحيانًا.' },
          { german: 'Wir vertragen uns wieder.', arabic: 'نتصالح من جديد.' },
          { german: 'Er verlässt sie.', arabic: 'هو يتركها.' },
          { german: 'Wir leben getrennt.', arabic: 'نحن نعيش منفصلين.' },
          { german: 'Sie haben sich letztes Jahr getrennt.', arabic: 'انفصلا في العام الماضي.' },
          { german: 'Sie möchte sich scheiden lassen.', arabic: 'تريد أن تنفصل بالطلاق.' },
          { german: 'Er ist geschieden.', arabic: 'هو مطلق.' },
          { german: 'Sie sucht einen Partner.', arabic: 'هي تبحث عن شريك.' },
          { german: 'Ich bin seit einem Jahr allein.', arabic: 'أنا وحدي منذ سنة.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Welche Rolle spielen gegenseitiger Respekt und gemeinsame Ziele in einer Partnerschaft?',
        questionArabic: 'ما دور الاحترام المتبادل والأهداف المشتركة في العلاقة؟',
        answers: [
          { german: 'Gegenseitiger Respekt ist die Basis jeder Beziehung.', arabic: 'الاحترام المتبادل هو أساس أي علاقة.' },
          { german: 'Wir haben gemeinsame Pläne für die Zukunft.', arabic: 'لدينا خطط مشتركة للمستقبل.' },
          { german: 'Wir unterstützen uns in schwierigen Zeiten.', arabic: 'ندعم بعضنا في الأوقات الصعبة.' }
        ]
      }
    ]
  },
  {
    id: 'friends-visits',
    title: 'الأصدقاء والزيارات والمواعيد — Freunde & Besuche',
    questions: [
      {
        id: 7,
        questionGerman: 'Wie beschreibt man Freundschaft und Bekanntschaft?',
        questionArabic: 'كيف تصف الصداقة والمعرفة؟',
        answers: [
          { german: 'Ich habe viele Freunde.', arabic: 'لدي أصدقاء كثيرون.' },
          { german: 'Wir sind gute Freunde.', arabic: 'نحن أصدقاء جيدون.' },
          { german: 'Sie ist eine gute Freundin.', arabic: 'هي صديقة جيدة.' },
          { german: 'Wir sind seit der Schule befreundet.', arabic: 'نحن أصدقاء منذ المدرسة.' },
          { german: 'Er ist ein netter Mensch.', arabic: 'هو شخص لطيف.' },
          { german: 'Ich kenne ihn gut.', arabic: 'أعرفه جيدًا.' },
          { german: 'Wir haben viel Spaß zusammen.', arabic: 'نستمتع كثيرًا معًا.' },
          { german: 'Er hat mir geholfen.', arabic: 'لقد ساعدني.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Wie lädt man ein, antwortet oder begrüßt Gäste?',
        questionArabic: 'كيف تدعو أو ترد أو ترحب بالضيوف؟',
        answers: [
          { german: 'Sie hat mich eingeladen.', arabic: 'هي دعتني.' },
          { german: 'Danke für die Einladung.', arabic: 'شكرًا على الدعوة.' },
          { german: 'Ich komme gern.', arabic: 'سأجيء بسرور.' },
          { german: 'Leider kann ich nicht kommen.', arabic: 'للأسف لا أستطيع المجيء.' },
          { german: 'Kommst du heute Abend vorbei?', arabic: 'هل ستمر اليوم مساءً؟' },
          { german: 'Ich besuche dich morgen.', arabic: 'سأزورك غدًا.' },
          { german: 'Ich freue mich auf deinen Besuch.', arabic: 'أنا سعيد بزيارتك.' },
          { german: 'Komm rein, bitte!', arabic: 'تفضل بالدخول من فضلك!' },
          { german: 'Setz dich, bitte!', arabic: 'اجلس من فضلك!' },
          { german: 'Möchtest du einen Kaffee?', arabic: 'هل تريد قهوة؟' },
          { german: 'Ich habe Kuchen gebacken.', arabic: 'خبزت كعكة.' },
          { german: 'Bring bitte etwas zu trinken mit.', arabic: 'أحضر معك شيئًا للشرب من فضلك.' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Wann und wo treffen wir uns oder gehen spazieren?',
        questionArabic: 'متى وأين نلتقي أو نتمشى؟',
        answers: [
          { german: 'Wo treffen wir uns?', arabic: 'أين نلتقي؟' },
          { german: 'Wir treffen uns um acht.', arabic: 'نلتقي في الثامنة.' },
          { german: 'Wir sehen uns am Wochenende.', arabic: 'نلتقي في عطلة نهاية الأسبوع.' },
          { german: 'Wir sehen uns später.', arabic: 'نلتقي لاحقًا.' },
          { german: 'Hast du am Samstag Zeit?', arabic: 'هل لديك وقت يوم السبت؟' },
          { german: 'Ich habe leider keine Zeit.', arabic: 'للأسف ليس لدي وقت.' },
          { german: 'Ich habe einen Termin.', arabic: 'لدي موعد.' },
          { german: 'Lass uns spazieren gehen.', arabic: 'لنتمشَ معًا.' },
          { german: 'Kannst du mitkommen?', arabic: 'هل يمكنك أن تأتي معي؟' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Wie verlaufen Treffen, Partys und Anrufe?',
        questionArabic: 'كيف تسير السهرات والمكالمات والرسائل؟',
        answers: [
          { german: 'Wir machen eine Party.', arabic: 'سنقيم حفلة.' },
          { german: 'Kommst du zur Party?', arabic: 'هل ستأتي للحفلة؟' },
          { german: 'Ich lade dich zum Essen ein.', arabic: 'أدعوك للطعام.' },
          { german: 'Es war ein schöner Abend.', arabic: 'كان مساءً جميلًا.' },
          { german: 'Danke für den schönen Abend.', arabic: 'شكرًا على المساء الجميل.' },
          { german: 'Wir bleiben bis Mitternacht.', arabic: 'سنبقى حتى منتصف الليل.' },
          { german: 'Ich muss leider gehen.', arabic: 'يجب أن أذهب للأسف.' },
          { german: 'Er ist zu spät gekommen.', arabic: 'لقد جاء متأخرًا.' },
          { german: 'Er kommt immer zu spät.', arabic: 'هو يأتي دائمًا متأخرًا.' },
          { german: 'Wir haben lange geredet.', arabic: 'تحدثنا طويلًا.' },
          { german: 'Wir telefonieren heute Abend.', arabic: 'سنتكلم في الهاتف هذا المساء.' },
          { german: 'Ich rufe dich später an.', arabic: 'سأتصل بك لاحقًا.' },
          { german: 'Ich habe eine Nachricht geschickt.', arabic: 'أرسلت رسالة.' },
          { german: 'Sie hat mir geschrieben.', arabic: 'هي كتبت لي.' },
          { german: 'Ich habe ihn lange nicht gesehen.', arabic: 'لم أره منذ فترة طويلة.' },
          { german: 'Wir haben uns lange nicht gesehen.', arabic: 'لم نلتقِ منذ فترة طويلة.' },
          { german: 'Er hat sich sehr gefreut.', arabic: 'لقد فرح كثيرًا.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Wie sagst du höflich ab, wenn du kurzfristig keine Zeit hast?',
        questionArabic: 'كيف تعتذر بلباقة إذا لم يكن لديك وقت في اللحظة الأخيرة؟',
        answers: [
          { german: 'Es tut mir leid, ich muss den Termin verschieben.', arabic: 'أنا آسف، يجب أن أؤجل الموعد.' },
          { german: 'Können wir uns stattdessen nächste Woche treffen?', arabic: 'هل يمكننا أن نلتقي بدلًا من ذلك الأسبوع القادم؟' },
          { german: 'Vielen Dank für dein Verständnis.', arabic: 'شكرًا جزيلًا على تفهمك.' }
        ]
      }
    ]
  },
  {
    id: 'family-celebrations',
    title: 'المناسبات والأعياد العائلية — Feiern & Feste',
    questions: [
      {
        id: 12,
        questionGerman: 'Wie gratuliert man zum Geburtstag und zum neuen Jahr?',
        questionArabic: 'كيف نهنئ بعيد الميلاد والعام الجديد؟',
        answers: [
          { german: 'Wir feiern heute Geburtstag.', arabic: 'نحتفل اليوم بعيد ميلاد.' },
          { german: 'Herzlichen Glückwunsch zum Geburtstag!', arabic: 'أطيب التهاني بعيد ميلادك!' },
          { german: 'Ich gratuliere dir zum Geburtstag.', arabic: 'أهنئك بعيد ميلادك.' },
          { german: 'Wie alt wirst du?', arabic: 'كم سيكون عمرك؟' },
          { german: 'Ich werde dreißig.', arabic: 'سأصبح ثلاثين.' },
          { german: 'Frohes neues Jahr!', arabic: 'سنة جديدة سعيدة!' },
          { german: 'Alles Gute für das neue Jahr!', arabic: 'كل التوفيق في العام الجديد.' },
          { german: 'Wir feiern unsere Goldene Hochzeit.', arabic: 'نحتفل بزفافنا الذهبي.' }
        ]
      },
      {
        id: 13,
        questionGerman: 'Wie bereitet man ein Fest mit Gästen, Geschenken und Torte vor?',
        questionArabic: 'كيف نجهز حفلاً بالضيوف والهدايا والتورتة؟',
        answers: [
          { german: 'Wir müssen noch einkaufen.', arabic: 'لا يزال علينا التسوق.' },
          { german: 'Meine Mutter hat alles vorbereitet.', arabic: 'أمي جهزت كل شيء.' },
          { german: 'Wir haben die Wohnung geschmückt.', arabic: 'زينا الشقة.' },
          { german: 'Es gibt viele Gäste.', arabic: 'هناك ضيوف كثيرون.' },
          { german: 'Wir bringen ein Geschenk mit.', arabic: 'سنحضر هدية.' },
          { german: 'Ich habe Blumen mitgebracht.', arabic: 'أحضرت زهورًا.' },
          { german: 'Wir haben eine Torte gekauft.', arabic: 'اشترينا تورتة.' },
          { german: 'Die Torte schmeckt köstlich.', arabic: 'التورتة لذيذة.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Was macht man während der Feier und wie verabschiedet man sich?',
        questionArabic: 'ماذا نفعل أثناء الحفل وكيف نختتمه؟',
        answers: [
          { german: 'Die Feier beginnt um sieben.', arabic: 'الحفل يبدأ في السابعة.' },
          { german: 'Wir machen Musik.', arabic: 'نعزف الموسيقى.' },
          { german: 'Sie singen ein Lied.', arabic: 'هم يغنون أغنية.' },
          { german: 'Wir haben zusammen getanzt.', arabic: 'رقصنا معًا.' },
          { german: 'Er hat eine Rede gehalten.', arabic: 'ألقى كلمة.' },
          { german: 'Wir machen ein Familienfoto.', arabic: 'سنلتقط صورة عائلية.' },
          { german: 'Danke für die schöne Feier.', arabic: 'شكرًا على الحفل الجميل.' },
          { german: 'Das Fest endet um zehn.', arabic: 'الحفل ينتهي في العاشرة.' },
          { german: 'Bis später bei der Party!', arabic: 'إلى لقاء لاحق في الحفلة!' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Welche Geschenke passen zu Geburtstagen, Hochzeiten oder Einladungen?',
        questionArabic: 'ما الهدايا المناسبة لأعياد الميلاد أو الأعراس أو الدعوات؟',
        answers: [
          { german: 'Zum Geburtstag schenke ich gern ein Buch oder einen Gutschein.', arabic: 'في عيد الميلاد أحب أن أهدي كتابًا أو قسيمة شراء.' },
          { german: 'Für eine Einladung zum Essen sind Blumen immer passend.', arabic: 'لدعوة العشاء تكون الزهور مناسبة دائمًا.' },
          { german: 'Ich habe das Geschenk schön eingepackt.', arabic: 'غلّفت الهدية بشكل جميل.' }
        ]
      }
    ]
  },
  {
    id: 'problems-feelings-home',
    title: 'المشاكل المنزلية والمشاعر والتصالح — Probleme, Gefühle & Versöhnung',
    questions: [
      {
        id: 16,
        questionGerman: 'Welche Probleme können zu Hause oder im Alltag entstehen?',
        questionArabic: 'ما المشاكل التي قد تظهر في البيت أو الحياة اليومية؟',
        answers: [
          { german: 'Wir haben ein Problem zu Hause.', arabic: 'لدينا مشكلة في البيت.' },
          { german: 'Wir haben finanzielle Probleme.', arabic: 'لدينا مشاكل مالية.' },
          { german: 'Er hat die Rechnung nicht bezahlt.', arabic: 'لم يدفع الفاتورة.' },
          { german: 'Ich arbeite zu viel.', arabic: 'أنا أعمل كثيرًا جدًا.' },
          { german: 'Er ist oft nicht zu Hause.', arabic: 'هو غالبًا ليس في البيت.' },
          { german: 'Wir müssen die Kinder abholen.', arabic: 'يجب أن نأخذ الأطفال.' }
        ]
      },
      {
        id: 17,
        questionGerman: 'Wie klärt man Streit, Enttäuschung und Missverständnisse?',
        questionArabic: 'كيف نحل الخلاف والعتاب وسوء الفهم؟',
        answers: [
          { german: 'Wir müssen darüber reden.', arabic: 'يجب أن نتحدث عن ذلك.' },
          { german: 'Wir müssen offen darüber sprechen.', arabic: 'يجب أن نتحدث في الأمر بصراحة.' },
          { german: 'Wir können das klären.', arabic: 'يمكننا توضيح ذلك.' },
          { german: 'Er versteht mich nicht.', arabic: 'هو لا يفهمني.' },
          { german: 'Das war nicht meine Absicht.', arabic: 'لم يكن ذلك قصدي.' },
          { german: 'Wir streiten zu viel.', arabic: 'نتشاجر كثيرًا.' },
          { german: 'Er hat mich enttäuscht.', arabic: 'لقد خيّب أملي.' },
          { german: 'Ich kann ihm nicht vertrauen.', arabic: 'لا أستطيع أن أثق به.' },
          { german: 'Wir haben uns auseinandergelebt.', arabic: 'لقد تباعدنا عن بعضنا.' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Wie beruhigt man sich, entschuldigt sich und versöhnt sich?',
        questionArabic: 'كيف نهدئ ونعتذر ونتصالح؟',
        answers: [
          { german: 'Bitte bleib ruhig und hör zu.', arabic: 'من فضلك اهدأ واستمع.' },
          { german: 'Bitte beruhige dich!', arabic: 'من فضلك اهدأ!' },
          { german: 'Ich bin dir nicht böse.', arabic: 'أنا لست غاضبًا منك.' },
          { german: 'Ich habe mich entschuldigt.', arabic: 'لقد اعتذرت.' },
          { german: 'Er hat mir verziehen.', arabic: 'لقد سامحني.' },
          { german: 'Wir haben uns versöhnt.', arabic: 'تصالحنا.' }
        ]
      },
      {
        id: 19,
        questionGerman: 'Was braucht man bei Müdigkeit, Sorgen oder für den Zusammenhalt?',
        questionArabic: 'ماذا نحتاج عند التعب أو القلق وما الذي يقوي العائلة؟',
        answers: [
          { german: 'Ich fühle mich nicht gut.', arabic: 'لا أشعر أنني بخير.' },
          { german: 'Sie macht sich Sorgen.', arabic: 'هي قلقة.' },
          { german: 'Ich brauche einen Rat von dir.', arabic: 'أحتاج نصيحة منك.' },
          { german: 'Ich brauche etwas Ruhe.', arabic: 'أحتاج بعض الهدوء.' },
          { german: 'Ich brauche Zeit für mich.', arabic: 'أحتاج وقتًا لنفسي.' },
          { german: 'Wir brauchen mehr Zeit zusammen.', arabic: 'نحتاج وقتًا أكبر معًا.' },
          { german: 'Ich bin sehr dankbar.', arabic: 'أنا ممتن جدًا.' },
          { german: 'Ich liebe meine Familie sehr.', arabic: 'أحب عائلتي جدًا.' },
          { german: 'Wir halten zusammen.', arabic: 'نحن متماسكون.' },
          { german: 'Alles wird wieder gut.', arabic: 'كل شيء سيعود بخير.' }
        ]
      }
    ]
  }
];

function QuestionRow({ item, renderColoredGermanWord, searchTerm }) {
  const rowRef = useRef(null);
  const arRef = useRef(null);
  const deRef = useRef(null);
  const [stackGerman, setStackGerman] = useState(false);

  useEffect(() => {
    const checkLayout = () => {
      const row = rowRef.current;
      const ar = arRef.current;
      const de = deRef.current;
      if (!row || !ar || !de) return;

      const prevWhiteSpace = de.style.whiteSpace;
      const prevFlexBasis = de.style.flexBasis;
      de.style.whiteSpace = 'nowrap';
      de.style.flexBasis = 'auto';

      const available = row.clientWidth - ar.offsetWidth - 12;
      const needed = de.scrollWidth;

      de.style.whiteSpace = prevWhiteSpace;
      de.style.flexBasis = prevFlexBasis;

      setStackGerman(needed > available || available < 120);
    };

    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, [item.questionArabic, item.questionGerman, searchTerm]);

  return (
    <div
      ref={rowRef}
      className={`question-row ${stackGerman ? 'stacked' : ''}`}
    >
      <div ref={arRef} className="arabic-sentence question-ar">
        {item.questionArabic}
      </div>
      <div ref={deRef} className="german-sentence question-de">
        {renderColoredGermanWord(item.questionGerman)}
      </div>
    </div>
  );
}

export default function SentencesRelationshipsFamily() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openAnswers, setOpenAnswers] = useState({});

  const totalQuestionsCount = categoriesData.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );

  const toggleAnswers = (e, id) => {
    e.stopPropagation();
    setOpenAnswers((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  return (
    <div style={{ padding: '15px 10px 45px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .search-input {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 30px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 20px 18px 26px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .question-row {
          display: flex;
          flex-direction: row;
          direction: rtl;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 12px;
          flex-wrap: nowrap;
        }
        .question-row.stacked {
          flex-wrap: wrap;
          gap: 6px;
        }
        .question-ar {
          flex: 0 0 auto;
          white-space: nowrap;
          text-align: right;
          direction: rtl;
        }
        .question-de {
          flex: 1 1 auto;
          min-width: 0;
          text-align: left;
          direction: ltr;
        }
        .question-row.stacked .question-ar {
          flex: 1 0 100%;
          white-space: normal;
        }
        .question-row.stacked .question-de {
          flex: 1 0 100%;
          text-align: left;
          white-space: normal;
        }
        .answers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px dashed rgba(128, 128, 128, 0.55);
          padding-top: 12px;
        }
        .answer-box {
          border: 1.5px solid rgba(128, 128, 128, 0.65);
          border-radius: 20px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          transition: border-color 0.2s ease;
        }
        .answer-box:hover {
          border-color: #00bfff;
        }
        .german-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          word-break: break-word;
        }
        .toggle-answers-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 20px 6px;
          padding: 5px 18px;
          font-size: 0.85rem;
          font-weight: bold;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .toggle-answers-btn:hover {
          opacity: 0.92;
        }
        .toggle-answers-btn.show {
          background-color: #16a34a;
        }
        .toggle-answers-btn.hide {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">أسئلة وأجوبة: العلاقات والمناسبات والأسرة باللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الأسئلة المتاحة: <span>{totalQuestionsCount}</span> سؤال
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="ابحث في الأسئلة أو الإجابات (عربي / ألماني)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {categoriesData.map((category) => {
        const query = searchTerm.trim().toLowerCase();
        const filteredQuestions = category.questions.filter((item) => {
          if (!query) return true;
          const inQuestion =
            item.questionGerman.toLowerCase().includes(query) ||
            item.questionArabic.includes(searchTerm);
          const inAnswers = item.answers.some(
            (ans) =>
              ans.german.toLowerCase().includes(query) ||
              ans.arabic.includes(searchTerm)
          );
          return inQuestion || inAnswers;
        });

        if (filteredQuestions.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
            <div className="cards-container">
              {filteredQuestions.map((item) => {
                const isOpen = !!openAnswers[item.id];

                return (
                  <div
                    key={item.id}
                    className="vocab-card"
                    onClick={() => speakGerman(item.questionGerman)}
                  >
                    <div className="item-number">{item.id}</div>
                    <div className="audio-icon">🔊</div>

                    <QuestionRow
                      item={item}
                      renderColoredGermanWord={renderColoredGermanWord}
                      searchTerm={searchTerm}
                    />

                    {isOpen && (
                      <div className="answers-list">
                        {item.answers.map((ans, idx) => (
                          <div
                            key={idx}
                            className="answer-box"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakGerman(ans.german);
                            }}
                          >
                            <div className="arabic-sentence">{ans.arabic}</div>
                            <div className="german-sentence">
                              {renderColoredGermanWord(ans.german)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={`toggle-answers-btn ${isOpen ? 'hide' : 'show'}`}
                      onClick={(e) => toggleAnswers(e, item.id)}
                    >
                      {isOpen ? 'إخفاء الإجابات' : 'إظهار الإجابات'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}