import React, { useState } from 'react';

const gebaeudeUndEinrichtungenData = [
  { id: 1, article: 'das', word: 'Hotel', arabic: 'الفندق', sentences: [{ german: 'Das Hotel ist schön.', arabic: 'الفندق جميل.' }, { german: 'Wir wohnen im Hotel.', arabic: 'نحن نقيم في الفندق.' }] },
  { id: 2, article: 'das', word: 'Krankenhaus', arabic: 'المستشفى', sentences: [{ german: 'Das Krankenhaus ist groß.', arabic: 'المستشفى كبير.' }, { german: 'Er arbeitet im Krankenhaus.', arabic: 'هو يعمل في المستشفى.' }] },
  { id: 3, article: 'die', word: 'Bank', arabic: 'البنك', sentences: [{ german: 'Die Bank ist offen.', arabic: 'البنك مفتوح.' }, { german: 'Ich gehe zur Bank.', arabic: 'أذهب إلى البنك.' }] },
  { id: 4, article: 'die', word: 'Apotheke', arabic: 'الصيدلية', sentences: [{ german: 'Die Apotheke ist nah.', arabic: 'الصيدلية قريبة.' }, { german: 'Ich kaufe Medizin in der Apotheke.', arabic: 'أشتري دواءً من الصيدلية.' }] },
  { id: 5, article: 'die', word: 'Schule', arabic: 'المدرسة', sentences: [{ german: 'Die Schule beginnt um acht.', arabic: 'المدرسة تبدأ الساعة الثامنة.' }, { german: 'Die Schule ist nah.', arabic: 'المدرسة قريبة.' }] },
  { id: 6, article: 'die', word: 'Universität', arabic: 'الجامعة', sentences: [{ german: 'Er studiert an der Universität.', arabic: 'هو يدرس في الجامعة.' }, { german: 'Die Universität ist groß.', arabic: 'الجامعة كبيرة.' }] },
  { id: 7, article: 'das', word: 'Restaurant', arabic: 'المطعم', sentences: [{ german: 'Das Essen im Restaurant ist lecker.', arabic: 'الطعام في المطعم لذيذ.' }, { german: 'Wir reservieren im Restaurant.', arabic: 'نحجز في المطعم.' }] },
  { id: 8, article: 'das', word: 'Café', arabic: 'الكافيه', sentences: [{ german: 'Wir trinken Kaffee im Café.', arabic: 'نشرب قهوة في الكافيه.' }, { german: 'Das Café ist gemütlich.', arabic: 'الكافيه مريح.' }] },
  { id: 9, article: 'der', word: 'Supermarkt', arabic: 'السوبر ماركت', sentences: [{ german: 'Wir kaufen im Supermarkt ein.', arabic: 'نتسوق من السوبر ماركت.' }, { german: 'Der Supermarkt ist nah.', arabic: 'السوبر ماركت قريب.' }] },
  { id: 10, article: 'die', word: 'Bäckerei', arabic: 'المخبز', sentences: [{ german: 'Ich kaufe Brot in der Bäckerei.', arabic: 'أشتري خبزًا من المخبز.' }, { german: 'Die Bäckerei riecht gut.', arabic: 'رائحة المخبز جميلة.' }] },
  { id: 11, article: 'die', word: 'Post', arabic: 'البريد', sentences: [{ german: 'Ich gehe zur Post.', arabic: 'أذهب إلى البريد.' }, { german: 'Die Post ist offen.', arabic: 'البريد مفتوح.' }] },
  { id: 12, article: 'die', word: 'Polizei', arabic: 'الشرطة', sentences: [{ german: 'Die Polizei hilft uns.', arabic: 'الشرطة تساعدنا.' }, { german: 'Ruf die Polizei.', arabic: 'اتصل بالشرطة.' }] },
  { id: 13, article: 'das', word: 'Museum', arabic: 'المتحف', sentences: [{ german: 'Das Museum öffnet um neun.', arabic: 'المتحف يفتح الساعة التاسعة.' }, { german: 'Das Museum ist interessant.', arabic: 'المتحف ممتع.' }] },
  { id: 14, article: 'das', word: 'Kino', arabic: 'السينما', sentences: [{ german: 'Der Film läuft im Kino.', arabic: 'الفيلم يُعرض في السينما.' }, { german: 'Wir gehen ins Kino.', arabic: 'نذهب إلى السينما.' }] },
  { id: 15, article: 'das', word: 'Theater', arabic: 'المسرح', sentences: [{ german: 'Heute gehen wir ins Theater.', arabic: 'اليوم نذهب إلى المسرح.' }, { german: 'Das Theater ist voll.', arabic: 'المسرح ممتلئ.' }] },
  { id: 16, article: 'die', word: 'Bibliothek', arabic: 'المكتبة', sentences: [{ german: 'Ich lerne in der Bibliothek.', arabic: 'أذاكر في المكتبة.' }, { german: 'Die Bibliothek ist leise.', arabic: 'المكتبة هادئة.' }] },
  { id: 17, article: 'die', word: 'Kirche', arabic: 'الكنيسة', sentences: [{ german: 'Die Kirche ist in der Mitte.', arabic: 'الكنيسة في المنتصف.' }, { german: 'Die Kirche hat einen Turm.', arabic: 'للكنيسة برج.' }] },
  { id: 18, article: 'die', word: 'Moschee', arabic: 'المسجد', sentences: [{ german: 'Die Moschee ist groß.', arabic: 'المسجد كبير.' }, { german: 'Ich gehe in die Moschee.', arabic: 'أذهب إلى المسجد.' }] },
  { id: 19, article: 'das', word: 'Büro', arabic: 'المكتب', sentences: [{ german: 'Mein Büro ist im zweiten Stock.', arabic: 'مكتبي في الطابق الثاني.' }, { german: 'Ich arbeite im Büro.', arabic: 'أعمل في المكتب.' }] },
  { id: 20, article: 'das', word: 'Geschäft', arabic: 'المحل', sentences: [{ german: 'Das Geschäft ist offen.', arabic: 'المحل مفتوح.' }, { german: 'Ich gehe ins Geschäft.', arabic: 'أذهب إلى المحل.' }] },
  { id: 21, article: 'der', word: 'Laden', arabic: 'المحل', sentences: [{ german: 'Der Laden schließt um acht.', arabic: 'المحل يغلق الساعة الثامنة.' }, { german: 'Der Laden ist klein.', arabic: 'المحل صغير.' }] },
  { id: 22, article: 'das', word: 'Einkaufszentrum', arabic: 'مركز التسوق', sentences: [{ german: 'Das Einkaufszentrum ist modern.', arabic: 'مركز التسوق حديث.' }, { german: 'Am Freitag gehe ich ins Einkaufszentrum.', arabic: 'يوم الجمعة أذهب إلى مركز التسوق.' }] },
  { id: 23, article: 'das', word: 'Gebäude', arabic: 'المبنى', sentences: [{ german: 'Das Gebäude ist hoch.', arabic: 'المبنى مرتفع.' }, { german: 'Das Gebäude ist modern.', arabic: 'المبنى حديث.' }] },
  { id: 24, article: 'das', word: 'Rathaus', arabic: 'مبنى البلدية', sentences: [{ german: 'Wo ist das Rathaus?', arabic: 'أين مبنى البلدية؟' }, { german: 'Das Rathaus ist in der Mitte.', arabic: 'مبنى البلدية في المنتصف.' }] },
  { id: 25, article: 'die', word: 'Feuerwehr', arabic: 'المطافئ', sentences: [{ german: 'Die Feuerwehr kommt schnell.', arabic: 'المطافئ تأتي بسرعة.' }, { german: 'Die Feuerwehr ist hier.', arabic: 'المطافئ هنا.' }] },
  { id: 26, article: 'der', word: 'Kindergarten', arabic: 'الحضانة', sentences: [{ german: 'Der Kindergarten ist nah.', arabic: 'الحضانة قريبة.' }, { german: 'Mein Kind geht in den Kindergarten.', arabic: 'طفلي يذهب إلى الحضانة.' }] },
  { id: 27, article: 'die', word: 'Tankstelle', arabic: 'محطة البنزين', sentences: [{ german: 'Die Tankstelle ist rechts.', arabic: 'محطة البنزين على اليمين.' }, { german: 'Wir tanken an der Tankstelle.', arabic: 'نملأ الوقود في محطة البنزين.' }] },
  { id: 28, article: 'die', word: 'Werkstatt', arabic: 'الورشة', sentences: [{ german: 'Das Auto ist in der Werkstatt.', arabic: 'السيارة في الورشة.' }, { german: 'Die Werkstatt repariert Wagen.', arabic: 'الورشة تصلح السيارات.' }] },
  { id: 29, article: 'das', word: 'Schwimmbad', arabic: 'حمام السباحة', sentences: [{ german: 'Im Sommer gehe ich ins Schwimmbad.', arabic: 'في الصيف أذهب إلى حمام السباحة.' }, { german: 'Das Schwimmbad ist sauber.', arabic: 'حمام السباحة نظيف.' }] },
  { id: 30, article: 'das', word: 'Stadion', arabic: 'الاستاد', sentences: [{ german: 'Das Stadion ist voll.', arabic: 'الاستاد ممتلئ.' }, { german: 'Das Spiel ist im Stadion.', arabic: 'المباراة في الاستاد.' }] },
  { id: 31, article: 'die', word: 'Firma', arabic: 'الشركة', sentences: [{ german: 'Ich arbeite in einer Firma.', arabic: 'أعمل في شركة.' }, { german: 'Die Firma ist bekannt.', arabic: 'الشركة معروفة.' }] },
  { id: 32, article: 'die', word: 'Fabrik', arabic: 'المصنع', sentences: [{ german: 'Die Fabrik ist groß.', arabic: 'المصنع كبير.' }, { german: 'Er arbeitet in der Fabrik.', arabic: 'هو يعمل في المصنع.' }] },
  { id: 33, article: 'der', word: 'Markt', arabic: 'السوق', sentences: [{ german: 'Der Markt ist am Samstag.', arabic: 'السوق يوم السبت.' }, { german: 'Auf dem Markt gibt es Obst.', arabic: 'في السوق توجد فاكهة.' }] },
  { id: 34, article: 'das', word: 'Kaufhaus', arabic: 'المول / متجر كبير', sentences: [{ german: 'Das Kaufhaus hat fünf Etagen.', arabic: 'المتجر الكبير له خمسة طوابق.' }, { german: 'Wir gehen ins Kaufhaus.', arabic: 'نذهب إلى المتجر الكبير.' }] },
  { id: 35, article: 'die', word: 'Metzgerei', arabic: 'محل الجزارة', sentences: [{ german: 'Die Metzgerei ist gleich nebenan.', arabic: 'محل الجزارة بجوارنا مباشرة.' }, { german: 'Wir kaufen Fleisch in der Metzgerei.', arabic: 'نشتري لحمًا من محل الجزارة.' }] },
  { id: 36, article: 'die', word: 'Buchhandlung', arabic: 'المكتبة (لبيع الكتب)', sentences: [{ german: 'Ich suche ein Buch in der Buchhandlung.', arabic: 'أبحث عن كتاب في المكتبة.' }, { german: 'Die Buchhandlung ist groß.', arabic: 'المكتبة كبيرة.' }] },
  { id: 37, article: 'der', word: 'Blumenladen', arabic: 'محل الزهور', sentences: [{ german: 'Im Blumenladen gibt es Rosen.', arabic: 'في محل الزهور توجد ورود.' }, { german: 'Der Blumenladen ist schön.', arabic: 'محل الزهور جميل.' }] },
  { id: 38, article: 'der', word: 'Friseursalon', arabic: 'صالون الحلاقة', sentences: [{ german: 'Ich habe einen Termin im Friseursalon.', arabic: 'لدي موعد في صالون الحلاقة.' }, { german: 'Der Friseursalon ist offen.', arabic: 'صالون الحلاقة مفتوح.' }] },
  { id: 39, article: 'die', word: 'Boutique', arabic: 'البوتيك', sentences: [{ german: 'Die Boutique hat schöne Kleider.', arabic: 'البوتيك لديه ملابس جميلة.' }, { german: 'Die Boutique ist klein.', arabic: 'البوتيك صغير.' }] },
  { id: 40, article: 'die', word: 'Imbissbude', arabic: 'كشك الأكل السريع', sentences: [{ german: 'An der Imbissbude gibt es Pommes.', arabic: 'في كشك الأكل السريع توجد بطاطس.' }, { german: 'Die Imbissbude ist schnell.', arabic: 'كشك الأكل السريع سريع.' }] },
  { id: 41, article: 'die', word: 'Kneipe', arabic: 'البار', sentences: [{ german: 'Die Kneipe ist abends voll.', arabic: 'البار مزدحم مساءً.' }, { german: 'Die Kneipe ist in der Altstadt.', arabic: 'البار في المدينة القديمة.' }] },
  { id: 42, article: 'die', word: 'Galerie', arabic: 'المعرض الفني', sentences: [{ german: 'Die Galerie zeigt moderne Kunst.', arabic: 'المعرض يعرض فنًا حديثًا.' }, { german: 'Die Galerie ist offen.', arabic: 'المعرض مفتوح.' }] },
  { id: 43, article: 'der', word: 'Turm', arabic: 'البرج', sentences: [{ german: 'Der Turm ist sehr alt.', arabic: 'البرج قديم جدًا.' }, { german: 'Wir gehen auf den Turm.', arabic: 'نصعد إلى البرج.' }] },
  { id: 44, article: 'die', word: 'Burg', arabic: 'القلعة', sentences: [{ german: 'Die Burg steht auf dem Berg.', arabic: 'القلعة تقف على الجبل.' }, { german: 'Die Burg ist sehr alt.', arabic: 'القلعة قديمة جدًا.' }] },
  { id: 45, article: 'das', word: 'Denkmal', arabic: 'النصب التذكاري', sentences: [{ german: 'Das Denkmal ist bekannt.', arabic: 'النصب التذكاري معروف.' }, { german: 'Wir sehen das Denkmal.', arabic: 'نحن نرى النصب التذكاري.' }] },
  { id: 46, article: 'die', word: 'Synagoge', arabic: 'المعبد اليهودي', sentences: [{ german: 'Die Synagoge liegt im Zentrum.', arabic: 'المعبد اليهودي يقع في الوسط.' }, { german: 'Die Synagoge ist alt.', arabic: 'المعبد اليهودي قديم.' }] },
  { id: 47, article: 'der', word: 'Tempel', arabic: 'المعبد', sentences: [{ german: 'Wir besuchen den Tempel.', arabic: 'نحن نزور المعبد.' }, { german: 'Der Tempel ist ruhig.', arabic: 'المعبد هادئ.' }] }
];

export default function GebaeudeUndEinrichtungenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[()]/g, '').replace(/[|/–—]+/g, ', ').trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderArticle = (article) => {
    const colorMap = { der: '#00bfff', das: '#22c55e', die: '#ec4899' };
    if (!article || !colorMap[article]) return null;
    return <span style={{ color: colorMap[article], fontWeight: 'bold', marginRight: 6 }}>{article}</span>;
  };

  const filteredData = gebaeudeUndEinrichtungenData.filter(
    (item) =>
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.article.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      String(item.id).includes(searchTerm)
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 12px; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 22px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 28px; height: 22px; padding: 0 6px; border-radius: 999px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 10px; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; }
        .sentences-box { width: 100%; margin-top: 12px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 8px; }
        .sentence-row { width: 100%; padding: 8px 12px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); display: flex; flex-direction: column; gap: 3px; box-sizing: border-box; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.88rem; font-weight: 800; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.88rem; font-weight: 700; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 30px 6px; padding: 4px 16px; font-size: 0.75rem; font-weight: 900; color: #fff; cursor: pointer; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">المباني والمنشآت — Gebäude & Einrichtungen</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالرقم أو الكلمة الألمانية أو العربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const isOpen = !!openCards[item.id];
          return (
            <div key={item.id} className="vocab-card" onClick={() => speakGerman(`${item.article} ${item.word}`)}>
              <div className="item-number">{item.id}</div>
              <div className="top-speaker-badge">🔊</div>

              <div className="vocab-main-row">
                <div className="arabic-word">{item.arabic}</div>
                <div className="german-word">
                  {renderArticle(item.article)}
                  <span>{item.word}</span>
                </div>
              </div>

              {isOpen && item.sentences?.length > 0 && (
                <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                  {item.sentences.map((s, idx) => (
                    <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                      <div className="sentence-arabic">{s.arabic}</div>
                      <div className="sentence-german">{s.german}</div>
                    </div>
                  ))}
                </div>
              )}

              {item.sentences?.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}