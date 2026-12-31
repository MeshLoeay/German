import React, { useState } from 'react';

const cityAndDirectionsData = [
  {
    id: 'city-places',
    title: 'المدينة والأماكن والخدمات (Stadt & Orte)',
    sentences: [
      { id: 1, german: 'In meiner Stadt gibt es viele Geschäfte.', arabic: 'يوجد في مدينتي الكثير من المحلات.' },
      { id: 2, german: 'Der Supermarkt ist gleich um die Ecke.', arabic: 'السوبر ماركت قريب جدًا من هنا.' },
      { id: 3, german: 'Die nächste Bushaltestelle ist nicht weit entfernt.', arabic: 'أقرب موقف حافلات ليس بعيدًا.' },
      { id: 4, german: 'Ich brauche ungefähr zehn Minuten bis zum Bahnhof.', arabic: 'أحتاج إلى حوالي عشر دقائق للوصول إلى محطة القطار.' },
      { id: 5, german: 'Wo befindet sich das nächste Krankenhaus?', arabic: 'أين يقع أقرب مستشفى؟' },
      { id: 6, german: 'Die Post ist neben der Bank.', arabic: 'مكتب البريد بجانب البنك.' },
      { id: 7, german: 'Ich muss heute zur Bank gehen.', arabic: 'يجب أن أذهب إلى البنك اليوم.' },
      { id: 8, german: 'Wo kann ich Geld abheben?', arabic: 'أين يمكنني سحب المال؟' },
      { id: 9, german: 'In dieser Straße gibt es viele Restaurants.', arabic: 'يوجد في هذا الشارع الكثير من المطاعم.' },
      { id: 10, german: 'Die Innenstadt ist am Wochenende sehr voll.', arabic: 'وسط المدينة مزدحم جدًا في عطلة نهاية الأسبوع.' },
      { id: 11, german: 'Entschuldigung, wie komme ich zum Stadtzentrum?', arabic: 'عذرًا، كيف أصل إلى وسط المدينة؟' },
      { id: 12, german: 'Gehen Sie geradeaus und dann nach links.', arabic: 'اذهب مباشرة ثم انعطف إلى اليسار.' },
      { id: 13, german: 'Die Apotheke befindet sich gegenüber dem Supermarkt.', arabic: 'تقع الصيدلية مقابل السوبر ماركت.' },
      { id: 14, german: 'Das Museum ist nur fünf Minuten zu Fuß entfernt.', arabic: 'المتحف يبعد خمس دقائق فقط سيرًا على الأقدام.' },
      { id: 15, german: 'In unserer Gegend gibt es einen schönen Park.', arabic: 'يوجد في منطقتنا منتزه جميل.' },
      { id: 16, german: 'Ich fahre lieber mit der U-Bahn ins Zentrum.', arabic: 'أفضل الذهاب إلى وسط المدينة بالمترو.' },
      { id: 17, german: 'Meine Stadt ist groß und schön.', arabic: 'مدينتي كبيرة وجميلة.' },
      { id: 18, german: 'Wo ist das Rathaus?', arabic: 'أين مبنى البلدية؟' },
      { id: 19, german: 'Das Rathaus ist auf dem Marktplatz.', arabic: 'مبنى البلدية في ساحة السوق.' },
      { id: 20, german: 'Gibt es hier in der Nähe eine Bank?', arabic: 'هل يوجد بنك بالقرب من هنا؟' },
      { id: 21, german: 'Ja, die Bank ist in der Hauptstraße.', arabic: 'نعم، البنك في الشارع الرئيسي.' },
      { id: 22, german: 'Wie komme ich zum Bahnhof?', arabic: 'كيف أصل إلى محطة القطار؟' },
      { id: 23, german: 'Gehen Sie zuerst hundert Meter geradeaus.', arabic: 'اذهب أولًا مائة متر إلى الأمام مباشرة.' },
      { id: 24, german: 'Biegen Sie dann an der Ampel rechts ab.', arabic: 'ثم انعطف يمينًا عند إشارة المرور.' },
      { id: 25, german: 'Die Fußgängerampel ist rot.', arabic: 'إشارة مرور المشاة حمراء.' },
      { id: 26, german: 'Wir warten an der Ampel.', arabic: 'نحن ننتظر عند إشارة المرور.' },
      { id: 27, german: 'Jetzt ist die Ampel grün.', arabic: 'الآن إشارة المرور خضراء.' },
      { id: 28, german: 'Wir gehen über die Straße.', arabic: 'نعبر الشارع.' },
      { id: 29, german: 'Die Brücke führt über den Fluss.', arabic: 'الجسر يمر فوق النهر.' },
      { id: 30, german: 'In unserer Stadt gibt es einen großen Fluss.', arabic: 'يوجد نهر كبير في مدينتنا.' },
      { id: 31, german: 'Wo ist die nächste Polizei?', arabic: 'أين أقرب قسم شرطة؟' },
      { id: 32, german: 'Die Polizeistation ist neben dem Rathaus.', arabic: 'قسم الشرطة بجانب مبنى البلدية.' },
      { id: 33, german: 'Ich suche die Stadtbibliothek.', arabic: 'أبحث عن مكتبة المدينة.' },
      { id: 34, german: 'Die Bibliothek ist hinter der Schule.', arabic: 'المكتبة خلف المدرسة.' },
      { id: 35, german: 'Wo ist das Kino?', arabic: 'أين السينما؟' },
      { id: 36, german: 'Das Kino ist zwischen dem Café und der Bank.', arabic: 'السينما بين المقهى والبنك.' },
      { id: 37, german: 'Gibt es hier ein Hotel?', arabic: 'هل يوجد فندق هنا؟' },
      { id: 38, german: 'Ja, dort drüben ist ein gutes Hotel.', arabic: 'نعم، هناك في الجهة المقابلة فندق جيد.' },
      { id: 39, german: 'Die Bäckerei ist direkt an der Ecke.', arabic: 'المخبز عند ناصية الشارع مباشرة.' },
      { id: 40, german: 'Der Blumenladen ist neben der Post.', arabic: 'محل الزهور بجانب مكتب البريد.' },
      { id: 41, german: 'Der Kindergarten ist in unserer Straße.', arabic: 'روضة الأطفال في شارعنا.' },
      { id: 42, german: 'Auf dem Platz stehen viele Bäume.', arabic: 'توجد أشجار كثيرة في الساحة.' },
      { id: 43, german: 'Die Straßen in der Altstadt sind ruhig.', arabic: 'الشوارع في المدينة القديمة هادئة.' },
      { id: 44, german: 'Entschuldigung, ich bin fremd hier.', arabic: 'عذرًا، أنا غريب هنا.' },
      { id: 45, german: 'Können Sie mir den Weg auf der Karte zeigen?', arabic: 'هل يمكنك أن تريني الطريق على الخريطة؟' },
      { id: 46, german: 'Es ist ganz in der Nähe.', arabic: 'إنه قريب جدًا من هنا.' },
      { id: 47, german: 'Sie können einfach zu Fuß gehen.', arabic: 'يمكنك الذهاب بسهولة سيرًا على الأقدام.' },
      { id: 48, german: 'Vielen Dank für die Auskunft!', arabic: 'شكرًا جزيلًا على المعلومة!' },
      { id: 49, german: 'Der Zoo ist bei Kindern sehr beliebt.', arabic: 'حديقة الحيوان محبوبة جدًا لدى الأطفال.' },
      { id: 50, german: 'Am Abend sind die Straßen hell beleuchtet.', arabic: 'في المساء تكون الشوارع مضاءة جيدًا.' }
    ]
  },
  {
    id: 'directions-navigation',
    title: 'السؤال عن الاتجاهات والوصف (Wegbeschreibung)',
    sentences: [
      { id: 51, german: 'Entschuldigung, wo ist der Bahnhof?', arabic: 'عفوًا، أين محطة القطار؟' },
      { id: 52, german: 'Wie komme ich zum Zentrum?', arabic: 'كيف أصل إلى المركز؟' },
      { id: 53, german: 'Ich kenne mich hier nicht aus.', arabic: 'لا أعرف الطريق هنا.' },
      { id: 54, german: 'Gehen Sie geradeaus.', arabic: 'امشوا مستقيمًا.' },
      { id: 55, german: 'Dann biegen Sie rechts ab.', arabic: 'ثم انعطفوا يمينًا.' },
      { id: 56, german: 'Es ist gleich um die Ecke.', arabic: 'إنه قريب جدًا عند الزاوية.' },
      { id: 57, german: 'Wie komme ich zum Bahnhof?', arabic: 'كيف أصل إلى المحطة؟' },
      { id: 58, german: 'Zu Fuß sind es zehn Minuten.', arabic: 'على الأقدام عشر دقائق.' },
      { id: 59, german: 'Ist es weit weg?', arabic: 'هل هو بعيد؟' },
      { id: 60, german: 'Gibt es hier eine Apotheke in der Nähe?', arabic: 'هل توجد صيدلية قريبة هنا؟' },
      { id: 61, german: 'Wo ist die nächste Haltestelle?', arabic: 'أين أقرب محطة؟' },
      { id: 62, german: 'Können Sie mir das auf der Karte zeigen?', arabic: 'هل يمكنكم أن تروني ذلك على الخريطة؟' },
      { id: 63, german: 'Ich suche die Goethestraße.', arabic: 'أبحث عن شارع جوته.' },
      { id: 64, german: 'Die Straße ist links.', arabic: 'الشارع على اليسار.' },
      { id: 65, german: 'Folgen Sie der Straße.', arabic: 'اتبعوا الشارع.' },
      { id: 66, german: 'Es ist hinter dem Supermarkt.', arabic: 'إنه خلف السوبرماركت.' },
      { id: 67, german: 'Neben der Kirche ist ein Park.', arabic: 'بجوار الكنيسة توجد حديقة.' },
      { id: 68, german: 'Wo kann ich parken?', arabic: 'أين يمكنني ركن السيارة؟' },
      { id: 69, german: 'Ist das der richtige Weg?', arabic: 'هل هذا الطريق الصحيح؟' },
      { id: 70, german: 'Ich glaube, ich bin falsch.', arabic: 'أظن أنني في الطريق الخطأ.' },
      { id: 71, german: 'Können Sie mich mitnehmen?', arabic: 'هل يمكنكم أن تأخذوني معكم؟' },
      { id: 72, german: 'Wie heißt diese Straße?', arabic: 'ما اسم هذا الشارع؟' },
      { id: 73, german: 'Ich brauche ein Taxi.', arabic: 'أحتاج تاكسيًا.' },
      { id: 74, german: 'Der Weg ist sehr kompliziert.', arabic: 'الطريق معقد جدًا.' },
      { id: 75, german: 'Ich fahre mit dem Fahrrad.', arabic: 'سأذهب بالدراجة.' },
      { id: 76, german: 'Die Brücke ist gesperrt.', arabic: 'الجسر مغلق.' },
      { id: 77, german: 'Gibt es eine Abkürzung?', arabic: 'هل يوجد طريق مختصر؟' },
      { id: 78, german: 'Ich muss zurückgehen.', arabic: 'يجب أن أعود.' },
      { id: 79, german: 'Wo ist der Eingang?', arabic: 'أين المدخل؟' },
      { id: 80, german: 'Der Ausgang ist auf der anderen Seite.', arabic: 'المخرج على الجهة الأخرى.' },
      { id: 81, german: 'Ich stehe vor dem Museum.', arabic: 'أنا أمام المتحف.' },
      { id: 82, german: 'Das ist fünf Minuten von hier.', arabic: 'هذا يبعد خمس دقائق من هنا.' },
      { id: 83, german: 'Bitte wiederholen Sie das.', arabic: 'من فضلكم أعيدوا ذلك.' },
      { id: 84, german: 'Ich verstehe die Karte nicht.', arabic: 'لا أفهم الخريطة.' },
      { id: 85, german: 'Wo ist die Toilette in der Nähe?', arabic: 'أين مرحاض قريب؟' },
      { id: 86, german: 'Gehen Sie über die Kreuzung.', arabic: 'اعبروا التقاطع.' },
      { id: 87, german: 'Es ist auf der linken Seite.', arabic: 'إنه على الجانب الأيسر.' },
      { id: 88, german: 'Ich suche einen Geldautomaten.', arabic: 'أبحث عن ماكينة صراف آلي.' },
      { id: 89, german: 'Der Bus fährt in die Stadt.', arabic: 'الحافلة تتجه إلى المدينة.' },
      { id: 90, german: 'Wie lange dauert es zu Fuß?', arabic: 'كم يستغرق على الأقدام؟' },
      { id: 91, german: 'Ich habe kein Internet.', arabic: 'لا يوجد لدي إنترنت.' },
      { id: 92, german: 'Die Karte ist falsch.', arabic: 'الخريطة خاطئة.' },
      { id: 93, german: 'Ich frage lieber einen Einheimischen.', arabic: 'أفضل أن أسأل شخصًا محليًا.' },
      { id: 94, german: 'Danke für die Auskunft.', arabic: 'شكرًا على المعلومة.' },
      { id: 95, german: 'Ich gehe zu Fuß.', arabic: 'سأذهب على الأقدام.' },
      { id: 96, german: 'Wo ist der Marktplatz?', arabic: 'أين ساحة السوق؟' },
      { id: 97, german: 'Die Apotheke ist gleich dort.', arabic: 'الصيدلية هناك مباشرة.' },
      { id: 98, german: 'Ich brauche einen Stadtplan.', arabic: 'أحتاج خريطة للمدينة.' },
      { id: 99, german: 'Es ist nicht weit von hier.', arabic: 'إنه ليس بعيدًا من هنا.' },
      { id: 100, german: 'Ich bin fremd hier.', arabic: 'أنا غريب هنا.' }
    ]
  }
];

export default function SentencesCityDirections() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = cityAndDirectionsData.reduce(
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
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();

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
          margin-bottom: 16px;
          color: #22c55e;
          direction: rtl;
        }
        .search-box {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 22px auto;
          padding: 10px 14px;
          border-radius: 12px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 32px auto 14px auto;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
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
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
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

      <h1 className="page-title">جمل المدينة والاتجاهات (Stadt & Weg)</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <input
        type="text"
        className="search-box"
        placeholder="ابحث بالألماني أو العربي..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {cityAndDirectionsData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            !normalizedSearch ||
            item.german.toLowerCase().includes(normalizedSearch) ||
            item.arabic.includes(searchTerm.trim())
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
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