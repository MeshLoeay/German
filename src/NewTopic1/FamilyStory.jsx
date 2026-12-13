import React, { useState, useRef } from 'react';

// 1. مصفوفة مفردات النص (Meine Familie)
const vocabularyData = [
  { id: 1, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Familie', pronunciation: 'دي فاميلي', arabic: 'العائلة' },
  { id: 2, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'groß', pronunciation: 'غروس', arabic: 'كبير / واسعة' },
  { id: 3, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Person', pronunciation: 'دي بيرزون', arabic: 'شخص' },
  { id: 4, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Vater', pronunciation: 'در فاتر', arabic: 'الأب' },
  { id: 5, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Mutter', pronunciation: 'دي موتر', arabic: 'الأم' },
  { id: 6, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Schwester', pronunciation: 'دي شفيستر', arabic: 'الأخت' },
  { id: 7, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Bruder', pronunciation: 'در برودر', arabic: 'الأخ' },
  { id: 8, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Lehrer', pronunciation: 'در ليرر', arabic: 'المعلم / المدرس' },
  { id: 9, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Hausfrau', pronunciation: 'دي هاوس فراو', arabic: 'ربة منزل' },
  { id: 10, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Studentin', pronunciation: 'دي شتودنتين', arabic: 'طالبة جامعية' },
  { id: 11, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Universität', pronunciation: 'دي أونيفيرزيتيت', arabic: 'الجامعة' },
  { id: 12, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Schule', pronunciation: 'دي شوله', arabic: 'المدرسة' },
  { id: 13, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Freitag', pronunciation: 'در فرايتاغ', arabic: 'يوم الجمعة' },
  { id: 14, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'treffen', pronunciation: 'تريفن', arabic: 'يلتقي / يقابل' },
  { id: 15, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'zusammen', pronunciation: 'تسوسامن', arabic: 'معاً / سوية' },
  { id: 16, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Verwandten', pronunciation: 'دي فيرفانتن', arabic: 'الأقارب' },
  { id: 17, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'kommen', pronunciation: 'كومن', arabic: 'يأتي / يحضر' },
  { id: 18, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Onkel', pronunciation: 'در أونكل', arabic: 'العم / الخال' },
  { id: 19, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'die Tante', pronunciation: 'دي تانته', arabic: 'العمة / الخالة' },
  { id: 20, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'essen', pronunciation: 'إسن', arabic: 'يأكل' },
  { id: 21, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'sprechen', pronunciation: 'شبرشن', arabic: 'يتحدث / يتكلم' },
  { id: 22, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'lachen', pronunciation: 'لاخن', arabic: 'يضحك' },
  { id: 23, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'spielen', pronunciation: 'شبيلن', arabic: 'يلعب' },
  { id: 24, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Kind', pronunciation: 'داس كيند', arabic: 'الطفل (الجمع: die Kinder)' },
  { id: 25, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Ball', pronunciation: 'در بال', arabic: 'الكرة' },
  { id: 26, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'der Spaß', pronunciation: 'در شباس', arabic: 'المرح / المتعة' },
  { id: 27, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'lieben', pronunciation: 'ليبن', arabic: 'يحب' },
  { id: 28, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'das Leben', pronunciation: 'داس ليبن', arabic: 'الحياة' },
  { id: 29, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'schön', pronunciation: 'شوين', arabic: 'جميل' },
  { id: 30, categoryNum: 1, categoryTitle: 'مفردات النص (Wortschatz)', german: 'glücklich', pronunciation: 'غلوكليش', arabic: 'سعيد' }
];

// 2. جمل القطعة مقسّمة إلى جمل صغيرة لسهولة النطق والترجمة الفورية
const textSentences = [
  { id: 1, german: 'Ich habe eine große Familie,', arabic: 'لديّ عائلة كبيرة،' },
  { id: 2, german: 'wir sind fünf Personen:', arabic: 'نحن خمسة أشخاص:' },
  { id: 3, german: 'mein Vater, meine Mutter, meine Schwester, mein Bruder und ich.', arabic: 'أبي وأمي وأختي وأخي وأنا.' },
  { id: 4, german: 'Mein Vater ist Lehrer', arabic: 'أبي معلّم' },
  { id: 5, german: 'und meine Mutter ist Hausfrau.', arabic: 'وأمي ربّة منزل.' },
  { id: 6, german: 'Meine Schwester ist Studentin an der Universität', arabic: 'أختي طالبة في الجامعة' },
  { id: 7, german: 'und mein Bruder geht zur Schule.', arabic: 'وأخي يذهب إلى المدرسة.' },
  { id: 8, german: 'Und am Freitag treffen wir uns alle zusammen,', arabic: 'ويوم الجمعة نلتقي جميعاً معاً،' },
  { id: 9, german: 'und unsere Verwandten kommen auch:', arabic: 'ويأتي أقاربنا أيضاً:' },
  { id: 10, german: 'mein Onkel und meine Tante.', arabic: 'عمّي/خالي وعمّتي/خالتي.' },
  { id: 11, german: 'Wir essen zusammen,', arabic: 'نأكل معاً،' },
  { id: 12, german: 'wir sprechen und wir lachen sehr.', arabic: 'ونتحدث ونضحك كثيراً.' },
  { id: 13, german: 'Ich spiele gern mit den Kindern meines Onkels,', arabic: 'أحب أن ألعب مع أطفال عمّي/خالي،' },
  { id: 14, german: 'wir spielen Ball und wir haben zusammen viel Spaß.', arabic: 'نلعب بالكرة ونستمتع معاً كثيراً.' },
  { id: 15, german: 'Ich liebe meine Familie und meine Verwandten sehr,', arabic: 'أحب عائلتي وأقاربي جداً،' },
  { id: 16, german: 'weil sie mein Leben schön und glücklich machen.', arabic: 'لأنهم يجعلون حياتي جميلة وسعيدة.' }
];

// 3. أسئلة اختيار من متعدد
const mcqQuestions = [
  {
    id: 1,
    question: 'Wie viele Personen sind in der Familie?',
    options: ['Drei Personen', 'Fünf Personen', 'Sieben Personen'],
    answer: 'Fünf Personen'
  },
  {
    id: 2,
    question: 'Was ist der Vater von Beruf?',
    options: ['Arzt', 'Lehrer', 'Ingenieur'],
    answer: 'Lehrer'
  },
  {
    id: 3,
    question: 'Was ist die Mutter?',
    options: ['Hausfrau', 'Lehrerin', 'Schülerin'],
    answer: 'Hausfrau'
  },
  {
    id: 4,
    question: 'Wo studiert die Schwester?',
    options: ['In der Schule', 'An der Universität', 'Im Büro'],
    answer: 'An der Universität'
  },
  {
    id: 5,
    question: 'Wohin geht der Bruder?',
    options: ['Zur Universität', 'Zur Arbeit', 'Zur Schule'],
    answer: 'Zur Schule'
  },
  {
    id: 6,
    question: 'Wann treffen sich alle zusammen und kommen die Verwandten?',
    options: ['Am Montag', 'Am Freitag', 'Am Sonntag'],
    answer: 'Am Freitag'
  },
  {
    id: 7,
    question: 'Was machen sie zusammen am Freitag?',
    options: ['Sie essen, sprechen und lachen sehr', 'Sie schlafen nur', 'Sie lernen Mathematik'],
    answer: 'Sie essen, sprechen und lachen sehr'
  },
  {
    id: 8,
    question: 'Warum liebt das Ich seine Familie und Verwandten sehr?',
    options: ['Weil sie weit weg wohnen', 'Weil sie sein Leben schön und glücklich machen', 'Weil sie jeden Tag arbeiten'],
    answer: 'Weil sie sein Leben schön und glücklich machen'
  }
];

// 4. أسئلة أكمل الفراغات
const fillInQuestions = [
  { id: 1, textBefore: 'Ich habe eine ', textAfter: ' Familie.', answer: 'große' },
  { id: 2, textBefore: 'Mein Vater ist ', textAfter: '.', answer: 'Lehrer' },
  { id: 3, textBefore: 'Meine Mutter ist ', textAfter: '.', answer: 'Hausfrau' },
  { id: 4, textBefore: 'Meine Schwester ist Studentin an der ', textAfter: '.', answer: 'Universität' },
  { id: 5, textBefore: 'Mein Bruder geht zur ', textAfter: '.', answer: 'Schule' },
  { id: 6, textBefore: 'Am ', textAfter: ' treffen wir uns alle zusammen.', answer: 'Freitag' },
  { id: 7, textBefore: 'Die Verwandten sind mein Onkel und meine ', textAfter: '.', answer: 'Tante' },
  { id: 8, textBefore: 'Wir spielen ', textAfter: ' und haben viel Spaß.', answer: 'Ball' }
];

// 5. أسئلة إجابة مفتوحة
const openQuestions = [
  { id: 1, question: 'Wer gehört zur Familie?', modelAnswer: 'Mein Vater, meine Mutter, meine Schwester, mein Bruder und ich.' },
  { id: 2, question: 'Was machen die Schwester und der Bruder?', modelAnswer: 'Die Schwester ist Studentin an der Universität und der Bruder geht zur Schule.' },
  { id: 3, question: 'Welche Verwandten kommen am Freitag?', modelAnswer: 'Der Onkel und die Tante.' },
  { id: 4, question: 'Mit wem spielt das Ich gern und was machen sie?', modelAnswer: 'Mit den Kindern des Onkels; sie spielen Ball und haben zusammen viel Spaß.' },
  { id: 5, question: 'Wie findet das Ich das Leben mit Familie und Verwandten?', modelAnswer: 'Schön und glücklich, weil sie das Leben schön und glücklich machen.' }
];

export default function GermanFamilyReadingPage() {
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
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          min-height: 75px;
          gap: 8px;
        }
        .sentence-card:hover {
          border-color: #00bfff;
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
        <h3>عائلتي</h3>
        Meine Familie
      </h1>

      <h3 style={{ textAlign: 'center', color: '#ff00aa', textShadow: '0 0 10px rgba(255, 255, 255, 0.78)' }}>
        أهلاً بك يا لؤي ❤️
        <br />
        قطعة العائلة والأقارب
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

      {/* 2. مفردات النص */}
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