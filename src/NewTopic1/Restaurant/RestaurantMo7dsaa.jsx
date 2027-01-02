import React, { useState } from 'react';

const restaurantData = [
  { id: 1, sourceId: 345, titleAr: 'في المطعم', titleDe: 'Im Restaurant', lines: [
    { german: 'Einen Tisch für zwei, bitte.', arabic: 'طاولة لشخصين من فضلك.' },
    { german: 'Haben Sie reserviert?', arabic: 'هل حجزتم؟' },
    { german: 'Ja, auf den Namen Hassan.', arabic: 'نعم، باسم حسن.' },
    { german: 'Hier entlang, bitte.', arabic: 'من هنا من فضلك.' }
  ]},
  { id: 2, sourceId: 346, titleAr: 'الحجز', titleDe: 'Reservieren', lines: [
    { german: 'Ich möchte einen Tisch reservieren.', arabic: 'أريد حجز طاولة.' },
    { german: 'Für wie viele Personen?', arabic: 'لكم شخصًا؟' },
    { german: 'Für vier, um zwanzig Uhr.', arabic: 'لأربعة أشخاص، في الثامنة مساءً.' },
    { german: 'Das geht.', arabic: 'هذا ممكن.' }
  ]},
  { id: 3, sourceId: 347, titleAr: 'قائمة الطعام', titleDe: 'Speisekarte', lines: [
    { german: 'Die Speisekarte, bitte.', arabic: 'قائمة الطعام من فضلك.' },
    { german: 'Gern, hier ist sie.', arabic: 'بكل سرور، تفضل.' },
    { german: 'Was empfehlen Sie?', arabic: 'ماذا تنصحنا؟' },
    { german: 'Das Tagesgericht.', arabic: 'طبق اليوم.' }
  ]},
  { id: 4, sourceId: 348, titleAr: 'الطلب', titleDe: 'Bestellen', lines: [
    { german: 'Sind Sie bereit zu bestellen?', arabic: 'هل أنتم مستعدون للطلب؟' },
    { german: 'Ja, ich nehme die Suppe.', arabic: 'نعم، سآخذ الحساء.' },
    { german: 'Und als Hauptgericht?', arabic: 'وللطبق الرئيسي؟' },
    { german: 'Das Hähnchen mit Reis.', arabic: 'الدجاج مع الأرز.' }
  ]},
  { id: 5, sourceId: 349, titleAr: 'طلب المشروبات', titleDe: 'Getränke bestellen', lines: [
    { german: 'Was möchten Sie trinken?', arabic: 'ماذا تريدون أن تشربوا؟' },
    { german: 'Zwei Wasser und einen Tee.', arabic: 'ماءان وشاي.' },
    { german: 'Kommt sofort.', arabic: 'حالًا.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 6, sourceId: 350, titleAr: 'نباتي', titleDe: 'Vegetarisch', lines: [
    { german: 'Haben Sie vegetarische Gerichte?', arabic: 'هل لديكم أطباق نباتية؟' },
    { german: 'Ja, mehrere.', arabic: 'نعم، عدة أطباق.' },
    { german: 'Was ist ohne Fleisch?', arabic: 'أيها بدون لحم؟' },
    { german: 'Die Gemüsepfanne.', arabic: 'قدر الخضار.' }
  ]},
  { id: 7, sourceId: 351, titleAr: 'الحساسية', titleDe: 'Allergie', lines: [
    { german: 'Ich habe eine Nuss-Allergie.', arabic: 'عندي حساسية من المكسرات.' },
    { german: 'Dann nehmen Sie das hier.', arabic: 'إذًا خذ هذا.' },
    { german: 'Ist es sicher?', arabic: 'هل هو آمن؟' },
    { german: 'Ja, ohne Nüsse.', arabic: 'نعم، بدون مكسرات.' }
  ]},
  { id: 8, sourceId: 352, titleAr: 'الحساب', titleDe: 'Die Rechnung', lines: [
    { german: 'Die Rechnung, bitte.', arabic: 'الحساب من فضلك.' },
    { german: 'Zusammen oder getrennt?', arabic: 'معًا أم منفصلًا؟' },
    { german: 'Zusammen.', arabic: 'معًا.' },
    { german: 'Das macht vierunddreißig Euro.', arabic: 'الحساب أربعة وثلاثون يورو.' }
  ]},
  { id: 9, sourceId: 353, titleAr: 'البقشيش', titleDe: 'Trinkgeld', lines: [
    { german: 'Stimmt so.', arabic: 'الباقي لك.' },
    { german: 'Vielen Dank!', arabic: 'شكرًا جزيلًا!' },
    { german: 'Es war ein schöner Abend.', arabic: 'كانت أمسية جميلة.' },
    { german: 'Beehren Sie uns bald wieder.', arabic: 'نتشرف بزيارتكم قريبًا.' }
  ]},
  { id: 10, sourceId: 354, titleAr: 'الدفع بالبطاقة', titleDe: 'Kartenzahlung', lines: [
    { german: 'Kann ich mit Karte zahlen?', arabic: 'هل يمكنني الدفع بالبطاقة؟' },
    { german: 'Ja, natürlich.', arabic: 'نعم، بالطبع.' },
    { german: 'Hier ist meine Karte.', arabic: 'هذه بطاقتي.' },
    { german: 'Bitte geben Sie die PIN ein.', arabic: 'أدخل الرمز السري من فضلك.' }
  ]},
  { id: 11, sourceId: 355, titleAr: 'الدفع', titleDe: 'Bezahlen', lines: [
    { german: 'Wie möchten Sie zahlen?', arabic: 'كيف تريد أن تدفع؟' },
    { german: 'Bar, bitte.', arabic: 'نقدًا من فضلك.' },
    { german: 'Das sind zwölf Euro.', arabic: 'الحساب اثنا عشر يورو.' },
    { german: 'Hier bitte.', arabic: 'تفضل.' }
  ]},
  { id: 12, sourceId: 356, titleAr: 'الشكوى', titleDe: 'Reklamation', lines: [
    { german: 'Das Essen ist kalt.', arabic: 'الطعام بارد.' },
    { german: 'Oh, das tut mir leid.', arabic: 'آه، أنا آسف.' },
    { german: 'Können Sie es bitte aufwärmen?', arabic: 'هل يمكنك تسخينه من فضلك؟' },
    { german: 'Selbstverständlich.', arabic: 'بالتأكيد.' }
  ]},
  { id: 13, sourceId: 357, titleAr: 'طلب خاطئ', titleDe: 'Falsche Bestellung', lines: [
    { german: 'Das habe ich nicht bestellt.', arabic: 'لم أطلب هذا.' },
    { german: 'Entschuldigung, ich bringe das richtige.', arabic: 'آسف، سأحضر الطبق الصحيح.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Wir bitten um Verzeihung.', arabic: 'نعتذر عن ذلك.' }
  ]},
  { id: 14, sourceId: 358, titleAr: 'الحلوى', titleDe: 'Nachtisch', lines: [
    { german: 'Möchten Sie einen Nachtisch?', arabic: 'هل تريدون حلوى؟' },
    { german: 'Was gibt es?', arabic: 'ماذا يوجد؟' },
    { german: 'Pudding und Obstsalat.', arabic: 'بودينغ وسلطة فواكه.' },
    { german: 'Einmal Pudding, bitte.', arabic: 'بودينغ واحد من فضلك.' }
  ]},
  { id: 15, sourceId: 359, titleAr: 'المزيد من الخبز', titleDe: 'Mehr Brot', lines: [
    { german: 'Könnten wir mehr Brot haben?', arabic: 'هل يمكننا الحصول على مزيد من الخبز؟' },
    { german: 'Natürlich, gleich.', arabic: 'بالطبع، حالًا.' },
    { german: 'Und noch Wasser, bitte.', arabic: 'والمزيد من الماء من فضلك.' },
    { german: 'Kommt sofort.', arabic: 'حالًا.' }
  ]},
  { id: 16, sourceId: 360, titleAr: 'التوصية', titleDe: 'Empfehlung', lines: [
    { german: 'Was können Sie empfehlen?', arabic: 'ماذا تنصحنا به؟' },
    { german: 'Das Lammfleisch ist sehr gut.', arabic: 'لحم الضأن ممتاز.' },
    { german: 'Dann nehme ich das.', arabic: 'إذًا سآخذه.' },
    { german: 'Eine gute Wahl.', arabic: 'اختيار جيد.' }
  ]},
  { id: 17, sourceId: 361, titleAr: 'بوفيه الفطور', titleDe: 'Frühstücksbuffet', lines: [
    { german: 'Gibt es hier ein Frühstücksbuffet?', arabic: 'هل يوجد بوفيه فطور هنا؟' },
    { german: 'Ja, von sieben bis zehn.', arabic: 'نعم، من السابعة حتى العاشرة.' },
    { german: 'Ist es im Preis inbegriffen?', arabic: 'هل هو مشمول بالسعر؟' },
    { german: 'Ja, für Hotelgäste.', arabic: 'نعم، لنزلاء الفندق.' }
  ]},
  { id: 18, sourceId: 362, titleAr: 'الوجبات السريعة', titleDe: 'Imbiss', lines: [
    { german: 'Einmal Döner, bitte.', arabic: 'سندويش دونر واحد من فضلك.' },
    { german: 'Mit Soße?', arabic: 'مع صلصة؟' },
    { german: 'Ja, mit scharfer Soße.', arabic: 'نعم، مع صلصة حارة.' },
    { german: 'Zum Mitnehmen?', arabic: 'للأخذ؟' },
    { german: 'Nein, ich esse hier.', arabic: 'لا، سآكل هنا.' }
  ]},
  { id: 19, sourceId: 363, titleAr: 'البيتزا', titleDe: 'Pizza', lines: [
    { german: 'Ich möchte eine Pizza.', arabic: 'أريد بيتزا.' },
    { german: 'Welche Sorte?', arabic: 'أيّ نوع؟' },
    { german: 'Mit Gemüse.', arabic: 'بالخضار.' },
    { german: 'Groß oder klein?', arabic: 'كبيرة أم صغيرة؟' },
    { german: 'Groß, bitte.', arabic: 'كبيرة من فضلك.' }
  ]},
  { id: 20, sourceId: 364, titleAr: 'البطاطس المقلية', titleDe: 'Pommes', lines: [
    { german: 'Eine Portion Pommes, bitte.', arabic: 'حصة بطاطس مقلية من فضلك.' },
    { german: 'Mit Ketchup?', arabic: 'مع كاتشاب؟' },
    { german: 'Ja, bitte.', arabic: 'نعم من فضلك.' },
    { german: 'Das macht drei Euro.', arabic: 'الحساب ثلاثة يورو.' }
  ]},
  { id: 21, sourceId: 365, titleAr: 'البرغر', titleDe: 'Burger', lines: [
    { german: 'Einen Burger, bitte.', arabic: 'برغر واحد من فضلك.' },
    { german: 'Mit Käse?', arabic: 'مع جبن؟' },
    { german: 'Ja, ohne Zwiebeln.', arabic: 'نعم، بدون بصل.' },
    { german: 'Alles klar.', arabic: 'حسنًا.' }
  ]},
  { id: 22, sourceId: 366, titleAr: 'للأخذ', titleDe: 'Zum Mitnehmen', lines: [
    { german: 'Essen Sie hier oder zum Mitnehmen?', arabic: 'هل تأكل هنا أم تأخذ معك؟' },
    { german: 'Zum Mitnehmen.', arabic: 'للأخذ.' },
    { german: 'Zwei Minuten, bitte.', arabic: 'دقيقتان من فضلك.' },
    { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
  ]},
  { id: 23, sourceId: 367, titleAr: 'خدمة التوصيل', titleDe: 'Lieferservice', lines: [
    { german: 'Liefern Sie nach Hause?', arabic: 'هل توصلون إلى المنزل؟' },
    { german: 'Ja, ab zwanzig Euro.', arabic: 'نعم، ابتداءً من عشرين يورو.' },
    { german: 'Wie lange dauert es?', arabic: 'كم يستغرق؟' },
    { german: 'Etwa dreißig Minuten.', arabic: 'حوالي ثلاثين دقيقة.' }
  ]},
  { id: 24, sourceId: 368, titleAr: 'المخبز', titleDe: 'Bäckerei', lines: [
    { german: 'Guten Morgen! Was darf es sein?', arabic: 'صباح الخير! ماذا تريد؟' },
    { german: 'Drei Brötchen und ein Brot.', arabic: 'ثلاث خبزات صغيرة ورغيف.' },
    { german: 'Sonst noch etwas?', arabic: 'هل تريد شيئًا آخر؟' },
    { german: 'Nein, das ist alles.', arabic: 'لا، هذا كل شيء.' }
  ]},
  { id: 25, sourceId: 369, titleAr: 'محل اللحوم', titleDe: 'Metzgerei', lines: [
    { german: 'Ich hätte gern Hackfleisch.', arabic: 'أريد لحمًا مفرومًا.' },
    { german: 'Wie viel?', arabic: 'كم؟' },
    { german: 'Fünfhundert Gramm.', arabic: 'خمسمائة غرام.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 26, sourceId: 370, titleAr: 'السوق', titleDe: 'Markt', lines: [
    { german: 'Gehen wir auf den Markt?', arabic: 'هل نذهب إلى السوق؟' },
    { german: 'Ja, am Samstag.', arabic: 'نعم، يوم السبت.' },
    { german: 'Dort ist alles frisch.', arabic: 'كل شيء هناك طازج.' },
    { german: 'Und günstig.', arabic: 'وبسعر مناسب.' }
  ]},
  { id: 27, sourceId: 371, titleAr: 'السوبر ماركت', titleDe: 'Supermarkt', lines: [
    { german: 'Ich gehe zum Supermarkt.', arabic: 'سأذهب إلى السوبر ماركت.' },
    { german: 'Brauchst du etwas?', arabic: 'هل تحتاج إلى شيء؟' },
    { german: 'Ja, Eier und Milch.', arabic: 'نعم، بيضًا وحليبًا.' },
    { german: 'Mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 28, sourceId: 391, titleAr: 'مطعم العمل', titleDe: 'Kantine', lines: [
    { german: 'Wo isst du mittags?', arabic: 'أين تتناول الغداء؟' },
    { german: 'In der Kantine.', arabic: 'في مطعم الشركة.' },
    { german: 'Ist das Essen gut?', arabic: 'هل الطعام جيد؟' },
    { german: 'Ja, und günstig.', arabic: 'نعم، ورخيص.' }
  ]},
  { id: 29, sourceId: 397, titleAr: 'إعادة التعبئة', titleDe: 'Bitte nachfüllen', lines: [
    { german: 'Könnten Sie mein Glas nachfüllen?', arabic: 'هل يمكنك ملء كأسي مجددًا؟' },
    { german: 'Natürlich. Noch etwas?', arabic: 'بالطبع. شيئًا آخر؟' },
    { german: 'Nein, danke.', arabic: 'لا، شكرًا.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 30, sourceId: 398, titleAr: 'تغيير الطاولة', titleDe: 'Tisch wechseln', lines: [
    { german: 'Können wir den Tisch wechseln?', arabic: 'هل يمكننا تغيير الطاولة؟' },
    { german: 'Der Tisch am Fenster ist frei.', arabic: 'طاولة النافذة شاغرة.' },
    { german: 'Das wäre schön.', arabic: 'سيكون ذلك رائعًا.' },
    { german: 'Folgen Sie mir bitte.', arabic: 'اتبعني من فضلك.' }
  ]},
  { id: 31, sourceId: 399, titleAr: 'مطعم جيد', titleDe: 'Gutes Lokal', lines: [
    { german: 'Das Restaurant ist toll.', arabic: 'المطعم رائع.' },
    { german: 'Ja, das Essen ist ausgezeichnet.', arabic: 'نعم، الطعام ممتاز.' },
    { german: 'Wir kommen bestimmt wieder.', arabic: 'سنأتي مرة أخرى بالتأكيد.' },
    { german: 'Ich auch.', arabic: 'وأنا كذلك.' }
  ]}
];

export default function RestaurantDialogePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFullConversation = (conv) => {
    const fullText = [conv.titleDe, ...conv.lines.map((line) => line.german)].join('. ');
    speakGerman(fullText);
  };

  const renderColoredGerman = (textStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#ffffff',
      die: '#ec4899'
    };

    return textStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>{' '}
        </React.Fragment>
      );
    });
  };

  const filteredData = restaurantData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      String(conv.sourceId).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { direction: ltr; position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 20px 16px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; color: inherit; background: transparent; box-sizing: border-box; user-select: none; transition: border-color 0.2s ease; margin-bottom: 15px; cursor: pointer; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; font-size: 24px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 26px; height: 22px; padding: 0 6px; border-radius: 12px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; cursor: pointer; }
        .question-block { width: 100%; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; cursor: pointer; }
        .question-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 1.0rem; font-weight: 800; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .question-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 1.05rem; font-weight: 900; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
        .answers-box { width: 100%; margin-top: 10px; margin-bottom: 6px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 10px; }
        .answer-row { width: 100%; padding: 10px 14px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); background: transparent; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; box-sizing: border-box; cursor: pointer; transition: border-color 0.18s ease; }
        .answer-row:hover { border-color: #00bfff; }
        .answer-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 0.92rem; font-weight: 700; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .answer-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 0.95rem; font-weight: 800; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
      `}</style>

      <h1 className="page-title">محادثات المطاعم والطلبات باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة، رقم، أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div key={conv.id} className="vocab-card" onClick={() => speakGerman(conv.titleDe)}>
            <div className="item-number" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              {conv.id}
            </div>
            <div className="top-speaker-badge" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              <span>🔊</span>
            </div>
            <div className="question-block" onClick={(e) => { e.stopPropagation(); speakGerman(conv.titleDe); }}>
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>
            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div key={idx} className="answer-row" onClick={(e) => { e.stopPropagation(); speakGerman(line.german); }}>
                  <div className="answer-german">{renderColoredGerman(line.german)}</div>
                  <div className="answer-arabic">{line.arabic}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}