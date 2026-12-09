import React, { useState } from 'react';

// eslint-disable-next-line no-sparse-arrays
const verbsData = [
  { id: 1, german: 'sein', pron: 'زاين', arabic: 'يكون', conj: { ich: 'bin', du: 'bist', 'er/sie/es': 'ist', 'wir/sie/Sie': 'sind', ihr: 'seid' } },
  { id: 2, german: 'haben', pron: 'هابن', arabic: 'يملك', conj: { ich: 'habe', du: 'hast', 'er/sie/es': 'hat', 'wir/sie/Sie': 'haben', ihr: 'habt' } },
  { id: 3, german: 'werden', pron: 'فِردن', arabic: 'يصبح', conj: { ich: 'werde', du: 'wirst', 'er/sie/es': 'wird', 'wir/sie/Sie': 'werden', ihr: 'werdet' } },
  { id: 4, german: 'können', pron: 'كيونن', arabic: 'يستطيع', conj: { ich: 'kann', du: 'kannst', 'er/sie/es': 'kann', 'wir/sie/Sie': 'können', ihr: 'könnt' } },
  { id: 5, german: 'müssen', pron: 'ميوسن', arabic: 'يجب', conj: { ich: 'muss', du: 'musst', 'er/sie/es': 'muss', 'wir/sie/Sie': 'müssen', ihr: 'müsst' } },
  { id: 6, german: 'wollen', pron: 'فولن', arabic: 'يريد', conj: { ich: 'will', du: 'willst', 'er/sie/es': 'will', 'wir/sie/Sie': 'wollen', ihr: 'wollt' } },
  { id: 7, german: 'sollen', pron: 'زولن', arabic: 'ينبغي', conj: { ich: 'soll', du: 'sollst', 'er/sie/es': 'soll', 'wir/sie/Sie': 'sollen', ihr: 'sollt' } },
  { id: 8, german: 'dürfen', pron: 'ديورفن', arabic: 'يُسمح له', conj: { ich: 'darf', du: 'darfst', 'er/sie/es': 'darf', 'wir/sie/Sie': 'dürfen', ihr: 'dürft' } },
  { id: 9, german: 'mögen', pron: 'موغن', arabic: 'يحب', conj: { ich: 'mag', du: 'magst', 'er/sie/es': 'mag', 'wir/sie/Sie': 'mögen', ihr: 'mögt' } },
  { id: 10, german: 'machen', pron: 'ماخن', arabic: 'يفعل', conj: { ich: 'mache', du: 'machst', 'er/sie/es': 'macht', 'wir/sie/Sie': 'machen', ihr: 'macht' } },
  { id: 11, german: 'tun', pron: 'تون', arabic: 'يفعل', conj: { ich: 'tue', du: 'tust', 'er/sie/es': 'tut', 'wir/sie/Sie': 'tun', ihr: 'tut' } },
  { id: 12, german: 'gehen', pron: 'غيهن', arabic: 'يمشي/يذهب', conj: { ich: 'gehe', du: 'gehst', 'er/sie/es': 'geht', 'wir/sie/Sie': 'gehen', ihr: 'geht' } },
  { id: 13, german: 'kommen', pron: 'كومن', arabic: 'يأتي', conj: { ich: 'komme', du: 'kommst', 'er/sie/es': 'kommt', 'wir/sie/Sie': 'kommen', ihr: 'kommt' } },
  { id: 14, german: 'sehen', pron: 'زيحن', arabic: 'يرى', conj: { ich: 'sehe', du: 'siehst', 'er/sie/es': 'sieht', 'wir/sie/Sie': 'sehen', ihr: 'seht' } },
  { id: 15, german: 'schauen', pron: 'شاون', arabic: 'ينظر', conj: { ich: 'schaue', du: 'schaust', 'er/sie/es': 'schaut', 'wir/sie/Sie': 'schauen', ihr: 'schaut' } },
  { id: 16, german: 'hören', pron: 'هوورن', arabic: 'يسمع', conj: { ich: 'höre', du: 'hörst', 'er/sie/es': 'hört', 'wir/sie/Sie': 'hören', ihr: 'hört' } },
  { id: 17, german: 'sprechen', pron: 'شپريشن', arabic: 'يتكلم', conj: { ich: 'spreche', du: 'sprichst', 'er/sie/es': 'spricht', 'wir/sie/Sie': 'sprechen', ihr: 'sprecht' } },
  { id: 18, german: 'sagen', pron: 'زاگن', arabic: 'يقول', conj: { ich: 'sage', du: 'sagst', 'er/sie/es': 'sagt', 'wir/sie/Sie': 'sagen', ihr: 'sagt' } },
  { id: 19, german: 'reden', pron: 'ريدن', arabic: 'يتحدث', conj: { ich: 'rede', du: 'redest', 'er/sie/es': 'redet', 'wir/sie/Sie': 'reden', ihr: 'redet' } },
  { id: 20, german: 'fragen', pron: 'فراغن', arabic: 'يسأل', conj: { ich: 'frage', du: 'fragst', 'er/sie/es': 'fragt', 'wir/sie/Sie': 'fragen', ihr: 'fragt' } },
  { id: 21, german: 'antworten', pron: 'آنتفورتن', arabic: 'يجيب', conj: { ich: 'antworte', du: 'antwortest', 'er/sie/es': 'antwortet', 'wir/sie/Sie': 'antworten', ihr: 'antwortet' } },
  { id: 22, german: 'geben', pron: 'غيبن', arabic: 'يعطي', conj: { ich: 'gebe', du: 'gibst', 'er/sie/es': 'gibt', 'wir/sie/Sie': 'geben', ihr: 'gebt' } },
  { id: 23, german: 'nehmen', pron: 'نيمن', arabic: 'يأخذ', conj: { ich: 'nehme', du: 'nimmst', 'er/sie/es': 'nimmt', 'wir/sie/Sie': 'nehmen', ihr: 'nehmt' } },
  { id: 24, german: 'bringen', pron: 'برينغن', arabic: 'يجلب', conj: { ich: 'bringe', du: 'bringst', 'er/sie/es': 'bringt', 'wir/sie/Sie': 'bringen', ihr: 'bringt' } },
  { id: 25, german: 'holen', pron: 'هولن', arabic: 'يحضر', conj: { ich: 'hole', du: 'holst', 'er/sie/es': 'holt', 'wir/sie/Sie': 'holen', ihr: 'holt' } },
  { id: 26, german: 'kaufen', pron: 'كاوفن', arabic: 'يشتري', conj: { ich: 'kaufe', du: 'kaufst', 'er/sie/es': 'kauft', 'wir/sie/Sie': 'kaufen', ihr: 'kauft' } },
  { id: 27, german: 'verkaufen', pron: 'فركاوفن', arabic: 'يبيع', conj: { ich: 'verkaufe', du: 'verkaufst', 'er/sie/es': 'verkauft', 'wir/sie/Sie': 'verkaufen', ihr: 'verkauft' } },
  { id: 28, german: 'bezahlen', pron: 'بتسالن', arabic: 'يدفع', conj: { ich: 'bezahle', du: 'bezahlst', 'er/sie/es': 'bezahlt', 'wir/sie/Sie': 'bezahlen', ihr: 'bezahlt' } },
  { id: 29, german: 'kosten', pron: 'كوستن', arabic: 'يكلف', conj: { ich: 'koste', du: 'kostest', 'er/sie/es': 'kostet', 'wir/sie/Sie': 'kosten', ihr: 'kostet' } },
  { id: 30, german: 'arbeiten', pron: 'آربايتن', arabic: 'يعمل', conj: { ich: 'arbeite', du: 'arbeitest', 'er/sie/es': 'arbeitet', 'wir/sie/Sie': 'arbeiten', ihr: 'arbeitet' } },
  { id: 31, german: 'lernen', pron: 'ليرنن', arabic: 'يتعلم', conj: { ich: 'lerne', du: 'lernst', 'er/sie/es': 'lernt', 'wir/sie/Sie': 'lernen', ihr: 'lernt' } },
  { id: 32, german: 'studieren', pron: 'شتوديرن', arabic: 'يدرس (جامعة)', conj: { ich: 'studiere', du: 'studierst', 'er/sie/es': 'studiert', 'wir/sie/Sie': 'studieren', ihr: 'studiert' } },
  { id: 33, german: 'lesen', pron: 'ليزن', arabic: 'يقرأ', conj: { ich: 'lese', du: 'liest', 'er/sie/es': 'liest', 'wir/sie/Sie': 'lesen', ihr: 'lest' } },
  { id: 34, german: 'schreiben', pron: 'شرايبن', arabic: 'يكتب', conj: { ich: 'schreibe', du: 'schreibst', 'er/sie/es': 'schreibt', 'wir/sie/Sie': 'schreiben', ihr: 'schreibt' } },
  { id: 35, german: 'rechnen', pron: 'ريشنن', arabic: 'يحسب', conj: { ich: 'rechne', du: 'rechnest', 'er/sie/es': 'rechnet', 'wir/sie/Sie': 'rechnen', ihr: 'rechnet' } },
  { id: 36, german: 'verstehen', pron: 'فرشتيهن', arabic: 'يفهم', conj: { ich: 'verstehe', du: 'verstehst', 'er/sie/es': 'versteht', 'wir/sie/Sie': 'verstehen', ihr: 'versteht' } },
  { id: 37, german: 'wissen', pron: 'فيسن', arabic: 'يعرف', conj: { ich: 'weiß', du: 'weißt', 'er/sie/es': 'weiß', 'wir/sie/Sie': 'wissen', ihr: 'wisst' } },
  { id: 38, german: 'denken', pron: 'دينكن', arabic: 'يفكر', conj: { ich: 'denke', du: 'denkst', 'er/sie/es': 'denkt', 'wir/sie/Sie': 'denken', ihr: 'denkt' } },
  { id: 39, german: 'glauben', pron: 'غلاوبن', arabic: 'يعتقد', conj: { ich: 'glaube', du: 'glaubst', 'er/sie/es': 'glaubt', 'wir/sie/Sie': 'glauben', ihr: 'glaubt' } },
  { id: 40, german: 'meinen', pron: 'ماينن', arabic: 'يعني', conj: { ich: 'meine', du: 'meinst', 'er/sie/es': 'meint', 'wir/sie/Sie': 'meinen', ihr: 'meint' } },
  { id: 41, german: 'finden', pron: 'فيندن', arabic: 'يجد', conj: { ich: 'finde', du: 'findest', 'er/sie/es': 'findet', 'wir/sie/Sie': 'finden', ihr: 'findet' } },
  { id: 42, german: 'suchen', pron: 'زوخن', arabic: 'يبحث', conj: { ich: 'suche', du: 'suchst', 'er/sie/es': 'sucht', 'wir/sie/Sie': 'suchen', ihr: 'sucht' } },
  { id: 43, german: 'verlieren', pron: 'فرليرن', arabic: 'يفقد', conj: { ich: 'verliere', du: 'verlierst', 'er/sie/es': 'verliert', 'wir/sie/Sie': 'verlieren', ihr: 'verliert' } },
  { id: 44, german: 'bekommen', pron: 'بكومن', arabic: 'يحصل على', conj: { ich: 'bekomme', du: 'bekommst', 'er/sie/es': 'bekommt', 'wir/sie/Sie': 'bekommen', ihr: 'bekommt' } },
  { id: 45, german: 'bleiben', pron: 'بلايبن', arabic: 'يبقى', conj: { ich: 'bleibe', du: 'bleibst', 'er/sie/es': 'bleibt', 'wir/sie/Sie': 'bleiben', ihr: 'bleibt' } },
  { id: 46, german: 'wohnen', pron: 'فونن', arabic: 'يسكن', conj: { ich: 'wohne', du: 'wohnst', 'er/sie/es': 'wohnt', 'wir/sie/Sie': 'wohnen', ihr: 'wohnt' } },
  { id: 47, german: 'leben', pron: 'ليبن', arabic: 'يعيش', conj: { ich: 'lebe', du: 'lebst', 'er/sie/es': 'lebt', 'wir/sie/Sie': 'leben', ihr: 'lebt' } },
  { id: 48, german: 'lieben', pron: 'ليبن', arabic: 'يحب', conj: { ich: 'liebe', du: 'liebst', 'er/sie/es': 'liebt', 'wir/sie/Sie': 'lieben', ihr: 'liebt' } },
  { id: 49, german: 'hassen', pron: 'هاسن', arabic: 'يكره', conj: { ich: 'hasse', du: 'hasst', 'er/sie/es': 'hasst', 'wir/sie/Sie': 'hassen', ihr: 'hasst' } },
  { id: 50, german: 'helfen', pron: 'هيلفن', arabic: 'يساعد', conj: { ich: 'helfe', du: 'hilfst', 'er/sie/es': 'hilft', 'wir/sie/Sie': 'helfen', ihr: 'helft' } },
  { id: 51, german: 'brauchen', pron: 'براوخن', arabic: 'يحتاج', conj: { ich: 'brauche', du: 'brauchst', 'er/sie/es': 'braucht', 'wir/sie/Sie': 'brauchen', ihr: 'braucht' } },
  { id: 52, german: 'öffnen', pron: 'إوفنن', arabic: 'يفتح', conj: { ich: 'öffne', du: 'öffnest', 'er/sie/es': 'öffnet', 'wir/sie/Sie': 'öffnen', ihr: 'öffnet' } },
  { id: 53, german: 'schließen', pron: 'شليسن', arabic: 'يغلق', conj: { ich: 'schließe', du: 'schließt', 'er/sie/es': 'schließt', 'wir/sie/Sie': 'schließen', ihr: 'schließt' } },
  { id: 54, german: 'anfangen', pron: 'آنفانغن', arabic: 'يبدأ', conj: { ich: 'fange an', du: 'fängst an', 'er/sie/es': 'fängt an', 'wir/sie/Sie': 'fangen an', ihr: 'fangt an' } },
  { id: 55, german: 'beginnen', pron: 'بغينن', arabic: 'يبدأ', conj: { ich: 'beginne', du: 'beginnst', 'er/sie/es': 'beginnt', 'wir/sie/Sie': 'beginnen', ihr: 'beginnt' } },
  { id: 56, german: 'beenden', pron: 'بئيندن', arabic: 'ينهي', conj: { ich: 'beende', du: 'beendest', 'er/sie/es': 'beendet', 'wir/sie/Sie': 'beenden', ihr: 'beendet' } },
  { id: 57, german: 'aufhören', pron: 'أوفهوورن', arabic: 'يتوقف', conj: { ich: 'höre auf', du: 'hörst auf', 'er/sie/es': 'hört auf', 'wir/sie/Sie': 'hören auf', ihr: 'hört auf' } },
  { id: 58, german: 'weitermachen', pron: 'فايتر ماخن', arabic: 'يكمل', conj: { ich: 'mache weiter', du: 'machst weiter', 'er/sie/es': 'macht weiter', 'wir/sie/Sie': 'machen weiter', ihr: 'macht weiter' } },
  { id: 59, german: 'spielen', pron: 'شبيلن', arabic: 'يلعب', conj: { ich: 'spiele', du: 'spielst', 'er/sie/es': 'spielt', 'wir/sie/Sie': 'spielen', ihr: 'spielt' } },
  { id: 60, german: 'laufen', pron: 'لاوفن', arabic: 'يجري', conj: { ich: 'laufe', du: 'läufst', 'er/sie/es': 'läuft', 'wir/sie/Sie': 'laufen', ihr: 'lauft' } },
  { id: 61, german: 'rennen', pron: 'رينن', arabic: 'يركض', conj: { ich: 'renne', du: 'rennst', 'er/sie/es': 'rennt', 'wir/sie/Sie': 'rennen', ihr: 'rennt' } },
  { id: 62, german: 'fahren', pron: 'فارن', arabic: 'يقود/يسافر', conj: { ich: 'fahre', du: 'fährst', 'er/sie/es': 'fährt', 'wir/sie/Sie': 'fahren', ihr: 'fahrt' } },
  { id: 63, german: 'fliegen', pron: 'فليغن', arabic: 'يطير', conj: { ich: 'fliege', du: 'fliegst', 'er/sie/es': 'fliegt', 'wir/sie/Sie': 'fliegen', ihr: 'fliegt' } },
  { id: 64, german: 'reisen', pron: 'رايزن', arabic: 'يسافر', conj: { ich: 'reise', du: 'reist', 'er/sie/es': 'reist', 'wir/sie/Sie': 'reisen', ihr: 'reist' } },
  { id: 65, german: 'stehen', pron: 'شتيهن', arabic: 'يقف', conj: { ich: 'stehe', du: 'stehst', 'er/sie/es': 'steht', 'wir/sie/Sie': 'stehen', ihr: 'steht' } },
  { id: 66, german: 'sitzen', pron: 'زيتسن', arabic: 'يجلس', conj: { ich: 'sitze', du: 'sitzt', 'er/sie/es': 'sitzt', 'wir/sie/Sie': 'sitzen', ihr: 'sitzt' } },
  { id: 67, german: 'liegen', pron: 'ليغن', arabic: 'يستلقي', conj: { ich: 'liege', du: 'liegst', 'er/sie/es': 'liegt', 'wir/sie/Sie': 'liegen', ihr: 'liegt' } },
  { id: 68, german: 'schlafen', pron: 'شلافن', arabic: 'ينام', conj: { ich: 'schlafe', du: 'schläfst', 'er/sie/es': 'schläft', 'wir/sie/Sie': 'schlafen', ihr: 'schlaft' } },
  { id: 69, german: 'aufwachen', pron: 'أوففاخن', arabic: 'يستيقظ', conj: { ich: 'wache auf', du: 'wachst auf', 'er/sie/es': 'wacht auf', 'wir/sie/Sie': 'wachen auf', ihr: 'wacht auf' } },
  { id: 70, german: 'essen', pron: 'إسن', arabic: 'يأكل', conj: { ich: 'esse', du: 'isst', 'er/sie/es': 'isst', 'wir/sie/Sie': 'essen', ihr: 'esst' } },
  { id: 71, german: 'trinken', pron: 'ترينكن', arabic: 'يشرب', conj: { ich: 'trinke', du: 'trinkst', 'er/sie/es': 'trinkt', 'wir/sie/Sie': 'trinken', ihr: 'trinkt' } },
  { id: 72, german: 'kochen', pron: 'كوخن', arabic: 'يطبخ', conj: { ich: 'koche', du: 'kochst', 'er/sie/es': 'kocht', 'wir/sie/Sie': 'kochen', ihr: 'kocht' } },
  { id: 73, german: 'backen', pron: 'باكن', arabic: 'يخبز', conj: { ich: 'backe', du: 'bäckst', 'er/sie/es': 'bäckt', 'wir/sie/Sie': 'backen', ihr: 'backt' } },
  { id: 74, german: 'schmecken', pron: 'شميكن', arabic: 'يتذوق/يكون طعمه', conj: { ich: 'schmecke', du: 'schmeckst', 'er/sie/es': 'schmeckt', 'wir/sie/Sie': 'schmecken', ihr: 'schmeckt' } },
  { id: 75, german: 'riechen', pron: 'ريشن', arabic: 'يشم', conj: { ich: 'rieche', du: 'riechst', 'er/sie/es': 'riecht', 'wir/sie/Sie': 'riechen', ihr: 'riecht' } },
  { id: 76, german: 'fühlen', pron: 'فيولن', arabic: 'يشعر', conj: { ich: 'fühle', du: 'fühlst', 'er/sie/es': 'fühlt', 'wir/sie/Sie': 'fühlen', ihr: 'fühlt' } },
  { id: 77, german: 'tragen', pron: 'تراغن', arabic: 'يحمل/يلبس', conj: { ich: 'trage', du: 'trägst', 'er/sie/es': 'trägt', 'wir/sie/Sie': 'tragen', ihr: 'tragt' } },
  { id: 78, german: 'ziehen', pron: 'تسيهن', arabic: 'يسحب', conj: { ich: 'ziehe', du: 'ziehst', 'er/sie/es': 'zieht', 'wir/sie/Sie': 'ziehen', ihr: 'zieht' } },
  { id: 79, german: 'drücken', pron: 'دريوكن', arabic: 'يضغط', conj: { ich: 'drücke', du: 'drückst', 'er/sie/es': 'drückt', 'wir/sie/Sie': 'drücken', ihr: 'drückt' } },
  { id: 80, german: 'schicken', pron: 'شيكن', arabic: 'يرسل', conj: { ich: 'schicke', du: 'schickst', 'er/sie/es': 'schickt', 'wir/sie/Sie': 'schicken', ihr: 'schickt' } },
  { id: 81, german: 'zeigen', pron: 'تسايغن', arabic: 'يُري', conj: { ich: 'zeige', du: 'zeigst', 'er/sie/es': 'zeigt', 'wir/sie/Sie': 'zeigen', ihr: 'zeigt' } },
  { id: 82, german: 'erklären', pron: 'إركليرن', arabic: 'يشرح', conj: { ich: 'erkläre', du: 'erklärst', 'er/sie/es': 'erklärt', 'wir/sie/Sie': 'erklären', ihr: 'erklärt' } },
  { id: 83, german: 'heißen', pron: 'هايسن', arabic: 'يُسمى', conj: { ich: 'heiße', du: 'heißt', 'er/sie/es': 'heißt', 'wir/sie/Sie': 'heißen', ihr: 'heißt' } },
  { id: 84, german: 'nennen', pron: 'نينن', arabic: 'يسمي', conj: { ich: 'nenne', du: 'nennst', 'er/sie/es': 'nennt', 'wir/sie/Sie': 'nennen', ihr: 'nennt' } },
  { id: 85, german: 'rufen', pron: 'روفن', arabic: 'ينادي', conj: { ich: 'rufe', du: 'rufst', 'er/sie/es': 'ruft', 'wir/sie/Sie': 'rufen', ihr: 'ruft' } },
  { id: 86, german: 'warten', pron: 'فارتن', arabic: 'ينتظر', conj: { ich: 'warte', du: 'wartest', 'er/sie/es': 'wartet', 'wir/sie/Sie': 'warten', ihr: 'wartet' } },
  { id: 87, german: 'treffen', pron: 'تريفن', arabic: 'يلتقي', conj: { ich: 'treffe', du: 'triffst', 'er/sie/es': 'trifft', 'wir/sie/Sie': 'treffen', ihr: 'trefft' } },
  { id: 88, german: 'besuchen', pron: 'بزوخن', arabic: 'يزور', conj: { ich: 'besuche', du: 'besuchst', 'er/sie/es': 'besucht', 'wir/sie/Sie': 'besuchen', ihr: 'besucht' } },
  { id: 89, german: 'einladen', pron: 'آينلادن', arabic: 'يدعو', conj: { ich: 'lade ein', du: 'lädst ein', 'er/sie/es': 'lädt ein', 'wir/sie/Sie': 'laden ein', ihr: 'ladet ein' } },
  { id: 90, german: 'danken', pron: 'دانكن', arabic: 'يشكر', conj: { ich: 'danke', du: 'dankst', 'er/sie/es': 'dankt', 'wir/sie/Sie': 'danken', ihr: 'dankt' } },
  { id: 91, german: 'entschuldigen', pron: 'إنتشولديغن', arabic: 'يعتذر', conj: { ich: 'entschuldige', du: 'entschuldigst', 'er/sie/es': 'entschuldigt', 'wir/sie/Sie': 'entschuldigen', ihr: 'entschuldigt' } },
  { id: 92, german: 'vergessen', pron: 'فرغيسن', arabic: 'ينسى', conj: { ich: 'vergesse', du: 'vergisst', 'er/sie/es': 'vergisst', 'wir/sie/Sie': 'vergessen', ihr: 'vergesst' } },
  { id: 93, german: 'erinnern', pron: 'إرينرن', arabic: 'يتذكر', conj: { ich: 'erinnere', du: 'erinnerst', 'er/sie/es': 'erinnert', 'wir/sie/Sie': 'erinnern', ihr: 'erinnert' } },
  { id: 94, german: 'verändern', pron: 'فرإندرن', arabic: 'يغيّر', conj: { ich: 'verändere', du: 'veränderst', 'er/sie/es': 'verändert', 'wir/sie/Sie': 'verändern', ihr: 'verändert' } },
  { id: 95, german: 'wachsen', pron: 'فاكسن', arabic: 'ينمو', conj: { ich: 'wachse', du: 'wächst', 'er/sie/es': 'wächst', 'wir/sie/Sie': 'wachsen', ihr: 'wachst' } },
  { id: 96, german: 'bauen', pron: 'باون', arabic: 'يبني', conj: { ich: 'baue', du: 'baust', 'er/sie/es': 'baut', 'wir/sie/Sie': 'bauen', ihr: 'baut' } },
  { id: 97, german: 'reparieren', pron: 'ريباريرن', arabic: 'يصلح', conj: { ich: 'repariere', du: 'reparierst', 'er/sie/es': 'repariert', 'wir/sie/Sie': 'reparieren', ihr: 'repariert' } },
  { id: 98, german: 'putzen', pron: 'بوتسن', arabic: 'ينظف', conj: { ich: 'putze', du: 'putzt', 'er/sie/es': 'putzt', 'wir/sie/Sie': 'putzen', ihr: 'putzt' } },
  { id: 99, german: 'waschen', pron: 'فاشن', arabic: 'يغسل', conj: { ich: 'wasche', du: 'wäschst', 'er/sie/es': 'wäscht', 'wir/sie/Sie': 'waschen', ihr: 'wascht' } },
  { id: 100, german: 'singen', pron: 'زينغن', arabic: 'يغني', conj: { ich: 'singe', du: 'singst', 'er/sie/es': 'singt', 'wir/sie/Sie': 'singen', ihr: 'singt' } },
  { id: 101, german: 'tanzen', pron: 'تانتسن', arabic: 'يرقص', conj: { ich: 'tanze', du: 'tanzt', 'er/sie/es': 'tanzt', 'wir/sie/Sie': 'tanzen', ihr: 'tanzt' } },
  { id: 102, german: 'schwimmen', pron: 'شڤيمين', arabic: 'يسبح', conj: { ich: 'schwimme', du: 'schwimmst', 'er/sie/es': 'schwimmt', 'wir/sie/Sie': 'schwimmen', ihr: 'schwimmt' } },
  { id: 103, german: 'malen', pron: 'مالن', arabic: 'يرسم', conj: { ich: 'male', du: 'malst', 'er/sie/es': 'malt', 'wir/sie/Sie': 'malen', ihr: 'malt' } },
  { id: 104, german: 'zeichnen', pron: 'تسايشنن', arabic: 'يرسم تخطيطاً', conj: { ich: 'zeichne', du: 'zeichnest', 'er/sie/es': 'zeichnet', 'wir/sie/Sie': 'zeichnen', ihr: 'zeichnet' } },
  { id: 105, german: 'feiern', pron: 'فايرن', arabic: 'يحتفل', conj: { ich: 'feiere', du: 'feierst', 'er/sie/es': 'feiert', 'wir/sie/Sie': 'feiern', ihr: 'feiert' } },
  { id: 106, german: 'lachen', pron: 'لاخن', arabic: 'يضحك', conj: { ich: 'lache', du: 'lachst', 'er/sie/es': 'lacht', 'wir/sie/Sie': 'lachen', ihr: 'lacht' } },
  { id: 107, german: 'weinen', pron: 'واينن', arabic: 'يبكي', conj: { ich: 'weine', du: 'weinst', 'er/sie/es': 'weint', 'wir/sie/Sie': 'weinen', ihr: 'weint' } },
  { id: 108, german: 'kennen', pron: 'كينن', arabic: 'يعرف (شخص)', conj: { ich: 'kenne', du: 'kennst', 'er/sie/es': 'kennt', 'wir/sie/Sie': 'kennen', ihr: 'kennt' } },
  { id: 109, german: 'bieten', pron: 'بيتن', arabic: 'يعرض', conj: { ich: 'biete', du: 'bietest', 'er/sie/es': 'bietet', 'wir/sie/Sie': 'bieten', ihr: 'bietet' } },
  { id: 110, german: 'passieren', pron: 'پاسيرن', arabic: 'يحدث', conj: { ich: 'passiere', du: 'passierst', 'er/sie/es': 'passiert', 'wir/sie/Sie': 'passieren', ihr: 'passiert' } },
  { id: 111, german: 'planen', pron: 'پلانن', arabic: 'يخطط', conj: { ich: 'plane', du: 'planst', 'er/sie/es': 'plant', 'wir/sie/Sie': 'planen', ihr: 'plant' } },
  { id: 112, german: 'reservieren', pron: 'ريزيرفيرن', arabic: 'يحجز', conj: { ich: 'reserviere', du: 'reservierst', 'er/sie/es': 'reserviert', 'wir/sie/Sie': 'reservieren', ihr: 'reserviert' } },
  { id: 113, german: 'diskutieren', pron: 'ديسكوتيرن', arabic: 'يناقش', conj: { ich: 'diskutiere', du: 'diskutierst', 'er/sie/es': 'diskutiert', 'wir/sie/Sie': 'diskutieren', ihr: 'diskutiert' } },
  { id: 114, german: 'trainieren', pron: 'ترانيرن', arabic: 'يتدرب', conj: { ich: 'trainiere', du: 'trainierst', 'er/sie/es': 'trainiert', 'wir/sie/Sie': 'trainieren', ihr: 'trainiert' } },
  { id: 115, german: 'spazieren', pron: 'شپاتسيرن', arabic: 'يتنزه', conj: { ich: 'spaziere', du: 'spazierst', 'er/sie/es': 'spaziert', 'wir/sie/Sie': 'spazieren', ihr: 'spaziert' } },
  { id: 116, german: 'bedeuten', pron: 'بدويتن', arabic: 'يعني/يقصد', conj: { ich: 'bedeute', du: 'bedeutest', 'er/sie/es': 'bedeutet', 'wir/sie/Sie': 'bedeuten', ihr: 'bedeutet' } },
  { id: 117, german: 'benutzen', pron: 'بينوتسن', arabic: 'يستخدِم', conj: { ich: 'benutze', du: 'benutzt', 'er/sie/es': 'benutzt', 'wir/sie/Sie': 'benutzen', ihr: 'benutzt' } },
  { id: 118, german: 'bestellen', pron: 'بشتيلن', arabic: 'يطلب (طعام/سلعة)', conj: { ich: 'bestelle', du: 'bestellst', 'er/sie/es': 'bestellt', 'wir/sie/Sie': 'bestellen', ihr: 'bestellt' } },
  { id: 119, german: 'empfehlen', pron: 'إمپفيلن', arabic: 'يوصي بـ', conj: { ich: 'empfehle', du: 'empfiehlst', 'er/sie/es': 'empfiehlt', 'wir/sie/Sie': 'empfehlen', ihr: 'empfehlt' } },
  { id: 120, german: 'entscheiden', pron: 'إنتشايدن', arabic: 'يقرر', conj: { ich: 'entscheide', du: 'entscheidest', 'er/sie/es': 'entscheidet', 'wir/sie/Sie': 'entscheiden', ihr: 'entscheidet' } },
  { id: 121, german: 'erzählen', pron: 'إرتسيلن', arabic: 'يحكي/يروي', conj: { ich: 'erzähle', du: 'erzählst', 'er/sie/es': 'erzählt', 'wir/sie/Sie': 'erzählen', ihr: 'erzählt' } },
  { id: 122, german: 'fehlen', pron: 'فيلن', arabic: 'يُقصّر/ينقص', conj: { ich: 'fehle', du: 'fehlst', 'er/sie/es': 'fehlt', 'wir/sie/Sie': 'fehlen', ihr: 'fehlt' } },
  { id: 123, german: 'gewinnen', pron: 'غڤينين', arabic: 'يفوز/يكسب', conj: { ich: 'gewinne', du: 'gewinnst', 'er/sie/es': 'gewinnt', 'wir/sie/Sie': 'gewinnen', ihr: 'gewinnt' } },
  { id: 124, german: 'kennenlernen', pron: 'كيننليرنن', arabic: 'يتعرف على', conj: { ich: 'lerne kennen', du: 'lernst kennen', 'er/sie/es': 'lernt kennen', 'wir/sie/Sie': 'lernen kennen', ihr: 'lernt kennen' } },
  { id: 125, german: 'legen', pron: 'ليغن', arabic: 'يضع (أفقياً)', conj: { ich: 'lege', du: 'legst', 'er/sie/es': 'legt', 'wir/sie/Sie': 'legen', ihr: 'legt' } },
  { id: 126, german: 'passen', pron: 'پاسن', arabic: 'يُناسب', conj: { ich: 'passe', du: 'passt', 'er/sie/es': 'passt', 'wir/sie/Sie': 'passen', ihr: 'passt' } },
  { id: 127, german: 'scheinen', pron: 'شايمن', arabic: 'يُشرق/يَبدو', conj: { ich: 'scheine', du: 'scheinst', 'er/sie/es': 'scheint', 'wir/sie/Sie': 'scheinen', ihr: 'scheint' } },
  { id: 128, german: 'setzen', pron: 'زيتسن', arabic: 'يُجلس/يضع', conj: { ich: 'setze', du: 'setzt', 'er/sie/es': 'setzt', 'wir/sie/Sie': 'setzen', ihr: 'setzt' } },
  { id: 129, german: 'stimmen', pron: 'شتيمين', arabic: 'يصح/يوافق', conj: { ich: 'stimme', du: 'stimmst', 'er/sie/es': 'stimmt', 'wir/sie/Sie': 'stimmen', ihr: 'stimmt' } },
  { id: 130, german: 'vorschlagen', pron: 'فورشلاغن', arabic: 'يقترح', conj: { ich: 'schlage vor', du: 'schlägst vor', 'er/sie/es': 'schlägt vor', 'wir/sie/Sie': 'vorschlagen', ihr: 'schlagt vor' } },
  { id: 131, german: 'anrufen', pron: 'آنروفن', arabic: 'يتصل هاتفياً', conj: { ich: 'rufe an', du: 'rufst an', 'er/sie/es': 'ruft an', 'wir/sie/Sie': 'rufen an', ihr: 'ruft an' } },
  { id: 132, german: 'aufstehen', pron: 'أوفشتيهن', arabic: 'ينهض من السرير', conj: { ich: 'stehe auf', du: 'stehst auf', 'er/sie/es': 'steht auf', 'wir/sie/Sie': 'stehen auf', ihr: 'steht auf' } },
  { id: 133, german: 'fernsehen', pron: 'فيرنزيحن', arabic: 'يشاهد التلفاز', conj: { ich: 'sehe fern', du: 'siehst fern', 'er/sie/es': 'sieht fern', 'wir/sie/Sie': 'sehen fern', ihr: 'seht fern' } },
  { id: 134, german: 'mitbringen', pron: 'ميتبرينغن', arabic: 'يُحضِر معه', conj: { ich: 'bringe mit', du: 'bringst mit', 'er/sie/es': 'bringt mit', 'wir/sie/Sie': 'bringen mit', ihr: 'bringt mit' } },
  { id: 135, german: 'abholen', pron: 'آپهولن', arabic: 'يصطحب شخصاً', conj: { ich: 'hole ab', du: 'holst ab', 'er/sie/es': 'holt ab', 'wir/sie/Sie': 'holen ab', ihr: 'holt ab' } },
  { id: 136, german: 'einkaufen', pron: 'آينكاوفن', arabic: 'يتسوق', conj: { ich: 'kaufe ein', du: 'kaufst ein', 'er/sie/es': 'kauft ein', 'wir/sie/Sie': 'kaufen ein', ihr: 'kauft ein' } },
  { id: 137, german: 'mitkommen', pron: 'ميتكومن', arabic: 'يأتي صحبةً', conj: { ich: 'komme mit', du: 'kommst mit', 'er/sie/es': 'kommt mit', 'wir/sie/Sie': 'kommen mit', ihr: 'kommt mit' } },
  { id: 138, german: 'zuhören', pron: 'تسيهووورن', arabic: 'يُنصت', conj: { ich: 'höre zu', du: 'hörst zu', 'er/sie/es': 'hört zu', 'wir/sie/Sie': 'hören zu', ihr: 'hört zu' } },
  { id: 139, german: 'umsteigen', pron: 'أومشتايغن', arabic: 'يغيّر وسيلة مواصلات', conj: { ich: 'steige um', du: 'steigst um', 'er/sie/es': 'steigt um', 'wir/sie/Sie': 'steigen um', ihr: 'steigt um' } },
  { id: 140, german: 'wiederholen', pron: 'فيدرهولن', arabic: 'يُكرر', conj: { ich: 'wiederhole', du: 'wiederholst', 'er/sie/es': 'wiederholt', 'wir/sie/Sie': 'wiederholen', ihr: 'wiederholt' } },
  { id: 141, german: 'erzielen', pron: 'إرتسيلن', arabic: 'يحقق هدفاً', conj: { ich: 'erziele', du: 'erzielst', 'er/sie/es': 'erzielt', 'wir/sie/Sie': 'erzielen', ihr: 'erzielt' } },
  { id: 142, german: 'erschrecken', pron: 'إرشريكن', arabic: 'يفزع/يخيف', conj: { ich: 'erschrecke', du: 'erschrickst', 'er/sie/es': 'erschrickt', 'wir/sie/Sie': 'erschrecken', ihr: 'erschreckt' } },
  { id: 143, german: 'verbessern', pron: 'فربيسرن', arabic: 'يُحسن/يُطوّر', conj: { ich: 'verbessere', du: 'verbesserst', 'er/sie/es': 'verbessert', 'wir/sie/Sie': 'verbessern', ihr: 'verbessert' } },
  { id: 144, german: 'vorbereiten', pron: 'فوربايتن', arabic: 'يجهّز/يحضّر', conj: { ich: 'bereite vor', du: 'bereitest vor', 'er/sie/es': 'bereitet vor', 'wir/sie/Sie': 'bereiten vor', ihr: 'bereitet vor' } },
  { id: 145, german: 'teilnehmen', pron: 'تايلنيمن', arabic: 'يشارك', conj: { ich: 'nehme teil', du: 'nimmst teil', 'er/sie/es': 'nimmt teil', 'wir/sie/Sie': 'nehmen teil', ihr: 'nehmt teil' } },
  { id: 146, german: 'stattfinden', pron: 'شتاتفيندن', arabic: 'يقام/يُعقد', conj: { ich: 'finde statt', du: 'findest statt', 'er/sie/es': 'findet statt', 'wir/sie/Sie': 'finden statt', ihr: 'findet statt' } },
  { id: 147, german: 'unterrichten', pron: 'اونترريختن', arabic: 'يُدرّس/يعلّم', conj: { ich: 'unterrichte', du: 'unterrichtest', 'er/sie/es': 'unterrichtet', 'wir/sie/Sie': 'unterrichten', ihr: 'unterrichtet' } },
  { id: 148, german: 'verabreden', pron: 'فرابردن', arabic: 'يتفق على موعد', conj: { ich: 'verabrede', du: 'verabredest', 'er/sie/es': 'verabredet', 'wir/sie/Sie': 'verabreden', ihr: 'verabredet' } },
  { id: 149, german: 'vorstellen', pron: 'فورشتيلن', arabic: 'يُقدّم (نفسه/شيئاً)', conj: { ich: 'stelle vor', du: 'stellst vor', 'er/sie/es': 'stellt vor', 'wir/sie/Sie': 'stellen vor', ihr: 'stellt vor' } },
  { id: 150, german: 'zusammenarbeiten', pron: 'تسوزامين آربايتن', arabic: 'يعمل معاً/يتعاون', conj: { ich: 'arbeite zusammen', du: 'arbeitest zusammen', 'er/sie/es': 'arbeitet zusammen', 'wir/sie/Sie': 'arbeiten zusammen', ihr: 'arbeitet zusammen' } },
{ id: 1279, german: 'waren', pron: 'فارن', arabic: 'كانوا / كنا / كنتم (ماضي فعل sein)', conj: { ich: 'war', du: 'warst', 'er/sie/es': 'war', 'wir/sie/Sie': 'waren', ihr: 'wart' } },
  // أفعال إضافية شائعة ومهمة (151 - 250)
  { id: 151, german: 'fallen', pron: 'فالن', arabic: 'يقع/يسقط', conj: { ich: 'falle', du: 'fällst', 'er/sie/es': 'fällt', 'wir/sie/Sie': 'fallen', ihr: 'fallt' } },
  { id: 152, german: 'werfen', pron: 'فيرفن', arabic: 'يرمي/يقذف', conj: { ich: 'werfe', du: 'wirfst', 'er/sie/es': 'wirft', 'wir/sie/Sie': 'werfen', ihr: 'werft' } },
  { id: 153, german: 'fangen', pron: 'فانغن', arabic: 'يمسك/يلتقط', conj: { ich: 'fange', du: 'fängst', 'er/sie/es': 'fängt', 'wir/sie/Sie': 'fangen', ihr: 'fangt' } },
  { id: 154, german: 'halten', pron: 'هالتن', arabic: 'يمسك/يتوقف', conj: { ich: 'halte', du: 'hältst', 'er/sie/es': 'hält', 'wir/sie/Sie': 'halten', ihr: 'haltet' } },
  { id: 155, german: 'lassen', pron: 'لاسن', arabic: 'يترك/يدع', conj: { ich: 'lasse', du: 'lässt', 'er/sie/es': 'lässt', 'wir/sie/Sie': 'lassen', ihr: 'lasst' } },
  // { id: 156, german: 'helfen', pron: 'هيلفن', arabic: 'يساعد (تأكيد)', conj: { ich: 'helfe', du: 'hilfst', 'er/sie/es': 'hilft', 'wir/sie/Sie': 'helfen', ihr: 'helft' } },
  { id: 157, german: 'steigen', pron: 'شتايغن', arabic: 'يصعد/يرتفع', conj: { ich: 'steige', du: 'steigst', 'er/sie/es': 'steigt', 'wir/sie/Sie': 'steigen', ihr: 'steigt' } },
  { id: 158, german: 'springen', pron: 'شبرينغن', arabic: 'يقفز', conj: { ich: 'springe', du: 'springst', 'er/sie/es': 'springt', 'wir/sie/Sie': 'springen', ihr: 'springt' } },
  { id: 159, german: 'wandern', pron: 'فاندرن', arabic: 'يتنزه مشياً', conj: { ich: 'wandere', du: 'wanderst', 'er/sie/es': 'wandert', 'wir/sie/Sie': 'wandern', ihr: 'wandert' } },
  // { id: 160, german: 'schicken', pron: 'شيكن', arabic: 'يبعث/يرسل', conj: { ich: 'schicke', du: 'schickst', 'er/sie/es': 'schickt', 'wir/sie/Sie': 'schicken', ihr: 'schickt' } },
  { id: 161, german: 'senden', pron: 'زيندن', arabic: 'يرسل/يبث', conj: { ich: 'sende', du: 'sendest', 'er/sie/es': 'sendet', 'wir/sie/Sie': 'senden', ihr: 'sendet' } },
  // { id: 162, german: 'bekommen', pron: 'بكومن', arabic: 'يتلقى/يحصل على', conj: { ich: 'bekomme', du: 'bekommst', 'er/sie/es': 'bekommt', 'wir/sie/Sie': 'bekommen', ihr: 'bekommt' } },
  { id: 163, german: 'erhalten', pron: 'إرهالتن', arabic: 'يحصل على/يتلقى', conj: { ich: 'erhalte', du: 'erhältst', 'er/sie/es': 'erhält', 'wir/sie/Sie': 'erhalten', ihr: 'erhaltet' } },
  // { id: 164, german: 'verlieren', pron: 'فرليرن', arabic: 'يخسر/يفقد', conj: { ich: 'verliere', du: 'verlierst', 'er/sie/es': 'verliert', 'wir/sie/Sie': 'verlieren', ihr: 'verliert' } },
  // { id: 165, german: 'gewinnen', pron: 'غڤينن', arabic: 'يربح/يفوز', conj: { ich: 'gewinne', du: 'gewinnst', 'er/sie/es': 'gewinnt', 'wir/sie/Sie': 'gewinnen', ihr: 'gewinnt' } },
  { id: 166, german: 'hoffen', pron: 'هوفن', arabic: 'يأمل', conj: { ich: 'hoffe', du: 'hoffst', 'er/sie/es': 'hofft', 'wir/sie/Sie': 'hoffen', ihr: 'hofft' } },
  { id: 167, german: 'wünschen', pron: 'فيونشن', arabic: 'يتمنى', conj: { ich: 'wünsche', du: 'wünschst', 'er/sie/es': 'wünscht', 'wir/sie/Sie': 'wünschen', ihr: 'wünscht' } },
  { id: 168, german: 'fürchten', pron: 'فيورشتن', arabic: 'يخشى/يخاف', conj: { ich: 'fürchte', du: 'fürchtest', 'er/sie/es': 'fürchtet', 'wir/sie/Sie': 'fürchten', ihr: 'fürchtet' } },
  { id: 169, german: 'angst haben', pron: 'آنغست هابن', arabic: 'يخاف', conj: { ich: 'habe Angst', du: 'hast Angst', 'er/sie/es': 'hat Angst', 'wir/sie/Sie': 'haben Angst', ihr: 'habt Angst' } },
  { id: 170, german: 'freuen', pron: 'فروين', arabic: 'يفرح/يسعد', conj: { ich: 'freue', du: 'freust', 'er/sie/es': 'freut', 'wir/sie/Sie': 'freuen', ihr: 'freut' } },
  { id: 171, german: 'ärgern', pron: 'إرغرن', arabic: 'يغضب/يزعج', conj: { ich: 'ärgere', du: 'ärgerst', 'er/sie/es': 'ärgert', 'wir/sie/Sie': 'ärgern', ihr: 'ärgert' } },
  { id: 172, german: 'stören', pron: 'شتوورن', arabic: 'يزعج/يقاطع', conj: { ich: 'störe', du: 'störst', 'er/sie/es': 'stört', 'wir/sie/Sie': 'stören', ihr: 'stört' } },
  // { id: 173, german: 'aufpassen', pron: 'أوفپاسن', arabic: 'ينتبه/يحترس', conj: { ich: 'passe auf', du: 'passt auf', 'er/sie/es': 'passt auf', 'wir/sie/Sie': 'passen auf', ihr: 'passt auf' } },
  { id: 174, german: 'merken', pron: 'ميركن', arabic: 'يلاحظ/ينتبه', conj: { ich: 'merke', du: 'merkst', 'er/sie/es': 'merkt', 'wir/sie/Sie': 'merken', ihr: 'merkt' } },
  { id: 175, german: 'beobachten', pron: 'بئوباختن', arabic: 'يراقب/يلاحظ', conj: { ich: 'beobachte', du: 'beobachtest', 'er/sie/es': 'beobachtet', 'wir/sie/Sie': 'beobachten', ihr: 'beobachtet' } },
  { id: 176, german: 'prüfen', pron: 'پريوفن', arabic: 'يفحص/يمتحن', conj: { ich: 'prüfe', du: 'prüfst', 'er/sie/es': 'prüft', 'wir/sie/Sie': 'prüfen', ihr: 'prüft' } },
  { id: 177, german: 'testen', pron: 'تيستن', arabic: 'يختبر/يجرب', conj: { ich: 'teste', du: 'testest', 'er/sie/es': 'testet', 'wir/sie/Sie': 'testen', ihr: 'testet' } },
  { id: 178, german: 'versuchen', pron: 'فرزوخن', arabic: 'يحاول', conj: { ich: 'versuche', du: 'versuchst', 'er/sie/es': 'versucht', 'wir/sie/Sie': 'versuchen', ihr: 'versucht' } },
  { id: 179, german: 'schaffen', pron: 'شافن', arabic: 'ينجز/يتمكن من', conj: { ich: 'schaffe', du: 'schaffst', 'er/sie/es': 'schafft', 'wir/sie/Sie': 'schaffen', ihr: 'schafft' } },
  { id: 180, german: 'gelingen', pron: 'غلينغن', arabic: 'ينجح (مع شخص)', conj: { ich: 'gelinge', du: 'gelingst', 'er/sie/es': 'gelingt', 'wir/sie/Sie': 'gelingen', ihr: 'gelingt' } },
  { id: 181, german: 'misslingen', pron: 'ميسلينغن', arabic: 'يفشل', conj: { ich: 'misslinge', du: 'misslingst', 'er/sie/es': 'misslingt', 'wir/sie/Sie': 'misslingen', ihr: 'misslingt' } },
  { id: 182, german: 'ändern', pron: 'إندرن', arabic: 'يغيّر/يعدّل', conj: { ich: 'ändere', du: 'änderst', 'er/sie/es': 'ändert', 'wir/sie/Sie': 'ändern', ihr: 'ändert' } },
  { id: 183, german: 'wechseln', pron: 'فيكسلن', arabic: 'يبدّل/يغيّر', conj: { ich: 'wechsle', du: 'wechselst', 'er/sie/es': 'wechselt', 'wir/sie/Sie': 'wechseln', ihr: 'wechselt' } },
  { id: 184, german: 'tauschen', pron: 'تاوشن', arabic: 'يتبادل', conj: { ich: 'tausche', du: 'tauschst', 'er/sie/es': 'tauscht', 'wir/sie/Sie': 'tauschen', ihr: 'tauscht' } },
  // { id: 185, german: 'sparen', pron: 'شبارن', arabic: 'يدّخر/يوفر', conj: { ich: 'spare', du: 'sparst', 'er/sie/es': 'spart', 'wir/sie/Sie': 'sparen', ihr: 'spart' } },
  { id: 186, german: 'verdienen', pron: 'فردينن', arabic: 'يكسب مالاً/يستحق', conj: { ich: 'verdiene', du: 'verdienst', 'er/sie/es': 'verdient', 'wir/sie/Sie': 'verdienen', ihr: 'verdient' } },
  { id: 187, german: 'leihen', pron: 'لاين', arabic: 'يعير/يستعير', conj: { ich: 'leihe', du: 'leihst', 'er/sie/es': 'leiht', 'wir/sie/Sie': 'leihen', ihr: 'leiht' } },
  { id: 188, german: 'mieten', pron: 'ميتن', arabic: 'يستأجر', conj: { ich: 'miete', du: 'mietest', 'er/sie/es': 'mietet', 'wir/sie/Sie': 'mieten', ihr: 'mietet' } },
  { id: 189, german: 'vermieten', pron: 'فرميتن', arabic: 'يؤجر', conj: { ich: 'vermiete', du: 'vermietest', 'er/sie/es': 'vermietet', 'wir/sie/Sie': 'vermieten', ihr: 'vermietet' } },
  { id: 190, german: 'schenken', pron: 'شينكن', arabic: 'يهدي', conj: { ich: 'schenke', du: 'schenkst', 'er/sie/es': 'schenkt', 'wir/sie/Sie': 'schenken', ihr: 'schenkt' } },
  { id: 191, german: 'packen', pron: 'باكن', arabic: 'يحزم/يوضّب', conj: { ich: 'packe', du: 'packst', 'er/sie/es': 'packt', 'wir/sie/Sie': 'packen', ihr: 'packt' } },
  { id: 192, german: 'aufräumen', pron: 'أوفرويمن', arabic: 'يرتّب/ينظّم المكان', conj: { ich: 'räume auf', du: 'räumst auf', 'er/sie/es': 'räumt auf', 'wir/sie/Sie': 'räumen auf', ihr: 'räumt auf' } },
  { id: 193, german: 'sortieren', pron: 'زورتيرن', arabic: 'يرتّب/يصنّف', conj: { ich: 'sortiere', du: 'sortierst', 'er/sie/es': 'sortiert', 'wir/sie/Sie': 'sortieren', ihr: 'sortiert' } },
  { id: 194, german: 'sammeln', pron: 'زاميلن', arabic: 'يجمع', conj: { ich: 'sammle', du: 'sammelst', 'er/sie/es': 'sammelt', 'wir/sie/Sie': 'sammeln', ihr: 'sammelt' } },
  // { id: 195, german: 'werfen', pron: 'فيرفن', arabic: 'يلقي', conj: { ich: 'werfe', du: 'wirfst', 'er/sie/es': 'wirft', 'wir/sie/Sie': 'werfen', ihr: 'werft' } },
  { id: 196, german: 'gießen', pron: 'غيسن', arabic: 'يسقي/يصب', conj: { ich: 'gieße', du: 'gießt', 'er/sie/es': 'gießt', 'wir/sie/Sie': 'gießen', ihr: 'gießt' } },
  { id: 197, german: 'schneiden', pron: 'شنايدن', arabic: 'يقطع/يقص', conj: { ich: 'schneide', du: 'schneidest', 'er/sie/es': 'schneidet', 'wir/sie/Sie': 'schneiden', ihr: 'schneidet' } },
  { id: 198, german: 'mischen', pron: 'ميشن', arabic: 'يخلط', conj: { ich: 'mische', du: 'mischst', 'er/sie/es': 'mischt', 'wir/sie/Sie': 'mischen', ihr: 'mischt' } },
  // { id: 199, german: 'braten', pron: 'براتن', arabic: 'يقلي/يشوي', conj: { ich: 'brate', du: 'brätst', 'er/sie/es': 'brät', 'wir/sie/Sie': 'braten', ihr: 'bratet' } },
  { id: 200, german: 'servieren', pron: 'زيرفيرن', arabic: 'يقدّم الطعام', conj: { ich: 'serviere', du: 'servierst', 'er/sie/es': 'serviert', 'wir/sie/Sie': 'servieren', ihr: 'serviert' } },
  { id: 201, german: 'anziehen', pron: 'آنتسيهن', arabic: 'يرتدي (ملابس)', conj: { ich: 'ziehe an', du: 'ziehst an', 'er/sie/es': 'zieht an', 'wir/sie/Sie': 'ziehen an', ihr: 'zieht an' } },
  { id: 202, german: 'ausziehen', pron: 'أوستسيهن', arabic: 'يخلع/ينتقل من سكن', conj: { ich: 'ziehe aus', du: 'ziehst aus', 'er/sie/es': 'zieht aus', 'wir/sie/Sie': 'ziehen aus', ihr: 'zieht aus' } },
  { id: 203, german: 'einziehen', pron: 'آينتسيهن', arabic: 'ينتقل إلى سكن جديد', conj: { ich: 'ziehe ein', du: 'ziehst ein', 'er/sie/es': 'zieht ein', 'wir/sie/Sie': 'ziehen ein', ihr: 'zieht ein' } },
  { id: 204, german: 'umziehen', pron: 'أوم تسيهن', arabic: 'ينتقل/يغيّر ملابسه', conj: { ich: 'ziehe um', du: 'ziehst um', 'er/sie/es': 'zieht um', 'wir/sie/Sie': 'ziehen um', ihr: 'zieht um' } },
  { id: 205, german: 'kämmen', pron: 'كيمن', arabic: 'يمشّط', conj: { ich: 'kämme', du: 'kämmst', 'er/sie/es': 'kämmt', 'wir/sie/Sie': 'kämmen', ihr: 'kämmt' } },
  { id: 206, german: 'duschen', pron: 'دوشن', arabic: 'يستحم', conj: { ich: 'dusche', du: 'duschst', 'er/sie/es': 'duscht', 'wir/sie/Sie': 'duschen', ihr: 'duscht' } },
  // { id: 207, german: 'baden', pron: 'بادن', arabic: 'يستحم في حوض', conj: { ich: 'bade', du: 'badest', 'er/sie/es': 'badet', 'wir/sie/Sie': 'baden', ihr: 'badet' } },
  { id: 208, german: 'rasieren', pron: 'رازيرن', arabic: 'يحلق', conj: { ich: 'rasiere', du: 'rasierst', 'er/sie/es': 'rasiert', 'wir/sie/Sie': 'rasieren', ihr: 'rasiert' } },
  { id: 209, german: 'atmen', pron: 'آتمن', arabic: 'يتنفس', conj: { ich: 'atme', du: 'atmest', 'er/sie/es': 'atmet', 'wir/sie/Sie': 'atmen', ihr: 'atmet' } },
  { id: 210, german: 'husten', pron: 'هوستن', arabic: 'يسعل/يكح', conj: { ich: 'huste', du: 'hustest', 'er/sie/es': 'hustet', 'wir/sie/Sie': 'husten', ihr: 'hustet' } },
  { id: 211, german: 'niesen', pron: 'نيزن', arabic: 'يعطس', conj: { ich: 'niese', du: 'niest', 'er/sie/es': 'niest', 'wir/sie/Sie': 'niesen', ihr: 'niest' } },
  // { id: 212, german: 'heilen', pron: 'هايلن', arabic: 'يشفي/يلتئم', conj: { ich: 'heile', du: 'heilst', 'er/sie/es': 'heilt', 'wir/sie/Sie': 'heilen', ihr: 'heilt' } },
  { id: 213, german: 'untersuchen', pron: 'أونترزوخن', arabic: 'يفحص طبياً', conj: { ich: 'untersuche', du: 'untersuchst', 'er/sie/es': 'untersucht', 'wir/sie/Sie': 'untersuchen', ihr: 'untersucht' } },
  { id: 214, german: 'impfen', pron: 'إمفن', arabic: 'يطعّم/يلقّح', conj: { ich: 'impfe', du: 'impfst', 'er/sie/es': 'impft', 'wir/sie/Sie': 'impfen', ihr: 'impft' } },
  { id: 215, german: 'verletzen', pron: 'فرليتسن', arabic: 'يجرح/يؤذي', conj: { ich: 'verletze', du: 'verletzst', 'er/sie/es': 'verletzt', 'wir/sie/Sie': 'verletzen', ihr: 'verletzt' } },
  // { id: 216, german: 'retten', pron: 'ريتن', arabic: 'ينقذ', conj: { ich: 'rette', du: 'rettest', 'er/sie/es': 'rettet', 'wir/sie/Sie': 'retten', ihr: 'rettet' } },
  // { id: 217, german: 'schützen', pron: 'شويتسن', arabic: 'يحمي', conj: { ich: 'schütze', du: 'schützt', 'er/sie/es': 'schützt', 'wir/sie/Sie': 'schützen', ihr: 'schützt' } },
  { id: 218, german: 'warnen', pron: 'فارنن', arabic: 'يحذّر', conj: { ich: 'warne', du: 'warnst', 'er/sie/es': 'warnt', 'wir/sie/Sie': 'warnen', ihr: 'warnt' } },
  // { id: 219, german: 'verbieten', pron: 'فربيتن', arabic: 'يمنع/يحظر', conj: { ich: 'verbiete', du: 'verbietest', 'er/sie/es': 'verbietet', 'wir/sie/Sie': 'verbieten', ihr: 'verbietet' } },
  { id: 220, german: 'erlauben', pron: 'إرلاوبن', arabic: 'يسمح', conj: { ich: 'erlaube', du: 'erlaubst', 'er/sie/es': 'erlaubt', 'wir/sie/Sie': 'erlauben', ihr: 'erlaubt' } },
  { id: 221, german: 'versprechen', pron: 'فرشپريشن', arabic: 'يعد', conj: { ich: 'verspreche', du: 'versprichst', 'er/sie/es': 'verspricht', 'wir/sie/Sie': 'versprechen', ihr: 'versprecht' } },
  { id: 222, german: 'drohen', pron: 'دروهن', arabic: 'يهدّد', conj: { ich: 'drohe', du: 'drohst', 'er/sie/es': 'droht', 'wir/sie/Sie': 'drohen', ihr: 'droht' } },
  { id: 223, german: 'streiten', pron: 'شترايتن', arabic: 'يتشاجر/يتجادل', conj: { ich: 'streite', du: 'streitest', 'er/sie/es': 'streitet', 'wir/sie/Sie': 'streiten', ihr: 'streitet' } },
  { id: 224, german: 'versöhnen', pron: 'فرزوونن', arabic: 'يصالح', conj: { ich: 'versöhne', du: 'versöhnst', 'er/sie/es': 'versöhnt', 'wir/sie/Sie': 'versöhnen', ihr: 'versöhnt' } },
  // { id: 225, german: 'vertrauen', pron: 'فرتراون', arabic: 'يثق', conj: { ich: 'vertraue', du: 'vertraust', 'er/sie/es': 'vertraut', 'wir/sie/Sie': 'vertrauen', ihr: 'vertraut' } },
  { id: 226, german: 'lügen', pron: 'ليوغن', arabic: 'يكذب', conj: { ich: 'lüge', du: 'lügst', 'er/sie/es': 'lügt', 'wir/sie/Sie': 'lügen', ihr: 'lügt' } },
  { id: 227, german: 'betrügen', pron: 'بتريوغن', arabic: 'يغش/يخدع', conj: { ich: 'betrüge', du: 'betrügst', 'er/sie/es': 'betrügt', 'wir/sie/Sie': 'betrügen', ihr: 'betrügt' } },
  { id: 228, german: 'stehlen', pron: 'شتيلن', arabic: 'يسرق', conj: { ich: 'stehle', du: 'stiehlst', 'er/sie/es': 'stiehlt', 'wir/sie/Sie': 'stehlen', ihr: 'stehlt' } },
  // { id: 229, german: 'verstecken', pron: 'فرشتيكن', arabic: 'يخبئ', conj: { ich: 'verstecke', du: 'versteckst', 'er/sie/es': 'versteckt', 'wir/sie/Sie': 'verstecken', ihr: 'versteckt' } },
  { id: 230, german: 'entdecken', pron: 'إنتديكن', arabic: 'يكتشف', conj: { ich: 'entdecke', du: 'entdeckst', 'er/sie/es': 'entdeckt', 'wir/sie/Sie': 'entdecken', ihr: 'entdeckt' } },
  { id: 231, german: 'erfinden', pron: 'إرفيندن', arabic: 'يخترع', conj: { ich: 'erfinde', du: 'erfindest', 'er/sie/es': 'erfindet', 'wir/sie/Sie': 'erfinden', ihr: 'erfindet' } },
  { id: 232, german: 'entwickeln', pron: 'إنتفيكلن', arabic: 'يطوّر/ينمّي', conj: { ich: 'entwickle', du: 'entwickelst', 'er/sie/es': 'entwickelt', 'wir/sie/Sie': 'entwickeln', ihr: 'entwickelt' } },
  // { id: 233, german: 'benötigen', pron: 'بينوتيغن', arabic: 'يحتاج إلى', conj: { ich: 'benötige', du: 'benötigst', 'er/sie/es': 'benötigt', 'wir/sie/Sie': 'benötigen', ihr: 'benötigt' } },
  { id: 234, german: 'verbrauchen', pron: 'فربراوخن', arabic: 'يستهلك', conj: { ich: 'verbrauche', du: 'verbrauchst', 'er/sie/es': 'verbraucht', 'wir/sie/Sie': 'verbrauchen', ihr: 'verbraucht' } },
  { id: 235, german: 'spülen', pron: 'شپيولن', arabic: 'يشطف/يغسل الأطباق', conj: { ich: 'spüle', du: 'spülst', 'er/sie/es': 'spült', 'wir/sie/Sie': 'spülen', ihr: 'spült' } },
  { id: 236, german: 'bügeln', pron: 'بيوغلن', arabic: 'يكوي الملابس', conj: { ich: 'bügle', du: 'bügelst', 'er/sie/es': 'bügelt', 'wir/sie/Sie': 'bügeln', ihr: 'bügelt' } },
  { id: 237, german: 'fegen', pron: 'فيغن', arabic: 'يكنس', conj: { ich: 'fege', du: 'fegst', 'er/sie/es': 'fegt', 'wir/sie/Sie': 'fegen', ihr: 'fegt' } },
  { id: 238, german: 'saugen', pron: 'زاوغن', arabic: 'ينظف بالمكنسة الكهربائية', conj: { ich: 'sauge', du: 'saugst', 'er/sie/es': 'saugt', 'wir/sie/Sie': 'saugen', ihr: 'saugt' } },
  { id: 239, german: 'pflanzen', pron: 'پفلانتسن', arabic: 'يزرع', conj: { ich: 'pflanze', du: 'pflanzt', 'er/sie/es': 'pflanzt', 'wir/sie/Sie': 'pflanzen', ihr: 'pflanzt' } },
  { id: 240, german: 'ernten', pron: 'إيرنتن', arabic: 'يحصد', conj: { ich: 'ernte', du: 'erntest', 'er/sie/es': 'erntet', 'wir/sie/Sie': 'ernten', ihr: 'erntet' } },
  { id: 241, german: 'parken', pron: 'باركن', arabic: 'يركن السيارة', conj: { ich: 'parke', du: 'parkst', 'er/sie/es': 'parkt', 'wir/sie/Sie': 'parken', ihr: 'parkt' } },
  // { id: 242, german: 'bremsen', pron: 'بريمسن', arabic: 'يكبح/يضغط الفرامل', conj: { ich: 'bremse', du: 'bremst', 'er/sie/es': 'bremst', 'wir/sie/Sie': 'bremsen', ihr: 'bremst' } },
  { id: 243, german: 'tanken', pron: 'تانكن', arabic: 'يزوّد بالوقود', conj: { ich: 'tanke', du: 'tankst', 'er/sie/es': 'tankt', 'wir/sie/Sie': 'tanken', ihr: 'tankt' } },
  // { id: 244, german: 'landen', pron: 'لاندن', arabic: 'يهبط (طائرة)', conj: { ich: 'lande', du: 'landest', 'er/sie/es': 'landet', 'wir/sie/Sie': 'landen', ihr: 'landet' } },
  { id: 245, german: 'starten', pron: 'شتارتن', arabic: 'يقلع/يبدأ التشغيل', conj: { ich: 'starte', du: 'startest', 'er/sie/es': 'startet', 'wir/sie/Sie': 'starten', ihr: 'startet' } },
  { id: 246, german: 'abfahren', pron: 'آپفارن', arabic: 'ينطلق/يغادر (وسيلة نقل)', conj: { ich: 'fahre ab', du: 'fährst ab', 'er/sie/es': 'fährt ab', 'wir/sie/Sie': 'fahren ab', ihr: 'fahrt ab' } },
  { id: 247, german: 'ankommen', pron: 'آنكومن', arabic: 'يصل', conj: { ich: 'komme an', du: 'kommst an', 'er/sie/es': 'kommt an', 'wir/sie/Sie': 'kommen an', ihr: 'kommt an' } },
  { id: 248, german: 'übersetzen', pron: 'إيوبر زيتسن', arabic: 'يترجم', conj: { ich: 'übersetze', du: 'übersetzt', 'er/sie/es': 'übersetzt', 'wir/sie/Sie': 'übersetzen', ihr: 'übersetzt' } },
  { id: 249, german: 'buchstabieren', pron: 'بوخشتابيرن', arabic: 'يتهجّى الحروف', conj: { ich: 'buchstabiere', du: 'buchstabierst', 'er/sie/es': 'buchstabiert', 'wir/sie/Sie': 'buchstabieren', ihr: 'buchstabiert' } },
  { id: 250, german: 'aussprechen', pron: 'أوسشپريشن', arabic: 'ينطق', conj: { ich: 'spreche aus', du: 'sprichst aus', 'er/sie/es': 'spricht aus', 'wir/sie/Sie': 'sprechen aus', ihr: 'sprecht aus' } },

  // أفعال إضافية شائعة ومهمة (251 - 310)
  { id: 251, german: 'abbrechen', pron: 'آپبريشن', arabic: 'يقطع/يلغي/يكسر', conj: { ich: 'breche ab', du: 'brichst ab', 'er/sie/es': 'bricht ab', 'wir/sie/Sie': 'brechen ab', ihr: 'brecht ab' } },
  { id: 252, german: 'abhängen', pron: 'آپهينغن', arabic: 'يتوقف على/يعتمد على', conj: { ich: 'hänge ab', du: 'hängst ab', 'er/sie/es': 'hängt ab', 'wir/sie/Sie': 'hängen ab', ihr: 'hängt ab' } },
  // { id: 253, german: 'ablehnen', pron: 'آپلِينن', arabic: 'يرفض', conj: { ich: 'lehne ab', du: 'lehnst ab', 'er/sie/es': 'lehnt ab', 'wir/sie/Sie': 'lehnen ab', ihr: 'lehnt ab' } },
  { id: 254, german: 'absagen', pron: 'آپزاغن', arabic: 'يلغي موعداً', conj: { ich: 'sage ab', du: 'sagst ab', 'er/sie/es': 'sagt ab', 'wir/sie/Sie': 'sagen ab', ihr: 'sagt ab' } },
  { id: 255, german: 'achten', pron: 'آختن', arabic: 'ينتبه إلى/يحترم', conj: { ich: 'achte', du: 'achtest', 'er/sie/es': 'achtet', 'wir/sie/Sie': 'achten', ihr: 'achtet' } },
  { id: 256, german: 'akzeptieren', pron: 'آكتسبتيرن', arabic: 'يقبل', conj: { ich: 'akzeptiere', du: 'akzeptierst', 'er/sie/es': 'akzeptiert', 'wir/sie/Sie': 'akzeptieren', ihr: 'akzeptiert' } },
  { id: 257, german: 'anbieten', pron: 'آنبيتن', arabic: 'يعرض/يقدّم', conj: { ich: 'biete an', du: 'bietest an', 'er/sie/es': 'bietet an', 'wir/sie/Sie': 'bieten an', ihr: 'bietet an' } },
  { id: 258, german: 'annehmen', pron: 'آنيمن', arabic: 'يقبل/يفترض', conj: { ich: 'nehme an', du: 'nimmst an', 'er/sie/es': 'nimmt an', 'wir/sie/Sie': 'nehmen an', ihr: 'nehmt an' } },
  { id: 259, german: 'anschauen', pron: 'آنشاون', arabic: 'ينظر إلى/يشاهد', conj: { ich: 'schaue an', du: 'schaust an', 'er/sie/es': 'schaut an', 'wir/sie/Sie': 'schauen an', ihr: 'schaut an' } },
  { id: 260, german: 'ansehen', pron: 'آنزيحن', arabic: 'ينظر إلى/يشاهد', conj: { ich: 'sehe an', du: 'siehst an', 'er/sie/es': 'sieht an', 'wir/sie/Sie': 'sehen an', ihr: 'seht an' } },
  { id: 261, german: 'aufgeben', pron: 'أوفغيبن', arabic: 'يستسلم/يتخلى عن', conj: { ich: 'gebe auf', du: 'gibst auf', 'er/sie/es': 'gibt auf', 'wir/sie/Sie': 'geben auf', ihr: 'gebt auf' } },
  { id: 262, german: 'aufpassen', pron: 'أوفپاسن', arabic: 'يراقب/ينتبه', conj: { ich: 'passe auf', du: 'passt auf', 'er/sie/es': 'passt auf', 'wir/sie/Sie': 'passen auf', ihr: 'passt auf' } },
  { id: 263, german: 'ausfüllen', pron: 'أوسفيولن', arabic: 'يملأ استمارة', conj: { ich: 'fülle aus', du: 'füllst aus', 'er/sie/es': 'füllt aus', 'wir/sie/Sie': 'füllen aus', ihr: 'füllt aus' } },
  { id: 264, german: 'ausgeben', pron: 'أوسغيبن', arabic: 'ينفق مالاً/يصدر', conj: { ich: 'gebe aus', du: 'gibst aus', 'er/sie/es': 'gibt aus', 'wir/sie/Sie': 'geben aus', ihr: 'gebt aus' } },
  { id: 265, german: 'ausgehen', pron: 'أوسغيهن', arabic: 'يخرج للتنزه/ينتهي', conj: { ich: 'gehe aus', du: 'gehst aus', 'er/sie/es': 'geht aus', 'wir/sie/Sie': 'gehen aus', ihr: 'geht aus' } },
  { id: 266, german: 'auspacken', pron: 'أوسپاكن', arabic: 'يفرّغ الحقيبة/يفتح طرداً', conj: { ich: 'packe aus', du: 'packst aus', 'er/sie/es': 'packt aus', 'wir/sie/Sie': 'packen aus', ihr: 'packt aus' } },
  { id: 267, german: 'ausruhen', pron: 'أوسروهن', arabic: 'يستريح', conj: { ich: 'ruhe aus', du: 'ruhst aus', 'er/sie/es': 'ruht aus', 'wir/sie/Sie': 'ruhen aus', ihr: 'ruht aus' } },
  { id: 268, german: 'bedanken', pron: 'بدانكن', arabic: 'يشكر', conj: { ich: 'bedanke', du: 'bedankst', 'er/sie/es': 'bedankt', 'wir/sie/Sie': 'bedanken', ihr: 'bedankt' } },
  { id: 269, german: 'beeilen', pron: 'بئايلن', arabic: 'يسرع/يستعجل', conj: { ich: 'beeile', du: 'beeilst', 'er/sie/es': 'beeilt', 'wir/sie/Sie': 'beeilen', ihr: 'beeilt' } },
  { id: 270, german: 'befinden', pron: 'بفيندن', arabic: 'يوجد/يكون حاله', conj: { ich: 'befinde', du: 'befindest', 'er/sie/es': 'befindet', 'wir/sie/Sie': 'befinden', ihr: 'befindet' } },
  { id: 271, german: 'begrüßen', pron: 'بغرووسن', arabic: 'يحيّي/يرحب بـ', conj: { ich: 'begrüße', du: 'begrüßt', 'er/sie/es': 'begrüßt', 'wir/sie/Sie': 'begrüßen', ihr: 'begrüßt' } },
  { id: 272, german: 'behalten', pron: 'بهالتن', arabic: 'يحتفظ بـ', conj: { ich: 'behalte', du: 'behältst', 'er/sie/es': 'behält', 'wir/sie/Sie': 'behalten', ihr: 'behaltet' } },
  { id: 273, german: 'beitragen', pron: 'بايتراغن', arabic: 'يساهم/يشارك', conj: { ich: 'trage bei', du: 'trägst bei', 'er/sie/es': 'trägt bei', 'wir/sie/Sie': 'tragen bei', ihr: 'tragt bei' } },
  { id: 274, german: 'beklagen', pron: 'بكلاغن', arabic: 'يشتكي', conj: { ich: 'beklage', du: 'beklagst', 'er/sie/es': 'beklagt', 'wir/sie/Sie': 'beklagen', ihr: 'beklagt' } },
  { id: 275, german: 'bemerken', pron: 'بميركن', arabic: 'يلاحظ/ينتبه', conj: { ich: 'bemerke', du: 'bemerkst', 'er/sie/es': 'bemerkt', 'wir/sie/Sie': 'bemerken', ihr: 'bemerkt' } },
  { id: 276, german: 'benachrichtigen', pron: 'بناخريختيغن', arabic: 'يُخطر/يُبلّغ', conj: { ich: 'benachrichtige', du: 'benachrichtigst', 'er/sie/es': 'benachrichtigt', 'wir/sie/Sie': 'benachrichtigen', ihr: 'benachrichtigt' } },
  { id: 277, german: 'beraten', pron: 'بيراتن', arabic: 'ينصح/يتشاور', conj: { ich: 'berate', du: 'berätst', 'er/sie/es': 'berät', 'wir/sie/Sie': 'beraten', ihr: 'beratet' } },
  { id: 278, german: 'berichten', pron: 'بريختن', arabic: 'يُبلغ/يقدّم تقريراً', conj: { ich: 'berichte', du: 'berichtest', 'er/sie/es': 'berichtet', 'wir/sie/Sie': 'berichten', ihr: 'berichtet' } },
  { id: 279, german: 'beschäftigen', pron: 'بشيفتيغن', arabic: 'ينشغل بـ/يوظّف', conj: { ich: 'beschäftige', du: 'beschäftigst', 'er/sie/es': 'beschäftigt', 'wir/sie/Sie': 'beschäftigen', ihr: 'beschäftigt' } },
  { id: 280, german: 'beschließen', pron: 'بشليسن', arabic: 'يقرّر/يبرم', conj: { ich: 'beschließe', du: 'beschließt', 'er/sie/es': 'beschließt', 'wir/sie/Sie': 'beschließen', ihr: 'beschließt' } },
  { id: 281, german: 'beschreiben', pron: 'بشرايبن', arabic: 'يصف', conj: { ich: 'beschreibe', du: 'beschreibst', 'er/sie/es': 'beschreibt', 'wir/sie/Sie': 'beschreiben', ihr: 'beschreibt' } },
  { id: 282, german: 'beschweren', pron: 'بشفيرن', arabic: 'يشتكي/يتذمّر', conj: { ich: 'beschwere', du: 'beschwerst', 'er/sie/es': 'beschwert', 'wir/sie/Sie': 'beschweren', ihr: 'beschwert' } },
  { id: 283, german: 'besitzen', pron: 'بزيتسن', arabic: 'يمتلك', conj: { ich: 'besitze', du: 'besitzt', 'er/sie/es': 'besitzt', 'wir/sie/Sie': 'besitzen', ihr: 'besitzt' } },
  { id: 284, german: 'bestehen', pron: 'بشتيهن', arabic: 'ينجح في امتحان/يتكوّن من', conj: { ich: 'bestehe', du: 'bestehst', 'er/sie/es': 'besteht', 'wir/sie/Sie': 'bestehen', ihr: 'besteht' } },
  { id: 285, german: 'bestätigen', pron: 'بشتيتيغن', arabic: 'يؤكد', conj: { ich: 'bestätige', du: 'bestätigst', 'er/sie/es': 'bestätigt', 'wir/sie/Sie': 'bestätigen', ihr: 'bestätigt' } },
  { id: 286, german: 'beteiligen', pron: 'بتايليغن', arabic: 'يشارك في', conj: { ich: 'beteilige', du: 'beteiligst', 'er/sie/es': 'beteiligt', 'wir/sie/Sie': 'beteiligen', ihr: 'beteiligt' } },
  { id: 287, german: 'betrachten', pron: 'بتراختن', arabic: 'يتأمل/ينظر إلى', conj: { ich: 'betrachte', du: 'betrachtest', 'er/sie/es': 'betrachtet', 'wir/sie/Sie': 'betrachten', ihr: 'betrachtet' } },
  { id: 288, german: 'betreffen', pron: 'بتريفن', arabic: 'يخص/يتعلق بـ', conj: { ich: 'betreffe', du: 'betriffst', 'er/sie/es': 'betrifft', 'wir/sie/Sie': 'betreffen', ihr: 'betrefft' } },
  { id: 289, german: 'bewegen', pron: 'بفيغن', arabic: 'يحرّك', conj: { ich: 'bewege', du: 'bewegst', 'er/sie/es': 'bewegt', 'wir/sie/Sie': 'bewegen', ihr: 'bewegt' } },
  { id: 290, german: 'beweisen', pron: 'بفايزن', arabic: 'يثبت/يبرهن', conj: { ich: 'beweise', du: 'beweist', 'er/sie/es': 'beweist', 'wir/sie/Sie': 'beweisen', ihr: 'beweist' } },
  { id: 291, german: 'bewerben', pron: 'بفيربن', arabic: 'يتقدم لوظيفة أو منحة', conj: { ich: 'bewerbe', du: 'bewirbst', 'er/sie/es': 'bewirbt', 'wir/sie/Sie': 'bewerben', ihr: 'bewerbt' } },
  { id: 292, german: 'bezeichnen', pron: 'بتسايشنن', arabic: 'يسمّي/يصف بـ', conj: { ich: 'bezeichne', du: 'bezeichnest', 'er/sie/es': 'bezeichnet', 'wir/sie/Sie': 'bezeichnen', ihr: 'bezeichnet' } },
  { id: 293, german: 'beziehen', pron: 'بتسيهن', arabic: 'ينتقل إلى سكن/يشير إلى', conj: { ich: 'beziehe', du: 'beziehst', 'er/sie/es': 'bezieht', 'wir/sie/Sie': 'beziehen', ihr: 'bezieht' } },
  { id: 294, german: 'bilden', pron: 'بيلدن', arabic: 'يشكّل/يكوّن/يثقّف', conj: { ich: 'bilde', du: 'bildest', 'er/sie/es': 'bildet', 'wir/sie/Sie': 'bilden', ihr: 'bildet' } },
  { id: 295, german: 'bitten', pron: 'بيتن', arabic: 'يرجو/يطلب باحترام', conj: { ich: 'bitte', du: 'bittest', 'er/sie/es': 'bittet', 'wir/sie/Sie': 'bitten', ihr: 'bittet' } },
  { id: 296, german: 'bluten', pron: 'بلوتن', arabic: 'ينزف', conj: { ich: 'blute', du: 'blutest', 'er/sie/es': 'blutet', 'wir/sie/Sie': 'bluten', ihr: 'blutet' } },
  { id: 297, german: 'brennen', pron: 'برينن', arabic: 'يحترق/يشتعل', conj: { ich: 'brenne', du: 'brennst', 'er/sie/es': 'brennt', 'wir/sie/Sie': 'brennen', ihr: 'brennt' } },
  { id: 298, german: 'brechen', pron: 'بريشن', arabic: 'يكسر/ينكسر', conj: { ich: 'breche', du: 'brichst', 'er/sie/es': 'bricht', 'wir/sie/Sie': 'brechen', ihr: 'brecht' } },
  { id: 299, german: 'dauern', pron: 'داورن', arabic: 'يستغرق وقتاً', conj: { ich: 'dauere', du: 'dauerst', 'er/sie/es': 'dauert', 'wir/sie/Sie': 'dauern', ihr: 'dauert' } },
  { id: 300, german: 'dienen', pron: 'دينن', arabic: 'يخدم/يصلح لـ', conj: { ich: 'diene', du: 'dienst', 'er/sie/es': 'dient', 'wir/sie/Sie': 'dienen', ihr: 'dient' } },
  { id: 301, german: 'drängen', pron: 'درينغن', arabic: 'يدفع/يلحّ', conj: { ich: 'dränge', du: 'drängst', 'er/sie/es': 'drängt', 'wir/sie/Sie': 'drängen', ihr: 'drängt' } },
  { id: 302, german: 'drehen', pron: 'دريهن', arabic: 'يدير/يلف', conj: { ich: 'drehe', du: 'drehst', 'er/sie/es': 'dreht', 'wir/sie/Sie': 'drehen', ihr: 'dreht' } },
  { id: 303, german: 'drucken', pron: 'دروكن', arabic: 'يطبع', conj: { ich: 'drucke', du: 'druckst', 'er/sie/es': 'druckt', 'wir/sie/Sie': 'drucken', ihr: 'druckt' } },
  { id: 304, german: 'durchführen', pron: 'دورشفيورن', arabic: 'ينفّذ/يجري', conj: { ich: 'führe durch', du: 'führst durch', 'er/sie/es': 'führt durch', 'wir/sie/Sie': 'führen durch', ihr: 'führt durch' } },
  { id: 305, german: 'einfallen', pron: 'آينفالن', arabic: 'يخطر بباله/ينهار', conj: { ich: 'falle ein', du: 'fällst ein', 'er/sie/es': 'fällt ein', 'wir/sie/Sie': 'fallen ein', ihr: 'fallt ein' } },
  { id: 306, german: 'eingeben', pron: 'آينغيبن', arabic: 'يُدخل بيانات', conj: { ich: 'gebe ein', du: 'gibst ein', 'er/sie/es': 'gibt ein', 'wir/sie/Sie': 'geben ein', ihr: 'gebt ein' } },
  { id: 307, german: 'einigen', pron: 'آينيغن', arabic: 'يتفق على', conj: { ich: 'einige', du: 'einigst', 'er/sie/es': 'einigt', 'wir/sie/Sie': 'einigen', ihr: 'einigt' } },
  { id: 308, german: 'einpacken', pron: 'آينپاكن', arabic: 'يغلف/يحزم', conj: { ich: 'packe ein', du: 'packst ein', 'er/sie/es': 'packt ein', 'wir/sie/Sie': 'packen ein', ihr: 'packt ein' } },
  { id: 309, german: 'einrichten', pron: 'آينريختن', arabic: 'يفرش/يجهّز مكاناً', conj: { ich: 'richte ein', du: 'richtest ein', 'er/sie/es': 'richtet ein', 'wir/sie/Sie': 'richten ein', ihr: 'richtet ein' } },
  { id: 310, german: 'einschlafen', pron: 'آينشلافن', arabic: 'يخلد إلى النوم', conj: { ich: 'schlafe ein', du: 'schläfst ein', 'er/sie/es': 'schläft ein', 'wir/sie/Sie': 'schlafen ein', ihr: 'schlaft ein' } },
  { id: 311, german: 'einsteigen', pron: 'آينشتايغن', arabic: 'يركب وسيلة مواصلات', conj: { ich: 'steige ein', du: 'steigst ein', 'er/sie/es': 'steigt ein', 'wir/sie/Sie': 'steigen ein', ihr: 'steigt ein' } },
  { id: 312, german: 'einzahlen', pron: 'آينتسالن', arabic: 'يودع مالاً', conj: { ich: 'zahle ein', du: 'zahlst ein', 'er/sie/es': 'zahlt ein', 'wir/sie/Sie': 'zahlen ein', ihr: 'zahlt ein' } },
  { id: 313, german: 'empfangen', pron: 'إمپفانغن', arabic: 'يستقبل/يتلقى', conj: { ich: 'empfange', du: 'empfängst', 'er/sie/es': 'empfängt', 'wir/sie/Sie': 'empfangen', ihr: 'empfangt' } },
  { id: 314, german: 'entfernen', pron: 'إنتفيرنن', arabic: 'يزيل/يبعد', conj: { ich: 'entferne', du: 'entfernst', 'er/sie/es': 'entfernt', 'wir/sie/Sie': 'entfernen', ihr: 'entfernt' } },
  { id: 315, german: 'enthalten', pron: 'إنتهالتن', arabic: 'يحتوي على', conj: { ich: 'enthalte', du: 'enthältst', 'er/sie/es': 'enthält', 'wir/sie/Sie': 'enthalten', ihr: 'enthaltet' } },
  { id: 316, german: 'entstehen', pron: 'إنتشتيهن', arabic: 'ينشأ/يتكوّن', conj: { ich: 'entstehe', du: 'entstehst', 'er/sie/es': 'entsteht', 'wir/sie/Sie': 'entstehen', ihr: 'entsteht' } },
  { id: 317, german: 'enttäuschen', pron: 'إنتتويشن', arabic: 'يخيّب أمل', conj: { ich: 'enttäusche', du: 'enttäuschst', 'er/sie/es': 'enttäuscht', 'wir/sie/Sie': 'enttäuschen', ihr: 'enttäuscht' } },
  { id: 318, german: 'ergeben', pron: 'إرغيبن', arabic: 'ينتج/يسفر عن', conj: { ich: 'ergebe', du: 'ergibst', 'er/sie/es': 'ergibt', 'wir/sie/Sie': 'ergeben', ihr: 'ergebt' } },
  // { id: 319, german: 'ergänzen', pron: 'إرغينتسن', arabic: 'يستكمل/يضيف', conj: { ich: 'ergänze', du: 'ergänzt', 'er/sie/es': 'ergänzt', 'wir/sie/Sie': 'ergänzen', ihr: 'ergänzt' } },
  { id: 320, german: 'erhöhen', pron: 'إرهووهن', arabic: 'يرفع/يزيد', conj: { ich: 'erhöhe', du: 'erhöhst', 'er/sie/es': 'erhöht', 'wir/sie/Sie': 'erhöhen', ihr: 'erhöht' } },
  { id: 321, german: 'erkennen', pron: 'إركينن', arabic: 'يتعرّف على/يدرك', conj: { ich: 'erkenne', du: 'erkennst', 'er/sie/es': 'erkennt', 'wir/sie/Sie': 'erkennen', ihr: 'erkennt' } },
  { id: 322, german: 'erreichen', pron: 'إررايشن', arabic: 'يصل إلى/يحقق', conj: { ich: 'erreiche', du: 'ereichst', 'er/sie/es': 'erreicht', 'wir/sie/Sie': 'erreichen', ihr: 'erreicht' } },
  { id: 323, german: 'erscheinen', pron: 'إرشاينن', arabic: 'يظهر/يصدر', conj: { ich: 'erscheine', du: 'erscheinst', 'er/sie/es': 'erscheint', 'wir/sie/Sie': 'erscheinen', ihr: 'erscheint' } },
  { id: 324, german: 'erstellen', pron: 'إرشتيلن', arabic: 'ينشئ/يُعدّ', conj: { ich: 'erstelle', du: 'erstellst', 'er/sie/es': 'erstellt', 'wir/sie/Sie': 'erstellen', ihr: 'erstellt' } },
  { id: 325, german: 'erwarten', pron: 'إرفارتن', arabic: 'يتوقع/ينتظر', conj: { ich: 'erwarte', du: 'erwartest', 'er/sie/es': 'erwartet', 'wir/sie/Sie': 'erwarten', ihr: 'erwartet' } },
  { id: 326, german: 'erweisen', pron: 'إرفايزن', arabic: 'يثبت/يقدّم', conj: { ich: 'erweise', du: 'erweist', 'er/sie/es': 'erweist', 'wir/sie/Sie': 'erweisen', ihr: 'erweist' } },
  { id: 327, german: 'feststellen', pron: 'فيستشتيلن', arabic: 'يكتشف/يتحقق من', conj: { ich: 'stelle fest', du: 'stellst fest', 'er/sie/es': 'stellt fest', 'wir/sie/Sie': 'feststellen', ihr: 'stellt fest' } },
  { id: 328, german: 'fliehen', pron: 'فليهن', arabic: 'يهرب/يفرّ', conj: { ich: 'fliehe', du: 'fliehst', 'er/sie/es': 'flieht', 'wir/sie/Sie': 'fliehen', ihr: 'flieht' } },
  { id: 329, german: 'fließen', pron: 'فليسن', arabic: 'يجري/يتدفق', conj: { ich: 'fließe', du: 'fließt', 'er/sie/es': 'fließt', 'wir/sie/Sie': 'fließen', ihr: 'fließt' } },
  { id: 330, german: 'folgen', pron: 'فولغن', arabic: 'يتبع/يلحق', conj: { ich: 'folge', du: 'folgst', 'er/sie/es': 'folgt', 'wir/sie/Sie': 'folgen', ihr: 'folgt' } }
,

  // أفعال إضافية شائعة ومهمة (331 - 400)
  { id: 331, german: 'fordern', pron: 'فوردن', arabic: 'يطالب بـ/يتطلب', conj: { ich: 'fordere', du: 'forderst', 'er/sie/es': 'fordert', 'wir/sie/Sie': 'fordern', ihr: 'fordert' } },
  // { id: 332, german: 'fördern', pron: 'فوردن', arabic: 'يدعم/يشجع/يرقّي', conj: { ich: 'fördere', du: 'förderst', 'er/sie/es': 'fördert', 'wir/sie/Sie': 'fördern', ihr: 'fördert' } },
  { id: 333, german: 'freien', pron: 'فراين', arabic: 'يحرّر/يُعفي', conj: { ich: 'freie', du: 'freist', 'er/sie/es': 'freit', 'wir/sie/Sie': 'freien', ihr: 'freit' } },
  { id: 334, german: 'frieren', pron: 'فريرن', arabic: 'يشعر بالبرد/يتجمد', conj: { ich: 'friere', du: 'frierst', 'er/sie/es': 'friert', 'wir/sie/Sie': 'frieren', ihr: 'friert' } },
  { id: 335, german: 'füllen', pron: 'فيولن', arabic: 'يملأ/يعبئ', conj: { ich: 'fülle', du: 'füllst', 'er/sie/es': 'füllt', 'wir/sie/Sie': 'füllen', ihr: 'füllt' } },
  { id: 336, german: 'funktionieren', pron: 'فونكتسيونيرن', arabic: 'يعمل/يشتغل (جهاز أو نظام)', conj: { ich: 'funktioniere', du: 'funktionierst', 'er/sie/es': 'funktioniert', 'wir/sie/Sie': 'funktionieren', ihr: 'funktioniert' } },
  { id: 337, german: 'gehören', pron: 'غيهوورن', arabic: 'ينتمي إلى/يخصّ', conj: { ich: 'gehöre', du: 'gehörst', 'er/sie/es': 'gehört', 'wir/sie/Sie': 'gehören', ihr: 'gehört' } },
  { id: 338, german: 'genießen', pron: 'غنيسن', arabic: 'يستمتع بـ', conj: { ich: 'genieße', du: 'genießt', 'er/sie/es': 'genießt', 'wir/sie/Sie': 'genießen', ihr: 'genießt' } },
  { id: 339, german: 'geschehen', pron: 'غشيهن', arabic: 'يحدث/يجري', conj: { ich: 'geschehe', du: 'geschiehst', 'er/sie/es': 'geschieht', 'wir/sie/Sie': 'geschehen', ihr: 'geschieht' } },
  { id: 340, german: 'gestatten', pron: 'غشتاتن', arabic: 'يسمح/يجيز', conj: { ich: 'gestatte', du: 'gestattest', 'er/sie/es': 'gestattet', 'wir/sie/Sie': 'gestatten', ihr: 'gestattet' } },
  // { id: 341, german: 'gewöhnen', pron: 'غفوونن', arabic: 'يعوّد/يعتاد', conj: { ich: 'gewöhne', du: 'gewöhnst', 'er/sie/es': 'gewöhnt', 'wir/sie/Sie': 'gewöhnen', ihr: 'gewöhnt' } },
  { id: 342, german: 'grüßen', pron: 'غرووسن', arabic: 'يحيّي/يبلّغ السلام', conj: { ich: 'grüße', du: 'grüßt', 'er/sie/es': 'grüßt', 'wir/sie/Sie': 'grüßen', ihr: 'grüßt' } },
  // { id: 343, german: 'handeln', pron: 'هاندلن', arabic: 'يتاجر/يتصرف', conj: { ich: 'handle', du: 'handelst', 'er/sie/es': 'handelt', 'wir/sie/Sie': 'handeln', ihr: 'handelt' } },
  // { id: 344, german: 'hängen', pron: 'هينغن', arabic: 'يعلّق/يكون معلّقاً', conj: { ich: 'hänge', du: 'hängst', 'er/sie/es': 'hängt', 'wir/sie/Sie': 'hängen', ihr: 'hängt' } },
  // { id: 345, german: 'heiraten', pron: 'هاياراتن', arabic: 'يتزوج', conj: { ich: 'heirate', du: 'heiratest', 'er/sie/es': 'heiratet', 'wir/sie/Sie': 'heiraten', ihr: 'heiratet' } },
  { id: 346, german: 'herstellen', pron: 'هيرشتيلن', arabic: 'يصنّع/ينتج', conj: { ich: 'stelle her', du: 'stellst her', 'er/sie/es': 'stellt her', 'wir/sie/Sie': 'herstellen', ihr: 'stellt her' } },
  { id: 347, german: 'hinweisen', pron: 'هينفايزن', arabic: 'يشير إلى/يلفت النظر إلى', conj: { ich: 'weise hin', du: 'weist hin', 'er/sie/es': 'weist hin', 'wir/sie/Sie': 'hinweisen', ihr: 'weist hin' } },
  { id: 348, german: 'informieren', pron: 'إنفورميرن', arabic: 'يُعلم/يُحيط علماً', conj: { ich: 'informiere', du: 'informierst', 'er/sie/es': 'informiert', 'wir/sie/Sie': 'informieren', ihr: 'informiert' } },
  { id: 349, german: 'interessieren', pron: 'إنتريزيرن', arabic: 'يهتم بـ/يهمّ', conj: { ich: 'interessiere', du: 'interessierst', 'er/sie/es': 'interessiert', 'wir/sie/Sie': 'interessieren', ihr: 'interessiert' } },
  { id: 350, german: 'klappen', pron: 'كلابن', arabic: 'ينجح/يمشي تماماً', conj: { ich: 'klappe', du: 'klappst', 'er/sie/es': 'klappt', 'wir/sie/Sie': 'klappen', ihr: 'klappt' } },
  // { id: 351, german: 'klingen', pron: 'كلينغن', arabic: 'يبدو صوته/يرنّ', conj: { ich: 'klinge', du: 'klingst', 'er/sie/es': 'klingt', 'wir/sie/Sie': 'klingen', ihr: 'klingt' } },
  { id: 352, german: 'klopfen', pron: 'كلوفن', arabic: 'يطرق/يخفق', conj: { ich: 'klopfe', du: 'klopfst', 'er/sie/es': 'klopft', 'wir/sie/Sie': 'klopfen', ihr: 'klopft' } },
  { id: 353, german: 'kontrollieren', pron: 'كونتروليرن', arabic: 'يراقب/يفحص/يتحقق', conj: { ich: 'kontrolliere', du: 'kontrollierst', 'er/sie/es': 'kontrolliert', 'wir/sie/Sie': 'kontrollieren', ihr: 'kontrolliert' } },
  { id: 354, german: 'korrigieren', pron: 'كوريريغن', arabic: 'يصحّح', conj: { ich: 'korrigiere', du: 'korrigierst', 'er/sie/es': 'korrigiert', 'wir/sie/Sie': 'korrigieren', ihr: 'korrigiert' } },
  { id: 355, german: 'kümmern', pron: 'كيومرن', arabic: 'يهتم بـ/يعتني بـ', conj: { ich: 'kümmere', du: 'kümmerst', 'er/sie/es': 'kümmert', 'wir/sie/Sie': 'kümmern', ihr: 'kümmert' } },
  // { id: 356, german: 'laden', pron: 'لادن', arabic: 'يشحن/يحمّل', conj: { ich: 'lade', du: 'lädst', 'er/sie/es': 'lädt', 'wir/sie/Sie': 'laden', ihr: 'ladet' } },
  { id: 357, german: 'leiden', pron: 'لايدن', arabic: 'يعاني من', conj: { ich: 'leide', du: 'leidest', 'er/sie/es': 'leidet', 'wir/sie/Sie': 'leiden', ihr: 'leidet' } },
  // { id: 358, german: 'leisten', pron: 'لايستن', arabic: 'يؤدي/يقدّم/يستطيع تحمّل', conj: { ich: 'leiste', du: 'leistest', 'er/sie/es': 'leistet', 'wir/sie/Sie': 'leisten', ihr: 'leistet' } },
  // { id: 359, german: 'leiten', pron: 'لايتن', arabic: 'يدير/يقود/يوجّه', conj: { ich: 'leite', du: 'leitest', 'er/sie/es': 'leitet', 'wir/sie/Sie': 'leiten', ihr: 'leitet' } },
  { id: 360, german: 'lohnen', pron: 'لونن', arabic: 'يستحق العناء/يكون مجدياً', conj: { ich: 'lohne', du: 'lohnst', 'er/sie/es': 'lohnt', 'wir/sie/Sie': 'lohnen', ihr: 'lohnt' } },
  { id: 361, german: 'löschen', pron: 'لووشن', arabic: 'يحذف/يمحو/يطفئ حريقاً', conj: { ich: 'lösche', du: 'löschst', 'er/sie/es': 'löscht', 'wir/sie/Sie': 'löschen', ihr: 'löscht' } },
  { id: 362, german: 'lösen', pron: 'لووزن', arabic: 'يحلّ/يفكّ', conj: { ich: 'löse', du: 'löst', 'er/sie/es': 'löst', 'wir/sie/Sie': 'lösen', ihr: 'löst' } },
  { id: 363, german: 'markieren', pron: 'ماركيرن', arabic: 'يعلّم/يحدّد', conj: { ich: 'markiere', du: 'markierst', 'er/sie/es': 'markiert', 'wir/sie/Sie': 'markieren', ihr: 'markiert' } },
  // { id: 364, german: 'melden', pron: 'ميلدن', arabic: 'يبلّغ/يسجّل/يرفع يده', conj: { ich: 'melde', du: 'meldest', 'er/sie/es': 'meldet', 'wir/sie/Sie': 'melden', ihr: 'meldet' } },
  { id: 365, german: 'messen', pron: 'ميسن', arabic: 'يقيس', conj: { ich: 'messe', du: 'misst', 'er/sie/es': 'misst', 'wir/sie/Sie': 'messen', ihr: 'messt' } },
  { id: 366, german: 'nachdenken', pron: 'ناخدينكن', arabic: 'يفكّر بعمق/يتأمل', conj: { ich: 'denke nach', du: 'denkst nach', 'er/sie/es': 'denkt nach', 'wir/sie/Sie': 'denken nach', ihr: 'denkt nach' } },
  { id: 367, german: 'nachfragen', pron: 'ناخفراغن', arabic: 'يستفسر مجدداً/يتأكد', conj: { ich: 'frage nach', du: 'fragst nach', 'er/sie/es': 'fragt nach', 'wir/sie/Sie': 'fragen nach', ihr: 'fragt nach' } },
  { id: 368, german: 'nähern', pron: 'نيرن', arabic: 'يقرّب/يقترب', conj: { ich: 'nähere', du: 'näherst', 'er/sie/es': 'nähert', 'wir/sie/Sie': 'nähern', ihr: 'nähert' } },
  { id: 369, german: 'notieren', pron: 'نوتيرن', arabic: 'يدوّن/يسجّل ملاحظة', conj: { ich: 'notiere', du: 'notierst', 'er/sie/es': 'notiert', 'wir/sie/Sie': 'notieren', ihr: 'notiert' } },
  // { id: 370, german: 'nutzen', pron: 'نوتسن', arabic: 'يستغل/يستفيد من', conj: { ich: 'nutze', du: 'nutzt', 'er/sie/es': 'nutzt', 'wir/sie/Sie': 'nutzen', ihr: 'nutzt' } },
  { id: 371, german: 'organisieren', pron: 'أورغانيزيرن', arabic: 'ينظّم/يرتّب', conj: { ich: 'organisiere', du: 'organisierst', 'er/sie/es': 'organisiert', 'wir/sie/Sie': 'organisieren', ihr: 'organisiert' } },
  { id: 372, german: 'pfeifen', pron: 'پفايفن', arabic: 'يصفّر', conj: { ich: 'pfeife', du: 'pfeifst', 'er/sie/es': 'pfeift', 'wir/sie/Sie': 'pfeifen', ihr: 'pfeift' } },
  { id: 373, german: 'probieren', pron: 'پروبيرن', arabic: 'يجرّب', conj: { ich: 'probiere', du: 'probierst', 'er/sie/es': 'probiert', 'wir/sie/Sie': 'probieren', ihr: 'probiert' } },
  { id: 374, german: 'produzieren', pron: 'پرودوتسيرن', arabic: 'ينتج', conj: { ich: 'produziere', du: 'produzierst', 'er/sie/es': 'produziert', 'wir/sie/Sie': 'produzieren', ihr: 'produziert' } },
  { id: 375, german: 'raten', pron: 'راتن', arabic: 'ينصح/يخمّن', conj: { ich: 'rate', du: 'rätst', 'er/sie/es': 'rät', 'wir/sie/Sie': 'raten', ihr: 'ratet' } },
  // { id: 376, german: 'reagieren', pron: 'رياغيرن', arabic: 'يتفاعل/يرد فعل', conj: { ich: 'reagiere', du: 'reagierst', 'er/sie/es': 'reagiert', 'wir/sie/Sie': 'reagieren', ihr: 'reagiert' } },
  { id: 377, german: 'regeln', pron: 'ريغلن', arabic: 'ينظّم/يسوّي', conj: { ich: 'regle', du: 'regelst', 'er/sie/es': 'regelt', 'wir/sie/Sie': 'regeln', ihr: 'regelt' } },
  { id: 378, german: 'reiben', pron: 'رايبن', arabic: 'يفرك/يحتك', conj: { ich: 'reibe', du: 'reibst', 'er/sie/es': 'reibt', 'wir/sie/Sie': 'reiben', ihr: 'reibt' } },
  { id: 379, german: 'reichen', pron: 'رايشن', arabic: 'يناول/يكفي', conj: { ich: 'reiche', du: 'reichst', 'er/sie/es': 'reicht', 'wir/sie/Sie': 'reichen', ihr: 'reicht' } },
  // { id: 380, german: 'reiten', pron: 'رايتن', arabic: 'يركب الخيل', conj: { ich: 'reite', du: 'reitest', 'er/sie/es': 'reitet', 'wir/sie/Sie': 'reiten', ihr: 'reitet' } },
  // { id: 381, german: 'rennen', pron: 'رينن', arabic: 'يعدو بسرعة', conj: { ich: 'renne', du: 'rennst', 'er/sie/es': 'rennt', 'wir/sie/Sie': 'rennen', ihr: 'rennt' } },
  // { id: 382, german: 'retten', pron: 'ريتن', arabic: 'ينقذ', conj: { ich: 'rette', du: 'rettest', 'er/sie/es': 'rettet', 'wir/sie/Sie': 'retten', ihr: 'rettet' } },
  { id: 383, german: 'richten', pron: 'ريختن', arabic: 'يوجّه/يعدّل', conj: { ich: 'richte', du: 'richtest', 'er/sie/es': 'richtet', 'wir/sie/Sie': 'richten', ihr: 'richtet' } },
  // { id: 384, german: 'riechen', pron: 'ريشن', arabic: 'ينبعث منه رائحة', conj: { ich: 'rieche', du: 'riechst', 'er/sie/es': 'riecht', 'wir/sie/Sie': 'riechen', ihr: 'riecht' } },
  { id: 385, german: 'rollen', pron: 'رولن', arabic: 'يدحرج/يتدحرج', conj: { ich: 'rolle', du: 'rollst', 'er/sie/es': 'rollt', 'wir/sie/Sie': 'rollen', ihr: 'rollt' } },
  // { id: 386, german: 'rufen', pron: 'روفن', arabic: 'يصرخ/ينادي', conj: { ich: 'rufe', du: 'rufst', 'er/sie/es': 'ruft', 'wir/sie/Sie': 'rufen', ihr: 'ruft' } },
  // { id: 387, german: 'ruhen', pron: 'روهن', arabic: 'يرتاح/يهدأ', conj: { ich: 'ruhe', du: 'ruhst', 'er/sie/es': 'ruht', 'wir/sie/Sie': 'ruhen', ihr: 'ruht' } },
  // { id: 388, german: 'sammeln', pron: 'زاميلن', arabic: 'يجمع/يلمّ', conj: { ich: 'sammle', du: 'sammelst', 'er/sie/es': 'sammelt', 'wir/sie/Sie': 'sammeln', ihr: 'sammelt' } },
  // { id: 389, german: 'schaden', pron: 'شادن', arabic: 'يضرّ', conj: { ich: 'schade', du: 'schadest', 'er/sie/es': 'schadet', 'wir/sie/Sie': 'schaden', ihr: 'schadet' } },
  { id: 390, german: 'schätzen', pron: 'شيتسن', arabic: 'يقدّر/يقيّم', conj: { ich: 'schätze', du: 'schätzt', 'er/sie/es': 'schätzt', 'wir/sie/Sie': 'schätzen', ihr: 'schätzt' } },
  // { id: 391, german: 'schenken', pron: 'شينكن', arabic: 'يمنح هدية', conj: { ich: 'schenke', du: 'schenkst', 'er/sie/es': 'schenkt', 'wir/sie/Sie': 'schenken', ihr: 'schenkt' } },
  { id: 392, german: 'schieben', pron: 'شيبن', arabic: 'يدفع للأمام/يزلق', conj: { ich: 'schiebe', du: 'schiebst', 'er/sie/es': 'schiebt', 'wir/sie/Sie': 'schieben', ihr: 'schiebt' } },
  { id: 393, german: 'schießen', pron: 'شيسن', arabic: 'يطلق النار/يشوت', conj: { ich: 'schieße', du: 'schießt', 'er/sie/es': 'schießt', 'wir/sie/Sie': 'schießen', ihr: 'schießt' } },
  { id: 394, german: 'schlagen', pron: 'شلاغن', arabic: 'يضرب/يخفق', conj: { ich: 'schlage', du: 'schlägst', 'er/sie/es': 'schlägt', 'wir/sie/Sie': 'schlagen', ihr: 'schlagt' } },
  // { id: 395, german: 'schließen', pron: 'شليسن', arabic: 'يغلق', conj: { ich: 'schließe', du: 'schließt', 'er/sie/es': 'schließt', 'wir/sie/Sie': 'schließen', ihr: 'schließt' } },
  { id: 396, german: 'schmelzen', pron: 'شميلتسن', arabic: 'يذوب/ينصهر', conj: { ich: 'schmelze', du: 'schmilzt', 'er/sie/es': 'schmilzt', 'wir/sie/Sie': 'schmelzen', ihr: 'schmelzt' } },
  // { id: 397, german: 'schneiden', pron: 'شنايدن', arabic: 'يقطع', conj: { ich: 'schneide', du: 'schneidest', 'er/sie/es': 'schneidet', 'wir/sie/Sie': 'schneiden', ihr: 'schneidet' } },
  // { id: 398, german: 'schreiben', pron: 'شرايبن', arabic: 'يكتب', conj: { ich: 'schreibe', du: 'schreibst', 'er/sie/es': 'schreibt', 'wir/sie/Sie': 'schreiben', ihr: 'schreibt' } },
  { id: 399, german: 'schreien', pron: 'شراين', arabic: 'يصرخ', conj: { ich: 'schreie', du: 'schreist', 'er/sie/es': 'schreit', 'wir/sie/Sie': 'schreien', ihr: 'schreit' } },
  // { id: 400, german: 'schützen', pron: 'شويتسن', arabic: 'يحمي/يصون', conj: { ich: 'schütze', du: 'schützt', 'er/sie/es': 'schützt', 'wir/sie/Sie': 'schützen', ihr: 'schützt' } }


  // أفعال إضافية شائعة ومهمة (401 - 460)
  { id: 401, german: 'schwanken', pron: 'شفانكن', arabic: 'يتذبذب/يتأرجح', conj: { ich: 'schwanke', du: 'schwankst', 'er/sie/es': 'schwankt', 'wir/sie/Sie': 'schwanken', ihr: 'schwankt' } },
  { id: 402, german: 'schweigen', pron: 'شفايغن', arabic: 'يصمت/يلتزم الصمت', conj: { ich: 'schweige', du: 'schweigst', 'er/sie/es': 'schweigt', 'wir/sie/Sie': 'schweigen', ihr: 'schweigt' } },
  { id: 403, german: 'sinken', pron: 'زينكن', arabic: 'ينخفض/يغرق', conj: { ich: 'sinke', du: 'sinkst', 'er/sie/es': 'sinkt', 'wir/sie/Sie': 'sinken', ihr: 'sinkt' } },
  // { id: 404, german: 'sparen', pron: 'شبارن', arabic: 'يوفر/يدّخر', conj: { ich: 'spare', du: 'sparst', 'er/sie/es': 'spart', 'wir/sie/Sie': 'sparen', ihr: 'spart' } },
  // { id: 405, german: 'spenden', pron: 'شبندن', arabic: 'يتبرع', conj: { ich: 'spende', du: 'spendest', 'er/sie/es': 'spendet', 'wir/sie/Sie': 'spenden', ihr: 'spendet' } },
  { id: 406, german: 'spiegeln', pron: 'شبيغلن', arabic: 'يعكس صورة/يلمع', conj: { ich: 'spiegle', du: 'spiegelst', 'er/sie/es': 'spiegelt', 'wir/sie/Sie': 'spiegeln', ihr: 'spiegelt' } },
  // { id: 407, german: 'spülen', pron: 'شبيولن', arabic: 'يشطف/يغسل الأواني', conj: { ich: 'spüle', du: 'spülst', 'er/sie/es': 'spült', 'wir/sie/Sie': 'spülen', ihr: 'spült' } },
  { id: 408, german: 'stammen', pron: 'شتامن', arabic: 'ينحدر من/أصله من', conj: { ich: 'stamme', du: 'stammst', 'er/sie/es': 'stammt', 'wir/sie/Sie': 'stammen', ihr: 'stammt' } },
  { id: 409, german: 'stecken', pron: 'شتيكن', arabic: 'يضع/يعلق/يغرس', conj: { ich: 'stecke', du: 'steckst', 'er/sie/es': 'steckt', 'wir/sie/Sie': 'stecken', ihr: 'steckt' } },
  { id: 410, german: 'steuern', pron: 'شتويرن', arabic: 'يقود/يتحكم/يوجّه', conj: { ich: 'steuere', du: 'steuerst', 'er/sie/es': 'steuert', 'wir/sie/Sie': 'steuern', ihr: 'steuert' } },
  { id: 411, german: 'streben', pron: 'شتريبن', arabic: 'يسعى نحو/يطمح', conj: { ich: 'strebe', du: 'strebst', 'er/sie/es': 'strebt', 'wir/sie/Sie': 'streben', ihr: 'strebt' } },
  { id: 412, german: 'streichen', pron: 'شترايشن', arabic: 'يشطب/يلغي/يطلي', conj: { ich: 'streiche', du: 'streichst', 'er/sie/es': 'streicht', 'wir/sie/Sie': 'streichen', ihr: 'streicht' } },
  { id: 413, german: 'streicheln', pron: 'شترايشلن', arabic: 'يربّت/يداعب برفق', conj: { ich: 'streichle', du: 'streichelst', 'er/sie/es': 'streichelt', 'wir/sie/Sie': 'streicheln', ihr: 'streichelt' } },
  { id: 414, german: 'stürzen', pron: 'شتورتسن', arabic: 'يسقط بقوة/ينهار', conj: { ich: 'stürze', du: 'stürzt', 'er/sie/es': 'stürzt', 'wir/sie/Sie': 'stürzen', ihr: 'stürzt' } },
  { id: 415, german: 'stützen', pron: 'شتويتسن', arabic: 'يدعم/يسند', conj: { ich: 'stütze', du: 'stützt', 'er/sie/es': 'stützt', 'wir/sie/Sie': 'stützen', ihr: 'stützt' } },
  { id: 416, german: 'tauchen', pron: 'تاوخن', arabic: 'يغوص', conj: { ich: 'tauche', du: 'tauchst', 'er/sie/es': 'taucht', 'wir/sie/Sie': 'tauchen', ihr: 'taucht' } },
  { id: 417, german: 'teilen', pron: 'تايلن', arabic: 'يقسّم/يشارك', conj: { ich: 'teile', du: 'teilst', 'er/sie/es': 'teilt', 'wir/sie/Sie': 'teilen', ihr: 'teilt' } },
  { id: 418, german: 'töten', pron: 'توتن', arabic: 'يقتل', conj: { ich: 'töte', du: 'tötest', 'er/sie/es': 'tötet', 'wir/sie/Sie': 'töten', ihr: 'tötet' } },
  { id: 419, german: 'treiben', pron: 'ترايبن', arabic: 'يمارس (رياضة)/يدفع', conj: { ich: 'treibe', du: 'treibst', 'er/sie/es': 'treibt', 'wir/sie/Sie': 'treiben', ihr: 'treibt' } },
  { id: 420, german: 'trennen', pron: 'ترينن', arabic: 'يفصل/ينفصل', conj: { ich: 'trenne', du: 'trennst', 'er/sie/es': 'trennt', 'wir/sie/Sie': 'trennen', ihr: 'trennt' } },
  { id: 421, german: 'treten', pron: 'تريتن', arabic: 'يركل/يدخل/يخطو', conj: { ich: 'trete', du: 'trittst', 'er/sie/es': 'tritt', 'wir/sie/Sie': 'treten', ihr: 'tretet' } },
  { id: 422, german: 'trösten', pron: 'تروستن', arabic: 'يواسي/يخفف عن', conj: { ich: 'tröste', du: 'tröstest', 'er/sie/es': 'tröstet', 'wir/sie/Sie': 'trösten', ihr: 'tröstet' } },
  { id: 423, german: 'überlegen', pron: 'إيوبر ليغن', arabic: 'يفكّر ملياً/يتأمل', conj: { ich: 'überlege', du: 'überlegst', 'er/sie/es': 'überlegt', 'wir/sie/Sie': 'überlegen', ihr: 'überlegt' } },
  { id: 424, german: 'übernehmen', pron: 'إيوبر نيمن', arabic: 'يتولّى/يستلم مسؤولية', conj: { ich: 'übernehme', du: 'übernimmst', 'er/sie/es': 'übernimmt', 'wir/sie/Sie': 'übernehmen', ihr: 'übernehmt' } },
  { id: 425, german: 'überraschen', pron: 'إيوبر راشن', arabic: 'يفاجئ', conj: { ich: 'überrasche', du: 'überraschst', 'er/sie/es': 'überrascht', 'wir/sie/Sie': 'überraschen', ihr: 'überrascht' } },
  { id: 426, german: 'überzeugen', pron: 'إيوبر تسويغن', arabic: 'يقنع', conj: { ich: 'überzeuge', du: 'überzeugst', 'er/sie/es': 'überzeugt', 'wir/sie/Sie': 'überzeugen', ihr: 'überzeugt' } },
  { id: 427, german: 'umarmen', pron: 'أوم آرمن', arabic: 'يعانق/يحتضن', conj: { ich: 'umarme', du: 'umarmst', 'er/sie/es': 'umarmt', 'wir/sie/Sie': 'umarmen', ihr: 'umarmt' } },
  { id: 428, german: 'umgehen', pron: 'أوم غيهن', arabic: 'يتعامل مع/يتجنب', conj: { ich: 'gehe um', du: 'gehst um', 'er/sie/es': 'geht um', 'wir/sie/Sie': 'gehen um', ihr: 'geht um' } },
  { id: 429, german: 'umfassen', pron: 'أوم فاسن', arabic: 'يشمل/يضم', conj: { ich: 'umfasse', du: 'umfasst', 'er/sie/es': 'umfasst', 'wir/sie/Sie': 'umfassen', ihr: 'umfasst' } },
  { id: 430, german: 'unterbrechen', pron: 'أونتر بريشن', arabic: 'يقاطع كلاماً/يوقف مؤقتاً', conj: { ich: 'unterbreche', du: 'unterbrichst', 'er/sie/es': 'unterbricht', 'wir/sie/Sie': 'unterbrechen', ihr: 'unterbrecht' } },
  { id: 431, german: 'unterstützen', pron: 'أونتر شتويتسن', arabic: 'يدعم/يساند', conj: { ich: 'unterstütze', du: 'unterstützt', 'er/sie/es': 'unterstützt', 'wir/sie/Sie': 'unterstützen', ihr: 'unterstützt' } },
  { id: 432, german: 'unterschreiben', pron: 'أونتر شرايبن', arabic: 'يوقّع', conj: { ich: 'unterschreibe', du: 'unterschreibst', 'er/sie/es': 'unterschreibt', 'wir/sie/Sie': 'unterschreiben', ihr: 'unterschreibt' } },
  { id: 433, german: 'unterscheiden', pron: 'أونتر شايدن', arabic: 'يميّز/يفرّق بين', conj: { ich: 'unterscheide', du: 'unterscheidest', 'er/sie/es': 'unterscheidet', 'wir/sie/Sie': 'unterscheiden', ihr: 'unterscheidet' } },
  { id: 434, german: 'verbinden', pron: 'فربيندن', arabic: 'يربط/يصِل', conj: { ich: 'verbinde', du: 'verbindest', 'er/sie/es': 'verbindet', 'wir/sie/Sie': 'verbinden', ihr: 'verbindet' } },
  { id: 435, german: 'verbringen', pron: 'فربرينغن', arabic: 'يقضي (وقتاً)', conj: { ich: 'verbringe', du: 'verbringst', 'er/sie/es': 'verbringt', 'wir/sie/Sie': 'verbringen', ihr: 'verbringt' } },
  { id: 436, german: 'verdoppeln', pron: 'فردوبلن', arabic: 'يضاعف', conj: { ich: 'verdopple', du: 'verdoppelst', 'er/sie/es': 'verdoppelt', 'wir/sie/Sie': 'verdoppeln', ihr: 'verdoppelt' } },
  { id: 437, german: 'verfolgen', pron: 'فرفولغن', arabic: 'يتابع/يلاحق', conj: { ich: 'verfolge', du: 'verfolgst', 'er/sie/es': 'verfolgt', 'wir/sie/Sie': 'verfolgen', ihr: 'verfolgt' } },
  { id: 438, german: 'verfügen', pron: 'فرفيوغن', arabic: 'يمتلك/يتوفر لديه', conj: { ich: 'verfüge', du: 'verfügst', 'er/sie/es': 'verfügt', 'wir/sie/Sie': 'verfügen', ihr: 'verfügt' } },
  { id: 439, german: 'vergleichen', pron: 'فرغلايشن', arabic: 'يقارن', conj: { ich: 'vergleiche', du: 'vergleichst', 'er/sie/es': 'vergleicht', 'wir/sie/Sie': 'vergleichen', ihr: 'vergleicht' } },
  { id: 440, german: 'verhalten', pron: 'فرهالتن', arabic: 'يتصرف/يسلك', conj: { ich: 'verhalte', du: 'verhältst', 'er/sie/es': 'verhält', 'wir/sie/Sie': 'verhalten', ihr: 'verhaltet' } },
  { id: 441, german: 'verhindern', pron: 'فرهيندرن', arabic: 'يمنع/يعيق', conj: { ich: 'verhindere', du: 'verhinderst', 'er/sie/es': 'verhindert', 'wir/sie/Sie': 'verhindern', ihr: 'verhindert' } },
  { id: 442, german: 'verkünden', pron: 'فركيونن', arabic: 'يعلن/ينادي بـ', conj: { ich: 'verkünde', du: 'verkündest', 'er/sie/es': 'verkündet', 'wir/sie/Sie': 'verkünden', ihr: 'verkündet' } },
  { id: 443, german: 'verlangen', pron: 'فرلانغن', arabic: 'يطلب/يتطلب', conj: { ich: 'verlange', du: 'verlangst', 'er/sie/es': 'verlangt', 'wir/sie/Sie': 'verlangen', ihr: 'verlangt' } },
  { id: 444, german: 'verlassen', pron: 'فرلاسن', arabic: 'يغادر/يترك', conj: { ich: 'verlasse', du: 'verlässt', 'er/sie/es': 'verlässt', 'wir/sie/Sie': 'verlassen', ihr: 'verlasst' } },
  { id: 445, german: 'vermeiden', pron: 'فرمايدن', arabic: 'يتجنب', conj: { ich: 'vermeide', du: 'vermeidest', 'er/sie/es': 'vermeidet', 'wir/sie/Sie': 'vermeiden', ihr: 'vermeidet' } },
  { id: 446, german: 'vermissen', pron: 'فرميسن', arabic: 'يفتقد/يشتاق إلى', conj: { ich: 'vermisse', du: 'vermisst', 'er/sie/es': 'vermisst', 'wir/sie/Sie': 'vermissen', ihr: 'vermisst' } },
  { id: 447, german: 'vermuten', pron: 'فرموتن', arabic: 'يفترض/يظن', conj: { ich: 'vermute', du: 'vermutest', 'er/sie/es': 'vermutet', 'wir/sie/Sie': 'vermuten', ihr: 'vermutet' } },
  { id: 448, german: 'veröffentlichen', pron: 'فرووفنتليشن', arabic: 'ينشر', conj: { ich: 'veröffentliche', du: 'veröffentlichst', 'er/sie/es': 'veröffentlicht', 'wir/sie/Sie': 'veröffentlichen', ihr: 'veröffentlicht' } },
  { id: 449, german: 'verpacken', pron: 'فرپاكن', arabic: 'يغلف/يعبئ', conj: { ich: 'verpacke', du: 'verpackst', 'er/sie/es': 'verpackt', 'wir/sie/Sie': 'verpacken', ihr: 'verpackt' } },
  { id: 450, german: 'verraten', pron: 'فراتن', arabic: 'يفشي سراً/يخون', conj: { ich: 'verrate', du: 'verrätst', 'er/sie/es': 'verrät', 'wir/sie/Sie': 'verraten', ihr: 'verratet' } },
  { id: 451, german: 'verschieben', pron: 'فرشيبن', arabic: 'يؤجل/ينقل', conj: { ich: 'verschiebe', du: 'verschiebst', 'er/sie/es': 'verschiebt', 'wir/sie/Sie': 'verschieben', ihr: 'verschiebt' } },
  { id: 452, german: 'verschwinden', pron: 'فرشفيندن', arabic: 'يختفي', conj: { ich: 'verschwinde', du: 'verschwindest', 'er/sie/es': 'verschwindet', 'wir/sie/Sie': 'verschwinden', ihr: 'verschwindet' } },
  { id: 453, german: 'versichern', pron: 'فرزيشرن', arabic: 'يؤمّن/يؤكد بشدة', conj: { ich: 'versichere', du: 'versicherst', 'er/sie/es': 'versichert', 'wir/sie/Sie': 'versichern', ihr: 'versichert' } },
  // { id: 454, german: 'verstecken', pron: 'فرشتيكن', arabic: 'يختبئ/يخفي', conj: { ich: 'verstecke', du: 'versteckst', 'er/sie/es': 'versteckt', 'wir/sie/Sie': 'verstecken', ihr: 'versteckt' } },
  { id: 455, german: 'verteidigen', pron: 'فرتايديغن', arabic: 'يدافع عن', conj: { ich: 'verteidige', du: 'verteidigst', 'er/sie/es': 'verteidigt', 'wir/sie/Sie': 'verteidigen', ihr: 'verteidigt' } },
  { id: 456, german: 'verteilen', pron: 'فرتايلن', arabic: 'يوزّع', conj: { ich: 'verteile', du: 'verteilst', 'er/sie/es': 'verteilt', 'wir/sie/Sie': 'verteilen', ihr: 'verteilt' } },
  { id: 457, german: 'vertrauen', pron: 'فرتراون', arabic: 'يثق بـ', conj: { ich: 'vertraue', du: 'vertraust', 'er/sie/es': 'vertraut', 'wir/sie/Sie': 'vertrauen', ihr: 'vertraut' } },
  { id: 458, german: 'verursachen', pron: 'فرأورزاخن', arabic: 'يتسبب في', conj: { ich: 'verursache', du: 'verursachst', 'er/sie/es': 'verursacht', 'wir/sie/Sie': 'verursachen', ihr: 'verursacht' } },
  { id: 459, german: 'verwenden', pron: 'فرفندن', arabic: 'يستخدم/يستعمل', conj: { ich: 'verwende', du: 'verwendest', 'er/sie/es': 'verwendet', 'wir/sie/Sie': 'verwenden', ihr: 'verwendet' } },
  { id: 460, german: 'verzeihen', pron: 'فرتساين', arabic: 'يسامح/يغفر', conj: { ich: 'verzeihe', du: 'verzeihst', 'er/sie/es': 'verzeiht', 'wir/sie/Sie': 'verzeihen', ihr: 'verzeiht' } },
  { id: 461, german: 'verzichten', pron: 'فرتسيشتن', arabic: 'يتنازل عن/يستغني عن', conj: { ich: 'verzichte', du: 'verzichtet', 'er/sie/es': 'verzichtet', 'wir/sie/Sie': 'verzichten', ihr: 'verzichtet' } },
  { id: 462, german: 'vorlesen', pron: 'فورليزن', arabic: 'يقرأ بصوت عالٍ', conj: { ich: 'lese vor', du: 'liest vor', 'er/sie/es': 'liest vor', 'wir/sie/Sie': 'lesen vor', ihr: 'lest vor' } },
  { id: 463, german: 'vornehmen', pron: 'فورنيمن', arabic: 'ينوي/يخطط لـ', conj: { ich: 'nehme vor', du: 'nimmst vor', 'er/sie/es': 'nimmt vor', 'wir/sie/Sie': 'nehmen vor', ihr: 'nehmt vor' } },
  { id: 464, german: 'vorziehen', pron: 'فورتسيهن', arabic: 'يفضّل', conj: { ich: 'ziehe vor', du: 'ziehst vor', 'er/sie/es': 'zieht vor', 'wir/sie/Sie': 'ziehen vor', ihr: 'zieht vor' } },
  { id: 465, german: 'wählen', pron: 'فيلن', arabic: 'ينتخب/يختار', conj: { ich: 'wähle', du: 'wählst', 'er/sie/es': 'wählt', 'wir/sie/Sie': 'wählen', ihr: 'wählt' } },
  { id: 466, german: 'wecken', pron: 'فيكن', arabic: 'يوقظ', conj: { ich: 'wecke', du: 'weckst', 'er/sie/es': 'weckt', 'wir/sie/Sie': 'wecken', ihr: 'weckt' } },
  { id: 467, german: 'wenden', pron: 'فندن', arabic: 'يلتف/يتجه/يستدير', conj: { ich: 'wende', du: 'wendest', 'er/sie/es': 'wendet', 'wir/sie/Sie': 'wenden', ihr: 'wendet' } },
  { id: 468, german: 'werben', pron: 'فيربن', arabic: 'يعلن/يروّج', conj: { ich: 'werbe', du: 'wirbst', 'er/sie/es': 'wirbt', 'wir/sie/Sie': 'werben', ihr: 'werbt' } },
  { id: 469, german: 'widmen', pron: 'فيدمن', arabic: 'يهدي/يكرّس', conj: { ich: 'widme', du: 'widmest', 'er/sie/es': 'widmet', 'wir/sie/Sie': 'widmen', ihr: 'widmet' } },
  { id: 470, german: 'wiegen', pron: 'فيغن', arabic: 'يزن', conj: { ich: 'wiege', du: 'wiegst', 'er/sie/es': 'wiegt', 'wir/sie/Sie': 'wiegen', ihr: 'wiegt' } },
  { id: 471, german: 'winken', pron: 'فينكن', arabic: 'يلوّح بيده', conj: { ich: 'winke', du: 'winkst', 'er/sie/es': 'winkt', 'wir/sie/Sie': 'winken', ihr: 'winkt' } },
  { id: 472, german: 'wirken', pron: 'فيركن', arabic: 'يؤثر/يبدو بمظهر', conj: { ich: 'wirke', du: 'wirkst', 'er/sie/es': 'wirkt', 'wir/sie/Sie': 'wirken', ihr: 'wirkt' } },
  { id: 473, german: 'wischen', pron: 'فيشن', arabic: 'يمسح/ينظف بقطعة قماش', conj: { ich: 'wische', du: 'wischst', 'er/sie/es': 'wischt', 'wir/sie/Sie': 'wischen', ihr: 'wischt' } },
  { id: 474, german: 'zählen', pron: 'تسيلن', arabic: 'يعدّ/يُحسب من بين', conj: { ich: 'zähle', du: 'zählst', 'er/sie/es': 'zählt', 'wir/sie/Sie': 'zählen', ihr: 'zählt' } },
  { id: 475, german: 'zerbrechen', pron: 'تسيربريشن', arabic: 'يتحطم/ينكسر إرباً', conj: { ich: 'zerbreche', du: 'zerbrichst', 'er/sie/es': 'zerbricht', 'wir/sie/Sie': 'zerbrechen', ihr: 'zerbrecht' } },
  { id: 476, german: 'zerstören', pron: 'تسيرشتوورن', arabic: 'يدمّر/يحطّم', conj: { ich: 'zerstöre', du: 'zerstörst', 'er/sie/es': 'zerstört', 'wir/sie/Sie': 'zerstören', ihr: 'zerstört' } },
  { id: 477, german: 'zögern', pron: 'تسووغرن', arabic: 'يتردد', conj: { ich: 'zögere', du: 'zögerst', 'er/sie/es': 'zögert', 'wir/sie/Sie': 'zögern', ihr: 'zögert' } },
  { id: 478, german: 'zubereiten', pron: 'تسوبرايتن', arabic: 'يحضّر/يعدّ (طعاماً)', conj: { ich: 'bereite zu', du: 'bereitest zu', 'er/sie/es': 'bereitet zu', 'wir/sie/Sie': 'bereiten zu', ihr: 'bereitet zu' } },
  { id: 479, german: 'zudem', pron: 'تسوديم', arabic: 'يضيف فوق ذلك (ظرف)', conj: { ich: 'füge hinzu', du: 'fügst hinzu', 'er/sie/es': 'fügt hinzu', 'wir/sie/Sie': 'fügen hinzu', ihr: 'fügt hinzu' } },
  { id: 480, german: 'zufrieden sein', pron: 'تسوفريدن زاين', arabic: 'يكون راضياً', conj: { ich: 'bin zufrieden', du: 'bist zufrieden', 'er/sie/es': 'ist zufrieden', 'wir/sie/Sie': 'sind zufrieden', ihr: 'seid zufrieden' } },
  { id: 481, german: 'zugeben', pron: 'تسوغيبن', arabic: 'يعترف بـ', conj: { ich: 'gebe zu', du: 'gibst zu', 'er/sie/es': 'gibt zu', 'wir/sie/Sie': 'geben zu', ihr: 'gebt zu' } },
  { id: 482, german: 'zunehmen', pron: 'تسونيمن', arabic: 'يزداد (وزناً أو عدداً)', conj: { ich: 'nehme zu', du: 'nimmst zu', 'er/sie/es': 'nimmt zu', 'wir/sie/Sie': 'nehmen zu', ihr: 'nehmt zu' } },
  { id: 483, german: 'abnehmen', pron: 'آپنيمن', arabic: 'ينقص (وزناً أو عدداً)', conj: { ich: 'nehme ab', du: 'nimmst ab', 'er/sie/es': 'nimmt ab', 'wir/sie/Sie': 'nehmen ab', ihr: 'nehmt ab' } },
  { id: 484, german: 'zurückgeben', pron: 'تسوروك غيبن', arabic: 'يردّ/يعيد شيئاً', conj: { ich: 'gebe zurück', du: 'gibst zurück', 'er/sie/es': 'gibt zurück', 'wir/sie/Sie': 'geben zurück', ihr: 'gebt zurück' } },
  { id: 485, german: 'zurückkommen', pron: 'تسوروك كومن', arabic: 'يعود/يرجع', conj: { ich: 'komme zurück', du: 'kommst zurück', 'er/sie/es': 'kommt zurück', 'wir/sie/Sie': 'kommen zurück', ihr: 'kommt zurück' } },
  { id: 486, german: 'zusammenfassen', pron: 'تسوزامين فاسن', arabic: 'يلخّص', conj: { ich: 'fasse zusammen', du: 'fasst zusammen', 'er/sie/es': 'fasst zusammen', 'wir/sie/Sie': 'fassen zusammen', ihr: 'fasst zusammen' } },
  { id: 487, german: 'zustimmen', pron: 'تسُوشتيمن', arabic: 'يوافق على رأي أو اقتراح', conj: { ich: 'stimme zu', du: 'stimmst zu', 'er/sie/es': 'stimmt zu', 'wir/sie/Sie': 'stimmen zu', ihr: 'stimmt zu' } },
  { id: 488, german: 'ablehnen', pron: 'آپلِينن', arabic: 'يرفض عرضاً أو طلباً', conj: { ich: 'lehne ab', du: 'lehnst ab', 'er/sie/es': 'lehnt ab', 'wir/sie/Sie': 'lehnen ab', ihr: 'lehnt ab' } },
  { id: 489, german: 'aufbauen', pron: 'أوفباون', arabic: 'يبني/يركّب/يؤسّس', conj: { ich: 'baue auf', du: 'baust auf', 'er/sie/es': 'baut auf', 'wir/sie/Sie': 'bauen auf', ihr: 'baut auf' } },
  { id: 490, german: 'abbauen', pron: 'آپباون', arabic: 'يفكّك/يهدم/يقلّص', conj: { ich: 'baue ab', du: 'baust ab', 'er/sie/es': 'baut ab', 'wir/sie/Sie': 'bauen ab', ihr: 'baut ab' } },
  { id: 491, german: 'anschalten', pron: 'آنشالتن', arabic: 'يشغّل (جهازاً أو نوراً)', conj: { ich: 'schalte an', du: 'schaltest an', 'er/sie/es': 'schaltet an', 'wir/sie/Sie': 'schalten an', ihr: 'schaltet an' } },
  { id: 492, german: 'ausschalten', pron: 'أوسشالتن', arabic: 'يطفئ/يفصل (جهازاً أو نوراً)', conj: { ich: 'schalte aus', du: 'schaltest aus', 'er/sie/es': 'schaltet aus', 'wir/sie/Sie': 'schalten aus', ihr: 'schaltet aus' } },
  { id: 493, german: 'einschalten', pron: 'آينشالتن', arabic: 'يشغّل (تلفاز/جهاز)', conj: { ich: 'schalte ein', du: 'schaltest ein', 'er/sie/es': 'schaltet ein', 'wir/sie/Sie': 'schalten ein', ihr: 'schaltet ein' } },
  { id: 494, german: 'ausmachen', pron: 'أوسماخن', arabic: 'يطفئ/يغلق', conj: { ich: 'mache aus', du: 'machst aus', 'er/sie/es': 'macht aus', 'wir/sie/Sie': 'machen aus', ihr: 'macht aus' } },
  { id: 495, german: 'anmachen', pron: 'آنماخن', arabic: 'يشغّل/يفتح', conj: { ich: 'mache an', du: 'machst an', 'er/sie/es': 'macht an', 'wir/sie/Sie': 'machen an', ihr: 'macht an' } },
  { id: 496, german: 'ausdrucken', pron: 'أوسدروكن', arabic: 'يطبع ورقة من الطابعة', conj: { ich: 'drucke aus', du: 'druckst aus', 'er/sie/es': 'druckt aus', 'wir/sie/Sie': 'drucken aus', ihr: 'druckt aus' } },
  { id: 497, german: 'abschreiben', pron: 'آپشرايبن', arabic: 'ينقل كتابةً/يغش في الامتحان', conj: { ich: 'schreibe ab', du: 'schreibst ab', 'er/sie/es': 'schreibt ab', 'wir/sie/Sie': 'schreiben ab', ihr: 'schreibt ab' } },
  { id: 498, german: 'aufzeichnen', pron: 'أوفتسايشنن', arabic: 'يسجّل/يرسم', conj: { ich: 'zeichne auf', du: 'zeichnest auf', 'er/sie/es': 'zeichnet auf', 'wir/sie/Sie': 'zeichnen auf', ihr: 'zeichnet auf' } },
  { id: 499, german: 'auswerten', pron: 'أوسفيرتن', arabic: 'يحلّل/يقيّم النتائج', conj: { ich: 'werte aus', du: 'wertest aus', 'er/sie/es': 'wertet aus', 'wir/sie/Sie': 'werten aus', ihr: 'wertet aus' } },
  { id: 500, german: 'beitreten', pron: 'بايتريتن', arabic: 'ينضم إلى (جمعية أو فريق)', conj: { ich: 'trete bei', du: 'trittst bei', 'er/sie/es': 'tritt bei', 'wir/sie/Sie': 'treten bei', ihr: 'tretet bei' } },
  { id: 501, german: 'beantragen', pron: 'بئانتراغن', arabic: 'يتقدم بطلب رسمي', conj: { ich: 'beantrage', du: 'beantragst', 'er/sie/es': 'beantragt', 'wir/sie/Sie': 'beantragen', ihr: 'beantragt' } },
  { id: 502, german: 'beantworten', pron: 'بئآنتفورتن', arabic: 'يجيب على (سؤال/رسالة)', conj: { ich: 'beantworte', du: 'beantwortest', 'er/sie/es': 'beantwortet', 'wir/sie/Sie': 'beantworten', ihr: 'beantwortet' } },
  { id: 503, german: 'bedienen', pron: 'بدينن', arabic: 'يخدم زبوناً/يشغّل آلة', conj: { ich: 'bediene', du: 'bedienst', 'er/sie/es': 'bedient', 'wir/sie/Sie': 'bedienen', ihr: 'bedient' } },
  { id: 504, german: 'befragen', pron: 'بفراغن', arabic: 'يستجوب/يسأل عدة أشخاص', conj: { ich: 'befrage', du: 'befragst', 'er/sie/es': 'befragt', 'wir/sie/Sie': 'befragen', ihr: 'befragt' } },
  { id: 505, german: 'begegnen', pron: 'بغيغنن', arabic: 'يصادف/يلتقي بـ', conj: { ich: 'begegne', du: 'begegnest', 'er/sie/es': 'begegnet', 'wir/sie/Sie': 'begegnen', ihr: 'begegnet' } },
  { id: 506, german: 'begleiten', pron: 'بغلايتن', arabic: 'يرافق/يصحب', conj: { ich: 'begleite', du: 'begleitest', 'er/sie/es': 'begleitet', 'wir/sie/Sie': 'begleiten', ihr: 'begleitet' } },
  { id: 507, german: 'begründen', pron: 'بغريوندن', arabic: 'يبرّر/يعلّل', conj: { ich: 'begründe', du: 'begründest', 'er/sie/es': 'begründet', 'wir/sie/Sie': 'begründen', ihr: 'begründet' } },
  { id: 508, german: 'behaupten', pron: 'بهاوبتن', arabic: 'يدّعي/يجزم', conj: { ich: 'behaupte', du: 'behauptest', 'er/sie/es': 'behauptet', 'wir/sie/Sie': 'behaupten', ihr: 'behauptet' } },
  { id: 509, german: 'belegen', pron: 'بليغن', arabic: 'يثبت بدليل/يلتحق بدورة', conj: { ich: 'belege', du: 'belegst', 'er/sie/es': 'belegt', 'wir/sie/Sie': 'belegen', ihr: 'belegt' } },
  { id: 510, german: 'belohnen', pron: 'بلونن', arabic: 'يكافئ', conj: { ich: 'belohne', du: 'belohnst', 'er/sie/es': 'belohnt', 'wir/sie/Sie': 'belohnen', ihr: 'belohnt' } },
  { id: 511, german: 'benennen', pron: 'بنينن', arabic: 'يسمّي/يعيّن', conj: { ich: 'benenne', du: 'benennst', 'er/sie/es': 'benennt', 'wir/sie/Sie': 'benennen', ihr: 'benennt' } },
  { id: 512, german: 'beruhigen', pron: 'بروهيغن', arabic: 'يهدّئ/يطمئن', conj: { ich: 'beruhige', du: 'beruhigst', 'er/sie/es': 'beruhigt', 'wir/sie/Sie': 'beruhigen', ihr: 'beruhigt' } },
  { id: 513, german: 'besorgen', pron: 'بزورغن', arabic: 'يدبّر/يجلب/يقتني', conj: { ich: 'besorge', du: 'besorgst', 'er/sie/es': 'besorgt', 'wir/sie/Sie': 'besorgen', ihr: 'besorgt' } },
  // { id: 514, german: 'bestellen', pron: 'بشتيلن', arabic: 'يطلب خدمة أو منتجاً', conj: { ich: 'bestelle', du: 'bestellst', 'er/sie/es': 'bestellt', 'wir/sie/Sie': 'bestellen', ihr: 'bestellt' } },
  { id: 515, german: 'bewahren', pron: 'بفارن', arabic: 'يحفظ/يصون', conj: { ich: 'bewahre', du: 'bewahrst', 'er/sie/es': 'bewahrt', 'wir/sie/Sie': 'bewahren', ihr: 'bewahrt' } },
  { id: 516, german: 'bewerten', pron: 'بفيرتن', arabic: 'يقيّم/يقدّر', conj: { ich: 'bewerte', du: 'bewertest', 'er/sie/es': 'bewertet', 'wir/sie/Sie': 'bewerten', ihr: 'bewertet' } },
  { id: 517, german: 'bewohnen', pron: 'بفونن', arabic: 'يسكن في (منزل أو مدينة)', conj: { ich: 'bewohne', du: 'bewohnst', 'er/sie/es': 'bewohnt', 'wir/sie/Sie': 'bewohnen', ihr: 'bewohnt' } },
  // { id: 518, german: 'beziehen', pron: 'بتسيهن', arabic: 'يستلم/يستمد', conj: { ich: 'beziehe', du: 'beziehst', 'er/sie/es': 'bezieht', 'wir/sie/Sie': 'beziehen', ihr: 'bezieht' } },
  { id: 519, german: 'blättern', pron: 'بليترن', arabic: 'يتصفح أوراق كتاب', conj: { ich: 'blättere', du: 'blätterst', 'er/sie/es': 'blättert', 'wir/sie/Sie': 'blättern', ihr: 'blättert' } },
  { id: 520, german: 'blicken', pron: 'بليكن', arabic: 'ينظر/يطلّ', conj: { ich: 'blicke', du: 'blickst', 'er/sie/es': 'blickt', 'wir/sie/Sie': 'blicken', ihr: 'blickt' } }
,
  // أفعال إضافية شائعة ومهمة (521 - 590)
  { id: 521, german: 'blühen', pron: 'بلووهن', arabic: 'يزهر/ينتعش', conj: { ich: 'blühe', du: 'blühst', 'er/sie/es': 'blüht', 'wir/sie/Sie': 'blühen', ihr: 'blüht' } },
  { id: 522, german: 'bohren', pron: 'بورن', arabic: 'يثقب/يحفر', conj: { ich: 'bohre', du: 'bohrst', 'er/sie/es': 'bohrt', 'wir/sie/Sie': 'bohren', ihr: 'bohrt' } },
  // { id: 523, german: 'braten', pron: 'براتن', arabic: 'يشوي/يقلي في مقلاة', conj: { ich: 'brate', du: 'brätst', 'er/sie/es': 'brät', 'wir/sie/Sie': 'braten', ihr: 'bratet' } },
  // { id: 524, german: 'brauchen', pron: 'براوخن', arabic: 'يحتاج إلى', conj: { ich: 'brauche', du: 'brauchst', 'er/sie/es': 'braucht', 'wir/sie/Sie': 'brauchen', ihr: 'braucht' } },
  // { id: 525, german: 'bremsen', pron: 'بريمسن', arabic: 'يبطئ/يستخدم الفرامل', conj: { ich: 'bremse', du: 'bremst', 'er/sie/es': 'bremst', 'wir/sie/Sie': 'bremsen', ihr: 'bremst' } },
  { id: 526, german: 'brüllen', pron: 'بريولن', arabic: 'يزأر/يصرخ بصوت عالٍ', conj: { ich: 'brülle', du: 'brüllst', 'er/sie/es': 'brüllt', 'wir/sie/Sie': 'brüllen', ihr: 'brüllt' } },
  { id: 527, german: 'buchen', pron: 'بوخن', arabic: 'يحجز (تذكرة أو غرفة)', conj: { ich: 'buche', du: 'buchst', 'er/sie/es': 'bucht', 'wir/sie/Sie': 'buchen', ihr: 'bucht' } },
  { id: 528, german: 'decken', pron: 'ديكن', arabic: 'يغطّي/يجهّز المائدة', conj: { ich: 'decke', du: 'deckst', 'er/sie/es': 'deckt', 'wir/sie/Sie': 'decken', ihr: 'deckt' } },
  { id: 529, german: 'dehnen', pron: 'دينن', arabic: 'يمدّد/يتمدد', conj: { ich: 'dehne', du: 'dehnst', 'er/sie/es': 'dehnt', 'wir/sie/Sie': 'dehnen', ihr: 'dehnt' } },
  { id: 530, german: 'distanzieren', pron: 'ديستانتسيرن', arabic: 'ينأى بنفسه/يبتعد عن', conj: { ich: 'distanziere', du: 'distanzierst', 'er/sie/es': 'distanziert', 'wir/sie/Sie': 'distanzieren', ihr: 'distanziert' } },
  { id: 531, german: 'donnern', pron: 'دونرن', arabic: 'يرعد/يصدر صوتاً مدوياً', conj: { ich: 'donnere', du: 'donnerst', 'er/sie/es': 'donnert', 'wir/sie/Sie': 'donnern', ihr: 'donnert' } },
  { id: 532, german: 'duzen', pron: 'دوتسن', arabic: 'يخاطب بصيغة du غير الرسمية', conj: { ich: 'duze', du: 'duzt', 'er/sie/es': 'duzt', 'wir/sie/Sie': 'duzen', ihr: 'duzt' } },
  { id: 533, german: 'siezen', pron: 'زيتسن', arabic: 'يخاطب بصيغة Sie الرسمية', conj: { ich: 'sieze', du: 'siezt', 'er/sie/es': 'siezt', 'wir/sie/Sie': 'siezen', ihr: 'siezt' } },
  { id: 534, german: 'einatmen', pron: 'آينآتمن', arabic: 'يستنشق/يأخذ شهيقاً', conj: { ich: 'atme ein', du: 'atmest ein', 'er/sie/es': 'atmet ein', 'wir/sie/Sie': 'atmen ein', ihr: 'atmet ein' } },
  { id: 535, german: 'ausatmen', pron: 'أوسآتمن', arabic: 'يزفر/يخرج النفس', conj: { ich: 'atme aus', du: 'atmest aus', 'er/sie/es': 'atmet aus', 'wir/sie/Sie': 'atmen aus', ihr: 'atmet aus' } },
  { id: 536, german: 'einbrechen', pron: 'آينبريشن', arabic: 'يقتحم/ينهار فجأة', conj: { ich: 'breche ein', du: 'brichst ein', 'er/sie/es': 'bricht ein', 'wir/sie/Sie': 'brechen ein', ihr: 'brecht ein' } },
  { id: 537, german: 'einhalten', pron: 'آينهالتن', arabic: 'يلتزم بـ (موعد أو قاعدة)', conj: { ich: 'halte ein', du: 'hältst ein', 'er/sie/es': 'hält ein', 'wir/sie/Sie': 'halten ein', ihr: 'haltet ein' } },
  { id: 538, german: 'einlegen', pron: 'آينليغن', arabic: 'يضع بداخل/يأخذ إجازة', conj: { ich: 'lege ein', du: 'legst ein', 'er/sie/es': 'legt ein', 'wir/sie/Sie': 'legen ein', ihr: 'legt ein' } },
  { id: 539, german: 'einreichen', pron: 'آينرايشن', arabic: 'يقدّم رسمياً (طلب أو وثيقة)', conj: { ich: 'reiche ein', du: 'reichst ein', 'er/sie/es': 'reicht ein', 'wir/sie/Sie': 'reichen ein', ihr: 'reicht ein' } },
  { id: 540, german: 'einschätzen', pron: 'آينشيتسن', arabic: 'يقدّر/يقيّم موقفاً أو شخصاً', conj: { ich: 'schätze ein', du: 'schätzt ein', 'er/sie/es': 'schätzt ein', 'wir/sie/Sie': 'schätzen ein', ihr: 'schätzt ein' } },
  { id: 541, german: 'einsetzen', pron: 'آينزيتسن', arabic: 'يستخدم/يضع في مكانه/يبدأ', conj: { ich: 'setze ein', du: 'setzt ein', 'er/sie/es': 'setzt ein', 'wir/sie/Sie': 'setzen ein', ihr: 'setzt ein' } },
  { id: 542, german: 'einstellen', pron: 'آينشتيلن', arabic: 'يضبط إعدادات/يوظّف/يوقف', conj: { ich: 'stelle ein', du: 'stellst ein', 'er/sie/es': 'stellt ein', 'wir/sie/Sie': 'stellen ein', ihr: 'stellt ein' } },
  { id: 543, german: 'eintragen', pron: 'آينتراغن', arabic: 'يسجّل/يدوّن اسماً أو بيانات', conj: { ich: 'trage ein', du: 'trägst ein', 'er/sie/es': 'trägt ein', 'wir/sie/Sie': 'tragen ein', ihr: 'tragt ein' } },
  { id: 544, german: 'einwandern', pron: 'آينفاندرن', arabic: 'يهاجر إلى بلد', conj: { ich: 'wandere ein', du: 'wanderst ein', 'er/sie/es': 'wandert ein', 'wir/sie/Sie': 'wandern ein', ihr: 'wandert ein' } },
  { id: 545, german: 'auswandern', pron: 'أوسفاندرن', arabic: 'يهاجر من بلده', conj: { ich: 'wandere aus', du: 'wanderst aus', 'er/sie/es': 'wandert aus', 'wir/sie/Sie': 'wandern aus', ihr: 'wandert aus' } },
  { id: 546, german: 'einwerfen', pron: 'آينفيرفن', arabic: 'يلقي بداخل/يعلّق أثناء كلام', conj: { ich: 'werfe ein', du: 'wirfst ein', 'er/sie/es': 'wirft ein', 'wir/sie/Sie': 'werfen ein', ihr: 'werft ein' } },
  { id: 547, german: 'empfinden', pron: 'إمپفيندن', arabic: 'يشعر بـ/يحسّ', conj: { ich: 'empfinde', du: 'empfindest', 'er/sie/es': 'empfindet', 'wir/sie/Sie': 'empfinden', ihr: 'empfindet' } },
  { id: 548, german: 'entbinden', pron: 'إنتبيندن', arabic: 'يعفي من/تلد (في الطب)', conj: { ich: 'entbinde', du: 'entbindest', 'er/sie/es': 'entbindet', 'wir/sie/Sie': 'entbinden', ihr: 'entbindet' } },
  { id: 549, german: 'entkommen', pron: 'إنتكومن', arabic: 'يهرب/ينجو من مأزق', conj: { ich: 'entkomme', du: 'entkommst', 'er/sie/es': 'entkommt', 'wir/sie/Sie': 'entkommen', ihr: 'entkommt' } },
  { id: 550, german: 'entladen', pron: 'إنتلادن', arabic: 'يفرّغ حمولة/يفرّغ بطارية', conj: { ich: 'entlade', du: 'entlädst', 'er/sie/es': 'entlädt', 'wir/sie/Sie': 'entladen', ihr: 'entladet' } },
  { id: 551, german: 'entlasten', pron: 'إنتلاستن', arabic: 'يخفف العبء عن', conj: { ich: 'entlaste', du: 'entlastest', 'er/sie/es': 'entlastet', 'wir/sie/Sie': 'entlasten', ihr: 'entlastet' } },
  { id: 552, german: 'entnehmen', pron: 'إنتنيمن', arabic: 'يستخرج/يأخذ عينة أو معلومة', conj: { ich: 'entnehme', du: 'entnimmst', 'er/sie/es': 'entnimmt', 'wir/sie/Sie': 'entnehmen', ihr: 'entnehmt' } },
  { id: 553, german: 'entsprechen', pron: 'إنتشپريشن', arabic: 'يطابق/يتوافق مع', conj: { ich: 'entspreche', du: 'entsprichst', 'er/sie/es': 'entspricht', 'wir/sie/Sie': 'entsprechen', ihr: 'entsprecht' } },
  { id: 554, german: 'entweder', pron: 'إنتفيدر', arabic: 'يختار بين أمرين (سياق)', conj: { ich: 'wähle aus', du: 'wählst aus', 'er/sie/es': 'wählt aus', 'wir/sie/Sie': 'wählen aus', ihr: 'wählt aus' } },
  { id: 555, german: 'erfordern', pron: 'إرفوردن', arabic: 'يتطلب/يستدعي', conj: { ich: 'erfordere', du: 'erforderst', 'er/sie/es': 'erfordert', 'wir/sie/Sie': 'erfordern', ihr: 'erfordert' } },
  // { id: 556, german: 'ergänzen', pron: 'إرغينتسن', arabic: 'يكمّل/يضيف تفاصيل', conj: { ich: 'ergänze', du: 'ergänzt', 'er/sie/es': 'ergänzt', 'wir/sie/Sie': 'ergänzen', ihr: 'ergänzt' } },
  { id: 557, german: 'erholen', pron: 'إرهولن', arabic: 'يستعيد نشاطه/يتعافى', conj: { ich: 'erhole', du: 'erholst', 'er/sie/es': 'erholt', 'wir/sie/Sie': 'erholen', ihr: 'erholt' } },
  { id: 558, german: 'erleben', pron: 'إرليبن', arabic: 'يعيش تجربة/يمر بـ', conj: { ich: 'erlebe', du: 'erlebst', 'er/sie/es': 'erlebt', 'wir/sie/Sie': 'erleben', ihr: 'erlebt' } },
  { id: 559, german: 'erleichtern', pron: 'إرلايشترن', arabic: 'يسهّل/يخفف', conj: { ich: 'erleichtere', du: 'erleichterst', 'er/sie/es': 'erleichtert', 'wir/sie/Sie': 'erleichtern', ihr: 'erleichtert' } },
  { id: 560, german: 'ermöglichen', pron: 'إرمووغليشن', arabic: 'يجعل ممكناً/يتيح', conj: { ich: 'ermögliche', du: 'ermöglichst', 'er/sie/es': 'ermöglicht', 'wir/sie/Sie': 'ermöglichen', ihr: 'ermöglicht' } },
  { id: 561, german: 'ermutigen', pron: 'إرموتيغن', arabic: 'يشجّع/يحفّز', conj: { ich: 'ermutige', du: 'ermutigst', 'er/sie/es': 'ermutigt', 'wir/sie/Sie': 'ermutigen', ihr: 'ermutigt' } },
  { id: 562, german: 'ernähren', pron: 'إرنيرن', arabic: 'يغذّي/يعيل', conj: { ich: 'ernähre', du: 'ernährst', 'er/sie/es': 'ernährt', 'wir/sie/Sie': 'ernähren', ihr: 'ernährt' } },
  { id: 563, german: 'eröffnen', pron: 'إرووفنن', arabic: 'يفتتح (مشروعاً أو حساباً)', conj: { ich: 'eröffne', du: 'eröffnest', 'er/sie/es': 'eröffnet', 'wir/sie/Sie': 'eröffnen', ihr: 'eröffnet' } },
  { id: 564, german: 'ersparen', pron: 'إرشبارن', arabic: 'يوفّر عليه (جهداً أو مالاً)', conj: { ich: 'erspare', du: 'ersparst', 'er/sie/es': 'erspart', 'wir/sie/Sie': 'ersparen', ihr: 'erspart' } },
  { id: 565, german: 'erstaunen', pron: 'إرشتاونن', arabic: 'يدهش/يتعجب', conj: { ich: 'erstaune', du: 'erstaunst', 'er/sie/es': 'erstaunt', 'wir/sie/Sie': 'erstaunen', ihr: 'erstaunt' } },
  { id: 566, german: 'erstrecken', pron: 'إرشتريكن', arabic: 'يمتدّ', conj: { ich: 'erstrecke', du: 'erstreckst', 'er/sie/es': 'erstreckt', 'wir/sie/Sie': 'erstrecken', ihr: 'erstreckt' } },
  { id: 567, german: 'ertappen', pron: 'إرتابن', arabic: 'يضبط متلبساً', conj: { ich: 'ertappe', du: 'ertappst', 'er/sie/es': 'ertappt', 'wir/sie/Sie': 'ertappen', ihr: 'ertappt' } },
  { id: 568, german: 'ertragen', pron: 'إرتراغن', arabic: 'يتحمّل/يطيق', conj: { ich: 'ertrage', du: 'erträgst', 'er/sie/es': 'erträgt', 'wir/sie/Sie': 'ertragen', ihr: 'ertragt' } },
  { id: 569, german: 'erwähnen', pron: 'إرفينن', arabic: 'يذكر/يشير إلى', conj: { ich: 'erwähne', du: 'erwähnst', 'er/sie/es': 'erwähnt', 'wir/sie/Sie': 'erwähnen', ihr: 'erwähnt' } },
  { id: 570, german: 'erwerben', pron: 'إرفيربن', arabic: 'يكتسب/يقتني', conj: { ich: 'erwerbe', du: 'erwirbst', 'er/sie/es': 'erwirbt', 'wir/sie/Sie': 'erwerben', ihr: 'erwerbt' } },
  { id: 571, german: 'erwidern', pron: 'إرفيدرن', arabic: 'يردّ على قول', conj: { ich: 'erwidere', du: 'erwiderst', 'er/sie/es': 'erwidert', 'wir/sie/Sie': 'erwidern', ihr: 'erwidert' } },
  { id: 572, german: 'erziehen', pron: 'إرتسيهن', arabic: 'يربّي/ينشّئ', conj: { ich: 'erziehe', du: 'erziehst', 'er/sie/es': 'erzieht', 'wir/sie/Sie': 'erziehen', ihr: 'erzieht' } },
  { id: 573, german: 'falten', pron: 'فالتن', arabic: 'يطوي (ورقة أو ملابس)', conj: { ich: 'falte', du: 'faltest', 'er/sie/es': 'faltet', 'wir/sie/Sie': 'falten', ihr: 'faltet' } },
  { id: 574, german: 'färben', pron: 'فيربن', arabic: 'يصبغ/يلوّن', conj: { ich: 'färbe', du: 'färbst', 'er/sie/es': 'färbt', 'wir/sie/Sie': 'färben', ihr: 'färbt' } },
  { id: 575, german: 'fassen', pron: 'فاسن', arabic: 'يمسك/يستوعب/يصيغ', conj: { ich: 'fasse', du: 'fasst', 'er/sie/es': 'fasst', 'wir/sie/Sie': 'fassen', ihr: 'fasst' } },
  { id: 576, german: 'festlegen', pron: 'فيستليغن', arabic: 'يحدّد/يثبّت (موعداً أو قاعدة)', conj: { ich: 'lege fest', du: 'legst fest', 'er/sie/es': 'legt fest', 'wir/sie/Sie': 'legen fest', ihr: 'legt fest' } },
  { id: 577, german: 'filmen', pron: 'فيلمن', arabic: 'يصوّر فيديو أو فيلماً', conj: { ich: 'filme', du: 'filmst', 'er/sie/es': 'filmt', 'wir/sie/Sie': 'filmen', ihr: 'filmt' } },
  { id: 578, german: 'flattern', pron: 'فلاترن', arabic: 'يرفرف/يخفق', conj: { ich: 'flattere', du: 'flatterst', 'er/sie/es': 'flattert', 'wir/sie/Sie': 'flattern', ihr: 'flattert' } },
  { id: 579, german: 'flüstern', pron: 'فليوسترن', arabic: 'يهمس', conj: { ich: 'flüstere', du: 'flüsterst', 'er/sie/es': 'flüstert', 'wir/sie/Sie': 'flüstern', ihr: 'flüstert' } },
  // { id: 580, german: 'fördern', pron: 'فووردرن', arabic: 'يدعم/ينمّي', conj: { ich: 'fördere', du: 'förderst', 'er/sie/es': 'fördert', 'wir/sie/Sie': 'fördern', ihr: 'fördert' } },
  { id: 581, german: 'formen', pron: 'فورمن', arabic: 'يشكّل/يصوغ', conj: { ich: 'forme', du: 'formst', 'er/sie/es': 'formt', 'wir/sie/Sie': 'formen', ihr: 'formt' } },
  { id: 582, german: 'forschen', pron: 'فورشن', arabic: 'يبحث علمياً/يستقصي', conj: { ich: 'forsche', du: 'forscht', 'er/sie/es': 'forscht', 'wir/sie/Sie': 'forschen', ihr: 'forscht' } },
  { id: 583, german: 'fortsetzen', pron: 'فورتزيتسن', arabic: 'يواصل/يستمر في', conj: { ich: 'setze fort', du: 'setzt fort', 'er/sie/es': 'setzt fort', 'wir/sie/Sie': 'setzen fort', ihr: 'setzt fort' } },
  { id: 584, german: 'fotografieren', pron: 'فوتوغرافيرن', arabic: 'يلتقط صوراً فوتوغرافية', conj: { ich: 'fotografiere', du: 'fotografierst', 'er/sie/es': 'fotografiert', 'wir/sie/Sie': 'fotografieren', ihr: 'fotografiert' } },
  { id: 585, german: 'frühstücken', pron: 'فريوشتيوكن', arabic: 'يتناول الفطور', conj: { ich: 'frühstücke', du: 'frühstückst', 'er/sie/es': 'frühstückt', 'wir/sie/Sie': 'frühstücken', ihr: 'frühstückt' } },
  { id: 586, german: 'fügen', pron: 'فيوغن', arabic: 'يضيف/يضمّ', conj: { ich: 'füge', du: 'fügst', 'er/sie/es': 'fügt', 'wir/sie/Sie': 'fügen', ihr: 'fügt' } },
  { id: 587, german: 'führen', pron: 'فيورن', arabic: 'يقود/يدير/يؤدي إلى', conj: { ich: 'führe', du: 'führst', 'er/sie/es': 'führt', 'wir/sie/Sie': 'führen', ihr: 'führt' } },
  { id: 588, german: 'gähnen', pron: 'غينن', arabic: 'يتثاءب', conj: { ich: 'gähne', du: 'gähnst', 'er/sie/es': 'gähnt', 'wir/sie/Sie': 'gähnen', ihr: 'gähnt' } },
  { id: 589, german: 'garantieren', pron: 'غارانتيرن', arabic: 'يضمن', conj: { ich: 'garantiere', du: 'garantierst', 'er/sie/es': 'garantiert', 'wir/sie/Sie': 'garantieren', ihr: 'garantiert' } },
  // { id: 590, german: 'geben', pron: 'غيبن', arabic: 'يوجد (es gibt)', conj: { ich: 'gebe', du: 'gibst', 'er/sie/es': 'gibt', 'wir/sie/Sie': 'geben', ihr: 'gebt' } }

,
// أفعال إضافية شائعة ومهمة (591 - 660)
  { id: 591, german: 'gefallen', pron: 'غيفالن', arabic: 'يعجب (لشخص)', conj: { ich: 'gefalle', du: 'gefällst', 'er/sie/es': 'gefällt', 'wir/sie/Sie': 'gefallen', ihr: 'gefallt' } },
  // { id: 592, german: 'gehen', pron: 'غيهن', arabic: 'يسير على ما يرام/يمضي', conj: { ich: 'gehe', du: 'gehst', 'er/sie/es': 'geht', 'wir/sie/Sie': 'gehen', ihr: 'geht' } },
  { id: 593, german: 'genehmigen', pron: 'غنييميغن', arabic: 'يوافق رسمياً/يجيز', conj: { ich: 'genehmige', du: 'genehmigst', 'er/sie/es': 'genehmigt', 'wir/sie/Sie': 'genehmigen', ihr: 'genehmigt' } },
  { id: 594, german: 'geraten', pron: 'غيراتن', arabic: 'يقع في مأزق أو مكان', conj: { ich: 'gerate', du: 'gerätst', 'er/sie/es': 'gerät', 'wir/sie/Sie': 'geraten', ihr: 'geratet' } },
  { id: 595, german: 'gestalten', pron: 'غشتالتن', arabic: 'يصمّم/يشكّل', conj: { ich: 'gestalte', du: 'gestaltest', 'er/sie/es': 'gestaltet', 'wir/sie/Sie': 'gestalten', ihr: 'gestaltet' } },
  // { id: 596, german: 'gewöhnen', pron: 'غفوونن', arabic: 'يعتاد على', conj: { ich: 'gewöhne', du: 'gewöhnst', 'er/sie/es': 'gewöhnt', 'wir/sie/Sie': 'gewöhnen', ihr: 'gewöhnt' } },
  { id: 597, german: 'glänzen', pron: 'غلينتسن', arabic: 'يلمع/يتألّق', conj: { ich: 'glänze', du: 'glänzt', 'er/sie/es': 'glänzt', 'wir/sie/Sie': 'glänzen', ihr: 'glänzt' } },
  { id: 598, german: 'gleichen', pron: 'غلايشن', arabic: 'يشبه/يتساوى مع', conj: { ich: 'gleiche', du: 'gleichst', 'er/sie/es': 'gleicht', 'wir/sie/Sie': 'gleichen', ihr: 'gleicht' } },
  { id: 599, german: 'gleiten', pron: 'غلايتن', arabic: 'ينزلق بسلاسة', conj: { ich: 'gleite', du: 'gleitest', 'er/sie/es': 'gleitet', 'wir/sie/Sie': 'gleiten', ihr: 'gleitet' } },
  { id: 600, german: 'graben', pron: 'غرابن', arabic: 'يحفر', conj: { ich: 'grabe', du: 'gräbst', 'er/sie/es': 'gräbt', 'wir/sie/Sie': 'graben', ihr: 'grabt' } },
  { id: 601, german: 'gratulieren', pron: 'غراتوليرن', arabic: 'يهنّئ', conj: { ich: 'gratuliere', du: 'gratulierst', 'er/sie/es': 'gratuliert', 'wir/sie/Sie': 'gratulieren', ihr: 'gratuliert' } },
  { id: 602, german: 'greifen', pron: 'غرايفن', arabic: 'يمسك/يلتقط/يتدخل', conj: { ich: 'greife', du: 'greifst', 'er/sie/es': 'greift', 'wir/sie/Sie': 'greifen', ihr: 'greift' } },
  { id: 603, german: 'gründen', pron: 'غريوندن', arabic: 'يؤسّس/ينشئ', conj: { ich: 'gründe', du: 'gründest', 'er/sie/es': 'gründet', 'wir/sie/Sie': 'gründen', ihr: 'gründet' } },
  // { id: 604, german: 'haben', pron: 'هابن', arabic: 'يمتلك/لديه', conj: { ich: 'habe', du: 'hast', 'er/sie/es': 'hat', 'wir/sie/Sie': 'haben', ihr: 'habt' } },
  { id: 605, german: 'haften', pron: 'هافتن', arabic: 'يكون مسؤولاً قانونياً عن', conj: { ich: 'hafte', du: 'haftest', 'er/sie/es': 'haftet', 'wir/sie/Sie': 'haften', ihr: 'haftet' } },
  // { id: 606, german: 'halten', pron: 'هالتن', arabic: 'يحافظ على/يلتزم بـ', conj: { ich: 'halte', du: 'hältst', 'er/sie/es': 'hält', 'wir/sie/Sie': 'halten', ihr: 'haltet' } },
  // { id: 607, german: 'handeln', pron: 'هاندلن', arabic: 'يتصرف/يتداول', conj: { ich: 'handle', du: 'handelst', 'er/sie/es': 'handelt', 'wir/sie/Sie': 'handeln', ihr: 'handelt' } },
  // { id: 608, german: 'hassen', pron: 'هاسن', arabic: 'يبغض/يكره بشدة', conj: { ich: 'hasse', du: 'hasst', 'er/sie/es': 'hasst', 'wir/sie/Sie': 'hassen', ihr: 'hasst' } },
  { id: 609, german: 'heben', pron: 'هيبن', arabic: 'يرفع للأعلى', conj: { ich: 'hebe', du: 'hebst', 'er/sie/es': 'hebt', 'wir/sie/Sie': 'heben', ihr: 'hebt' } },
  // { id: 610, german: 'heilen', pron: 'هايلن', arabic: 'يشفي/يُعالج', conj: { ich: 'heile', du: 'heilst', 'er/sie/es': 'heilt', 'wir/sie/Sie': 'heilen', ihr: 'heilt' } },
  // { id: 611, german: 'heiraten', pron: 'هاياراتن', arabic: 'يتزوج', conj: { ich: 'heirate', du: 'heiratest', 'er/sie/es': 'heiratet', 'wir/sie/Sie': 'heiraten', ihr: 'heiratet' } },
  { id: 612, german: 'heizen', pron: 'هايتسن', arabic: 'يدفّئ/يشغّل التدفئة', conj: { ich: 'heize', du: 'heizst', 'er/sie/es': 'heizt', 'wir/sie/Sie': 'heizen', ihr: 'heizt' } },
  { id: 613, german: 'herausfinden', pron: 'هيراوسفيندن', arabic: 'يكتشف/يتوصل إلى حقيقة', conj: { ich: 'finde heraus', du: 'findest heraus', 'er/sie/es': 'findet heraus', 'wir/sie/Sie': 'finden heraus', ihr: 'findet heraus' } },
  { id: 614, german: 'hindern', pron: 'هيندرن', arabic: 'يعيق/يمنع', conj: { ich: 'hindere', du: 'hinderst', 'er/sie/es': 'hindert', 'wir/sie/Sie': 'hindern', ihr: 'hindert' } },
  // { id: 615, german: 'hinzufügen', pron: 'هينتسوفيوغن', arabic: 'يضيف إلى نص أو قائمة', conj: { ich: 'füge hinzu', du: 'fügst hinzu', 'er/sie/es': 'fügt hinzu', 'wir/sie/Sie': 'fügen hinzu', ihr: 'fügt hinzu' } },
  { id: 616, german: 'hupen', pron: 'هوبن', arabic: 'يزمّر/يطلق بوق السيارة', conj: { ich: 'hupe', du: 'hupst', 'er/sie/es': 'hupt', 'wir/sie/Sie': 'hupen', ihr: 'hupt' } },
  { id: 617, german: 'ignorieren', pron: 'إغنوريرن', arabic: 'يتجاهل', conj: { ich: 'ignoriere', du: 'ignorierst', 'er/sie/es': 'ignoriert', 'wir/sie/Sie': 'ignorieren', ihr: 'ignoriert' } },
  { id: 618, german: 'investieren', pron: 'إنفيستيرن', arabic: 'يستثمر', conj: { ich: 'investiere', du: 'investierst', 'er/sie/es': 'investiert', 'wir/sie/Sie': 'investieren', ihr: 'investiert' } },
  { id: 619, german: 'irren', pron: 'إيرن', arabic: 'يخطئ/يضل الطريق', conj: { ich: 'irre', du: 'irrst', 'er/sie/es': 'irrt', 'wir/sie/Sie': 'irren', ihr: 'irrt' } },
  { id: 620, german: 'jagen', pron: 'ياغن', arabic: 'يصطاد/يطارد', conj: { ich: 'jage', du: 'jagst', 'er/sie/es': 'jagt', 'wir/sie/Sie': 'jagen', ihr: 'jagt' } },
  { id: 621, german: 'jubeln', pron: 'يوبلن', arabic: 'يهتف فرحاً', conj: { ich: 'juble', du: 'jubelst', 'er/sie/es': 'jubelt', 'wir/sie/Sie': 'jubeln', ihr: 'jubelt' } },
  { id: 622, german: 'kämpfen', pron: 'كيمفن', arabic: 'يقاتل/يكافح/يناضل', conj: { ich: 'kämpfe', du: 'kämpfst', 'er/sie/es': 'kämpft', 'wir/sie/Sie': 'kämpfen', ihr: 'kämpft' } },
  { id: 623, german: 'kauen', pron: 'كاون', arabic: 'يمضغ', conj: { ich: 'kaue', du: 'kaust', 'er/sie/es': 'kaut', 'wir/sie/Sie': 'kauen', ihr: 'kaut' } },
  // { id: 624, german: 'klingen', pron: 'كلينغن', arabic: 'يبدو/يرنّ', conj: { ich: 'klinge', du: 'klingst', 'er/sie/es': 'klingt', 'wir/sie/Sie': 'klingen', ihr: 'klingt' } },
  { id: 625, german: 'knacken', pron: 'كناكن', arabic: 'يفرقع/يكسر قفلاً أو شيفرة', conj: { ich: 'knacke', du: 'knackst', 'er/sie/es': 'knackt', 'wir/sie/Sie': 'knacken', ihr: 'knackt' } },
  { id: 626, german: 'knien', pron: 'كنيين', arabic: 'يركع على ركبتيه', conj: { ich: 'knie', du: 'kniet', 'er/sie/es': 'kniet', 'wir/sie/Sie': 'knien', ihr: 'kniet' } },
  // { id: 627, german: 'kommen', pron: 'كومن', arabic: 'يصل/يأتي', conj: { ich: 'komme', du: 'kommst', 'er/sie/es': 'kommt', 'wir/sie/Sie': 'kommen', ihr: 'kommt' } },
  { id: 628, german: 'kombinieren', pron: 'كومبينيرن', arabic: 'يدمج/يجمع بين شيئين', conj: { ich: 'kombiniere', du: 'kombinierst', 'er/sie/es': 'kombiniert', 'wir/sie/Sie': 'kombinieren', ihr: 'kombiniert' } },
  { id: 629, german: 'kommunizieren', pron: 'كومونيتسيرن', arabic: 'يتواصل', conj: { ich: 'kommuniziere', du: 'kommunizierst', 'er/sie/es': 'kommuniziert', 'wir/sie/Sie': 'kommunizieren', ihr: 'kommuniziert' } },
  { id: 630, german: 'konzentrieren', pron: 'كونتسنتيرن', arabic: 'يركّز', conj: { ich: 'konzentriere', du: 'konzentrierst', 'er/sie/es': 'konzentriert', 'wir/sie/Sie': 'konzentrieren', ihr: 'konzentriert' } },
  { id: 631, german: 'kopieren', pron: 'كوپيرن', arabic: 'ينسخ', conj: { ich: 'kopiere', du: 'kopierst', 'er/sie/es': 'kopiert', 'wir/sie/Sie': 'kopieren', ihr: 'kopiert' } },
  { id: 632, german: 'kratzen', pron: 'كراتسن', arabic: 'يخدش/يحكّ', conj: { ich: 'kratze', du: 'kratzt', 'er/sie/es': 'kratzt', 'wir/sie/Sie': 'kratzen', ihr: 'kratzt' } },
  { id: 633, german: 'kreuzen', pron: 'كرويتسن', arabic: 'يتقاطع/يعبر', conj: { ich: 'kreuze', du: 'kreuzt', 'er/sie/es': 'kreuzt', 'wir/sie/Sie': 'kreuzen', ihr: 'kreuzt' } },
  { id: 634, german: 'kriechen', pron: 'كريشن', arabic: 'يزحف', conj: { ich: 'krieche', du: 'kriechst', 'er/sie/es': 'kriecht', 'wir/sie/Sie': 'kriechen', ihr: 'kriecht' } },
  { id: 635, german: 'kritisieren', pron: 'كريتيزيرن', arabic: 'ينتقد', conj: { ich: 'kritisiere', du: 'kritisierst', 'er/sie/es': 'kritisiert', 'wir/sie/Sie': 'kritisieren', ihr: 'kritisiert' } },
  { id: 636, german: 'küssen', pron: 'كيوسن', arabic: 'يقبّل', conj: { ich: 'küsse', du: 'küsst', 'er/sie/es': 'küsst', 'wir/sie/Sie': 'küssen', ihr: 'küsst' } },
  { id: 637, german: 'lächeln', pron: 'ليشلن', arabic: 'يبتسم', conj: { ich: 'lächle', du: 'lächelst', 'er/sie/es': 'lächelt', 'wir/sie/Sie': 'lächeln', ihr: 'lächelt' } },
  // { id: 638, german: 'laden', pron: 'لادن', arabic: 'يدعو/يشحن/يحمّل', conj: { ich: 'lade', du: 'lädst', 'er/sie/es': 'lädt', 'wir/sie/Sie': 'laden', ihr: 'ladet' } },
  { id: 639, german: 'lagern', pron: 'لاغيرن', arabic: 'يخزّن', conj: { ich: 'lagere', du: 'lagerst', 'er/sie/es': 'lagert', 'wir/sie/Sie': 'lagern', ihr: 'lagert' } },
  // { id: 640, german: 'landen', pron: 'لاندن', arabic: 'يهبط', conj: { ich: 'lande', du: 'landest', 'er/sie/es': 'landet', 'wir/sie/Sie': 'landen', ihr: 'landet' } },
  { id: 641, german: 'lärmen', pron: 'ليرمن', arabic: 'يُحدث ضجيجاً', conj: { ich: 'lärme', du: 'lärmst', 'er/sie/es': 'lärmt', 'wir/sie/Sie': 'lärmen', ihr: 'lärmt' } },
  // { id: 642, german: 'laufen', pron: 'لاوفن', arabic: 'يمشي/يركض/يعمل', conj: { ich: 'laufe', du: 'läufst', 'er/sie/es': 'läuft', 'wir/sie/Sie': 'laufen', ihr: 'lauft' } },
  { id: 643, german: 'lehren', pron: 'ليرن', arabic: 'يعلّم/يلقّن', conj: { ich: 'lehre', du: 'lehrst', 'er/sie/es': 'lehrt', 'wir/sie/Sie': 'lehren', ihr: 'lehrt' } },
  // { id: 644, german: 'leisten', pron: 'لايستن', arabic: 'ينجز/يقدّم', conj: { ich: 'leiste', du: 'leistest', 'er/sie/es': 'leistet', 'wir/sie/Sie': 'leisten', ihr: 'leistet' } },
  // { id: 645, german: 'leiten', pron: 'لايتن', arabic: 'يقود/يدير', conj: { ich: 'leite', du: 'leitest', 'er/sie/es': 'leitet', 'wir/sie/Sie': 'leiten', ihr: 'leitet' } },
  { id: 646, german: 'lenken', pron: 'لينكن', arabic: 'يوجّه/يقود مركبة', conj: { ich: 'lenke', du: 'lenkst', 'er/sie/es': 'lenkt', 'wir/sie/Sie': 'lenken', ihr: 'lenkt' } },
  // { id: 647, german: 'lernen', pron: 'ليرنن', arabic: 'يتعلم/يذاكر', conj: { ich: 'lerne', du: 'lernst', 'er/sie/es': 'lernt', 'wir/sie/Sie': 'lernen', ihr: 'lernt' } },
  { id: 648, german: 'liefern', pron: 'ليفرن', arabic: 'يوصّل/يسلّم بضاعة', conj: { ich: 'liefere', du: 'lieferst', 'er/sie/es': 'liefert', 'wir/sie/Sie': 'liefern', ihr: 'liefert' } },
  { id: 649, german: 'loben', pron: 'لوبن', arabic: 'يمدح/يثني على', conj: { ich: 'lobe', du: 'lobst', 'er/sie/es': 'lobt', 'wir/sie/Sie': 'loben', ihr: 'lobt' } },
  { id: 650, german: 'locken', pron: 'لوكن', arabic: 'يجذب/يغري', conj: { ich: 'locke', du: 'lockst', 'er/sie/es': 'lockt', 'wir/sie/Sie': 'locken', ihr: 'lockt' } },
  { id: 651, german: 'lüften', pron: 'ليوفتن', arabic: 'يهوّي المكان', conj: { ich: 'lüfte', du: 'lüftest', 'er/sie/es': 'lüftet', 'wir/sie/Sie': 'lüften', ihr: 'lüftet' } },
  { id: 652, german: 'mahnen', pron: 'مانن', arabic: 'ينبّه/يحذّر/يطالب بسداد', conj: { ich: 'mahne', du: 'mahnst', 'er/sie/es': 'mahnt', 'wir/sie/Sie': 'mahnen', ihr: 'mahnt' } },
  { id: 653, german: 'mangeln', pron: 'مانغلن', arabic: 'ينقص/يفتقر إلى', conj: { ich: 'mangle', du: 'mangelst', 'er/sie/es': 'mangelt', 'wir/sie/Sie': 'mangeln', ihr: 'mangelt' } },
  { id: 654, german: 'marschieren', pron: 'مارشيرن', arabic: 'يسير في مسيرة عسكرية أو احتجاجية', conj: { ich: 'marschiere', du: 'marschierst', 'er/sie/es': 'marschiert', 'wir/sie/Sie': 'marschieren', ihr: 'marschiert' } },
  { id: 655, german: 'meistern', pron: 'مايسترن', arabic: 'يتقن/يتغلب على صعوبة', conj: { ich: 'meistere', du: 'meisterst', 'er/sie/es': 'meistert', 'wir/sie/Sie': 'meistern', ihr: 'meistert' } },
  // { id: 656, german: 'melden', pron: 'ميلدن', arabic: 'يُبلغ/يخطر', conj: { ich: 'melde', du: 'meldest', 'er/sie/es': 'meldet', 'wir/sie/Sie': 'melden', ihr: 'meldet' } },
  // { id: 657, german: 'mieten', pron: 'ميتن', arabic: 'يستأجر', conj: { ich: 'miete', du: 'mietest', 'er/sie/es': 'mietet', 'wir/sie/Sie': 'mieten', ihr: 'mietet' } },
  { id: 658, german: 'mildern', pron: 'ميلدرن', arabic: 'يخفف من حدة', conj: { ich: 'mildere', du: 'milderst', 'er/sie/es': 'mildert', 'wir/sie/Sie': 'mildern', ihr: 'mildert' } },
  // { id: 659, german: 'mischen', pron: 'ميشن', arabic: 'يمزج/يخلط', conj: { ich: 'mische', du: 'mischst', 'er/sie/es': 'mischt', 'wir/sie/Sie': 'mischen', ihr: 'mischt' } },
  { id: 660, german: 'mitteilen', pron: 'ميتتايلن', arabic: 'يُبلغ/يخبر رسمياً', conj: { ich: 'teile mit', du: 'teilst mit', 'er/sie/es': 'teilt mit', 'wir/sie/Sie': 'teilen mit', ihr: 'teilt mit' } }
,
  // أفعال إضافية شائعة ومهمة (661 - 740)
  { id: 661, german: 'moderieren', pron: 'موديريرن', arabic: 'يقدّم برنامجاً أو يدير نقاشاً', conj: { ich: 'moderiere', du: 'moderierst', 'er/sie/es': 'moderiert', 'wir/sie/Sie': 'moderieren', ihr: 'moderiert' } },
  { id: 662, german: 'motivieren', pron: 'موتيفييرن', arabic: 'يحفّز/يشجّع', conj: { ich: 'motiviere', du: 'motivierst', 'er/sie/es': 'motiviert', 'wir/sie/Sie': 'motivieren', ihr: 'motiviert' } },
  { id: 663, german: 'nachgeben', pron: 'ناخغيبن', arabic: 'يتنازل/يرضخ/يستجيب', conj: { ich: 'gebe nach', du: 'gibst nach', 'er/sie/es': 'gibt nach', 'wir/sie/Sie': 'geben nach', ihr: 'gebt nach' } },
  { id: 664, german: 'nachholen', pron: 'ناخهولن', arabic: 'يعوّض ما فاته (درس أو عمل)', conj: { ich: 'hole nach', du: 'holst nach', 'er/sie/es': 'holt nach', 'wir/sie/Sie': 'holen nach', ihr: 'holt nach' } },
  { id: 665, german: 'nachsehen', pron: 'ناخزيحن', arabic: 'يتحقق من/يراجع', conj: { ich: 'sehe nach', du: 'siehst nach', 'er/sie/es': 'sieht nach', 'wir/sie/Sie': 'sehen nach', ihr: 'seht nach' } },
  { id: 666, german: 'nähen', pron: 'نين', arabic: 'يخيّط', conj: { ich: 'nähe', du: 'nähst', 'er/sie/es': 'näht', 'wir/sie/Sie': 'nähen', ihr: 'näht' } },
  { id: 667, german: 'neigen', pron: 'نايغن', arabic: 'يميل إلى', conj: { ich: 'neige', du: 'neigst', 'er/sie/es': 'neigt', 'wir/sie/Sie': 'neigen', ihr: 'neigt' } },
  { id: 668, german: 'nicken', pron: 'نيكن', arabic: 'يومئ برأسه موافقاً', conj: { ich: 'nicke', du: 'nickst', 'er/sie/es': 'nickt', 'wir/sie/Sie': 'nicken', ihr: 'nickt' } },
  // { id: 669, german: 'nutzen', pron: 'نوتسن', arabic: 'يستفيد/يستعمل', conj: { ich: 'nutze', du: 'nutzt', 'er/sie/es': 'nutzt', 'wir/sie/Sie': 'nutzen', ihr: 'nutzt' } },
  { id: 670, german: 'oberflächlich sein', pron: 'أوبرفليخليش زاين', arabic: 'يكون سطحياً', conj: { ich: 'bin oberflächlich', du: 'bist oberflächlich', 'er/sie/es': 'ist oberflächlich', 'wir/sie/Sie': 'sind oberflächlich', ihr: 'seid oberflächlich' } },
  { id: 671, german: 'opfern', pron: 'أوبفرن', arabic: 'يضحّي', conj: { ich: 'opfere', du: 'opferst', 'er/sie/es': 'opfert', 'wir/sie/Sie': 'opfern', ihr: 'opfert' } },
  { id: 672, german: 'ordnen', pron: 'أوردنن', arabic: 'يرتّب/ينظّم', conj: { ich: 'ordne', du: 'ordnest', 'er/sie/es': 'ordnet', 'wir/sie/Sie': 'ordnen', ihr: 'ordnet' } },
  { id: 673, german: 'pachten', pron: 'پاختن', arabic: 'يستأجر أرضاً أو عقاراً', conj: { ich: 'pachte', du: 'pachtest', 'er/sie/es': 'pachtet', 'wir/sie/Sie': 'pachten', ihr: 'pachtet' } },
  // { id: 674, german: 'passen', pron: 'پاسن', arabic: 'يلائم/يتوافق', conj: { ich: 'passe', du: 'passt', 'er/sie/es': 'passt', 'wir/sie/Sie': 'passen', ihr: 'passt' } },
  { id: 675, german: 'pflegen', pron: 'پفليغن', arabic: 'يعتني بـ/يمرّض/اعتاد على', conj: { ich: 'pflege', du: 'pflegst', 'er/sie/es': 'pflegt', 'wir/sie/Sie': 'pflegen', ihr: 'pflegt' } },
  { id: 676, german: 'präsentieren', pron: 'پريزنتيرن', arabic: 'يقدّم عرضاً أو مشروعاً', conj: { ich: 'präsentiere', du: 'präsentierst', 'er/sie/es': 'präsentiert', 'wir/sie/Sie': 'präsentieren', ihr: 'präsentiert' } },
  { id: 677, german: 'pressen', pron: 'پريسن', arabic: 'يعصر/يكبس', conj: { ich: 'presse', du: 'presst', 'er/sie/es': 'presst', 'wir/sie/Sie': 'pressen', ihr: 'presst' } },
  { id: 678, german: 'profitieren', pron: 'پروفيتيرن', arabic: 'يستفيد/يربح', conj: { ich: 'profitiere', du: 'profitierst', 'er/sie/es': 'profitiert', 'wir/sie/Sie': 'profitieren', ihr: 'profitiert' } },
  { id: 679, german: 'programmieren', pron: 'پروغراميرن', arabic: 'يبرمج', conj: { ich: 'programmiere', du: 'programmierst', 'er/sie/es': 'programmiert', 'wir/sie/Sie': 'programmieren', ihr: 'programmiert' } },
  { id: 680, german: 'protestieren', pron: 'پروتيستيرن', arabic: 'يحتجّ', conj: { ich: 'protestiere', du: 'protestierst', 'er/sie/es': 'protestiert', 'wir/sie/Sie': 'protestieren', ihr: 'protestiert' } },
  { id: 681, german: 'quellen', pron: 'كفيلن', arabic: 'يتدفق/ينبع/ينتفخ', conj: { ich: 'quelle', du: 'quillst', 'er/sie/es': 'quillt', 'wir/sie/Sie': 'quellen', ihr: 'quellt' } },
  { id: 682, german: 'räumen', pron: 'رويمن', arabic: 'يخلي/يرتّب/ينقل', conj: { ich: 'räume', du: 'räumst', 'er/sie/es': 'räumt', 'wir/sie/Sie': 'räumen', ihr: 'räumt' } },
  { id: 683, german: 'rechnen mit', pron: 'ريشنن ميت', arabic: 'يتوقع/يحسب حساب', conj: { ich: 'rechne', du: 'rechnest', 'er/sie/es': 'rechnet', 'wir/sie/Sie': 'rechnen', ihr: 'rechnet' } },
  { id: 684, german: 'reduzieren', pron: 'ريدوتسيرن', arabic: 'يقلّل/يخفض', conj: { ich: 'reduziere', du: 'reduzierst', 'er/sie/es': 'reduziert', 'wir/sie/Sie': 'reduzieren', ihr: 'reduziert' } },
  { id: 685, german: 'reflektieren', pron: 'ريفليكتيرن', arabic: 'يعكس/يتأمل', conj: { ich: 'reflektiere', du: 'reflektierst', 'er/sie/es': 'reflektiert', 'wir/sie/Sie': 'reflektieren', ihr: 'reflektiert' } },
  { id: 686, german: 'registrieren', pron: 'ريغيستيرن', arabic: 'يسجّل/يلاحظ', conj: { ich: 'registriere', du: 'registrierst', 'er/sie/es': 'registriert', 'wir/sie/Sie': 'registrieren', ihr: 'registriert' } },
  { id: 687, german: 'reißen', pron: 'رايسن', arabic: 'يمزّق/ينقطع/ينتزع', conj: { ich: 'reiße', du: 'reißt', 'er/sie/es': 'reißt', 'wir/sie/Sie': 'reißen', ihr: 'reißt' } },
  // { id: 688, german: 'reiten', pron: 'رايتن', arabic: 'يمتطي حصاناً', conj: { ich: 'reite', du: 'reitest', 'er/sie/es': 'reitet', 'wir/sie/Sie': 'reiten', ihr: 'reitet' } },
  { id: 689, german: 'renovieren', pron: 'رينوفيرن', arabic: 'يجدّد/يرمّم', conj: { ich: 'renoviere', du: 'renovierst', 'er/sie/es': 'renoviert', 'wir/sie/Sie': 'renovieren', ihr: 'renoviert' } },
  // { id: 690, german: 'reagieren', pron: 'رياغيرن', arabic: 'يستجيب/يتفاعل', conj: { ich: 'reagiere', du: 'reagierst', 'er/sie/es': 'reagiert', 'wir/sie/Sie': 'reagieren', ihr: 'reagiert' } },
  { id: 691, german: 'riskieren', pron: 'ريسكيرن', arabic: 'يخاطر', conj: { ich: 'riskiere', du: 'riskierst', 'er/sie/es': 'riskiert', 'wir/sie/Sie': 'riskieren', ihr: 'riskiert' } },
  { id: 692, german: 'rösten', pron: 'روستن', arabic: 'يحمّص', conj: { ich: 'röste', du: 'röstest', 'er/sie/es': 'röstet', 'wir/sie/Sie': 'rösten', ihr: 'röstet' } },
  { id: 693, german: 'rücken', pron: 'ريوكن', arabic: 'يحرّك/يتقدم', conj: { ich: 'rücke', du: 'rückst', 'er/sie/es': 'rückt', 'wir/sie/Sie': 'rücken', ihr: 'rückt' } },
  { id: 694, german: 'rühren', pron: 'ريورن', arabic: 'يقلّب/يحرّك (مشروباً أو طعاماً)', conj: { ich: 'rühre', du: 'rührst', 'er/sie/es': 'rührt', 'wir/sie/Sie': 'rühren', ihr: 'rührt' } },
  { id: 695, german: 'sägen', pron: 'زيغن', arabic: 'ينشر بالمنشار', conj: { ich: 'säge', du: 'sägst', 'er/sie/es': 'sägt', 'wir/sie/Sie': 'sägen', ihr: 'sägt' } },
  { id: 696, german: 'salzen', pron: 'زالتسن', arabic: 'يملّح', conj: { ich: 'salze', du: 'salzt', 'er/sie/es': 'salzt', 'wir/sie/Sie': 'salzen', ihr: 'salzt' } },
  { id: 697, german: 'säubern', pron: 'زويبرن', arabic: 'ينظّف/يطهّر', conj: { ich: 'säubere', du: 'säuberst', 'er/sie/es': 'säubert', 'wir/sie/Sie': 'säubern', ihr: 'säubert' } },
  // { id: 698, german: 'schaden', pron: 'شادن', arabic: 'يُلحق ضرراً', conj: { ich: 'schade', du: 'schadest', 'er/sie/es': 'schadet', 'wir/sie/Sie': 'schaden', ihr: 'schadet' } },
  // { id: 699, german: 'schaffen', pron: 'شافن', arabic: 'يخلق/ينشئ/ينجز', conj: { ich: 'schaffe', du: 'schaffst', 'er/sie/es': 'schafft', 'wir/sie/Sie': 'schaffen', ihr: 'schafft' } },
  { id: 700, german: 'schälen', pron: 'شيلن', arabic: 'يقشّر', conj: { ich: 'schäle', du: 'schälst', 'er/sie/es': 'schält', 'wir/sie/Sie': 'schälen', ihr: 'schält' } },
  { id: 701, german: 'schämen', pron: 'شيمن', arabic: 'يخجل/يستحي', conj: { ich: 'schäme', du: 'schämst', 'er/sie/es': 'schämt', 'wir/sie/Sie': 'schämen', ihr: 'schämt' } },
  { id: 702, german: 'scheitern', pron: 'شايترن', arabic: 'يفشل/يتعثر', conj: { ich: 'scheitere', du: 'scheiterst', 'er/sie/es': 'scheitert', 'wir/sie/Sie': 'scheitern', ihr: 'scheitert' } },
  // { id: 703, german: 'schenken', pron: 'شينكن', arabic: 'يهدي/يعطي بلا مقابل', conj: { ich: 'schenke', du: 'schenkst', 'er/sie/es': 'schenkt', 'wir/sie/Sie': 'schenken', ihr: 'schenkt' } },
  // { id: 704, german: 'schicken', pron: 'شيكن', arabic: 'يبعث', conj: { ich: 'schicke', du: 'schickst', 'er/sie/es': 'schickt', 'wir/sie/Sie': 'schicken', ihr: 'schickt' } },
  { id: 705, german: 'schimpfen', pron: 'شيمفن', arabic: 'يوبّخ/يشتم/يتذمر', conj: { ich: 'schimpfe', du: 'schimpfst', 'er/sie/es': 'schimpft', 'wir/sie/Sie': 'schimpfen', ihr: 'schimpft' } },
  { id: 706, german: 'schleppen', pron: 'شليپن', arabic: 'يجرّ بثقل/ينقل بصعوبة', conj: { ich: 'schleppe', du: 'schleppst', 'er/sie/es': 'schleppt', 'wir/sie/Sie': 'schleppen', ihr: 'schleppt' } },
  { id: 707, german: 'schlüpfen', pron: 'شليوفن', arabic: 'ينزلق/ينسلّ/يفقس', conj: { ich: 'schlüpfe', du: 'schlüpfst', 'er/sie/es': 'schlüpft', 'wir/sie/Sie': 'schlüpfen', ihr: 'schlüpft' } },
  { id: 708, german: 'schminken', pron: 'ش مينكن', arabic: 'يضع مكياجاً', conj: { ich: 'schminke', du: 'schminkst', 'er/sie/es': 'schminkt', 'wir/sie/Sie': 'schminken', ihr: 'schminkt' } },
  { id: 709, german: 'schnappen', pron: 'شنابن', arabic: 'يلتقط بسرعة/يخطف', conj: { ich: 'schnappe', du: 'schnappst', 'er/sie/es': 'schnappt', 'wir/sie/Sie': 'schnappen', ihr: 'schnappt' } },
  { id: 710, german: 'schnarchen', pron: 'شنارخن', arabic: 'يشخّر أثناء النوم', conj: { ich: 'schnarche', du: 'schnarchst', 'er/sie/es': 'schnarcht', 'wir/sie/Sie': 'schnarchen', ihr: 'schnarcht' } },
  { id: 711, german: 'schneien', pron: 'شناين', arabic: 'تتساقط الثلوج', conj: { ich: 'schneie', du: 'schneist', 'er/sie/es': 'schneit', 'wir/sie/Sie': 'schneien', ihr: 'schneit' } },
  // { id: 712, german: 'schnell laufen', pron: 'شنيل لاوفن', arabic: 'يركض بسرعة', conj: { ich: 'laufe', du: 'läufst', 'er/sie/es': 'läuft', 'wir/sie/Sie': 'laufen', ihr: 'lauft' } },
  { id: 713, german: 'schrauben', pron: 'شراوبن', arabic: 'يربط ببرغي/يفك برغياً', conj: { ich: 'schraube', du: 'schraubst', 'er/sie/es': 'schraubt', 'wir/sie/Sie': 'schrauben', ihr: 'schraubt' } },
  { id: 714, german: 'schrumpfen', pron: 'شرومفن', arabic: 'ينكمش/يتقلص', conj: { ich: 'schrumpfe', du: 'schrumpfst', 'er/sie/es': 'schrumpft', 'wir/sie/Sie': 'schrumpfen', ihr: 'schrumpft' } },
  { id: 715, german: 'schütteln', pron: 'شويتلن', arabic: 'يهزّ/يرجّ', conj: { ich: 'schüttle', du: 'schüttelst', 'er/sie/es': 'schüttelt', 'wir/sie/Sie': 'schütteln', ihr: 'schüttelt' } },
  // { id: 716, german: 'schützen', pron: 'شويتسن', arabic: 'يحمي/يدافع', conj: { ich: 'schütze', du: 'schützt', 'er/sie/es': 'schützt', 'wir/sie/Sie': 'schützen', ihr: 'schützt' } },
  { id: 717, german: 'schweben', pron: 'شفيبن', arabic: 'يطفو/يحلّق في الهواء', conj: { ich: 'schwebe', du: 'schwebst', 'er/sie/es': 'schwebt', 'wir/sie/Sie': 'schweben', ihr: 'schwebt' } },
  { id: 718, german: 'schwitzen', pron: 'شفيتسن', arabic: 'يتعرّق', conj: { ich: 'schwitze', du: 'schwitzt', 'er/sie/es': 'schwitzt', 'wir/sie/Sie': 'schwitzen', ihr: 'schwitzt' } },
  { id: 719, german: 'segeln', pron: 'زيغلن', arabic: 'يبحر شراعياً', conj: { ich: 'segle', du: 'segelst', 'er/sie/es': 'segelt', 'wir/sie/Sie': 'segeln', ihr: 'segelt' } },
  { id: 720, german: 'sehnen', pron: 'زينن', arabic: 'يشتاق بشدة/يتوق', conj: { ich: 'sehne', du: 'sehnst', 'er/sie/es': 'sehnt', 'wir/sie/Sie': 'sehnen', ihr: 'sehnt' } },
  { id: 721, german: 'senken', pron: 'زينكن', arabic: 'يخفض/ينزّل', conj: { ich: 'senke', du: 'senkst', 'er/sie/es': 'senkt', 'wir/sie/Sie': 'senken', ihr: 'senkt' } },
  // { id: 722, german: 'setzen', pron: 'زيتسن', arabic: 'يضع رأسياً/يجلس', conj: { ich: 'setze', du: 'setzt', 'er/sie/es': 'setzt', 'wir/sie/Sie': 'setzen', ihr: 'setzt' } },
  { id: 723, german: 'seufzen', pron: 'زويفتسن', arabic: 'يتنهد', conj: { ich: 'seufze', du: 'seufzt', 'er/sie/es': 'seufzt', 'wir/sie/Sie': 'seufzen', ihr: 'seufzt' } },
  { id: 724, german: 'sichern', pron: 'زيشرن', arabic: 'يؤمّن/يضمن', conj: { ich: 'sichere', du: 'sicherst', 'er/sie/es': 'sichert', 'wir/sie/Sie': 'sichern', ihr: 'sichert' } },
  { id: 725, german: 'sorgen', pron: 'زورغن', arabic: 'يقلق/يعتني/يوفّر', conj: { ich: 'sorge', du: 'sorgst', 'er/sie/es': 'sorgt', 'wir/sie/Sie': 'sorgen', ihr: 'sorgt' } },
  { id: 726, german: 'spalten', pron: 'شپالتن', arabic: 'يشقّ/يقسّم', conj: { ich: 'spalte', du: 'spaltest', 'er/sie/es': 'spaltet', 'wir/sie/Sie': 'spalten', ihr: 'spaltet' } },
  { id: 727, german: 'speichern', pron: 'شپايشرن', arabic: 'يحفظ بيانات/يخزّن', conj: { ich: 'speichere', du: 'speicherst', 'er/sie/es': 'speichert', 'wir/sie/Sie': 'speichern', ihr: 'speichert' } },
  // { id: 728, german: 'spenden', pron: 'شبندن', arabic: 'يتبرع بدم أو مال', conj: { ich: 'spende', du: 'spendest', 'er/sie/es': 'spendet', 'wir/sie/Sie': 'spenden', ihr: 'spendet' } },
  { id: 729, german: 'sperren', pron: 'شبيرن', arabic: 'يغلق/يحظر/يجمّد حساباً', conj: { ich: 'sperre', du: 'sperrst', 'er/sie/es': 'sperrt', 'wir/sie/Sie': 'sperren', ihr: 'sperrt' } },
  // { id: 730, german: 'spülen', pron: 'شبيولن', arabic: 'يغسل الصحون أو يشطف', conj: { ich: 'spüle', du: 'spülst', 'er/sie/es': 'spült', 'wir/sie/Sie': 'spülen', ihr: 'spült' } },
  { id: 731, german: 'starren', pron: 'شتارن', arabic: 'يحدّق', conj: { ich: 'starre', du: 'starrst', 'er/sie/es': 'starrt', 'wir/sie/Sie': 'starren', ihr: 'starrt' } },
  { id: 732, german: 'steigern', pron: 'شتايغرن', arabic: 'يرفع/يزيد/يصعّد', conj: { ich: 'steigere', du: 'steigerst', 'er/sie/es': 'steigert', 'wir/sie/Sie': 'steigern', ihr: 'steigert' } },
  { id: 733, german: 'stellen', pron: 'شتيلن', arabic: 'يضع رأسياً/يطرح سؤالاً', conj: { ich: 'stelle', du: 'stellst', 'er/sie/es': 'stellt', 'wir/sie/Sie': 'stellen', ihr: 'stellt' } },
  { id: 734, german: 'sterben', pron: 'شتيربن', arabic: 'يموت', conj: { ich: 'sterbe', du: 'stirbst', 'er/sie/es': 'stirbt', 'wir/sie/Sie': 'sterben', ihr: 'sterbt' } },
  // { id: 735, german: 'stören', pron: 'شتوورن', arabic: 'يعطّل/يزعج', conj: { ich: 'störe', du: 'störst', 'er/sie/es': 'stört', 'wir/sie/Sie': 'stören', ihr: 'stört' } },
  { id: 736, german: 'stoßen', pron: 'شتوسن', arabic: 'يصطدم/يدفع', conj: { ich: 'stoße', du: 'stößt', 'er/sie/es': 'stößt', 'wir/sie/Sie': 'stoßen', ihr: 'stoßt' } },
  { id: 737, german: 'strahlen', pron: 'شتراهلن', arabic: 'يشعّ/يبتسم بإشراق', conj: { ich: 'strahle', du: 'strahlst', 'er/sie/es': 'strahlt', 'wir/sie/Sie': 'strahlen', ihr: 'strahlt' } },
  { id: 738, german: 'strecken', pron: 'شتريكن', arabic: 'يمدّ/يبسط', conj: { ich: 'strecke', du: 'streckst', 'er/sie/es': 'streckt', 'wir/sie/Sie': 'strecken', ihr: 'streckt' } },
  { id: 739, german: 'streiken', pron: 'شترايكن', arabic: 'يضرب عن العمل', conj: { ich: 'streike', du: 'streikst', 'er/sie/es': 'streikt', 'wir/sie/Sie': 'streiken', ihr: 'streikt' } },
  { id: 740, german: 'summen', pron: 'زومن', arabic: 'يطنّ/يدندن', conj: { ich: 'summe', du: 'summst', 'er/sie/es': 'summt', 'wir/sie/Sie': 'summen', ihr: 'summt' } }

,
// أفعال إضافية جديدة بدون تكرار (741 - 800)
  { id: 741, german: 'täuschen', pron: 'تويشن', arabic: 'يخدع/يضلّل', conj: { ich: 'täusche', du: 'täuscht', 'er/sie/es': 'täuscht', 'wir/sie/Sie': 'täuschen', ihr: 'täuscht' } },
  { id: 742, german: 'ticken', pron: 'تيكن', arabic: 'يتكتك (ساعة)/يتصرف بغرابة', conj: { ich: 'ticke', du: 'tickst', 'er/sie/es': 'tickt', 'wir/sie/Sie': 'ticken', ihr: 'tickt' } },
  { id: 743, german: 'tilgen', pron: 'تيلغن', arabic: 'يسدّد ديناً/يشطب', conj: { ich: 'tilge', du: 'tilgst', 'er/sie/es': 'tilgt', 'wir/sie/Sie': 'tilgen', ihr: 'tilgt' } },
  { id: 744, german: 'tippen', pron: 'تيپن', arabic: 'يكتب على لوحة المفاتيح/يخمّن', conj: { ich: 'tippe', du: 'tippst', 'er/sie/es': 'tippt', 'wir/sie/Sie': 'tippen', ihr: 'tippt' } },
  { id: 745, german: 'toben', pron: 'توبن', arabic: 'يثور غضباً/يعصف', conj: { ich: 'tobe', du: 'tobst', 'er/sie/es': 'tobt', 'wir/sie/Sie': 'toben', ihr: 'tobt' } },
  { id: 746, german: 'trocknen', pron: 'تروكنن', arabic: 'يجفّ/يجفّف', conj: { ich: 'trockne', du: 'trocknest', 'er/sie/es': 'trocknet', 'wir/sie/Sie': 'trocknen', ihr: 'trocknet' } },
  { id: 747, german: 'tropfen', pron: 'تروفن', arabic: 'يقطر/يتساقط قطرة قطرة', conj: { ich: 'tropfe', du: 'tropfst', 'er/sie/es': 'tropft', 'wir/sie/Sie': 'tropfen', ihr: 'tropft' } },
  { id: 748, german: 'trotzen', pron: 'تروتسن', arabic: 'يتحدّى/يعاند', conj: { ich: 'trotze', du: 'trotzt', 'er/sie/es': 'trotzt', 'wir/sie/Sie': 'trotzen', ihr: 'trotzt' } },
  { id: 749, german: 'turnen', pron: 'تورنن', arabic: 'يمارس الجمباز أو التمارين', conj: { ich: 'turne', du: 'turnst', 'er/sie/es': 'turnt', 'wir/sie/Sie': 'turnen', ihr: 'turnt' } },
  { id: 750, german: 'überblicken', pron: 'إيوبر بليكن', arabic: 'يطلّ على/يلمّ بجوانب الأمر', conj: { ich: 'überblicke', du: 'überblickst', 'er/sie/es': 'überblickt', 'wir/sie/Sie': 'überblicken', ihr: 'überblickt' } },
  { id: 751, german: 'überfahren', pron: 'إيوبر فارن', arabic: 'يدهس/يتجاوز إشارة أو حداً', conj: { ich: 'überfahre', du: 'überfährst', 'er/sie/es': 'überfährt', 'wir/sie/Sie': 'überfahren', ihr: 'überfahrt' } },
  { id: 752, german: 'überfallen', pron: 'إيوبر فالن', arabic: 'يداهم/يهاجم فجأة', conj: { ich: 'überfalle', du: 'überfällst', 'er/sie/es': 'überfällt', 'wir/sie/Sie': 'überfallen', ihr: 'überfallt' } },
  { id: 753, german: 'überfluten', pron: 'إيوبر فلوتن', arabic: 'يغمر بالمياه/يفيض', conj: { ich: 'überflute', du: 'überflutest', 'er/sie/es': 'überflutet', 'wir/sie/Sie': 'überfluten', ihr: 'überflutet' } },
  { id: 754, german: 'übergeben', pron: 'إيوبر غيبن', arabic: 'يسلّم/يتقيأ', conj: { ich: 'übergebe', du: 'übergibst', 'er/sie/es': 'übergibt', 'wir/sie/Sie': 'übergeben', ihr: 'übergebt' } },
  { id: 755, german: 'überholen', pron: 'إيوبر هولن', arabic: 'يتجاوز سيارة/يجدّد صيانة', conj: { ich: 'überhole', du: 'überholst', 'er/sie/es': 'überholt', 'wir/sie/Sie': 'überholen', ihr: 'überholt' } },
  { id: 756, german: 'überleben', pron: 'إيوبر ليبن', arabic: 'ينجو/يبقى على قيد الحياة', conj: { ich: 'überlebe', du: 'überlebst', 'er/sie/es': 'überlebt', 'wir/sie/Sie': 'überleben', ihr: 'überlebt' } },
  { id: 757, german: 'übermitteln', pron: 'إيوبر ميتلن', arabic: 'ينقل رسالة أو خبراً', conj: { ich: 'übermittle', du: 'übermittelst', 'er/sie/es': 'übermittelt', 'wir/sie/Sie': 'übermitteln', ihr: 'übermittelt' } },
  { id: 758, german: 'übernachten', pron: 'إيوبر ناختن', arabic: 'يبيت ليلةً', conj: { ich: 'übernachte', du: 'übernachtest', 'er/sie/es': 'übernachtet', 'wir/sie/Sie': 'übernachten', ihr: 'übernachtet' } },
  { id: 759, german: 'überprüfen', pron: 'إيوبر پريوفن', arabic: 'يفحص بدقة/يتحقق من', conj: { ich: 'überprüfe', du: 'überprüfst', 'er/sie/es': 'überprüft', 'wir/sie/Sie': 'überprüfen', ihr: 'überprüft' } },
  { id: 760, german: 'überschreiten', pron: 'إيوبر شرايتن', arabic: 'يتجاوز حداً أو سرعة', conj: { ich: 'überschreite', du: 'überschreitest', 'er/sie/es': 'überschreitet', 'wir/sie/Sie': 'überschreiten', ihr: 'überschreitet' } },
  { id: 761, german: 'überstehen', pron: 'إيوبر شتيهن', arabic: 'يتخطّى أزمة أو محنة', conj: { ich: 'überstehe', du: 'überstehst', 'er/sie/es': 'übersteht', 'wir/sie/Sie': 'überstehen', ihr: 'übersteht' } },
  { id: 762, german: 'übertragen', pron: 'إيوبر تراغن', arabic: 'ينقل عدوى أو بثاً أو صلاحية', conj: { ich: 'übertrage', du: 'überträgst', 'er/sie/es': 'überträgt', 'wir/sie/Sie': 'übertragen', ihr: 'übertragt' } },
  { id: 763, german: 'übertreiben', pron: 'إيوبر ترايبن', arabic: 'يبالغ', conj: { ich: 'übertreibe', du: 'übertreibst', 'er/sie/es': 'übertreibt', 'wir/sie/Sie': 'übertreiben', ihr: 'übertreibt' } },
  { id: 764, german: 'überwachen', pron: 'إيوبر فاخن', arabic: 'يراقب/يشرف أمنياً', conj: { ich: 'überwache', du: 'überwachst', 'er/sie/es': 'überwacht', 'wir/sie/Sie': 'überwachen', ihr: 'überwacht' } },
  { id: 765, german: 'überwinden', pron: 'إيوبر فيندن', arabic: 'يتغلب على عقبة أو خوف', conj: { ich: 'überwinde', du: 'überwindest', 'er/sie/es': 'überwindet', 'wir/sie/Sie': 'überwinden', ihr: 'überwindet' } },
  { id: 766, german: 'umfahren', pron: 'أوم فارن', arabic: 'يلتف حول/يدهس', conj: { ich: 'umfahre', du: 'umfährst', 'er/sie/es': 'umfährt', 'wir/sie/Sie': 'umfahren', ihr: 'umfahrt' } },
  { id: 767, german: 'umgeben', pron: 'أوم غيبن', arabic: 'يحيط بـ', conj: { ich: 'umgebe', du: 'umgibst', 'er/sie/es': 'umgibt', 'wir/sie/Sie': 'umgeben', ihr: 'umgebt' } },
  { id: 768, german: 'umkehren', pron: 'أوم كيرن', arabic: 'يستدير ويعود أدراجه', conj: { ich: 'kehre um', du: 'kehrst um', 'er/sie/es': 'kehrt um', 'wir/sie/Sie': 'kehren um', ihr: 'kehrt um' } },
  { id: 769, german: 'umsetzen', pron: 'أوم زيتسن', arabic: 'ينفّذ خطة أو فكرة', conj: { ich: 'setze um', du: 'setzt um', 'er/sie/es': 'setzt um', 'wir/sie/Sie': 'setzen um', ihr: 'setzt um' } },
  { id: 770, german: 'umstellen', pron: 'أوم شتيلن', arabic: 'يغيّر ترتيب/يحوّل نظاماً', conj: { ich: 'stelle um', du: 'stellst um', 'er/sie/es': 'stellt um', 'wir/sie/Sie': 'stellen um', ihr: 'stellt um' } },
  { id: 771, german: 'umtauschen', pron: 'أوم تاوشن', arabic: 'يستبدل سلعةً', conj: { ich: 'tausche um', du: 'tauschst um', 'er/sie/es': 'tauscht um', 'wir/sie/Sie': 'tauschen um', ihr: 'tauscht um' } },
  { id: 772, german: 'umwandeln', pron: 'أوم فاندلن', arabic: 'يحوّل إلى شكل أو صيغة أخرى', conj: { ich: 'wandle um', du: 'wandelst um', 'er/sie/es': 'wandelt um', 'wir/sie/Sie': 'umwandeln', ihr: 'wandelt um' } },
  { id: 773, german: 'untergehen', pron: 'أونتر غيهن', arabic: 'تغرب (الشمس)/تغرق (سفينة)', conj: { ich: 'gehe unter', du: 'gehst unter', 'er/sie/es': 'geht unter', 'wir/sie/Sie': 'gehen unter', ihr: 'geht unter' } },
  { id: 774, german: 'unterhalten', pron: 'أونتر هالتن', arabic: 'يسلّي/يتحادث', conj: { ich: 'unterhalte', du: 'unterhältst', 'er/sie/es': 'unterhält', 'wir/sie/Sie': 'unterhalten', ihr: 'unterhaltet' } },
  { id: 775, german: 'unternehmen', pron: 'أونتر نيمن', arabic: 'يقوم بعمل أو مبادرة', conj: { ich: 'unternehme', du: 'unternimmst', 'er/sie/es': 'unternimmt', 'wir/sie/Sie': 'unternehmen', ihr: 'unternehmt' } },
  { id: 776, german: 'untersagen', pron: 'أونتر زاغن', arabic: 'يحظر/يمنع رسمياً', conj: { ich: 'untersage', du: 'untersagst', 'er/sie/es': 'untersagt', 'wir/sie/Sie': 'untersagen', ihr: 'untersagt' } },
  { id: 777, german: 'unterschätzen', pron: 'أونتر شيتسن', arabic: 'يستخف بـ/يقلل من شأن', conj: { ich: 'unterschätze', du: 'unterschätzt', 'er/sie/es': 'unterschätzt', 'wir/sie/Sie': 'unterschätzen', ihr: 'unterschätzt' } },
  { id: 778, german: 'überschätzen', pron: 'إيوبر شيتسن', arabic: 'يبالغ في تقدير', conj: { ich: 'überschätze', du: 'überschätzt', 'er/sie/es': 'überschätzt', 'wir/sie/Sie': 'überschätzen', ihr: 'überschätzt' } },
  { id: 779, german: 'unterwerfen', pron: 'أونتر فيرفن', arabic: 'يخضع', conj: { ich: 'unterwerfe', du: 'unterwirfst', 'er/sie/es': 'unterwirft', 'wir/sie/Sie': 'unterwerfen', ihr: 'unterwerft' } },
  { id: 780, german: 'verabreichen', pron: 'فراپرايشن', arabic: 'يعطي دواءً أو حقنةً (طبياً)', conj: { ich: 'verabreiche', du: 'verabreichst', 'er/sie/es': 'verabreicht', 'wir/sie/Sie': 'verabreichen', ihr: 'verabreicht' } },
  { id: 781, german: 'verachten', pron: 'فراختن', arabic: 'يحتقر', conj: { ich: 'verachte', du: 'verachtest', 'er/sie/es': 'verachtet', 'wir/sie/Sie': 'verachten', ihr: 'verachtet' } },
  { id: 782, german: 'veralten', pron: 'فرآلتن', arabic: 'يتقادم/يصبح قديماً', conj: { ich: 'veralte', du: 'veraltest', 'er/sie/es': 'veraltet', 'wir/sie/Sie': 'veralten', ihr: 'veraltet' } },
  { id: 783, german: 'veranlassen', pron: 'فرآنلاسن', arabic: 'يستدعي/يدفع إلى اتخاذ إجراء', conj: { ich: 'veranlasse', du: 'veranlasst', 'er/sie/es': 'veranlasst', 'wir/sie/Sie': 'veranlassen', ihr: 'veranlasst' } },
  { id: 784, german: 'veranschaulichen', pron: 'فرآنشاوليشن', arabic: 'يوضّح بالشرح أو الأمثلة', conj: { ich: 'veranschauliche', du: 'veranschaulichst', 'er/sie/es': 'veranschaulicht', 'wir/sie/Sie': 'veranschaulichen', ihr: 'veranschaulicht' } },
  { id: 785, german: 'veranstalten', pron: 'فرآنشتالتن', arabic: 'ينظّم فعالية أو حفلاً', conj: { ich: 'veranstalte', du: 'veranstaltest', 'er/sie/es': 'veranstaltet', 'wir/sie/Sie': 'veranstalten', ihr: 'veranstaltet' } },
  { id: 786, german: 'verarbeiten', pron: 'فرآربايتن', arabic: 'يعالج بيانات أو يضمّ/يستوعب', conj: { ich: 'verarbeite', du: 'verarbeitest', 'er/sie/es': 'verarbeitet', 'wir/sie/Sie': 'verarbeiten', ihr: 'verarbeitet' } },
  { id: 787, german: 'verbannen', pron: 'فربانن', arabic: 'ينفي/يبعد', conj: { ich: 'verbanne', du: 'verbannst', 'er/sie/es': 'verbannt', 'wir/sie/Sie': 'verbannen', ihr: 'verbannt' } },
  { id: 788, german: 'verbergen', pron: 'فربيرغن', arabic: 'يخفي/يواري', conj: { ich: 'verberge', du: 'verbirgst', 'er/sie/es': 'verbirgt', 'wir/sie/Sie': 'verbergen', ihr: 'verbergt' } },
  { id: 789, german: 'verbieten', pron: 'فربيتن', arabic: 'يمنع منعاً باتاً', conj: { ich: 'verbiete', du: 'verbietest', 'er/sie/es': 'verbietet', 'wir/sie/Sie': 'verbieten', ihr: 'verbietet' } },
  { id: 790, german: 'verblassen', pron: 'فربلاسن', arabic: 'يبهت لونه/يتلاشى', conj: { ich: 'verblasse', du: 'verblasst', 'er/sie/es': 'verblasst', 'wir/sie/Sie': 'verblassen', ihr: 'verblasst' } },
  { id: 791, german: 'verbleiben', pron: 'فربلايبن', arabic: 'يبقى/يتفق على', conj: { ich: 'verbleibe', du: 'verbleibst', 'er/sie/es': 'verbleibt', 'wir/sie/Sie': 'verbleiben', ihr: 'verbleibt' } },
  { id: 792, german: 'verbrechen', pron: 'فربريشن', arabic: 'يرتكب جريمة (اسم/فعل في سياق)', conj: { ich: 'begehe', du: 'begehst', 'er/sie/es': 'begeht', 'wir/sie/Sie': 'begehen', ihr: 'begeht' } },
  { id: 793, german: 'verdächtigen', pron: 'فرديشتيغن', arabic: 'يشتبه بـ', conj: { ich: 'verdächtige', du: 'verdächtigst', 'er/sie/es': 'verdächtigt', 'wir/sie/Sie': 'verdächtigen', ihr: 'verdächtigt' } },
  { id: 794, german: 'verderben', pron: 'فرديربن', arabic: 'يفسد/يخرّب', conj: { ich: 'verderbe', du: 'verdirbst', 'er/sie/es': 'verdirbt', 'wir/sie/Sie': 'verderben', ihr: 'verderbt' } },
  // { id: 795, german: 'verdienen', pron: 'فردينن', arabic: 'يستحق/يكسب أجر', conj: { ich: 'verdiene', du: 'verdienst', 'er/sie/es': 'verdient', 'wir/sie/Sie': 'verdienen', ihr: 'verdient' } },
  { id: 796, german: 'vereinbaren', pron: 'فراينبارن', arabic: 'يتفق على موعد أو شرط', conj: { ich: 'vereinbare', du: 'vereinbarst', 'er/sie/es': 'vereinbart', 'wir/sie/Sie': 'vereinbaren', ihr: 'vereinbart' } },
  { id: 797, german: 'vereinen', pron: 'فراينن', arabic: 'يوحّد/يجمع', conj: { ich: 'vereine', du: 'vereinst', 'er/sie/es': 'vereint', 'wir/sie/Sie': 'vereinen', ihr: 'vereint' } },
  { id: 798, german: 'verewigen', pron: 'فريفيغن', arabic: 'يخلّد', conj: { ich: 'verewige', du: 'verewigst', 'er/sie/es': 'verewigt', 'wir/sie/Sie': 'verewigen', ihr: 'verewigt' } },
  { id: 799, german: 'verfahren', pron: 'فرفارن', arabic: 'يتصرف/يتبع إجراءً', conj: { ich: 'verfahre', du: 'verfährst', 'er/sie/es': 'verfährt', 'wir/sie/Sie': 'verfahren', ihr: 'verfahrt' } },
  { id: 800, german: 'verfassen', pron: 'فرفاسن', arabic: 'يؤلف/يكتب نصاً رسمياً', conj: { ich: 'verfasse', du: 'verfasst', 'er/sie/es': 'verfasst', 'wir/sie/Sie': 'verfassen', ihr: 'verfasst' } }

,
// أفعال إضافية جديدة بدون تكرار (801 - 860)
  { id: 801, german: 'verfluchen', pron: 'فرفلوخن', arabic: 'يلعن/يستنكر بشدة', conj: { ich: 'verfluche', du: 'verfluchst', 'er/sie/es': 'verflucht', 'wir/sie/Sie': 'verfluchen', ihr: 'verflucht' } },
  { id: 802, german: 'verfügen über', pron: 'فرفيوغن إيوبر', arabic: 'يتصرف في/يملك صلاحية', conj: { ich: 'verfüge', du: 'verfügst', 'er/sie/es': 'verfügt', 'wir/sie/Sie': 'verfügen', ihr: 'verfügt' } },
  { id: 803, german: 'vergeben', pron: 'فرغيبن', arabic: 'يغفر/يسامح/يمنح', conj: { ich: 'vergebe', du: 'vergibst', 'er/sie/es': 'vergibt', 'wir/sie/Sie': 'vergeben', ihr: 'vergebt' } },
  { id: 804, german: 'vergeuden', pron: 'فرغويدن', arabic: 'يبدّد/يسرف', conj: { ich: 'vergeude', du: 'vergeudest', 'er/sie/es': 'vergeudet', 'wir/sie/Sie': 'vergeuden', ihr: 'vergeudet' } },
  { id: 805, german: 'vergöttern', pron: 'فرغووتن', arabic: 'يؤلّه/يعشق بجنون', conj: { ich: 'vergöttere', du: 'vergötterst', 'er/sie/es': 'vergöttert', 'wir/sie/Sie': 'vergöttern', ihr: 'vergöttert' } },
  { id: 806, german: 'vergraben', pron: 'فرغرابن', arabic: 'يدفن تحت الأرض', conj: { ich: 'vergrabe', du: 'vergräbst', 'er/sie/es': 'vergräbt', 'wir/sie/Sie': 'vergraben', ihr: 'vergrabt' } },
  { id: 807, german: 'vergrößern', pron: 'فرغرووسرن', arabic: 'يكبّر/يوسّع', conj: { ich: 'vergrößere', du: 'vergrößerst', 'er/sie/es': 'vergrößert', 'wir/sie/Sie': 'vergrößern', ihr: 'vergrößert' } },
  { id: 808, german: 'verhaften', pron: 'فرهافتن', arabic: 'يعتقل/يقبض على', conj: { ich: 'verhafte', du: 'verhaftest', 'er/sie/es': 'verhaftet', 'wir/sie/Sie': 'verhaften', ihr: 'verhaftet' } },
  { id: 809, german: 'verhandeln', pron: 'فرهاندلن', arabic: 'يتفاوض', conj: { ich: 'verhandle', du: 'verhandelst', 'er/sie/es': 'verhandelt', 'wir/sie/Sie': 'verhandeln', ihr: 'verhandelt' } },
  { id: 810, german: 'verharren', pron: 'فرهارن', arabic: 'يثبت في مكانه/يواظب', conj: { ich: 'verharre', du: 'verharrst', 'er/sie/es': 'verharrt', 'wir/sie/Sie': 'verharren', ihr: 'verharrt' } },
  { id: 811, german: 'verhauen', pron: 'فرهاون', arabic: 'يضرب مبرحاً (عامية)', conj: { ich: 'verhaue', du: 'verhaust', 'er/sie/es': 'verhaut', 'wir/sie/Sie': 'verhauen', ihr: 'verhaut' } },
  { id: 812, german: 'verheilen', pron: 'فرهايلن', arabic: 'يلتئم/يشفى تماماً', conj: { ich: 'verheile', du: 'verheilst', 'er/sie/es': 'verheilt', 'wir/sie/Sie': 'verheilen', ihr: 'verheilt' } },
  { id: 813, german: 'verheiraten', pron: 'فرهاياراتن', arabic: 'يزوّج/يتزوج', conj: { ich: 'verheirate', du: 'verheiratest', 'er/sie/es': 'verheiratet', 'wir/sie/Sie': 'verheiraten', ihr: 'verheiratet' } },
  { id: 814, german: 'verherrlichen', pron: 'فرهيرليشن', arabic: 'يمجّد/يعظّم', conj: { ich: 'verherrliche', du: 'verherrlichst', 'er/sie/es': 'verherrlicht', 'wir/sie/Sie': 'verherrlichen', ihr: 'verherrlicht' } },
  { id: 815, german: 'verhungern', pron: 'فرهونغرن', arabic: 'يموت جوعاً', conj: { ich: 'verhungere', du: 'verhungerst', 'er/sie/es': 'verhungert', 'wir/sie/Sie': 'verhungern', ihr: 'verhungert' } },
  { id: 816, german: 'verkaufen', pron: 'فركاوفن', arabic: 'يبيع', conj: { ich: 'verkaufe', du: 'verkaufst', 'er/sie/es': 'verkauft', 'wir/sie/Sie': 'verkaufen', ihr: 'verkauft' } },
  { id: 817, german: 'verkleinern', pron: 'فركلاينرن', arabic: 'يصغّر/يقلّص', conj: { ich: 'verkleinere', du: 'verkleinerst', 'er/sie/es': 'verkleinert', 'wir/sie/Sie': 'verkleinern', ihr: 'verkleinert' } },
  { id: 818, german: 'verknüpfen', pron: 'فركنيوفن', arabic: 'يربط/يصل بين أمرين', conj: { ich: 'verknüpfe', du: 'verknüpfst', 'er/sie/es': 'verknüpft', 'wir/sie/Sie': 'verknüpfen', ihr: 'verknüpft' } },
  { id: 819, german: 'verkünden', pron: 'فركيونن', arabic: 'يذيع/يعلن رسمياً', conj: { ich: 'verkünde', du: 'verkündest', 'er/sie/es': 'verkündet', 'wir/sie/Sie': 'verkünden', ihr: 'verkündet' } },
  { id: 820, german: 'verkürzen', pron: 'فركورتسن', arabic: 'يختصر/يقلّص المدة', conj: { ich: 'verkürze', du: 'verkürzt', 'er/sie/es': 'verkürzt', 'wir/sie/Sie': 'verkürzen', ihr: 'verkürzt' } },
  { id: 821, german: 'verlängern', pron: 'فرلينغرن', arabic: 'يطيل/يمدّد (عقداً أو وقتاً)', conj: { ich: 'verlängere', du: 'verlängerst', 'er/sie/es': 'verlängert', 'wir/sie/Sie': 'verlängern', ihr: 'verlängert' } },
  { id: 822, german: 'verloben', pron: 'فرلوبن', arabic: 'يخطب/يُخطب', conj: { ich: 'verlobe', du: 'verlobst', 'er/sie/es': 'verlobt', 'wir/sie/Sie': 'verloben', ihr: 'verlobt' } },
  { id: 823, german: 'verlocken', pron: 'فرلوكن', arabic: 'يغري/يستدرج', conj: { ich: 'verlocke', du: 'verlockst', 'er/sie/es': 'verlockt', 'wir/sie/Sie': 'verlocken', ihr: 'verlockt' } },
  { id: 824, german: 'vermachen', pron: 'فرماخن', arabic: 'يوصي بشيء في وصية', conj: { ich: 'vermache', du: 'vermachst', 'er/sie/es': 'vermacht', 'wir/sie/Sie': 'vermachen', ihr: 'vermacht' } },
  { id: 825, german: 'vermahnen', pron: 'فرمانن', arabic: 'ينبّه/يعظ', conj: { ich: 'vermahne', du: 'vermahnst', 'er/sie/es': 'vermahnt', 'wir/sie/Sie': 'vermahnen', ihr: 'vermahnt' } },
  { id: 826, german: 'vermindern', pron: 'فرميندرن', arabic: 'يقلّل/يخفّف', conj: { ich: 'vermindere', du: 'verminderst', 'er/sie/es': 'vermindert', 'wir/sie/Sie': 'vermindern', ihr: 'vermindert' } },
  { id: 827, german: 'vermitteln', pron: 'فرميتلن', arabic: 'يتوسط/يوفّر فرصة أو معلومة', conj: { ich: 'vermittle', du: 'vermittelst', 'er/sie/es': 'vermittelt', 'wir/sie/Sie': 'vermitteln', ihr: 'vermittelt' } },
  { id: 828, german: 'vernachlässigen', pron: 'فرناخليسيغن', arabic: 'يهمل/يقصّر في', conj: { ich: 'vernachlässige', du: 'vernachlässigst', 'er/sie/es': 'vernachlässigt', 'wir/sie/Sie': 'vernachlässigen', ihr: 'vernachlässigt' } },
  { id: 829, german: 'verneigen', pron: 'فرنايغن', arabic: 'ينحني احتراماً أو تحيةً', conj: { ich: 'verneige', du: 'verneigst', 'er/sie/es': 'verneigt', 'wir/sie/Sie': 'verneigen', ihr: 'verneigt' } },
  { id: 830, german: 'verneinen', pron: 'فرناينن', arabic: 'ينفي/يجيب بالنفي', conj: { ich: 'verneine', du: 'verneinst', 'er/sie/es': 'verneint', 'wir/sie/Sie': 'verneinen', ihr: 'verneint' } },
  { id: 831, german: 'vernichten', pron: 'فرنيشتن', arabic: 'يبيد/يقضي على', conj: { ich: 'vernichte', du: 'vernichtest', 'er/sie/es': 'vernichtet', 'wir/sie/Sie': 'vernichten', ihr: 'vernichtet' } },
  { id: 832, german: 'verpflichten', pron: 'فرپفليشتن', arabic: 'يلزم/يكلّف بواجب', conj: { ich: 'verpflichte', du: 'verpflichtest', 'er/sie/es': 'verpflichtet', 'wir/sie/Sie': 'verpflichten', ihr: 'verpflichtet' } },
  { id: 833, german: 'verraten', pron: 'فراتن', arabic: 'يخون/يكشف سراً', conj: { ich: 'verrate', du: 'verrätst', 'er/sie/es': 'verrät', 'wir/sie/Sie': 'verraten', ihr: 'verratet' } },
  { id: 834, german: 'verreisen', pron: 'فرايزن', arabic: 'يسافر في رحلة', conj: { ich: 'verreise', du: 'verreist', 'er/sie/es': 'verreist', 'wir/sie/Sie': 'verreisen', ihr: 'verreist' } },
  { id: 835, german: 'verrichten', pron: 'فريختن', arabic: 'يؤدي/ينجز (عملاً أو صلاة)', conj: { ich: 'verrichte', du: 'verrichtest', 'er/sie/es': 'verrichtet', 'wir/sie/Sie': 'verrichten', ihr: 'verrichtet' } },
  { id: 836, german: 'verriegeln', pron: 'فريغلن', arabic: 'يغلق بالمزلاج أو القفل بإحكام', conj: { ich: 'verriegele', du: 'verriegelst', 'er/sie/es': 'verriegelt', 'wir/sie/Sie': 'verriegeln', ihr: 'verriegelt' } },
  { id: 837, german: 'verringern', pron: 'فرينغرن', arabic: 'يقلّص/يخفض', conj: { ich: 'verringere', du: 'verringerst', 'er/sie/es': 'verringert', 'wir/sie/Sie': 'verringern', ihr: 'verringert' } },
  { id: 838, german: 'verrotten', pron: 'فروتن', arabic: 'يتعفّن/يتحلّل', conj: { ich: 'verrotte', du: 'verrottest', 'er/sie/es': 'verrottet', 'wir/sie/Sie': 'verrotten', ihr: 'verrottet' } },
  { id: 839, german: 'versammeln', pron: 'فرزاميلن', arabic: 'يجمع/يجتمع', conj: { ich: 'versammle', du: 'versammelst', 'er/sie/es': 'versammelt', 'wir/sie/Sie': 'versammeln', ihr: 'versammelt' } },
  { id: 840, german: 'versäumen', pron: 'فرزويمن', arabic: 'يفوّت (فرصة أو موعداً)', conj: { ich: 'versäume', du: 'versäumst', 'er/sie/es': 'versäumt', 'wir/sie/Sie': 'versäumen', ihr: 'versäumt' } },
  { id: 841, german: 'verschärfen', pron: 'فرشيرفن', arabic: 'يشدّد/يفاقم', conj: { ich: 'verschärfe', du: 'verschärfst', 'er/sie/es': 'verschärft', 'wir/sie/Sie': 'verschärfen', ihr: 'verschärft' } },
  { id: 842, german: 'verschenken', pron: 'فرشينكن', arabic: 'يمنح هدية/يفرّط في', conj: { ich: 'verschenke', du: 'verschenkst', 'er/sie/es': 'verschenkt', 'wir/sie/Sie': 'verschenken', ihr: 'verschenkt' } },
  { id: 843, german: 'verschicken', pron: 'فرشيكن', arabic: 'يرسل بالبريد أو الشحن', conj: { ich: 'verschicke', du: 'verschickst', 'er/sie/es': 'verschickt', 'wir/sie/Sie': 'verschicken', ihr: 'verschickt' } },
  { id: 844, german: 'verschlechtern', pron: 'فرشليشترن', arabic: 'يسوء/يضعف', conj: { ich: 'verschlechtere', du: 'verschlechterst', 'er/sie/es': 'verschlechtert', 'wir/sie/Sie': 'verschlechtern', ihr: 'verschlechtert' } },
  { id: 845, german: 'verschließen', pron: 'فرشليسن', arabic: 'يغلق بإحكام أو بالمفتاح', conj: { ich: 'verschließe', du: 'verschließt', 'er/sie/es': 'verschließt', 'wir/sie/Sie': 'verschließen', ihr: 'verschließt' } },
  { id: 846, german: 'verschlingen', pron: 'فرشلينغن', arabic: 'يبتلع بنهم/يلتهم', conj: { ich: 'verschlinge', du: 'verschlingst', 'er/sie/es': 'verschlingt', 'wir/sie/Sie': 'verschlingen', ihr: 'verschlingt' } },
  { id: 847, german: 'verschmutzen', pron: 'فرشموتسن', arabic: 'يلوّث', conj: { ich: 'verschmutze', du: 'verschmutzt', 'er/sie/es': 'verschmutzt', 'wir/sie/Sie': 'verschmutzen', ihr: 'verschmutzt' } },
  { id: 848, german: 'verschönern', pron: 'فرشوونرن', arabic: 'يجمّل/يحسّن المظهر', conj: { ich: 'verschönere', du: 'verschönerst', 'er/sie/es': 'verschönert', 'wir/sie/Sie': 'verschönern', ihr: 'verschönert' } },
  { id: 849, german: 'verschreiben', pron: 'فرشرايبن', arabic: 'يكتب وصفة طبية (دواء)', conj: { ich: 'verschreibe', du: 'verschreibst', 'er/sie/es': 'verschreibt', 'wir/sie/Sie': 'verschreiben', ihr: 'verschreibt' } },
  { id: 850, german: 'verschwenden', pron: 'فرشفندن', arabic: 'يهدر/يبذّر', conj: { ich: 'verschwende', du: 'verschwendest', 'er/sie/es': 'verschwendet', 'wir/sie/Sie': 'verschwenden', ihr: 'verschwendet' } },
  { id: 851, german: 'verschweigen', pron: 'فرشفايغن', arabic: 'يكتم سراً/يخفي حقيقة', conj: { ich: 'verschweige', du: 'verschweigst', 'er/sie/es': 'verschweigt', 'wir/sie/Sie': 'verschweigen', ihr: 'verschweigt' } },
  { id: 852, german: 'versehen', pron: 'فرزيحن', arabic: 'يزوّد بـ/يخطئ عن غير قصد', conj: { ich: 'versehe', du: 'versiehst', 'er/sie/es': 'versieht', 'wir/sie/Sie': 'versehen', ihr: 'verseht' } },
  { id: 853, german: 'versenden', pron: 'فرزيندن', arabic: 'يرسل طروداً أو رسائل', conj: { ich: 'versende', du: 'versendest', 'er/sie/es': 'versendet', 'wir/sie/Sie': 'versenden', ihr: 'versendet' } },
  { id: 854, german: 'versenken', pron: 'فرزينكن', arabic: 'يغرق (سفينة عمداً)', conj: { ich: 'versenke', du: 'versenkst', 'er/sie/es': 'versenkt', 'wir/sie/Sie': 'versenken', ihr: 'versenkt' } },
  { id: 855, german: 'versetzen', pron: 'فرزيتسن', arabic: 'ينقل موظفاً أو طالباً لصف أعلى', conj: { ich: 'versetze', du: 'versetzt', 'er/sie/es': 'versetzt', 'wir/sie/Sie': 'versetzen', ihr: 'versetzt' } },
  { id: 856, german: 'versiegeln', pron: 'فرزيغلن', arabic: 'يختم بالشمع أو يغلق بإحكام', conj: { ich: 'versiegele', du: 'versiegelst', 'er/sie/es': 'versiegelt', 'wir/sie/Sie': 'versiegeln', ihr: 'versiegelt' } },
  { id: 857, german: 'versinken', pron: 'فرزينكن', arabic: 'يغوص/ينغمس في تفكير', conj: { ich: 'versinke', du: 'versinkst', 'er/sie/es': 'versinkt', 'wir/sie/Sie': 'versinken', ihr: 'versinkt' } },
  { id: 858, german: 'versorgen', pron: 'فرزورغن', arabic: 'يمدّ بالاحتياجات/يعتني بـ', conj: { ich: 'versorge', du: 'versorgst', 'er/sie/es': 'versorgt', 'wir/sie/Sie': 'versorgen', ihr: 'versorgt' } },
  { id: 859, german: 'verspäten', pron: 'فرشبيتن', arabic: 'يتأخر عن الموعد', conj: { ich: 'verspäte', du: 'verspätest', 'er/sie/es': 'verspätet', 'wir/sie/Sie': 'verspäten', ihr: 'verspätet' } },
  { id: 860, german: 'verspüren', pron: 'فرشپيورن', arabic: 'يشعر بـ (ألم أو حنين)', conj: { ich: 'verspüre', du: 'verspürst', 'er/sie/es': 'verspürt', 'wir/sie/Sie': 'verspüren', ihr: 'verspürt' } }

,// أفعال إضافية جديدة بدون تكرار (861 - 920)
  { id: 861, german: 'verstauen', pron: 'فرشتاون', arabic: 'يخزّن/يوضّب في مكان مناسب', conj: { ich: 'verstaue', du: 'verstaust', 'er/sie/es': 'verstaut', 'wir/sie/Sie': 'verstauen', ihr: 'verstaut' } },
  { id: 862, german: 'verstoßen', pron: 'فرشتوسن', arabic: 'ينتهك/يخالف قاعدة أو قانوناً', conj: { ich: 'verstoße', du: 'verstößt', 'er/sie/es': 'verstößt', 'wir/sie/Sie': 'verstoßen', ihr: 'verstoßt' } },
  { id: 863, german: 'verstrahlen', pron: 'فرشتراهلن', arabic: 'يشعّ/ينشر طاقة أو إشعاعاً', conj: { ich: 'verstrahle', du: 'verstrahlst', 'er/sie/es': 'verstrahlt', 'wir/sie/Sie': 'verstrahlen', ihr: 'verstrahlt' } },
  { id: 864, german: 'verstummen', pron: 'فرشتومن', arabic: 'يخرس/يصمت فجأة', conj: { ich: 'verstumme', du: 'verstummst', 'er/sie/es': 'verstummt', 'wir/sie/Sie': 'verstummen', ihr: 'verstummt' } },
  { id: 865, german: 'versuchen', pron: 'فرزوخن', arabic: 'يجرّب/يحاول', conj: { ich: 'versuche', du: 'versuchst', 'er/sie/es': 'versucht', 'wir/sie/Sie': 'versuchen', ihr: 'versucht' } },
  { id: 866, german: 'vertiefen', pron: 'فرتيفن', arabic: 'يعمّق/يتوسع في دراسة', conj: { ich: 'vertiefe', du: 'vertiefst', 'er/sie/es': 'vertieft', 'wir/sie/Sie': 'vertiefen', ihr: 'vertieft' } },
  { id: 867, german: 'vertreiben', pron: 'فرترايبن', arabic: 'يطرد/يبدّد (مللاً أو هماً)', conj: { ich: 'vertreibe', du: 'vertreibst', 'er/sie/es': 'vertreibt', 'wir/sie/Sie': 'vertreiben', ihr: 'vertreibt' } },
  { id: 868, german: 'vertreten', pron: 'فرتريتن', arabic: 'يمثّل/ينوب عن/يدافع عن رأي', conj: { ich: 'vertrete', du: 'vertrittst', 'er/sie/es': 'vertritt', 'wir/sie/Sie': 'vertreten', ihr: 'vertretet' } },
  { id: 869, german: 'verurteilen', pron: 'فرأورتايلن', arabic: 'يدين/يحكم بالإدانة', conj: { ich: 'verurteile', du: 'verurteilst', 'er/sie/es': 'verurteilt', 'wir/sie/Sie': 'verurteilen', ihr: 'verurteilt' } },
  { id: 870, german: 'vervielfachen', pron: 'فرفيفلفاخن', arabic: 'يضاعف عدة أضعاف', conj: { ich: 'vervielfache', du: 'vervielfachst', 'er/sie/es': 'vervielfacht', 'wir/sie/Sie': 'vervielfachen', ihr: 'vervielfacht' } },
  { id: 871, german: 'vervollständigen', pron: 'فرفولشتينديغن', arabic: 'يكمّل/يستكمل بالكامل', conj: { ich: 'vervollständige', du: 'vervollständigst', 'er/sie/es': 'vervollständigt', 'wir/sie/Sie': 'vervollständigen', ihr: 'vervollständigt' } },
  { id: 872, german: 'verwalten', pron: 'فرفالتن', arabic: 'يدير شؤوناً أو ممتلكات أو بيانات', conj: { ich: 'verwalte', du: 'verwaltest', 'er/sie/es': 'verwaltet', 'wir/sie/Sie': 'verwalten', ihr: 'verwaltet' } },
  { id: 873, german: 'verwandeln', pron: 'فرفاندلن', arabic: 'يحوّل/يتحول إلى', conj: { ich: 'verwandle', du: 'verwandelst', 'er/sie/es': 'verwandelt', 'wir/sie/Sie': 'verwandeln', ihr: 'verwandelt' } },
  { id: 874, german: 'verwechseln', pron: 'فرفيكسلن', arabic: 'يخلط بين شيئين أو شخصين', conj: { ich: 'verwechsle', du: 'verwechselst', 'er/sie/es': 'verwechselt', 'wir/sie/Sie': 'verwechseln', ihr: 'verwechselt' } },
  { id: 875, german: 'verweigern', pron: 'فرفايغرن', arabic: 'يرفض بشدة (أمر أو تعاون)', conj: { ich: 'verweigere', du: 'verweigerst', 'er/sie/es': 'verweigert', 'wir/sie/Sie': 'verweigern', ihr: 'verweigert' } },
  { id: 876, german: 'verweilen', pron: 'فرفايلن', arabic: 'يمكث/يقيم لفترة', conj: { ich: 'verweile', du: 'verweilst', 'er/sie/es': 'verweilt', 'wir/sie/Sie': 'verweilen', ihr: 'verweilt' } },
  { id: 877, german: 'verweisen', pron: 'فرفايزن', arabic: 'يحيل إلى/يشير إلى مرجع', conj: { ich: 'verweise', du: 'verweist', 'er/sie/es': 'verweist', 'wir/sie/Sie': 'verweisen', ihr: 'verweist' } },
  { id: 878, german: 'verwelken', pron: 'فرفيلكن', arabic: 'يذبل (نبات أو وردة)', conj: { ich: 'verwelke', du: 'verwelkst', 'er/sie/es': 'verwelkt', 'wir/sie/Sie': 'verwelken', ihr: 'verwelkt' } },
  { id: 879, german: 'verwirklichen', pron: 'فرفيركليشن', arabic: 'يحقق حلماً أو هدفاً على أرض الواقع', conj: { ich: 'verwirkliche', du: 'verwirklichst', 'er/sie/es': 'verwirklicht', 'wir/sie/Sie': 'verwirklichen', ihr: 'verwirklicht' } },
  { id: 880, german: 'verzögern', pron: 'فرتسووغرن', arabic: 'يؤخّر/يعطّل', conj: { ich: 'verzögere', du: 'verzögerst', 'er/sie/es': 'verzögert', 'wir/sie/Sie': 'verzögern', ihr: 'verzögert' } },
  { id: 881, german: 'verzweifeln', pron: 'فرتسفايفلن', arabic: 'ييأس بشدة', conj: { ich: 'verzweifle', du: 'verzweifelst', 'er/sie/es': 'verzweifelt', 'wir/sie/Sie': 'verzweifeln', ihr: 'verzweifelt' } },
  { id: 882, german: 'vollenden', pron: 'فوليندن', arabic: 'يتمّ/ينجز بالكامل', conj: { ich: 'vollende', du: 'vollendest', 'er/sie/es': 'vollendet', 'wir/sie/Sie': 'vollenden', ihr: 'vollendet' } },
  { id: 883, german: 'vollziehen', pron: 'فولتسيهن', arabic: 'ينفّذ/يتمّ إجراءً', conj: { ich: 'vollziehe', du: 'vollziehst', 'er/sie/es': 'vollzieht', 'wir/sie/Sie': 'vollziehen', ihr: 'vollzieht' } },
  { id: 884, german: 'vorbeikommen', pron: 'فوربايكومن', arabic: 'يمرّ بزيارة سريعة', conj: { ich: 'komme vorbei', du: 'kommst vorbei', 'er/sie/es': 'kommt vorbei', 'wir/sie/Sie': 'kommen vorbei', ihr: 'kommt vorbei' } },
  { id: 885, german: 'vorbeigehen', pron: 'فوربايغيهن', arabic: 'يمرّ بجانب شخص أو مكان', conj: { ich: 'gehe vorbei', du: 'gehst vorbei', 'er/sie/es': 'geht vorbei', 'wir/sie/Sie': 'gehen vorbei', ihr: 'geht vorbei' } },
  { id: 886, german: 'vorbeugen', pron: 'فوربويغن', arabic: 'يقي/يمنع حدوث مشكلة أو مرض', conj: { ich: 'beuge vor', du: 'beugst vor', 'er/sie/es': 'beugt vor', 'wir/sie/Sie': 'beugen vor', ihr: 'beugt vor' } },
  { id: 887, german: 'vorhaben', pron: 'فورهابن', arabic: 'ينوي/يخطط لفعل شيء', conj: { ich: 'habe vor', du: 'hast vor', 'er/sie/es': 'hat vor', 'wir/sie/Sie': 'haben vor', ihr: 'habt vor' } },
  { id: 888, german: 'vorkommen', pron: 'فوركومن', arabic: 'يحدث/يوجد/يبدو غريباً', conj: { ich: 'komme vor', du: 'kommst vor', 'er/sie/es': 'kommt vor', 'wir/sie/Sie': 'kommen vor', ihr: 'kommt vor' } },
  { id: 889, german: 'vorlegen', pron: 'فورليغن', arabic: 'يقدّم وثيقة أو دليلاً', conj: { ich: 'lege vor', du: 'legst vor', 'er/sie/es': 'legt vor', 'wir/sie/Sie': 'legen vor', ihr: 'legt vor' } },
  { id: 890, german: 'vormachen', pron: 'فورماخن', arabic: 'يشرح عملياً/يُري كيف يُفعل شيء', conj: { ich: 'mache vor', du: 'machst vor', 'er/sie/es': 'macht vor', 'wir/sie/Sie': 'machen vor', ihr: 'macht vor' } },
  { id: 891, german: 'vorrücken', pron: 'فورريوكن', arabic: 'يتقدم للأمام', conj: { ich: 'rücke vor', du: 'rückst vor', 'er/sie/es': 'rückt vor', 'wir/sie/Sie': 'rücken vor', ihr: 'rückt vor' } },
  { id: 892, german: 'vorsagen', pron: 'فورزاغن', arabic: 'يُلقّن/يهمس بالإجابة', conj: { ich: 'sage vor', du: 'sagst vor', 'er/sie/es': 'sagt vor', 'wir/sie/Sie': 'sagen vor', ihr: 'sagt vor' } },
  { id: 893, german: 'vorsehen', pron: 'فورزيحن', arabic: 'ينصّ على/يخطط مسبقاً لـ', conj: { ich: 'sehe vor', du: 'siehst vor', 'er/sie/es': 'sieht vor', 'wir/sie/Sie': 'sehen vor', ihr: 'seht vor' } },
  { id: 894, german: 'vorsetzen', pron: 'فورزيتسن', arabic: 'يقدّم طعاماً أو يضع أمامه', conj: { ich: 'setze vor', du: 'setzt vor', 'er/sie/es': 'setzt vor', 'wir/sie/Sie': 'setzen vor', ihr: 'setzt vor' } },
  { id: 895, german: 'vorsichtig sein', pron: 'فورزيشتيغ زاين', arabic: 'يكون حذراً', conj: { ich: 'bin vorsichtig', du: 'bist vorsichtig', 'er/sie/es': 'ist vorsichtig', 'wir/sie/Sie': 'sind vorsichtig', ihr: 'seid vorsichtig' } },
  { id: 896, german: 'vorspielen', pron: 'فورشبيلن', arabic: 'يعزف أمام شخص أو لجنة', conj: { ich: 'spiele vor', du: 'spielst vor', 'er/sie/es': 'spielt vor', 'wir/sie/Sie': 'spielen vor', ihr: 'spielt vor' } },
  { id: 897, german: 'vorstellen', pron: 'فورشتيلن', arabic: 'يتخيل/يعرّف شخصاً بآخر', conj: { ich: 'stelle vor', du: 'stellst vor', 'er/sie/es': 'stellt vor', 'wir/sie/Sie': 'stellen vor', ihr: 'stellt vor' } },
  { id: 898, german: 'vorstoßen', pron: 'فورشتوسن', arabic: 'يتوغل/ينطلق للأمام', conj: { ich: 'stoße vor', du: 'stößt vor', 'er/sie/es': 'stößt vor', 'wir/sie/Sie': 'stoßen vor', ihr: 'stoßt vor' } },
  { id: 899, german: 'vortäuschen', pron: 'فورتويشن', arabic: 'يتظاهر بـ/يختلق', conj: { ich: 'täusche vor', du: 'täuscht vor', 'er/sie/es': 'täuscht vor', 'wir/sie/Sie': 'täuschen vor', ihr: 'täuscht vor' } },
  { id: 900, german: 'vortragen', pron: 'فورتراغن', arabic: 'يلقي عرضاً أو محاضرة أو شعراً', conj: { ich: 'trage vor', du: 'trägst vor', 'er/sie/es': 'trägt vor', 'wir/sie/Sie': 'tragen vor', ihr: 'tragt vor' } },
  { id: 901, german: 'vorwarnen', pron: 'فورفارنن', arabic: 'يحذّر مسبقاً', conj: { ich: 'warne vor', du: 'warnst vor', 'er/sie/es': 'warnt vor', 'wir/sie/Sie': 'warnen vor', ihr: 'warnt vor' } },
  { id: 902, german: 'vorwerfen', pron: 'فورفيرفن', arabic: 'يلوم/يوجّه عتاباً', conj: { ich: 'werfe vor', du: 'wirfst vor', 'er/sie/es': 'wirft vor', 'wir/sie/Sie': 'werfen vor', ihr: 'werft vor' } },
  { id: 903, german: 'vorzeigen', pron: 'فورتسايغن', arabic: 'يبرز/يُري وثيقة أو تذكرة', conj: { ich: 'zeige vor', du: 'zeigst vor', 'er/sie/es': 'zeigt vor', 'wir/sie/Sie': 'zeigen vor', ihr: 'zeigt vor' } },
  { id: 904, german: 'wagen', pron: 'فاغن', arabic: 'يجرؤ على/يغامر', conj: { ich: 'wage', du: 'wagst', 'er/sie/es': 'wagt', 'wir/sie/Sie': 'wagen', ihr: 'wagt' } },
  { id: 905, german: 'wälzen', pron: 'فيلتسن', arabic: 'يتقلّب/يقلّب صفحات', conj: { ich: 'wälze', du: 'wälzt', 'er/sie/es': 'wälzt', 'wir/sie/Sie': 'wälzen', ihr: 'wälzt' } },
  { id: 906, german: 'wandeln', pron: 'فاندلن', arabic: 'يتحوّل/يسير متمهلاً', conj: { ich: 'wandle', du: 'wandelst', 'er/sie/es': 'wandelt', 'wir/sie/Sie': 'wandeln', ihr: 'wandelt' } },
  { id: 907, german: 'warnen', pron: 'فارنن', arabic: 'ينذر/يحذّر من خطر', conj: { ich: 'warne', du: 'warnst', 'er/sie/es': 'warnt', 'wir/sie/Sie': 'warnen', ihr: 'warnt' } },
  { id: 908, german: 'waten', pron: 'فاتن', arabic: 'يخوض في الماء أو الطين', conj: { ich: 'wate', du: 'watest', 'er/sie/es': 'watet', 'wir/sie/Sie': 'waten', ihr: 'watet' } },
  { id: 909, german: 'wehren', pron: 'فيرن', arabic: 'يدفع عن نفسه/يقاوم', conj: { ich: 'wehre', du: 'wehrst', 'er/sie/es': 'wehrt', 'wir/sie/Sie': 'wehren', ihr: 'wehrt' } },
  { id: 910, german: 'weichen', pron: 'فايشن', arabic: 'يتراجع/ينحرف/يبتعد', conj: { ich: 'weiche', du: 'weichst', 'er/sie/es': 'weicht', 'wir/sie/Sie': 'weichen', ihr: 'weicht' } },
  { id: 911, german: 'weihen', pron: 'فاين', arabic: 'يكرّس/يفتتح رسمياً', conj: { ich: 'weihe', du: 'weihst', 'er/sie/es': 'weiht', 'wir/sie/Sie': 'weihen', ihr: 'weiht' } },
  { id: 912, german: 'weisen', pron: 'فايزن', arabic: 'يشير/يدلّ/يرشد', conj: { ich: 'weise', du: 'weist', 'er/sie/es': 'weist', 'wir/sie/Sie': 'weisen', ihr: 'weist' } },
  { id: 913, german: 'welken', pron: 'فيلكن', arabic: 'يذبل', conj: { ich: 'welke', du: 'welkst', 'er/sie/es': 'welkt', 'wir/sie/Sie': 'welken', ihr: 'welkt' } },
  { id: 914, german: 'wetten', pron: 'فيتن', arabic: 'يراهن', conj: { ich: 'wette', du: 'wettest', 'er/sie/es': 'wettet', 'wir/sie/Sie': 'wetten', ihr: 'wettet' } },
  { id: 915, german: 'widersprechen', pron: 'فيدرشپريشن', arabic: 'يعارض/يناقض', conj: { ich: 'widerspreche', du: 'widersprichst', 'er/sie/es': 'widerspricht', 'wir/sie/Sie': 'widersprechen', ihr: 'widersprecht' } },
  { id: 916, german: 'widerstehen', pron: 'فيدرشتيهن', arabic: 'يقاوم/يصمد أمام', conj: { ich: 'widerstehe', du: 'widerstehst', 'er/sie/es': 'widersteht', 'wir/sie/Sie': 'widerstehen', ihr: 'widersteht' } },
  { id: 917, german: 'widmen', pron: 'فيدمن', arabic: 'يهدي عملاً أو كتاباً', conj: { ich: 'widme', du: 'widmest', 'er/sie/es': 'widmet', 'wir/sie/Sie': 'widmen', ihr: 'widmet' } },
  { id: 918, german: 'wimmeln', pron: 'فيميلن', arabic: 'يعجّ/يكتظ بـ', conj: { ich: 'wimmle', du: 'wimmelst', 'er/sie/es': 'wimmelt', 'wir/sie/Sie': 'wimmeln', ihr: 'wimmelt' } },
  { id: 919, german: 'winzeln', pron: 'فينتسلن', arabic: 'يئنّ بصوت خافت/يستعطف', conj: { ich: 'winzle', du: 'winzelst', 'er/sie/es': 'winzelt', 'wir/sie/Sie': 'winzeln', ihr: 'winzelt' } },
  { id: 920, german: 'wogen', pron: 'فوغن', arabic: 'يتموّج/يضطرب', conj: { ich: 'woge', du: 'wogst', 'er/sie/es': 'wogt', 'wir/sie/Sie': 'wogen', ihr: 'wogt' } },
,// أفعال إضافية جديدة بدون تكرار (921 - 980)
  { id: 921, german: 'wölben', pron: 'فولبن', arabic: 'يقبّب/ينحني على شكل قوس', conj: { ich: 'wölbe', du: 'wölbst', 'er/sie/es': 'wölbt', 'wir/sie/Sie': 'wölben', ihr: 'wölbt' } },
  { id: 922, german: 'wuchern', pron: 'فوخرن', arabic: 'ينمو بكثافة أو ينتشر بسرعة', conj: { ich: 'wuchere', du: 'wucherst', 'er/sie/es': 'wuchert', 'wir/sie/Sie': 'wuchern', ihr: 'wuchert' } },
  { id: 923, german: 'wühlen', pron: 'فيولن', arabic: 'ينبش/يقلّب في الأشياء بحثاً', conj: { ich: 'wühle', du: 'wühlst', 'er/sie/es': 'wühlt', 'wir/sie/Sie': 'wühlen', ihr: 'wühlt' } },
  { id: 924, german: 'wundern', pron: 'فوندرن', arabic: 'يتعجب/يستغرب', conj: { ich: 'wundere', du: 'wunderst', 'er/sie/es': 'wundert', 'wir/sie/Sie': 'wundern', ihr: 'wundert' } },
  { id: 925, german: 'würdigen', pron: 'فيورديغن', arabic: 'يقدّر قيمة/يثمّن', conj: { ich: 'würdige', du: 'würdigst', 'er/sie/es': 'würdigt', 'wir/sie/Sie': 'würdigen', ihr: 'würdigt' } },
  { id: 926, german: 'würzen', pron: 'فيورتسن', arabic: 'يتبّل بالطعام/يضيف بهارات', conj: { ich: 'würze', du: 'würzt', 'er/sie/es': 'würzt', 'wir/sie/Sie': 'würzen', ihr: 'würzt' } },
  { id: 927, german: 'zanken', pron: 'تسانكن', arabic: 'يتشاحن/يتناقر', conj: { ich: 'zanke', du: 'zankst', 'er/sie/es': 'zankt', 'wir/sie/Sie': 'zanken', ihr: 'zankt' } },
  { id: 928, german: 'zaubern', pron: 'تساوبرن', arabic: 'يسحر/يأتي بشيء مذهل', conj: { ich: 'zaubere', du: 'zauberst', 'er/sie/es': 'zaubert', 'wir/sie/Sie': 'zaubern', ihr: 'zaubert' } },
  { id: 929, german: 'zerbrechen', pron: 'تسيربريشن', arabic: 'يكسر شيئاً هشاً', conj: { ich: 'zerbreche', du: 'zerbrichst', 'er/sie/es': 'zerbricht', 'wir/sie/Sie': 'zerbrechen', ihr: 'zerbrecht' } },
  { id: 930, german: 'zerdrücken', pron: 'تسيردريوكن', arabic: 'يسحق/يعصر حتى يتهشم', conj: { ich: 'zerdrücke', du: 'zerdrückst', 'er/sie/es': 'zerdrückt', 'wir/sie/Sie': 'zerdrücken', ihr: 'zerdrückt' } },
  { id: 931, german: 'zerfallen', pron: 'تسيرفالن', arabic: 'يتفكك/ينهار/يتداعى', conj: { ich: 'zerfalle', du: 'zerfällst', 'er/sie/es': 'zerfällt', 'wir/sie/Sie': 'zerfallen', ihr: 'zerfallt' } },
  { id: 932, german: 'zerfleischen', pron: 'تسيرفلايشن', arabic: 'يمزّق إرباً', conj: { ich: 'zerfleische', du: 'zerfleischst', 'er/sie/es': 'zerfleischt', 'wir/sie/Sie': 'zerfleischen', ihr: 'zerfleischt' } },
  { id: 933, german: 'zergliedern', pron: 'تسيرغليرن', arabic: 'يحلّل بالتفصيل/يشرح', conj: { ich: 'zergliedere', du: 'zergliederst', 'er/sie/es': 'zergliedert', 'wir/sie/Sie': 'zergliedern', ihr: 'zergliedert' } },
  { id: 934, german: 'zerkratzen', pron: 'تسيركراتسن', arabic: 'يخدش بشدة', conj: { ich: 'zerkratze', du: 'zerkratzt', 'er/sie/es': 'zerkratzt', 'wir/sie/Sie': 'zerkratzen', ihr: 'zerkratzt' } },
  { id: 935, german: 'zerlegen', pron: 'تسيرليغن', arabic: 'يفكّك إلى أجزاء/يقطّع لحماً', conj: { ich: 'zerlege', du: 'zerlegst', 'er/sie/es': 'zerlegt', 'wir/sie/Sie': 'zerlegen', ihr: 'zerlegt' } },
  { id: 936, german: 'zermalmen', pron: 'تسيرمالمين', arabic: 'يسحق/يطحن', conj: { ich: 'zermalme', du: 'zermalmst', 'er/sie/es': 'zermalmt', 'wir/sie/Sie': 'zermalmen', ihr: 'zermalmt' } },
  { id: 937, german: 'zerreißen', pron: 'تسيررايسن', arabic: 'يمزّق/ينقطع بقوة', conj: { ich: 'zerreiße', du: 'zerreißt', 'er/sie/es': 'zerreißt', 'wir/sie/Sie': 'zerreißen', ihr: 'zerreißt' } },
  { id: 938, german: 'zerschlagen', pron: 'تسيرشلاغن', arabic: 'يحطّم بالضرب/يبدّد', conj: { ich: 'zerschlage', du: 'zerschlägst', 'er/sie/es': 'zerschlägt', 'wir/sie/Sie': 'zerschlagen', ihr: 'zerschlagt' } },
  { id: 939, german: 'zerschneiden', pron: 'تسيرشنايدن', arabic: 'يقطّع إلى قطع صغيرة', conj: { ich: 'zerschneide', du: 'zerschneidest', 'er/sie/es': 'zerschneidet', 'wir/sie/Sie': 'zerschneiden', ihr: 'zerschneidet' } },
  { id: 940, german: 'zersplittern', pron: 'تسيرشپليترن', arabic: 'يتشظّى/يتفتت', conj: { ich: 'zersplittere', du: 'zersplitterst', 'er/sie/es': 'zersplittert', 'wir/sie/Sie': 'zersplittern', ihr: 'zersplittert' } },
  { id: 941, german: 'zerstreuen', pron: 'تسيرشتروين', arabic: 'يبدّد/يشتّت (قلقاً أو تركيزاً)', conj: { ich: 'zerstreue', du: 'zerstreust', 'er/sie/es': 'zerstreut', 'wir/sie/Sie': 'zerstreuen', ihr: 'zerstreut' } },
  { id: 942, german: 'zertrümmern', pron: 'تسيرتريومرن', arabic: 'يدمّر بالكامل/يحطّم', conj: { ich: 'zertrümmere', du: 'zertrümmerst', 'er/sie/es': 'zertrümmert', 'wir/sie/Sie': 'zertrümmern', ihr: 'zertrümmert' } },
  { id: 943, german: 'ziehen', pron: 'تسيهن', arabic: 'يشدّ/ينتقل/يغلي ببطء', conj: { ich: 'ziehe', du: 'ziehst', 'er/sie/es': 'zieht', 'wir/sie/Sie': 'ziehen', ihr: 'zieht' } },
  { id: 944, german: 'zielen', pron: 'تسيلن', arabic: 'يصوّب/يهدف إلى', conj: { ich: 'ziele', du: 'zielst', 'er/sie/es': 'zielt', 'wir/sie/Sie': 'zielen', ihr: 'zielt' } },
  { id: 945, german: 'zittern', pron: 'تسيتيرن', arabic: 'يرتجف/يرتعش', conj: { ich: 'zittere', du: 'zitterst', 'er/sie/es': 'zittert', 'wir/sie/Sie': 'zittern', ihr: 'zittert' } },
  { id: 946, german: 'zucken', pron: 'تسوكن', arabic: 'ينتفض/يرتعش فجأة', conj: { ich: 'zucke', du: 'zuckst', 'er/sie/es': 'zuckt', 'wir/sie/Sie': 'zucken', ihr: 'zuckt' } },
  { id: 947, german: 'züchten', pron: 'تسيوشتن', arabic: 'يربّي حيوانات أو يزرع نباتات', conj: { ich: 'züchte', du: 'züchtest', 'er/sie/es': 'züchtet', 'wir/sie/Sie': 'züchten', ihr: 'züchtet' } },
  { id: 948, german: 'zücken', pron: 'تسيوكن', arabic: 'يستلّ أو يخرج بسرعة', conj: { ich: 'zücke', du: 'zückst', 'er/sie/es': 'zückt', 'wir/sie/Sie': 'zücken', ihr: 'zückt' } },
  { id: 949, german: 'zufügen', pron: 'تسوفيوغن', arabic: 'يلحق أذى أو ضرراً بـ', conj: { ich: 'füge zu', du: 'fügst zu', 'er/sie/es': 'fügt zu', 'wir/sie/Sie': 'fügen zu', ihr: 'fügt zu' } },
  { id: 950, german: 'zugreifen', pron: 'تسوغرايفن', arabic: 'يمدّ يده ليأخذ/يستغل فرصة', conj: { ich: 'greife zu', du: 'greifst zu', 'er/sie/es': 'greift zu', 'wir/sie/Sie': 'greifen zu', ihr: 'greift zu' } },
  { id: 951, german: 'zuhalten', pron: 'تسوهالتن', arabic: 'يغلق بيده/يصمد', conj: { ich: 'halte zu', du: 'hältst zu', 'er/sie/es': 'hält zu', 'wir/sie/Sie': 'halten zu', ihr: 'haltet zu' } },
  { id: 952, german: 'zuklappen', pron: 'تسوكلاپن', arabic: 'يطبق أو يغلق شيئاً مطوياً', conj: { ich: 'klappe zu', du: 'klappst zu', 'er/sie/es': 'klappt zu', 'wir/sie/Sie': 'klappen zu', ihr: 'klappt zu' } },
  { id: 953, german: 'zulassen', pron: 'تسولاسن', arabic: 'يسمح بـ/يجيز/يقبل', conj: { ich: 'lasse zu', du: 'lässt zu', 'er/sie/es': 'lässt zu', 'wir/sie/Sie': 'lassen zu', ihr: 'lasst zu' } },
  { id: 954, german: 'zulegen', pron: 'تسوليغن', arabic: 'يقتني شيئاً جديداً/يزداد', conj: { ich: 'lege zu', du: 'legst zu', 'er/sie/es': 'legt zu', 'wir/sie/Sie': 'legen zu', ihr: 'legt zu' } },
  { id: 955, german: 'zumachen', pron: 'تسوماخن', arabic: 'يغلق باباً أو نافذة', conj: { ich: 'mache zu', du: 'machst zu', 'er/sie/es': 'macht zu', 'wir/sie/Sie': 'machen zu', ihr: 'macht zu' } },
  { id: 956, german: 'zunehmen', pron: 'تسونيمن', arabic: 'يزيد في الوزن أو العدد', conj: { ich: 'nehme zu', du: 'nimmst zu', 'er/sie/es': 'nimmt zu', 'wir/sie/Sie': 'nehmen zu', ihr: 'nehmt zu' } },
  { id: 957, german: 'zuordnen', pron: 'تسو أوردنن', arabic: 'يصنّف أو ينسب إلى فئة', conj: { ich: 'ordne zu', du: 'ordnest zu', 'er/sie/es': 'ordnet zu', 'wir/sie/Sie': 'ordnen zu', ihr: 'ordnet zu' } },
  { id: 958, german: 'zurückbleiben', pron: 'تسوروك بلايبن', arabic: 'يتأخر عن الركب أو يتخلف', conj: { ich: 'bleibe zurück', du: 'bleibst zurück', 'er/sie/es': 'bleibt zurück', 'wir/sie/Sie': 'bleiben zurück', ihr: 'bleibt zurück' } },
  { id: 959, german: 'zurückbringen', pron: 'تسوروك برينغن', arabic: 'يردّ شيئاً إلى مكانه أو صاحبه', conj: { ich: 'bringe zurück', du: 'bringst zurück', 'er/sie/es': 'bringt zurück', 'wir/sie/Sie': 'bringen zurück', ihr: 'bringt zurück' } },
  { id: 960, german: 'zurückfahren', pron: 'تسوروك فارن', arabic: 'يرجع بالسيارة أو القطار', conj: { ich: 'fahre zurück', du: 'fährst zurück', 'er/sie/es': 'fährt zurück', 'wir/sie/Sie': 'fahren zurück', ihr: 'fahrt zurück' } },
  { id: 961, german: 'zurückfallen', pron: 'تسوروك فالن', arabic: 'يتراجع أو ينتكس', conj: { ich: 'falle zurück', du: 'fällst zurück', 'er/sie/es': 'fällt zurück', 'wir/sie/Sie': 'fallen zurück', ihr: 'fallt zurück' } },
  { id: 962, german: 'zurückfinden', pron: 'تسوروك فيندن', arabic: 'يجد طريق العودة', conj: { ich: 'finde zurück', du: 'findest zurück', 'er/sie/es': 'findet zurück', 'wir/sie/Sie': 'finden zurück', ihr: 'findet zurück' } },
  { id: 963, german: 'zurückgehen', pron: 'تسوروك غيهن', arabic: 'يعود للخلف أو يتراجع', conj: { ich: 'gehe zurück', du: 'gehst zurück', 'er/sie/es': 'geht zurück', 'wir/sie/Sie': 'gehen zurück', ihr: 'geht zurück' } },
  { id: 964, german: 'zurückhalten', pron: 'تسوروك هالتن', arabic: 'يكبح جماحه أو يحبس شيئاً', conj: { ich: 'halte zurück', du: 'hältst zurück', 'er/sie/es': 'hält zurück', 'wir/sie/Sie': 'halten zurück', ihr: 'haltet zurück' } },
  { id: 965, german: 'zurückkehren', pron: 'تسوروك كيرن', arabic: 'يرجع إلى وطنه أو مكانه', conj: { ich: 'kehre zurück', du: 'kehrst zurück', 'er/sie/es': 'kehrt zurück', 'wir/sie/Sie': 'kehren zurück', ihr: 'kehrt zurück' } },
  { id: 966, german: 'zurücklegen', pron: 'تسوروك ليغن', arabic: 'يقطع مسافة أو يدّخر مالاً', conj: { ich: 'lege zurück', du: 'legst zurück', 'er/sie/es': 'legt zurück', 'wir/sie/Sie': 'legen zurück', ihr: 'legt zurück' } },
  { id: 967, german: 'zurücknehmen', pron: 'تسوروك نيمن', arabic: 'يسحب كلامه أو يسترد شيئاً', conj: { ich: 'nehme zurück', du: 'nimmst zurück', 'er/sie/es': 'nimmt zurück', 'wir/sie/Sie': 'nehmen zurück', ihr: 'nehmt zurück' } },
  { id: 968, german: 'zurückrufen', pron: 'تسوروك روفن', arabic: 'يعاود الاتصال هاتفياً', conj: { ich: 'rufe zurück', du: 'rufst zurück', 'er/sie/es': 'ruft zurück', 'wir/sie/Sie': 'rufen zurück', ihr: 'ruft zurück' } },
  { id: 969, german: 'zurückschicken', pron: 'تسوروك شيكن', arabic: 'يرسل شيئاً مرة أخرى إلى مرسله', conj: { ich: 'schicke zurück', du: 'schickst zurück', 'er/sie/es': 'schickt zurück', 'wir/sie/Sie': 'schicken zurück', ihr: 'schickt zurück' } },
  { id: 970, german: 'zurückziehen', pron: 'تسوروك تسيهن', arabic: 'ينسحب أو يسحب شيئاً للخلف', conj: { ich: 'ziehe zurück', du: 'ziehst zurück', 'er/sie/es': 'zieht zurück', 'wir/sie/Sie': 'ziehen zurück', ihr: 'zieht zurück' } },
  { id: 971, german: 'zusagen', pron: 'تسوزاغن', arabic: 'يوافق على دعوة أو يَعِد بقبولها', conj: { ich: 'sage zu', du: 'sagst zu', 'er/sie/es': 'sagt zu', 'wir/sie/Sie': 'sagen zu', ihr: 'sagt zu' } },
  { id: 972, german: 'zuschauen', pron: 'تسوشاون', arabic: 'يشاهد أو يتابع ما يحدث', conj: { ich: 'schaue zu', du: 'schaust zu', 'er/sie/es': 'schaut zu', 'wir/sie/Sie': 'schauen zu', ihr: 'schaut zu' } },
  { id: 973, german: 'zusehen', pron: 'تسوزيحن', arabic: 'يراقب أو يشاهد عن كثب', conj: { ich: 'sehe zu', du: 'siehst zu', 'er/sie/es': 'sieht zu', 'wir/sie/Sie': 'sehen zu', ihr: 'seht zu' } },
  { id: 974, german: 'zuschlagen', pron: 'تسوشلاغن', arabic: 'يصفع أو يغلق بقوة أو ينقضّ', conj: { ich: 'schlage zu', du: 'schlägst zu', 'er/sie/es': 'schlägt zu', 'wir/sie/Sie': 'schlagen zu', ihr: 'schlagt zu' } },
  { id: 975, german: 'zuschließen', pron: 'تسوشليسن', arabic: 'يقفل الباب بالمفتاح', conj: { ich: 'schließe zu', du: 'schließt zu', 'er/sie/es': 'schließt zu', 'wir/sie/Sie': 'schließen zu', ihr: 'schließt zu' } },
  { id: 976, german: 'zusenden', pron: 'تسوزيندن', arabic: 'يبعث أو يرسل شيئاً إلى طرف معين', conj: { ich: 'sende zu', du: 'sendest zu', 'er/sie/es': 'sendet zu', 'wir/sie/Sie': 'senden zu', ihr: 'sendet zu' } },
  { id: 977, german: 'zuspitzen', pron: 'تسوشبيتسن', arabic: 'يتأزم أو يشتدّ أو يبرّي رأساً', conj: { ich: 'spitze zu', du: 'spitzt zu', 'er/sie/es': 'spitzt zu', 'wir/sie/Sie': 'spitzen zu', ihr: 'spitzt zu' } },
  { id: 978, german: 'zustande kommen', pron: 'تسُوشتانده كومن', arabic: 'يتحقق أو يتمّ إبرامه', conj: { ich: 'komme zustande', du: 'kommst zustande', 'er/sie/es': 'kommt zustande', 'wir/sie/Sie': 'kommen zustande', ihr: 'kommt zustande' } },
  { id: 979, german: 'zuteilen', pron: 'تسوتايلن', arabic: 'يخصّص أو يوزّع حصصاً', conj: { ich: 'teile zu', du: 'teilst zu', 'er/sie/es': 'teilt zu', 'wir/sie/Sie': 'teilen zu', ihr: 'teilt zu' } },
  { id: 980, german: 'zutreffen', pron: 'تسوتريفن', arabic: 'ينطبق أو يكون صحيحاً', conj: { ich: 'treffe zu', du: 'triffst zu', 'er/sie/es': 'trifft zu', 'wir/sie/Sie': 'treffen zu', ihr: 'trefft zu' } }
  ,// أفعال إضافية جديدة بدون تكرار (981 - 1040)
  { id: 981, german: 'zuwenden', pron: 'تسوفندن', arabic: 'يتجه نحو/يمنح اهتماماً', conj: { ich: 'wende zu', du: 'wendest zu', 'er/sie/es': 'wendet zu', 'wir/sie/Sie': 'wenden zu', ihr: 'wendet zu' } },
  { id: 982, german: 'zwängen', pron: 'تسفينغن', arabic: 'يحشر أو يضغط بقوة في مكان ضيق', conj: { ich: 'zwänge', du: 'zwängst', 'er/sie/es': 'zwängt', 'wir/sie/Sie': 'zwängen', ihr: 'zwängt' } },
  { id: 983, german: 'zweifeln', pron: 'تسفايفلن', arabic: 'يشكّ أو يرتاب', conj: { ich: 'zweifle', du: 'zweifelst', 'er/sie/es': 'zweifelt', 'wir/sie/Sie': 'zweifeln', ihr: 'zweifelt' } },
  { id: 984, german: 'zwingen', pron: 'تسفينغن', arabic: 'يجبر أو يُكره على فعل شيء', conj: { ich: 'zwinge', du: 'zwingst', 'er/sie/es': 'zwingt', 'wir/sie/Sie': 'zwingen', ihr: 'zwingt' } },
  { id: 985, german: 'abändern', pron: 'آپإندرن', arabic: 'يعدّل أو يغيّر جزئياً', conj: { ich: 'ändere ab', du: 'änderst ab', 'er/sie/es': 'ändert ab', 'wir/sie/Sie': 'ändern ab', ihr: 'ändert ab' } },
  { id: 986, german: 'abdecken', pron: 'آپديكن', arabic: 'يغطّي أو يوفّر تغطية لـ', conj: { ich: 'decke ab', du: 'deckst ab', 'er/sie/es': 'deckt ab', 'wir/sie/Sie': 'decken ab', ihr: 'deckt ab' } },
  { id: 987, german: 'abdrücken', pron: 'آپدريوكن', arabic: 'يضغط على الزناد أو يطبع بصمة', conj: { ich: 'drücke ab', du: 'drückst ab', 'er/sie/es': 'drückt ab', 'wir/sie/Sie': 'drücken ab', ihr: 'drückt ab' } },
  { id: 988, german: 'abfertigen', pron: 'آپفيرتيغن', arabic: 'ينجز إجراءات السفر أو العملاء', conj: { ich: 'fertige ab', du: 'fertigst ab', 'er/sie/es': 'fertigt ab', 'wir/sie/Sie': 'fertigen ab', ihr: 'fertigt ab' } },
  { id: 989, german: 'abfliegen', pron: 'آپفليغن', arabic: 'تقلع الطائرة أو يغادر جواً', conj: { ich: 'fliege ab', du: 'fliegst ab', 'er/sie/es': 'fliegt ab', 'wir/sie/Sie': 'fliegen ab', ihr: 'fliegt ab' } },
  { id: 990, german: 'abgeben', pron: 'آپغيبن', arabic: 'يسلّم ورقة أو يدلي بصوته', conj: { ich: 'gebe ab', du: 'gibst ab', 'er/sie/es': 'gibt ab', 'wir/sie/Sie': 'geben ab', ihr: 'gebt ab' } },
  { id: 991, german: 'abgewöhnen', pron: 'آپغفوونن', arabic: 'يقلع عن عادة سيئة أو يفطمه', conj: { ich: 'gewöhne ab', du: 'gewöhnst ab', 'er/sie/es': 'gewöhnt ab', 'wir/sie/Sie': 'gewöhnen ab', ihr: 'gewöhnt ab' } },
  { id: 992, german: 'abgrenzen', pron: 'آپغرينتسن', arabic: 'يحدّد فاصلاً أو يميّز بوضوح', conj: { ich: 'grenze ab', du: 'grenzt ab', 'er/sie/es': 'grenzt ab', 'wir/sie/Sie': 'grenzen ab', ihr: 'grenzt ab' } },
  { id: 993, german: 'abhaken', pron: 'آپهاكن', arabic: 'يضع علامة صح أو ينهي مهمة من قائمة', conj: { ich: 'hake ab', du: 'hakst ab', 'er/sie/es': 'hakt ab', 'wir/sie/Sie': 'haken ab', ihr: 'hakt ab' } },
  { id: 994, german: 'abhalten', pron: 'آپهالتن', arabic: 'يعقد اجتماعاً أو يثني شخصاً عن أمر', conj: { ich: 'halte ab', du: 'hältst ab', 'er/sie/es': 'hält ab', 'wir/sie/Sie': 'halten ab', ihr: 'haltet ab' } },
  { id: 995, german: 'abheben', pron: 'آپهيبن', arabic: 'يسحب مالاً أو تقلع طائرة', conj: { ich: 'hebe ab', du: 'hebst ab', 'er/sie/es': 'hebt ab', 'wir/sie/Sie': 'heben ab', ihr: 'hebt ab' } },
  { id: 996, german: 'abhelfen', pron: 'آپهيلفن', arabic: 'يعالج مشكلة أو يزيل خللاً', conj: { ich: 'helfe ab', du: 'hilfst ab', 'er/sie/es': 'hilft ab', 'wir/sie/Sie': 'helfen ab', ihr: 'helft ab' } },
  { id: 997, german: 'abkühlen', pron: 'آپكيولن', arabic: 'يبرّد أو يبرد', conj: { ich: 'kühle ab', du: 'kühlst ab', 'er/sie/es': 'kühlt ab', 'wir/sie/Sie': 'kühlen ab', ihr: 'kühlt ab' } },
  { id: 998, german: 'ablaufen', pron: 'آپلاوفن', arabic: 'ينتهي صلاحيته أو يسير مجراه', conj: { ich: 'laufe ab', du: 'läufst ab', 'er/sie/es': 'läuft ab', 'wir/sie/Sie': 'laufen ab', ihr: 'lauft ab' } },
  { id: 999, german: 'ablegen', pron: 'آپليغن', arabic: 'يؤدي امتحاناً أو يخلع معطفاً أو يبحر', conj: { ich: 'lege ab', du: 'legst ab', 'er/sie/es': 'legt ab', 'wir/sie/Sie': 'legen ab', ihr: 'legt ab' } },
  { id: 1000, german: 'abmelden', pron: 'آپميلدن', arabic: 'يلغي اشتراكاً أو يبلّغ بمغادرة', conj: { ich: 'melde ab', du: 'meldest ab', 'er/sie/es': 'meldet ab', 'wir/sie/Sie': 'melden ab', ihr: 'meldet ab' } },
  { id: 1001, german: 'abmessen', pron: 'آپميسن', arabic: 'يقيس بدقة كمية أو طولاً', conj: { ich: 'messe ab', du: 'misst ab', 'er/sie/es': 'misst ab', 'wir/sie/Sie': 'messen ab', ihr: 'messt ab' } },
  { id: 1002, german: 'abonnieren', pron: 'آپونيرن', arabic: 'يشترك في خدمة أو قناة أو مجلة', conj: { ich: 'abonniere', du: 'abonnierst', 'er/sie/es': 'abonniert', 'wir/sie/Sie': 'abonnieren', ihr: 'abonniert' } },
  { id: 1003, german: 'abrechnen', pron: 'آپريشنن', arabic: 'يحاسب أو يصفّي حساباً مالياً', conj: { ich: 'rechne ab', du: 'rechnest ab', 'er/sie/es': 'rechnet ab', 'wir/sie/Sie': 'rechnen ab', ihr: 'rechnet ab' } },
  { id: 1004, german: 'abreisen', pron: 'آپرايزن', arabic: 'يرحل أو يغادر مكان إقامة', conj: { ich: 'reise ab', du: 'reist ab', 'er/sie/es': 'reist ab', 'wir/sie/Sie': 'reisen ab', ihr: 'reist ab' } },
  { id: 1005, german: 'abrunden', pron: 'آپروندن', arabic: 'يقرّب رقماً للأسفل أو يختتم عملاً', conj: { ich: 'runde ab', du: 'rundest ab', 'er/sie/es': 'rundet ab', 'wir/sie/Sie': 'abrunden', ihr: 'rundet ab' } },
  { id: 1006, german: 'abschalten', pron: 'آپشالتن', arabic: 'يفصل التيار أو يصفّي ذهنه', conj: { ich: 'schalte ab', du: 'schaltest ab', 'er/sie/es': 'schaltet ab', 'wir/sie/Sie': 'schalten ab', ihr: 'schaltet ab' } },
  { id: 1007, german: 'abschätzen', pron: 'آپشيتسن', arabic: 'يقدّر قيمة أو مدة تقريباً', conj: { ich: 'schätze ab', du: 'schätzt ab', 'er/sie/es': 'schätzt ab', 'wir/sie/Sie': 'schätzen ab', ihr: 'schätzt ab' } },
  { id: 1008, german: 'abschließen', pron: 'آپشليسن', arabic: 'يبرم عقداً أو يقفل بالمفتاح أو ينهي مرحلة', conj: { ich: 'schließe ab', du: 'schließt ab', 'er/sie/es': 'schließt ab', 'wir/sie/Sie': 'schließen ab', ihr: 'schließt ab' } },
  { id: 1009, german: 'abschneiden', pron: 'آپشنايدن', arabic: 'يقطع جزءاً أو يبلي حسناً/سيئاً في أداء', conj: { ich: 'schneide ab', du: 'schneidest ab', 'er/sie/es': 'schneidet ab', 'wir/sie/Sie': 'schneiden ab', ihr: 'schneidet ab' } },
  { id: 1010, german: 'abschrauben', pron: 'آپشراوبن', arabic: 'يفكّ برغياً', conj: { ich: 'schraube ab', du: 'schraubst ab', 'er/sie/es': 'schraubt ab', 'wir/sie/Sie': 'schrauben ab', ihr: 'schraubt ab' } },
  { id: 1011, german: 'absehen', pron: 'آپزيحن', arabic: 'يتوقع نتيجة أو يتغاضى عن أمر', conj: { ich: 'sehe ab', du: 'siehst ab', 'er/sie/es': 'sieht ab', 'wir/sie/Sie': 'sehen ab', ihr: 'seht ab' } },
  { id: 1012, german: 'absetzen', pron: 'آپزيتسن', arabic: 'ينزّل راكباً أو يعزل مسؤولاً أو يخصم ضريبياً', conj: { ich: 'setze ab', du: 'setzt ab', 'er/sie/es': 'setzt ab', 'wir/sie/Sie': 'absetzen', ihr: 'setzt ab' } },
  { id: 1013, german: 'absichern', pron: 'آپزيشرن', arabic: 'يؤمّن أو يحمي ضد مخاطر', conj: { ich: 'sichere ab', du: 'sicherst ab', 'er/sie/es': 'sichert ab', 'wir/sie/Sie': 'absichern', ihr: 'sichert ab' } },
  { id: 1014, german: 'absolvieren', pron: 'آپسولفيرن', arabic: 'يتمّ تدريباً أو ينهي دراسة بنجاح', conj: { ich: 'absolviere', du: 'absolvierst', 'er/sie/es': 'absolviert', 'wir/sie/Sie': 'absolvieren', ihr: 'absolviert' } },
  { id: 1015, german: 'abspülen', pron: 'آپشبيولن', arabic: 'يشطف أو يغسل الأطباق بعد الأكل', conj: { ich: 'spüle ab', du: 'spülst ab', 'er/sie/es': 'spült ab', 'wir/sie/Sie': 'spülen ab', ihr: 'spült ab' } },
  { id: 1016, german: 'abstammen', pron: 'آپشتامن', arabic: 'ينحدر من أصل أو سلالة', conj: { ich: 'stamme ab', du: 'stammst ab', 'er/sie/es': 'stammt ab', 'wir/sie/Sie': 'abstammen', ihr: 'stammt ab' } },
  { id: 1017, german: 'abstimmen', pron: 'آپشتيمن', arabic: 'يصوّت أو ينسّق خطوات مع آخرين', conj: { ich: 'stimme ab', du: 'stimmst ab', 'er/sie/es': 'stimmt ab', 'wir/sie/Sie': 'abstimmen', ihr: 'stimmt ab' } },
  { id: 1018, german: 'abstoßen', pron: 'آپشتوسن', arabic: 'ينفّر أو يدفع بعيداً', conj: { ich: 'stoße ab', du: 'stößt ab', 'er/sie/es': 'stößt ab', 'wir/sie/Sie': 'abstoßen', ihr: 'stoßt ab' } },
  { id: 1019, german: 'abtransportieren', pron: 'آپترانسبورتيرن', arabic: 'ينقل بضائع أو نفايات بعيداً', conj: { ich: 'transportiere ab', du: 'transportierst ab', 'er/sie/es': 'transportiert ab', 'wir/sie/Sie': 'abtransportieren', ihr: 'transportiert ab' } },
  { id: 1020, german: 'abtreten', pron: 'آپتريتن', arabic: 'يتنازل عن منصب أو يسلّم حقاً', conj: { ich: 'trete ab', du: 'trittst ab', 'er/sie/es': 'tritt ab', 'wir/sie/Sie': 'abtreten', ihr: 'tretet ab' } },
  { id: 1021, german: 'abtrocknen', pron: 'آپتروكنن', arabic: 'يجفّف بمنشفة', conj: { ich: 'trockne ab', du: 'trocknest ab', 'er/sie/es': 'trocknet ab', 'wir/sie/Sie': 'abtrocknen', ihr: 'trocknet ab' } },
  { id: 1022, german: 'abwarten', pron: 'آپفارتن', arabic: 'ينتظر ليرى ما سيحدث', conj: { ich: 'warte ab', du: 'wartest ab', 'er/sie/es': 'wartet ab', 'wir/sie/Sie': 'abwarten', ihr: 'wartet ab' } },
  { id: 1023, german: 'abwechseln', pron: 'آپفيكسلن', arabic: 'يتناوب أو يغيّر الرتابة', conj: { ich: 'wechsle ab', du: 'wechselst ab', 'er/sie/es': 'wechselt ab', 'wir/sie/Sie': 'abwechseln', ihr: 'wechselt ab' } },
  { id: 1024, german: 'abwehren', pron: 'آپفيرن', arabic: 'يصدّ هجوماً أو يردّ خطراً', conj: { ich: 'wehre ab', du: 'wehrst ab', 'er/sie/es': 'wehrt ab', 'wir/sie/Sie': 'abwehren', ihr: 'wehrt ab' } },
  { id: 1025, german: 'abweichen', pron: 'آپفايشن', arabic: 'ينحرف عن قاعدة أو يختلف عن معيار', conj: { ich: 'weiche ab', du: 'weichst ab', 'er/sie/es': 'weicht ab', 'wir/sie/Sie': 'abweichen', ihr: 'weicht ab' } },
  { id: 1026, german: 'abwenden', pron: 'آپفندن', arabic: 'يصرِف نظره أو يتفادى خطراً', conj: { ich: 'wende ab', du: 'wendest ab', 'er/sie/es': 'wendet ab', 'wir/sie/Sie': 'abwenden', ihr: 'wendet ab' } },
  { id: 1027, german: 'abwerfen', pron: 'آپفيرفن', arabic: 'يسقط من الجو أو يدرّ ربحاً', conj: { ich: 'werfe ab', du: 'wirfst ab', 'er/sie/es': 'wirft ab', 'wir/sie/Sie': 'abwerfen', ihr: 'werft ab' } },
  { id: 1028, german: 'abwiegen', pron: 'آپفيغن', arabic: 'يزن بدقة أو يوازن بين خيارات', conj: { ich: 'wiege ab', du: 'wiegst ab', 'er/sie/es': 'wiegt ab', 'wir/sie/Sie': 'abwiegen', ihr: 'wiegt ab' } },
  { id: 1029, german: 'abwischen', pron: 'آپفيشن', arabic: 'يمسح طاولة أو أوساخاً', conj: { ich: 'wische ab', du: 'wischst ab', 'er/sie/es': 'wischt ab', 'wir/sie/Sie': 'abwischen', ihr: 'wischt ab' } },
  { id: 1030, german: 'abzahlen', pron: 'آپتسالن', arabic: 'يسدّد بالتقسيط', conj: { ich: 'zahle ab', du: 'zahlst ab', 'er/sie/es': 'zahlt ab', 'wir/sie/Sie': 'abzahlen', ihr: 'zahlt ab' } },
  { id: 1031, german: 'abzeichnen', pron: 'آپتسايشنن', arabic: 'يلوح في الأفق أو ينعكس بوضوح', conj: { ich: 'zeichne ab', du: 'zeichnest ab', 'er/sie/es': 'zeichnet ab', 'wir/sie/Sie': 'abzeichnen', ihr: 'zeichnet ab' } },
  { id: 1032, german: 'abziehen', pron: 'آپتسيهن', arabic: 'يطرح رقماً أو يخلع لاصقاً أو ينسحب', conj: { ich: 'ziehe ab', du: 'ziehst ab', 'er/sie/es': 'zieht ab', 'wir/sie/Sie': 'abziehen', ihr: 'zieht ab' } },
  { id: 1033, german: 'anbauen', pron: 'آنباون', arabic: 'يزرع محصولاً أو يبني ملحقاً', conj: { ich: 'baue an', du: 'baust an', 'er/sie/es': 'baut an', 'wir/sie/Sie': 'bauen an', ihr: 'baut an' } },
  { id: 1034, german: 'anbeißen', pron: 'آنبايسن', arabic: 'يقضم أو يقبل عرضاً/طعماً', conj: { ich: 'beiße an', du: 'beißt an', 'er/sie/es': 'beißt an', 'wir/sie/Sie': 'beißen an', ihr: 'beißt an' } },
  { id: 1035, german: 'anbinden', pron: 'آنبيندن', arabic: 'يربط بحبل أو يقيّد', conj: { ich: 'binde an', du: 'bindest an', 'er/sie/es': 'bindet an', 'wir/sie/Sie': 'binden an', ihr: 'bindet an' } },
  { id: 1036, german: 'anblicken', pron: 'آنبليكن', arabic: 'ينظر إلى شخص أو شيء بتمعّن', conj: { ich: 'blicke an', du: 'blickst an', 'er/sie/es': 'blickt an', 'wir/sie/Sie': 'blicken an', ihr: 'blickt an' } },
  { id: 1037, german: 'anbrechen', pron: 'آنبريشن', arabic: 'يبدأ (يوم أو وقت) أو يفتح عبوة لأول مرة', conj: { ich: 'breche an', du: 'brichst an', 'er/sie/es': 'bricht an', 'wir/sie/Sie': 'brechen an', ihr: 'brecht an' } },
  { id: 1038, german: 'anbrennen', pron: 'آنبرينن', arabic: 'يحترق الطعام في القدر', conj: { ich: 'brenne an', du: 'brennst an', 'er/sie/es': 'brennt an', 'wir/sie/Sie': 'brennen an', ihr: 'brennt an' } },
  { id: 1039, german: 'andeuten', pron: 'آندويتن', arabic: 'يلمّح أو يشير ضمنياً إلى أمر', conj: { ich: 'deute an', du: 'deutest an', 'er/sie/es': 'deutet an', 'wir/sie/Sie': 'deuten an', ihr: 'deutet an' } },
  { id: 1040, german: 'andauern', pron: 'آنداورن', arabic: 'يستمر طويلاً أو يتواصل', conj: { ich: 'dauere an', du: 'dauerst an', 'er/sie/es': 'dauert an', 'wir/sie/Sie': 'dauern an', ihr: 'dauert an' } }
,
// أفعال إضافية جديدة بدون تكرار (1041 - 1100)
  { id: 1041, german: 'anfeuern', pron: 'آنفويرن', arabic: 'يشجّع بحماس أو يشعل ناراً', conj: { ich: 'feuere an', du: 'feuerst an', 'er/sie/es': 'feuert an', 'wir/sie/Sie': 'feuern an', ihr: 'feuert an' } },
  { id: 1042, german: 'anfordern', pron: 'آنفوردن', arabic: 'يطلب رسمياً أو يستدعي', conj: { ich: 'fordere an', du: 'forderst an', 'er/sie/es': 'fordert an', 'wir/sie/Sie': 'fordern an', ihr: 'fordert an' } },
  { id: 1043, german: 'anfügen', pron: 'آنفيوغن', arabic: 'يذيّل أو يضيف ملحوظة', conj: { ich: 'füge an', du: 'fügst an', 'er/sie/es': 'fügt an', 'wir/sie/Sie': 'fügen an', ihr: 'fügt an' } },
  { id: 1044, german: 'angeln', pron: 'آنغلن', arabic: 'يصطاد السمك بالصنارة', conj: { ich: 'angle', du: 'angelst', 'er/sie/es': 'angelt', 'wir/sie/Sie': 'angeln', ihr: 'angelt' } },
  { id: 1045, german: 'angehören', pron: 'آنغيهوورن', arabic: 'ينتمي إلى مجموعة أو مؤسسة', conj: { ich: 'gehöre an', du: 'gehörst an', 'er/sie/es': 'gehört an', 'wir/sie/Sie': 'gehören an', ihr: 'gehört an' } },
  { id: 1046, german: 'angleichen', pron: 'آنغلايشن', arabic: 'يوائم أو يوحّد المعايير', conj: { ich: 'gleiche an', du: 'gleichst an', 'er/sie/es': 'gleicht an', 'wir/sie/Sie': 'gleichen an', ihr: 'gleicht an' } },
  { id: 1047, german: 'angrenzen', pron: 'آنغرينتسن', arabic: 'يجاور أو يحدّ منطقة أخرى', conj: { ich: 'grenze an', du: 'grenzt an', 'er/sie/es': 'grenzt an', 'wir/sie/Sie': 'grenzen an', ihr: 'grenzt an' } },
  { id: 1048, german: 'anhäufen', pron: 'آنهويفن', arabic: 'يكدّس أو يراكم', conj: { ich: 'häufe an', du: 'häufst an', 'er/sie/es': 'häuft an', 'wir/sie/Sie': 'häufen an', ihr: 'häuft an' } },
  { id: 1049, german: 'anheften', pron: 'آنهيفتن', arabic: 'يدبّس أو يرفق ملفاً أو ورقة', conj: { ich: 'hefte an', du: 'heftest an', 'er/sie/es': 'heftet an', 'wir/sie/Sie': 'heften an', ihr: 'heftet an' } },
  { id: 1050, german: 'anhören', pron: 'آنهوورن', arabic: 'يستمع إلى تسجيل أو يبدو مسموعاً', conj: { ich: 'höre an', du: 'hörst an', 'er/sie/es': 'hört an', 'wir/sie/Sie': 'hören an', ihr: 'hört an' } },
  { id: 1051, german: 'anklagen', pron: 'آنكلاغن', arabic: 'يتّهم أو يرفع دعوى قضائية', conj: { ich: 'klage an', du: 'klagst an', 'er/sie/es': 'klagt an', 'wir/sie/Sie': 'klagen an', ihr: 'klagt an' } },
  { id: 1052, german: 'ankreuzen', pron: 'آنكرويتسن', arabic: 'يضع علامة إكس في مربع اختيار', conj: { ich: 'kreuze an', du: 'kreuzt an', 'er/sie/es': 'kreuzt an', 'wir/sie/Sie': 'kreuzen an', ihr: 'kreuzt an' } },
  { id: 1053, german: 'anlehnen', pron: 'آنلينن', arabic: 'يسند أو يتكئ على', conj: { ich: 'lehne an', du: 'lehnst an', 'er/sie/es': 'lehnt an', 'wir/sie/Sie': 'lehnen an', ihr: 'lehnt an' } },
  { id: 1054, german: 'anlocken', pron: 'آنلوكن', arabic: 'يستقطب أو يغري بالقدوم', conj: { ich: 'locke an', du: 'lockst an', 'er/sie/es': 'lockt an', 'wir/sie/Sie': 'locken an', ihr: 'lockt an' } },
  { id: 1055, german: 'anmerken', pron: 'آنميركن', arabic: 'يعلّق أو يدوّن ملاحظة', conj: { ich: 'merke an', du: 'merkst an', 'er/sie/es': 'merkt an', 'wir/sie/Sie': 'merken an', ihr: 'merkt an' } },
  { id: 1056, german: 'anordnen', pron: 'آنأوردنن', arabic: 'يأمر رسمياً أو يرتّب', conj: { ich: 'ordne an', du: 'ordnest an', 'er/sie/es': 'ordnet an', 'wir/sie/Sie': 'anordnen', ihr: 'ordnet an' } },
  { id: 1057, german: 'anpeilen', pron: 'آنپايلن', arabic: 'يستهدف أو يحدّد وجهة أو رقماً', conj: { ich: 'peile an', du: 'peilst an', 'er/sie/es': 'peilt an', 'wir/sie/Sie': 'peilen an', ihr: 'peilt an' } },
  { id: 1058, german: 'anpreisen', pron: 'آنپرايزن', arabic: 'يروّج بشدة أو يمتدح سلعة', conj: { ich: 'preise an', du: 'preist an', 'er/sie/es': 'preist an', 'wir/sie/Sie': 'anpreisen', ihr: 'preist an' } },
  { id: 1059, german: 'anregen', pron: 'آنريغن', arabic: 'يلهم أو يحفّز فكرة أو نشاطاً', conj: { ich: 'rege an', du: 'regst an', 'er/sie/es': 'regt an', 'wir/sie/Sie': 'anregen', ihr: 'regt an' } },
  { id: 1060, german: 'anreisen', pron: 'آنرايزن', arabic: 'يصل إلى مكان سفر أو إقامة', conj: { ich: 'reise an', du: 'reist an', 'er/sie/es': 'reist an', 'wir/sie/Sie': 'anreisen', ihr: 'reist an' } },
  { id: 1061, german: 'anrichten', pron: 'آنريختن', arabic: 'يقدّم الطعام على أطباق أو يسبّب ضرراً', conj: { ich: 'richte an', du: 'richtest an', 'er/sie/es': 'richtet an', 'wir/sie/Sie': 'anrichten', ihr: 'richtet an' } },
  { id: 1062, german: 'ansammeln', pron: 'آنزاميلن', arabic: 'يتراكم أو يجمع مع الوقت', conj: { ich: 'sammle an', du: 'sammelst an', 'er/sie/es': 'sammelt an', 'wir/sie/Sie': 'ansammeln', ihr: 'sammelt an' } },
  { id: 1063, german: 'ansiedeln', pron: 'آنزيدلن', arabic: 'يستوطن أو يقام نشاط في منطقة', conj: { ich: 'siedle an', du: 'siedelst an', 'er/sie/es': 'siedelt an', 'wir/sie/Sie': 'ansiedeln', ihr: 'siedelt an' } },
  { id: 1064, german: 'anspannen', pron: 'آنشپانن', arabic: 'يشدّ عضلة أو يثير التوتر', conj: { ich: 'spanne an', du: 'spannst an', 'er/sie/es': 'spannt an', 'wir/sie/Sie': 'anspannen', ihr: 'spannt an' } },
  { id: 1065, german: 'ansprechen', pron: 'آنشپريشن', arabic: 'يخاطب أو يطرح موضوعاً أو يلفت نظره', conj: { ich: 'spreche an', du: 'sprichst an', 'er/sie/es': 'spricht an', 'wir/sie/Sie': 'ansprechen', ihr: 'sprecht an' } },
  { id: 1066, german: 'anspringen', pron: 'آنشپرينغن', arabic: 'يقفز على شيء أو يبدأ محرك السيارة بالعمل', conj: { ich: 'springe an', du: 'springst an', 'er/sie/es': 'springt an', 'wir/sie/Sie': 'anspringen', ihr: 'springt an' } },
  { id: 1067, german: 'anstecken', pron: 'آنشتيكن', arabic: 'ينقل عدوى أو يثبّت دبوساً', conj: { ich: 'stecke an', du: 'steckst an', 'er/sie/es': 'steckt an', 'wir/sie/Sie': 'anstecken', ihr: 'steckt an' } },
  { id: 1068, german: 'ansteigen', pron: 'آنشتايغن', arabic: 'يرتفع أو يتصاعد تدريجياً', conj: { ich: 'steige an', du: 'steigst an', 'er/sie/es': 'steigt an', 'wir/sie/Sie': 'ansteigen', ihr: 'steigt an' } },
  { id: 1069, german: 'anstoßen', pron: 'آنشتوسن', arabic: 'يرفع الكؤوس تحيةً أو يصطدم بـ', conj: { ich: 'stoße an', du: 'stößt an', 'er/sie/es': 'stößt an', 'wir/sie/Sie': 'anstoßen', ihr: 'stoßt an' } },
  { id: 1070, german: 'antreiben', pron: 'آنترايبن', arabic: 'يدفع للأمام أو يشغّل آلية', conj: { ich: 'treibe an', du: 'treibst an', 'er/sie/es': 'treibt an', 'wir/sie/Sie': 'antreiben', ihr: 'treibt an' } },
  { id: 1071, german: 'antreten', pron: 'آنتريتن', arabic: 'يبدأ منصباً أو يقف في صف أو يواجه منافساً', conj: { ich: 'trete an', du: 'trittst an', 'er/sie/es': 'tritt an', 'wir/sie/Sie': 'antreten', ihr: 'tretet an' } },
  { id: 1072, german: 'anvertrauen', pron: 'آنفرتراون', arabic: 'يأتمن شخصاً على سر أو أمانة', conj: { ich: 'vertraue an', du: 'vertraust an', 'er/sie/es': 'vertraut an', 'wir/sie/Sie': 'anvertrauen', ihr: 'vertraut an' } },
  { id: 1073, german: 'anwenden', pron: 'آنفندن', arabic: 'يطبّق قاعدة أو طريقة عملياً', conj: { ich: 'wende an', du: 'wendest an', 'er/sie/es': 'wendet an', 'wir/sie/Sie': 'anwenden', ihr: 'wendet an' } },
  { id: 1074, german: 'anziehen', pron: 'آنتسيهن', arabic: 'يرتدي ملابسه أو يجذب مغناطيسياً/عاطفياً', conj: { ich: 'ziehe an', du: 'ziehst an', 'er/sie/es': 'zieht an', 'wir/sie/Sie': 'anziehen', ihr: 'zieht an' } },
  { id: 1075, german: 'aufatmen', pron: 'أوفآتمن', arabic: 'يتنفس الصعداء أو يرتاح بعد قلق', conj: { ich: 'atme auf', du: 'atmest auf', 'er/sie/es': 'atmet auf', 'wir/sie/Sie': 'aufatmen', ihr: 'atmet auf' } },
  { id: 1076, german: 'aufbewahren', pron: 'أوفبفارن', arabic: 'يحفظ أو يخزّن في مكان آمن', conj: { ich: 'bewahre auf', du: 'bewahrst auf', 'er/sie/es': 'bewahrt auf', 'wir/sie/Sie': 'aufbewahren', ihr: 'bewahrt auf' } },
  { id: 1077, german: 'aufbrechen', pron: 'أوفبريشن', arabic: 'ينطلق في رحلة أو يكسر قفلاً ليفتحه', conj: { ich: 'breche auf', du: 'brichst auf', 'er/sie/es': 'bricht auf', 'wir/sie/Sie': 'aufbrechen', ihr: 'brecht auf' } },
  { id: 1078, german: 'aufdecken', pron: 'أوفديكن', arabic: 'يكشف حقيقة أو يزيل غطاءً', conj: { ich: 'decke auf', du: 'deckst auf', 'er/sie/es': 'deckt auf', 'wir/sie/Sie': 'aufdecken', ihr: 'deckt auf' } },
  { id: 1079, german: 'aufdrängen', pron: 'أوفدرينغن', arabic: 'يفرض نفسه أو رأيه على الآخرين', conj: { ich: 'dränge auf', du: 'drängst auf', 'er/sie/es': 'drängt auf', 'wir/sie/Sie': 'aufdrängen', ihr: 'drängt auf' } },
  { id: 1080, german: 'auffallen', pron: 'أوففالن', arabic: 'يلفت الانتباه أو يبدو بارزاً', conj: { ich: 'falle auf', du: 'fällst auf', 'er/sie/es': 'fällt auf', 'wir/sie/Sie': 'auffallen', ihr: 'fallt auf' } },
  { id: 1081, german: 'auffordern', pron: 'أوففوردن', arabic: 'يدعو أو يطلب بإلحاح أو رسمياً', conj: { ich: 'fordere auf', du: 'forderst auf', 'er/sie/es': 'fordert auf', 'wir/sie/Sie': 'auffordern', ihr: 'fordert auf' } },
  { id: 1082, german: 'aufführen', pron: 'أوففيورن', arabic: 'يؤدي عرضاً مسرحياً أو يدرج اسماً في قائمة', conj: { ich: 'führe auf', du: 'führst auf', 'er/sie/es': 'führt auf', 'wir/sie/Sie': 'aufführen', ihr: 'führt auf' } },
  { id: 1083, german: 'aufgeben', pron: 'أوفغيبن', arabic: 'يستسلم أو يرسل طرداً بريدياً', conj: { ich: 'gebe auf', du: 'gibst auf', 'er/sie/es': 'gibt auf', 'wir/sie/Sie': 'aufgeben', ihr: 'gebt auf' } },
  { id: 1084, german: 'aufgehen', pron: 'أوفغيهن', arabic: 'تشرق الشمس أو يختمر العجين أو ينحلّ', conj: { ich: 'gehe auf', du: 'gehst auf', 'er/sie/es': 'geht auf', 'wir/sie/Sie': 'aufgehen', ihr: 'geht auf' } },
  { id: 1085, german: 'aufhalten', pron: 'أوفهالتن', arabic: 'يعطّل أو يقيم في مكان لفترة', conj: { ich: 'halte auf', du: 'hältst auf', 'er/sie/es': 'hält auf', 'wir/sie/Sie': 'aufhalten', ihr: 'haltet auf' } },
  { id: 1086, german: 'aufhängen', pron: 'أوفهينغن', arabic: 'يعلّق ملابس أو لوحة أو يغلق مكالمة', conj: { ich: 'hänge auf', du: 'hängst auf', 'er/sie/es': 'hängt auf', 'wir/sie/Sie': 'aufhängen', ihr: 'hängt auf' } },
  { id: 1087, german: 'aufheben', pron: 'أوفهيبن', arabic: 'يلتقط من الأرض أو يلغي قراراً أو يدّخر', conj: { ich: 'hebe auf', du: 'hebst auf', 'er/sie/es': 'hebt auf', 'wir/sie/Sie': 'aufheben', ihr: 'hebt auf' } },
  { id: 1088, german: 'aufholen', pron: 'أوفهولن', arabic: 'يلحق بالركب أو يعوّض فرقاً', conj: { ich: 'hole auf', du: 'holst auf', 'er/sie/es': 'holt auf', 'wir/sie/Sie': 'aufholen', ihr: 'holt auf' } },
  { id: 1089, german: 'aufklären', pron: 'أوفكليرن', arabic: 'يوضّح ملابسات أو يوعّي أو يثقّف', conj: { ich: 'kläre auf', du: 'klärst auf', 'er/sie/es': 'klärt auf', 'wir/sie/Sie': 'aufklären', ihr: 'klärt auf' } },
  { id: 1090, german: 'aufkommen', pron: 'أوفكومن', arabic: 'ينشأ أو يظهر فجأة أو يتحمّل تكلفة', conj: { ich: 'komme auf', du: 'kommst auf', 'er/sie/es': 'kommt auf', 'wir/sie/Sie': 'aufkommen', ihr: 'kommt auf' } },
  { id: 1091, german: 'aufladen', pron: 'أوفلادن', arabic: 'يشحن بطارية أو يحمّل بضاعة', conj: { ich: 'lade auf', du: 'lädst auf', 'er/sie/es': 'lädt auf', 'wir/sie/Sie': 'aufladen', ihr: 'ladet auf' } },
  { id: 1092, german: 'auflösen', pron: 'أوفلووزن', arabic: 'يذيب مادة أو يحلّ منظمة أو يفكّ شيفرة', conj: { ich: 'löse auf', du: 'löst auf', 'er/sie/es': 'löst auf', 'wir/sie/Sie': 'auflösen', ihr: 'löst auf' } },
  { id: 1093, german: 'aufmerken', pron: 'أوفميركن', arabic: 'ينتبه جيداً أو يصغي بتركيز', conj: { ich: 'merke auf', du: 'merkst auf', 'er/sie/es': 'merkt auf', 'wir/sie/Sie': 'aufmerken', ihr: 'merkt auf' } },
  { id: 1094, german: 'aufnehmen', pron: 'أوفنيمن', arabic: 'يسجّل صوتاً/فيديو أو يستقبل ضيفاً أو يبدأ نشاطاً', conj: { ich: 'nehme auf', du: 'nimmst auf', 'er/sie/es': 'nimmt auf', 'wir/sie/Sie': 'aufnehmen', ihr: 'nehmt auf' } },
  // { id: 1095, german: 'aufpassen', pron: 'أوفپاسن', arabic: 'ينتبه أو يحترس أو يعتني بطفل', conj: { ich: 'passe auf', du: 'passt auf', 'er/sie/es': 'passt auf', 'wir/sie/Sie': 'aufpassen', ihr: 'passt auf' } },
  { id: 1096, german: 'aufregen', pron: 'أوفريغن', arabic: 'يثير غضباً أو قلقاً أو ينفعل', conj: { ich: 'rege auf', du: 'regst auf', 'er/sie/es': 'regt auf', 'wir/sie/Sie': 'aufregen', ihr: 'regt auf' } },
  { id: 1097, german: 'aufrichten', pron: 'أوفريختن', arabic: 'يعدّل وضعيته منتصباً أو يرفع شيئاً ساقطاً', conj: { ich: 'richte auf', du: 'richtest auf', 'er/sie/es': 'richtet auf', 'wir/sie/Sie': 'aufrichten', ihr: 'richtet auf' } },
  { id: 1098, german: 'aufrollen', pron: 'أوفرولن', arabic: 'يلفّ شيئاً على شكل أسطوانة أو يطوي سجادة', conj: { ich: 'rolle auf', du: 'rollst auf', 'er/sie/es': 'rollt auf', 'wir/sie/Sie': 'aufrollen', ihr: 'rollt auf' } },
  { id: 1099, german: 'aufrücken', pron: 'أوفريوكن', arabic: 'يتقدم ليشغل مكاناً شاغراً', conj: { ich: 'rücke auf', du: 'rückst auf', 'er/sie/es': 'rückt auf', 'wir/sie/Sie': 'aufrücken', ihr: 'rückt auf' } },
  { id: 1100, german: 'aufschieben', pron: 'أوفشيبن', arabic: 'يؤجّل موعداً أو مهمة إلى وقت لاحق', conj: { ich: 'schiebe auf', du: 'schiebst auf', 'er/sie/es': 'schiebt auf', 'wir/sie/Sie': 'aufschieben', ihr: 'schiebt auf' } }
,
// أفعال إضافية جديدة بدون تكرار (1101 - 1160)
  { id: 1101, german: 'aufschlagen', pron: 'أوفشلاغن', arabic: 'يفتح كتاباً أو ينصب خيمة أو يرتفع فجأة', conj: { ich: 'schlage auf', du: 'schlägst auf', 'er/sie/es': 'schlägt auf', 'wir/sie/Sie': 'schlagen auf', ihr: 'schlagt auf' } },
  { id: 1102, german: 'aufschließen', pron: 'أوفشليسن', arabic: 'يفتح باباً بالمفتاح', conj: { ich: 'schließe auf', du: 'schließt auf', 'er/sie/es': 'schließt auf', 'wir/sie/Sie': 'schließen auf', ihr: 'schließt auf' } },
  { id: 1103, german: 'aufschreiben', pron: 'أوفشرايبن', arabic: 'يدوّن أو يكتب ملاحظة كي لا ينساها', conj: { ich: 'schreibe auf', du: 'schreibst auf', 'er/sie/es': 'schreibt auf', 'wir/sie/Sie': 'schreiben auf', ihr: 'schreibt auf' } },
  { id: 1104, german: 'aufsetzen', pron: 'أوفزيتسن', arabic: 'يرتدي قبعة أو نظارة أو يبدأ صياغة نص', conj: { ich: 'setze auf', du: 'setzt auf', 'er/sie/es': 'setzt auf', 'wir/sie/Sie': 'setzen auf', ihr: 'setzt auf' } },
  // { id: 1105, german: 'aufsparen', pron: 'أوفشبارن', arabic: 'يدّخر مالاً أو يوفّر شيئاً لوقت لاحق', conj: { ich: 'spare auf', du: 'sparst auf', 'er/sie/es': 'spart auf', 'wir/sie/Sie': 'sparen auf', ihr: 'spart auf' } },
  { id: 1106, german: 'aufstellen', pron: 'أوفشتيلن', arabic: 'ينصب أو يركّب جهازاً أو يضع قاعدة أو خطة', conj: { ich: 'stelle auf', du: 'stellst auf', 'er/sie/es': 'stellt auf', 'wir/sie/Sie': 'stellen auf', ihr: 'stellt auf' } },
  { id: 1107, german: 'auftauchen', pron: 'أوفتاوخن', arabic: 'يظهر فجأة أو يطفو على السطح', conj: { ich: 'tauche auf', du: 'tauchst auf', 'er/sie/es': 'taucht auf', 'wir/sie/Sie': 'tauchen auf', ihr: 'taucht auf' } },
  { id: 1108, german: 'auftauen', pron: 'أوفتاون', arabic: 'يذوب عنه الثلج أو يفكّ التجميد', conj: { ich: 'taue auf', du: 'taust auf', 'er/sie/es': 'taut auf', 'wir/sie/Sie': 'tauen auf', ihr: 'taut auf' } },
  { id: 1109, german: 'aufteilen', pron: 'أوفتايلن', arabic: 'يقسّم أو يوزّع على أجزاء أو أشخاص', conj: { ich: 'teile auf', du: 'teilst auf', 'er/sie/es': 'teilt auf', 'wir/sie/Sie': 'teilen auf', ihr: 'teilt auf' } },
  { id: 1110, german: 'auftreten', pron: 'أوفتريتن', arabic: 'يظهر على المسرح أو يحدث مشكلة/ظاهرة', conj: { ich: 'trete auf', du: 'trittst auf', 'er/sie/es': 'tritt auf', 'wir/sie/Sie': 'treten auf', ihr: 'tretet auf' } },
  { id: 1111, german: 'aufwachen', pron: 'أوففاخن', arabic: 'يستيقظ من النوم', conj: { ich: 'wache auf', du: 'wachst auf', 'er/sie/es': 'wacht auf', 'wir/sie/Sie': 'wachen auf', ihr: 'wacht auf' } },
  { id: 1112, german: 'aufwärmen', pron: 'أوفيرمن', arabic: 'يسخّن طعاماً أو يقوم بالإحماء الرياضي', conj: { ich: 'wärme auf', du: 'wärmst auf', 'er/sie/es': 'wärmt auf', 'wir/sie/Sie': 'wärmen auf', ihr: 'wärmt auf' } },
  { id: 1113, german: 'aufweisen', pron: 'أوففايزن', arabic: 'يُظهر أو يمتلك صفة أو نسبة معينة', conj: { ich: 'weise auf', du: 'weist auf', 'er/sie/es': 'weist auf', 'wir/sie/Sie': 'weisen auf', ihr: 'weist auf' } },
  { id: 1114, german: 'aufwenden', pron: 'أوففندن', arabic: 'يبذل جهداً أو ينفق مالاً أو وقتاً', conj: { ich: 'wende auf', du: 'wendest auf', 'er/sie/es': 'wendet auf', 'wir/sie/Sie': 'aufwenden', ihr: 'wendet auf' } },
  { id: 1115, german: 'aufziehen', pron: 'أوفتسيهن', arabic: 'يربّي طفلاً أو يفتح ستارة أو يعبّئ ساعة', conj: { ich: 'ziehe auf', du: 'ziehst auf', 'er/sie/es': 'zieht auf', 'wir/sie/Sie': 'aufziehen', ihr: 'zieht auf' } },
  { id: 1116, german: 'ausbauen', pron: 'أوس باون', arabic: 'يوسّع مبنى أو يطوّر مهارة أو شبكة', conj: { ich: 'baue aus', du: 'baust aus', 'er/sie/es': 'baut aus', 'wir/sie/Sie': 'bauen aus', ihr: 'baut aus' } },
  { id: 1117, german: 'ausbilden', pron: 'أوس بيلدن', arabic: 'يدرّب مهنياً أو يؤهّل', conj: { ich: 'bilde aus', du: 'bildest aus', 'er/sie/es': 'bildet aus', 'wir/sie/Sie': 'ausbilden', ihr: 'bildet aus' } },
  { id: 1118, german: 'ausbrechen', pron: 'أوس بريشن', arabic: 'يندلِع (حريق أو حرب أو وباء) أو يهرب من سجن', conj: { ich: 'breche aus', du: 'brichst aus', 'er/sie/es': 'bricht aus', 'wir/sie/Sie': 'brechen aus', ihr: 'brecht aus' } },
  { id: 1119, german: 'ausdehnen', pron: 'أوس دينن', arabic: 'يمدّد أو يتوسّع في نطاق أو مدة', conj: { ich: 'dehne aus', du: 'dehnst aus', 'er/sie/es': 'dehnt aus', 'wir/sie/Sie': 'ausdehnen', ihr: 'dehnt aus' } },
  { id: 1120, german: 'ausdenken', pron: 'أوس دينكن', arabic: 'يبتكر فكرة أو يختلق عذراً', conj: { ich: 'denke aus', du: 'denkst aus', 'er/sie/es': 'denkt aus', 'wir/sie/Sie': 'ausdenken', ihr: 'denkt aus' } },
  { id: 1121, german: 'ausdrücken', pron: 'أوس دريوكن', arabic: 'يعبّر عن رأي أو شعور أو يعصر', conj: { ich: 'drücke aus', du: 'drückst aus', 'er/sie/es': 'drückt aus', 'wir/sie/Sie': 'ausdrücken', ihr: 'drückt aus' } },
  { id: 1122, german: 'auseinandersetzen', pron: 'أوس آيناندر زيتسن', arabic: 'يناقش بعمق أو يواجه قضية', conj: { ich: 'setze auseinander', du: 'setzt auseinander', 'er/sie/es': 'setzt auseinander', 'wir/sie/Sie': 'setzen auseinander', ihr: 'setzt auseinander' } },
  { id: 1123, german: 'ausfallen', pron: 'أوس فالن', arabic: 'يُلغى أو يتعطل (درس أو رحلة أو كهرباء)', conj: { ich: 'falle aus', du: 'fällst aus', 'er/sie/es': 'fällt aus', 'wir/sie/Sie': 'fallen aus', ihr: 'fallt aus' } },
  { id: 1124, german: 'ausfertigen', pron: 'أوس فيرتيغن', arabic: 'يحرّر وثيقة رسمية أو شهادة', conj: { ich: 'fertige aus', du: 'fertigst aus', 'er/sie/es': 'fertigt aus', 'wir/sie/Sie': 'ausfertigen', ihr: 'fertigt aus' } },
  { id: 1125, german: 'ausfüllen', pron: 'أوس فيولن', arabic: 'يملأ استمارة أو نموذجاً أو فراغاً', conj: { ich: 'fülle aus', du: 'füllst aus', 'er/sie/es': 'füllt aus', 'wir/sie/Sie': 'ausfüllen', ihr: 'füllt aus' } },
  { id: 1126, german: 'ausgeben', pron: 'أوس غيبن', arabic: 'ينفق مالاً أو يصدر وثيقة أو نسخة', conj: { ich: 'gebe aus', du: 'gibst aus', 'er/sie/es': 'gibt aus', 'wir/sie/Sie': 'ausgeben', ihr: 'gebt aus' } },
  { id: 1127, german: 'ausgehen', pron: 'أوس غيهن', arabic: 'يخرج للتنزه أو ينفد (مخزون أو بطارية)', conj: { ich: 'gehe aus', du: 'gehst aus', 'er/sie/es': 'geht aus', 'wir/sie/Sie': 'ausgehen', ihr: 'geht aus' } },
  { id: 1128, german: 'ausgleichen', pron: 'أوس غلايشن', arabic: 'يعوّض فرقاً أو يوازن بين أمرين', conj: { ich: 'gleiche aus', du: 'gleichst aus', 'er/sie/es': 'gleicht aus', 'wir/sie/Sie': 'ausgleichen', ihr: 'gleicht aus' } },
  { id: 1129, german: 'aushalten', pron: 'أوس هالتن', arabic: 'يتحمّل أو يصبر على ألم أو ضغط', conj: { ich: 'halte aus', du: 'hältst aus', 'er/sie/es': 'hält aus', 'wir/sie/Sie': 'aushalten', ihr: 'haltet aus' } },
  { id: 1130, german: 'aushändigen', pron: 'أوس هينديغن', arabic: 'يسلّم يداً بيد وثيقة أو أمانة', conj: { ich: 'händige aus', du: 'händigst aus', 'er/sie/es': 'händigt aus', 'wir/sie/Sie': 'aushändigen', ihr: 'händigt aus' } },
  { id: 1131, german: 'ausheben', pron: 'أوس هيبن', arabic: 'يحفر خندقاً أو يرفع غطاء فتحة', conj: { ich: 'hebe aus', du: 'hebst aus', 'er/sie/es': 'hebt aus', 'wir/sie/Sie': 'ausheben', ihr: 'hebt aus' } },
  { id: 1132, german: 'aushelfen', pron: 'أوس هيلفن', arabic: 'يساعد مؤقتاً في عمل أو مهمة', conj: { ich: 'helfe aus', du: 'hilfst aus', 'er/sie/es': 'hilft aus', 'wir/sie/Sie': 'aushelfen', ihr: 'helft aus' } },
  { id: 1133, german: 'auskennen', pron: 'أوس كينن', arabic: 'يكون خبيراً أو عارفاً بمجال أو مكان', conj: { ich: 'kenne aus', du: 'kennst aus', 'er/sie/es': 'kennt aus', 'wir/sie/Sie': 'auskennen', ihr: 'kennt aus' } },
  { id: 1134, german: 'auskommen', pron: 'أوس كومن', arabic: 'يتدبّر أموره مادياً أو ينسجم مع شخص', conj: { ich: 'komme aus', du: 'kommst aus', 'er/sie/es': 'kommt aus', 'wir/sie/Sie': 'auskommen', ihr: 'kommt aus' } },
  { id: 1135, german: 'ausladen', pron: 'أوس لادن', arabic: 'يفرّغ حمولة أو يلغي دعوة شخص', conj: { ich: 'lade aus', du: 'lädst aus', 'er/sie/es': 'lädt aus', 'wir/sie/Sie': 'ausladen', ihr: 'ladet aus' } },
  { id: 1136, german: 'auslegen', pron: 'أوس ليغن', arabic: 'يفسّر نصاً أو قانوناً أو يفرش سجادة', conj: { ich: 'lege aus', du: 'legst aus', 'er/sie/es': 'legt aus', 'wir/sie/Sie': 'auslegen', ihr: 'legt aus' } },
  { id: 1137, german: 'ausleihen', pron: 'أوس لاين', arabic: 'يستعير أو يعير كتاباً أو أداة', conj: { ich: 'leihe aus', du: 'leihst aus', 'er/sie/es': 'leiht aus', 'wir/sie/Sie': 'ausleihen', ihr: 'leiht aus' } },
  { id: 1138, german: 'auslösen', pron: 'أوس لووزن', arabic: 'يسبّب أو يفعّل إنذاراً أو يطلق تفاعلاً', conj: { ich: 'löse aus', du: 'löst aus', 'er/sie/es': 'löst aus', 'wir/sie/Sie': 'auslösen', ihr: 'löst aus' } },
  { id: 1139, german: 'ausmalen', pron: 'أوس مالن', arabic: 'يلوّن رسماً أو يتخيل سيناريو مستقبلياً', conj: { ich: 'male aus', du: 'malst aus', 'er/sie/es': 'malt aus', 'wir/sie/Sie': 'ausmalen', ihr: 'malt aus' } },
  { id: 1140, german: 'ausnutzen', pron: 'أوس نوتسن', arabic: 'يستغل فرصة أو يستغل شخصاً', conj: { ich: 'nutze aus', du: 'nutzt aus', 'er/sie/es': 'nutzt aus', 'wir/sie/Sie': 'ausnutzen', ihr: 'nutzt aus' } },
  { id: 1141, german: 'auspacken', pron: 'أوس پاكن', arabic: 'يفتح حقيبة أو طرداً ويخرج محتوياته', conj: { ich: 'packe aus', du: 'packst aus', 'er/sie/es': 'packt aus', 'wir/sie/Sie': 'auspacken', ihr: 'packt aus' } },
  { id: 1142, german: 'ausprobieren', pron: 'أوس پروبيرن', arabic: 'يجرّب شيئاً جديداً عملياً', conj: { ich: 'probiere aus', du: 'probierst aus', 'er/sie/es': 'probiert aus', 'wir/sie/Sie': 'probieren aus', ihr: 'probiert aus' } },
  { id: 1143, german: 'ausrauben', pron: 'أوس راوبن', arabic: 'يسطو على مكان أو يسرق بالإكراه', conj: { ich: 'raube aus', du: 'raubst aus', 'er/sie/es': 'raubt aus', 'wir/sie/Sie': 'rauben aus', ihr: 'raubt aus' } },
  { id: 1144, german: 'ausreichen', pron: 'أوس رايشن', arabic: 'يكفي أو يكون كافياً', conj: { ich: 'reiche aus', du: 'reichst aus', 'er/sie/es': 'reicht aus', 'wir/sie/Sie': 'ausreichen', ihr: 'reicht aus' } },
  { id: 1145, german: 'ausrichten', pron: 'أوس ريختن', arabic: 'ينظّم مناسبة أو يبلّغ تحية أو يضبط اتجاهاً', conj: { ich: 'richte aus', du: 'richtest aus', 'er/sie/es': 'richtet aus', 'wir/sie/Sie': 'ausrichten', ihr: 'richtet aus' } },
  // { id: 1146, german: 'ausruhen', pron: 'أوس روهن', arabic: 'يستريح بعد جهد أو عمل', conj: { ich: 'ruhe aus', du: 'ruhst aus', 'er/sie/es': 'ruht aus', 'wir/sie/Sie': 'ausruhen', ihr: 'ruht aus' } },
  { id: 1147, german: 'aussagen', pron: 'أوس زاغن', arabic: 'يدلي بشهادة أو يفيد بمعلومة', conj: { ich: 'sage aus', du: 'sagst aus', 'er/sie/es': 'sagt aus', 'wir/sie/Sie': 'aussagen', ihr: 'sagt aus' } },
  { id: 1148, german: 'ausschalten', pron: 'أوس شالتن', arabic: 'يطفئ جهازاً أو يستبعد منافساً', conj: { ich: 'schalte aus', du: 'schaltest aus', 'er/sie/es': 'schaltet aus', 'wir/sie/Sie': 'ausschalten', ihr: 'schaltet aus' } },
  { id: 1149, german: 'ausscheiden', pron: 'أوس شايدن', arabic: 'يخرج من مسابقة أو يغادر منصباً', conj: { ich: 'scheide aus', du: 'scheidest aus', 'er/sie/es': 'scheidet aus', 'wir/sie/Sie': 'ausscheiden', ihr: 'scheidet aus' } },
  { id: 1150, german: 'ausschlagen', pron: 'أوس شلاغن', arabic: 'يرفض عرضاً أو يظهر طفح جلدي أو يتفرع', conj: { ich: 'schlage aus', du: 'schlägst aus', 'er/sie/es': 'schlägt aus', 'wir/sie/Sie': 'ausschlagen', ihr: 'schlagt aus' } },
  { id: 1151, german: 'ausschließen', pron: 'أوس شليسن', arabic: 'يستبعد أو يغلق الباب من الخارج', conj: { ich: 'schließe aus', du: 'schließt aus', 'er/sie/es': 'schließt aus', 'wir/sie/Sie': 'ausschließen', ihr: 'schließt aus' } },
  { id: 1152, german: 'ausschreiben', pron: 'أوس شرايبن', arabic: 'يطرح وظيفة أو مناقصة علناً', conj: { ich: 'schreibe aus', du: 'schreibst aus', 'er/sie/es': 'schreibt aus', 'wir/sie/Sie': 'ausschreiben', ihr: 'schreibt aus' } },
  { id: 1153, german: 'aussehen', pron: 'أوس زيهن', arabic: 'يبدو بمظهر معين', conj: { ich: 'sehe aus', du: 'siehst aus', 'er/sie/es': 'sieht aus', 'wir/sie/Sie': 'aussehen', ihr: 'seht aus' } },
  { id: 1154, german: 'aussetzen', pron: 'أوس زيتسن', arabic: 'يعلّق نشاطاً مؤقتاً أو يعرّض لخطر', conj: { ich: 'setze aus', du: 'setzt aus', 'er/sie/es': 'setzt aus', 'wir/sie/Sie': 'aussetzen', ihr: 'setzt aus' } },
  { id: 1155, german: 'aussortieren', pron: 'أوس زورتيرن', arabic: 'يفرز ويستبعد غير الصالح أو الزائد', conj: { ich: 'sortiere aus', du: 'sortierst aus', 'er/sie/es': 'sortiert aus', 'wir/sie/Sie': 'aussortieren', ihr: 'sortiert aus' } },
  { id: 1156, german: 'aussprechen', pron: 'أوس شپريشن', arabic: 'ينطق كلمة أو يعبّر عن امتنان/إدانة', conj: { ich: 'spreche aus', du: 'sprichst aus', 'er/sie/es': 'spricht aus', 'wir/sie/Sie': 'aussprechen', ihr: 'sprecht aus' } },
  { id: 1157, german: 'aussteigen', pron: 'أوس شتايغن', arabic: 'ينزل من سيارة أو قطار أو ينسحب من مشروع', conj: { ich: 'steige aus', du: 'steigst aus', 'er/sie/es': 'steigt aus', 'wir/sie/Sie': 'aussteigen', ihr: 'steigt aus' } },
  { id: 1158, german: 'ausstellen', pron: 'أوس شتيلن', arabic: 'يعرض أعمالاً في معرض أو يصدر جوازاً أو فاتورة', conj: { ich: 'stelle aus', du: 'stellst aus', 'er/sie/es': 'stellt aus', 'wir/sie/Sie': 'ausstellen', ihr: 'stellt aus' } },
  { id: 1159, german: 'ausstrahlen', pron: 'أوس شتراهلن', arabic: 'يبث برنامجاً أو يشعّ هدوءاً/طاقة', conj: { ich: 'strahle aus', du: 'strahlst aus', 'er/sie/es': 'strahlt aus', 'wir/sie/Sie': 'ausstrahlen', ihr: 'strahlt aus' } },
  { id: 1160, german: 'austauschen', pron: 'أوس تاوشن', arabic: 'يتبادل آراء أو معلومات أو قطع غيار', conj: { ich: 'tausche aus', du: 'tauschst aus', 'er/sie/es': 'tauscht aus', 'wir/sie/Sie': 'austauschen', ihr: 'tauscht aus' } },
  // أفعال إضافية جديدة بدون تكرار (1161 - 1220)
  { id: 1161, german: 'austragen', pron: 'أوس تراغن', arabic: 'يوزّع صحفاً أو طروداً أو يشطب اسماً من سجل', conj: { ich: 'trage aus', du: 'trägst aus', 'er/sie/es': 'trägt aus', 'wir/sie/Sie': 'austragen', ihr: 'tragt aus' } },
  { id: 1162, german: 'austreiben', pron: 'أوس ترايبن', arabic: 'يطرد أو يخرج شيئاً بالقوة أو يبدأ بالتبرعم', conj: { ich: 'treibe aus', du: 'treibst aus', 'er/sie/es': 'treibt aus', 'wir/sie/Sie': 'austreiben', ihr: 'treibt aus' } },
  { id: 1163, german: 'austreten', pron: 'أوس تريتن', arabic: 'ينسحب أو يستقيل من حزب أو نادي أو يتسرب سائل', conj: { ich: 'trete aus', du: 'trittst aus', 'er/sie/es': 'tritt aus', 'wir/sie/Sie': 'austreten', ihr: 'tretet aus' } },
  { id: 1164, german: 'ausüben', pron: 'أوس إيوبن', arabic: 'يمارس مهنة أو حقاً أو ضغطاً أو نفوذاً', conj: { ich: 'übe aus', du: 'übst aus', 'er/sie/es': 'übt aus', 'wir/sie/Sie': 'ausüben', ihr: 'übt aus' } },
  { id: 1165, german: 'auswählen', pron: 'أوس فيلن', arabic: 'يختار أو ينتقي من بين خيارات', conj: { ich: 'wähle aus', du: 'wählst aus', 'er/sie/es': 'wählt aus', 'wir/sie/Sie': 'auswählen', ihr: 'wählt aus' } },
  { id: 1166, german: 'auswandern', pron: 'أوس فاندرن', arabic: 'يهاجر خارج بلده للإقامة في الخارج', conj: { ich: 'wandere aus', du: 'wanderst aus', 'er/sie/es': 'wandert aus', 'wir/sie/Sie': 'auswandern', ihr: 'wandert aus' } },
  { id: 1167, german: 'ausweichen', pron: 'أوس فايشن', arabic: 'يتفادى سيارة أو ضربة أو يتهرب من سؤال', conj: { ich: 'weiche aus', du: 'weichst aus', 'er/sie/es': 'weicht aus', 'wir/sie/Sie': 'ausweichen', ihr: 'weicht aus' } },
  { id: 1168, german: 'ausweisen', pron: 'أوس فايزن', arabic: 'يرحّل أجنبياً أو يثبت الهوية أو يخصّص مساحة', conj: { ich: 'weise aus', du: 'weist aus', 'er/sie/es': 'weist aus', 'wir/sie/Sie': 'ausweisen', ihr: 'weist aus' } },
  { id: 1169, german: 'auswirken', pron: 'أوس فيركن', arabic: 'يؤثّر أو يترك أثراً سلبياً أو إيجابياً', conj: { ich: 'wirke aus', du: 'wirkst aus', 'er/sie/es': 'wirkt aus', 'wir/sie/Sie': 'auswirken', ihr: 'wirkt aus' } },
  { id: 1170, german: 'ausziehen', pron: 'أوس تسيهن', arabic: 'يخلع ملابسه أو ينتقل خارج مسكنه', conj: { ich: 'ziehe aus', du: 'ziehst aus', 'er/sie/es': 'zieht aus', 'wir/sie/Sie': 'ausziehen', ihr: 'zieht aus' } },
  { id: 1171, german: 'baden', pron: 'بادن', arabic: 'يستحم أو يسبح في بحر أو بحيرة', conj: { ich: 'bade', du: 'badest', 'er/sie/es': 'badet', 'wir/sie/Sie': 'baden', ihr: 'badet' } },
  { id: 1172, german: 'bangen', pron: 'بانغن', arabic: 'يقلق أو يخشى على مصير شخص أو أمر', conj: { ich: 'bange', du: 'bangst', 'er/sie/es': 'bangt', 'wir/sie/Sie': 'bangen', ihr: 'bangt' } },
  { id: 1173, german: 'basteln', pron: 'باستلن', arabic: 'يصنع أشياء يدوياً أو يركّب نماذج هواية', conj: { ich: 'bastle', du: 'bastelst', 'er/sie/es': 'bastelt', 'wir/sie/Sie': 'basteln', ihr: 'bastelt' } },
  { id: 1174, german: 'bearbeiten', pron: 'بئآربايتن', arabic: 'يعالج ملفاً أو نصاً أو يفلح أرضاً أو يشتغل على مهمة', conj: { ich: 'bearbeite', du: 'bearbeitest', 'er/sie/es': 'bearbeitet', 'wir/sie/Sie': 'bearbeiten', ihr: 'bearbeitet' } },
  { id: 1175, german: 'beaufsichtigen', pron: 'بئأوفزيشتيغن', arabic: 'يشرف أو يراقب عملاً أو أطفالاً', conj: { ich: 'beaufsichtige', du: 'beaufsichtigst', 'er/sie/es': 'beaufsichtigt', 'wir/sie/Sie': 'beaufsichtigen', ihr: 'beaufsichtigt' } },
  { id: 1176, german: 'beauftragen', pron: 'بئأوفتراغن', arabic: 'يكلّف جهة أو شخصاً بمهمة أو مشروع', conj: { ich: 'beauftrage', du: 'beauftragst', 'er/sie/es': 'beauftragt', 'wir/sie/Sie': 'beauftragen', ihr: 'beauftragt' } },
  { id: 1177, german: 'bebauen', pron: 'بباون', arabic: 'يعمّر أرضاً بالبناء أو يزرعها', conj: { ich: 'bebaue', du: 'bebaust', 'er/sie/es': 'bebaut', 'wir/sie/Sie': 'bebauen', ihr: 'bebaut' } },
  { id: 1178, german: 'beben', pron: 'بيبن', arabic: 'يرتجف أو تهتز الأرض من زلزال', conj: { ich: 'bebe', du: 'bebst', 'er/sie/es': 'bebt', 'wir/sie/Sie': 'beben', ihr: 'bebt' } },
  { id: 1179, german: 'bedanken', pron: 'بدانكن', arabic: 'يشكر شخصاً أو يعبّر عن امتنانه', conj: { ich: 'bedanke', du: 'bedankst', 'er/sie/es': 'bedankt', 'wir/sie/Sie': 'bedanken', ihr: 'bedankt' } },
  { id: 1180, german: 'bedecken', pron: 'بديكن', arabic: 'يغطّي سطحاً أو يحجب رؤية', conj: { ich: 'bedecke', du: 'bedeckst', 'er/sie/es': 'bedeckt', 'wir/sie/Sie': 'bedecken', ihr: 'bedeckt' } },
  { id: 1181, german: 'bedenken', pron: 'بدينكن', arabic: 'يأخذ في الحسبان أو يفكر في عواقب', conj: { ich: 'bedenke', du: 'bedenkst', 'er/sie/es': 'bedenkt', 'wir/sie/Sie': 'bedenken', ihr: 'bedenkt' } },
  { id: 1182, german: 'bedeuten', pron: 'بدويتن', arabic: 'يعني أو يرمز إلى أو يمثّل أهمية', conj: { ich: 'bedeute', du: 'bedeutest', 'er/sie/es': 'bedeutet', 'wir/sie/Sie': 'bedeuten', ihr: 'bedeutet' } },
  { id: 1183, german: 'bedienen', pron: 'بدينن', arabic: 'يخدم عميلاً أو يشغّل جهازاً أو يستخدم قائمة', conj: { ich: 'bediene', du: 'bedienst', 'er/sie/es': 'bedient', 'wir/sie/Sie': 'bedienen', ihr: 'bedient' } },
  { id: 1184, german: 'bedrängen', pron: 'بدرينغن', arabic: 'يضيّق الخناق على شخص أو يلحّ عليه بشدة', conj: { ich: 'bedränge', du: 'bedrängst', 'er/sie/es': 'bedrängt', 'wir/sie/Sie': 'bedrängen', ihr: 'bedrängt' } },
  { id: 1185, german: 'bedrohen', pron: 'بدروهن', arabic: 'يهدّد أماناً أو حياة أو استقراراً', conj: { ich: 'bedrohe', du: 'bedrohst', 'er/sie/es': 'bedroht', 'wir/sie/Sie': 'bedrohen', ihr: 'bedroht' } },
  { id: 1186, german: 'bedauern', pron: 'بداورن', arabic: 'يأسف أو يتحسر على أمر', conj: { ich: 'bedauere', du: 'bedauerst', 'er/sie/es': 'bedauert', 'wir/sie/Sie': 'bedauern', ihr: 'bedauert' } },
  { id: 1187, german: 'beeilen', pron: 'بئايلن', arabic: 'يسرع أو يستعجل', conj: { ich: 'beeile', du: 'beeilst', 'er/sie/es': 'beeilt', 'wir/sie/Sie': 'beeilen', ihr: 'beeilt' } },
  { id: 1188, german: 'beeindrucken', pron: 'بئآيندروكن', arabic: 'يبهر أو يترك انطباعاً قوياً', conj: { ich: 'beeindrucke', du: 'beeindruckst', 'er/sie/es': 'beeindruckt', 'wir/sie/Sie': 'beeindrucken', ihr: 'beeindruckt' } },
  { id: 1189, german: 'beeinflussen', pron: 'بئآينفلوسن', arabic: 'يؤثّر في قرار أو سلوك أو مجرى أحداث', conj: { ich: 'beeinflusse', du: 'beeinflusst', 'er/sie/es': 'beeinflusst', 'wir/sie/Sie': 'beeinflussen', ihr: 'beeinflusst' } },
  { id: 1190, german: 'beenden', pron: 'بئإندن', arabic: 'ينهي أو يختتم عملاً أو علاقة أو فترة', conj: { ich: 'beende', du: 'beendest', 'er/sie/es': 'beendet', 'wir/sie/Sie': 'beenden', ihr: 'beendet' } },
  { id: 1191, german: 'beengen', pron: 'بئإنغن', arabic: 'يضيّق على شخص أو يخنقه نفسياً أو مكانياً', conj: { ich: 'beenge', du: 'beengst', 'er/sie/es': 'beengt', 'wir/sie/Sie': 'beengen', ihr: 'beengt' } },
  { id: 1192, german: 'befassen', pron: 'بفاسن', arabic: 'ينشغل بدراسة موضوع أو يتناول قضية', conj: { ich: 'befasse', du: 'befasst', 'er/sie/es': 'befasst', 'wir/sie/Sie': 'befassen', ihr: 'befasst' } },
  { id: 1193, german: 'befehlen', pron: 'بفيلن', arabic: 'يأمر بصرامة أو يصدر أمراً عسكرياً', conj: { ich: 'befehle', du: 'befiehlst', 'er/sie/es': 'befiehlt', 'wir/sie/Sie': 'befehlen', ihr: 'befehlt' } },
  { id: 1194, german: 'befestigen', pron: 'بفيستيغن', arabic: 'يثبّت بإحكام أو يحصّن موقعاً', conj: { ich: 'befestige', du: 'befestigst', 'er/sie/es': 'befestigt', 'wir/sie/Sie': 'befestigen', ihr: 'befestigt' } },
  { id: 1195, german: 'befinden', pron: 'بفيندن', arabic: 'يوجد في مكان أو يكون في حالة معينة', conj: { ich: 'befinde', du: 'befindest', 'er/sie/es': 'befindet', 'wir/sie/Sie': 'befinden', ihr: 'befindet' } },
  { id: 1196, german: 'befolgen', pron: 'بفولغن', arabic: 'يتّبع تعليمات أو ينفّذ نصيحة أو قاعدة', conj: { ich: 'befolge', du: 'befolgst', 'er/sie/es': 'befolgt', 'wir/sie/Sie': 'befolgen', ihr: 'befolgt' } },
  { id: 1197, german: 'befördern', pron: 'بفووردرن', arabic: 'يرقّي موظفاً أو ينقل ركاباً/بضائع', conj: { ich: 'befördere', du: 'beförderst', 'er/sie/es': 'befördert', 'wir/sie/Sie': 'befördern', ihr: 'befördert' } },
  { id: 1198, german: 'befreien', pron: 'بفراين', arabic: 'يحرّر أو يخلّص من قيد أو أسر أو ألم', conj: { ich: 'befreie', du: 'befreist', 'er/sie/es': 'befreit', 'wir/sie/Sie': 'befreien', ihr: 'befreit' } },
  { id: 1199, german: 'befreunden', pron: 'بفرويندن', arabic: 'يصادق أو يصبح صديقاً لـ', conj: { ich: 'befreunde', du: 'befreundest', 'er/sie/es': 'befreundet', 'wir/sie/Sie': 'befreunden', ihr: 'befreundet' } },
  { id: 1200, german: 'befriedigen', pron: 'بفريديغن', arabic: 'يرضي حاجة أو يلبّي رغبة أو مطلباً', conj: { ich: 'befriedige', du: 'befriedigst', 'er/sie/es': 'befriedigt', 'wir/sie/Sie': 'befriedigen', ihr: 'befriedigt' } },
  { id: 1201, german: 'befürchten', pron: 'بفيورشتن', arabic: 'يخشى أو يتوقع حدوث أمر سيئ', conj: { ich: 'befürchte', du: 'befürchtest', 'er/sie/es': 'befürchtet', 'wir/sie/Sie': 'befürchten', ihr: 'befürchtet' } },
  { id: 1202, german: 'befürworten', pron: 'بفيورفورتن', arabic: 'يؤيّد أو يدعم اقتراحاً أو قراراً', conj: { ich: 'befürworte', du: 'befürwortest', 'er/sie/es': 'befürwortet', 'wir/sie/Sie': 'befürworten', ihr: 'befürwortet' } },
  { id: 1203, german: 'begeistern', pron: 'بغايسترن', arabic: 'يحمس أو يثير إعجاباً وحماساً كبيراً', conj: { ich: 'begeistere', du: 'begeisterst', 'er/sie/es': 'begeistert', 'wir/sie/Sie': 'begeistern', ihr: 'begeistert' } },
  { id: 1204, german: 'begießen', pron: 'بغيسن', arabic: 'يسقي نباتاً أو يحتفل بمناسبة بتناول مشروب', conj: { ich: 'begieße', du: 'begießt', 'er/sie/es': 'begießt', 'wir/sie/Sie': 'begießen', ihr: 'begießt' } },
  { id: 1205, german: 'beglückwünschen', pron: 'بغليوكفيونشن', arabic: 'يهنّئ بحرارة بمناسبة سعيدة أو نجاح', conj: { ich: 'beglückwünsche', du: 'beglückwünschst', 'er/sie/es': 'beglückwünscht', 'wir/sie/Sie': 'beglückwünschen', ihr: 'beglückwünscht' } },
  { id: 1206, german: 'begrenzen', pron: 'بغرينتسن', arabic: 'يحدّ أو يقيّد نطاقاً أو عدداً أو وقتاً', conj: { ich: 'begrenze', du: 'begrenzt', 'er/sie/es': 'begrenzt', 'wir/sie/Sie': 'begrenzen', ihr: 'begrenzt' } },
  { id: 1207, german: 'begrüßen', pron: 'بغريوسن', arabic: 'يحيّي أو يستقبل بالترحاب أو يرحب بفكرة', conj: { ich: 'begrüße', du: 'begrüßt', 'er/sie/es': 'begrüßt', 'wir/sie/Sie': 'begrüßen', ihr: 'begrüßt' } },
  { id: 1208, german: 'begünstigen', pron: 'بغونستيغن', arabic: 'يفضّل أو يسهّل أو يعزّز فرصة أمر', conj: { ich: 'begünstige', du: 'begünstigst', 'er/sie/es': 'begünstigt', 'wir/sie/Sie': 'begünstigen', ihr: 'begünstigt' } },
  { id: 1209, german: 'behalten', pron: 'بهالتن', arabic: 'يحتفظ بشيء أو يحفظ معلومة في ذاكرته', conj: { ich: 'behalte', du: 'behältst', 'er/sie/es': 'behält', 'wir/sie/Sie': 'behalten', ihr: 'behaltet' } },
  { id: 1210, german: 'behandeln', pron: 'بهاندلن', arabic: 'يعالج مريضاً أو يعامل شخصاً أو يتناول موضوعاً', conj: { ich: 'behandle', du: 'behandelst', 'er/sie/es': 'behandelt', 'wir/sie/Sie': 'behandeln', ihr: 'behandelt' } },
  { id: 1211, german: 'beharren', pron: 'بهارن', arabic: 'يصرّ على موقف أو رأي بثبات', conj: { ich: 'beharre', du: 'beharrst', 'er/sie/es': 'beharrt', 'wir/sie/Sie': 'beharren', ihr: 'beharrt' } },
  { id: 1212, german: 'beherrschen', pron: 'بهيرشن', arabic: 'يتقن لغة أو مهارة أو يسيطر على انفعالاته أو منطقة', conj: { ich: 'beherrsche', du: 'beherrschst', 'er/sie/es': 'beherrscht', 'wir/sie/Sie': 'beherrschen', ihr: 'beherrscht' } },
  { id: 1213, german: 'behindern', pron: 'بهيندرن', arabic: 'يعيق حركة أو تقدماً أو عملاً', conj: { ich: 'behindere', du: 'behinderst', 'er/sie/es': 'behindert', 'wir/sie/Sie': 'behindern', ihr: 'behindert' } },
  { id: 1214, german: 'behoffen', pron: 'بهوفن', arabic: 'يأمل في حصول شيء', conj: { ich: 'behoffe', du: 'behoffst', 'er/sie/es': 'behofft', 'wir/sie/Sie': 'behoffen', ihr: 'behofft' } },
  { id: 1215, german: 'bejubeln', pron: 'بيوبلن', arabic: 'يحتفي بحماس ويهتف فرحاً لشخص أو إنجاز', conj: { ich: 'bejuble', du: 'bejubelst', 'er/sie/es': 'bejubelt', 'wir/sie/Sie': 'bejubeln', ihr: 'bejubelt' } },
  { id: 1216, german: 'bekämpfen', pron: 'بكيمفن', arabic: 'يكافح أو يحارب مرضاً أو فساداً أو عدواً', conj: { ich: 'bekämpfe', du: 'bekämpfst', 'er/sie/es': 'bekämpft', 'wir/sie/Sie': 'bekämpfen', ihr: 'bekämpft' } },
  { id: 1217, german: 'bekennen', pron: 'بكينن', arabic: 'يقرّ أو يعترف بمعتقد أو ذنب أو انتماء', conj: { ich: 'bekenne', du: 'bekennst', 'er/sie/es': 'bekennt', 'wir/sie/Sie': 'bekennen', ihr: 'bekennt' } },
  { id: 1218, german: 'beklagen', pron: 'بكلاغن', arabic: 'يشتكي من أمر أو يندب حظاً أو خسارة', conj: { ich: 'beklage', du: 'beklagst', 'er/sie/es': 'beklagt', 'wir/sie/Sie': 'beklagen', ihr: 'beklagt' } },
  { id: 1219, german: 'bekleben', pron: 'بكليبن', arabic: 'يلصق ورقاً أو ملصقات على سطح', conj: { ich: 'beklebe', du: 'beklebst', 'er/sie/es': 'beklebt', 'wir/sie/Sie': 'bekleben', ihr: 'beklebt' } },
  // { id: 1220, german: 'bekommen', pron: 'بكومن', arabic: 'يحصل على أو يتلقى أو يصاب بمرض', conj: { ich: 'bekomme', du: 'bekommst', 'er/sie/es': 'bekommt', 'wir/sie/Sie': 'bekommen', ihr: 'bekommt' } }
];

export default function GermanVerbsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openVerbs, setOpenVerbs] = useState({ 1: true });

  const toggleVerb = (id) => {
    setOpenVerbs((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text, e) => {
    if (e) e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const filteredVerbs = verbsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.pron.includes(searchTerm)
  );

  return (
    <div style={{ padding: '20px 0 40px 0', width: '95%', margin: '0 auto', color: '#ffffff', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 20px;
          color: inherit;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
          width: 100%;
        }
        .search-input {
          width: 100%;
          padding: 8px 14px;
          border-radius: 20px;
          border: 1px solid #ffffff;
          background: transparent;
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 42px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          border: 1.5px solid #ffffff;
          border-radius: 22px 6px 22px 6px;
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          background: transparent;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .item-number {
          position: absolute;
          top: -12px;
          left: 18px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: bold;
          font-style: italic;
          z-index: 2;
        }
        .pronunciation-wrapper {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          color: #ff3333;
          padding: 2px 18px;
          border-radius: 14px;
          font-size: 0.85rem;
          font-weight: 900;
          z-index: 2;
          white-space: nowrap;
          cursor: pointer;
        }
        .speaker-left {
          position: absolute;
          left: -20px;
          top: 30%;
          transform: translateY(-50%) rotate(-130deg);
          font-size: 0.85rem;
          display: inline-block;
        }
        .speaker-right {
          position: absolute;
          right: -20px;
          top: 30%;
          transform: translateY(-50%) rotate(-50deg);
          font-size: 0.85rem;
          display: inline-block;
        }
        .verb-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          direction: ltr;
          padding: 4px 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        .verb-main-row:hover {
          background-color: rgba(0, 191, 255, 0.15);
        }
        .verb-main-row:hover .german-word {
          color: #00bfff;
        }
        .german-word {
          font-size: 1.25rem;
          font-weight: 900;
          font-style: italic;
          direction: ltr;
          text-align: left;
          transition: color 0.2s ease;
        }
        .arabic-word {
          font-size: 1.25rem;
          font-weight: 900;
          text-align: right;
          direction: rtl;
          color: #ffffff;
        }
        .toggle-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          padding: 3px 18px;
          border-radius: 30px 6px;
          font-size: 0.75rem;
          font-weight: 900;
          color: #ffffff;
          border: none;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
        }
        .toggle-btn.btn-show {
          background-color: #22c55e;
        }
        .toggle-btn.btn-hide {
          background-color: #ff3333;
        }
        .divider {
          border-top: 1px dashed rgba(255, 255, 255, 0.4);
          margin: 12px 0 10px 0;
          width: 100%;
        }
        .conjugation-table {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
          margin-bottom: 6px;
          direction: ltr;
        }
        .conj-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          direction: ltr;
          padding: 4px 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        .conj-row:hover {
          background-color: rgba(0, 191, 255, 0.15);
        }
        .conj-row:hover .pronoun {
          color: #ffffff;
        }
        .conj-row:hover .verb-form {
          color: #00bfff;
        }
        .pronoun {
          color: #00bfff;
          font-size: 1.05rem;
          font-weight: 900;
          font-style: italic;
          direction: ltr;
          text-align: left;
          transition: color 0.2s ease;
        }
        .verb-form {
          color: #ffffff;
          font-size: 1.05rem;
          font-weight: bold;
          font-style: italic;
          direction: ltr;
          text-align: right;
          transition: color 0.2s ease;
        }
      `}</style>

      <h1 className="page-title">تصريف الأفعال الألمانية 📖</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فعل، ترجمته، أو نطقه..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredVerbs.map((item, index) => {
          const isOpen = !!openVerbs[item.id];
          return (
            <div key={item.id} className="vocab-card">
              {/* رقم الكارت */}
              <div className="item-number">{index + 1}</div>

              {/* شريط النطق والسماعات */}
              <div className="pronunciation-wrapper" onClick={(e) => speakGerman(item.german, e)}>
                <span className="speaker-left">🔊</span>
                <span>{item.pron}</span>
                <span className="speaker-right">🔊</span>
              </div>

              {/* الصف الرئيسي: الضغط في أي مكان على السطر يسمع الفعل ويعمل Hover تماماً مثل التصريفات */}
              <div
                className="verb-main-row"
                onClick={(e) => speakGerman(item.german, e)}
              >
                <div className="german-word">{item.german}</div>
                <div className="arabic-word">{item.arabic}</div>
              </div>

              {/* قائمة التصريفات عند الفتح */}
              {isOpen && (
                <>
                  <div className="divider"></div>
                  <div className="conjugation-table">
                    {Object.entries(item.conj).map(([pronoun, form]) => {
                      const speechText = pronoun === 'wir/sie/Sie' ? `wir, sie, Sie ${form}` : `${pronoun} ${form}`;
                      const displayPronoun = pronoun === 'wir/sie/Sie' ? 'wir / sie / Sie' : pronoun;

                      return (
                        <div
                          key={pronoun}
                          className="conj-row"
                          onClick={(e) => speakGerman(speechText, e)}
                        >
                          <div className="pronoun">{displayPronoun}</div>
                          <div className="verb-form">{form}</div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* زر الإظهار والإخفاء للتحكم بالفتح والقفل حصراً */}
              <button
                className={`toggle-btn ${isOpen ? 'btn-hide' : 'btn-show'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleVerb(item.id);
                }}
              >
                {isOpen ? 'إخفاء التصريفات' : 'إظهار التصريفات'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}