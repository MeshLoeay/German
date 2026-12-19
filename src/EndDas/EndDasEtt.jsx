import React, { useState } from 'react';

const ettWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Bett', arabic: 'السرير', sentences: [{ german: 'Das Bett ist bequem.', arabic: 'السرير مريح.' }, { german: 'Das Zimmer ist ruhig.', arabic: 'الغرفة هادئة.' }, { german: 'Das Licht geht aus.', arabic: 'النور ينطفئ.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Ticket', arabic: 'التذكرة', sentences: [{ german: 'Das Ticket liegt bereit.', arabic: 'التذكرة جاهزة.' }, { german: 'Das Ticket ist gültig.', arabic: 'التذكرة سارية.' }, { german: 'Der Zug fährt ab.', arabic: 'القطار يتحرك.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Etikett', arabic: 'الملصق / البطاقة', sentences: [{ german: 'Das Etikett ist klein.', arabic: 'الملصق صغير.' }, { german: 'Das Glas trägt es.', arabic: 'البرطمان يحمله.' }, { german: 'Der Preis steht drauf.', arabic: 'السعر مكتوب عليه.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Skelett', arabic: 'الهيكل العظمي', sentences: [{ german: 'Das Skelett ist komplett.', arabic: 'الهيكل العظمي مكتمل.' }, { german: 'Das Museum zeigt es.', arabic: 'المتحف يعرضه.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Kabinett', arabic: 'مجلس الوزراء / المقصورة', sentences: [{ german: 'Das Kabinett tagt heute.', arabic: 'المجلس يجتمع اليوم.' }, { german: 'Das Protokoll folgt.', arabic: 'المحضر يصدر لاحقًا.' }, { german: 'Der Raum ist groß.', arabic: 'القاعة كبيرة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Ballett', arabic: 'الباليه', sentences: [{ german: 'Das Ballett beginnt pünktlich.', arabic: 'العرض يبدأ في موعده.' }, { german: 'Das Publikum applaudiert.', arabic: 'الجمهور يصفق.' }, { german: 'Die Bühne glänzt.', arabic: 'المسرح يلمع.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Duett', arabic: 'ثنائي غنائي / مقطوعة ثنائية', sentences: [{ german: 'Das Duett klingt harmonisch.', arabic: 'الثنائي يبدو متناغمًا.' }, { german: 'Das Lied endet leise.', arabic: 'الأغنية تنتهي بهدوء.' }, { german: 'Der Saal ist voll.', arabic: 'القاعة ممتلئة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Quartett', arabic: 'رباعي موسيقي', sentences: [{ german: 'Das Quartett spielt Bach.', arabic: 'الرباعي يعزف باخ.' }, { german: 'Das Konzert dauert lange.', arabic: 'الحفل طويل.' }, { german: 'Der Klang ist warm.', arabic: 'الصوت دافئ.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Bankett', arabic: 'مأدبة / حفل عشاء رسمي', sentences: [{ german: 'Das Bankett findet abends statt.', arabic: 'المأدبة مساءً.' }, { german: 'Das Essen ist festlich.', arabic: 'الطعام احتفالي.' }, { german: 'Der Saal ist geschmückt.', arabic: 'القاعة مزيّنة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -ett) — كلمات شائعة ويومية', german: 'das Tablett', arabic: 'الصينية', sentences: [{ german: 'Das Tablett steht auf dem Tisch.', arabic: 'الصينية على الطاولة.' }, { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }, { german: 'Der Kellner kommt.', arabic: 'النادل قادم.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Korsett', arabic: 'مشد / كورسييه', sentences: [{ german: 'Das Korsett sitzt fest.', arabic: 'المشد محكم.' }, { german: 'Das Material ist elastisch.', arabic: 'الخامة مرنة.' }, { german: 'Der Schnitt passt.', arabic: 'القصة مناسبة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Lazarett', arabic: 'مستشفى ميداني', sentences: [{ german: 'Das Lazarett ist organisiert.', arabic: 'المستشفى الميداني منظم.' }, { german: 'Das Team hilft schnell.', arabic: 'الفريق يساعد بسرعة.' }, { german: 'Das Zelt steht fest.', arabic: 'الخيمة ثابتة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Menuett', arabic: 'رقصة المينويت', sentences: [{ german: 'Das Menuett ist historisch.', arabic: 'الرقصة تاريخية.' }, { german: 'Das Tempo ist ruhig.', arabic: 'الإيقاع هادئ.' }, { german: 'Der Saal ist hell.', arabic: 'القاعة مشرقة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Sonett', arabic: 'قصيدة سونيتة', sentences: [{ german: 'Das Sonett hat vierzehn Zeilen.', arabic: 'السونيتة أربعة عشر سطرًا.' }, { german: 'Das Buch enthält es.', arabic: 'الكتاب يضمها.' }, { german: 'Der Reim passt.', arabic: 'القافية متناسقة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Kadett', arabic: 'طالب عسكري (تعبيري)', sentences: [{ german: 'Das Wort ist historisch.', arabic: 'المصطلح تاريخي.' }, { german: 'Das Archiv erwähnt es.', arabic: 'الأرشيف يذكره.' }, { german: 'Der Kurs beginnt.', arabic: 'الدورة تبدأ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Billett', arabic: 'بطاقة / تذكرة (جنوبي)', sentences: [{ german: 'Das Billett gilt heute.', arabic: 'التذكرة سارية اليوم.' }, { german: 'Das Heft ist klein.', arabic: 'الدفتر صغير.' }, { german: 'Der Schalter öffnet.', arabic: 'الشباك يفتح.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Klosett', arabic: 'مرحاض (رسمي)', sentences: [{ german: 'Das Klosett ist sauber.', arabic: 'المرحاض نظيف.' }, { german: 'Das Schild zeigt den Weg.', arabic: 'اللافتة تدل عليه.' }, { german: 'Das Licht brennt.', arabic: 'النور مشتعل.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Konfett', arabic: 'قصاصات زينة (تعبيري)', sentences: [{ german: 'Das Papier fällt bunt.', arabic: 'القصاصات تتساقط.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }, { german: 'Der Boden ist voll.', arabic: 'الأرض مغطاة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Parkett', arabic: 'أرضية باركيه / مقاعد أمامية', sentences: [{ german: 'Das Parkett glänzt.', arabic: 'الباركيه يلمع.' }, { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' }, { german: 'Der Boden ist glatt.', arabic: 'الأرضية ناعمة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -ett) — أدوات ومعدات ومصطلحات', german: 'das Soufflett', arabic: 'سوفليه', sentences: [{ german: 'Das Soufflett geht hoch.', arabic: 'السوفليه يرتفع.' }, { german: 'Das Gericht ist warm.', arabic: 'الطبق ساخن.' }, { german: 'Der Ofen läuft.', arabic: 'الفرن يعمل.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Fagott', arabic: 'آلة الباسون (قريب)', sentences: [{ german: 'Das Instrument klingt tief.', arabic: 'الآلة صوتها عميق.' }, { german: 'Das Orchester probt.', arabic: 'الأوركسترا تتدرب.' }, { german: 'Der Saal ist still.', arabic: 'القاعة هادئة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Booklet', arabic: 'كتيب صغير', sentences: [{ german: 'Das Booklet liegt im Album.', arabic: 'الكتيب داخل الألبوم.' }, { german: 'Das Papier ist glatt.', arabic: 'الورق ناعم.' }, { german: 'Der Text ist kurz.', arabic: 'النص قصير.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Gadget', arabic: 'أداة تقنية صغيرة', sentences: [{ german: 'Das Gadget ist praktisch.', arabic: 'الأداة عملية.' }, { german: 'Das Kabel passt.', arabic: 'الكابل مناسب.' }, { german: 'Der Akku hält.', arabic: 'البطارية صامدة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Tablet', arabic: 'جهاز لوحي', sentences: [{ german: 'Das Tablet ist leicht.', arabic: 'الجهاز اللوحي خفيف.' }, { german: 'Das Display ist hell.', arabic: 'الشاشة ساطعة.' }, { german: 'Der Stift liegt dabei.', arabic: 'القلم معه.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Set', arabic: 'طقم / مجموعة', sentences: [{ german: 'Das Set ist komplett.', arabic: 'الطقم مكتمل.' }, { german: 'Das Werkzeug passt.', arabic: 'الأدوات مناسبة.' }, { german: 'Der Karton ist neu.', arabic: 'الصندوق جديد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Quartett-Buch', arabic: 'كتاب الرباعي', sentences: [{ german: 'Das Buch liegt offen.', arabic: 'الكتاب مفتوح.' }, { german: 'Das Blatt ist klar.', arabic: 'الصفحة واضحة.' }, { german: 'Der Musikant spielt.', arabic: 'العازف يعزف.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Bettzeug', arabic: 'مفروشات السرير', sentences: [{ german: 'Das Bettzeug ist frisch.', arabic: 'المفروشات نظيفة.' }, { german: 'Das Zimmer duftet.', arabic: 'الغرفة عطرة.' }, { german: 'Der Schrank ist voll.', arabic: 'الخزانة ممتلئة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Doppelbett', arabic: 'سرير مزدوج', sentences: [{ german: 'Das Doppelbett steht mittig.', arabic: 'السرير في المنتصف.' }, { german: 'Das Zimmer ist groß.', arabic: 'الغرفة واسعة.' }, { german: 'Der Morgen beginnt.', arabic: 'الصباح يبدأ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Kinderbett', arabic: 'سرير أطفال', sentences: [{ german: 'Das Kinderbett ist sicher.', arabic: 'سرير الأطفال آمن.' }, { german: 'Das Zimmer ist ruhig.', arabic: 'الغرفة هادئة.' }, { german: 'Der Schlaf beginnt.', arabic: 'النوم يبدأ.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -ett) — تقنية وموسيقى وتصاميم', german: 'das Reisebett', arabic: 'سرير سفر', sentences: [{ german: 'Das Reisebett lässt sich falten.', arabic: 'سرير السفر قابل للطي.' }, { german: 'Das Gepäck ist leicht.', arabic: 'الأمتعة خفيفة.' }, { german: 'Der Trip startet.', arabic: 'الرحلة تبدأ.' }] }
];

export default function DasEttWordsPage() {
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

  const renderColoredWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ett') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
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
      if (core.toLowerCase() === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = ettWordsData.filter(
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
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #22c55e; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #22c55e; }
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -ett)</h1>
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
                  <div className="german-word">{renderColoredWord(item.german)}</div>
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