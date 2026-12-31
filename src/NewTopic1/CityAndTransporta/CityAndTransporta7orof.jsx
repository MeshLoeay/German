import React, { useState } from 'react';

const praepositionenUndOrtsangabenData = [
  { id: 1, article: '', word: 'in', arabic: 'في / إلى داخل', sentences: [{ german: 'Ich bin in der Stadt.', arabic: 'أنا في المدينة.' }, { german: 'Wir gehen ins Kino.', arabic: 'نذهب إلى السينما.' }] },
  { id: 2, article: '', word: 'an', arabic: 'على / عند', sentences: [{ german: 'Wir warten an der Haltestelle.', arabic: 'ننتظر عند المحطة.' }, { german: 'Er studiert an der Universität.', arabic: 'هو يدرس في الجامعة.' }] },
  { id: 3, article: '', word: 'auf', arabic: 'على (سطح أفقي)', sentences: [{ german: 'Das Buch liegt auf dem Tisch.', arabic: 'الكتاب على الطاولة.' }, { german: 'Wir gehen auf den Turm.', arabic: 'نصعد إلى البرج.' }] },
  { id: 4, article: '', word: 'bei', arabic: 'عند / لدى', sentences: [{ german: 'Ich bin bei Freunden.', arabic: 'أنا عند أصدقاء.' }, { german: 'Bei Grün fahren wir.', arabic: 'عند الأخضر نتحرك.' }] },
  { id: 5, article: '', word: 'zu', arabic: 'إلى / عند', sentences: [{ german: 'Ich gehe zur Post.', arabic: 'أذهب إلى البريد.' }, { german: 'Wir fahren zum Bahnhof.', arabic: 'نذهب إلى المحطة.' }] },
  { id: 6, article: '', word: 'nach', arabic: 'بعد / إلى (مدينة أو دولة)', sentences: [{ german: 'Wir fliegen nach Berlin.', arabic: 'نسافر جوًا إلى برلين.' }, { german: 'Nach der Arbeit gehe ich heim.', arabic: 'بعد العمل أعود للبيت.' }] },
  { id: 7, article: '', word: 'von', arabic: 'من', sentences: [{ german: 'Der Zug kommt von München.', arabic: 'القطار قادم من ميونخ.' }, { german: 'Das ist ein Geschenk von ihm.', arabic: 'هذه هدية منه.' }] },
  { id: 8, article: '', word: 'aus', arabic: 'من (مصدر / خروج من الداخل)', sentences: [{ german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' }, { german: 'Wir steigen aus dem Bus.', arabic: 'ننزل من الباص.' }] },
  { id: 9, article: '', word: 'durch', arabic: 'من خلال / عبر', sentences: [{ german: 'Wir gehen durch den Park.', arabic: 'نمر عبر الحديقة.' }, { german: 'Er fährt durch den Tunnel.', arabic: 'هو يمر عبر النفق.' }] },
  { id: 10, article: '', word: 'um', arabic: 'حول / في تمام الساعة', sentences: [{ german: 'Wir gehen um den See.', arabic: 'نتمشى حول البحيرة.' }, { german: 'Der Zug fährt um acht.', arabic: 'القطار يغادر الساعة الثامنة.' }] },
  { id: 11, article: '', word: 'vor', arabic: 'قبل / أمام', sentences: [{ german: 'Wir warten vor dem Hotel.', arabic: 'ننتظر أمام الفندق.' }, { german: 'Vor der Reise packe ich.', arabic: 'قبل السفر أحزم أغراضي.' }] },
  { id: 12, article: '', word: 'hinter', arabic: 'وراء / خلف', sentences: [{ german: 'Der Parkplatz ist hinter dem Haus.', arabic: 'موقف السيارات خلف المنزل.' }, { german: 'Die Bank liegt hinter der Kirche.', arabic: 'البنك يقع خلف الكنيسة.' }] },
  { id: 13, article: '', word: 'über', arabic: 'فوق / عبر', sentences: [{ german: 'Die Brücke führt über den Fluss.', arabic: 'الجسر يمر فوق النهر.' }, { german: 'Wir gehen über die Straße.', arabic: 'نعبر الشارع.' }] },
  { id: 14, article: '', word: 'unter', arabic: 'تحت', sentences: [{ german: 'Der Tunnel geht unter dem Berg.', arabic: 'النفق يمر تحت الجبل.' }, { german: 'Die Tasche liegt unter dem Sitz.', arabic: 'الحقيبة تحت المقعد.' }] },
  { id: 15, article: '', word: 'entlang', arabic: 'على طول', sentences: [{ german: 'Wir gehen den Fluss entlang.', arabic: 'نمشي على طول النهر.' }, { german: 'Die Bäume stehen die Straße entlang.', arabic: 'الأشجار مصطفة على طول الشارع.' }] },
  { id: 16, article: '', word: 'vorne', arabic: 'قدام / في الأمام', sentences: [{ german: 'Mein Platz ist vorne.', arabic: 'مقعدي في الأمام.' }, { german: 'Vorne ist der Eingang.', arabic: 'المدخل في الأمام.' }] },
  { id: 17, article: '', word: 'hinten', arabic: 'ورا / في الخلف', sentences: [{ german: 'Hinten gibt es noch Plätze.', arabic: 'يوجد أماكن في الخلف.' }, { german: 'Der Koffer liegt hinten.', arabic: 'الحقيبة في الخلف.' }] },
  { id: 18, article: '', word: 'da', arabic: 'هناك / هنا', sentences: [{ german: 'Da ist der Bahnhof!', arabic: 'ها هي المحطة!' }, { german: 'Ich bin gleich da.', arabic: 'سأكون هناك حالًا.' }] },
  { id: 19, article: '', word: 'überall', arabic: 'في كل مكان', sentences: [{ german: 'Überall gibt es Cafés.', arabic: 'توجد مقاهٍ في كل مكان.' }, { german: 'Ich habe überall gesucht.', arabic: 'بحثت في كل مكان.' }] },
  { id: 20, article: '', word: 'nirgends', arabic: 'في أي مكان (لا)', sentences: [{ german: 'Nirgends ist ein Platz frei.', arabic: 'لا يوجد مكان فارغ في أي مكان.' }, { german: 'Ich finde den Schlüssel nirgends.', arabic: 'لا أجد المفتاح في أي مكان.' }] },
  { id: 21, article: '', word: 'in der Nähe', arabic: 'قريب / في الجوار', sentences: [{ german: 'Gibt es ein Hotel in der Nähe?', arabic: 'هل يوجد فندق قريب؟' }, { german: 'Die Apotheke ist in der Nähe.', arabic: 'الصيدلية قريبة.' }] },
  { id: 22, article: '', word: 'weit weg', arabic: 'بعيد جدًا', sentences: [{ german: 'Der Flughafen ist weit weg.', arabic: 'المطار بعيد جدًا.' }, { german: 'Das Dorf liegt weit weg.', arabic: 'القرية تقع بعيدًا.' }] },
  { id: 23, article: '', word: 'neben', arabic: 'بجانب', sentences: [{ german: 'Das Café ist neben der Bank.', arabic: 'الكافيه بجانب البنك.' }, { german: 'Ich sitze neben dir.', arabic: 'أجلس بجانبك.' }] },
  { id: 24, article: '', word: 'zwischen', arabic: 'بين', sentences: [{ german: 'Der Park liegt zwischen zwei Straßen.', arabic: 'الحديقة بين شارعين.' }, { german: 'Der Zug hält zwischen Berlin und München.', arabic: 'القطار يتوقف بين برلين وميونخ.' }] },
  { id: 25, article: '', word: 'gegenüber', arabic: 'مقابل / قبالة', sentences: [{ german: 'Die Post ist gegenüber dem Rathaus.', arabic: 'البريد مقابل مبنى البلدية.' }, { german: 'Wir wohnen gegenüber.', arabic: 'نسكن في المقابل.' }] },
  { id: 26, article: '', word: 'links', arabic: 'شمال / يسار', sentences: [{ german: 'Links ist die Haltestelle.', arabic: 'المحطة على اليسار.' }, { german: 'Gehen Sie nach links.', arabic: 'اذهب إلى اليسار.' }] },
  { id: 27, article: '', word: 'rechts', arabic: 'يمين', sentences: [{ german: 'Rechts liegt das Museum.', arabic: 'المتحف على اليمين.' }, { german: 'Biegen Sie rechts ab.', arabic: 'انعطف يمينًا.' }] },
  { id: 28, article: '', word: 'geradeaus', arabic: 'على طول / مباشرة', sentences: [{ german: 'Fahren Sie geradeaus.', arabic: 'سر على طول للأمام.' }, { german: 'Der Weg geht geradeaus.', arabic: 'الطريق يمتد مباشرة.' }] },
  { id: 29, article: '', word: 'oben / unten', arabic: 'فوق / تحت', sentences: [{ german: 'Oben ist die Aussicht.', arabic: 'في الأعلى يوجد منظر جميل.' }, { german: 'Unten ist der Ausgang.', arabic: 'في الأسفل يوجد المخرج.' }] }
];

export default function PraepositionenUndOrtsangabenPage() {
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

  const filteredData = praepositionenUndOrtsangabenData.filter(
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

      <h1 className="page-title">حروف الجر وظروف المكان (29 عنصرًا)</h1>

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
            <div key={item.id} className="vocab-card" onClick={() => speakGerman(item.word)}>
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