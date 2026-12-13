import React, { useState, useRef } from 'react';

// 1. مصفوفة مفردات النص الموسعة (مع إضافة الكلمات الجديدة من القطعة)
const vocabularyData = [
  { id: 1, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'heißen', pronunciation: 'هايسن', arabic: 'يُدعى / يُسمى' },
  { id: 2, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Universität', pronunciation: 'دي أونيفيرزيتيت', arabic: 'الجامعة' },
  { id: 3, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Morgen', pronunciation: 'در مورغن', arabic: 'الصباح' },
  { id: 4, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'aufstehen', pronunciation: 'أوف شتيهن', arabic: 'يستيقظ' },
  { id: 5, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'frühstücken', pronunciation: 'فريوشتوكن', arabic: 'يتناول الفطور' },
  { id: 6, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Brot', pronunciation: 'داس بروت', arabic: 'الخبز' },
  { id: 7, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Käse', pronunciation: 'در كيزه', arabic: 'الجبن' },
  { id: 8, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Ei', pronunciation: 'داس أي', arabic: 'البيضة' },
  { id: 9, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Tasse', pronunciation: 'دي كاسه', arabic: 'الكوب / الفنجان' },
  { id: 10, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Bus', pronunciation: 'در بوس', arabic: 'الحافلة / الأتوبيس' },
  { id: 11, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Nähe', pronunciation: 'دي نيهه', arabic: 'القرب' },
  { id: 12, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Freund', pronunciation: 'در فرويند', arabic: 'الصديق' },
  { id: 13, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Nachmittag', pronunciation: 'در ناخمتاغ', arabic: 'بعد الظهر' },
  { id: 14, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Mittagessen', pronunciation: 'داس ميتاغ إسن', arabic: 'الغداء' },
  { id: 15, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Hausaufgabe', pronunciation: 'دي هاوس أوفغابه', arabic: 'الواجب المنزلي' },
  { id: 16, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Buch', pronunciation: 'داس بوخ', arabic: 'الكتاب' },
  { id: 17, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'spazieren gehen', pronunciation: 'شباتسيرن غيهن', arabic: 'يتمشى' },
  { id: 18, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Kaffee', pronunciation: 'در كافي', arabic: 'القهوة' },
  { id: 19, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Bett', pronunciation: 'داس بيت', arabic: 'السرير' },
  { id: 20, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Alltag', pronunciation: 'در ألت اغ', arabic: 'الروتين اليومي' },
  { id: 21, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'anstrengend', pronunciation: 'أنشترينغند', arabic: 'شاق / مرهق' },
  { id: 22, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'glücklich', pronunciation: 'غلوكليش', arabic: 'سعيد' },
  { id: 23, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Familie', pronunciation: 'دي فاميلي', arabic: 'العائلة' },
  { id: 24, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Abend', pronunciation: 'در آبند', arabic: 'المساء' },
  { id: 25, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Musik', pronunciation: 'دي موزيك', arabic: 'الموسيقى' },
  { id: 26, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Film', pronunciation: 'در فيلم', arabic: 'الفيلم' },
  { id: 27, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Haus', pronunciation: 'داس هاوس', arabic: 'المنزل' },
  { id: 28, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'früh', pronunciation: 'فريش', arabic: 'مبكراً' },
  // الكلمات الجديدة المضافة بناءً على طلبك (مثير للاهتمام وغيرها من القطعة)
  { id: 29, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'interessant', pronunciation: 'إنترسَنت', arabic: 'مثير للاهتمام' },
  { id: 30, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'lesen', pronunciation: 'ليزن', arabic: 'يقرأ' },
  { id: 31, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'weil', pronunciation: 'فايل', arabic: 'لأن' },
  { id: 32, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'manchmal', pronunciation: 'مانشمال', arabic: 'أحياناً' },
  { id: 33, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'zusammen', pronunciation: 'تسوسامن', arabic: 'معاً' },
  { id: 34, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'neu', pronunciation: 'نوي', arabic: 'جديد' }
];

// 2. جمل القطعة مقسّمة إلى جمل صغيرة لسهولة النطق والترجمة الفورية
const textSentences = [
  { id: 1, german: "Ich heiße Maria", arabic: "أنا أُدعى ماريا" },
  { id: 2, german: "und bin 22 Jahre alt.", arabic: "وعمري 22 عاماً." },
  { id: 3, german: "Ich komme aus Ägypten", arabic: "أنا قادمة من مصر" },
  { id: 4, german: "und wohne in Alexandria.", arabic: "وأسكن في الإسكندرية." },
  { id: 5, german: "Ich bin Studentin", arabic: "أنا طالبة" },
  { id: 6, german: "und studiere an der Universität.", arabic: "وأدرس في الجامعة." },
  { id: 7, german: "Ich lerne Deutsch,", arabic: "أتعلم الألمانية،" },
  { id: 8, german: "weil ich die deutsche Sprache sehr interessant finde.", arabic: "لأني أجد اللغة الألمانية ممتعة للغاية." },
  { id: 9, german: "Jeden Morgen stehe ich um sieben Uhr auf.", arabic: "كل صباح أستيقظ في تمام الساعة السابعة." },
  { id: 10, german: "Zuerst wasche ich mich", arabic: "أولاً أغسل وجهي" },
  { id: 11, german: "und frühstücke mit meiner Familie.", arabic: "وأتفطر مع عائلتي." },
  { id: 12, german: "Zum Frühstück esse ich Brot, Käse und Eier", arabic: "على الفطور آكل الخبز والجبن والبيض" },
  { id: 13, german: "und trinke eine Tasse Tee.", arabic: "وأشرب كوباً من الشاي." },
  { id: 14, german: "Danach gehe ich zur Universität.", arabic: "بعد ذلك أذهب إلى الجامعة." },
  { id: 15, german: "Ich fahre mit dem Bus,", arabic: "أذهب بالحافلة،" },
  { id: 16, german: "weil die Universität nicht in der Nähe von meinem Haus ist.", arabic: "لأن الجامعة ليست بالقرب من منزلي." },
  { id: 17, german: "Dort treffe ich meine Freunde", arabic: "هناك أتقابل مع أصدقائي" },
  { id: 18, german: "und wir lernen zusammen.", arabic: "ونذاكر معاً." },
  { id: 19, german: "Am Nachmittag komme ich nach Hause", arabic: "بعد الظهر أعود إلى المنزل" },
  { id: 20, german: "und esse mit meiner Familie zu Mittag.", arabic: "وأتغدى مع عائلتي." },
  { id: 21, german: "Danach mache ich meine Hausaufgaben", arabic: "بعد ذلك أقوم بواجباتي المنزلية" },
  { id: 22, german: "und lerne neue Wörter.", arabic: "وأتعلم كلمات جديدة." },
  { id: 23, german: "Am Abend höre ich Musik,", arabic: "في المساء أستمع إلى الموسيقى،" },
  { id: 24, german: "sehe einen Film oder lese ein Buch.", arabic: "أو أشاهد فيلماً أو أقرأ كتاباً." },
  { id: 25, german: "Manchmal gehe ich mit meinen Freunden spazieren", arabic: "أحياناً أخرج للتمشي مع أصدقائي" },
  { id: 26, german: "oder trinke einen Kaffee.", arabic: "أو أشرب قهوة." },
  { id: 27, german: "Um zehn Uhr gehe ich ins Bett,", arabic: "في الساعة العاشرة أذهب إلى السرير،" },
  { id: 28, german: "weil ich am nächsten Tag früh aufstehen muss.", arabic: "لأني يجب أن أستيقظ مبكراً في اليوم التالي." },
  { id: 29, german: "Ich finde meinen Alltag manchmal anstrengend,", arabic: "أجد روتيني اليومي شاقاً أحياناً،" },
  { id: 30, german: "aber ich bin glücklich.", arabic: "لكني سعيدة." }
];

// 3. أسئلة اختيار من متعدد
const mcqQuestions = [
  {
    id: 1,
    question: 'Wie alt ist Maria?',
    options: ['20 Jahre alt', '22 Jahre alt', '25 Jahre alt'],
    answer: '22 Jahre alt'
  },
  {
    id: 2,
    question: 'Woher kommt Maria?',
    options: ['Aus Deutschland', 'Aus Ägypten', 'Aus Österreich'],
    answer: 'Aus Ägypten'
  },
  {
    id: 3,
    question: 'Wann steht Maria jeden Morgen auf?',
    options: ['Um sechs Uhr', 'Um sieben Uhr', 'Um acht Uhr'],
    answer: 'Um sieben Uhr'
  },
  {
    id: 4,
    question: 'Was trinkt Maria zum Frühstück?',
    options: ['Eine Tasse Kaffee', 'Eine Tasse Tee', 'Ein Glas Milch'],
    answer: 'Eine Tasse Tee'
  },
  {
    id: 5,
    question: 'Wie fährt Maria zur Universität?',
    options: ['Mit dem Taxi', 'Mit dem Auto', 'Mit dem Bus'],
    answer: 'Mit dem Bus'
  },
  {
    id: 6,
    question: 'Wann geht Maria ins Bett?',
    options: ['Um zehn Uhr', 'Um elf Uhr', 'Um zwölf Uhr'],
    answer: 'Um zehn Uhr'
  },
  {
    id: 7,
    question: 'Wo wohnt Maria?',
    options: ['In Kairo', 'In Alexandria', 'In Berlin'],
    answer: 'In Alexandria'
  },
  {
    id: 8,
    question: 'Was macht Maria am Abend?',
    options: ['Sie schläft nur', 'Sie hört Musik, sieht einen Film oder liest ein Buch', 'Sie geht zur Universität'],
    answer: 'Sie hört Musik, sieht einen Film أو liest ein Buch'
  }
];

// 4. أسئلة أكمل الفراغات
const fillInQuestions = [
  { id: 1, textBefore: 'Maria wohnt in ', textAfter: '.', answer: 'Alexandria' },
  { id: 2, textBefore: 'Sie studiert an der ', textAfter: '.', answer: 'Universität' },
  { id: 3, textBefore: 'Zum Frühstück esse sie Brot, Käse und ', textAfter: '.', answer: 'Eier' },
  { id: 4, textBefore: 'In der Universität trifft Maria ihre ', textAfter: '.', answer: 'Freunde' },
  { id: 5, textBefore: 'Am Nachmittag macht sie ihre ', textAfter: '.', answer: 'Hausaufgaben' },
  { id: 6, textBefore: 'Am Abend hört sie ', textAfter: ', sieht einen Film أو liest ein Buch.', answer: 'Musik' },
  { id: 7, textBefore: 'Maria lernt ', textAfter: ', weil sie es interessant findet.', answer: 'Deutsch' },
  { id: 8, textBefore: 'Um zehn Uhr geht Maria ins ', textAfter: '.', answer: 'Bett' }
];

// 5. أسئلة إجابة مفتوحة
const openQuestions = [
  { id: 1, question: 'Warum lernt Maria Deutsch?', modelAnswer: 'weil sie die deutsche Sprache sehr interessant findet' },
  { id: 2, question: 'Mit wem frühstückt Maria am Morgen?', modelAnswer: 'mit ihrer Familie' },
  { id: 3, question: 'Warum fährt Maria mit dem Bus zur Universität?', modelAnswer: 'weil die Universität nicht in der Nähe von ihrem Haus ist' },
  { id: 4, question: 'Was macht Maria am Abend?', modelAnswer: 'sie hört Musik, sieht einen Film أو liest ein Buch / geht mit ihren Freunden spazieren' },
  { id: 5, question: 'Wie findet Maria ihren Alltag?', modelAnswer: 'sie findet ihren Alltag manchmal anstrengend, aber ich bin glücklich' },
  { id: 6, question: 'Was isst Maria zum Frühstück?', modelAnswer: 'sie isst Brot, Käse und Eier' },
  { id: 7, question: 'Was macht Maria am Nachmittag nach der Universität?', modelAnswer: 'sie kommt nach Hause, isst zu Mittag und macht ihre Hausaufgaben' }
];

export default function GermanTextReadingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(null);
  const [speechRate, setSpeechRate] = useState(0.82);
  const timerRef = useRef(null);

  const [selectedMcq, setSelectedMcq] = useState({});
  const [mcqChecked, setMcqChecked] = useState(false);

  const [fillAnswers, setFillAnswers] = useState({});
  const [fillChecked, setFillChecked] = useState(false);

  const [openAnswers, setOpenAnswers] = useState({});
  const [openChecked, setOpenChecked] = useState(false);

  const speakSentence = (text, index) => {
    setActiveSentenceIndex(index);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = speechRate;
      window.speechSynthesis.speak(utterance);
    }

    const wordCount = text.split(' ').length;
    const baseDuration = wordCount * 450;
    const adjustedDuration = Math.max(3000, baseDuration / speechRate);

    timerRef.current = setTimeout(() => {
      setActiveSentenceIndex((prev) => (prev === index ? null : prev));
    }, adjustedDuration);
  };

  const speakVocabulary = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = speechRate;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0) {
      const firstWord = parts[0].toLowerCase();
      let wordColor = 'inherit';

      if (firstWord === 'der') wordColor = '#00bfff';
      else if (firstWord === 'das') wordColor = '#22c55e';
      else if (firstWord === 'die') wordColor = '#ec4899';

      if (wordColor !== 'inherit') {
        return (
          <span>
            <span style={{ color: wordColor, fontWeight: 'bold' }}>{parts[0]}</span> {parts.slice(1).join(' ')}
          </span>
        );
      }
    }
    return germanStr;
  };

  const filteredVocab = vocabularyData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  const calculateMcqScore = () => {
    let score = 0;
    mcqQuestions.forEach((q) => {
      if (selectedMcq[q.id] === q.answer) score += 1;
    });
    return score;
  };

  const calculateFillScore = () => {
    let score = 0;
    fillInQuestions.forEach((q) => {
      const userVal = (fillAnswers[q.id] || '').trim().toLowerCase();
      if (userVal === q.answer.trim().toLowerCase()) score += 1;
    });
    return score;
  };

  const calculateOpenScore = () => {
    let score = 0;
    openQuestions.forEach((q) => {
      if ((openAnswers[q.id] || '').trim().length > 0) score += 1;
    });
    return score;
  };

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: 900;
          margin-bottom: 8px;
          color: inherit;
        }
        .speed-buttons-container {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin: 15px 0 20px 0;
        }
        .speed-btn {
          padding: 8px 16px;
          border-radius: 20px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-weight: bold;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .speed-btn.active {
          background-color: #00bfff;
          color: #ffffff;
          border-color: #00bfff;
        }
        .glowing-instruction {
          text-align: center;
          font-size: 0.95rem;
          font-weight: 800;
          color: #22c55e;
          margin-bottom: 25px;
          text-shadow: 0 0 10px rgba(34, 197, 94, 0.6), 0 0 20px rgba(34, 197, 94, 0.4);
          animation: pulseGlow 2s infinite alternate;
        }
        @keyframes pulseGlow {
          0% {
            opacity: 0.8;
            text-shadow: 0 0 5px rgba(34, 197, 94, 0.4);
          }
          100% {
            opacity: 1;
            text-shadow: 0 0 15px rgba(34, 197, 94, 0.9), 0 0 25px rgba(34, 197, 94, 0.6);
          }
        }
        .section-header {
          text-align: center;
          font-size: 1.2rem;
          font-weight: 900;
          margin: 40px 0 20px 0;
          color: #00bfff;
          border-bottom: 2px dashed #00bfff;
          padding-bottom: 8px;
        }
        .paragraph-container {
          width: 90%;
          max-width: 90%;
          margin: 0 auto 40px auto;
          padding: 24px;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          background: transparent;
          direction: ltr;
          line-height: 3.2;
          font-size: 1.05rem;
          text-align: justify;
          box-sizing: border-box;
        }
        .sentence-wrapper {
          display: inline;
          position: relative;
        }
        .interactive-sentence {
          cursor: pointer;
          padding: 2px 4px;
          border-radius: 4px;
          transition: background-color 0.2s ease, color 0.2s ease;
          display: inline;
        }
        .interactive-sentence:hover {
          background-color: rgba(0, 191, 255, 0.15);
        }
        .interactive-sentence.active {
          background-color: #00bfff !important;
          color: #ffffff !important;
          font-weight: bold;
        }
        /* الترجمة العائمة بتنسيق مطلق (absolute) لضمان عدم تباعد الكلمات الألمانية نهائياً */
        .floating-arabic-translation {
          position: absolute;
          bottom: 115%;
          left: 50%;
          transform: translateX(-50%);
          direction: rtl;
          font-size: 0.85rem;
          color: #ffffff;
          font-weight: 900;
          background-color: #ff3333;
          padding: 3px 12px;
          border-radius: 8px;
          white-space: nowrap;
          z-index: 50;
          box-shadow: 0 4px 10px rgba(0,0,0,0.35);
          pointer-events: none;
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
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 14px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          min-height: 55px;
          direction: ltr;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .sentence-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column-reverse;
          justify-content: center;
          align-items: stretch;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          min-height: 75px;
          gap: 8px;
          direction: ltr;
        }
        .sentence-card:hover {
          border-color: #00bfff;
        }
        .sentence-card .german-word {
          align-self: flex-start;
          text-align: left;
          direction: ltr;
        }
        .sentence-card .arabic-word {
          align-self: flex-end;
          text-align: right;
          direction: rtl;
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
        .pronunciation-wrapper {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          color: #ff3333;
          border: 1px solid #ffffff;
          padding: 2px 14px;
          border-radius: 14px;
          font-size: 0.78rem;
          font-weight: 900;
          z-index: 2;
          white-space: nowrap;
          pointer-events: none;
        }
        .speaker-left {
          position: absolute;
          left: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-130deg);
          font-size: 0.78rem;
          display: inline-block;
        }
        .speaker-right {
          position: absolute;
          right: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-50deg);
          font-size: 0.78rem;
          display: inline-block;
        }
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          direction: rtl;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
        }
        .quiz-container {
          width: 90%;
          max-width: 90%;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
        }
        .check-btn-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }
        .check-btn {
          padding: 10px 24px;
          border-radius: 20px;
          border: none;
          background-color: #00bfff;
          color: #ffffff;
          font-weight: 900;
          cursor: pointer;
          font-size: 0.95rem;
          transition: background-color 0.2s ease;
        }
        .check-btn:hover {
          background-color: #009acd;
        }
        .question-card {
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 16px;
          box-sizing: border-box;
          position: relative;
          width: 100%;
        }
        .question-title {
          font-weight: 900;
          font-size: 1.0rem;
          direction: ltr;
          text-align: left;
          margin-bottom: 12px;
        }
        .options-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          direction: ltr;
        }
        .option-btn {
          padding: 8px 12px;
          border-radius: 12px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          cursor: pointer;
          text-align: left;
          font-weight: 700;
          transition: all 0.2s ease;
        }
        .option-btn.selected {
          background-color: #00bfff;
          color: #ffffff;
          border-color: #00bfff;
        }
        .option-btn.correct {
          background-color: #22c55e !important;
          color: #ffffff !important;
          border-color: #22c55e !important;
        }
        .option-btn.incorrect {
          background-color: #ef4444 !important;
          color: #ffffff !important;
          border-color: #ef4444 !important;
        }
        .fill-input {
          padding: 4px 8px;
          border-radius: 8px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-weight: bold;
          outline: none;
          margin: 0 5px;
          direction: ltr;
        }
        .fill-input.correct {
          border-color: #22c55e !important;
          color: #22c55e !important;
        }
        .fill-input.incorrect {
          border-color: #ef4444 !important;
          color: #ef4444 !important;
        }
        .open-textarea {
          width: 100%;
          min-height: 60px;
          padding: 8px;
          border-radius: 12px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-family: inherit;
          outline: none;
          box-sizing: border-box;
          direction: ltr;
        }
        .open-textarea.correct {
          border-color: #22c55e !important;
          color: #22c55e !important;
        }
        .model-answer {
          margin-top: 8px;
          font-size: 0.85rem;
          color: #22c55e;
          font-weight: bold;
          direction: ltr;
          text-align: left;
        }
        .total-score-box {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 900;
          color: #22c55e;
          padding: 12px;
          border-radius: 12px;
          background: rgba(34, 197, 94, 0.1);
          width: 100%;
          box-sizing: border-box;
        }
      `}</style>

      <h1 className="page-title">
        <h3>حياة ماريا اليومية</h3>
        Marias Alltag
      </h1>

      <h3 style={{ textAlign: "center", color: "#ff00aa", textShadow: "0 0 10px rgba(255, 255, 255, 0.78)" }}>
        شكرا فراو شهد ❤️
        <br />
        على القطعة الجميلة دى
      </h3>

      <div className="speed-buttons-container">
        <button
          className={`speed-btn ${speechRate === 0.82 ? 'active' : ''}`}
          onClick={() => setSpeechRate(0.82)}
        >
          🐢 السرعة الطبيعية
        </button>
        <button
          className={`speed-btn ${speechRate === 0.55 ? 'active' : ''}`}
          onClick={() => setSpeechRate(0.55)}
        >
          🐌 سرعة أبطأ
        </button>
      </div>

      <div className="glowing-instruction">
        اضغط على أى جملة فى القطعه لتسمع النطق
      </div>

      {/* 1. القطعة الطبيعية المتصلة */}
      <div className="paragraph-container">
        {textSentences.map((item, index) => {
          const isActive = activeSentenceIndex === index;
          return (
            <span key={index} className="sentence-wrapper">
              {isActive && (
                <span className="floating-arabic-translation">
                  {item.arabic}
                </span>
              )}
              <span
                className={`interactive-sentence ${isActive ? 'active' : ''}`}
                onClick={() => speakSentence(item.german, index)}
              >
                {item.german}
              </span>{' '}
            </span>
          );
        })}
      </div>

      {/* 2. مفردات النص الموسعة */}
      <h2 className="section-header">مفردات النص</h2>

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
        {filteredVocab.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;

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
                onClick={() => speakVocabulary(item.german)}
              >
                <div className="item-number">{item.id}</div>
                <div className="pronunciation-wrapper">
                  <span className="speaker-left">🔊</span>
                  <span>{item.pronunciation}</span>
                  <span className="speaker-right">🔊</span>
                </div>
                <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                <div className="arabic-word">{item.arabic}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* 3. جمل القطعة (Sätze) */}
      <h2 className="section-header">جمل القطعة (Sätze)</h2>
      <div className="cards-container">
        {textSentences.map((item) => (
          <div
            key={item.id}
            className="sentence-card"
            onClick={() => speakVocabulary(item.german)}
          >
            <div className="item-number">{item.id}</div>
            <div className="german-word" style={{ fontSize: '0.95rem' }}>{item.german}</div>
            <div className="arabic-word" style={{ fontSize: '0.95rem' }}>{item.arabic}</div>
          </div>
        ))}
      </div>

      {/* 4. أسئلة الاختيار من متعدد */}
      <h2 className="section-header">1. اختر الإجابة الصحيحة (Wählen Sie aus)</h2>
      <div className="quiz-container">
        <div className="check-btn-container">
          <button className="check-btn" onClick={() => setMcqChecked(true)}>
            تحقق من الإجابات (Prüfen)
          </button>
          {mcqChecked && (
            <div className="total-score-box">
              النتيجة النهائية للاختيار من متعدد: {calculateMcqScore()} / {mcqQuestions.length}
            </div>
          )}
        </div>

        {mcqQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <div className="question-title">{q.id}. {q.question}</div>
            <div className="options-group">
              {q.options.map((option, optIdx) => {
                let btnClass = selectedMcq[q.id] === option ? 'selected' : '';
                if (mcqChecked) {
                  if (option === q.answer) {
                    btnClass = 'correct';
                  } else if (selectedMcq[q.id] === option) {
                    btnClass = 'incorrect';
                  }
                }
                return (
                  <button
                    key={optIdx}
                    className={`option-btn ${btnClass}`}
                    onClick={() => !mcqChecked && setSelectedMcq({ ...selectedMcq, [q.id]: option })}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 5. أسئلة أكمل الفراغات */}
      <h2 className="section-header">2. أكمل الفراغات (Ergänzen Sie)</h2>
      <div className="quiz-container">
        <div className="check-btn-container">
          <button className="check-btn" onClick={() => setFillChecked(true)}>
            تحقق من الإجابات (Prüfen)
          </button>
          {fillChecked && (
            <div className="total-score-box">
              النتيجة النهائية لأكمل الفراغات: {calculateFillScore()} / {fillInQuestions.length}
            </div>
          )}
        </div>

        {fillInQuestions.map((q) => {
          const userVal = (fillAnswers[q.id] || '').trim().toLowerCase();
          const correctVal = q.answer.trim().toLowerCase();
          const isCorrect = userVal === correctVal;
          let inputClass = '';
          if (fillChecked) {
            inputClass = isCorrect ? 'correct' : 'incorrect';
          }
          return (
            <div key={q.id} className="question-card">
              <div className="question-title" style={{ direction: 'ltr', textAlign: 'left', width: '100%' }}>
                {q.id}. {q.textBefore}
                <input
                  type="text"
                  className={`fill-input ${inputClass}`}
                  value={fillAnswers[q.id] || ''}
                  onChange={(e) => !fillChecked && setFillAnswers({ ...fillAnswers, [q.id]: e.target.value })}
                />
                {q.textAfter}
              </div>
              {fillChecked && !isCorrect && (
                <div className="model-answer">الإجابة الصحيحة: {q.answer}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* 6. أسئلة إجابة مفتوحة */}
      <h2 className="section-header">3. أجب عن الأسئلة التالية (Antworten Sie)</h2>
      <div className="quiz-container">
        <div className="check-btn-container">
          <button className="check-btn" onClick={() => setOpenChecked(true)}>
            تحقق من الإجابات (Prüfen)
          </button>
          {openChecked && (
            <div className="total-score-box">
              النتيجة النهائية للأسئلة المفتوحة: {calculateOpenScore()} / {openQuestions.length}
            </div>
          )}
        </div>

        {openQuestions.map((q) => {
          const hasAnswer = (openAnswers[q.id] || '').trim().length > 0;
          return (
            <div key={q.id} className="question-card">
              <div className="question-title">{q.id}. {q.question}</div>
              <textarea
                className={`open-textarea ${openChecked && hasAnswer ? 'correct' : ''}`}
                placeholder="Schreiben Sie Ihre Antwort hier..."
                value={openAnswers[q.id] || ''}
                onChange={(e) => !openChecked && setOpenAnswers({ ...openAnswers, [q.id]: e.target.value })}
              />
              {openChecked && (
                <div className="model-answer">نموذج الإجابة المقترح: {q.modelAnswer}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}