import React, { useState } from 'react';

const animalsAndMeatData = [
  // أولاً: الحيوانات واللحوم الأساسية
  { id: 1, category: "الحيوانات واللحوم الأساسية", german: "das Rind", plural: "die Rinder", arabic: "البقر (البقرة)", img:  process.env.PUBLIC_URL + "/12.jpg" },
  { id: 2, category: "الحيوانات واللحوم الأساسية", german: "das Rindfleisch", arabic: "لحم البقر", img: "https://cdn.mafrservices.com/sys-master-root/h5e/ha8/30490083688478/439753_main.jpg" },

  { id: 3, category: "الحيوانات واللحوم الأساسية", german: "das Kalb", plural: "die Kälber", arabic: "العجل", img: "https://www.meatbarakah.com/cdn/shop/files/Cow.png?v=1783195819&width=990" },
  { id: 4, category: "الحيوانات واللحوم الأساسية", german: "das Kalbfleisch", arabic: "لحم العجل (البتلو)", img: "https://cdn.salla.sa/DGWNy/hPpm3CoQFtXlMISuJu8URORGUPsZDZ1eS7zZNQj1.jpg" },

  { id: 5, category: "الحيوانات واللحوم الأساسية", german: "das Schaf", plural: "die Schafe", arabic: "الخروف", img: "https://marketplace.canva.com/MADBoQlFJX4/1/thumbnail_large-1/canva-sheep-isolated-on-white-MADBoQlFJX4.jpg" },
  { id: 6, category: "الحيوانات واللحوم الأساسية", german: "das Hammelfleisch", arabic: "لحم الضأن / الخروف", img: "https://png.pngtree.com/png-clipart/20250518/original/pngtree-isolated-lamb-thigh-meat-png-image_21024413.png" },

  { id: 7, category: "الحيوانات واللحوم الأساسية", german: "das Lamm", plural: "die Lämmer", arabic: "الحمل", img: "https://marketplace.canva.com/z4yJU/MAHN9oz4yJU/1/tl/canva-baby-goat-on-transparent-background-MAHN9oz4yJU.png" },
  { id: 8, category: "الحيوانات واللحوم الأساسية", german: "das Lammfleisch", arabic: "لحم الحمل", img: "https://png.pngtree.com/png-clipart/20250513/original/pngtree-raw-lamb-leg-fresh-cut-of-mutton-prime-meat-png-image_20958157.png" },

  { id: 9, category: "الحيوانات واللحوم الأساسية", german: "das Reh", plural: "die Rehe", arabic: "الغزال", img: "https://png.pngtree.com/png-clipart/20241231/original/pngtree-deer-png-image_18419164.png" },
  { id: 10, category: "الحيوانات واللحوم الأساسية", german: "das Wildfleisch", arabic: "لحم الغزال / الطرائد", img: "https://png.pngtree.com/png-clipart/20250816/original/pngtree-venison-steak-isolated-on-white-background-cutout-png-image_21435135.png" },

{ id: 11, category: "الحيوانات واللحوم الأساسية", german: "das Huhn", plural: "die Hühner", arabic: "الدجاج (عام / كطائر)", img: "https://png.pngtree.com/png-clipart/20240428/original/pngtree-chicken-hen-bird-poultry-animal-png-image_14965891.png" },
{ id: 12, category: "الحيوانات واللحوم الأساسية", german: "das Hühnerfleisch", arabic: "لحم الدجاج (عام)", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/651856/1742982004/651856_main.jpg" },

{ id: 13, category: "الحيوانات واللحوم الأساسية", german: "das Hähnchen", plural: "die Hähnchen", arabic: "فراخ / دجاج صغير (للأكل غالباً)", img: "https://static.srpcdigital.com/styles/1037xauto/public/2024-06/695167.jpeg.webp" },
{ id: 14, category: "الحيوانات واللحوم الأساسية", german: "das Hähnchenfleisch", arabic: "لحم الفراخ (شائع في الطبخ)", img: "https://png.pngtree.com/png-clipart/20240325/original/pngtree-chicken-meat-isolated-on-white-png-image_14681363.png" },

  { id: 15, category: "الحيوانات واللحوم الأساسية", german: "die Pute", plural: "die Puten", arabic: "الديك الرومي", img: "https://static.wikia.nocookie.net/animals/images/b/b3/Turkey.png/revision/latest?cb=20160421132729&path-prefix=ar" },
  { id: 16, category: "الحيوانات واللحوم الأساسية", german: "das Putenfleisch", arabic: "لحم الديك الرومي", img: "https://elmarada.org/wp-content/uploads/2020/10/2015_9_8_15_43_37_182.jpg" },

  { id: 17, category: "الحيوانات واللحوم الأساسية", german: "die Ente", plural: "die Enten", arabic: "البط", img: "https://png.pngtree.com/png-clipart/20240418/original/pngtree-male-mallard-duck-chatting-water-on-transparent-background-png-image_14882241.png" },
  { id: 18, category: "الحيوانات واللحوم الأساسية", german: "das Entenfleisch", arabic: "لحم البط", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLwVkJm9TNoYAuqMijPsJINq8YlLL_tDm-gBfLvZaSeQ&s=10" },

  { id: 19, category: "الحيوانات واللحوم الأساسية", german: "die Gans", plural: "die Gänse", arabic: "الأوز", img: "https://png.pngtree.com/png-clipart/20250507/original/pngtree-a-realistic-plush-style-white-goose-with-curved-neck-detailed-feathers-png-image_20941107.png" },
  { id: 20, category: "الحيوانات واللحوم الأساسية", german: "das Gänsefleisch", arabic: "لحم الأوز", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/672805/1771837200/672805_1.jpg" },

  { id: 21, category: "الحيوانات واللحوم الأساسية", german: "das Kaninchen", plural: "die Kaninchen", arabic: "الأرنب", img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=250&q=80" },
  { id: 22, category: "الحيوانات واللحوم الأساسية", german: "das Kaninchenfleisch", arabic: "لحم الأرانب", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=250&q=80" },

  { id: 23, category: "الحيوانات واللحوم الأساسية", german: "die Taube", plural: "die Tauben", arabic: "الحمام", img: "https://images.unsplash.com/photo-1555169062-013468b47731?w=250&q=80" },
  { id: 24, category: "الحيوانات واللحوم الأساسية", german: "das Taubenfleisch", arabic: "لحم الحمام", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=250&q=80" },

  { id: 25, category: "الحيوانات واللحوم الأساسية", german: "der Strauß", plural: "die Strauße", arabic: "النّعام", img: "https://images.unsplash.com/photo-1518467166778-b88f373ffec7?w=250&q=80" },
  { id: 26, category: "الحيوانات واللحوم الأساسية", german: "das Straußenfleisch", arabic: "لحم النّعام", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=250&q=80" },

  { id: 27, category: "الحيوانات واللحوم الأساسية", german: "das Kamel", plural: "die Kamele", arabic: "الجَمل", img: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=250&q=80" },
  { id: 28, category: "الحيوانات واللحوم الأساسية", german: "das Kamelfleisch", arabic: "لحم الجِمال", img: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=250&q=80" },

  { id: 29, category: "الحيوانات واللحوم الأساسية", german: "das Schwein", plural: "die Schweine", arabic: "الخنزير", img: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=250&q=80" },
  { id: 30, category: "الحيوانات واللحوم الأساسية", german: "das Schweinefleisch", arabic: "لحم الخنزير", img: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=250&q=80" },

  // ثانياً: الأجزاء والمنتجات الأخرى
  { id: 31, category: "الأجزاء والمنتجات الأخرى", german: "die Hähnchenbrust", plural: "die Hähnchenbrüste", arabic: "صدور الدجاج", img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=250&q=80" },
  { id: 32, category: "الأجزاء والمنتجات الأخرى", german: "der Hähnchenschenkel", plural: "die Hähnchenschenkel", arabic: "ورك الدجاج", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=250&q=80" },
  { id: 33, category: "الأجزاء والمنتجات الأخرى", german: "der Hähnchenflügel", plural: "die Hähnchenflügel", arabic: "جناح الدجاج", img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=250&q=80" },
  { id: 34, category: "الأجزاء والمنتجات الأخرى", german: "das Hackfleisch", arabic: "اللحم المفروم", img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=250&q=80" },
  { id: 35, category: "الأجزاء والمنتجات الأخرى", german: "die Frikadelle", plural: "die Frikadellen", arabic: "كفتة / قرص لحم", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=250&q=80" },
  { id: 36, category: "الأجزاء والمنتجات الأخرى", german: "die Wurst", plural: "die Würstchen", arabic: "النقانق / السُجق", img: "https://images.unsplash.com/photo-1595486843635-23f5670b829d?w=250&q=80" },
  { id: 37, category: "الأجزاء والمنتجات الأخرى", german: "die Leber", plural: "die Lebern", arabic: "الكبد", img: "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=250&q=80" },
  { id: 38, category: "الأجزاء والمنتجات الأخرى", german: "das Fett", arabic: "الدهن / الشحم", img: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=250&q=80" },

  // الإضافات المستخرجة من الصورة المرفقة (أجزاء الدجاج)
  { id: 44, category: "الأجزاء والمنتجات الأخرى", german: "der Oberschenkel", plural: "die Oberschenkel", arabic: "الفخذ العلوي للدجاج", img: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=250&q=80" },
  { id: 45, category: "الأجزاء والمنتجات الأخرى", german: "die Keule", plural: "die Keulen", arabic: "الورك الكامل للدجاج (العلوي والساق)", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=250&q=80" },
  { id: 46, category: "الأجزاء والمنتجات الأخرى", german: "die Innereien", plural: "die Innereien", arabic: "الأعضاء الداخلية (قلب، كبد، القوانص وغيرها)", img: "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=250&q=80" },
  { id: 47, category: "الأجزاء والمنتجات الأخرى", german: "die Brust", plural: "die Brüste", arabic: "صدر الدجاج", img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=250&q=80" },
  { id: 48, category: "الأجزاء والمنتجات الأخرى", german: "das Herz", plural: "die Herzen", arabic: "قلب الدجاج", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=250&q=80" },
  { id: 49, category: "الأجزاء والمنتجات الأخرى", german: "die Unterkeule", plural: "die Unterkeulen", arabic: "ساق الدجاج (الجزء السفلي للورك)", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=250&q=80" },
  { id: 50, category: "الأجزاء والمنتجات الأخرى", german: "die Flügel", plural: "die Flügel", arabic: "أجنحة الدجاج", img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=250&q=80" },
  { id: 51, category: "الأجزاء والمنتجات الأخرى", german: "der Hals", plural: "die Hälse", arabic: "رقبة الدجاج", img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=250&q=80" },
  { id: 52, category: "الأجزاء والمنتجات الأخرى", german: "die Hühnerfüße", plural: "die Hühnerfüße", arabic: "أرجل الدجاج", img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=250&q=80" },
  { id: 53, category: "الأجزاء والمنتجات الأخرى", german: "das ganze Hähnchen", plural: "die ganzen Hähnchen", arabic: "دجاجة كاملة", img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=250&q=80" },

  // ثالثاً: الشرائح والقطع والمنتجات الخاصة
  { id: 39, category: "الشرائح والقطع والمنتجات الخاصة", german: "das Steak", plural: "die Steaks", arabic: "شريحة لحم (ستيك)", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=250&q=80" },
  { id: 40, category: "الشرائح والقطع والمنتجات الخاصة", german: "das Filet", plural: "die Filets", arabic: "فيليه", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=250&q=80" },
  { id: 41, category: "الشرائح والقطع والمنتجات الخاصة", german: "das Schnitzelfleisch", arabic: "شرائح اللحم (للسكالوب)", img: "https://images.unsplash.com/photo-1514944298352-fff8fc9943d2?w=250&q=80" },
  { id: 42, category: "الشرائح والقطع والمنتجات الخاصة", german: "das Fleischstück", plural: "die Fleischstücke", arabic: "قطعة لحم", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=250&q=80" },
  { id: 43, category: "الشرائح والقطع والمنتجات الخاصة", german: "die Mortadella", arabic: "شرائح اللنشون / المرتديلا", img: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=250&q=80" }
];

export default function AllAdjectivesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8; // صوت بطيء وواضح
      window.speechSynthesis.speak(utterance);
    }
  };

  // دالة لاستخراج الأداة ولونها وتنسيق الشارة (Badge)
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

  const filteredMeat = animalsAndMeatData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  const meatCategoriesGrouped = [
    'الحيوانات واللحوم الأساسية',
    'الأجزاء والمنتجات الأخرى',
    'الشرائح والقطع والمنتجات الخاصة'
  ].reduce((acc, cat) => {
    acc[cat] = filteredMeat.filter((item) => item.category === cat);
    return acc;
  }, {});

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
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 12px;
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

        .level-section-title {
          width: 100%;
          text-align: center;
          font-size: 1rem;
          font-weight: bold;
          margin: 22px 0 12px 0;
          padding: 5px;
          border-bottom: 2px dashed currentColor;
          opacity: 0.9;
        }

        /* شبكة من عمودين متساوين تماماً زي الصورة */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          width: 100%;
          direction: ltr;
        }

        /* تصميم الكارت الواحد مطابق للصورة تماماً */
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

        /* الهيدر العلوي جوه الكارت: شارة الأداة في النص والسماعة على اليمين */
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

        /* حاوية الصورة المربعة بحواف ناعمة */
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

        /* الكلمة الألماني المفرد */
        .german-singular {
          font-size: 0.95rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          direction: ltr;
        }

        /* الكلمة الألماني الجمع تحتها */
        .german-plural {
          font-size: 0.85rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          margin-top: 2px;
          direction: ltr;
        }

        /* الترجمة العربي في الأسفل */
        .arabic-word {
          font-size: 0.82rem;
          font-weight: bold;
          color: #555555;
          margin-top: 6px;
          direction: rtl;
        }
      `}</style>

      <div className="page-container">
        <h1 className="page-title">قائمة الحيوانات واللحوم والشرائح</h1>

        {/* حقل البحث */}
        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن حيوان أو نوع لحم أو شريحة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* دليل ألوان الأدوات */}
        <div className="articles-legend" dir="rtl">
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#00bfff' }}></span> der (مذكر)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#22c55e' }}></span> das (محايد)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#ec4899' }}></span> die (مفرد مؤنث)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span> die (جمع)</span>
        </div>

        {/* عرض الأقسام والكروت بنظام عمودين */}
        {Object.keys(meatCategoriesGrouped).map((cat) => {
          const items = meatCategoriesGrouped[cat];
          if (items.length === 0) return null;

          return (
            <React.Fragment key={cat}>
              <div className="level-section-title">{cat}</div>
              <div className="cards-grid">
                {items.map((item) => {
                  const singularInfo = getArticleStyle(item.german, false);
                  const pluralInfo = item.plural ? getArticleStyle(item.plural, true) : null;

                  return (
                    <div
                      key={item.id}
                      className="single-card"
                      style={{ border: `2.5px solid ${singularInfo.color}` }}
                      onClick={() => speakGerman(item.plural ? `${item.german}, ${item.plural}` : item.german)}
                    >
                      {/* الشريط العلوي: شارة الأداة + أيقونة السماعة */}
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

                      {/* الصورة */}
                      <div className="img-wrapper">
                        <img src={item.img} alt={item.arabic} className="item-image" />
                      </div>

                      {/* الكلمة المفرد (الأداة ملونة والكلمة أسود) */}
                      <div className="german-singular">
                        <span style={{ color: singularInfo.color }}>{singularInfo.article}</span>{' '}
                        <span style={{ color: '#000000' }}>{singularInfo.word}</span>
                      </div>

                      {/* الكلمة الجمع تحتها بالبرتقالي لو موجودة */}
                      {pluralInfo && (
                        <div className="german-plural">
                          <span style={{ color: '#f97316' }}>{pluralInfo.article}</span>{' '}
                          <span style={{ color: '#000000' }}>{pluralInfo.word}</span>
                        </div>
                      )}

                      {/* الترجمة بالعربي */}
                      <div className="arabic-word">{item.arabic}</div>
                    </div>
                  );
                })}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}