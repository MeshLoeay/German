import React, { useState } from 'react';

const seaAnimalsData = [
  // أولاً: الكائنات البحرية والأسماك الحية
  { id: 1, german: "der Fisch", plural: "die Fische", arabic: "سمكة", img: "https://png.pngtree.com/png-vector/20241009/ourlarge/pngtree-cartoon-fish-isolated-png-image_14025826.png" },
  { id: 2, german: "der Hai", plural: "die Haie", arabic: "قرش", img: "https://png.pngtree.com/png-vector/20241030/ourlarge/pngtree-shark-cartoon-picture-png-image_14195791.png" },
  { id: 3, german: "die Qualle", plural: "die Quallen", arabic: "قنديل البحر", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/81/0956431/1.jpg?6754" },
  { id: 4, german: "die Krabbe", plural: "die Krabben", arabic: "سلطعون / كابوريا", img: "https://png.pngtree.com/png-vector/20250512/ourlarge/pngtree-happy-crab-animal-in-3d-style-illustration-png-image_16239646.png" },
  { id: 5, german: "der Wal", plural: "die Wale", arabic: "حوت", img: "https://marketplace.canva.com/Fcsd4/MAG2gXFcsd4/1/tl/canva-majestic-blue-whale-illustration-swimming-in-the-deep-ocean-waters-MAG2gXFcsd4.png" },
  { id: 6, german: "der Seestern", plural: "die Seesterne", arabic: "نجم البحر", img: "https://png.pngtree.com/png-vector/20250408/ourlarge/pngtree-starfish-sea-star-ocean-marine-animal-png-image_15924279.png" },
  { id: 7, german: "der Delfin", plural: "die Delfine", arabic: "دلفين", img: "https://png.pngtree.com/png-vector/20240917/ourlarge/pngtree-cute-dolphin-3d-illustration-png-image_13850145.png" },
  { id: 8, german: "die Garnele", plural: "die Garnelen", arabic: "روبيان / جمبري", img: "https://png.pngtree.com/png-vector/20241211/ourlarge/pngtree-shrimp-cartoon-illustration-png-image_14717838.png" },
  { id: 9, german: "der Aal", plural: "die Aale", arabic: "ثعبان البحر / أنقليس", img: "https://png.pngtree.com/png-vector/20251211/ourlarge/pngtree-eel-cartoon-illustration-png-image_18198784.webp" },
  { id: 10, german: "der Oktopus", plural: "die Oktopusse", arabic: "أخطبوط", img: "https://png.pngtree.com/png-vector/20240201/ourlarge/pngtree-blue-octopus-cartoon-illustration-png-image_11530877.png" },
  { id: 11, german: "die Meeresschildkröte", plural: "die Meeresschildkröten", arabic: "سلحفاة بحرية", img: "https://png.pngtree.com/png-vector/20250326/ourlarge/pngtree-cheerful-cartoon-turtle-on-transprant-background-png-image_15874642.png" },
  { id: 12, german: "das Seepferdchen", plural: "die Seepferdchen", arabic: "حصان البحر", img: "https://png.pngtree.com/png-vector/20240309/ourlarge/pngtree-seahorse-cute-cartoon-png-image_11917068.png" },
  { id: 13, german: "der Tintenfisch", plural: "die Tintenfische", arabic: "حبار / سبيدج", img: "https://static.vecteezy.com/system/resources/thumbnails/078/427/823/small_2x/squid-on-transparent-background-for-design-png.png" },
  { id: 14, german: "der Hummer", plural: "die Hummer", arabic: "سرطان البحر / لوبستر", img: "https://m.media-amazon.com/images/I/7172mb2fubL._AC_SX679_.jpg" },
  { id: 15, german: "der Rochen", plural: "die Rochen", arabic: "سمك الراي اللساع", img: "https://png.pngtree.com/png-clipart/20250208/original/pngtree-stingray-fish-full-body-images-hd-png-image_20392418.png" },
  { id: 16, german: "der Seeigel", plural: "die Seeigel", arabic: "قنفذ البحر", img: "https://png.pngtree.com/png-clipart/20240830/original/pngtree-exotic-marine-species-design--sea-urchin-clipart-png-image_15892039.png" },
  { id: 17, german: "die Koralle", plural: "die Korallen", arabic: "مرجان", img: "https://png.pngtree.com/png-clipart/20250319/original/pngtree-beautiful-marine-coral-cluster-png-image_19839508.png" },
  { id: 18, german: "der Clownfisch", plural: "die Clownfische", arabic: "سمكة المهرج", img: "https://png.pngtree.com/png-clipart/20250525/original/pngtree-clownfish-orange-white-stripes-tropical-aquarium-fish-swimming-ocean-reef-png-image_21075737.png" },
  { id: 19, german: "die Muschel", plural: "die Muscheln", arabic: "محار / صدفة", img: "https://png.pngtree.com/png-clipart/20250225/original/pngtree-there-is-a-oyster-shell-with-small-white-object-in-it-png-image_20509940.png" },
  { id: 20, german: "der Schwertwal", plural: "die Schwertwale", arabic: "الحوت القاتل (أوركا)", img: "https://png.pngtree.com/thumb_back/fw800/background/20230425/pngtree-orca-jumping-over-the-ocean-image_2513896.jpg" },
  { id: 21, german: "die Auster", plural: "die Austern", arabic: "محار اللؤلؤ", img: "https://i.pinimg.com/1200x/0c/f5/65/0cf565a70463586902758a5083ce06dc.jpg" },
  { id: 22, german: "die Robbe", plural: "die Robben", arabic: "فقمة / عجل البحر", img: "https://www.animals-wd.com/wp-content/uploads/2018/02/The-seals-1536x1024.jpeg.webp" },
  { id: 23, german: "der Seelöwe", plural: "die Seelöwen", arabic: "أسد البحر", img: "https://png.pngtree.com/png-vector/20250921/ourlarge/pngtree-sea-lion-isolated-on-a-transparent-background-png-image_17544137.webp" },

  // ثانياً: أسماك إضافية شائعة
  { id: 24, german: "der Thunfisch", plural: "die Thunfische", arabic: "سمكة التونة العنيده", img: "https://png.pngtree.com/png-clipart/20241104/original/pngtree-tuna-fish-png-image_16676433.png" },
  { id: 25, german: "der Lachs", plural: "die Lachse", arabic: "سمك السلمون", img: "https://png.pngtree.com/png-clipart/20250417/original/pngtree-salmon-fish-png-image_20708433.png" },
  { id: 26, german: "die Sardine", plural: "die Sardinen", arabic: "سمك السردين", img: "https://cdn.mafrservices.com/sys-master-root/hd9/h23/17302897524766/399049_main.jpg" },
  { id: 27, german: "die Makrele", plural: "die Makrelen", arabic: "سمك الماكريل", img: "https://emdadx.com/wp-content/uploads/2023/09/Sheikh-Al-Sayyadeen-Mackerel-Frozen-400600-Norwegian-20-Kg.jpg" },

  // ثالثاً: الفسيخ، الرنجة، والأسماك المملحة والمدخنة المصرية
  { id: 28, german: "der gesalzene Fisch", plural: "die gesalzenen Fische", arabic: "فسيخ (سمك مملح)", img: "https://m.media-amazon.com/images/I/61BKfwwVtQL._AC_SX522_.jpg" },
  { id: 29, german: "der geräucherte Hering", plural: "die geräucherten Heringe", arabic: "رنجة (سمك مدخن)", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/51910/1777185002/51910_main.jpg" },
  { id: 30, german: "die Mullets-Salzlake", arabic: "ملوحة (سمك مالح)", img: process.env.PUBLIC_URL + "/11.jpg" },
  { id: 31, german: "der gesalzene Sardinen", arabic: "سردين مملح", img: process.env.PUBLIC_URL + "/12.jpg"},
  { id: 32, german: "der Fischeier / Kaviar", plural: "die Fischeier", arabic: "بطارخ", img: "https://market.hypermousa.com/16333-large_default/%D8%A7%D9%84%D8%B2%D9%87%D8%B1%D8%A7%D8%A1-%D8%A8%D8%B7%D8%A7%D8%B1%D8%AE-%D8%B1%D9%86%D8%AC%D9%87-300-%D8%AC%D8%B1%D8%A7%D9%85-%D8%A7%D8%B3%D9%85%D8%A7%D9%83-%D8%B7%D8%A7%D8%B2%D8%AC%D9%87.jpg" },

  // رابعاً: الأجزاء والمنتجات (الزعانف، أرجل الأخطبوط، ولحوم الأسماك)
  { id: 33, german: "die Flosse", plural: "die Flossen", arabic: "زعنفة السمكة", img: "https://m.media-amazon.com/images/I/71HAGdIEeqL._AC_SX679_.jpg" },
  { id: 34, german: "der Tentakel", plural: "die Tentakel", arabic: "ذراع / رجل الأخطبوط", img: "https://24.ae/images/templates/2023/20231221715188081M.jpg" },
  { id: 35, german: "das Fischfleisch", arabic: "لحم السمك", img: "https://www.lfco.ly/wp-content/uploads/2023/12/filet-min.jpg" },
  { id: 36, german: "das Thunfischfleisch", arabic: "لحم التونة", img: "https://cdn.mafrservices.com/sys-master-root/h0e/h46/9191258128414/5369_main.jpg" },
  { id: 37, german: "das Lachsfilet", plural: "die Lachsfilets", arabic: "فيليه السلمون", img: "https://seafoodfactory.com/cdn/shop/files/IMG-3346.jpg?v=1790492993&width=1080" }
];

export default function SeaAnimalsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const getArticleStyle = (text, isPlural = false) => {
    const match = text.trim().match(/^(der|das|die)\s+(.*)$/i);
    if (!match) {
      return { article: '', word: text, color: '#888', bgBadge: '#f3f4f6' };
    }
    const article = match[1].toLowerCase();
    const word = match[2];

    if (article === 'der') {
      return { article: 'der', word, color: '#00bfff', bgBadge: '#e0f7ff' };
    } else if (article === 'das') {
      return { article: 'das', word, color: '#22c55e', bgBadge: '#dcfce7' };
    } else if (article === 'die') {
      return isPlural
        ? { article: 'die', word, color: '#f97316', bgBadge: '#ffedd5' }
        : { article: 'die', word, color: '#ec4899', bgBadge: '#fce7f3' };
    }
    return { article: '', word: text, color: '#888', bgBadge: '#f3f4f6' };
  };

  const filteredAnimals = seaAnimalsData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  return (
    <div style={{ padding: '10px 10px 40px 10px', color: 'inherit', background: 'transparent', boxSizing: 'border-box', width: '100%' }}>
      <style>{`
        @keyframes glowingTitle {
          0% {
            color: #ff3333;
            text-shadow: 0 0 5px #ff3333, 0 0 10px #ff3333, 0 0 20px #ff6666;
          }
          50% {
            color: #00ffff;
            text-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #66ffff;
          }
          100% {
            color: #ff3333;
            text-shadow: 0 0 5px #ff3333, 0 0 10px #ff3333, 0 0 20px #ff6666;
          }
        }

        .glowing-header-container {
          text-align: center;
          margin-bottom: 18px;
          padding: 10px;
        }

        .glowing-main-title {
          font-size: 1.4rem;
          font-weight: 900;
          animation: glowingTitle 2s infinite ease-in-out;
          margin-bottom: 5px;
          direction: rtl;
        }

        .glowing-subtitle {
          font-size: 1rem;
          font-weight: bold;
          color: #f59e0b;
          text-shadow: 0 0 8px rgba(245, 158, 11, 0.5);
          direction: rtl;
        }

        .page-container {
          background: transparent;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 12px;
        }

        .search-input {
          width: 100%;
          padding: 8px 14px;
          border-radius: 20px;
          border: 1.5px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.9rem;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }

        .articles-legend {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 0.72rem;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          width: 100%;
          direction: ltr;
        }

        .single-card {
          position: relative;
          background-color: #ffffff;
          border-radius: 30px 6px;
          padding: 12px 8px 14px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
          box-sizing: border-box;
          cursor: pointer;
          transition: transform 0.15s ease;
          user-select: none;
        }

        .single-card:active {
          transform: scale(0.97);
        }

        .card-top-bar {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;
          height: 22px;
        }

        .article-pill {
          padding: 2px 14px;
          border-radius: 12px;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .speaker-btn {
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-wrapper {
          width: 90px;
          height: 90px;
          border-radius: 16px;
          background-color: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 10px;
        }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .german-singular {
          font-size: 0.95rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          direction: ltr;
        }

        .german-plural {
          font-size: 0.85rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          margin-top: 2px;
          direction: ltr;
        }

        .arabic-word {
          font-size: 0.82rem;
          font-weight: bold;
          color: #555555;
          margin-top: 6px;
          direction: rtl;
        }
      `}</style>

      <div className="page-container">
        {/* العنوان المتحرك الذي ينور في أول الصفحة */}
        <div className="glowing-header-container">
          <div className="glowing-main-title">اى حد بيحب السمك ميكلمنيش</div>
          <div className="glowing-subtitle">يا وحشين يا محبين الاسماك</div>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن كائن، فسيخ، رنجة، زعنفة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="articles-legend" dir="rtl">
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#00bfff' }}></span> der (مذكر)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#22c55e' }}></span> das (محايد)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#ec4899' }}></span> die (مفرد مؤنث)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span> die (جمع)</span>
        </div>

        <div className="cards-grid">
          {filteredAnimals.map((item) => {
            const singularInfo = getArticleStyle(item.german, false);
            const pluralInfo = item.plural ? getArticleStyle(item.plural, true) : null;

            return (
              <div
                key={item.id}
                className="single-card"
                style={{ border: `2.5px solid ${singularInfo.color}` }}
                onClick={() => speakGerman(item.plural ? `${item.german}, ${item.plural}` : item.german)}
              >
                <div className="card-top-bar">
                  {singularInfo.article && (
                    <span
                      className="article-pill"
                      style={{
                        color: singularInfo.color,
                        backgroundColor: singularInfo.bgBadge
                      }}
                    >
                      {singularInfo.article}
                    </span>
                  )}
                  <span className="speaker-btn">🔊</span>
                </div>

                <div className="img-wrapper">
                  <img src={item.img} alt={item.arabic} className="item-image" />
                </div>

                <div className="german-singular">
                  <span style={{ color: singularInfo.color }}>{singularInfo.article}</span>{' '}
                  <span style={{ color: '#000000' }}>{singularInfo.word}</span>
                </div>

                {pluralInfo && (
                  <div className="german-plural">
                    <span style={{ color: '#f97316' }}>{pluralInfo.article}</span>{' '}
                    <span style={{ color: '#000000' }}>{pluralInfo.word}</span>
                  </div>
                )}

                <div className="arabic-word">{item.arabic}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}