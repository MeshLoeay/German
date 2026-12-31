import React, { useState } from 'react';

const expressionsData = [
  // 1. التحيات والعبارات اليومية الأساسية
  { id: 1, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Guten Morgen", arabic: "صباح الخير" },
  { id: 2, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Wie geht’s?", arabic: "كيف حالك؟" },
  { id: 3, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Mir geht’s gut", arabic: "أنا بخير" },
  { id: 4, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Dankeschön", arabic: "شكراً جزيلاً" },
  { id: 5, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Kein Problem", arabic: "لا مشكلة" },
  { id: 6, categoryNum: "1", categoryTitle: "التحيات والتواصل اليومي", german: "Alles klar", arabic: "كل شيء تمام / حسناً" },

  // 2. التعبير عن الحالات والمشاعر
  { id: 7, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Ich weiß nicht", arabic: "لا أعرف" },
  { id: 8, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Kein Stress", arabic: "لا داعي للقلق / بدون توتر" },
  { id: 9, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Kein Geld", arabic: "لا يوجد مال" },
  { id: 10, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Ich habe Hunger", arabic: "أنا جائع" },
  { id: 11, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Ich habe Durst", arabic: "أنا عطشان" },
  { id: 12, categoryNum: "2", categoryTitle: "التعبير عن الحالات والمشاعر", german: "Ich bin müde", arabic: "أنا متعب" },

  // 3. الفهم والأسئلة والتنقل
  { id: 13, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Ich bin glücklich", arabic: "أنا سعيد" },
  { id: 14, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Ich verstehe", arabic: "أنا أفهم" },
  { id: 15, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Ich verstehe nicht", arabic: "أنا لا أفهم" },
  { id: 16, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Wo bist du?", arabic: "أين أنت؟" },
  { id: 17, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Was machst du?", arabic: "ماذا تفعل؟" },
  { id: 18, categoryNum: "3", categoryTitle: "الفهم والأسئلة والتنقل", german: "Ich komme gleich", arabic: "سأأتي قريباً / أنا قادم فوراً" },

  // 4. التنبيهات والتعبير عن الرأي
  { id: 19, categoryNum: "4", categoryTitle: "التنبيهات والتعبير عن الرأي", german: "Pass auf", arabic: "انتبه" },
  { id: 20, categoryNum: "4", categoryTitle: "التعبير عن الرأي", german: "Mach schnell", arabic: "أسرع" },
  { id: 21, categoryNum: "4", categoryTitle: "التعبير عن الرأي", german: "Keine Ahnung", arabic: "لا فكرة لدي / لا أدري" },
  { id: 22, categoryNum: "4", categoryTitle: "التنبيهات والتعبير عن الرأي", german: "Sehr gut", arabic: "ممتاز جداً / جيد جداً" },
  { id: 23, categoryNum: "4", categoryTitle: "التعبير عن الرأي", german: "Nicht schlecht", arabic: "ليس سيئاً" },
  { id: 24, categoryNum: "4", categoryTitle: "التعبير عن الرأي", german: "Ich liebe dich", arabic: "أنا أحبك" },

  // 5. الطقس والوداع
  { id: 25, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Es ist kalt", arabic: "الطقس بارد" },
  { id: 26, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Es ist heiß", arabic: "الطقس حار" },
  { id: 27, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Ich gehe nach Hause", arabic: "أنا ذاهب إلى المنزل" },
  { id: 28, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Gute Nacht", arabic: "تصبح على خير / ليلة سعيدة" },
  { id: 29, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Bis später", arabic: "أراك لاحقاً" },
  { id: 30, categoryNum: "5", categoryTitle: "الطقس والوداع", german: "Tschüss", arabic: "مع السلامة / وداعاً" }
];

const colorPalette = [
  // الأبيض
  { id: 'white-full', label: 'أبيض كامل', rgb: '255, 255, 255', alpha: 1, hex: '#ffffff', textOnSolid: '#ffffff' },
  { id: 'white-half', label: 'أبيض نص أوباستي', rgb: '255, 255, 255', alpha: 0.5, hex: 'rgba(255, 255, 255, 0.5)', textOnSolid: '#ffffff' },

  // الكحلي
  { id: 'navy-full', label: 'كحلي كامل', rgb: '9, 19, 38', alpha: 1, hex: '#091326', textOnSolid: '#ffffff' },
  { id: 'navy-half', label: 'كحلي نص أوباستي', rgb: '9, 19, 38', alpha: 0.5, hex: 'rgba(9, 19, 38, 0.5)', textOnSolid: '#ffffff' },

  // الأزرق الملكي
  { id: 'royal-full', label: 'أزرق ملكي كامل', rgb: '23, 56, 128', alpha: 1, hex: '#173880', textOnSolid: '#ffffff' },
  { id: 'royal-half', label: 'أزرق ملكي نص أوباستي', rgb: '23, 56, 128', alpha: 0.5, hex: 'rgba(23, 56, 128, 0.5)', textOnSolid: '#ffffff' },

  // البترولي
  { id: 'teal-full', label: 'بترولي كامل', rgb: '15, 76, 92', alpha: 1, hex: '#0f4c5c', textOnSolid: '#ffffff' },
  { id: 'teal-half', label: 'بترولي نص أوباستي', rgb: '15, 76, 92', alpha: 0.5, hex: 'rgba(15, 76, 92, 0.5)', textOnSolid: '#ffffff' },

  // اللبني (سماوي بترولي)
  { id: 'cyan-full', label: 'لبني كامل', rgb: '0, 201, 251', alpha: 1, hex: '#00c9fb', textOnSolid: '#ffffff' },
  { id: 'cyan-half', label: 'لبني نص أوباستي', rgb: '0, 201, 251', alpha: 0.5, hex: 'rgba(0, 201, 251, 0.5)', textOnSolid: '#ffffff' },

  // الزمردي
  { id: 'emerald-full', label: 'زمردي كامل', rgb: '16, 78, 59', alpha: 1, hex: '#104e3b', textOnSolid: '#ffffff' },
  { id: 'emerald-half', label: 'زمردي نص أوباستي', rgb: '16, 78, 59', alpha: 0.5, hex: 'rgba(16, 78, 59, 0.5)', textOnSolid: '#ffffff' },

  // العنابي
  { id: 'plum-full', label: 'عنابي كامل', rgb: '79, 24, 54', alpha: 1, hex: '#4f1836', textOnSolid: '#ffffff' },
  { id: 'plum-half', label: 'عنابي نص أوباستي', rgb: '79, 24, 54', alpha: 0.5, hex: 'rgba(79, 24, 54, 0.5)', textOnSolid: '#ffffff' },

  // البنفسجي الداكن
  { id: 'indigo-full', label: 'بنفسجي داكن كامل', rgb: '54, 28, 102', alpha: 1, hex: '#361c66', textOnSolid: '#ffffff' },
  { id: 'indigo-half', label: 'بنفسجي داكن نص أوباستي', rgb: '54, 28, 102', alpha: 0.5, hex: 'rgba(54, 28, 102, 0.5)', textOnSolid: '#ffffff' },

  // الرمادي الداكن
  { id: 'charcoal-full', label: 'رمادي داكن كامل', rgb: '38, 43, 52', alpha: 1, hex: '#262b34', textOnSolid: '#ffffff' },
  { id: 'charcoal-half', label: 'رمادي داكن نص أوباستي', rgb: '38, 43, 52', alpha: 0.5, hex: 'rgba(38, 43, 52, 0.5)', textOnSolid: '#ffffff' },

  // البمبي
  { id: 'pink-full', label: 'بمبي كامل', rgb: '219, 39, 119', alpha: 1, hex: '#db2777', textOnSolid: '#ffffff' },
  { id: 'pink-half', label: 'بمبي نص أوباستي', rgb: '219, 39, 119', alpha: 0.5, hex: 'rgba(219, 39, 119, 0.5)', textOnSolid: '#ffffff' },

  // البرتقالي
  { id: 'orange-full', label: 'برتقالي كامل', rgb: '234, 88, 12', alpha: 1, hex: '#ea580c', textOnSolid: '#ffffff' },
  { id: 'orange-half', label: 'برتقالي نص أوباستي', rgb: '234, 88, 12', alpha: 0.5, hex: 'rgba(234, 88, 12, 0.5)', textOnSolid: '#ffffff' },

  // الجولد
  { id: 'gold-full', label: 'جولد كامل', rgb: '184, 134, 11', alpha: 1, hex: '#d4af37', textOnSolid: '#ffffff' },
  { id: 'gold-half', label: 'جولد نص أوباستي', rgb: '184, 134, 11', alpha: 0.5, hex: 'rgba(184, 134, 11, 0.5)', textOnSolid: '#ffffff' }
];

const colorRows = [];
for (let i = 0; i < colorPalette.length; i += 6) {
  colorRows.push(colorPalette.slice(i, i + 6));
}

const NAVY_FOG = '9, 19, 38';

const pageBgPresets = [
  {
    id: 'default',
    label: 'افتراضي',
    left: 'rgba(9, 19, 38, 1)',
    right: 'rgba(9, 19, 38, 1)'
  },
  {
    id: 'cyan-pink-full',
    label: 'لبني كامل + بمبي كامل',
    left: 'rgba(0, 201, 251, 1)',
    right: 'rgba(219, 39, 119, 1)'
  },
  {
    id: 'teal-pink-half',
    label: 'بترولي كامل + بمبي نص أوباستي',
    left: 'rgba(15, 76, 92, 1)',
    right: 'rgba(219, 39, 119, 0.5)'
  }
];

const shadePresets = [
  { id: 'plain', label: 'شفاف كحلي' },
  { id: 'soft', label: 'سايح خفيف' },
  { id: 'blend', label: 'سايح متوسط' },
  { id: 'split-clear', label: 'منتصف شفاف' },
  { id: 'solid', label: 'لون موحد كامل' }
];

function getEffectiveAlpha(colorObj, opacityMode) {
  const base = colorObj.alpha ?? 1;
  return opacityMode === 'half' ? base * 0.5 : base;
}

function buildShadeBackground(shadeId, primaryColor, secondaryColor, angleDeg, opacityMode) {
  const pAlpha = getEffectiveAlpha(primaryColor, opacityMode);
  const sAlpha = getEffectiveAlpha(secondaryColor, opacityMode);

  if (shadeId === 'plain') {
    return `rgba(${NAVY_FOG}, ${opacityMode === 'half' ? 0.14 : 0.25})`;
  }
  if (shadeId === 'solid') {
    return `linear-gradient(${angleDeg}deg, rgba(${primaryColor.rgb}, ${pAlpha}) 0%, rgba(${secondaryColor.rgb}, ${sAlpha}) 100%)`;
  }
  if (shadeId === 'soft') {
    return `linear-gradient(${angleDeg}deg, rgba(${primaryColor.rgb}, ${pAlpha * 0.52}) 0%, rgba(${secondaryColor.rgb}, ${sAlpha * 0.52}) 100%)`;
  }
  if (shadeId === 'blend') {
    return `linear-gradient(${angleDeg}deg, rgba(${primaryColor.rgb}, ${pAlpha * 0.85}) 0%, rgba(${primaryColor.rgb}, ${pAlpha * 0.55}) 35%, rgba(${secondaryColor.rgb}, ${sAlpha * 0.55}) 65%, rgba(${secondaryColor.rgb}, ${sAlpha * 0.85}) 100%)`;
  }
  return `linear-gradient(${angleDeg}deg, rgba(${primaryColor.rgb}, ${pAlpha * 0.8}) 0%, rgba(${primaryColor.rgb}, ${pAlpha * 0.36}) 24%, transparent 44%, transparent 56%, rgba(${secondaryColor.rgb}, ${sAlpha * 0.42}) 76%, rgba(${secondaryColor.rgb}, ${sAlpha * 0.82}) 100%)`;
}

export default function GermanExpressionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pageBgId, setPageBgId] = useState('default');
  const [pageBgSwapped, setPageBgSwapped] = useState(false);
  const [shadeId, setShadeId] = useState('split-clear');
  const [opacityMode, setOpacityMode] = useState('full'); // 'full' | 'half'
  const [rotate45, setRotate45] = useState(true);
  const [activeSlot, setActiveSlot] = useState('primary'); // 'primary' (عربي/1) | 'secondary' (ألماني/2)
  const [primaryColorId, setPrimaryColorId] = useState('navy-full');
  const [secondaryColorId, setSecondaryColorId] = useState('teal-full');

  const primaryColor = colorPalette.find((c) => c.id === primaryColorId) || colorPalette[2];
  const secondaryColor = colorPalette.find((c) => c.id === secondaryColorId) || colorPalette[6];

  const activePageBg = pageBgPresets.find((p) => p.id === pageBgId) || pageBgPresets[0];
  const pageLeftColor = pageBgSwapped ? activePageBg.right : activePageBg.left;
  const pageRightColor = pageBgSwapped ? activePageBg.left : activePageBg.right;
  const pageBackground =
    pageBgId === 'default'
      ? 'transparent'
      : `linear-gradient(90deg, ${pageLeftColor} 0%, ${pageRightColor} 100%)`;

  const angleDeg = rotate45 ? -45 : 90;
  const isSolidFull =
    shadeId === 'solid' &&
    opacityMode === 'full' &&
    primaryColor.alpha === 1 &&
    secondaryColor.alpha === 1;
  const cardBackground = buildShadeBackground(shadeId, primaryColor, secondaryColor, angleDeg, opacityMode);

  const handleSelectColor = (colorId) => {
    if (activeSlot === 'primary') {
      setPrimaryColorId(colorId);
    } else {
      setSecondaryColorId(colorId);
    }
  };

  // يبدّل اللونين فقط دون تغيير مكان العربي أو الألماني
  const handleSwapColors = () => {
    setPrimaryColorId(secondaryColorId);
    setSecondaryColorId(primaryColorId);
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

  const filteredData = expressionsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '15px 15px 40px 15px',
        color: '#ffffff',
        background: pageBackground,
        transition: 'background 0.25s ease'
      }}
    >
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
        }
        .video-container {
          display: flex;
          justify-content: center;
          margin-bottom: 16px;
          width: 100%;
        }
        .video-wrapper {
          width: 100%;
          max-width: 320px;
          aspect-ratio: 9 / 16;
          border-radius: 16px;
          overflow: hidden;
          border: 2px solid currentColor;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .video-wrapper iframe {
          width: 100%;
          height: 100%;
          border: none;
        }
        .controls-stack {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }
        .gradient-controls {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .gradient-btn {
          padding: 8px 14px;
          border-radius: 999px;
          border: 1.5px solid #ffffff;
          background: rgba(9, 19, 38, 0.72);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .gradient-btn:hover {
          transform: translateY(-1px);
          border-color: #00bfff;
        }
        .gradient-btn.active {
          background: #ffffff;
          color: #091326;
          border-color: #00bfff;
          box-shadow: 0 0 0 2px rgba(0, 191, 255, 0.25);
        }
        .shade-btn {
          width: 56px;
          height: 34px;
          border-radius: 12px;
          border: 2px solid #ffffff;
          cursor: pointer;
          padding: 0;
          transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
        }
        .shade-btn:hover {
          transform: translateY(-1px) scale(1.04);
        }
        .shade-btn.active {
          border-color: #00bfff;
          box-shadow: 0 0 0 3px rgba(0, 191, 255, 0.45);
          transform: scale(1.06);
        }
        .rotate-btn {
          padding: 7px 13px;
          border-radius: 12px;
          border: 2px solid #ffffff;
          background: rgba(9, 19, 38, 0.78);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 900;
          cursor: pointer;
          transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .rotate-btn:hover {
          transform: translateY(-1px);
          border-color: #00bfff;
        }
        .rotate-btn.active {
          background: #00bfff;
          color: #091326;
          border-color: #ffffff;
        }
        .color-rows {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .color-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .color-swatch-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #ffffff;
          cursor: pointer;
          padding: 0;
          transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
        }
        .color-swatch-btn:hover {
          transform: scale(1.08);
        }
        .color-swatch-btn.active {
          border-color: #00bfff;
          box-shadow: 0 0 0 3px rgba(0, 191, 255, 0.45);
          transform: scale(1.12);
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
        }
        .search-input {
          width: 100%;
          max-width: 400px;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: rgba(9, 19, 38, 0.35);
          color: inherit;
          font-size: 0.95rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-heading {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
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
          font-size: 0.75rem;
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
          width: 100%;
          max-width: 400px;
          border: 2px solid #ffffff;
          border-radius: 30px 6px;
          padding: 14px 16px 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease, transform 0.15s ease, background 0.25s ease;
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
          width: 20px;
          height: 20px;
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
        .speaker-badge {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(9, 19, 38, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.7);
          width: 28px;
          height: 24px;
          border-radius: 12px;
          font-size: 0.9rem;
          z-index: 2;
          pointer-events: none;
          backdrop-filter: blur(6px);
        }
        .speaker-icon {
          display: inline-block;
          line-height: 1;
        }
        .arabic-word {
          font-size: 1.2rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          color: #ffffff;
          text-shadow: 0 1px 10px rgba(9, 19, 38, 0.85);
        }
        .german-word {
          font-size: 1.1rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
          color: #ffffff;
          text-shadow: 0 1px 10px rgba(9, 19, 38, 0.85);
        }
      `}</style>

      <h1 className="page-title">العبارات اليومية والشائعة</h1>

      {/* مشغل فيديو الأغنية (YouTube Short) في البداية */}
      <div className="video-container">
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/jrHrQN2cn38"
            title="Deutsch lernen mit Musik"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* أزرار خلفية الصفحة وعكس اتجاه ألوانها */}
      <div className="controls-stack">
        <div className="gradient-controls" role="group" aria-label="تغيير خلفية الصفحة">
          {pageBgPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`gradient-btn ${pageBgId === preset.id ? 'active' : ''}`}
              onClick={() => setPageBgId(preset.id)}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            className={`gradient-btn ${pageBgSwapped ? 'active' : ''}`}
            onClick={() => setPageBgSwapped((prev) => !prev)}
          >
            عكس خلفية الصفحة
          </button>
        </div>

        {/* 5 زراير درجات + زرار دوران -45 درجة + عكس الألوان */}
        <div className="gradient-controls" role="group" aria-label="اختيار درجة الخلفية">
          {shadePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`shade-btn ${shadeId === preset.id ? 'active' : ''}`}
              style={{
                background: buildShadeBackground(preset.id, primaryColor, secondaryColor, angleDeg, opacityMode)
              }}
              title={preset.label}
              aria-label={preset.label}
              onClick={() => setShadeId(preset.id)}
            />
          ))}
          <button
            type="button"
            className={`rotate-btn ${rotate45 ? 'active' : ''}`}
            title="دوران -45 درجة"
            aria-label="دوران -45 درجة"
            onClick={() => setRotate45((prev) => !prev)}
          >
            ↺ -45°
          </button>
          <button
            type="button"
            className="gradient-btn"
            onClick={handleSwapColors}
          >
            عكس الألوان
          </button>
        </div>

        <div className="gradient-controls" role="group" aria-label="كثافة الألوان والأوباستي">
          <button
            type="button"
            className={`gradient-btn ${opacityMode === 'full' ? 'active' : ''}`}
            onClick={() => setOpacityMode('full')}
          >
            ألوان كاملة
          </button>
          <button
            type="button"
            className={`gradient-btn ${opacityMode === 'half' ? 'active' : ''}`}
            onClick={() => setOpacityMode('half')}
          >
            نص أوباستي
          </button>
        </div>

        <div className="gradient-controls" role="group" aria-label="اختيار اللون الأول أو الثاني">
          <button
            type="button"
            className={`gradient-btn ${activeSlot === 'primary' ? 'active' : ''}`}
            onClick={() => setActiveSlot('primary')}
          >
            لون 1 (عربي): {primaryColor.label}
          </button>
          <button
            type="button"
            className={`gradient-btn ${activeSlot === 'secondary' ? 'active' : ''}`}
            onClick={() => setActiveSlot('secondary')}
          >
            لون 2 (ألماني): {secondaryColor.label}
          </button>
        </div>

        <div className="color-rows" role="group" aria-label="اختيار الألوان للكروت">
          {colorRows.map((row, rowIndex) => (
            <div className="color-row" key={rowIndex}>
              {row.map((swatch) => {
                const isSelected =
                  activeSlot === 'primary' ? primaryColorId === swatch.id : secondaryColorId === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`color-swatch-btn ${isSelected ? 'active' : ''}`}
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.label}
                    aria-label={swatch.label}
                    onClick={() => handleSelectColor(swatch.id)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن عبارة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item, index) => {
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
                style={{
                  background: cardBackground,
                  boxShadow: isSolidFull ? 'none' : `inset 0 0 28px rgba(${NAVY_FOG}, 0.22)`,
                  backdropFilter: isSolidFull ? 'none' : shadeId === 'plain' ? 'blur(6px)' : 'blur(10px)'
                }}
                onClick={() => speakGerman(item.german)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{index + 1}</div>

                {/* أيقونة السماعة الواحدة باصة يمين */}
                <div className="speaker-badge">
                  <span className="speaker-icon">🔊</span>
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