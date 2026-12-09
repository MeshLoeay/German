import React, { useState } from 'react';

// قائمة البيانات الكاملة للاتجاهات والمسافات والأوزان والأسئلة الشائعة بترتيب تصاعدي يبدأ من 1
const directionsAndWeightsData = [
  // القسم 1: الاتجاهات والمواقع
  { id: 1, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'links', pronunciation: 'لينكس', arabic: 'يسار' },
  { id: 2, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'rechts', pronunciation: 'ريشتس', arabic: 'يمين' },
  { id: 3, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'geradeaus', pronunciation: 'غراده آوس', arabic: 'مباشرة / للأمام' },
  { id: 4, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'oben', pronunciation: 'أوبن', arabic: 'فوق / أعلى' },
  { id: 5, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'unten', pronunciation: 'أونتن', arabic: 'تحت / أسفل' },
  { id: 6, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'vorne', pronunciation: 'فورنه', arabic: 'في الأمام' },
  { id: 7, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'hinten', pronunciation: 'هينتن', arabic: 'في الخلف' },
  { id: 8, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'innen', pronunciation: 'إينن', arabic: 'في الداخل' },
  { id: 9, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'außen', pronunciation: 'آوسن', arabic: 'في الخارج' },
  { id: 10, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'die Mitte', pronunciation: 'دي ميته', arabic: 'المنتصف / الوسط' },
  { id: 11, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'der Norden', pronunciation: 'در نوردن', arabic: 'الشمال' },
  { id: 12, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'der Süden', pronunciation: 'در زودن', arabic: 'الجنوب' },
  { id: 13, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'der Osten', pronunciation: 'در أوستن', arabic: 'الشرق' },
  { id: 14, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'der Westen', pronunciation: 'در فيستن', arabic: 'الغرب' },
  { id: 15, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'die Richtung', pronunciation: 'دي ريشتونغ', arabic: 'الاتجاه' },
  { id: 16, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'die Ecke', pronunciation: 'دي إكه', arabic: 'الزاوية / الركن' },
  { id: 17, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'die Kreuzung', pronunciation: 'دي كرويتسونغ', arabic: 'التقاطع' },
  { id: 18, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'zurück', pronunciation: 'تسوروك', arabic: 'للخلف / عودة' },
  { id: 19, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'neben', pronunciation: 'نيبن', arabic: 'بجانب' },
  { id: 20, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'zwischen', pronunciation: 'تسفيشن', arabic: 'بين' },
  { id: 21, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'über', pronunciation: 'أوبر', arabic: 'فوق / عبر' },
  { id: 22, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'unter', pronunciation: 'أونتر', arabic: 'تحت' },
  { id: 23, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'vor', pronunciation: 'فور', arabic: 'أمام' },
  { id: 24, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'hinter', pronunciation: 'هينتر', arabic: 'خلف' },
  { id: 25, categoryNum: 1, categoryTitle: 'الاتجاهات والمواقع', german: 'auf', pronunciation: 'آوف', arabic: 'على' },

  // القسم 2: الأوزان والكميات
  { id: 26, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'das Gewicht', pronunciation: 'داس غيفيشت', arabic: 'الوزن' },
  { id: 27, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'schwer', pronunciation: 'شفير', arabic: 'ثقيل' },
  { id: 28, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'leicht', pronunciation: 'لايشت', arabic: 'خفيف' },
  { id: 29, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'das Gramm', pronunciation: 'داس غرام', arabic: 'الجرام' },
  { id: 30, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'das Kilogramm', pronunciation: 'داس كيلوغرام', arabic: 'الكيلوجرام' },
  { id: 31, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'ein Kilo', pronunciation: 'آين كيلو', arabic: 'كيلو' },
  { id: 32, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'ein Viertelkilogramm', pronunciation: 'آين فيرتل كيلوغرام', arabic: 'ربع كيلو (250 جم)' },
  { id: 33, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'ein halbes Kilogramm', pronunciation: 'آين هالبس كيلوغرام', arabic: 'نص كيلو (500 جم)' },
  { id: 34, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'dreiviertel Kilogramm', pronunciation: 'دراي فيرتل كيلوغرام', arabic: 'كيلو إلا ربع (750 جم)' },
  { id: 35, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'die Tonne', pronunciation: 'دي تونه', arabic: 'الطن' },
  { id: 36, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'das Pfund', pronunciation: 'داس بفوند', arabic: 'الرطل (نصف كيلو)' },
  { id: 37, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'ein halbes Pfund', pronunciation: 'آين هالبس بفوند', arabic: 'ربع كيلو (نصف بفوند)' },
  { id: 38, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'die Waage', pronunciation: 'دي فاغه', arabic: 'الميزان' },
  { id: 39, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'wiegen', pronunciation: 'فيغن', arabic: 'يزن' },
  { id: 40, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'die Menge', pronunciation: 'دي مينغه', arabic: 'الكمية / المقدار' },
  { id: 41, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'der Liter', pronunciation: 'در ليتر', arabic: 'اللتر' },
  { id: 42, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'das Stück', pronunciation: 'داس شتوك', arabic: 'القطعة / الحبة' },
  { id: 43, categoryNum: 2, categoryTitle: 'الأوزان والكميات', german: 'die Packung', pronunciation: 'دي باكونغ', arabic: 'العبوة / العلبة' },

  // القسم 3: المسافات والأطوال
  { id: 44, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'der Meter', pronunciation: 'در ميتر', arabic: 'المتر' },
  { id: 45, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'der Kilometer', pronunciation: 'در كيلوميتر', arabic: 'الكيلومتر' },
  { id: 46, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'der Zentimeter', pronunciation: 'در تسينتيميتر', arabic: 'السنتيمتر' },
  { id: 47, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'weit', pronunciation: 'فايت', arabic: 'بعيد' },
  { id: 48, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'nah', pronunciation: 'ناه', arabic: 'قريب' },
  { id: 49, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'die Entfernung', pronunciation: 'دي إنتفيرنونغ', arabic: 'المسافة' },
  { id: 50, categoryNum: 3, categoryTitle: 'المسافات والأطوال', german: 'die Länge', pronunciation: 'دي لينغه', arabic: 'الطول' },

  // القسم 4: الأسئلة الشائعة
  { id: 51, categoryNum: 4, categoryTitle: 'الأسئلة الشائعة', german: 'Wie viel wiegt das?', pronunciation: 'في فيل فيغت داس', arabic: 'كم يزن هذا؟' },
  { id: 52, categoryNum: 4, categoryTitle: 'الأسئلة الشائعة', german: 'Wie komme ich zum Bahnhof?', pronunciation: 'في كومه إش تسوم بانهوف', arabic: 'كيف أصل إلى محطة القطار؟' },
  { id: 53, categoryNum: 4, categoryTitle: 'الأسئلة الشائعة', german: 'Wo ist hier die Apotheke?', pronunciation: 'فو إيست هير دي أبوتيكه', arabic: 'أين الصيدلية هنا؟' },
  { id: 54, categoryNum: 4, categoryTitle: 'الأسئلة الشائعة', german: 'Wie weit ist es bis dorthin?', pronunciation: 'في فايت إيست إس بيس دورتهين', arabic: 'كم يبعد المكان إلى هناك؟' },
  { id: 55, categoryNum: 4, categoryTitle: 'الأسئلة الشائعة', german: 'Ich hätte gerne ein halbes Kilo.', pronunciation: 'إش هيته غيرنه آين هالبس كيلو', arabic: 'أريد نصف كيلو من فضلك.' }
];

export default function GermanDirectionsWeightsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // دالة تشغيل الصوت عبر متصفح الويب
  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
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

  const filteredData = directionsAndWeightsData.filter(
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
          padding: 14px 16px 14px 16px;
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
          min-height: 55px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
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
          font-size: 1.1rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
      `}</style>

      <h1 className="page-title">الاتجاهات والأوزان</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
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
                onClick={() => speakGerman(item.german)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* شريط النطق */}
                <div className="pronunciation-wrapper">
                  <span className="speaker-left">🔊</span>
                  <span>{item.pronunciation}</span>
                  <span className="speaker-right">🔊</span>
                </div>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}