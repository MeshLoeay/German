import React, { useState } from 'react';

const transportData = [
  {
    id: 'trains-tickets',
    title: 'القطارات والتذاكر والمواعيد (Züge & Fahrkarten)',
    sentences: [
      { id: 1, german: 'Wann fährt der nächste Zug?', arabic: 'متى القطار القادم؟' },
      { id: 2, german: 'Ich brauche eine Fahrkarte nach München.', arabic: 'أحتاج تذكرة إلى ميونخ.' },
      { id: 3, german: 'Der Zug hat zwanzig Minuten Verspätung.', arabic: 'القطار متأخر عشرين دقيقة.' },
      { id: 4, german: 'Auf welchem Gleis fährt der Zug?', arabic: 'من أي رصيف ينطلق القطار؟' },
      { id: 5, german: 'Ich steige in Köln um.', arabic: 'سأغيّر القطار في كولونيا.' },
      { id: 6, german: 'Wo ist die U-Bahn-Station?', arabic: 'أين محطة المترو؟' },
      { id: 7, german: 'Ich fahre mit dem Bus.', arabic: 'سأذهب بالحافلة.' },
      { id: 8, german: 'Der Bus hält hier nicht.', arabic: 'الحافلة لا تتوقف هنا.' },
      { id: 9, german: 'Wie viele Stationen sind es?', arabic: 'كم عدد المحطات؟' },
      { id: 10, german: 'Ich muss umsteigen.', arabic: 'يجب أن أغير الوسيلة.' },
      { id: 11, german: 'Die nächste Haltestelle ist Hauptbahnhof.', arabic: 'المحطة القادمة هي المحطة المركزية.' },
      { id: 12, german: 'Der Zug hat heute Verspätung.', arabic: 'القطار متأخر اليوم.' },
      { id: 13, german: 'Ich habe einen Sitzplatz reserviert.', arabic: 'حجزت مقعدًا.' },
      { id: 14, german: 'Der Zug fällt heute aus.', arabic: 'القطار ملغى اليوم.' },
      { id: 15, german: 'Wo kann ich die Fahrkarte kaufen?', arabic: 'أين يمكنني شراء التذكرة؟' },
      { id: 16, german: 'Der Automat nimmt kein Bargeld.', arabic: 'الماكينة لا تقبل النقود.' },
      { id: 17, german: 'Ich fahre erster Klasse.', arabic: 'أسافر في الدرجة الأولى.' },
      { id: 18, german: 'Der Zug ist sehr voll.', arabic: 'القطار مزدحم جدًا.' },
      { id: 19, german: 'Ich habe den Zug verpasst.', arabic: 'فوّت القطار.' },
      { id: 20, german: 'Wann kommt der Zug an?', arabic: 'متى يصل القطار؟' },
      { id: 21, german: 'Der Schaffner kontrolliert die Tickets.', arabic: 'المحصل يفحص التذاكر.' }
    ]
  },
  {
    id: 'buses-tram-taxi',
    title: 'الحافلات والترام والتاكسي (Bus, Tram & Taxi)',
    sentences: [
      { id: 22, german: 'Ich möchte ein Taxi rufen.', arabic: 'أريد استدعاء تاكسي.' },
      { id: 23, german: 'Die Straßenbahn fährt alle fünf Minuten.', arabic: 'الترام كل خمس دقائق.' },
      { id: 24, german: 'Ich habe eine Monatskarte.', arabic: 'لدي تذكرة شهرية.' },
      { id: 25, german: 'Wo ist der Ausgang zur Stadt?', arabic: 'أين المخرج إلى المدينة؟' },
      { id: 26, german: 'Der Bahnhof ist sehr modern.', arabic: 'المحطة حديثة جدًا.' },
      { id: 27, german: 'Ich stehe lieber.', arabic: 'أفضل الوقوف.' },
      { id: 28, german: 'Der Zug ist pünktlich angekommen.', arabic: 'وصل القطار في موعده.' },
      { id: 29, german: 'Ich brauche eine Verbindung nach Hamburg.', arabic: 'أحتاج ربطًا إلى هامبورغ.' },
      { id: 30, german: 'Gibt es einen Nachtzug?', arabic: 'هل يوجد قطار ليلي؟' },
      { id: 31, german: 'Die Fahrt dauert zwei Stunden.', arabic: 'الرحلة تستغرق ساعتين.' },
      { id: 32, german: 'Ich habe mein Ticket auf dem Handy.', arabic: 'تذكرتي على هاتفي.' },
      { id: 33, german: 'Kann ich das Ticket stornieren?', arabic: 'هل يمكنني إلغاء التذكرة؟' },
      { id: 34, german: 'Der Bus ist zu spät.', arabic: 'الحافلة متأخرة.' },
      { id: 35, german: 'Wo muss ich aussteigen?', arabic: 'أين يجب أن أنزل؟' },
      { id: 36, german: 'Ich fahre bis zum Hauptbahnhof.', arabic: 'أسافر حتى المحطة المركزية.' },
      { id: 37, german: 'Der Zug hat keinen Speisewagen.', arabic: 'القطار بلا عربة طعام.' },
      { id: 38, german: 'Ich brauche einen Fahrschein für zwei Personen.', arabic: 'أحتاج تذكرة لشخصين.' },
      { id: 39, german: 'Der Bahnsteig ist dort drüben.', arabic: 'الرصيف هناك المقابل.' },
      { id: 40, german: 'Ich habe mich im Gleis geirrt.', arabic: 'أخطأت في الرصيف.' },
      { id: 41, german: 'Gibt es eine Ermäßigung für Studenten?', arabic: 'هل يوجد تخفيض للطلبة؟' },
      { id: 42, german: 'Ich muss noch fünf Minuten warten.', arabic: 'يجب أن أنتظر خمس دقائق.' },
      { id: 43, german: 'Der Zug hält in jedem Bahnhof.', arabic: 'القطار يتوقف في كل محطة.' }
    ]
  },
  {
    id: 'stations-riding-tips',
    title: 'أثناء الرحلة والمحطات (Unterwegs)',
    sentences: [
      { id: 44, german: 'Ich sitze im falschen Zug.', arabic: 'أنا في القطار الخطأ.' },
      { id: 45, german: 'Die Fahrkarten sind teuer geworden.', arabic: 'التذاكر أصبحت غالية.' },
      { id: 46, german: 'Ich nehme lieber das Fahrrad.', arabic: 'أفضل الدراجة.' },
      { id: 47, german: 'Der Busfahrer war sehr freundlich.', arabic: 'سائق الحافلة كان ودودًا جدًا.' },
      { id: 48, german: 'Ich steige an der nächsten Station aus.', arabic: 'سأنزل في المحطة القادمة.' },
      { id: 49, german: 'Die U-Bahn fährt bis ein Uhr.', arabic: 'المترو يعمل حتى الواحدة.' },
      { id: 50, german: 'Ich brauche einen Fahrschein.', arabic: 'أحتاج تذكرة.' }
    ]
  },
  {
    id: 'daily-commute-car-fuel',
    title: 'التنقل اليومي والسيارة والوقود (Alltag & Auto)',
    sentences: [
      { id: 51, german: 'Ich gehe nach der Arbeit zum Supermarkt.', arabic: 'أذهب إلى المتجر بعد العمل.' },
      { id: 52, german: 'Ich fahre jeden Morgen mit dem Auto zur Arbeit.', arabic: 'أذهب إلى العمل بالسيارة كل صباح.' },
      { id: 53, german: 'Heute fahre ich mit dem Fahrrad zur Arbeit.', arabic: 'أذهب إلى العمل بالدراجة اليوم.' },
      { id: 54, german: 'Ich nehme ein Taxi zum Flughafen.', arabic: 'سأستقل سيارة أجرة إلى المطار.' },
      { id: 55, german: 'Ich möchte ein Taxi bestellen.', arabic: 'أريد طلب سيارة أجرة.' },
      { id: 56, german: 'Können Sie mich zum Hotel bringen?', arabic: 'هل يمكنك توصيلي إلى الفندق؟' },
      { id: 57, german: 'Wie viel kostet die Fahrt zum Hotel?', arabic: 'كم تكلف الرحلة إلى الفندق؟' },
      { id: 58, german: 'Wann fährt der nächste Zug ab?', arabic: 'متى ينطلق القطار التالي؟' },
      { id: 59, german: 'Der Zug fährt in fünfzehn Minuten.', arabic: 'ينطلق القطار بعد خمس عشرة دقيقة.' },
      { id: 60, german: 'Muss ich unterwegs umsteigen?', arabic: 'هل يجب أن أغير القطار أثناء الطريق؟' },
      { id: 61, german: 'Ja, Sie müssen in Frankfurt umsteigen.', arabic: 'نعم، يجب أن تغير القطار في فرانكفورت.' },
      { id: 62, german: 'Ich muss mich beeilen.', arabic: 'يجب أن أسرع.' },
      { id: 63, german: 'Wir sind spät dran.', arabic: 'نحن متأخرون عن الموعد.' },
      { id: 64, german: 'Der Bus kommt in fünf Minuten.', arabic: 'ستصل الحافلة خلال خمس دقائق.' },
      { id: 65, german: 'Die U-Bahn-Station ist gleich dort.', arabic: 'محطة المترو هناك مباشرة.' },
      { id: 66, german: 'Welcher Bus fährt zum Bahnhof?', arabic: 'أي حافلة تذهب إلى محطة القطار؟' },
      { id: 67, german: 'Die Linie 5 fährt direkt zum Bahnhof.', arabic: 'الخط رقم 5 يذهب مباشرة إلى محطة القطار.' },
      { id: 68, german: 'Ich kaufe eine Fahrkarte am Automaten.', arabic: 'أشتري تذكرة من ماكينة التذاكر.' },
      { id: 69, german: 'Wie viel kostet eine Einzelfahrkarte?', arabic: 'كم سعر التذكرة الفردية؟' },
      { id: 70, german: 'Eine Tageskarte ist günstiger.', arabic: 'تذكرة اليوم الكامل أرخص.' },
      { id: 71, german: 'Der Zug nach Berlin fährt auf Gleis 3.', arabic: 'قطار برلين ينطلق من الرصيف رقم 3.' },
      { id: 72, german: 'Kommt der Zug heute pünktlich?', arabic: 'هل سيأتي القطار في موعده اليوم؟' },
      { id: 73, german: 'Nein, der Zug hat fünf Minuten Verspätung.', arabic: 'لا، القطار متأخر خمس دقائق.' },
      { id: 74, german: 'Wo steigen wir aus?', arabic: 'أين سننزل؟' },
      { id: 75, german: 'Wir müssen an der nächsten Haltestelle aussteigen.', arabic: 'يجب أن ننزل في المحطة القادمة.' },
      { id: 76, german: 'Ich steige am Hauptbahnhof ein.', arabic: 'أركب من محطة القطار الرئيسية.' },
      { id: 77, german: 'Bitte zeigen Sie Ihre Fahrkarte.', arabic: 'من فضلك أظهر تذكرتك.' },
      { id: 78, german: 'Hier ist meine Fahrkarte.', arabic: 'تفضل، هذه تذكرتي.' },
      { id: 79, german: 'Ist dieser Sitzplatz im Bus frei?', arabic: 'هل هذا المقعد في الحافلة شاغر؟' },
      { id: 80, german: 'Fahren Sie lieber mit dem Zug oder mit dem Bus?', arabic: 'هل تفضل السفر بالقطار أم بالحافلة؟' },
      { id: 81, german: 'Ich fahre lieber mit dem Zug.', arabic: 'أفضل السفر بالقطار.' },
      { id: 82, german: 'Der Zug ist schnell und bequem.', arabic: 'القطار سريع ومريح.' },
      { id: 83, german: 'Mein Vater hat ein neues Auto.', arabic: 'أبي لديه سيارة جديدة.' },
      { id: 84, german: 'Das Auto steht vor dem Haus.', arabic: 'السيارة متوقفة أمام المنزل.' },
      { id: 85, german: 'Hast du einen Führerschein?', arabic: 'هل لديك رخصة قيادة؟' },
      { id: 86, german: 'Ja, ich fahre gern Auto.', arabic: 'نعم، أحب قيادة السيارة.' },
      { id: 87, german: 'Wo ist die nächste Tankstelle?', arabic: 'أين أقرب محطة وقود؟' },
      { id: 88, german: 'Wir müssen heute noch tanken.', arabic: 'يجب أن نزود السيارة بالوقود اليوم.' },
      { id: 89, german: 'Das Taxi wartet schon vor der Tür.', arabic: 'سيارة الأجرة تنتظر بالفعل أمام الباب.' },
      { id: 90, german: 'Bitte fahren Sie mich zum Bahnhof.', arabic: 'من فضلك أوصلني إلى محطة القطار.' },
      { id: 91, german: 'Ich gehe heute lieber zu Fuß.', arabic: 'أفضل الذهاب سيرًا على الأقدام اليوم.' },
      { id: 92, german: 'Der Weg ist nicht weit.', arabic: 'الطريق ليس بعيدًا.' },
      { id: 93, german: 'Die Haltestelle ist direkt vor der Schule.', arabic: 'موقف الحافلة أمام المدرسة مباشرة.' },
      { id: 94, german: 'Der letzte Bus fährt um elf Uhr abends.', arabic: 'آخر حافلة تنطلق الساعة الحادية عشرة مساءً.' },
      { id: 95, german: 'Gute Fahrt!', arabic: 'أتمنى لك رحلة موفقة!' }
    ]
  }
];

export default function SentencesTransport() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = transportData.reduce(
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

      <h1 className="page-title">جمل المواصلات والقطارات (Verkehr & Zug)</h1>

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

      {transportData.map((category) => {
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