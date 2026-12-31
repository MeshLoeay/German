import React, { useState } from 'react';

const bewegungsUndReiseVerbenData = [
  { id: 1, article: '', word: 'gehen', arabic: 'يمشي / يذهب', sentences: [{ german: 'Ich gehe nach Hause.', arabic: 'أذهب إلى المنزل.' }, { german: 'Wir gehen zu Fuß.', arabic: 'نذهب سيرًا على الأقدام.' }] },
  { id: 2, article: '', word: 'fahren', arabic: 'يسوق / يسافر بوسيلة', sentences: [{ german: 'Ich fahre mit dem Bus.', arabic: 'أسافر بالباص.' }, { german: 'Er fährt schnell.', arabic: 'هو يسوق بسرعة.' }] },
  { id: 3, article: '', word: 'reisen', arabic: 'يسافر', sentences: [{ german: 'Ich reise gern.', arabic: 'أحب السفر.' }, { german: 'Wir reisen nach Deutschland.', arabic: 'نسافر إلى ألمانيا.' }] },
  { id: 4, article: '', word: 'kommen', arabic: 'يأتي', sentences: [{ german: 'Kommst du mit?', arabic: 'هل تأتي معي؟' }, { german: 'Der Zug kommt gleich.', arabic: 'القطار قادم حالًا.' }] },
  { id: 5, article: '', word: 'ankommen', arabic: 'يصل', sentences: [{ german: 'Wann kommst du an?', arabic: 'متى تصل؟' }, { german: 'Wir sind pünktlich angekommen.', arabic: 'وصلنا في الموعد.' }] },
  { id: 6, article: '', word: 'abfahren', arabic: 'يغادر / ينطلق (بوسيلة)', sentences: [{ german: 'Der Bus fährt gleich ab.', arabic: 'الباص يغادر حالًا.' }, { german: 'Wann fahren wir ab?', arabic: 'متى نغادر؟' }] },
  { id: 7, article: '', word: 'fliegen', arabic: 'يطير / يسافر جوًا', sentences: [{ german: 'Wir fliegen nach Berlin.', arabic: 'نسافر جوًا إلى برلين.' }, { german: 'Das Flugzeug fliegt hoch.', arabic: 'الطائرة تطير عاليًا.' }] },
  { id: 8, article: '', word: 'einsteigen', arabic: 'يركب', sentences: [{ german: 'Bitte schnell einsteigen!', arabic: 'من فضلك اركب بسرعة!' }, { german: 'Ich steige in den Zug ein.', arabic: 'أركب القطار.' }] },
  { id: 9, article: '', word: 'aussteigen', arabic: 'ينزل', sentences: [{ german: 'Hier steige ich aus.', arabic: 'هنا أنزل.' }, { german: 'Alle steigen aus.', arabic: 'الجميع ينزل.' }] },
  { id: 10, article: '', word: 'umsteigen', arabic: 'يغيّر المواصلة', sentences: [{ german: 'Ich muss hier umsteigen.', arabic: 'يجب أن أغير المواصلة هنا.' }, { german: 'Wo steige ich um?', arabic: 'أين أغير المواصلة؟' }] },
  { id: 11, article: '', word: 'warten', arabic: 'ينتظر', sentences: [{ german: 'Ich warte auf dich.', arabic: 'أنتظرك.' }, { german: 'Wir warten am Bahnhof.', arabic: 'ننتظر في المحطة.' }] },
  { id: 12, article: '', word: 'suchen', arabic: 'يبحث عن', sentences: [{ german: 'Ich suche ein Hotel.', arabic: 'أبحث عن فندق.' }, { german: 'Wir suchen den Ausgang.', arabic: 'نبحث عن المخرج.' }] },
  { id: 13, article: '', word: 'finden', arabic: 'يجد', sentences: [{ german: 'Ich finde den Weg nicht.', arabic: 'لا أجد الطريق.' }, { german: 'Wir haben den Platz gefunden.', arabic: 'وجدنا المكان.' }] },
  { id: 14, article: '', word: 'buchen', arabic: 'يحجز', sentences: [{ german: 'Ich buche ein Zimmer.', arabic: 'أحجز غرفة.' }, { german: 'Wir buchen online.', arabic: 'نحجز أونلاين.' }] },
  { id: 15, article: '', word: 'reservieren', arabic: 'يحجز', sentences: [{ german: 'Ich möchte einen Tisch reservieren.', arabic: 'أريد حجز طاولة.' }, { german: 'Der Platz ist reserviert.', arabic: 'المكان محجوز.' }] },
  { id: 16, article: '', word: 'stornieren', arabic: 'يلغي الحجز', sentences: [{ german: 'Ich muss das Hotel stornieren.', arabic: 'يجب أن ألغي حجز الفندق.' }, { german: 'Kann ich kostenlos stornieren?', arabic: 'هل يمكن الإلغاء مجانًا؟' }] },
  { id: 17, article: '', word: 'packen', arabic: 'يحزم', sentences: [{ german: 'Ich packe den Koffer.', arabic: 'أحزم الحقيبة.' }, { german: 'Hast du schon gepackt?', arabic: 'هل حزمت أمتعتك؟' }] },
  { id: 18, article: '', word: 'auspacken', arabic: 'يفك الشنط', sentences: [{ german: 'Wir packen die Koffer aus.', arabic: 'نفرغ الحقائب.' }, { german: 'Ich packe gleich aus.', arabic: 'سأفرغ الشنط حالًا.' }] },
  { id: 19, article: '', word: 'parken', arabic: 'يركن', sentences: [{ german: 'Wo kann ich parken?', arabic: 'أين يمكنني الركن؟' }, { german: 'Er parkt das Auto.', arabic: 'هو يركن السيارة.' }] },
  { id: 20, article: '', word: 'tanken', arabic: 'يملأ البنزين', sentences: [{ german: 'Wir müssen tanken.', arabic: 'يجب أن نملأ البنزين.' }, { german: 'Ich tanke an der Tankstelle.', arabic: 'أملأ الوقود من المحطة.' }] },
  { id: 21, article: '', word: 'halten', arabic: 'يتوقف / يقف', sentences: [{ german: 'Der Bus hält hier.', arabic: 'الباص يتوقف هنا.' }, { german: 'Hält der Zug in Zürich?', arabic: 'هل يتوقف القطار في زيورخ؟' }] },
  { id: 22, article: '', word: 'anhalten', arabic: 'يوقف / يتوقف', sentences: [{ german: 'Der Bus hält hier an.', arabic: 'الباص يتوقف هنا.' }, { german: 'Bitte anhalten!', arabic: 'توقف من فضلك!' }] },
  { id: 23, article: '', word: 'abbiegen', arabic: 'يلف / ينعطف', sentences: [{ german: 'An der Ampel links abbiegen.', arabic: 'انعطف يسارًا عند الإشارة.' }, { german: 'Wir biegen rechts ab.', arabic: 'ننعطف يمينًا.' }] },
  { id: 24, article: '', word: 'überqueren', arabic: 'يعبر', sentences: [{ german: 'Wir überqueren die Straße.', arabic: 'نعبر الشارع.' }, { german: 'Überqueren Sie die Brücke.', arabic: 'اعبر الجسر.' }] },
  { id: 25, article: '', word: 'folgen', arabic: 'يتبع', sentences: [{ german: 'Folgen Sie den Schildern.', arabic: 'اتبع اللافتات.' }, { german: 'Wir folgen der Route.', arabic: 'نتبع المسار.' }] },
  { id: 26, article: '', word: 'erreichen', arabic: 'يصل إلى', sentences: [{ german: 'Wir erreichen das Ziel.', arabic: 'نصل إلى الوجهة.' }, { german: 'Hast du den Bahnhof erreicht?', arabic: 'هل وصلت إلى المحطة؟' }] },
  { id: 27, article: '', word: 'laufen', arabic: 'يجري / يمشي', sentences: [{ german: 'Ich laufe zum Park.', arabic: 'أركض إلى الحديقة.' }, { german: 'Er läuft sehr schnell.', arabic: 'هو يمشي بسرعة جدًا.' }] },
  { id: 28, article: '', word: 'steigen', arabic: 'يصعد', sentences: [{ german: 'Wir steigen auf den Berg.', arabic: 'نصعد إلى الجبل.' }, { german: 'Die Preise steigen.', arabic: 'الأسعار ترتفع.' }] },
  { id: 29, article: '', word: 'abfliegen', arabic: 'يقلع', sentences: [{ german: 'Das Flugzeug fliegt pünktlich ab.', arabic: 'الطائرة تقلع في موعدها.' }, { german: 'Wir fliegen morgen ab.', arabic: 'نقلع غدًا.' }] },
  { id: 30, article: '', word: 'landen', arabic: 'يهبط', sentences: [{ german: 'Wir landen in zehn Minuten.', arabic: 'نهبط خلال عشر دقائق.' }, { german: 'Das Flugzeug landet sicher.', arabic: 'الطائرة تهبط بأمان.' }] },
  { id: 31, article: '', word: 'segeln', arabic: 'يبحر', sentences: [{ german: 'Wir segeln auf dem Meer.', arabic: 'نبحر في البحر.' }, { german: 'Das Boot segelt gut.', arabic: 'القارب يبحر جيدًا.' }] },
  { id: 32, article: '', word: 'verpassen', arabic: 'يفوّت', sentences: [{ german: 'Ich möchte den Zug nicht verpassen.', arabic: 'لا أريد أن أفوّت القطار.' }, { german: 'Wir haben den Bus verpasst.', arabic: 'فاتنا الباص.' }] },
  { id: 33, article: '', word: 'verreisen', arabic: 'يسافر بعيدًا', sentences: [{ german: 'Im Sommer verreisen wir.', arabic: 'في الصيف نسافر بعيدًا.' }, { german: 'Sie verreist gern.', arabic: 'هي تحب السفر.' }] },
  { id: 34, article: '', word: 'verlaufen (sich)', arabic: 'يضيع الطريق', sentences: [{ german: 'Ich habe mich verlaufen.', arabic: 'ضللت الطريق.' }, { german: 'Verlauf dich nicht!', arabic: 'لا تضل الطريق!' }] },
  { id: 35, article: '', word: 'den Weg fragen', arabic: 'يسأل عن الطريق', sentences: [{ german: 'Ich frage nach dem Weg.', arabic: 'أسأل عن الطريق.' }, { german: 'Wir fragen den Weg.', arabic: 'نسأل عن الطريق.' }] },
  { id: 36, article: '', word: 'bremsen', arabic: 'يضغط على الفرامل', sentences: [{ german: 'Bitte rechtzeitig bremsen.', arabic: 'من فضلك اضغط الفرامل في الوقت المناسب.' }, { german: 'Der Fahrer bremst.', arabic: 'السائق يضغط الفرامل.' }] },
  { id: 37, article: '', word: 'überholen', arabic: 'يتخطى', sentences: [{ german: 'Hier darf man nicht überholen.', arabic: 'غير مسموح بالتخطي هنا.' }, { german: 'Das Auto überholt.', arabic: 'السيارة تتخطى.' }] },
  { id: 38, article: '', word: 'starten', arabic: 'يشغّل / ينطلق', sentences: [{ german: 'Wir starten früh.', arabic: 'ننطلق مبكرًا.' }, { german: 'Der Motor startet.', arabic: 'المحرك يعمل.' }] },
  { id: 39, article: '', word: 'losfahren', arabic: 'ينطلق', sentences: [{ german: 'Wann fahren wir los?', arabic: 'متى ننطلق؟' }, { german: 'Wir fahren gleich los.', arabic: 'ننطلق حالًا.' }] },
  { id: 40, article: '', word: 'zurückfahren', arabic: 'يرجع', sentences: [{ german: 'Heute fahren wir zurück.', arabic: 'اليوم نرجع.' }, { german: 'Ich fahre morgen zurück.', arabic: 'أرجع غدًا.' }] },
  { id: 41, article: '', word: 'mitnehmen', arabic: 'يأخذ معه', sentences: [{ german: 'Nimm deinen Pass mit!', arabic: 'خذ جواز سفرك معك!' }, { german: 'Ich nehme Wasser mit.', arabic: 'آخذ ماءً معي.' }] },
  { id: 42, article: '', word: 'abholen', arabic: 'يستقبل / يأخذ من مكان', sentences: [{ german: 'Ich hole dich am Bahnhof ab.', arabic: 'أستقبلك في المحطة.' }, { german: 'Er holt das Gepäck ab.', arabic: 'هو يستلم الأمتعة.' }] },
  { id: 43, article: '', word: 'bringen', arabic: 'يوصّل', sentences: [{ german: 'Ich bringe dich zum Hotel.', arabic: 'أوصلك إلى الفندق.' }, { german: 'Bringst du den Koffer?', arabic: 'هل تحضر الحقيبة؟' }] },
  { id: 44, article: '', word: 'besichtigen', arabic: 'يزور (معلم)', sentences: [{ german: 'Wir besichtigen das Schloss.', arabic: 'نزور القصر.' }, { german: 'Sie besichtigen die Altstadt.', arabic: 'هم يزورون المدينة القديمة.' }] },
  { id: 45, article: '', word: 'besuchen', arabic: 'يزور', sentences: [{ german: 'Ich besuche Freunde.', arabic: 'أزور أصدقاء.' }, { german: 'Wir besuchen das Museum.', arabic: 'نزور المتحف.' }] },
  { id: 46, article: '', word: 'erkunden', arabic: 'يستكشف', sentences: [{ german: 'Wir erkunden die Stadt.', arabic: 'نستكشف المدينة.' }, { german: 'Er erkundet die Gegend.', arabic: 'هو يستكشف المنطقة.' }] },
  { id: 47, article: '', word: 'entdecken', arabic: 'يكتشف', sentences: [{ german: 'Ich entdecke ein neues Café.', arabic: 'أكتشف مقهى جديدًا.' }, { german: 'Wir entdecken schöne Orte.', arabic: 'نكتشف أماكن جميلة.' }] },
  { id: 48, article: '', word: 'erleben', arabic: 'يعيش تجربة', sentences: [{ german: 'Wir erleben viel.', arabic: 'نعيش تجارب كثيرة.' }, { german: 'Das war ein tolles Erlebnis.', arabic: 'كانت تجربة رائعة.' }] },
  { id: 49, article: '', word: 'fotografieren', arabic: 'يصوّر', sentences: [{ german: 'Ich fotografiere den Turm.', arabic: 'أصوّر البرج.' }, { german: 'Darf ich fotografieren?', arabic: 'هل يمكنني التصوير؟' }] },
  { id: 50, article: '', word: 'zelten', arabic: 'يخيّم', sentences: [{ german: 'Wir zelten am See.', arabic: 'نخيّم عند البحيرة.' }, { german: 'Zelten ist im Sommer schön.', arabic: 'التخييم جميل في الصيف.' }] }
];

export default function BewegungsUndReiseVerbenPage() {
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

  const filteredData = bewegungsUndReiseVerbenData.filter(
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

      <h1 className="page-title">أفعال الحركة والتنقل والسفر (50 فعلًا)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالرقم أو الفعل الألماني أو العربي..."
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