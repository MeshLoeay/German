import React, { useState } from 'react';

const kontinenteUndLaenderKomplettData = [
  // القارات (1 - 6)
  { id: 1, article: '', word: 'Europa', arabic: 'أوروبا', sentences: [{ german: 'Europa hat viele Länder.', arabic: 'أوروبا بها دول كثيرة.' }, { german: 'Wir reisen durch Europa.', arabic: 'نسافر عبر أوروبا.' }] },
  { id: 2, article: '', word: 'Asien', arabic: 'آسيا', sentences: [{ german: 'Asien ist groß.', arabic: 'آسيا كبيرة.' }, { german: 'Er wohnt in Asien.', arabic: 'هو يسكن في آسيا.' }] },
  { id: 3, article: '', word: 'Afrika', arabic: 'أفريقيا', sentences: [{ german: 'Afrika hat schöne Natur.', arabic: 'أفريقيا بها طبيعة جميلة.' }, { german: 'Ich komme aus Afrika.', arabic: 'أنا من أفريقيا.' }] },
  { id: 4, article: '', word: 'Amerika', arabic: 'أمريكا', sentences: [{ german: 'Amerika ist weit weg.', arabic: 'أمريكا بعيدة جدًا.' }, { german: 'Sie fliegt nach Amerika.', arabic: 'هي تسافر جوًا إلى أمريكا.' }] },
  { id: 5, article: '', word: 'Australien', arabic: 'أستراليا', sentences: [{ german: 'Australien ist ein Kontinent.', arabic: 'أستراليا قارة.' }, { german: 'Er reist nach Australien.', arabic: 'هو يسافر إلى أستراليا.' }] },
  { id: 6, article: '', word: 'Antarktika', arabic: 'القارة القطبية الجنوبية', sentences: [{ german: 'Antarktika ist sehr kalt.', arabic: 'القارة القطبية الجنوبية باردة جدًا.' }, { german: 'In Antarktika gibt es viel Eis.', arabic: 'في القارة القطبية الجنوبية يوجد جليد كثير.' }] },

  // الدول (7 - 42)
  { id: 7, article: '', word: 'Ägypten', arabic: 'مصر', sentences: [{ german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' }, { german: 'Ägypten ist sehr bekannt.', arabic: 'مصر مشهورة جدًا.' }] },
  { id: 8, article: '', word: 'Deutschland', arabic: 'ألمانيا', sentences: [{ german: 'Deutschland liegt in Europa.', arabic: 'ألمانيا تقع في أوروبا.' }, { german: 'Ich lerne Deutsch für Deutschland.', arabic: 'أتعلم الألمانية من أجل ألمانيا.' }] },
  { id: 9, article: '', word: 'Österreich', arabic: 'النمسا', sentences: [{ german: 'Österreich ist im Süden.', arabic: 'النمسا في الجنوب.' }, { german: 'Wir fahren nach Österreich.', arabic: 'نذهب إلى النمسا.' }] },
  { id: 10, article: 'die', word: 'Schweiz', arabic: 'سويسرا', sentences: [{ german: 'Die Schweiz hat hohe Berge.', arabic: 'سويسرا بها جبال عالية.' }, { german: 'Ich möchte in die Schweiz reisen.', arabic: 'أريد السفر إلى سويسرا.' }] },
  { id: 11, article: '', word: 'Jordanien', arabic: 'الأردن', sentences: [{ german: 'Jordanien liegt im Nahen Osten.', arabic: 'الأردن يقع في الشرق الأوسط.' }, { german: 'Wir besuchen Jordanien.', arabic: 'نحن نزور الأردن.' }] },
  { id: 12, article: '', word: 'Libanon', arabic: 'لبنان', sentences: [{ german: 'Der Libanon hat schöne Berge.', arabic: 'لبنان بها جبال جميلة.' }, { german: 'Er kommt aus dem Libanon.', arabic: 'هو من لبنان.' }] },
  { id: 13, article: '', word: 'Tunesien', arabic: 'تونس', sentences: [{ german: 'Tunesien liegt in Nordafrika.', arabic: 'تونس تقع في شمال أفريقيا.' }, { german: 'Sie reist nach Tunesien.', arabic: 'هي تسافر إلى تونس.' }] },
  { id: 14, article: '', word: 'Marokko', arabic: 'المغرب', sentences: [{ german: 'Marokko ist sehr beliebt.', arabic: 'المغرب محبوب جدًا.' }, { german: 'Wir fliegen nach Marokko.', arabic: 'نسافر جوًا إلى المغرب.' }] },
  { id: 15, article: '', word: 'Katar', arabic: 'قطر', sentences: [{ german: 'Katar ist ein Land am Golf.', arabic: 'قطر دولة على الخليج.' }, { german: 'Er arbeitet in Katar.', arabic: 'هو يعمل في قطر.' }] },
  { id: 16, article: '', word: 'Kuwait', arabic: 'الكويت', sentences: [{ german: 'Kuwait liegt am Persischen Golf.', arabic: 'الكويت تقع على الخليج العربي.' }, { german: 'Ich kenne Kuwait.', arabic: 'أعرف الكويت.' }] },
  { id: 17, article: '', word: 'Oman', arabic: 'عُمان', sentences: [{ german: 'Der Oman hat eine lange Küste.', arabic: 'عُمان لها ساحل طويل.' }, { german: 'Wir fahren in den Oman.', arabic: 'نذهب إلى عُمان.' }] },
  { id: 18, article: '', word: 'Saudi-Arabien', arabic: 'السعودية', sentences: [{ german: 'Saudi-Arabien liegt in Asien.', arabic: 'السعودية تقع في آسيا.' }, { german: 'Er arbeitet in Saudi-Arabien.', arabic: 'هو يعمل في السعودية.' }] },
  { id: 19, article: 'die', word: 'Vereinigten Arabischen Emirate', arabic: 'الإمارات العربية المتحدة', sentences: [{ german: 'Die Vereinigten Arabischen Emirate sind modern.', arabic: 'الإمارات العربية المتحدة حديثة.' }, { german: 'Wir besuchen die Vereinigten Arabischen Emirate.', arabic: 'نزور الإمارات العربية المتحدة.' }] },
  { id: 20, article: '', word: 'Algerien', arabic: 'الجزائر', sentences: [{ german: 'Algerien liegt in Nordafrika.', arabic: 'الجزائر تقع في شمال أفريقيا.' }, { german: 'Er reist nach Algerien.', arabic: 'هو يسافر إلى الجزائر.' }] },
  { id: 21, article: '', word: 'Bahrain', arabic: 'البحرين', sentences: [{ german: 'Bahrain ist ein Inselstaat.', arabic: 'البحرين دولة جزرية.' }, { german: 'Wir besuchen Bahrain.', arabic: 'نحن نزور البحرين.' }] },
  { id: 22, article: 'die', word: 'Türkei', arabic: 'تركيا', sentences: [{ german: 'Die Türkei liegt in Europa und Asien.', arabic: 'تركيا تقع في أوروبا وآسيا.' }, { german: 'Wir fliegen in die Türkei.', arabic: 'نسافر جوًا إلى تركيا.' }] },
  { id: 23, article: '', word: 'Frankreich', arabic: 'فرنسا', sentences: [{ german: 'Frankreich liegt neben Deutschland.', arabic: 'فرنسا بجانب ألمانيا.' }, { german: 'Ich möchte Frankreich besuchen.', arabic: 'أريد زيارة فرنسا.' }] },
  { id: 24, article: '', word: 'Italien', arabic: 'إيطاليا', sentences: [{ german: 'Italien ist im Süden.', arabic: 'إيطاليا في الجنوب.' }, { german: 'Wir fahren nach Italien.', arabic: 'نذهب إلى إيطاليا.' }] },
  { id: 25, article: '', word: 'Spanien', arabic: 'إسبانيا', sentences: [{ german: 'Spanien hat viele Strände.', arabic: 'إسبانيا بها شواطئ كثيرة.' }, { german: 'Sie reist nach Spanien.', arabic: 'هي تسافر إلى إسبانيا.' }] },
  { id: 26, article: '', word: 'Großbritannien', arabic: 'بريطانيا العظمى', sentences: [{ german: 'Großbritannien ist eine Inselgruppe.', arabic: 'بريطانيا العظمى مجموعة جزر.' }, { german: 'Er lebt in Großbritannien.', arabic: 'هو يعيش في بريطانيا.' }] },
  { id: 27, article: 'die', word: 'USA', arabic: 'الولايات المتحدة', sentences: [{ german: 'Die USA sind sehr groß.', arabic: 'الولايات المتحدة كبيرة جدًا.' }, { german: 'Ich fliege in die USA.', arabic: 'أسافر جوًا إلى الولايات المتحدة.' }] },
  { id: 28, article: '', word: 'Belgien', arabic: 'بلجيكا', sentences: [{ german: 'Belgien liegt in Europa.', arabic: 'بلجيكا تقع في أوروبا.' }, { german: 'Brüssel liegt in Belgien.', arabic: 'بروكسل تقع في بلجيكا.' }] },
  { id: 29, article: 'die', word: 'Niederlande', arabic: 'هولندا', sentences: [{ german: 'Die Niederlande sind flach.', arabic: 'هولندا منبسطة.' }, { german: 'Ich fahre in die Niederlande.', arabic: 'أسافر إلى هولندا.' }] },
  { id: 30, article: '', word: 'Luxemburg', arabic: 'لوكسمبورغ', sentences: [{ german: 'Luxemburg ist ein kleines Land.', arabic: 'لوكسمبورغ دولة صغيرة.' }, { german: 'Er arbeitet in Luxemburg.', arabic: 'هو يعمل في لوكسمبورغ.' }] },
  { id: 31, article: '', word: 'Polen', arabic: 'بولندا', sentences: [{ german: 'Polen grenzt an Deutschland.', arabic: 'بولندا تحد ألمانيا.' }, { german: 'Wir reisen nach Polen.', arabic: 'نسافر إلى بولندا.' }] },
  { id: 32, article: '', word: 'Schweden', arabic: 'السويد', sentences: [{ german: 'Schweden liegt in Nordeuropa.', arabic: 'السويد تقع في شمال أوروبا.' }, { german: 'Sie studiert in Schweden.', arabic: 'هي تدرس في السويد.' }] },
  { id: 33, article: '', word: 'Norwegen', arabic: 'النرويج', sentences: [{ german: 'Norwegen hat viele Fjorde.', arabic: 'النرويج بها مضايق بحرية كثيرة.' }, { german: 'Wir fahren nach Norwegen.', arabic: 'نسافر إلى النرويج.' }] },
  { id: 34, article: '', word: 'Dänemark', arabic: 'الدنمارك', sentences: [{ german: 'Dänemark liegt im Norden.', arabic: 'الدنمارك تقع في الشمال.' }, { german: 'Er besucht Dänemark.', arabic: 'هو يزور الدنمارك.' }] },
  { id: 35, article: '', word: 'Kanada', arabic: 'كندا', sentences: [{ german: 'Kanada ist sehr groß.', arabic: 'كندا كبيرة جدًا.' }, { german: 'Ich möchte nach Kanada.', arabic: 'أريد الذهاب إلى كندا.' }] },
  { id: 36, article: '', word: 'Japan', arabic: 'اليابان', sentences: [{ german: 'Japan liegt in Ostasien.', arabic: 'اليابان تقع في شرق آسيا.' }, { german: 'Sie fliegt nach Japan.', arabic: 'هي تسافر جوًا إلى اليابان.' }] },
  { id: 37, article: '', word: 'China', arabic: 'الصين', sentences: [{ german: 'China hat viele Einwohner.', arabic: 'الصين بها سكان كثيرون.' }, { german: 'Wir handeln mit China.', arabic: 'نتاجر مع الصين.' }] },
  { id: 38, article: '', word: 'Indien', arabic: 'الهند', sentences: [{ german: 'Indien ist ein großes Land.', arabic: 'الهند دولة كبيرة.' }, { german: 'Er reist nach Indien.', arabic: 'هو يسافر إلى الهند.' }] },
  { id: 39, article: '', word: 'Brasilien', arabic: 'البرازيل', sentences: [{ german: 'Brasilien liegt in Südamerika.', arabic: 'البرازيل تقع في أمريكا الجنوبية.' }, { german: 'Wir sehen Brasilien.', arabic: 'نحن نرى البرازيل.' }] },
  { id: 40, article: '', word: 'Russland', arabic: 'روسيا', sentences: [{ german: 'Russland ist flächenmäßig riesig.', arabic: 'روسيا ضخمة من حيث المساحة.' }, { german: 'Er lebt in Russland.', arabic: 'هو يعيش في روسيا.' }] },
  { id: 41, article: '', word: 'Griechenland', arabic: 'اليونان', sentences: [{ german: 'Griechenland hat viele Inseln.', arabic: 'اليونان بها جزر كثيرة.' }, { german: 'Wir machen Urlaub in Griechenland.', arabic: 'نقضي إجازتنا في اليونان.' }] },
  { id: 42, article: '', word: 'Portugal', arabic: 'البرتغال', sentences: [{ german: 'Portugal liegt am Atlantik.', arabic: 'البرتغال تقع على الأطلسي.' }, { german: 'Sie fliegt nach Portugal.', arabic: 'هي تسافر جوًا إلى البرتغال.' }] }
];

export default function KontinenteUndLaenderKomplettPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[()]/g, '').replace(/[|/–—]+/g, ', ').trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderArticle = (article) => {
    const colorMap = { der: '#00bfff', das: '#22c55e', die: '#ec4899' };
    if (!article || !colorMap[article]) return null;
    return <span style={{ color: colorMap[article], fontWeight: 'bold', marginRight: 6 }}>{article}</span>;
  };

  const filteredData = kontinenteUndLaenderKomplettData.filter(
    (item) =>
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.article.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      String(item.id).includes(searchTerm)
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 12px; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 22px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 28px; height: 22px; padding: 0 6px; border-radius: 999px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 10px; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; }
        .sentences-box { width: 100%; margin-top: 12px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 8px; }
        .sentence-row { width: 100%; padding: 8px 12px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); display: flex; flex-direction: column; gap: 3px; box-sizing: border-box; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.88rem; font-weight: 800; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.88rem; font-weight: 700; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 30px 6px; padding: 4px 16px; font-size: 0.75rem; font-weight: 900; color: #fff; cursor: pointer; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">القارات والدول — Kontinente & Länder (42 عنصرًا)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالرقم أو الكلمة الألمانية أو العربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const isOpen = !!openCards[item.id];
          return (
            <div key={item.id} className="vocab-card" onClick={() => speakGerman(`${item.article} ${item.word}`)}>
              <div className="item-number">{item.id}</div>
              <div className="top-speaker-badge">🔊</div>

              <div className="vocab-main-row">
                <div className="arabic-word">{item.arabic}</div>
                <div className="german-word">
                  {renderArticle(item.article)}
                  <span>{item.word}</span>
                </div>
              </div>

              {isOpen && item.sentences?.length > 0 && (
                <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                  {item.sentences.map((s, idx) => (
                    <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                      <div className="sentence-arabic">{s.arabic}</div>
                      <div className="sentence-german">{s.german}</div>
                    </div>
                  ))}
                </div>
              )}

              {item.sentences?.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}