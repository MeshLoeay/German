import React, { useState } from 'react';

// قائمة بيانات Wohin + zu / zum / zur (30 كلمة بعد التنقية وتصحيح الاستثناءات)
const wohinZuZumZurData = [
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Flughafen', german: 'zum Flughafen', arabic: 'إلى المطار', speakText: 'zum Flughafen', sentence: { german: 'Ich fahre zum Flughafen.', arabic: 'أنا أذهب إلى المطار.', speakText: 'Ich fahre zum Flughafen.' }, questions: [{ q: 'Wohin fährst du früh am Morgen?', qa: 'إلى أين تذهب في الصباح الباكر؟', a: 'Ich fahre zum Flughafen.', aa: 'أذهب إلى المطار.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Friseur', german: 'zum Friseur', arabic: 'إلى الحلاق', speakText: 'zum Friseur', sentence: { german: 'Ich gehe zum Friseur.', arabic: 'أنا أذهب إلى الحلاق.', speakText: 'Ich gehe zum Friseur.' }, questions: [{ q: 'Wohin gehst du am Donnerstag?', qa: 'إلى أين تذهب يوم الخميس؟', a: 'Ich gehe zum Friseur.', aa: 'أذهب إلى الحلاق.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Bahnhof', german: 'zum Bahnhof', arabic: 'إلى محطة القطار', speakText: 'zum Bahnhof', sentence: { german: 'Wir fahren zum Bahnhof.', arabic: 'نحن نذهب إلى محطة القطار.', speakText: 'Wir fahren zum Bahnhof.' }, questions: [{ q: 'Wohin fahrt ihr mit dem Bus?', qa: 'إلى أين تذهبون بالباص؟', a: 'Wir fahren zum Bahnhof.', aa: 'نذهب إلى محطة القطار.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Supermarkt', german: 'zum Supermarkt', arabic: 'إلى السوبر ماركت', speakText: 'zum Supermarkt', sentence: { german: 'Ich gehe zum Supermarkt.', arabic: 'أنا أذهب إلى السوبر ماركت.', speakText: 'Ich gehe zum Supermarkt.' }, questions: [{ q: 'Wohin fährt deine Mutter?', qa: 'إلى أين تذهب والدتك؟', a: 'Sie fährt zum Supermarkt.', aa: 'هي تذهب إلى السوبر ماركت.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Sport', german: 'zum Sport', arabic: 'إلى الرياضة', speakText: 'zum Sport', sentence: { german: 'Sie gehen zum Sport.', arabic: 'هم يذهبون إلى الرياضة.', speakText: 'Sie gehen zum Sport.' }, questions: [{ q: 'Wohin gehen die Kinder?', qa: 'إلى أين يذهب الأطفال؟', a: 'Sie gehen zum Sport.', aa: 'يذهبون إلى الرياضة.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Arzt', german: 'zum Arzt', arabic: 'إلى الطبيب', speakText: 'zum Arzt', sentence: { german: 'Ich gehe zum Arzt.', arabic: 'أنا أذهب إلى الطبيب.', speakText: 'Ich gehe zum Arzt.' }, questions: [{ q: 'Wohin musst du heute gehen?', qa: 'إلى أين يجب أن تذهب اليوم؟', a: 'Ich gehe zum Arzt.', aa: 'أذهب إلى الطبيب.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'das Auto', german: 'zum Auto', arabic: 'إلى السيارة', speakText: 'zum Auto', sentence: { german: 'Wir gehen zum Auto.', arabic: 'نحن نذهب إلى السيارة.', speakText: 'Wir gehen zum Auto.' }, questions: [{ q: 'Wohin gehst du mit den Taschen?', qa: 'إلى أين تذهب بالحقائب؟', a: 'Ich gehe zum Auto.', aa: 'أذهب إلى السيارة.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Arbeit', german: 'zur Arbeit', arabic: 'إلى العمل', speakText: 'zur Arbeit', sentence: { german: 'Ich fahre zur Arbeit.', arabic: 'أنا أذهب إلى العمل.', speakText: 'Ich fahre zur Arbeit.' }, questions: [{ q: 'Wohin fährst du jeden Morgen?', qa: 'إلى أين تذهب كل صباح؟', a: 'Ich fahre zur Arbeit.', aa: 'أذهب إلى العمل.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Schule', german: 'zur Schule', arabic: 'إلى المدرسة', speakText: 'zur Schule', sentence: { german: 'Die Kinder gehen zur Schule.', arabic: 'يذهب الأطفال إلى المدرسة.', speakText: 'Die Kinder gehen zur Schule.' }, questions: [{ q: 'Wohin gehen die Kinder um acht Uhr?', qa: 'إلى أين يذهب الأطفال في الساعة الثامنة؟', a: 'Sie gehen zur Schule.', aa: 'يذهبون إلى المدرسة.' }] },
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Bibliothek', german: 'zur Bibliothek', arabic: 'إلى المكتبة', speakText: 'zur Bibliothek', sentence: { german: 'Sie geht zur Bibliothek.', arabic: 'هي تذهب إلى المكتبة.', speakText: 'Sie geht zur Bibliothek.' }, questions: [{ q: 'Wohin geht sie mit dem Buch?', qa: 'إلى أين تذهب هي بالكتاب؟', a: 'Sie geht zur Bibliothek.', aa: 'تذهب إلى المكتبة.' }] },
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Post', german: 'zur Post', arabic: 'إلى مكتب البريد', speakText: 'zur Post', sentence: { german: 'Ich gehe zur Post.', arabic: 'أنا أذهب إلى مكتب البريد.', speakText: 'Ich gehe zur Post.' }, questions: [{ q: 'Wohin gehst du mit dem Brief?', qa: 'إلى أين تذهب بالخطاب؟', a: 'Ich gehe zur Post.', aa: 'أذهب إلى مكتب البريد.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Apotheke', german: 'zur Apotheke', arabic: 'إلى الصيدلية', speakText: 'zur Apotheke', sentence: { german: 'Sie schickt ihn zur Apotheke.', arabic: 'هي ترسله إلى الصيدلية.', speakText: 'Sie schickt ihn zur Apotheke.' }, questions: [{ q: 'Wohin schickt sie ihren Sohn?', qa: 'إلى أين ترسل ابنها؟', a: 'Sie schickt ihn zur Apotheke.', aa: 'ترسله إلى الصيدلية.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'zu mir', arabic: 'إليّ', speakText: 'zu mir', sentence: { german: 'Er kommt zu mir.', arabic: 'هو يأتي إليّ.', speakText: 'Er kommt zu mir.' }, questions: [{ q: 'Wohin kommt dein Freund?', qa: 'إلى أين يأتي صديقك؟', a: 'Er kommt zu mir.', aa: 'يأتي إليّ.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'zu dir', arabic: 'إليك', speakText: 'zu dir', sentence: { german: 'Wir kommen zu dir.', arabic: 'نحن نأتي إليك.', speakText: 'Wir kommen zu dir.' }, questions: [{ q: 'Wohin kommen wir heute?', qa: 'إلى أين نأتي اليوم؟', a: 'Wir kommen zu dir.', aa: 'نأتي إليك.' }] },
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'zu ihr', arabic: 'إليها', speakText: 'zu ihr', sentence: { german: 'Sie fahren zu ihr.', arabic: 'هن يذهبن إليها.', speakText: 'Sie fahren zu ihr.' }, questions: [{ q: 'Wohin fahren die Mädchen?', qa: 'إلى أين تذهب الفتيات؟', a: 'Sie fahren zu ihr.', aa: 'يذهبن إليها.' }] },
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'zu ihm', arabic: 'إليه', speakText: 'zu ihm', sentence: { german: 'Er läuft zu ihm.', arabic: 'هو يركض إليه.', speakText: 'Er läuft zu ihm.' }, questions: [{ q: 'Wohin läuft der Junge?', qa: 'إلى أين يركض الولد؟', a: 'Er läuft zu ihm.', aa: 'يركض إليه.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'zu ihnen', arabic: 'إليهم', speakText: 'zu ihnen', sentence: { german: 'Wir fahren zu ihnen.', arabic: 'نحن نذهب إليهم.', speakText: 'Wir fahren zu ihnen.' }, questions: [{ q: 'Wohin fahrt ihr am Freitag?', qa: 'إلى أين تذهبون يوم الجمعة؟', a: 'Wir fahren zu ihnen.', aa: 'نذهب إليهم.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الأسماء في Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'zu Oma', arabic: 'إلى الجدة', speakText: 'zu Oma', sentence: { german: 'Wir fahren zu Oma.', arabic: 'نحن نذهب إلى الجدة.', speakText: 'Wir fahren zu Oma.' }, questions: [{ q: 'Wohin fahrt ihr am Sonntag?', qa: 'إلى أين تذهبون يوم الأحد؟', a: 'Wir fahren zu Oma.', aa: 'نذهب إلى الجدة.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الأسماء في Dativ من غير أداة', categoryGermanWord: 'zu Opa', german: 'zu Opa', arabic: 'إلى الجد', speakText: 'zu Opa', sentence: { german: 'Ich gehe zu Opa.', arabic: 'أذهب إلى الجد.', speakText: 'Ich gehe zu Opa.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe zu Opa.', aa: 'أذهب إلى الجد.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الأسماء في Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'zu Bekannten', arabic: 'إلى المعارف', speakText: 'zu Bekannten', sentence: { german: 'Wir fahren zu Bekannten.', arabic: 'نحن نذهب إلى معارفنا.', speakText: 'Wir fahren zu Bekannten.' }, questions: [{ q: 'Wohin fahrt ihr am Abend?', qa: 'إلى أين تذهبون في المساء؟', a: 'Wir fahren zu Bekannten.', aa: 'نذهب إلى معارفنا.' }] },
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Zahnarzt', german: 'zum Zahnarzt', arabic: 'إلى طبيب الأسنان', speakText: 'zum Zahnarzt', sentence: { german: 'Ich gehe morgen zum Zahnarzt.', arabic: 'أذهب إلى طبيب الأسنان غداً.', speakText: 'Ich gehe morgen zum Zahnarzt.' }, questions: [{ q: 'Wohin gehst du morgen?', qa: 'إلى أين تذهب غداً؟', a: 'Ich gehe zum Zahnarzt.', aa: 'أذهب إلى طبيب الأسنان.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'das Rathaus', german: 'zum Rathaus', arabic: 'إلى مبنى البلدية', speakText: 'zum Rathaus', sentence: { german: 'Wir fahren heute zum Rathaus.', arabic: 'نحن نذهب إلى مبنى البلدية اليوم.', speakText: 'Wir fahren heute zum Rathaus.' }, questions: [{ q: 'Wohin fahrt ihr heute?', qa: 'إلى أين تذهبون اليوم؟', a: 'Wir fahren zum Rathaus.', aa: 'نذهب إلى مبنى البلدية.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Universität', german: 'zur Universität', arabic: 'إلى الجامعة', speakText: 'zur Universität', sentence: { german: 'Ich fahre am Morgen zur Universität.', arabic: 'أذهب إلى الجامعة في الصباح.', speakText: 'Ich fahre am Morgen zur Universität.' }, questions: [{ q: 'Wohin fährst du am Morgen?', qa: 'إلى أين تذهب في الصباح؟', a: 'Ich fahre zur Universität.', aa: 'أذهب إلى الجامعة.' }] },
  { id: 24, categoryNum: 1, categoryBadgeNum: 24, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر في Dativ من غير أداة', categoryGermanWord: 'zu euch', german: 'zu euch', arabic: 'إليكم', speakText: 'zu euch', sentence: { german: 'Sie gehen am Abend zu euch.', arabic: 'هم يذهبون إليكم في المساء.', speakText: 'Sie gehen am Abend zu euch.' }, questions: [{ q: 'Wohin gehen sie am Abend?', qa: 'إلى أين يذهبون في المساء؟', a: 'Sie gehen zu euch.', aa: 'يذهبون إليكم.' }] },
  { id: 25, categoryNum: 1, categoryBadgeNum: 25, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Bäcker', german: 'zum Bäcker', arabic: 'إلى الخباز', speakText: 'zum Bäcker', sentence: { german: 'Ich gehe morgens zum Bäcker.', arabic: 'أذهب إلى الخباز صباحاً.', speakText: 'Ich gehe morgens zum Bäcker.' }, questions: [{ q: 'Wohin gehst du morgens?', qa: 'إلى أين تذهب صباحاً؟', a: 'Ich gehe zum Bäcker.', aa: 'أذهب إلى الخباز.' }] },
  { id: 26, categoryNum: 1, categoryBadgeNum: 26, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'der Metzger', german: 'zum Metzger', arabic: 'إلى الجزار', speakText: 'zum Metzger', sentence: { german: 'Ich fahre zum Metzger.', arabic: 'أذهب إلى الجزار.', speakText: 'Ich fahre zum Metzger.' }, questions: [{ q: 'Wohin fährst du heute?', qa: 'إلى أين تذهب اليوم؟', a: 'Ich fahre zum Metzger.', aa: 'أذهب إلى الجزار.' }] },
  { id: 27, categoryNum: 1, categoryBadgeNum: 27, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'das Krankenhaus', german: 'zum Krankenhaus', arabic: 'إلى المستشفى', speakText: 'zum Krankenhaus', sentence: { german: 'Wir fahren zum Krankenhaus.', arabic: 'نحن نذهب إلى المستشفى.', speakText: 'Wir fahren zum Krankenhaus.' }, questions: [{ q: 'Wohin fahrt ihr jetzt?', qa: 'إلى أين تذهبون الآن؟', a: 'Wir fahren zum Krankenhaus.', aa: 'نذهب إلى المستشفى.' }] },
  { id: 28, categoryNum: 1, categoryBadgeNum: 28, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع der و das، و zur = zu der مع die', categoryGermanWord: 'die Klinik', german: 'zur Klinik', arabic: 'إلى العيادة', speakText: 'zur Klinik', sentence: { german: 'Ich fahre zur Klinik.', arabic: 'أذهب إلى العيادة.', speakText: 'Ich fahre zur Klinik.' }, questions: [{ q: 'Wohin fährst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich fahre zur Klinik.', aa: 'أذهب إلى العيادة.' }] },
  { id: 29, categoryNum: 1, categoryBadgeNum: 29, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الأسماء في Dativ من غير أداة', categoryGermanWord: 'zu Kollegen', german: 'zu Kollegen', arabic: 'إلى الزملاء', speakText: 'zu Kollegen', sentence: { german: 'Ich gehe zu meinen Kollegen.', arabic: 'أذهب إلى زملائي.', speakText: 'Ich gehe zu meinen Kollegen.' }, questions: [{ q: 'Wohin gehst du nach der Pause?', qa: 'إلى أين تذهب بعد الاستراحة؟', a: 'Ich gehe zu meinen Kollegen.', aa: 'أذهب إلى زملائي.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinZuZumZurPage() {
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
    const tokens = [
      { word: 'der', color: '#00bfff' },
      { word: 'das', color: '#22c55e' },
      { word: 'die', color: '#ec4899' }
    ];

    const regex = new RegExp(`\\b(${tokens.map((t) => t.word).join('|')})\\b`, 'g');
    const parts = subtitle.split(regex);

    return (
      <span>
        {parts.map((part, idx) => {
          const matched = tokens.find((t) => t.word === part);
          if (matched) {
            return (
              <span key={idx} style={{ color: matched.color, fontWeight: 900 }}>
                {part}
              </span>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        })}
      </span>
    );
  };

  const filteredData = wohinZuZumZurData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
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

      <h1 className="page-title">Wohin و zu - zum - zur</h1>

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