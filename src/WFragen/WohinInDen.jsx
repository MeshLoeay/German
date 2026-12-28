import React, { useState } from 'react';

// قائمة بيانات Wohin + in den (المذكر المنصوب Akkusativ): كل كلمة ومعاها جملتها وأسئلتها في نفس السطر
const wohinInDenOnlyData = [
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'in den Park', pronunciation: 'إن دين بارك', arabic: 'إلى الحديقة / المنتزه', speakText: 'in den Park', sentence: { german: 'Ich gehe in den Park.', arabic: 'أنا ذاهب إلى الحديقة.', speakText: 'Ich gehe in den Park.' }, questions: [{ q: 'Wohin gehst du spazieren?', qa: 'إلى أين تذهب للتنزه؟', a: 'Ich gehe in den Park spazieren.', aa: 'أنا ذاهب للتنزه في الحديقة.' }, { q: 'Wohin laufen die Hunde?', qa: 'إلى أين تركض الكلاب؟', a: 'Sie laufen in den Park.', aa: 'هم يركضون إلى الحديقة.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'in den Wald', pronunciation: 'إن دين فالت', arabic: 'إلى الغابة', speakText: 'in den Wald', sentence: { german: 'Ich gehe in den Wald.', arabic: 'أنا ذاهب إلى الغابة.', speakText: 'Ich gehe in den Wald.' }, questions: [{ q: 'Wohin fahrt ihr am Wochenende?', qa: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', a: 'Wir fahren am Wochenende in den Wald.', aa: 'نحن نذهب إلى الغابة في عطلة نهاية الأسبوع.' }, { q: 'Wohin geht der Jäger?', qa: 'إلى أين يذهب الصياد؟', a: 'Er geht in den Wald.', aa: 'هو ذاهب إلى الغابة.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'in den Garten', pronunciation: 'إن دين غارتن', arabic: 'إلى الحديقة المنزلية', speakText: 'in den Garten', sentence: { german: 'Ich gehe in den Garten.', arabic: 'أنا ذاهب إلى الحديقة المنزلية.', speakText: 'Ich gehe in den Garten.' }, questions: [{ q: 'Wohin geht dein Großvater?', qa: 'إلى أين يذهب جدك؟', a: 'Er geht in den Garten.', aa: 'هو ذاهب إلى الحديقة المنزلية.' }, { q: 'Wohin stellst du den Tisch?', qa: 'إلى أين تضع الطاولة؟', a: 'Ich stelle den Tisch in den Garten.', aa: 'أنا أضع الطاولة في الحديقة المنزلية.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'in den Supermarkt', pronunciation: 'إن دين زوبرماركت', arabic: 'إلى السوبر ماركت', speakText: 'in den Supermarkt', sentence: { german: 'Ich gehe in den Supermarkt.', arabic: 'أنا ذاهب إلى السوبر ماركت.', speakText: 'Ich gehe in den Supermarkt.' }, questions: [{ q: 'Wohin gehst du einkaufen?', qa: 'إلى أين تذهب للتسوق؟', a: 'Ich gehe in den Supermarkt einkaufen.', aa: 'أنا ذاهب للتسوق في السوبر ماركت.' }, { q: 'Wohin fährt deine Mutter?', qa: 'إلى أين تذهب والدتك؟', a: 'Sie fährt in den Supermarkt.', aa: 'هي ذاهبة إلى السوبر ماركت.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'in den Zug', pronunciation: 'إن دين تسوغ', arabic: 'إلى القطار', speakText: 'in den Zug', sentence: { german: 'Ich gehe in den Zug.', arabic: 'أنا أذهب إلى القطار.', speakText: 'Ich gehe in den Zug.' }, questions: [{ q: 'Wohin steigst du schnell ein?', qa: 'إلى أين تركب بسرعة؟', a: 'Ich steige schnell in den Zug ein.', aa: 'أنا أركب القطار بسرعة.' }, { q: 'Wohin tragen sie die Koffer?', qa: 'إلى أين يحملون الحقائب؟', a: 'Sie tragen die Koffer in den Zug.', aa: 'هم يحملون الحقائب إلى القطار.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'in den Bus', pronunciation: 'إن دين بوس', arabic: 'إلى الباص / الأتوبيس', speakText: 'in den Bus', sentence: { german: 'Ich gehe in den Bus.', arabic: 'أنا أذهب إلى الباص.', speakText: 'Ich gehe in den Bus.' }, questions: [{ q: 'Wohin steigen die Schüler ein?', qa: 'إلى أين يركب الطلاب؟', a: 'Sie steigen in den Bus ein.', aa: 'هم يركبون الباص.' }, { q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe jetzt in den Bus.', aa: 'أنا ذاهب إلى الباص الآن.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'in den Urlaub', pronunciation: 'إن دين أورلاوب', arabic: 'إلى الإجازة / العطلة', speakText: 'in den Urlaub', sentence: { german: 'Ich gehe in den Urlaub.', arabic: 'أنا أذهب إلى الإجازة.', speakText: 'Ich gehe in den Urlaub.' }, questions: [{ q: 'Wohin fahrt ihr nächste Woche?', qa: 'إلى أين تسافرون الأسبوع القادم؟', a: 'Wir fahren nächste Woche in den Urlaub.', aa: 'نحن نسافر في إجازة الأسبوع القادم.' }, { q: 'Wohin fliegt dein Bruder?', qa: 'إلى أين يسافر أخوك بالطائرة؟', a: 'Er fliegt in den Urlaub.', aa: 'هو يسافر في إجازة.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'in den Keller', pronunciation: 'إن دين كيلر', arabic: 'إلى القبو / البدروم', speakText: 'in den Keller', sentence: { german: 'Ich gehe in den Keller.', arabic: 'أنا أذهب إلى القبو.', speakText: 'Ich gehe in den Keller.' }, questions: [{ q: 'Wohin bringst du die alten Sachen?', qa: 'إلى أين تأخذ الأشياء القديمة؟', a: 'Ich bringe die alten Sachen in den Keller.', aa: 'أنا آخذ الأشياء القديمة إلى القبو.' }, { q: 'Wohin geht dein Vater?', qa: 'إلى أين يذهب والدك؟', a: 'Er geht in den Keller.', aa: 'هو يذهب إلى القبو.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'in den Club', pronunciation: 'إن دين كلوب', arabic: 'إلى النادي', speakText: 'in den Club', sentence: { german: 'Ich gehe in den Club.', arabic: 'أنا ذاهب إلى النادي.', speakText: 'Ich gehe in den Club.' }, questions: [{ q: 'Wohin geht ihr am Freitagabend?', qa: 'إلى أين تذهبون مساء الجمعة؟', a: 'Wir gehen am Freitagabend in den Club.', aa: 'نحن نذهب إلى النادي مساء الجمعة.' }, { q: 'Wohin fährt dein Freund?', qa: 'إلى أين يذهب صديقك؟', a: 'Er fährt in den Club.', aa: 'هو ذاهب إلى النادي.' }] },
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'in den Zoo', pronunciation: 'إن دين تسو', arabic: 'إلى حديقة الحيوان', speakText: 'in den Zoo', sentence: { german: 'Ich gehe in den Zoo.', arabic: 'أنا ذاهب إلى حديقة الحيوان.', speakText: 'Ich gehe in den Zoo.' }, questions: [{ q: 'Wohin geht ihr mit den Kindern?', qa: 'إلى أين تذهبون مع الأطفال؟', a: 'Wir gehen mit den Kindern in den Zoo.', aa: 'نحن نذهب مع الأطفال إلى حديقة الحيوان.' }, { q: 'Wohin fährt die Schulklasse?', qa: 'إلى أين يذهب طلاب الفصل؟', a: 'Die Schulklasse fährt in den Zoo.', aa: 'طلاب الفصل يذهبون إلى حديقة الحيوان.' }] },
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'in den Markt', pronunciation: 'إن دين ماركت', arabic: 'إلى السوق', speakText: 'in den Markt', sentence: { german: 'Ich gehe in den Markt.', arabic: 'أنا ذاهب إلى السوق.', speakText: 'Ich gehe in den Markt.' }, questions: [{ q: 'Wohin geht sie am Freitag?', qa: 'إلى أين تذهب يوم الجمعة؟', a: 'Sie geht am Freitag in den Markt.', aa: 'هي تذهب إلى السوق يوم الجمعة.' }, { q: 'Wohin gehen die Leute?', qa: 'إلى أين يذهب الناس؟', a: 'Sie gehen in den Markt.', aa: 'هم يذهبون إلى السوق.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fluss', german: 'in den Fluss', pronunciation: 'إن دين فلوس', arabic: 'إلى النهر', speakText: 'in den Fluss', sentence: { german: 'Ich gehe in den Fluss.', arabic: 'أنا ذاهب إلى النهر.', speakText: 'Ich gehe in den Fluss.' }, questions: [{ q: 'Wohin springt der Ball?', qa: 'إلى أين تقفز الكرة؟', a: 'Er springt in den Fluss.', aa: 'تقفز إلى النهر.' }, { q: 'Wohin schwimmen die Enten?', qa: 'إلى أين تسبح البطات؟', a: 'Sie schwimmen in den Fluss.', aa: 'هن يسبحن في النهر.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'in den Hof', pronunciation: 'إن دين هوف', arabic: 'إلى الفناء / الحوش', speakText: 'in den Hof', sentence: { german: 'Ich gehe in den Hof.', arabic: 'أنا ذاهب إلى الفناء.', speakText: 'Ich gehe in den Hof.' }, questions: [{ q: 'Wohin stellst du das Fahrrad?', qa: 'إلى أين تضع الدراجة؟', a: 'Ich stelle es in den Hof.', aa: 'أضعها في الفناء.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Flur', german: 'in den Flur', pronunciation: 'إن دين فلور', arabic: 'إلى الممر / الطرقة', speakText: 'in den Flur', sentence: { german: 'Ich gehe in den Flur.', arabic: 'أنا ذاهب إلى الممر.', speakText: 'Ich gehe in den Flur.' }, questions: [{ q: 'Wohin legst du die Schuhe?', qa: 'إلى أين تضع الأحذية؟', a: 'Ich lege sie in den Flur.', aa: 'أضعها في الممر.' }] },
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hafen', german: 'in den Hafen', pronunciation: 'إن دين هافن', arabic: 'إلى الميناء', speakText: 'in den Hafen', sentence: { german: 'Ich fahre in den Hafen.', arabic: 'أنا متجه إلى الميناء.', speakText: 'Ich fahre in den Hafen.' }, questions: [{ q: 'Wohin fährt das Schiff?', qa: 'إلى أين تذهب السفينة؟', a: 'Es fährt in den Hafen.', aa: 'هي تدخل الميناء.' }] },
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Laden', german: 'in den Laden', pronunciation: 'إن دين لادن', arabic: 'إلى المحل', speakText: 'in den Laden', sentence: { german: 'Ich gehe schnell in den Laden.', arabic: 'أدخل المحل بسرعة.', speakText: 'Ich gehe schnell in den Laden.' }, questions: [{ q: 'Wohin gehst du für Brot?', qa: 'إلى أين تذهب لشراء الخبز؟', a: 'Ich gehe in den Laden.', aa: 'أذهب إلى المحل.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Raum', german: 'in den Raum', pronunciation: 'إن دين راوم', arabic: 'إلى الغرفة / القاعة', speakText: 'in den Raum', sentence: { german: 'Alle Gäste kommen in den Raum.', arabic: 'يدخل جميع الضيوف إلى القاعة.', speakText: 'Alle Gäste kommen in den Raum.' }, questions: [{ q: 'Wohin gehen die Gäste?', qa: 'إلى أين يذهب الضيوف؟', a: 'Sie gehen in den Raum.', aa: 'يذهبون إلى القاعة.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Saal', german: 'in den Saal', pronunciation: 'إن دين زال', arabic: 'إلى الصالة الكبرى', speakText: 'in den Saal', sentence: { german: 'Wir gehen jetzt in den Saal.', arabic: 'ندخل الآن إلى الصالة الكبرى.', speakText: 'Wir gehen jetzt in den Saal.' }, questions: [{ q: 'Wohin geht ihr für das Konzert?', qa: 'إلى أين تذهبون للحفل؟', a: 'Wir gehen in den Saal.', aa: 'نذهب إلى الصالة الكبرى.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Kurs', german: 'in den Kurs', pronunciation: 'إن دين كورس', arabic: 'إلى الكورس / الدورة', speakText: 'in den Kurs', sentence: { german: 'Ich gehe jeden Morgen in den Kurs.', arabic: 'أذهب إلى الكورس كل صباح.', speakText: 'Ich gehe jeden Morgen in den Kurs.' }, questions: [{ q: 'Wohin gehst du um neun Uhr?', qa: 'إلى أين تذهب في التاسعة؟', a: 'Ich gehe in den Kurs.', aa: 'أذهب إلى الكورس.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Unterricht', german: 'in den Unterricht', pronunciation: 'إن دين أونتريخت', arabic: 'إلى الحصة الدراسية', speakText: 'in den Unterricht', sentence: { german: 'Die Schüler gehen in den Unterricht.', arabic: 'يدخل الطلاب إلى الحصة الدراسية.', speakText: 'Die Schüler gehen in den Unterricht.' }, questions: [{ q: 'Wohin gehen die Schüler?', qa: 'إلى أين يذهب الطلاب؟', a: 'Sie gehen in den Unterricht.', aa: 'يذهبون إلى الحصة.' }] },
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Gartenweg', german: 'in den Gartenweg', pronunciation: 'إن دين غارتن فيغ', arabic: 'إلى ممر الحديقة', speakText: 'in den Gartenweg', sentence: { german: 'Wir biegen in den Gartenweg ab.', arabic: 'ننعطف إلى ممر الحديقة.', speakText: 'Wir biegen in den Gartenweg ab.' }, questions: [{ q: 'Wohin fahrt ihr?', qa: 'إلى أين تتجهون؟', a: 'Wir fahren in den Gartenweg.', aa: 'نتجه إلى ممر الحديقة.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Aufzug', german: 'in den Aufzug', pronunciation: 'إن دين آوفتسوغ', arabic: 'إلى المصعد', speakText: 'in den Aufzug', sentence: { german: 'Wir steigen in den Aufzug.', arabic: 'نركب المصعد.', speakText: 'Wir steigen in den Aufzug.' }, questions: [{ q: 'Wohin geht ihr mit dem Gepäck?', qa: 'إلى أين تذهبون بالأمتعة؟', a: 'Wir gehen in den Aufzug.', aa: 'نذهب إلى المصعد.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tunnel', german: 'in den Tunnel', pronunciation: 'إن دين تونل', arabic: 'إلى النفق', speakText: 'in den Tunnel', sentence: { german: 'Der Zug fährt in den Tunnel.', arabic: 'يدخل القطار إلى النفق.', speakText: 'Der Zug fährt in den Tunnel.' }, questions: [{ q: 'Wohin fährt der Zug jetzt?', qa: 'إلى أين يسير القطار الآن؟', a: 'Er fährt in den Tunnel.', aa: 'يسير إلى النفق.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinInDenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (e, id) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // دالة تشغيل الصوت عبر متصفح الويب
  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0) {
      const firstWord = parts[0].toLowerCase();
      let wordColor = 'inherit';

      if (firstWord === 'der') wordColor = '#00bfff';
      else if (firstWord === 'das') wordColor = '#22c55e';
      else if (firstWord === 'die') wordColor = '#ec4899';

      if (wordColor !== 'inherit') {
        return (
          <span>
            <span style={{ color: wordColor, fontWeight: 'bold' }}>{parts[0]}</span> {parts.slice(1).join(' ')}
          </span>
        );
      }
    }
    return germanStr;
  };

  const renderColoredSubtitle = (subtitle) => {
    const marker = 'der';
    const idx = subtitle.indexOf(marker);
    if (idx === -1) return subtitle;

    return (
      <span>
        {subtitle.slice(0, idx)}
        <span style={{ color: '#00bfff', fontWeight: 900 }}>{marker}</span>
        {subtitle.slice(idx + marker.length)}
      </span>
    );
  };

  const filteredData = wohinInDenOnlyData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.pronunciation.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.categorySubtitle && item.categorySubtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.categoryGermanWord && item.categoryGermanWord.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  let lastCategoryKey = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
          width: 100%;
        }
        .search-input {
          width: 90%;
          max-width: 90%;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.88rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 30px 0 15px 0;
          gap: 6px;
          width: 100%;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
        }
        .category-subtitle {
          text-align: center;
          font-size: 0.88rem;
          font-weight: 800;
          color: inherit;
          direction: rtl;
        }
        .category-german-word {
          text-align: center;
          font-size: 0.92rem;
          font-weight: 800;
          color: inherit;
          direction: ltr;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          margin-bottom: 25px;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 26px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          min-height: 75px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          width: 100%;
          gap: 8px 12px;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          width: 24px;
          height: 24px;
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
        .center-speaker {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.15rem;
          line-height: 1;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          padding: 0;
        }
        .sentences-section {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-top: 14px;
        }
        .base-sentence-box {
          border: 1px solid rgba(34, 197, 94, 0.65);
          border-radius: 22px 6px;
          padding: 10px 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 12px;
          background: transparent;
        }
        .qa-pairs-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .qa-pair-box {
          border: 1px solid rgba(0, 191, 255, 0.55);
          border-radius: 22px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background: transparent;
        }
        .qa-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 12px;
          cursor: pointer;
        }
        .qa-row + .qa-row {
          border-top: 1px dashed rgba(148, 163, 184, 0.4);
          padding-top: 8px;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 18px;
          padding: 5px 22px;
          font-size: 0.85rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
        .toggle-sentences-btn:hover {
          transform: translateX(-50%) scale(1.04);
        }
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          direction: rtl;
        }
        .german-word {
          font-size: 0.98rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
          margin-right: auto;
        }
      `}</style>

      <h1 className="page-title">Wohin و in den</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو سؤال أو إجابة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
          const categoryKey = `${item.categoryNum}-${item.categoryTitle}`;
          const showHeading = categoryKey !== lastCategoryKey;
          lastCategoryKey = categoryKey;

          const baseSentence = item.sentence || null;
          const qaPairs = item.questions || [];
          const hasExtraContent = !!baseSentence || qaPairs.length > 0;
          const isOpen = !!openCards[item.id];

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-block">
                  <div className="category-heading">
                    <span className="category-badge">{item.categoryBadgeNum}</span>
                    <span>{item.categoryTitle}</span>
                  </div>
                  {item.categorySubtitle && (
                    <div className="category-subtitle">
                      {renderColoredSubtitle(item.categorySubtitle)}
                    </div>
                  )}
                  {item.categoryGermanWord && (
                    <div className="category-german-word">
                      {renderColoredGermanWord(item.categoryGermanWord)}
                    </div>
                  )}
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.speakText)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* السماعة نصها برّا ونصها جوّا */}
                <span
                  className="center-speaker"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(item.speakText);
                  }}
                  title="استمع للنطق"
                >
                  🔊
                </span>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {/* الجملة الخاصة بالكلمة ثم السؤال والإجابة في بوردر واحد */}
                {hasExtraContent && isOpen && (
                  <div className="sentences-section">
                    {baseSentence && (
                      <div
                        className="base-sentence-box"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakGerman(baseSentence.speakText || baseSentence.german);
                        }}
                      >
                        <div className="arabic-word">{baseSentence.arabic}</div>
                        <div className="german-word">{renderColoredGermanWord(baseSentence.german)}</div>
                      </div>
                    )}

                    {qaPairs.length > 0 && (
                      <div className="qa-pairs-container">
                        {qaPairs.map((pair, idx) => (
                          <div key={idx} className="qa-pair-box">
                            <div
                              className="qa-row"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakGerman(pair.q);
                              }}
                            >
                              <div className="arabic-word">{pair.qa}</div>
                              <div className="german-word">{renderColoredGermanWord(pair.q)}</div>
                            </div>
                            {pair.a && (
                              <div
                                className="qa-row"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakGerman(pair.a);
                                }}
                              >
                                <div className="arabic-word">{pair.aa}</div>
                                <div className="german-word">{renderColoredGermanWord(pair.a)}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* زر إظهار / إخفاء الجمل */}
                {hasExtraContent && (
                  <button
                    type="button"
                    className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                    onClick={(e) => toggleCardSentences(e, item.id)}
                  >
                    {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                  </button>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}