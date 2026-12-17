import React, { useState } from 'react';

const clothingData = [
  { id: 1, german: "das T-Shirt", plural: "die T-Shirts", arabic: "تي شيرت", img: "https://cdn.sheeel.com/catalog/product/cache/074f467fdf747a38ab5e8f88243fd86f/s/c/sct8994-op.jpg" },
  { id: 2, german: "das Hemd", plural: "die Hemden", arabic: "قميص", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/53/583412/1.jpg?9541" },
  { id: 3, german: "die Bluse", plural: "die Blusen", arabic: "بلوزة", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/90/0010431/1.jpg?0159" },
  { id: 4, german: "der Pullover", plural: "die Pullover", arabic: "بلوفر", img: "https://alharamstores.com/media/catalog/product/cache/d8f5a31b6c91d10a42c301f240731656/n/2/n205296j-1.jpg" },
  { id: 5, german: "die Jacke", plural: "die Jacken", arabic: "جاكيت", img: "https://image.made-in-china.com/2f0j00TkAlImRBbrUo/Men-s-Jacket-Lightweight-Sportswear-Jacket-Casual-Bomber-Jackets-Pilot-Jacket-Winter-Coat.jpg" },
  { id: 6, german: "der Mantel", plural: "die Mäntel", arabic: "معطف", img: "https://www.dhresource.com/webp/m/0x0/f2/albu/g19/M01/89/A4/rBVapmEx0V-AL1ioAAIRtDP9nfQ792.jpg" },
  { id: 7, german: "der Anzug", plural: "die Anzüge", arabic: "بدلة", img: "https://i.ebayimg.com/images/g/WakAAeSwKLBoh4zf/s-l1600.webp" },
  { id: 8, german: "das Kleid", plural: "die Kleider", arabic: "فستان", img: "https://img.ltwebstatic.com/v4/j/pi/2025/11/22/f4/1763789147c53777144c367b08b6e595c440b28668_thumbnail_405x552.jpg" },
  { id: 9, german: "der Rock", plural: "die Röcke", arabic: "تنورة", img: "https://img-1.kwcdn.com/thumbnail/s/81976b5c0823a446ada212ede475882d_fe84644d95c3.jpg?imageView2/2/w/500/q/80/format/avif" },
  { id: 10, german: "die Hose", plural: "die Hosen", arabic: "بنطلون", img: "https://d3vfig6e0r0snz.cloudfront.net/rcYjnYuenaTH5vyDF/images/products/44114450e6225a6f40ef271d4ff54b17.webp" },
  { id: 11, german: "die Jeans", plural: "die Jeans", arabic: "جينز", img: "https://image.celine.com/asset/ea4ecc42-840d-40f0-82b7-896ec09fa69c/2N678930F-07UW_1_SS24_W.jpg?V2" },
  { id: 12, german: "die Shorts", plural: "die Shorts", arabic: "شورت", img: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/359470s.jpg?im=Resize,width=750" },
  { id: 13, german: "der Schlafanzug", plural: "die Schlafanzüge", arabic: "بيجامة", img: "https://f.nooncdn.com/p/pzsku/Z3D94F7FFFF3C0B554CADZ/45/_/1794396792/70244de4-2b9a-4f9b-8312-a247add13862.jpg?width=1200" },
  { id: 14, german: "die Socke", plural: "die Socken", arabic: "جورب", img: "https://cdn.salla.sa/vYXen/7311daa3-9bfe-4bf0-82ff-fb19b1287893-1000x1000-eVd66gQ0aloKMtN98pWlVvtyGMIfspVcZpc9WQ3Z.png" },
  { id: 15, german: "die Strümpfe", plural: "die Strümpfe", arabic: "جوارب طويلة", img: "https://img.joomcdn.net/754c6c9dde1f9b31865310163c868ffd1a74a3c2_original.jpeg" },
  { id: 16, german: "der Schuh", plural: "die Schuhe", arabic: "حذاء", img: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/V94195s.jpg?im=Resize,width=750" },
  { id: 17, german: "der Sportschuh", plural: "die Sportschuhe", arabic: "حذاء رياضي", img: "https://cdn.salla.sa/VqlBBO/7b2fa12e-eeb3-4113-8b89-894710ce0a7e-1000x1000-J17KlZkVcRNpQgIgtchQPZnVvUjU4csFOFZPNGAO.jpg" },
  { id: 18, german: "die Sandale", plural: "die Sandalen", arabic: "صندل", img: "https://myer-media.com.au/wcsstore/MyerCatalogAssetStore/images/78/785/7026/100/1/377915920/377915920_2_720x928.webp?w=1920&q=75" },
  { id: 19, german: "der Stiefel", plural: "die Stiefel", arabic: "بوت", img: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AK1925s3.jpg" },
  { id: 20, german: "die Mütze", plural: "die Mützen", arabic: "قبعة صوف", img: "https://media-cdn.paulandshark.com/dam/ecomm/L/15317157-104-f.jpg" },
  { id: 21, german: "der Hut", plural: "die Hüte", arabic: "قبعة", img: "https://backpacker-eg.com/wp-content/uploads/2024/10/41vgOCt2XOL.jpg" },
  { id: 22, german: "die Kappe", plural: "die Kappen", arabic: "كاب", img: "https://img.zid.store/img/w=960,q=84,f=auto/https://media.zid.store/a921f72c-d33c-474e-a628-7da31edb6db6/99da12ff-a9cd-4b9e-8eb8-b49a2f99c617.png" },
  { id: 23, german: "der Schal", plural: "die Schals", arabic: "وشاح", img: "https://images.squarespace-cdn.com/content/v1/60de2756bdea384623d3b191/89fa012a-cb03-4fe6-a679-2998c8fbd14c/Yak+Wool+Scarf.jpg?format=750w" },
  { id: 24, german: "der Handschuh", plural: "die Handschuhe", arabic: "قفاز", img: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C01272s2.jpg?im=Resize,width=750" },
  { id: 25, german: "die Krawatte", plural: "die Krawatten", arabic: "ربطة عنق", img: "https://image.made-in-china.com/2f0j00noQWILczhARl/in-Stock-Textured-Black-Paisley-Men-s-Tie.webp" },
  { id: 26, german: "die Fliege", plural: "die Fliegen", arabic: "بابيون", img: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/W26117s.jpg?im=Resize,width=750" },
  { id: 27, german: "die Binde", plural: "die Binden", arabic: "فوطة صحية", img: "https://image.made-in-china.com/2f0j00CnHkOEAMSQcZ/Ladies-Sanitary-Pads-in-Tanzania-Herbal-Pads-Sanitary-Maternity-Mugwort-Sanitary-Napkins-Russian.jpg" },
  { id: 28, german: "der Gürtel", plural: "die Gürtel", arabic: "حزام", img:  "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/89/519135/1.jpg?5271" },
  { id: 29, german: "der Knopf", plural: "die Knöpfe", arabic: "زر", img:  "https://cdn.salla.sa/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width=1200/Apznn/a8211eaa-6f14-4525-b08f-83a9c0100ed6-653.37001375516x1000-RKnFrI3M3r3kMTbGesG1ogsAY8zKx9kOmJYC6XtP.jpg" },
  { id: 30, german: "der Reißverschluss", plural: "die Reißverschlüsse", arabic: "سحاب", img:  "https://i.ebayimg.com/images/g/ydEAAOSwo4Bm~mCo/s-l1600.webp" },
  { id: 31, german: "die Tasche", plural: "die Taschen", arabic: "حقيبة", img:  "https://png.pngtree.com/png-clipart/20250125/original/pngtree-ladies-bag-on-white-background-png-image_20310658.png" },
  { id: 32, german: "der Rucksack", plural: "die Rucksäcke", arabic: "حقيبة ظهر", img:  "https://elrobystore.com/storage/products/6a81ad3cbd47c.jpg" },
  { id: 33, german: "die Geldbörse", plural: "die Geldbörsen", arabic: "محفظة", img:  "https://fashionpyramid.co/cdn/shop/files/f34a64b127f2c7f2bb9e045f1f898bd6.webp?v=1735659606&width=1946" },
  { id: 34, german: "die Uhr", plural: "die Uhren", arabic: "ساعة يد", img:  "https://cdn.salla.sa/GYxOrl/5J0yh33mdd7PYWpMV952mEDDWb5x3pxRMEF6p4Em.png" },
  { id: 35, german: "die Sonnenbrille", plural: "die Sonnenbrillen", arabic: "نظارة شمس", img:  "https://m.media-amazon.com/images/I/71IGY0sYY-L.jpg" },
  { id: 36, german: "der Ring", plural: "die Ringe", arabic: "خاتم", img:  "https://elgalla.com/wp-content/uploads/2025/01/PSe53vfhEF4KdV3hlQKc-2.jpg" },
  { id: 37, german: "die Halskette", plural: "die Halsketten", arabic: "قلادة", img:  "https://img.pikbest.com/origin/09/27/89/88jpIkbEsTDP7.png!sw800" },
  { id: 38, german: "das Armband", plural: "die Armbänder", arabic: "سوار", img:  "https://png.pngtree.com/png-clipart/20250429/original/pngtree-modern-gold-bracelet-png-image_20900597.png" },
  { id: 39, german: "der Ohrring", plural: "die Ohrringe", arabic: "قرط / حلق", img:  "https://f.top4top.io/p_31665nccr1.jpg" },
  { id: 40, german: "der Regenschirm", plural: "die Regenschirme", arabic: "مظلة", img:  "https://swaine.london/cdn/shop/files/MalaccaMensFrenchNavyOpen.png?v=1770184339&width=1000" }
];

export default function ClothingPage() {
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

  const filteredClothing = clothingData.filter((item) => {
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
        <h1 className="page-title">Die Kleidung (الملابس)</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن ملابس ألمانية أو عربية..."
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
          {filteredClothing.map((item) => {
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