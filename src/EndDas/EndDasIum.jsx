import React, { useState } from 'react';

const iumWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Studium', arabic: 'الدراسة الجامعية', sentences: [{ german: 'Das Studium beginnt im Herbst.', arabic: 'الدراسة تبدأ في الخريف.' }, { german: 'Das Studium ist intensiv.', arabic: 'الدراسة مكثفة.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Gymnasium', arabic: 'المدرسة الثانوية', sentences: [{ german: 'Das Gymnasium liegt nah.', arabic: 'المدرسة قريبة.' }, { german: 'Das Gebäude ist alt.', arabic: 'المبنى قديم.' }, { german: 'Der Hof ist groß.', arabic: 'الفناء واسع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Stadium', arabic: 'المرحلة / الطور', sentences: [{ german: 'Das Stadium ist neu.', arabic: 'المرحلة جديدة.' }, { german: 'Das Team prüft es.', arabic: 'الفريق يفحصها.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير يصدر لاحقًا.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Aquarium', arabic: 'حوض السمك', sentences: [{ german: 'Das Aquarium ist sauber.', arabic: 'الحوض نظيف.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Licht leuchtet.', arabic: 'الإضاءة مضاءة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Auditorium', arabic: 'قاعة المحاضرات', sentences: [{ german: 'Das Auditorium ist voll.', arabic: 'القاعة ممتلئة.' }, { german: 'Das Mikrofon läuft.', arabic: 'الميكروفون يعمل.' }, { german: 'Der Vortrag beginnt.', arabic: 'المحاضرة تبدأ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Konsortium', arabic: 'اتحاد شركات / كونسورتيوم', sentences: [{ german: 'Das Konsortium plant ein Projekt.', arabic: 'الاتحاد يخطط لمشروع.' }, { german: 'Das Budget steht.', arabic: 'الميزانية جاهزة.' }, { german: 'Der Vertrag gilt.', arabic: 'العقد سارٍ.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Praktikum', arabic: 'التدريب العملي', sentences: [{ german: 'Das Praktikum dauert drei Monate.', arabic: 'التدريب يستمر ثلاثة أشهر.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }, { german: 'Der Bericht ist fertig.', arabic: 'التقرير جاهز.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Podium', arabic: 'المنصة / المسرح', sentences: [{ german: 'Das Podium ist breit.', arabic: 'المنصة واسعة.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }, { german: 'Der Gast spricht.', arabic: 'الضيف يتحدث.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Solarium', arabic: 'مركز تسمير / شمس صناعية', sentences: [{ german: 'Das Studio ist ruhig.', arabic: 'المركز هادئ.' }, { german: 'Das Licht ist gedimmt.', arabic: 'الإضاءة خافتة.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -ium) — دراسة وعلوم ومؤسسات', german: 'das Stipendium', arabic: 'منحة دراسية', sentences: [{ german: 'Das Stipendium deckt Kosten.', arabic: 'المنحة تغطي التكاليف.' }, { german: 'Das Formular ist fertig.', arabic: 'النموذج جاهز.' }, { german: 'Der Bescheid kommt.', arabic: 'القرار يصل.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Sanatorium', arabic: 'مصحة علاجية', sentences: [{ german: 'Das Sanatorium liegt im Wald.', arabic: 'المصحة وسط الغابة.' }, { german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' }, { german: 'Der Weg ist ruhig.', arabic: 'الطريق هادئ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Krematorium', arabic: 'محرقة جثث', sentences: [{ german: 'Das Gebäude liegt abseits.', arabic: 'المبنى في مكان منعزل.' }, { german: 'Das Gelände ist still.', arabic: 'الموقع هادئ.' }, { german: 'Der Hof ist gepflegt.', arabic: 'الفناء منسق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Terrarium', arabic: 'حوض زواحف / تراريوم', sentences: [{ german: 'Das Terrarium ist warm.', arabic: 'الحوض دافئ.' }, { german: 'Das Glas ist sauber.', arabic: 'الزجاج نظيف.' }, { german: 'Der Deckel sitzt.', arabic: 'الغطاء محكم.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Planetarium', arabic: 'القبة السماوية', sentences: [{ german: 'Das Planetarium zeigt Sterne.', arabic: 'القبة تعرض النجوم.' }, { german: 'Das Dach ist rund.', arabic: 'السقف دائري.' }, { german: 'Der Saal ist dunkel.', arabic: 'القاعة مظلمة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Kollegium', arabic: 'هيئة التدريس / الزملاء', sentences: [{ german: 'Das Kollegium trifft sich.', arabic: 'الهيئة تجتمع.' }, { german: 'Das Thema ist klar.', arabic: 'الموضوع واضح.' }, { german: 'Der Raum ist voll.', arabic: 'الغرفة ممتلئة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Gremium', arabic: 'لجنة / هيئة استشارية', sentences: [{ german: 'Das Gremium entscheidet bald.', arabic: 'اللجنة تقرر قريبًا.' }, { german: 'Das Protokoll liegt vor.', arabic: 'المحضر متاح.' }, { german: 'Der Termin passt.', arabic: 'الموعد مناسب.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Kompendium', arabic: 'موجز / كتاب مرجعي', sentences: [{ german: 'Das Kompendium ist dick.', arabic: 'المرجع ضخم.' }, { german: 'Das Kapitel hilft.', arabic: 'الفصل يساعد.' }, { german: 'Der Index ist klar.', arabic: 'الفهرس واضح.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Skriptorium', arabic: 'غرفة نسخ المخطوطات', sentences: [{ german: 'Das Archiv zeigt es.', arabic: 'الأرشيف يعرضها.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحها.' }, { german: 'Der Raum ist alt.', arabic: 'الغرفة قديمة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Refugium', arabic: 'ملاذ / ملجأ', sentences: [{ german: 'Das Refugium ist ruhig.', arabic: 'الملاذ هادئ.' }, { german: 'Das Haus liegt versteckt.', arabic: 'المنزل مخفي.' }, { german: 'Der Garten blüht.', arabic: 'الحديقة مزهرة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -ium) — طب وتقنية ومرافق', german: 'das Laboratorium', arabic: 'مختبر / معمل', sentences: [{ german: 'Das Laboratorium ist modern.', arabic: 'المختبر حديث.' }, { german: 'Das Gerät misst genau.', arabic: 'الجهاز يقيس بدقة.' }, { german: 'Der Befund steht.', arabic: 'النتيجة جاهزة.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Palladium', arabic: 'البلاديوم', sentences: [{ german: 'Das Element ist selten.', arabic: 'العنصر نادر.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Der Preis schwankt.', arabic: 'السعر يتذبذب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Helium', arabic: 'الهيليوم', sentences: [{ german: 'Das Gas ist leicht.', arabic: 'الغاز خفيف.' }, { german: 'Das Labor misst es.', arabic: 'المختبر يقيسه.' }, { german: 'Der Ballon steigt.', arabic: 'البالون يرتفع.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Kalium', arabic: 'البوتاسيوم', sentences: [{ german: 'Das Mineral ist wichtig.', arabic: 'المعدن مهم.' }, { german: 'Das Blatt nennt es.', arabic: 'النشرة تذكره.' }, { german: 'Der Wert stimmt.', arabic: 'القيمة مناسبة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Natrium', arabic: 'الصوديوم', sentences: [{ german: 'Das Salz enthält es.', arabic: 'الملح يحتويه.' }, { german: 'Das Labor testet es.', arabic: 'المختبر يختبره.' }, { german: 'Der Befund ist klar.', arabic: 'النتيجة واضحة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Calcium', arabic: 'الكالسيوم', sentences: [{ german: 'Das Element stärkt Knochen.', arabic: 'العنصر يقوّي العظام.' }, { german: 'Das Essen liefert es.', arabic: 'الطعام يمدنا به.' }, { german: 'Der Wert passt.', arabic: 'النسبة مناسبة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Magnesium', arabic: 'المغنيسيوم', sentences: [{ german: 'Das Mineral hilft Muskeln.', arabic: 'المعدن يساعد العضلات.' }, { german: 'Das Wasser enthält es.', arabic: 'الماء يحتويه.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Silicium', arabic: 'السيليكون', sentences: [{ german: 'Das Material ist wichtig.', arabic: 'المادة مهمة.' }, { german: 'Das Werk produziert es.', arabic: 'المصنع ينتجها.' }, { german: 'Der Chip läuft.', arabic: 'الشريحة تعمل.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Radium', arabic: 'الراديوم', sentences: [{ german: 'Das Thema ist historisch.', arabic: 'الموضوع تاريخي.' }, { german: 'Das Buch erwähnt es.', arabic: 'الكتاب يذكره.' }, { german: 'Der Text ist kurz.', arabic: 'النص قصير.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Uranium', arabic: 'اليورانيوم', sentences: [{ german: 'Das Element ist schwer.', arabic: 'العنصر ثقيل.' }, { german: 'Das Institut forscht.', arabic: 'المعهد يبحث.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -ium) — عناصر ومفاهيم ومركبات', german: 'das Titanium', arabic: 'التيتانيوم', sentences: [{ german: 'Das Metall ist leicht.', arabic: 'المعدن خفيف.' }, { german: 'Das Teil hält stark.', arabic: 'القطعة متينة.' }, { german: 'Der Bau läuft.', arabic: 'التصنيع مستمر.' }] }
];

export default function DasIumWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ium') && noun.length > 3;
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

  const filteredData = iumWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -ium)</h1>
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