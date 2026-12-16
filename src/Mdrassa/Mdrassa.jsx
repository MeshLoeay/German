import React, { useState } from 'react';

const schoolData = [
  // ==================== 1. IN DER KLASSE ====================
  { id: 1, category: "In der Klasse", german: "der Papierkorb", plural: "die Papierkörbe", arabic: "سلة المهملات", img: "https://media.zid.store/cd9db128-ebb6-4f68-bfbd-a0a93263f354/9fe873a8-6407-43af-8abd-842eb1d0e985.jpg" },
  { id: 2, category: "In der Klasse", german: "der Schrank", plural: "die Schränke", arabic: "دولاب / خزانة", img: "https://arkanelqasr.com/wp-content/uploads/2022/09/%D8%AE%D8%B2%D8%A7%D9%86%D8%A9-%D9%85%D9%84%D8%A7%D8%A8%D8%B3-2-2-1.webp" },
  { id: 3, category: "In der Klasse", german: "der Stuhl", plural: "die Stühle", arabic: "كرسي", img: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&auto=format&fit=crop&q=80" },
  { id: 4, category: "In der Klasse", german: "der Tisch", plural: "die Tische", arabic: "طاولة / منضدة", img: "https://media.zid.store/thumbs/eaeeaeee-3342-4288-94a1-7276aeaff27d/dd5ac33d-f479-4f80-ad8a-1c860932f346-thumbnail-1000x1000-70.jpg" },
  { id: 5, category: "In der Klasse", german: "das Fenster", plural: "die Fenster", arabic: "شباك / نافذة", img: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?w=400&auto=format&fit=crop&q=80" },
  { id: 6, category: "In der Klasse", german: "das Pult", plural: "die Pulte", arabic: "ديسك", img: "https://hmofficefurniture.com/wp-content/uploads/2023/07/ChatGPT-Image-Aug-26-2025-03_15_46-PM-1.jpg" },
  { id: 7, category: "In der Klasse", german: "das Waschbecken", plural: "die Waschbecken", arabic: "حوض غسيل", img: "https://www.ceramicbasin.com/wp-content/uploads/2024/07/beautiful-wholesale-marble-wash-basins-with-high-quality-1-750x600.webp" },
  { id: 8, category: "In der Klasse", german: "die Klasse", plural: "die Klassen", arabic: "فصل دراسي", img: "https://i.pinimg.com/736x/f0/d6/f8/f0d6f84fb5f25ba657694707d229a7ac.jpg" },
  { id: 9, category: "In der Klasse", german: "die Tafel", plural: "die Tafeln", arabic: "سبورة", img: "https://5.imimg.com/data5/SELLER/Default/2025/9/547889501/VL/KN/WG/4020506/writing-surface-blackboard-1000x1000.png" },
  { id: 10, category: "In der Klasse", german: "die Tür", plural: "die Türen", arabic: "باب", img: "https://eg-rv.homzmart.net/catalog/product/M/A/MAGARDOA380-env.jpg" },
  { id: 11, category: "In der Klasse", german: "die Schultasche", plural: "die Schultaschen", arabic: "شنطة مدرسية", img: "https://elrobystore.com/storage/products/6a81ad3cbd47c.jpg" },
  { id: 12, category: "In der Klasse", german: "die Landkarte", plural: "die Landkarten", arabic: "خريطة", img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&auto=format&fit=crop&q=80" },

  // ==================== 2. IN DER TASCHE ====================
  { id: 13, category: "In der Tasche", german: "der Bleistift", plural: "die Bleistifte", arabic: "قلم رصاص", img: "https://samir-and-aly-stationaries.fra1.cdn.digitaloceanspaces.com/media/catalog/product/cache/0ee050c3ffc3555709b9bb6062f4d7e9/0/7/0720002201250_4.jpg" },
  { id: 14, category: "In der Tasche", german: "der Block", plural: "die Blöcke", arabic: "دفتر ملاحظات / مفكرة", img: "https://img.joomcdn.net/b6f936c6e1129e6ad8367210b9bba96cee9a5b4c_original.jpeg" },
  { id: 15, category: "In der Tasche", german: "der Farbstift", plural: "die Farbstifte", arabic: "قلم ألوان", img: "https://elghazawy.b-cdn.net/71451/FAA5055112_faber_castell_fibre_tip_colouring_pens_12_pack.jpg" },
  { id: 16, category: "In der Tasche", german: "der Füller", plural: "die Füller", arabic: "قلم حبر", img: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&auto=format&fit=crop&q=80" },
  { id: 17, category: "In der Tasche", german: "der Malkasten", plural: "die Malkästen", arabic: "علبه الوان", img: "https://elghazawy.b-cdn.net/23160/1.jpg" },
  { id: 18, category: "In der Tasche", german: "der Pinsel", plural: "die Pinsel", arabic: "فرشاة رسم", img: "https://png.pngtree.com/png-clipart/20250124/original/pngtree-contemporary-paintbrush-design-for-creative-projects-png-image_19692068.png" },
  { id: 19, category: "In der Tasche", german: "der Radiergummi", plural: "die Radiergummis", arabic: "ممحاة / أستيكة", img: "https://smartstationery.net/wp-content/webpc-passthru.php?src=https://smartstationery.net/wp-content/uploads/2023/11/1698789549_Untitled-120copy.jpg&nocache=1" },
  { id: 20, category: "In der Tasche", german: "der Spitzer", plural: "die Spitzer", arabic: "براية", img: "https://www.maktaba.ps/image/cache/catalog/products/22201000-2-1100x1100w.jpg" },
  { id: 21, category: "In der Tasche", german: "das Buch", plural: "die Bücher", arabic: "كتاب", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80" },
  { id: 22, category: "In der Tasche", german: "das Federmäppchen", plural: "die Federmäppchen", arabic: "مقلمة", img: "https://elghazawy.b-cdn.net/157538/69168488_2961559737251914_1592198209747288064_n.webp" },
  { id: 23, category: "In der Tasche", german: "das Heft", plural: "die Hefte", arabic: "كراسة / كشكول", img: "https://i.pinimg.com/736x/03/21/e8/0321e86a0ae25df50d6ce0493fa5cd04.jpg" },
  { id: 24, category: "In der Tasche", german: "das Lineal", plural: "die Lineale", arabic: "مسطرة", img: "https://cdn.salla.sa/GQjBoylaN1eVkTohGyxg4PUNOJiH01WOtZ8rrXO9.jpg" },
  { id: 25, category: "In der Tasche", german: "das Turnzeug", plural: "", arabic: "ملابس الرياضة", img: "https://img4.dhresource.com/webp/m/0x0/f3/albu/ys/j/28/af8f42c6-b4e5-423b-9111-17fd5c46667e.jpg" },
  { id: 26, category: "In der Tasche", german: "die Kreide", plural: "die Kreiden", arabic: "طباشير", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/72/686691/1.jpg?7386" },
  { id: 27, category: "In der Tasche", german: "die Schere", plural: "die Scheren", arabic: "مقص", img: "https://png.pngtree.com/png-vector/20250917/ourmid/pngtree-smiling-cartoon-scissors-with-red-handles-isolated-on-a-transparent-background-png-image_17472972.webp" },

  // ==================== 3. AKTIVITÄTEN (VERBEN) ====================
  { id: 28, category: "Aktivitäten", isVerb: true, german: "basteln", plural: "", arabic: "يمارس الأشغال اليدوية", img: "https://m.media-amazon.com/images/I/71Voiv5-POL._AC_SL1500_.jpg" },
  { id: 29, category: "Aktivitäten", isVerb: true, german: "lesen", plural: "", arabic: "يقرأ", img: "https://png.pngtree.com/png-vector/20240625/ourlarge/pngtree-baby-read-the-book-png-image_12839865.png" },
  { id: 30, category: "Aktivitäten", isVerb: true, german: "malen", plural: "", arabic: "يلون", img: "https://png.pngtree.com/png-vector/20260111/ourlarge/pngtree-little-artist-at-work-painting-a-colorful-landscape-png-image_18477493.webp" },
  { id: 31, category: "Aktivitäten", isVerb: true, german: "rechnen", plural: "", arabic: "يحسب", img: "https://png.pngtree.com/background/20241219/original/pngtree-man-calculating-finance-at-home-with-calculator-people-salary-account-photo-picture-image_11664022.jpg" },
  { id: 32, category: "Aktivitäten", isVerb: true, german: "schlafen", plural: "", arabic: "ينام", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&auto=format&fit=crop&q=80" },
  { id: 33, category: "Aktivitäten", isVerb: true, german: "schreiben", plural: "", arabic: "يكتب", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&auto=format&fit=crop&q=80" },
  { id: 34, category: "Aktivitäten", isVerb: true, german: "singen", plural: "", arabic: "يغني", img: "https://png.pngtree.com/png-vector/20251026/ourlarge/pngtree-a-man-passionately-singing-into-microphone-with-music-notes-depicted-in-png-image_17835263.webp" },
  { id: 35, category: "Aktivitäten", isVerb: true, german: "spielen", plural: "", arabic: "يلعب", img: "https://png.pngtree.com/recommend-works/png-clipart/20250118/ourlarge/pngtree-little-boy-playing-football-png-image_15260129.png" },
  { id: 36, category: "Aktivitäten", isVerb: true, german: "tanzen", plural: "", arabic: "يرقص", img: "https://png.pngtree.com/element_our/20200611/ourlarge/pngtree-dancing-singing-boy-image_2253365.jpg" },
  { id: 37, category: "Aktivitäten", isVerb: true, german: "turnen", plural: "", arabic: "يمارس ألعاب القوى / جمباز", img: "https://png.pngtree.com/png-clipart/20211020/ourlarge/pngtree-pommel-horse-gymnastics-cartoon-characters-png-image_4000056.png" },
  { id: 38, category: "Aktivitäten", isVerb: true, german: "zeichnen", plural: "", arabic: "يرسم بالقلم الرصاص", img: "https://i.pinimg.com/736x/e4/2b/f5/e42bf5e292b4ce99dc3a4393ac294856.jpg" }
];

const sections = [
  { key: "In der Klasse", title: "🏫 In der Klasse (في الفصل)" },
  { key: "In der Tasche", title: "🎒 In der Tasche (في الشنطة)" },
  { key: "Aktivitäten", title: "🎨 Aktivitäten (الأنشطة والأفعال)" }
];

const articleGroups = [
  { key: "der", label: "der — المذكر (Masculin)", color: "#00bfff" },
  { key: "das", label: "das — المحايد (Neutral)", color: "#22c55e" },
  { key: "die", label: "die — المؤنث (Feminin)", color: "#ec4899" },
  { key: "verb", label: "Verben — الأفعال (Verbs)", color: "#a855f7" }
];

export default function SchulePage() {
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

  const getArticleKey = (item) => {
    if (item.isVerb) return 'verb';
    const match = item.german.trim().match(/^(der|das|die)\s+/i);
    return match ? match[1].toLowerCase() : 'other';
  };

  const getArticleStyle = (text, isPlural = false, isVerb = false) => {
    if (isVerb) {
      return { article: 'Verb', word: text, color: '#a855f7', bgBadge: '#f3e8ff' };
    }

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

  const filteredSchool = schoolData.filter((item) => {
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
          max-width: 1100px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .page-title {
          text-align: center;
          font-size: 1.4rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
          cursor: pointer;
        }

        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 12px;
        }

        .search-input {
          width: 100%;
          max-width: 550px;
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
          gap: 12px;
          font-size: 0.78rem;
          font-weight: bold;
          margin-bottom: 18px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .legend-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          display: inline-block;
        }

        .section-block {
          margin-bottom: 30px;
        }

        .section-banner {
          text-align: center;
          font-size: 1.15rem;
          font-weight: 800;
          padding: 8px 16px;
          margin-bottom: 16px;
          border-radius: 30px 6px;
          border: 1.5px solid currentColor;
          cursor: pointer;
          user-select: none;
        }

        .article-sub-block {
          margin-bottom: 20px;
        }

        .article-sub-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          font-weight: 800;
          padding-bottom: 5px;
          margin-bottom: 12px;
          border-bottom: 2px solid currentColor;
          cursor: pointer;
          user-select: none;
        }

        .article-sub-badge {
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 800;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          width: 100%;
          direction: ltr;
        }

        @media (min-width: 640px) {
          .cards-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
          }
        }

        @media (min-width: 1024px) {
          .cards-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }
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

        .single-card:hover {
          transform: translateY(-2px);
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
          right: 6px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-wrapper {
          width: 95px;
          height: 95px;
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
          font-size: 0.85rem;
          font-weight: bold;
          color: #555555;
          margin-top: 6px;
          direction: rtl;
        }
      `}</style>

      <div className="page-container">
        <h1 className="page-title" onClick={() => speakGerman('Schule')}>
          In der Schule (المدرسة)
        </h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن كلمات المدرسة أو الأنشطة بالألمانية أو العربية..."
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
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#a855f7' }}></span> Verb (فعل)</span>
        </div>

        {sections.map((section) => {
          const sectionItems = filteredSchool.filter((item) => item.category === section.key);
          if (sectionItems.length === 0) return null;

          return (
            <div key={section.key} className="section-block">
              <div className="section-banner" onClick={() => speakGerman(section.key)}>
                {section.title}
              </div>

              {articleGroups.map((group) => {
                const groupItems = sectionItems.filter((item) => getArticleKey(item) === group.key);
                if (groupItems.length === 0) return null;

                return (
                  <div key={group.key} className="article-sub-block">
                    <div
                      className="article-sub-header"
                      style={{ color: group.color, borderColor: group.color }}
                      onClick={() => speakGerman(group.key === 'verb' ? 'Verben' : group.key)}
                    >
                      <span
                        className="article-sub-badge"
                        style={{ backgroundColor: group.color, color: '#ffffff' }}
                      >
                        {group.key}
                      </span>
                      <span>{group.label}</span>
                    </div>

                    <div className="cards-grid">
                      {groupItems.map((item) => {
                        const singularInfo = getArticleStyle(item.german, false, item.isVerb);
                        const pluralInfo = item.plural ? getArticleStyle(item.plural, true, false) : null;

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
                              {!item.isVerb && (
                                <>
                                  <span style={{ color: singularInfo.color }}>{singularInfo.article}</span>{' '}
                                </>
                              )}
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
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}