import React, { useState } from 'react';

const fridgeItemsData = [
  // أولاً: اللحوم والدواجن والأسماك واللانشون
  { id: 1, german: "das Rindfleisch", arabic: "لحم البقر", img: "https://cdn.mafrservices.com/sys-master-root/h5e/ha8/30490083688478/439753_main.jpg" },
  { id: 2, german: "das Lammfleisch", arabic: "لحم خروف", img: "https://png.pngtree.com/png-clipart/20250513/original/pngtree-raw-lamb-leg-fresh-cut-of-mutton-prime-meat-png-image_20958157.png" },
  { id: 3, german: "das Hähnchenfleisch", arabic: "لحم دجاج", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/651856/1742982004/651856_main.jpg" },
  { id: 4, german: "der Fisch", plural: "die Fische", arabic: "سمك", img: "https://elrayesibnhamido.com/wp-content/uploads/2023/06/%D8%B3%D9%87%D9%84%D9%8A%D8%A9.webp" },
  { id: 5, german: "die Wurst", plural: "die Würste", arabic: "النقانق / السجق", img: "https://ar.greenfreshfood.com/storage/uploads/images/202302/22/1677032331_woEkuWF2EF.jpg" },
  { id: 6, german: "die Mortadella", plural: "die Mortadellen", arabic: "لانشون / مرتديلا", img: "https://cdn.mafrservices.com/sys-master-root/hda/h74/17285713690654/372200_main.jpg" },
  { id: 7, german: "die Putenbrust", plural: "die Putenbrüste", arabic: "لانشون ديك رومي", img: "https://cdnprod.mafretailproxy.com/sys-master-root/hba/hf5/14623775293470/318628_main.jpg_480Wx480H" },

  // ثانياً: منتجات الألبان والأجبان والبيض
  { id: 8, german: "die Milch", arabic: "حليب", img: "https://png.pngtree.com/png-clipart/20230923/original/pngtree-a-truetolife-glass-of-milk-casts-shadow-against-a-white-background-png-image_12666904.png" },
  { id: 9, german: "die Butter", arabic: "زبدة", img: "https://cdn.mafrservices.com/sys-master-root/haf/hc2/9342285905950/512684_main.jpg" },
  { id: 10, german: "der Käse", plural: "die Käse", arabic: "جبن أصفر", img: "https://cdn.mafrservices.com/sys-master-root/h30/ha5/9342441848862/361279_main.jpg?im=Resize=480" },
  { id: 11, german: "der Frischkäse", arabic: "جبن كريمي", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9uxrK8Sswo2pnBSiiI50RGpFN__AizRZQ_KXYK8bCBg&s" },
  { id: 12, german: "der Quark", arabic: "جبن أبيض كريمي (قريش)", img: "https://cdn.mafrservices.com/sys-master-root/h3b/hef/30100589412382/327039_main.jpg" },
  { id: 13, german: "der Yogurt", plural: "die Yogurts", arabic: "زبادي", img: "https://upload.wikimedia.org/wikipedia/commons/2/23/Cacik-1.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 14, german: "das Ei", plural: "die Eier", arabic: "بيضة / بيض", img: "https://png.pngtree.com/png-clipart/20250501/original/pngtree-clean-egg-image-with-shine-realistic-and-fresh-kitchen-visual-png-image_20913885.png" },
  { id: 15, german: "die Sahne", arabic: "كريمة طازجة / قشطة", img: "https://www.yenersway.com/wp-content/uploads/2026/09/rich-cream-20260925164109.jpg" },

  // ثالثاً: الخضروات
  { id: 19, german: "das Gemüse", arabic: "خضروات", img: "https://agri.ahram.org.eg/Media/News/2025/8/27/19_2025-638918885285549714-554.jpg" },
  { id: 20, german: "der Salat", plural: "die Salate", arabic: "خس / سلاطة", img: "https://images.matjrah.online/1404/image/catalog/1759996814-1757157732-1750698071-%D8%AE%D8%B3%20%D8%A8%D9%84%D8%AF%D9%8A%20%D8%B7%D8%A8%D9%82%20-1100x1100w-1100x1100-1100x1100.jpg" },
  { id: 21, german: "die Gurke", plural: "die Gurken", arabic: "خيار", img: process.env.PUBLIC_URL + "/9.jpeg" },
  { id: 22, german: "die Tomate", plural: "die Tomaten", arabic: "طماطم", img: "https://cdn.mafrservices.com/sys-master-root/h6d/he2/13754262978590/1767482_main.jpg" },
  { id: 23, german: "die Paprika", plural: "die Paprikas", arabic: "فلفل حلو", img: "https://cdn.mafrservices.com/sys-master-root/h07/hd0/28721378885662/583821_main.jpg" },
  { id: 24, german: "die Karotte", plural: "die Karotten", arabic: "جزر", img: "https://5.imimg.com/data5/SELLER/Default/2025/3/495997683/HX/FF/FQ/66789684/fresh-vegetables-carrot-1000x1000.jpg" },
  { id: 25, german: "die Kartoffel", plural: "die Kartoffeln", arabic: "بطاطس", img: "https://www.expoegypt.gov.eg/uploads/2024/01/65b3f0ae5bebf.jpg" },
  { id: 26, german: "die Zwiebel", plural: "die Zwiebeln", arabic: "بصل", img: "https://mozare3.net/wp-content/uploads/2024/04/Red-Onion.jpg" },
  { id: 27, german: "die Zucchini", plural: "die Zucchinis", arabic: "كوسة", img: "https://png.pngtree.com/png-vector/20241219/ourlarge/pngtree-zucchini-vegetable-3d-clipart-png-image_14814185.png" },
  { id: 28, german: "die Aubergine", plural: "die Auberginen", arabic: "باذنجان", img: "https://kumquaty.com/public/uploads/all/6sjUgfAB8mDOjn7KqDtrWWjBq9GKPynkzsN4KRhD.jpg" },
  // { id: 29, german: "der Brokkoli", plural: "die Brokkolis", arabic: "بروكلي", img: "https://i.ebayimg.com/images/g/kGAAAOSwGUlm7DIT/s-l1600.webp" },
  { id: 30, german: "der Spinat", arabic: "سبانخ", img: "https://images.matjrah.online/1404/image/cache/catalog/1751117359-%D8%B3%D8%A8%D8%A7%D9%86%D8%AE-1100x1100.png" },

  // رابعاً: الفواكه وعصائرها والمربى
  { id: 69, german: "das Obst", arabic: "فواكه", img: "https://i.ebayimg.com/images/g/hdUAAOSwZWVm7yhO/s-l960.webp" },
  { id: 66, german: "der Obstsaft", plural: "die Obstsäfte", arabic: "عصير فواكه", img: "https://png.pngtree.com/png-clipart/20240403/original/pngtree-fruit-smoothie-glass-with-some-fruits-of-cocktail-berries-and-png-image_14745306.png" },
  { id: 16, german: "der Apfel", plural: "die Äpfel", arabic: "تفاحة", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5X7UOE_VSok4cFejjVF6G9vCZRY3_e1Try0yx_pFQzA&s" },
  { id: 57, german: "der Apfelsaft", plural: "die Apfelsäfte", arabic: "عصير تفاح", img: "https://png.pngtree.com/png-vector/20251101/ourmid/pngtree-fresh-apple-juice-a-refreshing-and-healthy-drink-transparent-background-png-image_17863196.webp" },
  { id: 58, german: "die Mango", plural: "die Mangos", arabic: "مانجو", img: "https://egyptianwatermelon.com/wp-content/uploads/2026/01/%D9%85%D8%A7%D9%86%D8%AC%D9%88-%D9%86%D8%B9%D9%88%D9%85%D9%8A.webp" },
  { id: 60, german: "der Mangosaft", plural: "die Mangosäfte", arabic: "عصير مانجو", img: "https://png.pngtree.com/png-vector/20260330/ourmid/pngtree-mango-juice-drink-png-image_19004105.webp" },
  { id: 59, german: "die Zitrone", plural: "die Zitronen", arabic: "ليمون", img: "https://www.justfood.tv/UserFiles/t-3-4-7-2016.jpg" },
  { id: 61, german: "der Zitronensaft", plural: "die Zitronensäfte", arabic: "عصير ليمون", img: "https://png.pngtree.com/png-clipart/20240612/original/pngtree-delicious-lemon-juice-in-summer-png-image_15305892.png" },
  { id: 17, german: "die Banane", plural: "die Bananen", arabic: "موزة", img: "https://q8eg.com/wp-content/uploads/2022/08/20246.imgcache.jpg" },
  { id: 18, german: "die Orange", plural: "die Orangen", arabic: "برتقالة", img: "https://png.pngtree.com/png-clipart/20190515/original/pngtree-orange-png-png-image_3619070.jpg" },
  { id: 56, german: "die Erdbeere", plural: "die Erdbeeren", arabic: "فراولة", img: "https://png.pngtree.com/png-clipart/20250105/original/pngtree-red-strawberry-graphic-with-shiny-details-png-image_18768074.png" },
  { id: 55, german: "die Erdbeermarmelade", plural: "die Erdbeermarmeladen", arabic: "مربى فراولة", img: "https://cdn.salla.sa/vXbQgz/7dcc08df-ec2a-4dfe-a772-4cdbea802481-875x1000-xXnkrWD7QOmTOAM2aUxwXEwzhukFvZHfvjbKNFC4.webp" },
  { id: 62, german: "die Ananas", plural: "die Ananas", arabic: "أناناس", img: "https://www.kumquaty.com/public/uploads/all/m19DsPrMfdiPZi8SnFTWbhnijpDOVE2AN9bdCxWt.jpg" },
  { id: 63, german: "die Kiwi", plural: "die Kiwis", arabic: "كيوي", img: "https://www.elsupplier.com/_next/image?url=https%3A%2F%2Fportal.elsupplier.com%2Fbackend%2Fpublic%2Fstorage%2Fproducts%2F1581326065.jpeg&w=640&q=50" },
  { id: 64, german: "die Guave", plural: "die Guaven", arabic: "جوافة", img: "https://alahmadiashop.com/eg/wp-content/uploads/2019/11/082-guava.jpg" },
  { id: 65, german: "der Granatapfel", plural: "die Granatäpfel", arabic: "رمان", img: "https://png.pngtree.com/background/20250120/original/pngtree-ripe-pomegranate-fruit-fresh-picture-image_15405041.jpg" },
  { id: 70, german: "die Marmelade", plural: "die Marmeladen", arabic: "مربى", img: "https://cdn.mafrservices.com/pim-content/UAE/media/product/1268112/1777971000/1268112_main.jpg" },

  // خامساً: المشروبات والعصائر العامة
  { id: 45, german: "das Wasser", arabic: "ماء بارد", img: "https://png.pngtree.com/png-clipart/20241005/original/pngtree-a-glass-of-water-png-image_16201009.png" },
  { id: 67, german: "der Tee", plural: "die Tees", arabic: "شاي", img: "https://i.ebayimg.com/images/g/ww4AAOSweY9i5JW3/s-l1600.webp" },
  { id: 68, german: "der Kaffee", plural: "die Kaffees", arabic: "قهوة", img: "https://i.ebayimg.com/images/g/iuEAAOSwotVkbz8K/s-l1600.webp" },
  { id: 46, german: "der Saft", plural: "die Säfte", arabic: "عصير", img: "https://png.pngtree.com/png-vector/20260428/ourmid/pngtree-refreshing-layered-strawberry-and-mango-smoothie-with-mint-straw-png-image_19193056.webp" },
  { id: 47, german: "die Cola", plural: "die Colas", arabic: "مشروب غازي (كولا)", img: "https://png.pngtree.com/png-vector/20240708/ourmid/pngtree-3d-tin-soft-drink-metal-can-on-transparent-background-png-image_13030384.png" },

  // سادساً: البقالة، المعلبات والصوصات
  { id: 31, german: "die Schokolade", arabic: "شوكولاتة", img: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Chocolate.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 32, german: "das Öl", arabic: "زيت طعام", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyFcHg-aspLchIFJzZnE5hD36LamA__vyoOKO3i_69LQ&s" },
  { id: 33, german: "das Mehl", arabic: "دقيق / طحين", img: "https://png.pngtree.com/png-clipart/20250228/original/pngtree-whole-wheat-flour-and-natural-grains-for-baking-cooking-png-image_20535334.png" },
  { id: 34, german: "der Zucker", arabic: "سكر", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 35, german: "das Salz", arabic: "ملح", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 36, german: "der Reis", arabic: "أرز", img: "https://alhabeebmarket.com/storage/product/47758/8868.webp" },
  { id: 37, german: "die Nudeln", arabic: "مكرونة", img: "https://i.ebayimg.com/images/g/eH8AAeSw8P5p69sV/s-l1600.webp" },
  { id: 38, german: "die Fadennudeln", arabic: "شعيرية", img: "https://alkhan-mart.com/images/thumbs/0004561_-500_450.jpeg" },
  { id: 39, german: "die Konserve", plural: "die Konserven", arabic: "علبة معلبات عامة", img: "https://png.pngtree.com/png-vector/20250321/ourlarge/pngtree-an-open-metallic-tin-can-with-a-partially-detached-lid-the-png-image_15833905.png" },
  { id: 40, german: "die Dose Bohnen (Foul)", plural: "die Dosen Bohnen", arabic: "علبة فول معلب", img: "https://www.americanafoods.com/wp-content/uploads/2024/06/1191-CG-450g-Peeled-Fava-Beans-Chili-A.png" },
  { id: 41, german: "die Dose Bohnen (Fasolias)", plural: "die Dosen Bohnen", arabic: "علبة فاصوليا معلبة", img: "https://png.pngtree.com/png-clipart/20250116/original/pngtree-a-can-of-baked-beans-food-clipart-illustration-png-image_20210644.png" },
  { id: 42, german: "der Dosenmais", arabic: "ذرة حلوة معلبة", img: "https://png.pngtree.com/png-clipart/20250525/original/pngtree-canned-sweet-corn-isolated-on-clean-white-background-png-image_21075288.png" },
  { id: 43, german: "der Dosentunfisch", arabic: "تونة معلبة", img: "https://image.made-in-china.com/2f0j00DbIoAJOPkpue/185g-Easy-Open-Canned-Tuna-Fish-in-Vegetable-Oil-with-Best-Quality.webp" },
  { id: 44, german: "die Tomatenpaste", plural: "die Tomatenpasten", arabic: "معجون طماطم معلب", img: "https://img.waimaoniu.net/2266/2266-202102250857397424.jpeg?x-oss-process=image/format,webp" },
  { id: 48, german: "die Suppe", plural: "die Suppen", arabic: "شوربة / حساء (جاهز)", img: "https://almmedia.almarai.com/Recipes/Creamy-Chicken-and-Vegetable-Soup321202495757AM.webp" },
  { id: 49, german: "die Mayonnaise", plural: "die Mayonnaisen", arabic: "مايونيز", img: "https://png.pngtree.com/png-clipart/20241021/original/pngtree-mayonnaise-in-wooden-bowl-png-image_16448314.png" },
  { id: 50, german: "der Ketchup", plural: "die Ketchups", arabic: "كاتشب", img: "https://png.pngtree.com/png-clipart/20240923/original/pngtree-tomato-ketchup-in-small-bowl-png-image_16070069.png" },
  { id: 51, german: "der Senf", plural: "die Senfe", arabic: "مستردة / مسطردة", img: "https://thumbs.dreamstime.com/b/png-creamy-mustard-sauce-against-transparent-background-culinary-food-recipe-design-projects-png-creamy-mustard-sauce-381515201.jpg" },
  { id: 52, german: "die Tomatensoße", plural: "die Tomatensoßen", arabic: "صلصة الطماطم", img: "https://png.pngtree.com/png-clipart/20241208/original/pngtree-ketchup-on-bowl-png-image_17706544.png" },
  { id: 53, german: "der Honig", arabic: "عسل أبيض", img: "https://png.pngtree.com/png-clipart/20250116/original/pngtree-3d-beeswax-comb-design-on-transparent-background-png-image_19911097.png" },
  { id: 54, german: "der Zuckerrübensirup", arabic: "عسل أسود", img: "https://khayratalreef.com/wp-content/uploads/2024/12/%D8%B9%D8%B3%D9%84-%D8%A7%D8%B3%D9%88%D8%AF.jpg" }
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
                  {item.img && <img src={item.img} alt={item.arabic} className="item-image" />}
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