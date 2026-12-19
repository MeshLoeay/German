import React, { useState } from 'react';

const ageWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Garage', arabic: 'الجراج / المرآب', sentences: [{ german: 'Die Garage ist groß.', arabic: 'الجراج واسع.' }, { german: 'Die Tür öffnet sich.', arabic: 'الباب يفتح.' }, { german: 'Das Auto steht drin.', arabic: 'السيارة متوقفة بالداخل.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Etage', arabic: 'الطابق / الدور', sentences: [{ german: 'Die Etage liegt oben.', arabic: 'الطابق في الأعلى.' }, { german: 'Die Zimmer sind hell.', arabic: 'الغرف مشرقة.' }, { german: 'Das Licht brennt.', arabic: 'النور مضاء.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Passage', arabic: 'الممر التجاري', sentences: [{ german: 'Die Passage ist voll.', arabic: 'الممر مزدحم.' }, { german: 'Die Läden glänzen.', arabic: 'المتاجر تلمع.' }, { german: 'Das Dach schützt.', arabic: 'السقف يحمي.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Plantage', arabic: 'المزرعة / البستان', sentences: [{ german: 'Die Plantage wächst gut.', arabic: 'المزرعة تنمو جيدًا.' }, { german: 'Die Bäume tragen.', arabic: 'الأشجار تثمر.' }, { german: 'Das Wetter hilft.', arabic: 'الطقس يساعد.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Eremitage', arabic: 'الصومعة / المتحف', sentences: [{ german: 'Die Eremitage ist alt.', arabic: 'الصومعة قديمة.' }, { german: 'Die Säle sind ruhig.', arabic: 'القاعات هادئة.' }, { german: 'Das Bild fasziniert.', arabic: 'اللوحة تبهر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Drainage', arabic: 'الصرف / التصريف', sentences: [{ german: 'Die Drainage arbeitet.', arabic: 'التصريف يعمل.' }, { german: 'Die Rohre sind frei.', arabic: 'الأنابيب سالكة.' }, { german: 'Das Feld trocknet.', arabic: 'الحقل يجف.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Kartonage', arabic: 'الكرتون / التغليف الورقي', sentences: [{ german: 'Die Kartonage ist fest.', arabic: 'الكرتون متين.' }, { german: 'Die Kisten stapeln sich.', arabic: 'الصناديق مكدسة.' }, { german: 'Das Paket hält.', arabic: 'الطرد ثابت.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -age) — أماكن ومرافق وحركة', german: 'die Staffage', arabic: 'عناصر الخلفية / الديكور', sentences: [{ german: 'Die Staffage passt.', arabic: 'الخلفية مناسبة.' }, { german: 'Die Figuren wirken.', arabic: 'الأشكال مؤثرة.' }, { german: 'Das Bild steht.', arabic: 'المشهد مكتمل.' }] },

  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Montage', arabic: 'التركيب / التجميع', sentences: [{ german: 'Die Montage dauert kurz.', arabic: 'التركيب قصير.' }, { german: 'Die Teile passen.', arabic: 'الأجزاء متطابقة.' }, { german: 'Das Gerät läuft.', arabic: 'الجهاز يعمل.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Reportage', arabic: 'التقرير الصحفي / الريبورتاج', sentences: [{ german: 'Die Reportage ist klar.', arabic: 'التقرير واضح.' }, { german: 'Die Fotos helfen.', arabic: 'الصور توضح.' }, { german: 'Das Thema trifft.', arabic: 'الموضوع في محله.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Blamage', arabic: 'الفضيحة / الإحراج', sentences: [{ german: 'Die Blamage war groß.', arabic: 'الإحراج كان كبيرًا.' }, { german: 'Die Blicke weichen aus.', arabic: 'الأنظار تتجنب.' }, { german: 'Das Gespräch endet.', arabic: 'الحوار ينتهي.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Spionage', arabic: 'التجسس', sentences: [{ german: 'Die Spionage ist strafbar.', arabic: 'التجسس مُجرّم.' }, { german: 'Die Akten fehlen.', arabic: 'الملفات مفقودة.' }, { german: 'Das Gericht prüft.', arabic: 'المحكمة تحقق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Sabotage', arabic: 'التخريب', sentences: [{ german: 'Die Sabotage stoppte alles.', arabic: 'التخريب أوقف كل شيء.' }, { german: 'Die Leitungen rissen.', arabic: 'الخطوط انقطعت.' }, { german: 'Das Team repariert.', arabic: 'الفريق يصلح.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Patronage', arabic: 'الرعاية / الوصاية', sentences: [{ german: 'Die Patronage hilft.', arabic: 'الرعاية تدعم.' }, { german: 'Die Projekte wachsen.', arabic: 'المشاريع تنمو.' }, { german: 'Das Fest beginnt.', arabic: 'الحفل يبدأ.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Emballage', arabic: 'التغليف / التعبئة', sentences: [{ german: 'Die Emballage schützt.', arabic: 'التغليف يحمي.' }, { german: 'Die Folie glänzt.', arabic: 'الغلاف يلمع.' }, { german: 'Das Produkt reist.', arabic: 'المنتج يُشحن.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -age) — عمل وإدارة وخدمات', german: 'die Visage', arabic: 'الوجه / السحنة (عامي)', sentences: [{ german: 'Die Visage wirkt müde.', arabic: 'الملامح تبدو متعبة.' }, { german: 'Die Augen brennen.', arabic: 'العينان تحرقان.' }, { german: 'Das Licht dimmt.', arabic: 'الإضاءة تخفت.' }] },

  { id: 17, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Collage', arabic: 'الكولاج / التجميع الفني', sentences: [{ german: 'Die Collage ist bunt.', arabic: 'الكولاج مليء بالألوان.' }, { german: 'Die Schnipsel passen.', arabic: 'القصاصات متناسقة.' }, { german: 'Das Werk hängt.', arabic: 'العمل معلق.' }] },
  { id: 18, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Bandage', arabic: 'الضمادة', sentences: [{ german: 'Die Bandage sitzt fest.', arabic: 'الضمادة ثابتة.' }, { german: 'Die Schmerzen sinken.', arabic: 'الآلام تخف.' }, { german: 'Das Bein ruht.', arabic: 'الساق ترتاح.' }] },
  { id: 19, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Couragage', arabic: 'die Courage', sentences: [{ german: 'Die Courage hilft.', arabic: 'الشجاعة تفيد.' }, { german: 'Die Schritte zählen.', arabic: 'الخطوات مهمة.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 20, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Bagage', arabic: 'الأمتعة / الحاشية', sentences: [{ german: 'Die Bagage ist schwer.', arabic: 'الأمتعة ثقيلة.' }, { german: 'Die Koffer rollen.', arabic: 'الحقائب تتحرك.' }, { german: 'Das Taxi wartet.', arabic: 'التاكسي ينتظر.' }] },
  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Equipage', arabic: 'الطاقم / العربة', sentences: [{ german: 'Die Equipage fährt los.', arabic: 'العربة تنطلق.' }, { german: 'Die Pferde traben.', arabic: 'الخيول تهرول.' }, { german: 'Das Tor öffnet.', arabic: 'البوابة تفتح.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Garage-Box', arabic: 'die Garage', sentences: [{ german: 'Die Garage schützt.', arabic: 'الجراج يحمي.' }, { german: 'Die Räder stehen.', arabic: 'العجلات ثابتة.' }, { german: 'Das Tor schließt.', arabic: 'الباب يُغلق.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Lineage', arabic: 'السلالة / النسب', sentences: [{ german: 'Die Linie ist alt.', arabic: 'السلالة قديمة.' }, { german: 'Die Namen bleiben.', arabic: 'الأسماء باقية.' }, { german: 'Das Buch zeigt es.', arabic: 'الكتاب يوضحه.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Massage', arabic: 'التدليك', sentences: [{ german: 'Die Massage entspannt.', arabic: 'التدليك يريح.' }, { german: 'Die Muskeln lösen sich.', arabic: 'العضلات ترتخي.' }, { german: 'Das Öl duftet.', arabic: 'الزيت يفوح.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Mirage', arabic: 'السراب', sentences: [{ german: 'Die Mirage verschwindet.', arabic: 'السراب يختفي.' }, { german: 'Die Hitze flimmert.', arabic: 'الحرارة تترقرق.' }, { german: 'Das Tal bleibt leer.', arabic: 'الوادي يظل خاليًا.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Potage', arabic: 'الحساء السميك', sentences: [{ german: 'Die Potage ist heiß.', arabic: 'الحساء ساخن.' }, { german: 'Die Löffel klappern.', arabic: 'الملاعق تتحرك.' }, { german: 'Das Brot passt.', arabic: 'الخبز مناسب.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Takelage', arabic: 'حبال السفينة وصواريها', sentences: [{ german: 'Die Takelage hält.', arabic: 'الحبال متماسكة.' }, { german: 'Die Segel blähen sich.', arabic: 'الأشرعة تنتفخ.' }, { german: 'Das Schiff kreuzt.', arabic: 'السفينة تبحر.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Vassallage', arabic: 'التبعية الإقطاعية', sentences: [{ german: 'Die Regeln galten.', arabic: 'القواعد كانت سارية.' }, { german: 'Die Burgen standen.', arabic: 'القلاع كانت قائمة.' }, { german: 'Das Zeitalter endete.', arabic: 'العصر انتهى.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Volage', arabic: 'التمهيد / التمريرة', sentences: [{ german: 'Die Volage passt genau.', arabic: 'التمريرة مضبوطة.' }, { german: 'Die Fans jubeln.', arabic: 'الجماهير تهتف.' }, { german: 'Das Tor fällt.', arabic: 'الهدف يُسجل.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -age) — ثقافة وتاريخ ومصطلحات', german: 'die Zotage', arabic: 'الضوضاء / الفوضى', sentences: [{ german: 'Die Zotage legt sich.', arabic: 'الضوضاء تهدأ.' }, { german: 'Die Stimmen sinken.', arabic: 'الأصوات تنخفض.' }, { german: 'Das Haus ruht.', arabic: 'المنزل يهدأ.' }] }
];

export default function DieAgeWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredDieWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'die') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('age') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
      return (
        <span>
          <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';
      const lower = core.toLowerCase();

      if (lower === 'die') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lower.endsWith('age') && core.length > 3) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -3)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-3)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = ageWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 30px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #f472b6; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #f472b6; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 24px; line-height: 1; z-index: 2; pointer-events: none; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 6px; gap: 10px; }
        .item-number { position: absolute; top: -10px; left: 20px; width: 22px; height: 22px; border-radius: 50%; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; white-space: nowrap; }
        .sentences-box { width: 100%; margin-top: 16px; margin-bottom: 10px; padding-top: 12px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 20px; }
        .sentence-row { position: relative; width: 100%; padding: 16px 16px 12px 16px; border-radius: 25px 8px; border: 1.5px solid rgba(148, 163, 184, 0.7); background: rgba(15, 23, 42, 0.65); display: flex; flex-direction: column; align-items: stretch; gap: 6px; box-sizing: border-box; cursor: pointer; }
        .sentence-speaker { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: #1e293b; border: 1.5px solid rgba(148, 163, 184, 0.85); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; line-height: 1; z-index: 2; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 999px; padding: 5px 18px; font-size: 0.78rem; font-weight: 900; color: #ffffff; cursor: pointer; z-index: 3; white-space: nowrap; line-height: 1.25; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; border-radius: 30px 6px; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">كلمات الأداة المؤنثة (die -age)</h1>
      <div className="search-container">
        <input type="text" placeholder="ابحث عن كلمة ألمانية أو عربية..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div className="vocab-card" onClick={() => speakGerman(item.german)}>
                <div className="item-number">{item.id}</div>
                <div className="top-speaker-badge">🔊</div>
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredDieWord(item.german)}</div>
                </div>
                {isOpen && (
                  <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                    {item.sentences.map((s, idx) => (
                      <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">{renderColoredSentence(s.german)}</div>
                      </div>
                    ))}
                  </div>
                )}
                <button type="button" onClick={(e) => toggleCardSentences(item.id, e)} className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}>
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}