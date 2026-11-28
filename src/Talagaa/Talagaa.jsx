import React, { useState } from 'react';

const fridgeItemsData = [
  // أولاً: اللحوم والدواجن والأسماك واللانشون
  { id: 1, german: "das Rindfleisch", arabic: "لحم البقر", img: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=250&q=80" },
  { id: 2, german: "das Lammfleisch", arabic: "لحم خروف", img: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=250&q=80" },
  { id: 3, german: "das Hähnchen", plural: "die Hähnchen", arabic: "دجاج", img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=250&q=80" },
  { id: 4, german: "der Fisch", plural: "die Fische", arabic: "سمك", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=250&q=80" },
  { id: 5, german: "die Wurst", plural: "die Würste", arabic: "النقانق / السجق", img: "https://images.unsplash.com/photo-1595486843635-23f5670b829d?w=250&q=80" },
  { id: 6, german: "die Mortadella", arabic: "لانشون / مرتديلا", img: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=250&q=80" },
  { id: 7, german: "die Putenbrust", arabic: "لانشون ديك رومي", img: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=250&q=80" },

  // ثانياً: منتجات الألبان والأجبان والبيض
  { id: 8, german: "die Milch", arabic: "حليب", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=250&q=80" },
  { id: 9, german: "die Butter", arabic: "زبدة", img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=250&q=80" },
  { id: 10, german: "der Käse", plural: "die Käse", arabic: "جبن أصفر", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=250&q=80" },
  { id: 11, german: "der Frischkäse", plural: "die Frischkäse", arabic: "جبن كريمي", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=250&q=80" },
  { id: 12, german: "der Quark", arabic: "جبن أبيض كريمي (قريش)", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=250&q=80" },
  { id: 13, german: "der Yogurt", plural: "die Yogurts", arabic: "زبادي", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=250&q=80" },
  { id: 14, german: "das Ei", plural: "die Eier", arabic: "بيضة / بيض", img: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=250&q=80" },
  { id: 15, german: "die Sahne", arabic: "كريمة طازجة / قشطة", img: "https://images.unsplash.com/photo-1531749668007-7fa3d11b3335?w=250&q=80" },

  // ثالثاً: الفواكه والخضروات والمستلزمات من صورة السوبرماركت (Im Supermarkt)
  { id: 16, german: "der Apfel", plural: "die Äpfel", arabic: "تفاحة", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=250&q=80" },
  { id: 17, german: "die Banane", plural: "die Bananen", arabic: "موزة", img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=250&q=80" },
  { id: 18, german: "die Orange", plural: "die Orangen", arabic: "برتقالة", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=250&q=80" },
  { id: 19, german: "das Gemüse", plural: "die Gemüsen", arabic: "خضروات", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=250&q=80" },
  { id: 20, german: "der Salat", plural: "die Salate", arabic: "خس / سلاطة", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=250&q=80" },
  { id: 21, german: "die Gurke", plural: "die Gurken", arabic: "خيار", img: "https://images.unsplash.com/photo-1449300079323-02e20989d8a2?w=250&q=80" },
  { id: 22, german: "die Tomate", plural: "die Tomaten", arabic: "طماطم", img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=250&q=80" },
  { id: 23, german: "die Paprika", plural: "die Paprikas", arabic: "فلفل حلو", img: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=250&q=80" },
  { id: 24, german: "die Karotte", plural: "die Karotten", arabic: "جزر", img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=250&q=80" },
  { id: 25, german: "die Kartoffel", plural: "die Kartoffeln", arabic: "بطاطس", img: "https://images.unsplash.com/photo-1518977676601-b5f3dd280c33?w=250&q=80" },
  { id: 26, german: "die Zwiebel", plural: "die Zwiebeln", arabic: "بصل", img: "https://images.unsplash.com/photo-1508747703725-71c7776f5ac1?w=250&q=80" },
  { id: 27, german: "die Zucchini", plural: "die Zucchinis", arabic: "كوسة", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=250&q=80" },
  { id: 28, german: "die Aubergine", plural: "die Auberginen", arabic: "باذنجان", img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=250&q=80" },
  { id: 29, german: "der Brokkoli", plural: "die Brokkolis", arabic: "بروكلي", img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=250&q=80" },
  { id: 30, german: "der Spinat", arabic: "سبانخ", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=250&q=80" },

  // رابعاً: البقالة، الشوكولاتة، الزيت، السكر، الدقيق والملح (من صورة السوبرماركت)
  { id: 31, german: "die Schokolade", plural: "die Schokoladen", arabic: "شوكولاتة", img: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=250&q=80" },
  { id: 32, german: "das Öl", plural: "die Öle", arabic: "زيت طعام", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=250&q=80" },
  { id: 33, german: "das Mehl", plural: "die Mehle", arabic: "دقيق / طحين", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=250&q=80" },
  { id: 34, german: "der Zucker", arabic: "سكر", img: "https://images.unsplash.com/photo-1581441363689-1f3c3c71db2e?w=250&q=80" },
  { id: 35, german: "das Salz", arabic: "ملح", img: "https://images.unsplash.com/photo-1518117715837-eef86846117a?w=250&q=80" },
  { id: 36, german: "der Reis", arabic: "أرز", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=250&q=80" },
  { id: 37, german: "die Nudeln", plural: "die Nudeln", arabic: "مكرونة", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=250&q=80" },
  { id: 38, german: "die Fadennudeln", plural: "die Fadennudeln", arabic: "شعيرية", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=250&q=80" },

  // خامساً: المعلبات والمشروبات الإضافية
  { id: 39, german: "die Konserve", plural: "die Konserven", arabic: "علبة معلبات عامة", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=250&q=80" },
  { id: 40, german: "die Dose Bohnen (Foul)", plural: "die Dosen Bohnen", arabic: "علبة فول معلب", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=250&q=80" },
  { id: 41, german: "die Dose Bohnen (Fasolias)", plural: "die Dosen Bohnen", arabic: "علبة فاصوليا معلبة", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=250&q=80" },
  { id: 42, german: "der Dosenmais", arabic: "ذرة حلوة معلبة", img: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=250&q=80" },
  { id: 43, german: "der Dosentunfisch", arabic: "تونة معلبة", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=250&q=80" },
  { id: 44, german: "die Tomatenpaste", plural: "die Tomatenpasten", arabic: "معجون طماطم معلب", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=250&q=80" },
  { id: 45, german: "das Wasser", arabic: "ماء بارد", img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=250&q=80" },
  { id: 46, german: "der Saft", plural: "die Säfte", arabic: "عصير", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=250&q=80" },
  { id: 47, german: "die Cola", plural: "die Colas", arabic: "مشروب غازي (كولا)", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=250&q=80" },
  { id: 48, german: "die Suppe", plural: "die Suppen", arabic: "شوربة / حساء (جاهز)", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=250&q=80" },
  { id: 49, german: "die Mayonnaise", plural: "die Mayonnaisen", arabic: "مايونيز", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=250&q=80" },
  { id: 50, german: "der Ketchup", plural: "die Ketchups", arabic: "كاتشب", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=250&q=80" },
  { id: 51, german: "der Senf", plural: "die Senfe", arabic: "مستردة / مسطردة", img: "https://images.unsplash.com/photo-1528750999575-3e8bb55f1f1d?w=250&q=80" },
  { id: 52, german: "die Tomatensoße", plural: "die Tomatensoßen", arabic: "صلصة الطماطم", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=250&q=80" },
  { id: 53, german: "der Honig", arabic: "عسل", img: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=250&q=80" }
];

export default function FridgeItemsPage() {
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

  const filteredItems = fridgeItemsData.filter((item) => {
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
          align-items: stretch;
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
          justify-content: space-between;
          height: 100%;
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
          margin-bottom: 8px;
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
          margin-bottom: 8px;
          flex-shrink: 0;
        }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-content-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          flex-grow: 1;
          justify-content: center;
        }

        .german-singular {
          font-size: 0.95rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          direction: ltr;
        }

        .german-plural {
          font-size: 0.82rem;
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
        <h1 className="page-title">Sachen im Kühlschrank (محتويات الثلاجة والمطبخ)</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن تفاح، موز، زبدة، شوكولاتة، زيت، سكر..."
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
          {filteredItems.map((item) => {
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

                <div className="card-content-area">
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}