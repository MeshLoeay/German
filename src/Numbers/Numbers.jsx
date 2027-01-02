import React, { useState, useEffect, useRef } from 'react';

export default function GermanNumbersApp() {
  const [activeTab, setActiveTab] = useState('numbers'); // 'numbers' or 'training'
  const [searchVal, setSearchVal] = useState('');
  const [minRange, setMinRange] = useState('');
  const [maxRange, setMaxRange] = useState('');
  const [showNote, setShowNote] = useState(false); // حالة فتح/إغلاق الملحوظة

  // شريط الاستماع المتتابع للأرقام
  const [listenFrom, setListenFrom] = useState('0');
  const [listenTo, setListenTo] = useState('10');
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);

  // التحكم في سرعة النطق ('normal' = 0.8x, 'fast' = 1.15x, 'veryFast' = 1.5x)
  const [speechSpeed, setSpeechSpeed] = useState('normal');

  const [currentList, setCurrentList] = useState([]);
  const [trainingList, setTrainingList] = useState([]);
  const [checkedAnswers, setCheckedAnswers] = useState(false);

  // مراجع للتحكم في المؤتمرات الصوتية والسلسلة المتتابعة
  const isSpeakingRef = useRef(false);
  const timersRef = useRef([]);

  // بيانات كلمتي رقم وأرقام مع النطق الكامل بالأداة (die Zahl / die Zahlen)
  const numberWordsData = [
    { ar: "رقم", de: "die Zahl", speakDe: "die Zahl" },
    { ar: "أرقام", de: "die Zahlen", speakDe: "die Zahlen" }
  ];

  const getArabicWord = (n) => {
    const arabicWords = {
      0: "صفر", 1: "واحد", 2: "اثنان", 3: "ثلاثة", 4: "أربعة", 5: "خمسة",
      6: "ستة", 7: "سبعة", 8: "ثمانية", 9: "تسعة", 10: "عشرة",
      11: "أحد عشر", 12: "اثنا عشر", 13: "ثلاثة عشر", 14: "أربعة عشر", 15: "خمسة عشر",
      16: "ستة عشر", 17: "سبعة عشر", 18: "ثمانية عشر", 19: "تسعة عشر", 20: "عشرون",
      30: "ثلاثون", 40: "أربعون", 50: "خمسون", 60: "ستون", 70: "سبعون", 80: "ثمانون", 90: "تسعون", 100: "مائة", 1000: "ألف", 1000000: "مليون"
    };
    if (arabicWords[n]) return arabicWords[n];
    return n.toLocaleString('ar-EG');
  };

  const units = ["Null", "Eins", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun"];
  const teens = ["Zehn", "Elf", "Zwölf", "Dreizehn", "Vierzehn", "Fünfzehn", "Sechzehn", "Siebzehn", "Achtzehn", "Neunzehn"];
  const tens = ["", "", "Zwanzig", "Dreißig", "Vierzig", "Fünfzig", "Sechzig", "Siebzig", "Achtzig", "Neunzig"];

  const getDynamicFontSize = (text, baseRem = 1.4, minRem = 0.85) => {
    const len = (text || '').length;
    if (len <= 14) return `${baseRem}rem`;
    const excess = len - 14;
    const nextSize = Math.max(minRem, baseRem - excess * 0.025);
    return `${nextSize.toFixed(2)}rem`;
  };

  const getGermanNumberData = (n) => {
    let deHTML = "";
    let dePure = "";

    if (n === 0) {
      deHTML = "Null"; dePure = "Null";
    } else if (n < 10) {
      deHTML = units[n]; dePure = units[n];
    } else if (n >= 10 && n < 20) {
      deHTML = teens[n - 10]; dePure = teens[n - 10];
    } else if (n < 100) {
      let t = Math.floor(n / 10);
      let u = n % 10;
      if (u === 0) {
        deHTML = tens[t]; dePure = tens[t];
      } else {
        let unitWord = (u === 1) ? "ein" : units[u];
        deHTML = (
          <span>
            {unitWord}<span style={{ color: '#ec4899', fontWeight: '900', margin: '0' }}>und</span>{tens[t].toLowerCase()}
          </span>
        );
        dePure = `${(u === 1) ? "ein" : units[u]}und${tens[t].toLowerCase()}`;
      }
    } else if (n < 1000) {
      let h = Math.floor(n / 100);
      let rem = n % 100;
      let hWord = (h === 1) ? "Hundert" : `${units[h]}hundert`;
      if (rem === 0) {
        deHTML = hWord; dePure = hWord;
      } else {
        let remData = getGermanNumberData(rem);
        deHTML = <>{hWord}{remData.html}</>;
        dePure = `${hWord}${remData.pure}`;
      }
    } else if (n < 1000000) {
      let th = Math.floor(n / 1000);
      let rem = n % 1000;
      let thWord = (th === 1) ? "Tausend" : `${getGermanNumberData(th).pure}tausend`;
      if (rem === 0) {
        deHTML = thWord; dePure = thWord;
      } else {
        let remData = getGermanNumberData(rem);
        deHTML = <>{thWord}{remData.html}</>;
        dePure = `${thWord}${remData.pure}`;
      }
    } else if (n === 1000000) {
      deHTML = "Eine Million"; dePure = "Eine Million";
    } else if (n > 1000000) {
      let mil = Math.floor(n / 1000000);
      let rem = n % 1000000;
      let milWord = `${mil} Million${mil > 1 ? 'en' : ''}`;
      if (rem === 0) {
        deHTML = milWord; dePure = milWord;
      } else {
        let remData = getGermanNumberData(rem);
        deHTML = <>{milWord}{remData.html}</>;
        dePure = `${milWord}${remData.pure}`;
      }
    }
    return { html: deHTML, pure: dePure };
  };

  // دالة لتوليد نطق السن / العمر والسنوات (مع Hundert: Neunzehnhundert...)
  const getAgeOrYearPronunciation = (n) => {
    if (n >= 1100 && n < 2000) {
      let hundreds = Math.floor(n / 100);
      let remainder = n % 100;
      let hundredData = getGermanNumberData(hundreds);
      let remData = getGermanNumberData(remainder);
      let pureWord = `${hundredData.pure}hundert${remainder > 0 ? remData.pure : ''}`;

      return {
        pure: pureWord,
        html: (
          <span style={{ display: 'inline', letterSpacing: '0' }}>
            <span style={{ color: '#f97316', fontWeight: 'bold' }}>{hundredData.pure}</span>
            <span style={{ color: '#ec4899', fontWeight: 'bold' }}>hundert</span>
            {remainder > 0 && <span style={{ color: '#4ade80', fontWeight: 'bold' }}>{remData.pure}</span>}
          </span>
        )
      };
    } else if (n >= 2000 && n <= 2027) {
      let remainder = n % 100;
      let remData = getGermanNumberData(remainder);
      let pureWord = `zweitausend${remainder > 0 ? remData.pure : ''}`;

      return {
        pure: pureWord,
        html: (
          <span style={{ display: 'inline', letterSpacing: '0' }}>
            <span style={{ color: '#f97316', fontWeight: 'bold' }}>zwei</span>
            <span style={{ color: '#4ade80', fontWeight: 'bold' }}>tausend</span>
            {remainder > 0 && <span style={{ color: '#ec4899', fontWeight: 'bold' }}>{remData.pure}</span>}
          </span>
        )
      };
    }
    return null;
  };

  // دالة لتوليد نطق الفلوس والأسعار والمبالغ (بدون Hundert: Neunzehn...)
  const getMoneyPronunciation = (n) => {
    if (n >= 1900 && n < 2000) {
      let remainder = n % 100;
      let remData = getGermanNumberData(remainder);
      let pureWord = `neunzehn${remainder > 0 ? remData.pure : ''}`;

      return {
        pure: pureWord,
        html: (
          <span style={{ display: 'inline', letterSpacing: '0' }}>
            <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>neunzehn</span>
            {remainder > 0 && <span style={{ color: '#4ade80', fontWeight: 'bold' }}>{remData.pure}</span>}
          </span>
        )
      };
    }
    if (n >= 1000 && n < 10000) {
      let left = Math.floor(n / 100);
      let right = n % 100;
      let leftData = getGermanNumberData(left);
      let rightData = getGermanNumberData(right);
      let pureWord = `${leftData.pure}${right > 0 ? rightData.pure : ''}`;

      return {
        pure: pureWord,
        html: (
          <span style={{ display: 'inline', letterSpacing: '0' }}>
            <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{leftData.pure}</span>
            {right > 0 && <span style={{ color: '#4ade80', fontWeight: 'bold' }}>{rightData.pure}</span>}
          </span>
        )
      };
    }
    return null;
  };

  const handleRender = (type) => {
    setSearchVal('');
    let list = [];
    if (type === '0-100') {
      for (let i = 0; i <= 100; i++) {
        list.push({ num: i, ar: getArabicWord(i), userAnswer: '' });
      }
    } else if (type === 'steps') {
      const stepsArr = [
        10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
        200, 300, 400, 500, 600, 700, 800, 900, 1000,
        2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000,
        20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000,
        1000000
      ];
      stepsArr.forEach(s => list.push({ num: s, ar: getArabicWord(s), userAnswer: '' }));
    }
    setCurrentList(list);
  };

  const generateRandomList = (min, max, count = 15) => {
    let numbersSet = new Set();
    while (numbersSet.size < count && numbersSet.size < (max - min + 1)) {
      let randNum = Math.floor(Math.random() * (max - min + 1)) + min;
      numbersSet.add(randNum);
    }
    let list = Array.from(numbersSet).map(num => ({
      num: num,
      ar: getArabicWord(num),
      userAnswer: ''
    }));
    setTrainingList(list);
    setCheckedAnswers(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    handleRender('0-100');
    generateRandomList(0, 100, 15);
  }, []);

  const stopSpeech = () => {
    isSpeakingRef.current = false;
    setIsPlayingSequence(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const getRateValue = () => {
    if (speechSpeed === 'veryFast') return 1.5;
    if (speechSpeed === 'fast') return 1.15;
    return 0.8;
  };

  const speakText = (text, onEndCallback = null) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'de-DE';
        utterance.rate = getRateValue();
        utterance.pitch = 1.0;

        const setBestVoiceAndSpeak = () => {
          const voices = window.speechSynthesis.getVoices();
          const bestVoice = voices.find(v =>
            v.lang.startsWith('de') && (
              v.name.toLowerCase().includes('natural') ||
              v.name.toLowerCase().includes('google') ||
              v.name.toLowerCase().includes('online') ||
              v.name.toLowerCase().includes('premium') ||
              v.name.toLowerCase().includes('enhanced')
            )
          ) || voices.find(v => v.lang.startsWith('de'));

          if (bestVoice) {
            utterance.voice = bestVoice;
          }

          if (onEndCallback) {
            utterance.onend = onEndCallback;
            utterance.onerror = () => {
              setIsPlayingSequence(false);
              isSpeakingRef.current = false;
            };
          }

          window.speechSynthesis.speak(utterance);
        };

        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          setBestVoiceAndSpeak();
        } else {
          window.speechSynthesis.onvoiceschanged = () => {
            setBestVoiceAndSpeak();
          };
        }
      }, 50);
    }
  };

  const playSequence = (fromNum, toNum) => {
    const start = parseInt(fromNum);
    const end = parseInt(toNum);

    if (isNaN(start) || isNaN(end) || start > end || start < 0) {
      alert("برجاء أدخال نطاق أرقام صحيح (مثال: من 0 إلى 10)");
      return;
    }

    if (isPlayingSequence) {
      stopSpeech();
      return;
    }

    stopSpeech();
    setIsPlayingSequence(true);
    isSpeakingRef.current = true;

    if ('speechSynthesis' in window) {
      let delay = 0;
      let stepDelay = 850;
      if (speechSpeed === 'fast') stepDelay = 550;
      if (speechSpeed === 'veryFast') stepDelay = 350;

      for (let i = start; i <= end; i++) {
        const currentNum = i;
        const numData = getGermanNumberData(currentNum);

        const timer = setTimeout(() => {
          if (!isSpeakingRef.current) return;

          const utterance = new SpeechSynthesisUtterance(numData.pure);
          utterance.lang = 'de-DE';
          utterance.rate = getRateValue();
          utterance.pitch = 1.0;

          if (currentNum === end) {
            utterance.onend = () => {
              setIsPlayingSequence(false);
              isSpeakingRef.current = false;
            };
          }

          const voices = window.speechSynthesis.getVoices();
          const bestVoice = voices.find(v =>
            v.lang.startsWith('de') && (
              v.name.toLowerCase().includes('natural') ||
              v.name.toLowerCase().includes('google') ||
              v.name.toLowerCase().includes('online') ||
              v.name.toLowerCase().includes('premium') ||
              v.name.toLowerCase().includes('enhanced')
            )
          ) || voices.find(v => v.lang.startsWith('de'));

          if (bestVoice) {
            utterance.voice = bestVoice;
          }

          window.speechSynthesis.speak(utterance);
        }, delay);

        timersRef.current.push(timer);
        delay += stepDelay;
      }
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchVal(val);
    if (val === '') {
      handleRender('0-100');
      return;
    }
    let n = parseInt(val);
    if (!isNaN(n) && n >= 0) {
      setCurrentList([{ num: n, ar: getArabicWord(n), userAnswer: '' }]);
    }
  };

  const handleCustomRangeSubmit = () => {
    let min = parseInt(minRange);
    let max = parseInt(maxRange);
    if (!isNaN(min) && !isNaN(max) && min <= max) {
      generateRandomList(min, max, 15);
    }
  };

  const handleUserAnswerChange = (index, val) => {
    const updated = [...trainingList];
    updated[index].userAnswer = val;
    setTrainingList(updated);
  };

  const getSpeedLabel = () => {
    if (speechSpeed === 'veryFast') return 'سريع جداً';
    if (speechSpeed === 'fast') return 'سريع';
    return 'عادي';
  };

  return (
    <div style={{
      padding: '30px 20px',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      direction: 'rtl',
      overflowX: 'hidden',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <style>{`
        input[type='number']::-webkit-outer-spin-button,
        input[type='number']::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type='number'] {
          -moz-appearance: textfield;
          appearance: textfield;
        }
      `}</style>

      <h1
        onClick={() => speakText('Die Zahlen')}
        style={{
          textAlign: 'center',
          fontSize: '1.25rem',
          fontWeight: 'bold',
          marginBottom: '25px',
          cursor: 'pointer',
          userSelect: 'none',
          border: '2px solid',
          borderColor: 'inherit',
          borderRadius: '20px 4px',
          padding: '8px 20px',
        }}
      >
        Die Zahlen - الأرقام الألمانية
      </h1>

      {/* الأزرار الأساسية (الأرقام - التدريب فقط) */}
      <div style={{
        display: 'flex',
        gap: '15px',
        width: '100%',
        maxWidth: '450px',
        marginBottom: '30px',
        justifyContent: 'center',
        boxSizing: 'border-box'
      }}>
        <button
          onClick={() => { stopSpeech(); setActiveTab('numbers'); }}
          style={{
            ...buttonStyle,
            opacity: activeTab === 'numbers' ? 1 : 0.6,
            boxShadow: activeTab === 'numbers' ? 'inset 0 0 0 2px currentColor' : 'none'
          }}
        >
          الأرقام
        </button>
        <button
          onClick={() => { stopSpeech(); setActiveTab('training'); }}
          style={{
            ...buttonStyle,
            opacity: activeTab === 'training' ? 1 : 0.6,
            boxShadow: activeTab === 'training' ? 'inset 0 0 0 2px currentColor' : 'none'
          }}
        >
          التدريب
        </button>
      </div>

      {/* محتوى قسم الأرقام */}
      {activeTab === 'numbers' && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box' }}>

          {/* قسم الاستماع لنطاق خاص من الأرقام بالصوت بالتتابع */}
          <div style={{
            width: '100%',
            maxWidth: '450px',
            border: '2px dashed #38bdf8',
            borderRadius: '20px',
            padding: '15px',
            marginBottom: '35px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'rgba(56, 189, 248, 0.05)',
            boxSizing: 'border-box'
          }}>
            <div style={{ fontWeight: 'bold', fontSize: '1rem', textAlign: 'center' }}>
              🎧 اسمع الارقام من الرقم اللى انتا عاوزه للرقم اللى انتا عاوزه
              <br />
              <span style={{ color: "red" }}>السرعات تطبق على الموقع كله</span>
            </div>

            {/* الأزرار الثلاثة لتحديد سرعة النطق جنبًا إلى جنب */}
            <div style={{ display: 'flex', gap: '6px', width: '100%', justifyContent: 'center' }}>
              <button
                onClick={() => setSpeechSpeed('normal')}
                style={{
                  ...buttonStyle,
                  minWidth: 'auto',
                  padding: '6px 8px',
                  fontSize: '0.8rem',
                  backgroundColor: speechSpeed === 'normal' ? '#38bdf8' : 'transparent',
                  color: speechSpeed === 'normal' ? '#000' : 'inherit',
                  borderColor: '#38bdf8'
                }}
              >
                🐢 عادي
              </button>

              <button
                onClick={() => setSpeechSpeed('fast')}
                style={{
                  ...buttonStyle,
                  minWidth: 'auto',
                  padding: '6px 8px',
                  fontSize: '0.8rem',
                  backgroundColor: speechSpeed === 'fast' ? '#38bdf8' : 'transparent',
                  color: speechSpeed === 'fast' ? '#000' : 'inherit',
                  borderColor: '#38bdf8'
                }}
              >
                🚀 سريع
              </button>

              <button
                onClick={() => setSpeechSpeed('veryFast')}
                style={{
                  ...buttonStyle,
                  minWidth: 'auto',
                  padding: '6px 8px',
                  fontSize: '0.8rem',
                  backgroundColor: speechSpeed === 'veryFast' ? '#38bdf8' : 'transparent',
                  color: speechSpeed === 'veryFast' ? '#000' : 'inherit',
                  borderColor: '#38bdf8'
                }}
              >
                ⚡ سريع جداً
              </button>
            </div>

            {/* أزرار سريعة للنطاقات */}
            <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center' }}>
              <button
                onClick={() => { setListenFrom('0'); setListenTo('20'); }}
                style={{ ...buttonStyle, minWidth: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
              >
                من 0 لـ 20
              </button>
              <button
                onClick={() => { setListenFrom('0'); setListenTo('100'); }}
                style={{ ...buttonStyle, minWidth: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
              >
                من 0 لـ 100
              </button>
            </div>

            {/* الإنبوت الأول والثاني لتحديد الرقمين */}
            <div style={{ display: 'flex', gap: '10px', width: '100%', alignItems: 'center', boxSizing: 'border-box' }}>
              <input
                type="number"
                value={listenFrom}
                onChange={(e) => setListenFrom(e.target.value)}
                placeholder="من"
                style={{ ...inputStyle, padding: '8px 10px', fontSize: '0.95rem' }}
              />
              <span>إلى</span>
              <input
                type="number"
                value={listenTo}
                onChange={(e) => setListenTo(e.target.value)}
                placeholder="إلى"
                style={{ ...inputStyle, padding: '8px 10px', fontSize: '0.95rem' }}
              />
            </div>

            {/* زر تشغيل النطق المتتابع */}
            <button
              onClick={() => playSequence(listenFrom, listenTo)}
              style={{
                ...buttonStyle,
                width: '100%',
                backgroundColor: isPlayingSequence ? '#ef4444' : '#38bdf8',
                color: '#fff',
                border: 'none',
                padding: '10px',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
            >
              {isPlayingSequence ? '⏹️ إيقاف النطق' : `🔊 نطق الأرقام (${getSpeedLabel()})`}
            </button>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            width: '100%',
            maxWidth: '450px',
            marginBottom: '40px',
            alignItems: 'center',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => handleRender('0-100')} style={buttonStyle}>
                0 إلى 100
              </button>
              <button onClick={() => handleRender('steps')} style={buttonStyle}>
                العشرات والمئات والآلاف حتى 100 ألف
              </button>
            </div>

            <input
              type="number"
              value={searchVal}
              onChange={handleSearchChange}
              placeholder="اكتب الرقم اللى انتا حابب تعرفه و تسمعه"
              style={{
                ...inputStyle,
                direction: 'ltr',
                textAlign: 'center'
              }}
            />
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '35px',
            width: '100%',
            maxWidth: '420px',
            boxSizing: 'border-box'
          }}>
            {/* عرض كلمتي رقم وأرقام بجانب بعضهما */}
            <div style={{
              width: '100%',
              display: 'flex',
              gap: '12px',
              boxSizing: 'border-box'
            }}>
              {numberWordsData.map((item, index) => (
                <div
                  key={`word-${index}`}
                  onClick={() => speakText(item.speakDe)}
                  style={{
                    flex: 1,
                    border: '2px solid',
                    borderColor: 'inherit',
                    borderRadius: '30px 6px',
                    padding: '16px 10px',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                    backgroundColor: 'transparent',
                    textAlign: 'center',
                    gap: '5px'
                  }}
                  title="اضغط لسماع النطق"
                >
                  <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.ar}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold', direction: 'ltr', color: '#38bdf8' }}>{item.de}</span>
                </div>
              ))}
            </div>

            {/* زر ملحوظة باللون الأخضر تحت كلمتي رقم وأرقام مباشرة */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <button
                onClick={() => setShowNote(!showNote)}
                style={{
                  ...buttonStyle,
                  width: '100%',
                  backgroundColor: '#22c55e',
                  borderColor: '#22c55e',
                  color: '#fff',
                  padding: '10px 15px',
                  fontSize: '1rem'
                }}
              >
                (ملحوظة هامّة حول نطق الأرقام والسنوات والأسعار)
                <br />
                اضغط هنا
              </button>

              {/* الشرح مع الأرقام بالألمانية يظهر فقط عند الضغط على زر الملحوظة */}
              {showNote && (
                <div style={{
                  width: '100%',
                  marginTop: '10px',
                  padding: '15px',
                  borderRadius: '20px 6px',
                  border: '2px dashed #22c55e',
                  backgroundColor: 'rgba(34, 197, 94, 0.05)',
                  fontSize: '0.85rem',
                  lineHeight: '1.6',
                  textAlign: 'right',
                  boxSizing: 'border-box'
                }}>
                  <strong style={{ color: '#22c55e' }}>💡 متى نستخدم كل طريقة والأرقام بالألمانية؟</strong>
                  <ul style={{ paddingRight: '18px', marginTop: '6px', marginBottom: '0' }}>
                    <li>
                      <strong>في الرقم العادي (Standard):</strong> يُقرأ بالطريقة القياسية الحسابية التفصيلية.<br />
                      <span style={{ direction: 'ltr', display: 'inline-block', color: '#38bdf8', fontWeight: 'bold' }}>Tausendneunhundertneunundneunzig (1999)</span>
                    </li>
                    <li style={{ marginTop: '8px' }}>
                      <strong>في حالة السن / العمر والسنوات (Jahre / Alter):</strong> تُقرأ بالمئات المقسمة باستخدام Hundert.<br />
                      <span style={{ direction: 'ltr', display: 'inline-block', color: '#f97316', fontWeight: 'bold' }}>
                        Neunzehn<span style={{ color: '#ec4899', textDecoration: 'underline' }}>hundert</span>neunundneunzig (1999)
                      </span>
                    </li>
                    <li style={{ marginTop: '8px' }}>
                      <strong>في حالة الفلوس والأسعار والمبالغ (Geld / Preise):</strong> تُقرأ باختصار مقسمة لجزأين بدون Hundert.<br />
                      <span style={{ direction: 'ltr', display: 'inline-block', color: '#ec4899', fontWeight: 'bold' }}>Neunzehnneunundneunzig (1999)</span>
                    </li>
                  </ul>
                  <h4 style={{ marginTop: '8px', textAlign: "center", color: "red" }}>اكتب فى خانه معرفه الارقام
                    <br />
                    و هتفهم كلامى
                  </h4>
                </div>
              )}
            </div>

            {currentList.map((item, index) => {
              const gerData = getGermanNumberData(item.num);
              const ageData = getAgeOrYearPronunciation(item.num);
              const moneyData = getMoneyPronunciation(item.num);

              return (
                <div
                  key={index}
                  style={{
                    position: 'relative',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    userSelect: 'none',
                    marginTop: '25px',
                    boxSizing: 'border-box'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '-42px',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    maxWidth: '100%',
                    padding: '0 10px',
                    boxSizing: 'border-box'
                  }}>
                    <span
                      onClick={() => speakText(gerData.pure)}
                      style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        color: '#38bdf8',
                        lineHeight: 1,
                        cursor: 'pointer',
                        textAlign: 'center',
                        wordBreak: 'break-all',
                        overflowWrap: 'break-word',
                        maxWidth: '100%'
                      }}
                      title="اضغط لسماع النطق"
                    >
                      {item.num}
                    </span>

                    <span
                      style={{
                        fontSize: '1.1rem',
                        opacity: 0.9,
                        marginTop: '-2px',
                        pointerEvents: 'none',
                        filter: 'drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.8)) drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.35))'
                      }}
                    >
                      🔊
                    </span>
                  </div>

                  {/* 1. المربع الأول (الرقم العادي) بدون علامة سكرول */}
                  <div
                    onClick={() => speakText(gerData.pure)}
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      width: '100%',
                      boxSizing: 'border-box',
                      border: '2px solid',
                      borderColor: 'inherit',
                      borderRadius: '30px 6px',
                      padding: '20px 20px 15px 20px',
                      marginTop: '15px',
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '15px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      overflow: 'hidden'
                    }}
                  >
                    <span style={{ fontSize: '1.2rem', fontWeight: '600', flexShrink: 0 }}>
                      {item.ar}
                    </span>
                    <span style={{
                      fontSize: getDynamicFontSize(gerData.pure, 1.4, 0.85),
                      fontWeight: 'bold',
                      direction: 'ltr',
                      maxWidth: '100%',
                      wordBreak: 'break-word',
                      overflowWrap: 'anywhere',
                      letterSpacing: '0'
                    }}>
                      {gerData.html}
                    </span>
                  </div>

                  {/* 2. المربع الثاني (في حالة السن / العمر والسنوات - مع Hundert) */}
                  {ageData && (
                    <div style={{ width: '100%', marginTop: '15px', boxSizing: 'border-box' }}>
                      <div style={{
                        fontWeight: 'bold',
                        fontSize: 'calc(0.95rem + 4px)',
                        marginBottom: '6px',
                        textAlign: 'center',
                        backgroundImage: 'linear-gradient(45deg, #4ade80, #f97316)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}>
                        في حالة السن / العمر والسنوات
                        <div style={{
                          fontSize: '0.8rem',
                          fontWeight: 'normal',
                          color: '#ec4899',
                          WebkitTextFillColor: '#ec4899',
                          marginTop: '2px'
                        }}>
                          (طريقة المئات المقسمة باستخدام Hundert)
                        </div>
                      </div>
                      <div
                        onClick={() => speakText(ageData.pure)}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          border: '2px dashed #f97316',
                          borderRadius: '20px 6px',
                          padding: '16px 15px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                          backgroundColor: 'rgba(249, 115, 22, 0.05)',
                          textAlign: 'center',
                          overflow: 'hidden'
                        }}
                        title="اضغط لسماع نطق العمر/السنة"
                      >
                        <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>🔊</span>
                        <div style={{
                          fontSize: getDynamicFontSize(ageData.pure, 1.3, 0.85),
                          fontWeight: 'bold',
                          direction: 'ltr',
                          wordBreak: 'break-word',
                          overflowWrap: 'anywhere',
                          whiteSpace: 'normal',
                          maxWidth: '100%',
                          lineHeight: '1.5'
                        }}>
                          {ageData.html}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 3. المربع الثالث (في حالة الفلوس والأسعار والمبالغ - بدون Hundert) */}
                  {moneyData && (
                    <div style={{ width: '100%', marginTop: '15px', boxSizing: 'border-box' }}>
                      <div style={{
                        fontWeight: 'bold',
                        fontSize: 'calc(0.95rem + 4px)',
                        marginBottom: '6px',
                        textAlign: 'center',
                        color: '#38bdf8'
                      }}>
                        في حالة الفلوس والأسعار والمبالغ
                        <div style={{
                          fontSize: '0.8rem',
                          fontWeight: 'normal',
                          opacity: 0.8,
                          marginTop: '2px'
                        }}>
                          (مقسمة لجزأين بدون Hundert)
                        </div>
                      </div>
                      <div
                        onClick={() => speakText(moneyData.pure)}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          border: '2px dashed #38bdf8',
                          borderRadius: '20px 6px',
                          padding: '16px 15px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                          backgroundColor: 'rgba(56, 189, 248, 0.05)',
                          textAlign: 'center',
                          overflow: 'hidden'
                        }}
                        title="اضغط لسماع نطق المبالغ والفلوس"
                      >
                        <span style={{ fontSize: '1.2rem', opacity: 0.9 }}>🔊</span>
                        <div style={{
                          fontSize: getDynamicFontSize(moneyData.pure, 1.3, 0.85),
                          fontWeight: 'bold',
                          direction: 'ltr',
                          wordBreak: 'break-word',
                          overflowWrap: 'anywhere',
                          whiteSpace: 'normal',
                          maxWidth: '100%',
                          lineHeight: '1.5'
                        }}>
                          {moneyData.html}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* محتوى قسم التدريب */}
      {activeTab === 'training' && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            width: '100%',
            maxWidth: '450px',
            marginBottom: '30px',
            alignItems: 'center',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => generateRandomList(0, 100, 15)} style={buttonStyle}>
                من 0 ل 100
              </button>
              <button onClick={() => generateRandomList(100, 1000, 15)} style={buttonStyle}>
                من 100 ل 1000
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => generateRandomList(1000, 10000, 15)} style={buttonStyle}>
                من 1000 ل 10 تلاف
              </button>
              <button onClick={() => generateRandomList(10000, 100000, 15)} style={buttonStyle}>
                من 10 تلاف ل 100 الف
              </button>
            </div>

            <div style={{ width: '100%', textAlign: 'center', fontWeight: 'bold', marginTop: '10px', fontSize: '0.95rem' }}>
              اكتب انتا عاوز تسمع الارقام من كام ل كام
            </div>

            <div style={{ display: 'flex', gap: '10px', width: '100%', boxSizing: 'border-box' }}>
              <input
                type="number"
                value={minRange}
                onChange={(e) => setMinRange(e.target.value)}
                placeholder="من (مثال: 0)"
                style={inputStyle}
              />
              <input
                type="number"
                value={maxRange}
                onChange={(e) => setMaxRange(e.target.value)}
                placeholder="إلى (مثال: 500)"
                style={inputStyle}
              />
            </div>

            <button
              onClick={handleCustomRangeSubmit}
              style={{ ...buttonStyle, width: '100%' }}
            >
              تطبيق النطاق المخصص
            </button>
          </div>

          <div style={{ width: '100%', maxWidth: '420px', marginBottom: '35px', boxSizing: 'border-box' }}>
            <button
              onClick={() => setCheckedAnswers(true)}
              style={{
                ...buttonStyle,
                width: '100%',
                backgroundColor: '#38bdf8',
                color: '#000',
                border: 'none',
                padding: '14px',
                fontSize: '1.1rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              التاكد من الاجابات
            </button>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '55px',
            width: '100%',
            maxWidth: '420px',
            boxSizing: 'border-box'
          }}>
            {trainingList.map((item, index) => {
              const gerData = getGermanNumberData(item.num);

              let borderColorVal = 'inherit';
              if (checkedAnswers) {
                const cleanUser = item.userAnswer.trim().toLowerCase();
                const cleanCorrect = gerData.pure.trim().toLowerCase();
                borderColorVal = (cleanUser === cleanCorrect) ? '#22c55e' : '#ef4444';
              }

              return (
                <div
                  key={index}
                  style={{
                    position: 'relative',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    userSelect: 'none',
                    marginTop: '20px',
                    boxSizing: 'border-box'
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      fontSize: '3.5rem',
                      fontWeight: '800',
                      top: '-35px',
                      zIndex: 1,
                      color: '#38bdf8',
                      lineHeight: 1,
                      textAlign: 'center',
                      wordBreak: 'break-all',
                      overflowWrap: 'break-word',
                      maxWidth: '100%',
                      padding: '0 10px',
                      boxSizing: 'border-box'
                    }}
                  >
                    {item.num}
                  </div>

                  <div style={{
                    position: 'relative',
                    zIndex: 2,
                    width: '100%',
                    boxSizing: 'border-box',
                    border: '2px solid',
                    borderColor: 'inherit',
                    borderRadius: '30px 6px',
                    padding: '20px 20px 15px 20px',
                    marginTop: '15px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '15px',
                    textAlign: 'center',
                    boxShadow: 'none',
                    overflow: 'hidden'
                  }}>
                    <input
                      type="text"
                      value={item.userAnswer}
                      onChange={(e) => handleUserAnswerChange(index, e.target.value)}
                      placeholder="اكتب الكلمات للتسميع هنا..."
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '10px 12px',
                        fontSize: '1rem',
                        border: '2px solid',
                        borderColor: borderColorVal,
                        borderRadius: '20px 6px',
                        outline: 'none',
                        textAlign: 'center',
                        direction: 'ltr',
                        backgroundColor: 'transparent',
                        color: 'inherit',
                        transition: 'border-color 0.3s ease'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}

const buttonStyle = {
  border: '2px solid',
  borderColor: 'inherit',
  padding: '10px 15px',
  borderRadius: '30px 6px',
  fontSize: '0.95rem',
  fontWeight: 'bold',
  cursor: 'pointer',
  flex: 1,
  minWidth: '130px',
  backgroundColor: 'transparent',
  color: 'inherit',
  boxSizing: 'border-box'
};

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 15px',
  fontSize: '1.1rem',
  border: '2px solid',
  borderColor: 'inherit',
  borderRadius: '30px 6px',
  outline: 'none',
  textAlign: 'center',
  background: 'transparent',
  color: 'inherit',
  overflow: 'hidden'
};