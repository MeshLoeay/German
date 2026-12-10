import React, { useState } from 'react';

const categoriesData = [
  
   {
    id: 'family-story-sentences',
    sentences: [
      { id: 1, german: "Ich heiße Loeay und bin dreißig Jahre alt.", arabic: "اسمي لؤي وعمري ثلاثون عاماً." },
      { id: 2, german: "Ich arbeite als Softwareentwickler.", arabic: "أعمل كمهندس برمجيات." },
      { id: 3, german: "Am Freitagabend sitze ich ruhig in meinem Zimmer.", arabic: "في مساء يوم الجمعة أجلس بهدوء في غرفتي." },
      { id: 4, german: "Nach einer langen Woche voller Programmieren brauche ich Ruhe.", arabic: "بعد أسبوع طويل مليء بالبرمجة أحتاج إلى الراحة." },
      { id: 5, german: "Für mich ist die Familie das wichtigste System im Leben.", arabic: "بالنسبة لي العائلة هي أهم نظام في الحياة." },
      { id: 6, german: "Der Duft von Kaffee und frischem Brot erfüllt das Haus.", arabic: "رائحة القهوة والخبز الطازج تملأ المنزل." },
      { id: 7, german: "Meine Mutter deckt den Tisch mit einem warmen Lächeln.", arabic: "والدتي تجهز المائدة بابتسامة دافئة." },
      { id: 8, german: "Mein Vater liest die Zeitung und fragt nach meiner Arbeit.", arabic: "والدي يقرأ الجريدة ويسأل عن عملي." },
      { id: 9, german: "Im Wohnzimmer hört man das Lachen der Geschwister und Kinder.", arabic: "في غرفة المعيشة تُسمع ضحكات الإخوة والأطفال." },
      { id: 10, german: "Bei meiner Familie verschwindet jede Müdigkeit.", arabic: "مع عائلتي يختفي كل تعب." },
      { id: 11, german: "Wir tauschen alte Erinnerungen und lustige Geschichten aus.", arabic: "نتبادل الذكريات القديمة والقصص الطريفة." },
      { id: 12, german: "Ich höre dem Rat meines Vaters aufmerksam zu.", arabic: "أستمع إلى نصيحة والدي بانتباه." },
      { id: 13, german: "Beruflicher Erfolg bleibt unvollständig ohne ein warmes Zuhause.", arabic: "النجاح المهني يبقى ناقصاً بدون منزل دافئ." },
      { id: 14, german: "Am Ende des Abends machen wir ein spontanes Familienfoto.", arabic: "في نهاية المساء نلتقط صورة عائلية عفوية." },
      { id: 15, german: "Die Nähe zur Familie ist das beste Update im Leben.", arabic: "القرب من العائلة هو أفضل تحديث في الحياة." },
      { id: 16, german: "Hallo, ich heiße Loeay und komme aus Ägypten.", arabic: "مرحباً، اسمي لؤي وأنا من مصر." },
      { id: 17, german: "Ich wohne seit zwei Jahren in Kairo.", arabic: "أسكن في القاهرة منذ سنتين." },
      { id: 18, german: "Ich bin zwanzig Jahre alt und ledig.", arabic: "عمري عشرون عاماً وأنا أعزب." },
      { id: 19, german: "Ich arbeite als Webentwickler und lerne Deutsch.", arabic: "أعمل كمطور ويب وأتعلم الألمانية." },
      { id: 20, german: "Meine Muttersprache ist Arabisch und ich spreche Englisch.", arabic: "لغتي الأم العربية وأتحدث الإنجليزية." },
      { id: 21, german: "Meine Familie ist groß und sehr herzlich.", arabic: "عائلتي كبيرة ومودودة جداً." },
      { id: 22, german: "Mein Vater ist Lehrer und meine Mutter ist Ärztin.", arabic: "والدي معلم ووالدتي طبيبة." },
      { id: 23, german: "Ich habe eine jüngere Schwester und einen älteren Bruder.", arabic: "لدي أخت أصغر وأخ أكبر." },
      { id: 24, german: "Meine Oma kocht das leckerste Essen der Welt.", arabic: "جدتي تطبخ ألذ طعام في العالم." },
      { id: 25, german: "Mein Opa erzählt uns immer spannende Geschichten.", arabic: "جدي يحكي لنا دائماً قصصاً ممتعة." },
      { id: 26, german: "Wir feiern Geburtstage immer alle zusammen.", arabic: "نحتفل بأعياد الميلاد جميعاً معاً دائماً." },
      { id: 27, german: "Ich habe viele gute Freunde aus der Schulzeit.", arabic: "لدي أصدقاء كثيرون من المدرسة." },
      { id: 28, german: "Mein bester Freund heißt Omar und hilft mir immer.", arabic: "صديقي المفضّل اسمه عمر ويساعدني دائماً." },
      { id: 29, german: "Freut mich sehr, Sie kennenzulernen!", arabic: "يسعدني جداً بمعرفتك!" },
      { id: 30, german: "Wie ist Ihr Name und woher kommen Sie?", arabic: "ما هو اسمك ومن أين أنت؟" },
      { id: 31, german: "Meine Tante wohnt in einer anderen Stadt.", arabic: "عمتي/خالتي تسكن في مدينة أخرى." },
      { id: 32, german: "Mein Onkel arbeitet bei einer großen Firma.", arabic: "عمي/خالي يعمل بشركة كبيرة." },
      { id: 33, german: "Ich habe zwei kleine Neffen.", arabic: "لدي ابنا أخ/أخت صغيران." },
      { id: 34, german: "Unsere Nachbarn sind sehr freundlich und hilfsbereit.", arabic: "جيراننا لطيفون ومحبون للتعاون والخدمة." },
      { id: 35, german: "Wir verstehen uns alle sehr gut miteinander.", arabic: "نتفاهم جميعاً مع بعضنا جيداً." },
      { id: 36, german: "Mein Schwager lud uns zum Abendessen ein.", arabic: "زوج أختي دعانا لتناول وجبة العشاء." },
      { id: 37, german: "Meine Cousine studiert Medizin an der Universität.", arabic: "ابنة عمي تدرس الطب بالجامعة." },
      { id: 38, german: "Wir machten ein großes Familienfoto im Garten.", arabic: "التقطنا صورة عائلية كبيرة بالحديقة." },
      { id: 39, german: "Ich habe ein Haustier, eine kleine Katze.", arabic: "لدي حيوان أليف، قطة صغيرة." },
      { id: 40, german: "Ich spiele oft mit meinen Geschwistern.", arabic: "ألعب كثيراً مع إخوتي." },
      { id: 41, german: "Mein Bruder heiratete im letzten Sommer.", arabic: "تزوج أخي في الصيف الماضي." },
      { id: 42, german: "Wir besuchten unsere Verwandten am Feiertag.", arabic: "زرنا أقاربنا في العيد/العطلة." },
      { id: 43, german: "Ich bin stolz auf meine Herkunft und Familie.", arabic: "أنا فخور بأصلي وعائلتي." },
      { id: 44, german: "Sie hat ein fröhliches und offenes Wesen.", arabic: "لديها شخصية بهيجة ومنفتحة." },
      { id: 45, german: "Wir verbrachten einen wunderschönen Tag zusammen.", arabic: "قضينا يوماً رائعاً معاً." },
      { id: 46, german: "Mein Schwiegervater ist ein sehr kluger Mann.", arabic: "حماي رجل حكيم جداً." },
      { id: 47, german: "Wir tauschten alte Erinnerungen aus.", arabic: "تبادلنا الذكريات القديمة." },
      { id: 48, german: "Ich habe zwei Cousins, die in Deutschland leben.", arabic: "لدي ابنا عم يعيشان في ألمانيا." },
      { id: 49, german: "Meine Familie gibt mir immer Kraft und Unterstützung.", arabic: "عائلتي تمنحني القوة والدعم دائماً." },
      { id: 50, german: "Ich liebe meine Familie von ganzem Herzen.", arabic: "أحب عائلتي من كل قلبي." },
      { id: 51, german: "Ich zeigte meinen Freunden alte Familienfotos.", arabic: "عرضت صور العائلة القديمة لأصدقائي." },
      { id: 52, german: "Wir tranken zusammen Tee und erzählten Geschichten.", arabic: "شربنا الشاي معاً وحكينا قصصاً." },
      { id: 53, german: "Meine Nichte zeichnete ein schönes Bild für mich.", arabic: "ابنة أختي رسمت لي صورة جميلة." },
      { id: 54, german: "Wir verabschiedeten uns mit herzlichen Umarmungen.", arabic: "ودعنا بعضنا بمعانقات حارة." },
      { id: 55, german: "Familie ist der wichtigste Anker im Leben.", arabic: "العائلة هي أهم مرساة في الحياة." },
      { id: 56, german: "Wenn ich nach Hause komme, wartet immer ein warmes Lächeln auf mich.", arabic: "عندما أعود إلى المنزل، تنتظرني دائماً ابتسامة دافئة." },
      { id: 57, german: "Meine Eltern sind mein größtes Vorbild im Leben.", arabic: "والداي هما قدوتي الكبرى في الحياة." },
      { id: 58, german: "Ich schalte meinen Laptop aus, um Zeit mit meiner Familie zu verbringen.", arabic: "أغلق حاسوبي المحمول لأقضي وقتاً مع عائلتي." },
      { id: 59, german: "Am Wochenende frühstücken wir alle gemeinsam am großen Tisch.", arabic: "في عطلة نهاية الأسبوع نتناول الإفطار جميعاً معاً على المائدة الكبيرة." },
      { id: 60, german: "Meine Mutter weiß immer, was mir guttut.", arabic: "والدتي تعرف دائماً ما ينفعني ويريحني." },
      { id: 61, german: "Mein Vater ermutigt mich, meine Träume zu verfolgen.", arabic: "والدي يشجعني على ملاحقة أحلامي." },
      { id: 62, german: "Wir helfen einander in schwierigen Zeiten ohne viele Worte.", arabic: "نساعد بعضنا البعض في الأوقات الصعبة دون الحاجة لكثير من الكلام." },
      { id: 63, german: "Die Stimme meiner Großmutter beruhigt mein Herz sofort.", arabic: "صوت جدتي يطمئن قلبي على الفور." },
      { id: 64, german: "Mein älterer Bruder gibt mir oft nützliche Ratschläge.", arabic: "أخي الأكبر يعطيني غالباً نصائح مفيدة." },
      { id: 65, german: "Meine jüngere Schwester bringt immer Freude und Leben ins Haus.", arabic: "أختي الصغرى تجلب دائماً الفرح والحيوية إلى المنزل." },
      { id: 66, german: "Wir lachen gemeinsam über alte Kindheitsgeschichten.", arabic: "نضحك معاً على قصص الطفولة القديمة." },
      { id: 67, german: "Kein Code der Welt ist so wertvoll wie ein Gespräch mit meinen Eltern.", arabic: "لا يوجد كود في العالم بقيمة حديث دافئ مع والديّ." },
      { id: 68, german: "Ich bin dankbar für jedes ruhige Abendessen im Kreise meiner Liebsten.", arabic: "أنا ممتن لكل عشاء هادئ وسط أحبائي." },
      { id: 69, german: "Meine Familie erinnert mich daran, was im Leben wirklich zählt.", arabic: "عائلتي تذكرني بما يهم حقاً في هذه الحياة." },
      { id: 70, german: "Wenn alle zusammen sind, fühlt sich das Haus lebendig an.", arabic: "عندما يجتمع الجميع، ينبض المنزل بالحياة." },
      { id: 71, german: "Ich bewahre unsere Familienfotos wie einen kostbaren Schatz auf.", arabic: "أحتفظ بصور عائلتنا كأنها كنز ثمين." },
      { id: 72, german: "Selbst nach dem stressigsten Arbeitstag finde ich zu Hause Frieden.", arabic: "حتى بعد أكثر أيام العمل إرهاقاً، أجد السلام في المنزل." },
      { id: 73, german: "Meine Verwandten freuen sich immer, wenn ich sie besuche.", arabic: "أقاربي يفرحون دائماً عندما أزورهم." },
      { id: 74, german: "Wir planen schon unseren nächsten gemeinsamen Familienausflug.", arabic: "نحن نخطط بالفعل لرحلتنا العائلية القادمة معاً." },
      { id: 75, german: "Das Glück meiner Eltern bedeutet mir mehr als alles andere.", arabic: "سعادة والديّ تعني لي أكثر من أي شيء آخر." },
      { id: 76, german: "In unserer Familie hat jeder ein offenes Ohr für den anderen.", arabic: "في عائلتنا، كل فرد يصغي بقلب مفتوح للآخر." },
      { id: 77, german: "Ein kurzer Anruf von zu Hause gibt mir neue Energie.", arabic: "مكالمة قصيرة من البيت تمنحني طاقة جديدة." },
      { id: 78, german: "Ich möchte immer eine Stütze für meine Geschwister sein.", arabic: "أريد أن أكون دائماً سنداً لإخوتي." },
      { id: 79, german: "Die Liebe der Familie wächst mit jedem gemeinsamen Jahr.", arabic: "محبة العائلة تكبر مع كل عام نقضيه معاً." },
      { id: 80, german: "Zuhause ist nicht nur ein Ort, sondern die Menschen, die man liebt.", arabic: "الوطن والبيت ليس مجرد مكان، بل هم الأشخاص الذين نحبهم." }
    ]
  }
];

export default function FamilieGeschichteSaetze() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = categoriesData.reduce(
    (acc, cat) => acc + cat.sentences.length,
    0
  );

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return germanStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  return (
    <div style={{ padding: '15px 10px 40px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
          width: 100%;
        }
        .search-input {
          width: 100%;
          max-width: 500px;
          padding: 8px 14px;
          border-radius: 20px;
          border: 1.5px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.9rem;
          font-weight: bold;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 16px 18px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .sentence-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .german-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          flex: 1 1 auto;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          flex: 1 1 auto;
          word-break: break-word;
        }
      `}</style>

      <h1 className="page-title">جمل قصة العائلة باللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن جملة أو كلمة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm) ||
            String(item.id).includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <div className="cards-container">
              {filteredSentences.map((item) => (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                >
                  <div className="item-number">{item.id}</div>
                  <div className="audio-icon">🔊</div>
                  <div className="sentence-row">
                    <div className="arabic-sentence">{item.arabic}</div>
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}