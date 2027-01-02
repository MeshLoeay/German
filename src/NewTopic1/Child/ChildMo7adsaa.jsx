import React, { useState } from 'react';

const kinderData = [
  {
    id: 1,
    titleAr: 'لعب أطفال',
    lines: [
      { arabic: 'يغتى اصماله اصماله' },
      { arabic: 'هههههههههه' },
      { arabic: 'كوتى توتى بوتى' },
      { arabic: 'اااااغ ههههههه' }
    ]
  },
  {
    id: 2,
    titleAr: 'أسماء الوالدين',
    lines: [
      { arabic: 'امك اسمها اى' },
      { arabic: 'ماما' },
      { arabic: 'و ابوك اسمه اى' },
      { arabic: 'بابا' }
    ]
  },
  {
    id: 3,
    titleAr: 'الأكل',
    lines: [
      { arabic: 'عايز تاكل اى' },
      { arabic: 'ااكل مام' }
    ]
  },
  {
    id: 4,
    titleAr: 'النوم',
    lines: [
      { arabic: 'يلا ننام' },
      { arabic: 'ننام نونه' }
    ]
  },
  {
    id: 5,
    titleAr: 'أصوات الحيوانات',
    lines: [
      { arabic: 'القطه بتقول اى' },
      { arabic: 'هووو' },
      { arabic: 'والكلب بيقول اى' },
      { arabic: 'هاو هاو' }
    ]
  },
  {
    id: 6,
    titleAr: 'أعضاء الجسم',
    lines: [
      { arabic: 'فين مناخيرك' },
      { arabic: 'اهى' },
      { arabic: 'وفين عينك' },
      { arabic: 'اهى' },
      { arabic: 'و فين قلبك' },
      { arabic: 'انت قلبى' }
    ]
  },
  {
    id: 7,
    titleAr: 'الألوان',
    lines: [
      { arabic: 'الكورة لونها اى' },
      { arabic: 'احمر' },
      { arabic: 'والموز لونه اى' },
      { arabic: 'اصفر' }
    ]
  },
  {
    id: 8,
    titleAr: 'اللعب',
    lines: [
      { arabic: 'نلعب استغماية' },
      { arabic: 'اه يلا' },
      { arabic: 'انا مستخبي اهو' },
      { arabic: 'لقيتك هههههه' }
    ]
  },
  {
    id: 9,
    titleAr: 'الميه والعصير',
    lines: [
      { arabic: 'عطشان' },
      { arabic: 'اشرب ميه' },
      { arabic: 'امممم حلوه' }
    ]
  },
  {
    id: 10,
    titleAr: 'باي باي',
    lines: [
      { arabic: 'بابا رايح الشغل' },
      { arabic: 'باي باي' },
      { arabic: 'ابعت بوسة' },
      { arabic: 'موااااه' }
    ]
  },
  {
    id: 11,
    titleAr: 'الخروج',
    lines: [
      { arabic: 'تيجى معانا' },
      { arabic: 'ااكى معاكو' },
      { arabic: 'البس الشبشب' },
      { arabic: 'الببش' }
    ]
  },
  {
    id: 12,
    titleAr: 'اتنين أطفال بيكلموا بعض',
    lines: [
      { arabic: 'اااااااااااغ غا غا غاااااا' },
      { arabic: 'وااااااء' },
      { arabic: 'وااااااااااااء انا كمان' },
      { arabic: 'واااااااااااااااااااااااء اكتر منك' }
    ]
  }
];

export default function KinderDialogePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakArabic = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-EG';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFullConversation = (conv) => {
    const fullText = [conv.titleAr, ...conv.lines.map((line) => line.arabic)].join(' . ');
    speakArabic(fullText);
  };

  const filteredData = kinderData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      String(conv.id).includes(searchTerm) ||
      conv.lines.some((line) => line.arabic.includes(searchTerm))
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box', direction: 'rtl' }}>
      <style>{`
        .page-title { font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { direction: rtl; position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 20px 16px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; color: inherit; background: transparent; box-sizing: border-box; user-select: none; transition: border-color 0.2s ease; margin-bottom: 15px; cursor: pointer; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; font-size: 24px; line-height: 1; }
        .item-number { position: absolute; top: -10px; right: 20px; min-width: 26px; height: 22px; padding: 0 6px; border-radius: 12px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; cursor: pointer; }
        .question-block { width: 100%; display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
        .question-arabic { width: 100%; direction: rtl; text-align: right; font-size: 1.05rem; font-weight: 900; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
        .answers-box { width: 100%; margin-top: 10px; margin-bottom: 6px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 10px; }
        .answer-row { width: 100%; padding: 10px 14px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); background: transparent; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; cursor: pointer; transition: border-color 0.18s ease; }
        .answer-row:hover { border-color: #00bfff; }
        .answer-arabic { width: 100%; direction: rtl; text-align: right; font-size: 0.98rem; font-weight: 800; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
      `}</style>

      <h1 className="page-title">محادثات الأطفال</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة أو رقم..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div key={conv.id} className="vocab-card" onClick={() => speakArabic(conv.titleAr)}>
            <div className="item-number" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              {conv.id}
            </div>
            <div className="top-speaker-badge" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              <span>🔊</span>
            </div>
            <div className="question-block" onClick={(e) => { e.stopPropagation(); speakArabic(conv.titleAr); }}>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>
            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div key={idx} className="answer-row" onClick={(e) => { e.stopPropagation(); speakArabic(line.arabic); }}>
                  <div className="answer-arabic">{line.arabic}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}