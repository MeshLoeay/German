import React, { useState } from 'react';

const alWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Lineal', arabic: 'المسطرة', sentences: [{ german: 'Das Lineal ist dreißig Zentimeter lang.', arabic: 'المسطرة طولها ثلاثون سنتيمترًا.' }, { german: 'Das Blatt liegt gerade.', arabic: 'الورقة موضوعة باستقامة.' }, { german: 'Der Stift liegt daneben.', arabic: 'القلم بجانبها.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Signal', arabic: 'الإشارة', sentences: [{ german: 'Das Signal ist deutlich.', arabic: 'الإشارة واضحة.' }, { german: 'Das Netz ist stabil.', arabic: 'الشبكة مستقرة.' }, { german: 'Der Zug bremst.', arabic: 'القطار يهدئ.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Regal', arabic: 'الرف / الخزانة المفتوحة', sentences: [{ german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' }, { german: 'Das Buch steht oben.', arabic: 'الكتاب في الأعلى.' }, { german: 'Der Raum ist ordentlich.', arabic: 'الغرفة مرتبة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Portal', arabic: 'البوابة / المدخل', sentences: [{ german: 'Das Portal lädt schnell.', arabic: 'البوابة تفتح بسرعة.' }, { german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }, { german: 'Der Login klappt.', arabic: 'تسجيل الدخول ناجح.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Kapital', arabic: 'رأس المال', sentences: [{ german: 'Das Kapital wächst langsam.', arabic: 'رأس المال ينمو ببطء.' }, { german: 'Das Projekt braucht es.', arabic: 'المشروع يحتاجه.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Journal', arabic: 'المجلة / اليومية', sentences: [{ german: 'Das Journal erscheint monatlich.', arabic: 'المجلة تصدر شهريًا.' }, { german: 'Das Heft ist dick.', arabic: 'العدد سميك.' }, { german: 'Der Bericht hilft.', arabic: 'التقرير مفيد.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Lokal', arabic: 'المقهى / المكان المحلي', sentences: [{ german: 'Das Lokal ist gemütlich.', arabic: 'المكان مريح.' }, { german: 'Das Essen schmeckt gut.', arabic: 'الطعام لذيذ.' }, { german: 'Der Abend beginnt.', arabic: 'المساء يبدأ.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Ideal', arabic: 'المثل الأعلى / النموذج المثالي', sentences: [{ german: 'Das Ideal bleibt hoch.', arabic: 'المثل الأعلى يظل مرتفعًا.' }, { german: 'Das Ziel leitet uns.', arabic: 'الهدف يوجهنا.' }, { german: 'Der Weg ist klar.', arabic: 'الطريق واضح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Ritual', arabic: 'الطقس / العادة الثابتة', sentences: [{ german: 'Das Ritual hilft morgens.', arabic: 'العادة تساعد صباحًا.' }, { german: 'Das Licht geht an.', arabic: 'النور يضاء.' }, { german: 'Der Tag startet.', arabic: 'اليوم يبدأ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -al) — أدوات وقياس وإشارات', german: 'das Tribunal', arabic: 'المحكمة / الهيئة القضائية', sentences: [{ german: 'Das Tribunal tagt heute.', arabic: 'الهيئة تنعقد اليوم.' }, { german: 'Das Urteil folgt bald.', arabic: 'الحكم يصدر قريبًا.' }, { german: 'Der Saal ist still.', arabic: 'القاعة هادئة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Material', arabic: 'المادة / الخامة', sentences: [{ german: 'Das Material ist robust.', arabic: 'الخامة متينة.' }, { german: 'Das Lager liefert es.', arabic: 'المخزن يورّدها.' }, { german: 'Der Preis stimmt.', arabic: 'السعر مناسب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Original', arabic: 'الأصل / النسخة الأصلية', sentences: [{ german: 'Das Original liegt sicher.', arabic: 'الأصل محفوظ بأمان.' }, { german: 'Das Dokument ist echt.', arabic: 'المستند أصلي.' }, { german: 'Der Stempel passt.', arabic: 'الختم مطابق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Intervall', arabic: 'الفترة الفاصلة / الفاصل', sentences: [{ german: 'Das Intervall ist kurz.', arabic: 'الفاصل قصير.' }, { german: 'Das Gerät misst es.', arabic: 'الجهاز يقيسه.' }, { german: 'Der Takt läuft.', arabic: 'الإيقاع مستمر.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Arsenal', arabic: 'الترسانة / المخزون', sentences: [{ german: 'Das Arsenal ist groß.', arabic: 'المخزون كبير.' }, { german: 'Das Team prüft es.', arabic: 'الفريق يفحصه.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Terminal', arabic: 'الصالة / الطرفية', sentences: [{ german: 'Das Terminal ist voll.', arabic: 'الصالة مزدحمة.' }, { german: 'Das Gate öffnet bald.', arabic: 'البوابة تفتح قريبًا.' }, { german: 'Der Flug startet.', arabic: 'الرحلة تقلع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Pedal', arabic: 'الدواسة', sentences: [{ german: 'Das Pedal reagiert sofort.', arabic: 'الدواسة تستجيب فورًا.' }, { german: 'Das Rad rollt ruhig.', arabic: 'العجلة تسير بهدوء.' }, { german: 'Der Weg ist frei.', arabic: 'الطريق سالك.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Regal-System', arabic: 'نظام أرفف', sentences: [{ german: 'Das System hält viel.', arabic: 'النظام يتحمل الكثير.' }, { german: 'Das Zimmer wirkt breit.', arabic: 'الغرفة تبدو واسعة.' }, { german: 'Der Aufbau klappt.', arabic: 'التركيب ناجح.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Signal-Licht', arabic: 'ضوء الإشارة', sentences: [{ german: 'Das Licht blinkt rot.', arabic: 'الضوء يومض بالأحمر.' }, { german: 'Das Auto hält an.', arabic: 'السيارة تتوقف.' }, { german: 'Der Verkehr wartet.', arabic: 'المرور ينتظر.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Oval', arabic: 'الشكل البيضاوي', sentences: [{ german: 'Das Oval ist weich.', arabic: 'الشكل البيضاوي ناعم.' }, { german: 'Das Bild passt gut.', arabic: 'الصورة مناسبة.' }, { german: 'Der Rahmen glänzt.', arabic: 'الإطار يلمع.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -al) — تقنية واتصالات وإعلام', german: 'das Tal', arabic: 'الوادي', sentences: [{ german: 'Das Tal liegt grün.', arabic: 'الوادي أخضر.' }, { german: 'Das Wasser fließt.', arabic: 'الماء يجري.' }, { german: 'Der Nebel steigt.', arabic: 'الضباب يرتفع.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Schul-Lineal', arabic: 'مسطرة مدرسية', sentences: [{ german: 'Das Lineal ist klar.', arabic: 'المسطرة شفافة.' }, { german: 'Das Heft liegt da.', arabic: 'الدفتر هناك.' }, { german: 'Der Unterricht läuft.', arabic: 'الحصة مستمرة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Not-Signal', arabic: 'إشارة طوارئ', sentences: [{ german: 'Das Signal kommt an.', arabic: 'الإشارة تصل.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }, { german: 'Der Funk läuft.', arabic: 'اللاسلكي يعمل.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Bücherregal', arabic: 'رف الكتب', sentences: [{ german: 'Das Bücherregal ist hoch.', arabic: 'رف الكتب مرتفع.' }, { german: 'Das Zimmer ist ruhig.', arabic: 'الغرفة هادئة.' }, { german: 'Der Platz reicht.', arabic: 'المساحة تكفي.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Lernportal', arabic: 'بوابة تعليمية', sentences: [{ german: 'Das Lernportal hilft sehr.', arabic: 'البوابة مفيدة جدًا.' }, { german: 'Das Video läuft.', arabic: 'الفيديو شغال.' }, { german: 'Der Kurs startet.', arabic: 'الدورة تبدأ.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Startkapital', arabic: 'رأس المال التأسيسي', sentences: [{ german: 'Das Kapital reicht aus.', arabic: 'رأس المال يكفي.' }, { german: 'Das Geschäft beginnt.', arabic: 'المشروع يبدأ.' }, { german: 'Der Plan stimmt.', arabic: 'الخطة صحيحة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Arbeitsmaterial', arabic: 'مواد العمل', sentences: [{ german: 'Das Material liegt bereit.', arabic: 'المواد جاهزة.' }, { german: 'Das Team packt an.', arabic: 'الفريق يبدأ.' }, { german: 'Der Tag läuft.', arabic: 'اليوم يمشي.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Original-Bild', arabic: 'الصورة الأصلية', sentences: [{ german: 'Das Bild ist scharf.', arabic: 'الصورة حادة الوضوح.' }, { german: 'Das Archiv speichert es.', arabic: 'الأرشيف يحفظها.' }, { german: 'Der Druck passt.', arabic: 'الطباعة مناسبة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Flug-Terminal', arabic: 'صالة المطار', sentences: [{ german: 'Das Terminal ist groß.', arabic: 'الصالة واسعة.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }, { german: 'Der Zug fährt ab.', arabic: 'القطار يتحرك.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Bergtal', arabic: 'وادي جبلي', sentences: [{ german: 'Das Tal ist tief.', arabic: 'الوادي عميق.' }, { german: 'Das Wetter ist kühl.', arabic: 'الطقس بارد.' }, { german: 'Der Pfad führt hoch.', arabic: 'الممر يصعد.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -al) — مركبات ومصطلحات إضافية', german: 'das Morgenritual', arabic: 'طقس الصباح', sentences: [{ german: 'Das Ritual beruhigt.', arabic: 'الطقس يهدئ الأعصاب.' }, { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' }, { german: 'Der Tag beginnt.', arabic: 'اليوم يبدأ.' }] }
];

export default function DasAlWordsPage() {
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
      const tokens = noun.split('-');
      const lastToken = tokens[tokens.length - 1] || '';
      const hasEnding = lastToken.toLowerCase().endsWith('al') && lastToken.length > 2;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -2);
        const ending = lastToken.slice(-2);
        return (
          <span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            {prefixTokens.length > 0 && <span style={{ color: '#ffffff' }}>{prefixTokens.join('-')}-</span>}
            <span style={{ color: '#ffffff' }}>{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          </span>
        );
      }

      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{noun}</span>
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

  const filteredData = alWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -al)</h1>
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