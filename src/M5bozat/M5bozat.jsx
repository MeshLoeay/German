import React, { useState } from 'react';

const bakeryData = [
  { id: 1, german: "das Brot", plural: "die Brote", arabic: "خبز", img: "https://shop.aryztafoodsolutions.de/medias/848155-1200x1200.jpg?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDQ2NTg1N3xpbWFnZS9qcGVnfGFERTJMMmd5WXk4NU1qZzNPRFkwTURrd05qVTBMemcwT0RFMU5WOHhNakF3ZURFeU1EQXVhbkJufDYwZTU4ZjcxZmJmOGNlNWIyY2I3NzM2ZjBiOWJkOWI4NGM4ZWU5ZTRlNGI0NmJiN2RlMGIxMTc3ZWEyMmQ3NDg" },
  { id: 2, german: "das Brötchen", plural: "die Brötchen", arabic: "خبز صغير (رغيف فينو/سمون)", img: "https://shop.aryztafoodsolutions.de/medias/300Wx300H-31254-TK-Kaisersemmel-1200x1200.jpg?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDY4NzQ4fGltYWdlL2pwZWd8YURVeEwyZzFNeTh4TXpFME1ETXpOVGd5TURnek1DOHpNREJYZURNd01FaGZNekV5TlRRZ1ZFc2dTMkZwYzJWeWMyVnRiV1ZzWHpFeU1EQjRNVEl3TUM1cWNHY3wzZTI2ZmM1ZWZhM2I2NGI5ODc1MGE2YWEwOTdhNDNiNTU2N2Q3Y2ZiYmNjYWE2MDIxZGJjNDE2Zjg3MDdkOTE1" },
  { id: 3, german: "der Kuchen", plural: "die Kuchen", arabic: "كعكة / تورتة", img: "https://cdn.vetogate.com/UploadCache/libfiles/527/2/0x0o/674.webp" },
  { id: 4, german: "das Croissant", plural: "die Croissants", arabic: "كرواسون", img: "https://dylanpatisserie.com/cdn/shop/files/croisant.png?v=1764334087&width=1100" },
  { id: 5, german: "der Donut", plural: "die Donuts", arabic: "دونات", img:process.env.PUBLIC_URL + "/German/16.jpg"},
  { id: 6, german: "das Gebäck", plural: "die Gebäcke", arabic: "معجنات / مخبوزات مشكلة", img: process.env.PUBLIC_URL + "" },
  { id: 7, german: "die Brezel", plural: "die Brezeln", arabic: "خبز البريتزل (المجدل)", img: "https://brezenglueck.de/wp-content/uploads/2019/01/breze_normal-1000x850.png" },
  { id: 8, german: "der Muffin", plural: "die Muffins", arabic: "مافن / كب كيك", img: "https://api.nerobakes.com/media/images/1a/1a6385874f79e9b67ca3f5bb85c2bbeeca9c1d0d20136d6c3653c5d1b42741de/960.avif" },
  { id: 9, german: "die Torte", plural: "die Torten", arabic: "تورتة عيد ميلاد/طبقات", img: "https://cdn.elabdfoods.com/abdproimages-blob/0000030_-_550.png" },
  { id: 10, german: "das Baguette", plural: "die Baguettes", arabic: "خبز باجيت فرنسي", img: "https://www.bakersdelight.com.au/cdn/shop/files/9650.jpg?v=1762754913&width=1200" },
  { id: 11, german: "der Keks", plural: "die Kekse", arabic: "بسكويت", img: "https://www.shutterstock.com/shutterstock/photos/2798716083/display_1500/stock-photo-single-freshly-baked-chocolate-chip-cookie-with-delicious-melting-chunks-isolated-on-a-clean-white-2798716083.jpg" },
  { id: 12, german: "die Semmel", plural: "die Semmeln", arabic: "خبز أبيض دائري", img: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=250&q=80" },
  { id: 13, german: "das Laugenbrezel", plural: "die Laugenbrezeln", arabic: "بريتزل بالقلويات", img: process.env.PUBLIC_URL + "/8.jpeg" },
  { id: 14, german: "der Stollen", plural: "die Stollen", arabic: "خبز شتوي بالفواكه المجففة", img: "https://www.baeckerei-spiegelhauer.de/media/image/category/91/lg/christstollen.webp" },
  { id: 15, german: "die Schnecke", plural: "die Schnecken", arabic: "معجنات حلزونية بالقرفة", img: "https://www.yormas.de/wp-content/uploads/2023/01/Mohnschnecke-2048x1479.png" },
  { id: 16, german: "das Soufflé", plural: "die Soufflés", arabic: "سوفليه", img: "https://www.recipetineats.com/tachyon/2025/10/Cheese-souffle_6.jpg?resize=1200%2C1500&zoom=0.54" },
  { id: 17, german: "der Plundergebäck", plural: "die Plundergebäcke", arabic: "معجنات هشة طبقات (بلندر)", img: "hhttps://cdn.malsati.com/malsati-images/1639202597531367433-09331e82-4b74-4970-9d6d-9dea18e7ae84.webp?width=1200&aspect_ratio=4%3A3" },
  { id: 18, german: "die Waffel", plural: "die Waffeln", arabic: "وافل", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTThJZMptoh5axNZcRfjo-vNP1CLKn_gJsfJdD4GFbZMA&s=10" },
  { id: 19, german: "das Vollkornbrot", plural: "die Vollkornbrote", arabic: "خبز الحبة الكاملة (أسود)", img: "https://data.rischart.de/images/34001.jpg" },
  { id: 20, german: "der Zopf", plural: "die Zöpfe", arabic: "خبز مجدول حلو", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5vMn_qyacQjXWZcuVaWA2NIGUkKiq0x4QSKeiU6sctw&s=10" },
  { id: 21, german: "das Roggenbrot", plural: "die Roggenbrote", arabic: "خبز الجودار (الراي)", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIFNIMtsIgnUweTwrU_0PXnuvL0BEjFPx276IjmOsijQ&s=10" },
  { id: 22, german: "die Schrippe", plural: "die Schrippen", arabic: "خبز برلين الصغير", img: "https://www.edna.de/WebRoot/EdnaDE/Shops/Edna/Products/2724/2724.jpg" },
  { id: 23, german: "die Nussecke", plural: "die Nussecke", arabic: "بسكويت مثلثات المكسرات", img: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Nussecke%2C_whole.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" },
  { id: 24, german: "das Kartoffelbrot", plural: "die Kartoffelbrote", arabic: "خبز البطاطس", img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/44135EC7-C3FF-4E80-B048-C1D9C4BE1ACA/Derivates/AF3410B2-F5AA-45A2-A0D1-67C01DC925DA.jpg" }
];

export default function BakeryPage() {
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

  const filteredBakery = bakeryData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  return (
    <div style={{ padding: '10px 10px 40px 10px', color: 'inherit', background: 'transparent', boxSizing: 'border-box', width: '100%' }}>
      <style>{`
        .page-container {
          background: transparent;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .page-title {
          text-align: center;
          font-size: 1.3rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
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
        <h1 className="page-title">In der Bäckerei (المخبوزات)</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن مخبوزات ألمانية أو عربية..."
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
          {filteredBakery.map((item) => {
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