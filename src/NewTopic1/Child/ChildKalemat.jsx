import React, { useState } from 'react';

const kindUndKindheitData = [
  { id: 1, article: 'das', word: 'Kind', arabic: 'الطفل', sentences: [{ german: 'Das Kind spielt im Zimmer.', arabic: 'الطفل يلعب في الغرفة.' }, { german: 'Wir helfen dem Kind.', arabic: 'نحن نساعد الطفل.' }] },
  { id: 2, article: 'die', word: 'Kindheit', arabic: 'الطفولة', sentences: [{ german: 'Die Kindheit vergeht schnell.', arabic: 'الطفولة تمر بسرعة.' }, { german: 'Ich habe schöne Erinnerungen an meine Kindheit.', arabic: 'لدي ذكريات جميلة عن طفولتي.' }] },
  { id: 3, article: 'das', word: 'Baby', arabic: 'الرضيع', sentences: [{ german: 'Das Baby schläft ruhig.', arabic: 'الرضيع ينام بهدوء.' }, { german: 'Das Baby trinkt Milch.', arabic: 'الرضيع يشرب الحليب.' }] },
  { id: 4, article: 'der', word: 'Säugling', arabic: 'الرضيع', sentences: [{ german: 'Der Säugling braucht viel Ruhe.', arabic: 'الرضيع يحتاج إلى راحة كثيرة.' }, { german: 'Der Arzt untersucht den Säugling.', arabic: 'الطبيب يفحص الرضيع.' }] },
  { id: 5, article: 'das', word: 'Kleinkind', arabic: 'الطفل الصغير', sentences: [{ german: 'Das Kleinkind lernt laufen.', arabic: 'الطفل الصغير يتعلم المشي.' }, { german: 'Das Kleinkind malt gern.', arabic: 'الطفل الصغير يحب الرسم.' }] },
  { id: 6, article: 'das', word: 'Neugeborene', arabic: 'المولود الجديد', sentences: [{ german: 'Das Neugeborene ist sehr klein.', arabic: 'المولود الجديد صغير جدًا.' }, { german: 'Wir besuchen das Neugeborene.', arabic: 'نزور المولود الجديد.' }] },
  { id: 7, article: 'der', word: 'Junge', arabic: 'الولد', sentences: [{ german: 'Der Junge fährt Fahrrad.', arabic: 'الولد يركب الدراجة.' }, { german: 'Der Junge spielt im Hof.', arabic: 'الولد يلعب في الفناء.' }] },
  { id: 8, article: 'das', word: 'Mädchen', arabic: 'البنت', sentences: [{ german: 'Das Mädchen liest ein Buch.', arabic: 'البنت تقرأ كتابًا.' }, { german: 'Das Mädchen singt schön.', arabic: 'البنت تغني بشكل جميل.' }] },
  { id: 9, article: 'der', word: 'Jugendliche', arabic: 'المراهق', sentences: [{ german: 'Der Jugendliche treibt Sport.', arabic: 'المراهق يمارس الرياضة.' }, { german: 'Viele Jugendliche treffen sich gern.', arabic: 'كثير من المراهقين يحبون اللقاء.' }] },
  { id: 10, article: 'der', word: 'Teenager', arabic: 'المراهق', sentences: [{ german: 'Der Teenager hört Musik.', arabic: 'المراهق يستمع إلى الموسيقى.' }, { german: 'Der Teenager ist aktiv.', arabic: 'المراهق نشيط.' }] },
  { id: 11, article: 'die', word: 'Schwangerschaft', arabic: 'الحمل', sentences: [{ german: 'Die Schwangerschaft dauert neun Monate.', arabic: 'الحمل يستمر تسعة أشهر.' }, { german: 'Sie geht zur Kontrolle in der Schwangerschaft.', arabic: 'هي تذهب للمتابعة أثناء الحمل.' }] },
  { id: 12, article: 'die', word: 'Geburt', arabic: 'الولادة', sentences: [{ german: 'Die Geburt war im Krankenhaus.', arabic: 'الولادة كانت في المستشفى.' }, { german: 'Alle freuen sich auf die Geburt.', arabic: 'الجميع يفرح بالولادة.' }] },
  { id: 13, article: 'die', word: 'Entbindung', arabic: 'الوضع', sentences: [{ german: 'Die Entbindung verlief gut.', arabic: 'الوضع مرّ بشكل جيد.' }, { german: 'Die Station für Entbindung ist oben.', arabic: 'قسم الولادة في الأعلى.' }] },
  { id: 14, article: 'die', word: 'Hebamme', arabic: 'القابلة', sentences: [{ german: 'Die Hebamme hilft der Mutter.', arabic: 'القابلة تساعد الأم.' }, { german: 'Wir sprechen mit der Hebamme.', arabic: 'نتحدث مع القابلة.' }] },
  { id: 15, article: 'die', word: 'Windel', arabic: 'الحفاضة', sentences: [{ german: 'Ich wechsle die Windel.', arabic: 'أغير الحفاضة.' }, { german: 'Die Windeln liegen im Schrank.', arabic: 'الحفاضات في الخزانة.' }] },
  { id: 16, article: 'der', word: 'Schnuller', arabic: 'المصاصة', sentences: [{ german: 'Das Baby sucht seinen Schnuller.', arabic: 'الرضيع يبحث عن مصاصته.' }, { german: 'Ich wasche den Schnuller.', arabic: 'أغسل المصاصة.' }] },
  { id: 17, article: 'die', word: 'Flasche', arabic: 'الرضاعة', sentences: [{ german: 'Das Baby bekommt die Flasche.', arabic: 'الرضيع يأخذ الرضاعة.' }, { german: 'Die Flasche ist warm.', arabic: 'الرضاعة دافئة.' }] },
  { id: 18, article: 'die', word: 'Babynahrung', arabic: 'غذاء الرضيع', sentences: [{ german: 'Wir kaufen Babynahrung im Markt.', arabic: 'نشتري غذاء الرضيع من المتجر.' }, { german: 'Die Babynahrung ist gesund.', arabic: 'غذاء الرضيع صحي.' }] },
  { id: 19, article: 'der', word: 'Kinderwagen', arabic: 'عربة الأطفال', sentences: [{ german: 'Der Kinderwagen steht im Flur.', arabic: 'عربة الأطفال في الممر.' }, { german: 'Wir schieben den Kinderwagen im Park.', arabic: 'ندفع عربة الأطفال في الحديقة.' }] },
  { id: 20, article: 'der', word: 'Kinderarzt', arabic: 'طبيب الأطفال', sentences: [{ german: 'Wir haben einen Termin beim Kinderarzt.', arabic: 'لدينا موعد عند طبيب الأطفال.' }, { german: 'Der Kinderarzt ist sehr nett.', arabic: 'طبيب الأطفال لطيف جدًا.' }] },
  { id: 21, article: 'die', word: 'Impfung', arabic: 'التطعيم', sentences: [{ german: 'Die Impfung ist wichtig.', arabic: 'التطعيم مهم.' }, { german: 'Heute bekommt das Kind eine Impfung.', arabic: 'اليوم يأخذ الطفل تطعيمًا.' }] },
  { id: 22, article: 'die', word: 'Entwicklung', arabic: 'النمو', sentences: [{ german: 'Die Entwicklung des Kindes ist gut.', arabic: 'نمو الطفل جيد.' }, { german: 'Wir beobachten die Entwicklung.', arabic: 'نحن نتابع النمو.' }] },
  { id: 23, article: 'das', word: 'Wachstum', arabic: 'النمو', sentences: [{ german: 'Das Wachstum ist normal.', arabic: 'النمو طبيعي.' }, { german: 'Gutes Essen hilft beim Wachstum.', arabic: 'الطعام الجيد يساعد في النمو.' }] },
  { id: 24, article: 'das', word: 'Krabbeln', arabic: 'الحبو', sentences: [{ german: 'Das Krabbeln trainiert die Muskeln.', arabic: 'الحبو يقوي العضلات.' }, { german: 'Das Baby fängt mit dem Krabbeln an.', arabic: 'الرضيع يبدأ بالحبو.' }] },
  { id: 25, article: 'das', word: 'Laufen', arabic: 'المشي', sentences: [{ german: 'Das Laufen fällt ihm leicht.', arabic: 'المشي أصبح سهلًا عليه.' }, { german: 'Beim Laufen hält sie meine Hand.', arabic: 'أثناء المشي تمسك بيدي.' }] },
  { id: 26, article: 'das', word: 'Sprechen', arabic: 'الكلام', sentences: [{ german: 'Das Sprechen üben wir jeden Tag.', arabic: 'نتدرب على الكلام كل يوم.' }, { german: 'Das Kind lernt das Sprechen.', arabic: 'الطفل يتعلم الكلام.' }] },
  { id: 27, article: 'das', word: 'Spielen', arabic: 'اللعب', sentences: [{ german: 'Das Spielen macht Spaß.', arabic: 'اللعب ممتع.' }, { german: 'Beim Spielen lachen alle.', arabic: 'أثناء اللعب يضحك الجميع.' }] },
  { id: 28, article: 'das', word: 'Spielzeug', arabic: 'اللعبة', sentences: [{ german: 'Das Spielzeug liegt auf dem Boden.', arabic: 'اللعبة على الأرض.' }, { german: 'Räum dein Spielzeug auf.', arabic: 'رتب ألعابك.' }] },
  { id: 29, article: 'die', word: 'Puppe', arabic: 'الدمية', sentences: [{ german: 'Die Puppe hat braune Haare.', arabic: 'الدمية شعرها بني.' }, { german: 'Das Mädchen spielt mit der Puppe.', arabic: 'البنت تلعب بالدمية.' }] },
  { id: 30, article: 'der', word: 'Teddybär', arabic: 'دبدوب', sentences: [{ german: 'Der Teddybär ist weich.', arabic: 'الدبدوب ناعم.' }, { german: 'Er schläft mit seinem Teddybär.', arabic: 'هو ينام مع دبدوبه.' }] },
  { id: 31, article: 'das', word: 'Puzzle', arabic: 'البازل', sentences: [{ german: 'Das Puzzle hat tausend Teile.', arabic: 'البازل به ألف قطعة.' }, { german: 'Wir machen zusammen ein Puzzle.', arabic: 'نركب بازل معًا.' }] },
  { id: 32, article: 'das', word: 'Lego', arabic: 'الليغو', sentences: [{ german: 'Mit Lego bauen wir ein Haus.', arabic: 'بالليغو نبني منزلًا.' }, { german: 'Das Lego ist bunt.', arabic: 'الليغو ملون.' }] },
  { id: 33, article: 'das', word: 'Märchen', arabic: 'حكاية خرافية', sentences: [{ german: 'Abends lese ich ein Märchen vor.', arabic: 'مساءً أقرأ حكاية خرافية.' }, { german: 'Kinder lieben Märchen.', arabic: 'الأطفال يحبون الحكايات.' }] },
  { id: 34, article: 'das', word: 'Schlaflied', arabic: 'أغنية للنوم', sentences: [{ german: 'Sie singt ein Schlaflied.', arabic: 'هي تغني أغنية للنوم.' }, { german: 'Das Schlaflied ist leise.', arabic: 'أغنية النوم هادئة.' }] },
  { id: 35, article: 'die', word: 'Kinderbetreuung', arabic: 'رعاية الأطفال', sentences: [{ german: 'Die Kinderbetreuung ist gut organisiert.', arabic: 'رعاية الأطفال منظمة جيدًا.' }, { german: 'Wir suchen eine Kinderbetreuung.', arabic: 'نبحث عن رعاية للأطفال.' }] },
  { id: 36, article: 'die', word: 'Adoption', arabic: 'التبني', sentences: [{ german: 'Die Adoption dauerte ein Jahr.', arabic: 'التبني استغرق عامًا.' }, { german: 'Sie denken über eine Adoption nach.', arabic: 'هم يفكرون في التبني.' }] }
];

export default function KindUndKindheitPage() {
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

  const filteredData = kindUndKindheitData.filter(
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

      <h1 className="page-title">الطفل والأطفال والطفولة (36 عنصرًا)</h1>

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