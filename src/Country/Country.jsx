import React from 'react';

const countries = [
  // --- دول بدون أداة (Null / Neutral) ---
  { id: 1, de: 'Deutschland', article: '', ar: 'ألمانيا', code: 'de', sentenceDe: 'Ich komme aus Deutschland.\nIch spreche Deutsch.', sentenceAr: 'أنا قادم من ألمانيا.\nأنا أتحدث الألمانية.\nأنا ألماني.\nأنا ألمانية.' },
  { id: 2, de: 'Ägypten', article: '', ar: 'مصر', code: 'eg', sentenceDe: 'Ich komme aus Ägypten.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من مصر.\nأنا أتحدث العربية.\nأنا مصري.\nأنا مصرية.' },
  { id: 3, de: 'Spanien', article: '', ar: 'إسبانيا', code: 'es', sentenceDe: 'Ich komme aus Spanien.\nIch spreche Spanisch.', sentenceAr: 'أنا قادم من إسبانيا.\nأنا أتحدث الإسبانية.\nأنا إسباني.\nأنا إسبانية.' },
  { id: 4, de: 'Frankreich', article: '', ar: 'فرنسا', code: 'fr', sentenceDe: 'Ich komme aus Frankreich.\nIch spreche Französisch.', sentenceAr: 'أنا قادم من فرنسا.\nأنا أتحدث الفرنسية.\nأنا فرنسي.\nأنا فرنسية.' },
  { id: 5, de: 'Italien', article: '', ar: 'إيطاليا', code: 'it', sentenceDe: 'Ich komme aus Italien.\nIch spreche Italienisch.', sentenceAr: 'أنا قادم من إيطاليا.\nأنا أتحدث الإيطالية.\nأنا إيطالي.\nأنا إيطالية.' },
  { id: 6, de: 'Österreich', article: '', ar: 'النمسا', code: 'at', sentenceDe: 'Ich komme aus Österreich.\nIch spreche Deutsch.', sentenceAr: 'أنا قادم من النمسا.\nأنا أتحدث الألمانية.\nأنا نمساوي.\nأنا نمساوية.' },
  { id: 7, de: 'Großbritannien', article: '', ar: 'بريطانيا', code: 'gb', sentenceDe: 'Ich komme aus Großbritannien.\nIch spreche Englisch.', sentenceAr: 'أنا قادم من بريطانيا.\nأنا أتحدث الإنجليزية.\nأنا بريطاني.\nأنا بريطانية.' },
  { id: 8, de: 'Griechenland', article: '', ar: 'اليونان', code: 'gr', sentenceDe: 'Ich komme aus Griechenland.\nIch spreche Griechisch.', sentenceAr: 'أنا قادم من اليونان.\nأنا أتحدث اليونانية.\nأنا يوناني.\nأنا يونانية.' },
  { id: 9, de: 'Saudi-Arabien', article: '', ar: 'السعودية', code: 'sa', sentenceDe: 'Ich komme aus Saudi-Arabien.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من السعودية.\nأنا أتحدث العربية.\nأنا سعودي.\nأنا سعودية.' },
  { id: 10, de: 'Algerien', article: '', ar: 'الجزائر', code: 'dz', sentenceDe: 'Ich komme aus Algerien.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من الجزائر.\nأنا أتحدث العربية.\nأنا جزائري.\nأنا جزائرية.' },
  { id: 11, de: 'Marokko', article: '', ar: 'المغرب', code: 'ma', sentenceDe: 'Ich komme aus Marokko.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من المغرب.\nأنا أتحدث العربية.\nأنا مغربي.\nأنا مغربية.' },
  { id: 12, de: 'Katar', article: '', ar: 'قطر', code: 'qa', sentenceDe: 'Ich komme aus Katar.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من قطر.\nأنا أتحدث العربية.\nأنا قطري.\nأنا قطرية.' },
  { id: 13, de: 'Kuwait', article: '', ar: 'الكويت', code: 'kw', sentenceDe: 'Ich komme aus Kuwait.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من الكويت.\nأنا أتحدث العربية.\nأنا كويتي.\nأنا كويتية.' },
  { id: 14, de: 'Tunisien', article: '', ar: 'تونس', code: 'tn', sentenceDe: 'Ich komme aus Tunisien.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من تونس.\nأنا أتحدث العربية.\nأنا تونسي.\nأنا تونسية.' },
  { id: 15, de: 'Jordanien', article: '', ar: 'الأردن', code: 'jo', sentenceDe: 'Ich komme aus Jordanien.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من الأردن.\nأنا أتحدث العربية.\nأنا أردني.\nأنا أردنية.' },
  { id: 16, de: 'Oman', article: '', ar: 'عُمان', code: 'om', sentenceDe: 'Ich komme aus Oman.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من عُمان.\nأنا أتحدث العربية.\nأنا عماني.\nأنا عمانية.' },
  { id: 17, de: 'Palästina', article: '', ar: 'فلسطين', code: 'ps', sentenceDe: 'Ich komme aus Palästina.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من فلسطين.\nأنا أتحدث العربية.\nأنا فلسطيني.\nأنا فلسطينية.' },
  { id: 18, de: 'Syrien', article: '', ar: 'سوريا', code: 'sy', sentenceDe: 'Ich komme aus Syrien.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من سوريا.\nأنا أتحدث العربية.\nأنا سوري.\nأنا سورية.' },
  { id: 19, de: 'Libyen', article: '', ar: 'ليبيا', code: 'ly', sentenceDe: 'Ich komme aus Libyen.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من ليبيا.\nأنا أتحدث العربية.\nأنا ليبي.\nأنا ليبية.' },
  { id: 20, de: 'Kanada', article: '', ar: 'كندا', code: 'ca', sentenceDe: 'Ich komme aus Kanada.\nIch spreche Englisch und Französisch.', sentenceAr: 'أنا قادم من كندا.\nأنا أتحدث الإنجليزية والفرنسية.\nأنا كندي.\nأنا كندية.' },
  { id: 21, de: 'Brasilien', article: '', ar: 'البرازيل', code: 'br', sentenceDe: 'Ich komme aus Brasilien.\nIch spreche Portugiesisch.', sentenceAr: 'أنا قادم من البرازيل.\nأنا أتحدث البرتغالية.\nأنا برازيلي.\nأنا برازيلية.' },
  { id: 22, de: 'Japan', article: '', ar: 'اليابان', code: 'jp', sentenceDe: 'Ich komme aus Japan.\nIch spreche Japanisch.', sentenceAr: 'أنا قادم من اليابان.\nأنا أتحدث اليابانية.\nأنا ياباني.\nأنا يابانية.' },
  { id: 23, de: 'China', article: '', ar: 'الصين', code: 'cn', sentenceDe: 'Ich komme aus China.\nIch spreche Chinesisch.', sentenceAr: 'أنا قادم من الصين.\nأنا أتحدث الصينية.\nأنا صيني.\nأنا صينية.' },
  { id: 24, de: 'Indien', article: '', ar: 'الهند', code: 'in', sentenceDe: 'Ich komme aus Indien.\nIch spreche Hindi und Englisch.', sentenceAr: 'أنا قادم من الهند.\nأنا أتحدث الهندية والإنجليزية.\nأنا هندي.\nأنا هندية.' },
  { id: 25, de: 'Russland', article: '', ar: 'روسيا', code: 'ru', sentenceDe: 'Ich komme aus Russland.\nIch spreche Russisch.', sentenceAr: 'أنا قادم من روسيا.\nأنا أتحدث الروسية.\nأنا روسي.\nأنا روسية.' },
  { id: 26, de: 'Australien', article: '', ar: 'أستراليا', code: 'au', sentenceDe: 'Ich komme aus Australien.\nIch spreche Englisch.', sentenceAr: 'أنا قادم من أستراليا.\nأنا أتحدث الإنجليزية.\nأنا أسترالي.\nأنا أسترالية.' },
  { id: 27, de: 'Schweden', article: '', ar: 'السويد', code: 'se', sentenceDe: 'Ich komme aus Schweden.\nIch spreche Schwedisch.', sentenceAr: 'أنا قادم من السويد.\nأنا أتحدث السويدية.\nأنا سويدي.\nأنا سويدية.' },
  { id: 28, de: 'Norwegen', article: '', ar: 'النرويج', code: 'no', sentenceDe: 'Ich komme aus Norwegen.\nIch spreche Norwegisch.', sentenceAr: 'أنا قادم من النرويج.\nأنا أتحدث النرويجية.\nأنا نرويجي.\nأنا نرويجية.' },
  { id: 29, de: 'Dänemark', article: '', ar: 'الدنمارك', code: 'dk', sentenceDe: 'Ich komme aus Dänemark.\nIch spreche Dänisch.', sentenceAr: 'أنا قادم من الدنمارك.\nأنا أتحدث الدنماركية.\nأنا دنماركي.\nأنا دنماركية.' },
  { id: 30, de: 'Finnland', article: '', ar: 'فنلندا', code: 'fi', sentenceDe: 'Ich komme aus Finnland.\nIch spreche Finnisch.', sentenceAr: 'أنا قادم من فنلندا.\nأنا أتحدث الفنلندية.\nأنا فنلندي.\nأنا فنلندية.' },
  { id: 31, de: 'Polen', article: '', ar: 'بولندا', code: 'pl', sentenceDe: 'Ich komme aus Polen.\nIch spreche Polnisch.', sentenceAr: 'أنا قادم من بولندا.\nأنا أتحدث البولندية.\nأنا بولندي.\nأنا بولندية.' },
  { id: 32, de: 'Portugal', article: '', ar: 'البرتغال', code: 'pt', sentenceDe: 'Ich komme aus Portugal.\nIch spreche Portugiesisch.', sentenceAr: 'أنا قادم من البرتغال.\nأنا أتحدث البرتغالية.\nأنا برتغالي.\nأنا برتغالية.' },
  { id: 33, de: 'Belgien', article: '', ar: 'بلجيكا', code: 'be', sentenceDe: 'Ich komme aus Belgien.\nIch spreche Niederländisch und Französisch.', sentenceAr: 'أنا قادم من بلجيكا.\nأنا أتحدث الهولندية والفرنسية.\nأنا بلجيكي.\nأنا بلجيكية.' },
  { id: 34, de: 'Ungarn', article: '', ar: 'المجر', code: 'hu', sentenceDe: 'Ich komme aus Ungarn.\nIch spreche Ungarisch.', sentenceAr: 'أنا قادم من المجر.\nأنا أتحدث المجرية.\nأنا مجري.\nأنا مجرية.' },
  { id: 35, de: 'Rumänien', article: '', ar: 'رومانيا', code: 'ro', sentenceDe: 'Ich komme aus Rumänien.\nIch spreche Rumänisch.', sentenceAr: 'أنا قادم من رومانيا.\nأنا أتحدث الرومانية.\nأنا روماني.\nأنا رومانية.' },

  // --- دول تأخذ الأداة feminin (die -> aus der) ---
  { id: 36, de: 'die Schweiz', article: 'die', ar: 'سويسرا', code: 'ch', sentenceDe: 'Ich komme aus der Schweiz.\nIch spreche Deutsch.', sentenceAr: 'أنا قادم من سويسرا.\nأنا أتحدث الألمانية.\nأنا سويسري.\nأنا سويسرية.' },
  { id: 37, de: 'die Türkei', article: 'die', ar: 'تركيا', code: 'tr', sentenceDe: 'Ich komme aus der Türkei.\nIch spreche Türkisch.', sentenceAr: 'أنا قادم من تركيا.\nأنا أتحدث التركية.\nأنا تركي.\nأنا تركية.' },
  { id: 38, de: 'die Ukraine', article: 'die', ar: 'أوكرانيا', code: 'ua', sentenceDe: 'Ich komme aus der Ukraine.\nIch spreche Ukrainisch.', sentenceAr: 'أنا قادم من أوكرانيا.\nأنا أتحدث الأوكرانية.\nأنا أوكراني.\nأنا أوكرانية.' },
  { id: 39, de: 'die Slowakei', article: 'die', ar: 'سلوفاكيا', code: 'sk', sentenceDe: 'Ich komme aus der Slowakei.\nIch spreche Slowakisch.', sentenceAr: 'أنا قادم من سلوفاكيا.\nأنا أتحدث السلوفاكية.\nأنا سلوفاكي.\nأنا سلوفاكية.' },
  { id: 40, de: 'die Mongolei', article: 'die', ar: 'منغوليا', code: 'mn', sentenceDe: 'Ich komme aus der Mongolei.\nIch spreche Mongolisch.', sentenceAr: 'أنا قادم من منغوليا.\nأنا أتحدث المغولية.\nأنا منغولي.\nأنا منغولية.' },

  // --- دول تأخذ الأداة Plural (die -> aus den) ---
  { id: 41, de: 'die USA', article: 'die', ar: 'الولايات المتحدة', code: 'us', sentenceDe: 'Ich komme aus den USA.\nIch spreche Englisch.', sentenceAr: 'أنا قادم من الولايات المتحدة.\nأنا أتحدث الإنجليزية.\nأنا أمريكي.\nأنا أمريكية.' },
  { id: 42, de: 'die Niederlande', article: 'die', ar: 'هولندا', code: 'nl', sentenceDe: 'Ich komme aus den Niederlanden.\nIch spreche Niederländisch.', sentenceAr: 'أنا قادم من هولندا.\nأنا أتحدث الهولندية.\nأنا هولندي.\nأنا هولندية.' },
  { id: 43, de: 'die UAE', article: 'die', ar: 'الإمارات', code: 'ae', sentenceDe: 'Ich komme aus den VAE.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من الإمارات.\nأنا أتحدث العربية.\nأنا إماراتي.\nأنا إماراتية.' },

  // --- دول تأخذ الأداة maskulin (der -> aus dem) ---
  { id: 44, de: 'der Irak', article: 'der', ar: 'العراق', code: 'iq', sentenceDe: 'Ich komme aus dem Irak.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من العراق.\nأنا أتحدث العربية.\nأنا عراقي.\nأنا عراقية.' },
  { id: 45, de: 'der Iran', article: 'der', ar: 'إيران', code: 'ir', sentenceDe: 'Ich komme aus dem Iran.\nIch spreche Persisch.', sentenceAr: 'أنا قادم من إيران.\nأنا أتحدث الفارسية.\nأنا إيراني.\nأنا إيرانية.' },
  { id: 46, de: 'der Sudan', article: 'der', ar: 'السودان', code: 'sd', sentenceDe: 'Ich komme aus dem Sudan.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من السودان.\nأنا أتحدث العربية.\nأنا سوداني.\nأنا سودانية.' },
  { id: 47, de: 'der Libanon', article: 'der', ar: 'لبنان', code: 'lb', sentenceDe: 'Ich komme aus dem Libanon.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من لبنان.\nأنا أتحدث العربية.\nأنا لبناني.\nأنا لبنانية.' },
  { id: 48, de: 'der Jemen', article: 'der', ar: 'اليمن', code: 'ye', sentenceDe: 'Ich komme aus dem Jemen.\nIch spreche Arabisch.', sentenceAr: 'أنا قادم من اليمن.\nأنا أتحدث العربية.\nأنا يمني.\nأنا يمنية.' },

  // --- دول تأخذ الأداة neutral (das -> aus dem) ---
  { id: 49, de: 'das Kosovo', article: 'das', ar: 'كوسوفو', code: 'xk', sentenceDe: 'Ich komme aus dem Kosovo.\nIch spreche Albanisch.', sentenceAr: 'أنا قادم من كوسوفو.\nأنا أتحدث الألبانية.\nأنا كوسوفي.\nأنا كوسوفية.' }
];

// مصفوفة الألوان للتغيير دورياً لنص اللغة الألمانية فقط (بمبه، أخضر، برتقالي، لبني)
const germanTextColors = ['#ff69b4', '#2ecc71', '#e67e22', '#00d2ff'];

export default function Country() {
  // دالة تشغيل الصوت للكلمة ثم الجملة
  const speakGerman = (countryName, sentence) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const fullText = `${countryName}. ${sentence.replace(/\n/g, '. ')}`;
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'transparent',
        padding: '20px 10px',
        fontFamily: "'Courgette', cursive, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', width: '100%', maxWidth: '600px' }}>
        {countries.map((country, index) => {
          const highlightedColor = germanTextColors[index % germanTextColors.length];

          // توليد الجمل الألمانية المقابلة لجمل الجنسية لإضافتها للنطق والتنسيق
          // استخراج اسم الجنسية بالألمانية بناءً على الـ id أو الاسم (مثال مبسط ومباشر لكل دولة)
          const nationalityDeMap = {
            1: 'Ich bin Deutscher.\nIch bin Deutsche.',
            2: 'Ich bin Ägypter.\nIch bin Ägypterin.',
            3: 'Ich bin Spanier.\nIch bin Spanierin.',
            4: 'Ich bin Franzose.\nIch bin Französin.',
            5: 'Ich bin Italiener.\nIch bin Italienerin.',
            6: 'Ich bin Österreicher.\nIch bin Österreicherin.',
            7: 'Ich bin Brite.\nIch bin Britin.',
            8: 'Ich bin Grieche.\nIch bin Griechin.',
            9: 'Ich bin Saudi.\nIch bin Saudin.',
            10: 'Ich bin Algerier.\nIch bin Algerierin.',
            11: 'Ich bin Marokkaner.\nIch bin Marokkanerin.',
            12: 'Ich bin Katarer.\nIch bin Katarerin.',
            13: 'Ich bin Kuwaiter.\nIch bin Kuwaiterin.',
            14: 'Ich bin Tunesier.\nIch bin Tunesierin.',
            15: 'Ich bin Jordanier.\nIch bin Jordanierin.',
            16: 'Ich bin Omaner.\nIch bin Omanerin.',
            17: 'Ich bin Palästinenser.\nIch bin Palästinenserin.',
            18: 'Ich bin Syrer.\nIch bin Syrerin.',
            19: 'Ich bin Libyer.\nIch bin Libyerin.',
            20: 'Ich bin Kanadier.\nIch bin Kanadierin.',
            21: 'Ich bin Brasilianer.\nIch bin Brasilianerin.',
            22: 'Ich bin Japaner.\nIch bin Japanerin.',
            23: 'Ich bin Chinese.\nIch bin Chinesin.',
            24: 'Ich bin Inder.\nIch bin Inderin.',
            25: 'Ich bin Russe.\nIch bin Russin.',
            26: 'Ich bin Australier.\nIch bin Australierin.',
            27: 'Ich bin Schwede.\nIch bin Schwedin.',
            28: 'Ich bin Norweger.\nIch bin Norwegerin.',
            29: 'Ich bin Däne.\nIch bin Dänin.',
            30: 'Ich bin Finnen.\nIch bin Finnin.',
            31: 'Ich bin Pole.\nIch bin Polin.',
            32: 'Ich bin Portugiese.\nIch bin Portugiesin.',
            33: 'Ich bin Belgier.\nIch bin Belgierin.',
            34: 'Ich bin Ungar.\nIch bin Ungarin.',
            35: 'Ich bin Rumäne.\nIch bin Rumänin.',
            36: 'Ich bin Schweizer.\nIch bin Schweizerin.',
            37: 'Ich bin Türke.\nIch bin Türkin.',
            38: 'Ich bin Ukrainer.\nIch bin Ukrainerin.',
            39: 'Ich bin Slowake.\nIch bin Slowakin.',
            40: 'Ich bin Mongole.\nIch bin Mongolin.',
            41: 'Ich bin US-Amerikaner.\nIch bin US-Amerikanerin.',
            42: 'Ich bin Niederländer.\nIch bin Niederländerin.',
            43: 'Ich bin Emirati.\nIch bin Emiratierin.',
            44: 'Ich bin Iraker.\nIch bin Irakerin.',
            45: 'Ich bin Iraner.\nIch bin Iranerin.',
            46: 'Ich bin Sudanese.\nIch bin Sudanesin.',
            47: 'Ich bin Libanese.\nIch bin Libanesin.',
            48: 'Ich bin Jemenit.\nIch bin Jemenitin.',
            49: 'Ich bin Kosovare.\nIch bin Kosovarin.'
          };

          const fullSentenceDe = `${country.sentenceDe}\n${nationalityDeMap[country.id] || ''}`;

          return (
            <div key={country.id} style={{ position: 'relative', width: '100%' }}>

              {/* العلم بـ border-radius: 12px */}
              <div
                style={{
                  position: 'absolute',
                  top: '-22px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '35px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                  zIndex: 2,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#fff',
                  border: '1.5px solid #ffffff'
                }}
              >
                <img
                  src={`https://flagcdn.com/w160/${country.code}.png`}
                  alt={country.de}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* البطاقة الرئيسية (العلويّة) */}
              <div
                onClick={() => speakGerman(country.de, fullSentenceDe)}
                style={{
                  backgroundColor: 'transparent',
                  border: '1.5px solid #ffffff',
                  borderRadius: '30px 6px 0 0',
                  padding: '16px 24px',
                  display: 'flex',
                  direction: 'ltr',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  userSelect: 'none',
                  width: '100%',
                  boxSizing: 'border-box',
                  color: '#ffffff'
                }}
              >
                {/*الألماني على الشمال */}
                <span
                  dir="ltr"
                  style={{
                    fontSize: '20px',
                    fontStyle: 'italic',
                    fontWeight: 'bold',
                    textAlign: 'left'
                  }}
                >
                  {country.article && (
                    <span style={{ color: highlightedColor, marginRight: '6px', fontWeight: 'bold' }}>
                      {country.article}
                    </span>
                  )}
                  {country.article ? country.de.replace(`${country.article} `, '') : country.de}
                </span>

                {/* أيقونة السماعة بالمنتصف تماماً */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: '20px',
                    lineHeight: '1',
                    pointerEvents: 'none'
                  }}
                >
                  🔊
                </div>

                {/* 2. العربي على اليمين */}
                <span
                  dir="rtl"
                  style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    textAlign: 'right',
                    color: '#ffffff'
                  }}
                >
                  {country.ar}
                </span>
              </div>

              {/* ديف الجملة السفلية (الملتصق) */}
              <div
                onClick={() => speakGerman(country.de, fullSentenceDe)}
                style={{
                  direction: 'ltr',
                  marginTop: '-1.5px',
                  border: '1.5px solid #ffffff',
                  borderTop: 'none',
                  borderRadius: '0 0 30px 6px',
                  padding: '12px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  userSelect: 'none',
                  width: '100%',
                  boxSizing: 'border-box',
                  color: '#ffffff'
                }}
              >
                {/*الجملة الألمانية على الشمال */}
                <span
                  dir="ltr"
                  style={{
                    fontSize: '14px',
                    fontStyle: 'italic',
                    fontWeight: 'bold',
                    textAlign: 'left',
                    color: highlightedColor,
                    whiteSpace: 'pre-line',
                    lineHeight: '1.6'
                  }}
                >
                  {fullSentenceDe}
                </span>

                {/* 2. الجملة العربية على اليمين */}
                <span
                  dir="rtl"
                  style={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    textAlign: 'right',
                    color: '#ffffff',
                    whiteSpace: 'pre-line',
                    lineHeight: '1.6'
                  }}
                >
                  {country.sentenceAr}
                </span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}