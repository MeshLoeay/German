import React, { useState } from 'react';

const tumWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Eigentum', arabic: 'الملكية', sentences: [{ german: 'Das Eigentum ist geschützt.', arabic: 'الملكية محمية.' }, { german: 'Das Dokument beweist es.', arabic: 'الوثيقة تثبت ذلك.' }, { german: 'Das Gesetz gilt.', arabic: 'القانون سارٍ.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Heiligtum', arabic: 'المزار / المقدس', sentences: [{ german: 'Das Heiligtum ist alt.', arabic: 'المزار قديم.' }, { german: 'Das Gebäude liegt ruhig.', arabic: 'المبنى في مكان هادئ.' }, { german: 'Das Licht ist gedämpft.', arabic: 'الإضاءة خافتة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Wachstum', arabic: 'النمو', sentences: [{ german: 'Das Wachstum steigt langsam.', arabic: 'النمو يرتفع ببطء.' }, { german: 'Das Team plant weiter.', arabic: 'الفريق يخطط للاستمرار.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Brauchtum', arabic: 'العرف / التقاليد', sentences: [{ german: 'Das Brauchtum lebt weiter.', arabic: 'التقاليد مستمرة.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }, { german: 'Das Dorf feiert.', arabic: 'القرية تحتفل.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Königtum', arabic: 'الملكية / الحكم الملكي', sentences: [{ german: 'Das Königtum hat Geschichte.', arabic: 'للملكية تاريخ.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحها.' }, { german: 'Das Kapitel endet.', arabic: 'الفصل ينتهي.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Bürgertum', arabic: 'الطبقة البرجوازية / المواطنون', sentences: [{ german: 'Das Bürgertum wählte mit.', arabic: 'الطبقة شاركت في التصويت.' }, { german: 'Das Thema ist historisch.', arabic: 'الموضوع تاريخي.' }, { german: 'Das Gespräch läuft.', arabic: 'النقاش مستمر.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Christentum', arabic: 'المسيحية', sentences: [{ german: 'Das Christentum prägte Europa.', arabic: 'أثّرت في تاريخ أوروبا.' }, { german: 'Das Museum zeigt Kunst.', arabic: 'المتحف يعرض فنًا.' }, { german: 'Das Seminar beginnt.', arabic: 'الندوة تبدأ.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Judentum', arabic: 'اليهودية', sentences: [{ german: 'Das Judentum hat alte Texte.', arabic: 'لها نصوص قديمة.' }, { german: 'Das Archiv bewahrt sie.', arabic: 'الأرشيف يحفظها.' }, { german: 'Das Kapitel ist klar.', arabic: 'الفصل واضح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Altertum', arabic: 'العصور القديمة', sentences: [{ german: 'Das Altertum fasziniert viele.', arabic: 'العصور القديمة تجذب كثيرين.' }, { german: 'Das Museum zeigt Funde.', arabic: 'المتحف يعرض آثارًا.' }, { german: 'Das Licht ist weich.', arabic: 'الإضاءة هادئة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -tum) — الأشهر واليومي', german: 'das Priestertum', arabic: 'الكهنوت', sentences: [{ german: 'Das Priestertum ist traditionell.', arabic: 'الكهنوت تقليدي.' }, { german: 'Das Buch beschreibt es.', arabic: 'الكتاب يصفه.' }, { german: 'Das Wort ist alt.', arabic: 'الكلمة قديمة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Kaisertum', arabic: 'الإمبراطورية', sentences: [{ german: 'Das Kaisertum endete spät.', arabic: 'الإمبراطورية انتهت متأخرة.' }, { german: 'Das Archiv zeigt Karten.', arabic: 'الأرشيف يعرض خرائط.' }, { german: 'Das Thema passt.', arabic: 'الموضوع مناسب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Herzogtum', arabic: 'الدوقية', sentences: [{ german: 'Das Herzogtum war klein.', arabic: 'الدوقية كانت صغيرة.' }, { german: 'Das Schloss steht noch.', arabic: 'القصر ما زال قائمًا.' }, { german: 'Das Dorf ist ruhig.', arabic: 'القرية هادئة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Fürstentum', arabic: 'الإمارة', sentences: [{ german: 'Das Fürstentum liegt im Gebirge.', arabic: 'الإمارة في الجبال.' }, { german: 'Das Wetter ist kühl.', arabic: 'الطقس بارد.' }, { german: 'Das Land ist klein.', arabic: 'البلد صغير.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Rittertum', arabic: 'الفروسية', sentences: [{ german: 'Das Rittertum ist ein Motiv.', arabic: 'الفروسية موضوع أدبي.' }, { german: 'Das Buch erzählt davon.', arabic: 'الكتاب يحكي عنها.' }, { german: 'Das Bild ist alt.', arabic: 'الصورة قديمة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Beamtentum', arabic: 'السلك الوظيفي الحكومي', sentences: [{ german: 'Das Beamtentum hat Regeln.', arabic: 'للسلك الوظيفي قواعد.' }, { german: 'Das Gesetz regelt es.', arabic: 'القانون ينظمه.' }, { german: 'Das Amt arbeitet.', arabic: 'الدائرة تعمل.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Studententum', arabic: 'الوسط الطلابي', sentences: [{ german: 'Das Studententum ist aktiv.', arabic: 'الوسط الطلابي نشط.' }, { german: 'Das Campusleben pulsiert.', arabic: 'حياة الحرم نابضة.' }, { german: 'Das Café ist voll.', arabic: 'المقهى ممتلئ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Künstlertum', arabic: 'الفن / حياة الفنانين', sentences: [{ german: 'Das Künstlertum braucht Freiheit.', arabic: 'الفن يحتاج حرية.' }, { german: 'Das Atelier ist hell.', arabic: 'المرسم مشرق.' }, { german: 'Das Bild wirkt.', arabic: 'اللوحة مؤثرة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Heldentum', arabic: 'البطولة', sentences: [{ german: 'Das Heldentum ist ein Thema.', arabic: 'البطولة موضوع متكرر.' }, { german: 'Das Gedicht klingt ernst.', arabic: 'القصيدة تبدو جادة.' }, { german: 'Das Buch endet.', arabic: 'الكتاب ينتهي.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Märtyrertum', arabic: 'الاستشهاد', sentences: [{ german: 'Das Märtyrertum hat Symbolik.', arabic: 'للمفهوم رمزية.' }, { german: 'Das Kapitel ist kurz.', arabic: 'الفصل قصير.' }, { german: 'Das Textstück bleibt.', arabic: 'النص باقٍ.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -tum) — مجتمع وتاريخ وثقافة', german: 'das Volkstum', arabic: 'الفلكلور / الهوية الشعبية', sentences: [{ german: 'Das Volkstum zeigt Lieder.', arabic: 'يُظهر أغانٍ شعبية.' }, { german: 'Das Fest ist bunt.', arabic: 'المهرجان مبهج.' }, { german: 'Das Dorf lädt ein.', arabic: 'القرية تدعو.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Recht', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Gesetz gilt.', arabic: 'القانون سارٍ.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Phantom', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bild täuscht.', arabic: 'الصورة خادعة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Heiligtum-Buch', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch liegt dort.', arabic: 'الكتاب هناك.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Mönchtum', arabic: 'الرهبنة', sentences: [{ german: 'Das Mönchtum hat Tradition.', arabic: 'للرهبنة تقاليد.' }, { german: 'Das Kloster liegt still.', arabic: 'الدير هادئ.' }, { german: 'Das Tor ist zu.', arabic: 'البوابة مغلقة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Bauerntum', arabic: 'الفلاحون / الزراعة التقليدية', sentences: [{ german: 'Das Bauerntum prägte das Land.', arabic: 'أثّر في الريف.' }, { german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }, { german: 'Das Jahr wechselt.', arabic: 'السنة تتغير.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Deutschtum', arabic: 'الطابع الألماني (تاريخي)', sentences: [{ german: 'Das Wort ist historisch.', arabic: 'الكلمة تاريخية.' }, { german: 'Das Lexikon erklärt es.', arabic: 'المعجم يشرحها.' }, { german: 'Das Beispiel reicht.', arabic: 'المثال يكفي.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Spießertum', arabic: 'التزمت / ضيق الأفق', sentences: [{ german: 'Das Spießertum wirkt eng.', arabic: 'يبدو ضيق الأفق.' }, { german: 'Das Gespräch wechselt.', arabic: 'الحديث يتغير.' }, { german: 'Das Buch kritisiert es.', arabic: 'الكتاب ينتقده.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Altertum-Bild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Foto ist alt.', arabic: 'الصورة قديمة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Judentum-Archiv', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Archiv ist offen.', arabic: 'الأرشيف مفتوح.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentumshaus', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Haus steht fest.', arabic: 'المنزل ثابت.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Ziel', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }] },
  { id: 32, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Beamtentum-Recht', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Recht gilt.', arabic: 'الحق محفوظ.' }] },
  { id: 33, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Rittertum-Buch', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch ist alt.', arabic: 'الكتاب قديم.' }] },
  { id: 34, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Königtum-Bild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bild zeigt es.', arabic: 'الصورة توضحه.' }] },
  { id: 35, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Blatt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Blatt liegt dort.', arabic: 'الورقة هناك.' }] },
  { id: 36, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Priestertum-Amt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Amt ist alt.', arabic: 'المنصب قديم.' }] },
  { id: 37, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Fürstentum-Land', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Land ist klein.', arabic: 'البلد صغير.' }] },
  { id: 38, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Modell', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Modell hilft.', arabic: 'النموذج يساعد.' }] },
  { id: 39, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Brauchtum-Fest', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }] },
  { id: 40, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Amt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Amt prüft es.', arabic: 'الدائرة تفحصه.' }] },
  { id: 41, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Herzogtum-Schloss', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Schloss steht.', arabic: 'القصر قائم.' }] },
  { id: 42, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Kaisertum-Archiv', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Archiv ist voll.', arabic: 'الأرشيف ممتلئ.' }] },
  { id: 43, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Tempo', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tempo steigt.', arabic: 'الوتيرة ترتفع.' }] },
  { id: 44, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Archiv', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Blatt ist klar.', arabic: 'الورقة واضحة.' }] },
  { id: 45, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Volkstum-Fest', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Fest läuft.', arabic: 'المهرجان مستمر.' }] },
  { id: 46, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Plan', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 47, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Buch', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch hilft.', arabic: 'الكتاب يساعد.' }] },
  { id: 48, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Jahr', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Jahr endet.', arabic: 'السنة تنتهي.' }] },
  { id: 49, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Eigentum-Tor', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tor ist zu.', arabic: 'البوابة مغلقة.' }] },
  { id: 50, categoryNum: 3, categoryTitle: 'نهاية (das -tum) — مفاهيم ومصطلحات إضافية', german: 'das Wachstum-Signal', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Signal passt.', arabic: 'الإشارة مناسبة.' }] }
];

const pureTumWordsData = tumWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('tum')
);

export default function DasTumWordsPage() {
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

  const renderColoredTumWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('tum') && noun.length > 3;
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
      const lowerCore = core.toLowerCase();

      if (lowerCore === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lowerCore.endsWith('tum') && core.length > 3) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -3)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-3)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = pureTumWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -tum)</h1>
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
                  <div className="german-word">{renderColoredTumWord(item.german)}</div>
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