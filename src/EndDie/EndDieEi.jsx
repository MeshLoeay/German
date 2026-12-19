import React, { useState } from 'react';

const eiWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Bäckerei', arabic: 'المخبز', sentences: [{ german: 'Die Bäckerei öffnet früh.', arabic: 'المخبز يفتح مبكرًا.' }, { german: 'Die Brötchen duften.', arabic: 'المخبوزات تفوح رائحتها.' }, { german: 'Das Brot ist warm.', arabic: 'الخبز دافئ.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Metzgerei', arabic: 'محل الجزارة', sentences: [{ german: 'Die Metzgerei hat frische Ware.', arabic: 'محل الجزارة لديه منتجات طازجة.' }, { german: 'Die Wurst liegt bereit.', arabic: 'النقانق جاهزة.' }, { german: 'Das Messer glänzt.', arabic: 'السكين يلمع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Konditorei', arabic: 'محل الحلويات', sentences: [{ german: 'Die Konditorei backt Torten.', arabic: 'محل الحلويات يخبز الكيك.' }, { german: 'Die Sahne ist frisch.', arabic: 'الكريمة طازجة.' }, { german: 'Das Café ist voll.', arabic: 'المقهى ممتلئ.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Drogerie', arabic: 'متجر العناية والمنظفات (تنويه)', sentences: [{ german: 'Die Seife riecht gut.', arabic: 'الصابون رائحته جميلة.' }, { german: 'Die Regale sind voll.', arabic: 'الأرفف ممتلئة.' }, { german: 'Das Regal steht.', arabic: 'الرف ثابت.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Wäscherei', arabic: 'المصبغة / المغسلة', sentences: [{ german: 'Die Wäscherei bügelt Hemden.', arabic: 'المغسلة تكوي القمصان.' }, { german: 'Die Sachen sind sauber.', arabic: 'الملابس نظيفة.' }, { german: 'Das Tuch liegt hier.', arabic: 'القماش هنا.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Tischlerei', arabic: 'ورشة النجارة', sentences: [{ german: 'Die Tischlerei baut Regale.', arabic: 'ورشة النجارة تصنع أرففًا.' }, { german: 'Die Bretter passen.', arabic: 'الألواح متناسقة.' }, { german: 'Das Holz riecht.', arabic: 'الخشب له رائحة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Schlosserei', arabic: 'ورشة الحدادة والأقفال', sentences: [{ german: 'Die Schlosserei repariert Tore.', arabic: 'الورشة تصلح البوابات.' }, { german: 'Die Schlüssel passen.', arabic: 'المفاتيح مناسبة.' }, { german: 'Das Metall hält.', arabic: 'المعدن متين.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Druckerei', arabic: 'المطبعة', sentences: [{ german: 'Die Druckerei druckt Bücher.', arabic: 'المطبعة تطبع الكتب.' }, { german: 'Die Farben stimmen.', arabic: 'الألوان مطابقة.' }, { german: 'Das Papier ist dick.', arabic: 'الورق سميك.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Brauerei', arabic: 'مصنع التخمير', sentences: [{ german: 'Die Brauerei liegt am Fluss.', arabic: 'المصنع يقع على النهر.' }, { german: 'Die Fässer stehen bereit.', arabic: 'البراميل جاهزة.' }, { german: 'Das Tor ist offen.', arabic: 'البوابة مفتوحة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ei) — محلات ومهن وأماكن', german: 'die Buchbinderei', arabic: 'ورشة تجليد الكتب', sentences: [{ german: 'Die Buchbinderei arbeitet fein.', arabic: 'الورشة تعمل بدقة.' }, { german: 'Die Seiten halten.', arabic: 'الصفحات متماسكة.' }, { german: 'Das Cover glänzt.', arabic: 'الغلاف يلمع.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Polizei', arabic: 'الشرطة', sentences: [{ german: 'Die Polizei hilft schnell.', arabic: 'الشرطة تساعد بسرعة.' }, { german: 'Die Streife fährt.', arabic: 'الدورية تتحرك.' }, { german: 'Das Licht blinkt.', arabic: 'الضوء يومض.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Reederei', arabic: 'شركة الملاحة', sentences: [{ german: 'Die Reederei schickt Schiffe.', arabic: 'شركة الملاحة ترسل السفن.' }, { german: 'Die Routen stehen.', arabic: 'المسارات محددة.' }, { german: 'Das Deck ist nass.', arabic: 'السطح مبلل.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Kanzlei', arabic: 'مكتب المحاماة', sentences: [{ german: 'Die Kanzlei prüft Verträge.', arabic: 'المكتب يراجع العقود.' }, { german: 'Die Akten liegen vor.', arabic: 'الملفات متاحة.' }, { german: 'Das Gespräch dauert.', arabic: 'الاجتماع مستمر.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Gärtnerei', arabic: 'المشتل / البستنة', sentences: [{ german: 'Die Gärtnerei pflegt Blumen.', arabic: 'المشتل يعتني بالزهور.' }, { german: 'Die Pflanzen wachsen.', arabic: 'النباتات تنمو.' }, { german: 'Das Beet ist grün.', arabic: 'الحوض أخضر.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Imkerei', arabic: 'تربية النحل', sentences: [{ german: 'Die Imkerei erntet Honig.', arabic: 'المنحل يجمع العسل.' }, { german: 'Die Bienen summen.', arabic: 'النحل يطن.' }, { german: 'Das Glas ist voll.', arabic: 'البرطمان ممتلئ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Baumschulei', arabic: 'مشتل أشجار (تعبيري)', sentences: [{ german: 'Die Setzlinge wachsen.', arabic: 'الشتلات تنمو.' }, { german: 'Die Erde ist feucht.', arabic: 'التربة رطبة.' }, { german: 'Das Feld ist groß.', arabic: 'الحقل كبير.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Malerei', arabic: 'الرسم / فن التلوين', sentences: [{ german: 'Die Malerei braucht Licht.', arabic: 'الرسم يحتاج ضوءًا.' }, { german: 'Die Farben leuchten.', arabic: 'الألوان مشرقة.' }, { german: 'Das Bild trocknet.', arabic: 'اللوحة تجف.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Weberei', arabic: 'مصنع النسيج', sentences: [{ german: 'Die Weberei fertigt Stoffe.', arabic: 'المصنع ينتج الأقمشة.' }, { german: 'Die Fäden laufen.', arabic: 'الخيوط منتظمة.' }, { german: 'Das Muster passt.', arabic: 'النقش مناسب.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Töpferei', arabic: 'ورشة الفخار', sentences: [{ german: 'Die Töpferei formt Ton.', arabic: 'الورشة تشكل الطين.' }, { german: 'Die Krüge stehen.', arabic: 'الأباريق مصطفة.' }, { german: 'Das Feuer brennt.', arabic: 'الفرن مشتعل.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ei) — مؤسسات وخدمات', german: 'die Schuhmacherei', arabic: 'ورشة صناعة الأحذية', sentences: [{ german: 'Die Werkstatt repariert Schuhe.', arabic: 'الورشة تصلح الأحذية.' }, { german: 'Die Sohle hält.', arabic: 'النعل متين.' }, { german: 'Das Leder glänzt.', arabic: 'الجلد يلمع.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Spielerei', arabic: 'العبث / اللعب الزائد', sentences: [{ german: 'Die Spielerei stört.', arabic: 'العبث يزعج.' }, { german: 'Die Zeit läuft.', arabic: 'الوقت يمر.' }, { german: 'Das Ziel fehlt.', arabic: 'الهدف غائب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Schreiberei', arabic: 'كثرة الكتابة', sentences: [{ german: 'Die Schreiberei ermüdet.', arabic: 'كثرة الكتابة ترهق.' }, { german: 'Die Seiten wachsen.', arabic: 'الصفحات تكثر.' }, { german: 'Das Heft ist voll.', arabic: 'الدفتر ممتلئ.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Fragerei', arabic: 'كثرة الأسئلة', sentences: [{ german: 'Die Fragerei hilft manchmal.', arabic: 'كثرة الأسئلة تفيد أحيانًا.' }, { german: 'Die Antworten kommen.', arabic: 'الإجابات تصل.' }, { german: 'Das Thema klärt sich.', arabic: 'الموضوع يتضح.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Rennerei', arabic: 'الركض المستمر / الهرولة', sentences: [{ german: 'Die Rennerei kostet Kraft.', arabic: 'الركض المستمر يستهلك الطاقة.' }, { german: 'Die Wege sind lang.', arabic: 'المسافات طويلة.' }, { german: 'Das Tempo sinkt.', arabic: 'السرعة تقل.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Jammererei', arabic: 'الشكوى المتكررة', sentences: [{ german: 'Die Jammererei bringt nichts.', arabic: 'الشكوى لا تفيد.' }, { german: 'Die Lage bleibt.', arabic: 'الوضع كما هو.' }, { german: 'Das Wort endet.', arabic: 'الحديث ينتهي.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Träumerei', arabic: 'أحلام اليقظة', sentences: [{ german: 'Die Träumerei entspannt.', arabic: 'أحلام اليقظة تريح الذهن.' }, { german: 'Die Wolken ziehen.', arabic: 'الغيوم تمر.' }, { german: 'Das Licht weicht.', arabic: 'الضوء يخفت.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Heuchelei', arabic: 'النفاق / الرياء', sentences: [{ german: 'Die Heuchelei schadet.', arabic: 'النفاق يضر.' }, { german: 'Die Worte klingen hohl.', arabic: 'الكلمات جوفاء.' }, { german: 'Das Vertrauen sinkt.', arabic: 'الثقة تنهار.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Schmeichelei', arabic: 'التملق / المجاملة الزائفة', sentences: [{ german: 'Die Schmeichelei fällt auf.', arabic: 'التملق واضح.' }, { german: 'Die Blicke weichen.', arabic: 'النظرات تتجنب.' }, { german: 'Das Gespräch kippt.', arabic: 'الحوار يتوتر.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Bürokratie-Rei', arabic: 'إجراء مكتبي (تعبيري)', sentences: [{ german: 'Die Akten warten.', arabic: 'الملفات تنتظر.' }, { german: 'Die Stempel fehlen.', arabic: 'الأختام ناقصة.' }, { german: 'Das Formular liegt.', arabic: 'النموذج موجود.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ei) — سلوك وتكرار وحالات', german: 'die Zauberei', arabic: 'السحر / الخدع السحرية', sentences: [{ german: 'Die Zauberei staunt.', arabic: 'الخدع تبهر الجمهور.' }, { german: 'Die Karten fliegen.', arabic: 'الأوراق تطير.' }, { german: 'Das Licht geht aus.', arabic: 'الضوء ينطفئ.' }] }
];

export default function DieEiWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ei') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';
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
      if (lower.endsWith('ei') && core.length > 2) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -2)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-2)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = eiWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ei)</h1>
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