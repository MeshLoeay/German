import React, { useState } from 'react';

const richtungenUndVerkehrData = [
  { id: 1, article: '', word: 'links', arabic: 'يسار', sentences: [{ german: 'Gehen Sie nach links.', arabic: 'اذهب إلى اليسار.' }, { german: 'Die Bank ist links.', arabic: 'البنك على اليسار.' }] },
  { id: 2, article: '', word: 'rechts', arabic: 'يمين', sentences: [{ german: 'Biegen Sie rechts ab.', arabic: 'انعطف يمينًا.' }, { german: 'Der Laden ist rechts.', arabic: 'المحل على اليمين.' }] },
  { id: 3, article: '', word: 'geradeaus', arabic: 'مباشرة / إلى الأمام', sentences: [{ german: 'Fahren Sie geradeaus.', arabic: 'سر مباشرة للأمام.' }, { german: 'Der Bahnhof ist geradeaus.', arabic: 'المحطة للأمام مباشرة.' }] },
  { id: 4, article: '', word: 'hier', arabic: 'هنا', sentences: [{ german: 'Wir warten hier.', arabic: 'نحن ننتظر هنا.' }, { german: 'Ist hier ein Platz frei?', arabic: 'هل يوجد مكان فارغ هنا؟' }] },
  { id: 5, article: '', word: 'dort', arabic: 'هناك', sentences: [{ german: 'Die Haltestelle ist dort.', arabic: 'المحطة هناك.' }, { german: 'Schau mal dort.', arabic: 'انظر إلى هناك.' }] },
  { id: 6, article: '', word: 'nah', arabic: 'قريب', sentences: [{ german: 'Der Bahnhof ist nah.', arabic: 'المحطة قريبة.' }, { german: 'Das Ziel ist ganz nah.', arabic: 'الوجهة قريبة جدًا.' }] },
  { id: 7, article: '', word: 'weit', arabic: 'بعيد', sentences: [{ german: 'Der Flughafen ist weit.', arabic: 'المطار بعيد.' }, { german: 'Wie weit ist es?', arabic: 'كم المسافة؟' }] },
  { id: 8, article: '', word: 'oben', arabic: 'في الأعلى', sentences: [{ german: 'Das Zimmer ist oben.', arabic: 'الغرفة في الأعلى.' }, { german: 'Der Schild ist oben.', arabic: 'اللافتة في الأعلى.' }] },
  { id: 9, article: '', word: 'unten', arabic: 'في الأسفل', sentences: [{ german: 'Der Ausgang ist unten.', arabic: 'المخرج في الأسفل.' }, { german: 'Die Tasche liegt unten.', arabic: 'الحقيبة في الأسفل.' }] },
  { id: 10, article: '', word: 'gegenüber', arabic: 'مقابل', sentences: [{ german: 'Die Apotheke ist gegenüber.', arabic: 'الصيدلية في المقابل.' }, { german: 'Wir sitzen gegenüber.', arabic: 'نجلس في المقابل.' }] },
  { id: 11, article: '', word: 'neben', arabic: 'بجانب', sentences: [{ german: 'Das Café ist neben der Bank.', arabic: 'الكافيه بجانب البنك.' }, { german: 'Parken Sie neben dem Bus.', arabic: 'اركن بجانب الباص.' }] },
  { id: 12, article: '', word: 'zwischen', arabic: 'بين', sentences: [{ german: 'Der Park liegt zwischen zwei Straßen.', arabic: 'الحديقة تقع بين شارعين.' }, { german: 'Ich stehe zwischen dir und ihm.', arabic: 'أقف بينك وبينه.' }] },
  { id: 13, article: 'die', word: 'Kreuzung', arabic: 'التقاطع', sentences: [{ german: 'An der Kreuzung links abbiegen.', arabic: 'انعطف يسارًا عند التقاطع.' }, { german: 'Die Kreuzung ist voll.', arabic: 'التقاطع مزدحم.' }] },
  { id: 14, article: 'die', word: 'Ampel', arabic: 'إشارة المرور', sentences: [{ german: 'Die Ampel ist rot.', arabic: 'إشارة المرور حمراء.' }, { german: 'Bei Grün fahren wir.', arabic: 'عند الأخضر نتحرك.' }] },
  { id: 15, article: 'der', word: 'Gehweg', arabic: 'الرصيف', sentences: [{ german: 'Gehen Sie auf dem Gehweg.', arabic: 'امشِ على الرصيف.' }, { german: 'Der Gehweg ist breit.', arabic: 'الرصيف واسع.' }] },
  { id: 16, article: 'die', word: 'Richtung', arabic: 'الاتجاه', sentences: [{ german: 'In welche Richtung fahren wir?', arabic: 'في أي اتجاه نسير؟' }, { german: 'Das ist die falsche Richtung.', arabic: 'هذا الاتجاه الخاطئ.' }] },
  { id: 17, article: 'der', word: 'Weg', arabic: 'الطريق', sentences: [{ german: 'Kennst du den Weg?', arabic: 'هل تعرف الطريق؟' }, { german: 'Der Weg ist kurz.', arabic: 'الطريق قصير.' }] },
  { id: 18, article: 'die', word: 'Adresse', arabic: 'العنوان', sentences: [{ german: 'Wie ist deine Adresse?', arabic: 'ما عنوانك؟' }, { german: 'Ich gebe die Adresse ins Navi ein.', arabic: 'أدخل العنوان في الجي بي إس.' }] },
  { id: 19, article: 'die', word: 'Karte', arabic: 'الخريطة', sentences: [{ german: 'Wir schauen auf die Karte.', arabic: 'ننظر إلى الخريطة.' }, { german: 'Die Karte hilft uns.', arabic: 'الخريطة تساعدنا.' }] },
  { id: 20, article: 'die', word: 'Entfernung', arabic: 'المسافة', sentences: [{ german: 'Die Entfernung ist klein.', arabic: 'المسافة صغيرة.' }, { german: 'Wie groß ist die Entfernung?', arabic: 'كم تبلغ المسافة؟' }] },
  { id: 21, article: 'das', word: 'Ziel', arabic: 'الوجهة / الهدف', sentences: [{ german: 'Wir erreichen das Ziel.', arabic: 'نصل إلى الوجهة.' }, { german: 'Das Ziel ist nah.', arabic: 'الوجهة قريبة.' }] },
  { id: 22, article: 'der', word: 'Verkehr', arabic: 'حركة المرور', sentences: [{ german: 'Der Verkehr ist stark.', arabic: 'حركة المرور كثيفة.' }, { german: 'Im Verkehr aufpassen.', arabic: 'انتبه في حركة المرور.' }] },
  { id: 23, article: 'der', word: 'Stau', arabic: 'الازدحام المروري', sentences: [{ german: 'Auf der Straße ist Stau.', arabic: 'يوجد ازدحام على الطريق.' }, { german: 'Wir stehen im Stau.', arabic: 'نحن عالقون في الزحمة.' }] },
  { id: 24, article: 'der', word: 'Unfall', arabic: 'الحادث', sentences: [{ german: 'Hier gab es einen Unfall.', arabic: 'حدث هنا حادث.' }, { german: 'Nach dem Unfall langsam fahren.', arabic: 'بعد الحادث قد ببطء.' }] },
  { id: 25, article: 'die', word: 'Baustelle', arabic: 'ورشة بناء / طريق تحت الإنشاء', sentences: [{ german: 'Wegen der Baustelle warten wir.', arabic: 'بسبب ورشة البناء ننتظر.' }, { german: 'Die Baustelle ist bald fertig.', arabic: 'ورشة البناء ستنتهي قريبًا.' }] },
  { id: 26, article: 'die', word: 'Geschwindigkeit', arabic: 'السرعة', sentences: [{ german: 'Die Geschwindigkeit ist zu hoch.', arabic: 'السرعة عالية جدًا.' }, { german: 'Wir halten die Geschwindigkeit.', arabic: 'نحافظ على السرعة.' }] },
  { id: 27, article: 'die', word: 'Höchstgeschwindigkeit', arabic: 'السرعة القصوى', sentences: [{ german: 'Die Höchstgeschwindigkeit ist achtzig.', arabic: 'السرعة القصوى ثمانون.' }, { german: 'Achte auf die Höchstgeschwindigkeit.', arabic: 'انتبه للسرعة القصوى.' }] },
  { id: 28, article: 'das', word: 'Verkehrsschild', arabic: 'لافتة المرور', sentences: [{ german: 'Das Verkehrsschild ist klar.', arabic: 'لافتة المرور واضحة.' }, { german: 'Wir sehen das Verkehrsschild.', arabic: 'نرى لافتة المرور.' }] },
  { id: 29, article: 'die', word: 'Verkehrsregel', arabic: 'قاعدة المرور', sentences: [{ german: 'Alle folgen den Verkehrsregeln.', arabic: 'الجميع يلتزم بقواعد المرور.' }, { german: 'Eine Verkehrsregel schützt uns.', arabic: 'قاعدة المرور تحمينا.' }] },
  { id: 30, article: 'die', word: 'Vorfahrt', arabic: 'أولوية المرور', sentences: [{ german: 'Wir haben Vorfahrt.', arabic: 'لنا أولوية المرور.' }, { german: 'Bitte Vorfahrt gewähren.', arabic: 'من فضلك أعطِ أولوية المرور.' }] },
  { id: 31, article: 'die', word: 'Einbahnstraße', arabic: 'شارع باتجاه واحد', sentences: [{ german: 'Das ist eine Einbahnstraße.', arabic: 'هذا شارع باتجاه واحد.' }, { german: 'In der Einbahnstraße nicht wenden.', arabic: 'لا تستدر في الشارع ذي الاتجاه الواحد.' }] }
];

export default function RichtungenUndVerkehrPage() {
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

  const filteredData = richtungenUndVerkehrData.filter(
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

      <h1 className="page-title">الاتجاهات والمرور — Richtungen & Verkehr (31 عنصرًا)</h1>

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