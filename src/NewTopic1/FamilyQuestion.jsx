import React, { useState } from 'react';

const familyQuestionsData = [
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الخصوصية والأسئلة الشخصية',
    questionAr: 'ما اسم والدتك؟',
    questionDe: 'Wie heißt deine Mutter?',
    answers: [
      {
        arabic: 'هذا أمر شخصي.',
        german: 'Das ist privat.'
      },
      {
        arabic: 'أفضّل ألا أذكر ذلك، فهذا أمر شخصي.',
        german: 'Das möchte ich nicht sagen, das ist privat.'
      }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الخصوصية والأسئلة الشخصية',
    questionAr: 'ما اسم أختك؟',
    questionDe: 'Wie heißt deine Schwester?',
    answers: [
      {
        arabic: 'هذا أمر شخصي.',
        german: 'Das ist privat.'
      },
      {
        arabic: 'هذا أمر شخصي ولا أحب مشاركته.',
        german: 'Das ist privat und ich teile das nicht gern.'
      }
    ]
  },
  {
    id: 3,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'هل لديك أشقاء؟',
    questionDe: 'Hast du Geschwister?',
    answers: [
      {
        arabic: 'نعم، لدي أخ وأخت.',
        german: 'Ja, ich habe einen Bruder und eine Schwester.'
      },
      {
        arabic: 'لا، أنا طفل وحيد وليس لدي أشقاء.',
        german: 'Nein, ich bin ein Einzelkind und habe keine Geschwister.'
      }
    ]
  },
  {
    id: 4,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'كم عدد أفراد عائلتك؟',
    questionDe: 'Wie viele Personen sind in deiner Familie?',
    answers: [
      {
        arabic: 'نحن خمسة أفراد: أبي وأمي وأخواي وأنا.',
        german: 'Wir sind fünf Personen: mein Vater, meine Mutter, meine zwei Brüder und ich.'
      },
      {
        arabic: 'عائلتنا صغيرة وتتكوّن من ثلاثة أفراد.',
        german: 'Unsere Familie ist klein und besteht aus drei Personen.'
      }
    ]
  },
  {
    id: 5,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ماذا يعمل أبوك وماذا تعمل أمك؟',
    questionDe: 'Was macht dein Vater beruflich und was macht deine Mutter?',
    answers: [
      {
        arabic: 'أبي يعمل مهندسًا، وأمي تعمل معلمة.',
        german: 'Mein Vater arbeitet als Ingenieur und meine Mutter ist Lehrerin.'
      },
      {
        arabic: 'أبي متقاعد الآن، وأمي تعمل في مكتب.',
        german: 'Mein Vater ist jetzt Rentner und meine Mutter arbeitet in einem Büro.'
      }
    ]
  },
  {
    id: 6,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'أين تسكن عائلتك؟',
    questionDe: 'Wo wohnt deine Familie?',
    answers: [
      {
        arabic: 'عائلتي تسكن في نفس المدينة، وأنا أزورهم كثيرًا.',
        german: 'Meine Familie wohnt in derselben Stadt und ich besuche sie oft.'
      },
      {
        arabic: 'والداي يسكنان في مدينة أخرى، لذلك نتحدث هاتفيًا كل مساء.',
        german: 'Meine Eltern wohnen in einer anderen Stadt, deshalb telefonieren wir jeden Abend.'
      }
    ]
  },
  {
    id: 7,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'هل لديك أبناء؟',
    questionDe: 'Hast du Kinder?',
    answers: [
      {
        arabic: 'نعم، لدي ابن يبلغ من العمر عشر سنوات وابنة عمرها سبع سنوات.',
        german: 'Ja, ich habe einen Sohn, der zehn Jahre alt ist, und eine Tochter, die sieben ist.'
      },
      {
        arabic: 'لا، لست متزوجًا بعد وليس لدي أطفال.',
        german: 'Nein, ich bin noch nicht verheiratet und habe keine Kinder.'
      }
    ]
  },
  {
    id: 8,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ماذا تحب أن تفعل مع عائلتك في عطلة نهاية الأسبوع؟',
    questionDe: 'Was machst du am Wochenende gern mit deiner Familie?',
    answers: [
      {
        arabic: 'نحب أن نتناول الغداء معًا ونذهب للتنزه في الحديقة.',
        german: 'Wir essen gern zusammen zu Mittag und gehen im Park spazieren.'
      },
      {
        arabic: 'أحيانًا نطبخ معًا في المنزل أو نشاهد فيلمًا.',
        german: 'Manchmal kochen wir zusammen zu Hause oder schauen einen Film.'
      }
    ]
  },
  {
    id: 9,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'من يساعدك أكثر عندما تواجه مشكلة؟',
    questionDe: 'Wer hilft dir am meisten, wenn du ein Problem hast?',
    answers: [
      {
        arabic: 'أبي وأمي يساعدانني دائمًا ويعطياني نصيحة جيدة.',
        german: 'Mein Vater und meine Mutter helfen mir immer und geben mir einen guten Rat.'
      },
      {
        arabic: 'أختي وأفضل صديق لي يستمعان إليّ ويدعمانني.',
        german: 'Meine Schwester und mein bester Freund hören mir zu und unterstützen mich.'
      }
    ]
  },
  {
    id: 10,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'لمن تشبه أكثر في عائلتك من حيث الشكل أو الطباع؟',
    questionDe: 'Wem siehst du in deiner Familie am ähnlichsten?',
    answers: [
      {
        arabic: 'أشبه والدي كثيرًا في الشكل، وأشبه والدتي في الهدوء.',
        german: 'Ich sehe meinem Vater äußerlich sehr ähnlich und meiner Mutter in der Ruhe.'
      },
      {
        arabic: 'يقول كثيرون إنني أشبه أخي في الابتسامة والطباع.',
        german: 'Viele sagen, dass ich meinem Bruder beim Lachen und im Charakter ähnele.'
      }
    ]
  },
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'من يطبخ في المنزل عادةً ومن يعتني بالمنزل أو التسوق؟',
    questionDe: 'Wer kocht meistens zu Hause und wer kümmert sich um den Haushalt oder das Einkaufen?',
    answers: [
      {
        arabic: 'أمي تطبخ غالبًا، ونتقاسم جميعًا التسوق وترتيب المنزل.',
        german: 'Meine Mutter kocht meistens und wir teilen uns alle das Einkaufen und Aufräumen.'
      },
      {
        arabic: 'أحيانًا أطبخ بنفسي في المساء ونشتري المستلزمات معًا في نهاية الأسبوع.',
        german: 'Manchmal koche ich abends selbst und wir kaufen am Wochenende zusammen ein.'
      }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'هل لديكم عادة معينة تفعلونها كل أسبوع أو في الأعياد؟',
    questionDe: 'Habt ihr eine bestimmte Tradition oder Gewohnheit jede Woche oder an Feiertagen?',
    answers: [
      {
        arabic: 'نعم، نجتمع كل جمعة على غداء عائلي ونطمئن على بعضنا.',
        german: 'Ja, wir treffen uns jeden Freitag zum Familienessen und fragen, wie es allen geht.'
      },
      {
        arabic: 'في الأعياد نزور الأقارب ونحتفل معًا في أجواء دافئة.',
        german: 'An Feiertagen besuchen wir Verwandte und feiern zusammen in gemütlicher Runde.'
      }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'هل تفضل السكن قريبًا من عائلتك أم في مدينة أخرى، وكيف تتواصلون؟',
    questionDe: 'Wohnst du lieber in der Nähe deiner Familie oder in einer anderen Stadt, und wie bleibt ihr in Kontakt?',
    answers: [
      {
        arabic: 'أفضل السكن قريبًا من عائلتي لسهولة الزيارة، ونتواصل يوميًا بالرسائل والمكالمات.',
        german: 'Ich wohne gern in der Nähe meiner Familie, weil Besuche leicht sind, und wir schreiben und telefonieren täglich.'
      },
      {
        arabic: 'حتى إذا كنت في مدينة أخرى، نبقى على تواصل دائم عبر الهاتف والرسائل.',
        german: 'Auch wenn ich in einer anderen Stadt bin, bleiben wir über Telefon und Nachrichten in Kontakt.'
      }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ما أهم قيمة تربّيت عليها في عائلتك وتراها مهمة؟',
    questionDe: 'Welcher Wert aus deiner Familie ist dir besonders wichtig?',
    answers: [
      {
        arabic: 'الاحترام والصدق ومساعدة الآخرين من أهم القيم التي تعلمتها في عائلتي.',
        german: 'Respekt, Ehrlichkeit und anderen zu helfen gehören zu den wichtigsten Werten aus meiner Familie.'
      },
      {
        arabic: 'الصبر والتعاون والوفاء تجعل العلاقات الأسرية قوية دائمًا.',
        german: 'Geduld, Zusammenhalt und Treue machen familiäre Beziehungen immer stark.'
      }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ما الكلمة أو العبارة التي تحب قولها كثيرًا لعائلتك؟',
    questionDe: 'Welches Wort oder welchen Satz sagst du deiner Familie besonders gern?',
    answers: [
      {
        arabic: 'أقول لهم دائمًا: شكرًا لكم على كل شيء، أنا أحبكم.',
        german: 'Ich sage ihnen oft: Danke für alles, ich habe euch lieb.'
      },
      {
        arabic: 'وأقول لهم: أنا سعيد جدًا بوجودكم معي دائمًا.',
        german: 'Und ich sage: Ich bin sehr froh, dass ihr immer für mich da seid.'
      }
    ]
  },
  {
    id: 16,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'هل لا يزال أجدادك على قيد الحياة؟',
    questionDe: 'Leben deine Großeltern noch?',
    answers: [
      {
        arabic: 'نعم، جدتي بصحة جيدة وتعيش قريبًا منا.',
        german: 'Ja, meine Großmutter ist gesund und wohnt ganz in der Nähe.'
      },
      {
        arabic: 'جدي متوفى، لكن جدتي تزورنا في المناسبات.',
        german: 'Mein Großvater ist gestorben, aber meine Großmutter besucht uns zu Festen.'
      }
    ]
  },
  {
    id: 17,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'ماذا يحب جدك وجدتك أن يفعلا في وقت الفراغ؟',
    questionDe: 'Was machen dein Großvater und deine Großmutter gern in ihrer Freizeit?',
    answers: [
      {
        arabic: 'جدي يقرأ الجريدة ويذهب للتنزه، وجدتي تخبز الكعك وتعتني بالأزهار.',
        german: 'Mein Großvater liest die Zeitung und geht spazieren, und meine Großmutter bäckt Kuchen und pflegt Blumen.'
      },
      {
        arabic: 'يحب أجدادي سماع الموسيقى والجلوس في الحديقة.',
        german: 'Meine Großeltern hören gern Musik und sitzen im Garten.'
      }
    ]
  },
  {
    id: 18,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'متى تزور أجدادك عادةً؟',
    questionDe: 'Wann besuchst du normalerweise deine Großeltern?',
    answers: [
      {
        arabic: 'أزورهم عادةً عصر يوم الأحد وأشرب معهم القهوة أو الشاي.',
        german: 'Ich besuche sie normalerweise am Sonntagnachmittag und trinke mit ihnen Kaffee oder Tee.'
      },
      {
        arabic: 'نذهب لزيارتهم في الإجازات وفي الأعياد العائلية.',
        german: 'Wir fahren in den Ferien und an Familienfesten zu ihnen.'
      }
    ]
  },
  {
    id: 19,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'ما أجمل ذكرى لديك من مرحلة الطفولة مع عائلتك؟',
    questionDe: 'Was ist deine schönste Erinnerung aus der Kindheit mit deiner Familie?',
    answers: [
      {
        arabic: 'أتذكر رحلاتنا الصيفية معًا عندما كنا نلعب في الخارج طوال اليوم.',
        german: 'Ich erinnere mich an unsere Sommerausflüge, als wir den ganzen Tag draußen gespielt haben.'
      },
      {
        arabic: 'أتذكر عندما كانت جدتي تحكي لنا القصص قبل النوم.',
        german: 'Ich erinnere mich daran, wie meine Großmutter uns vor dem Schlafengehen Geschichten erzählt hat.'
      }
    ]
  },
  {
    id: 20,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'هل تتعلم شيئًا من جيل الأجداد؟',
    questionDe: 'Lernst du etwas von der Generation der Großeltern?',
    answers: [
      {
        arabic: 'نعم، أتعلم منهم الصبر والهدوء والاهتمام بالتفاصيل.',
        german: 'Ja, ich lerne von ihnen Geduld, Ruhe und Aufmerksamkeit für Details.'
      },
      {
        arabic: 'أتعلم منهم وصفات قديمة وقصصًا عن حياة الماضي.',
        german: 'Ich lerne von ihnen alte Rezepte und Geschichten über das Leben früher.'
      }
    ]
  },
  {
    id: 21,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'هل لديك أعمام أو أخوال أو عمات أو خالات قريبون منك؟',
    questionDe: 'Hast du Onkel, Tanten, Cousins oder Cousinen, die dir nahestehen?',
    answers: [
      {
        arabic: 'نعم، لدي خال لطيف وابن عم نخرج معًا أحيانًا إلى السينما.',
        german: 'Ja, ich habe einen netten Onkel und einen Cousin, mit dem ich manchmal ins Kino gehe.'
      },
      {
        arabic: 'نعم، خالتي تسكن قريبًا وتدعونا دائمًا إلى الغداء.',
        german: 'Ja, meine Tante wohnt in der Nähe und lädt uns oft zum Mittagessen ein.'
      }
    ]
  },
  {
    id: 22,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'أين يجتمع أقاربكم في المناسبات الكبيرة؟',
    questionDe: 'Wo treffen sich eure Verwandten bei großen Anlässen?',
    answers: [
      {
        arabic: 'نجتمع في منزل العائلة الكبير أو في حديقة المنزل في الصيف.',
        german: 'Wir treffen uns im großen Elternhaus oder im Garten, wenn es Sommer ist.'
      },
      {
        arabic: 'أحيانًا نستأجر مكانًا مناسبًا عندما يكون عدد الأقارب كبيرًا.',
        german: 'Manchmal mieten wir einen passenden Raum, wenn viele Verwandte kommen.'
      }
    ]
  },
  {
    id: 23,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'هل تبقون على تواصل مع الأقارب الذين يسكنون بعيدًا؟',
    questionDe: 'Bleibt ihr in Kontakt mit Verwandten, die weit weg wohnen?',
    answers: [
      {
        arabic: 'نعم، نتحدث هاتفيًا ونرسل رسائل وصورًا للعائلة باستمرار.',
        german: 'Ja, wir telefonieren und schicken regelmäßig Nachrichten und Familienfotos.'
      },
      {
        arabic: 'نعم، ونزورهم مرة أو مرتين في السنة في الإجازة.',
        german: 'Ja, und wir besuchen sie ein- oder zweimal im Jahr im Urlaub.'
      }
    ]
  },
  {
    id: 24,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'من أين أصل عائلتك؟',
    questionDe: 'Woher stammt deine Familie?',
    answers: [
      {
        arabic: 'عائلتي من هنا، ونشأنا جميعًا في نفس البلد.',
        german: 'Meine Familie stammt von hier und wir sind alle im selben Land aufgewachsen.'
      },
      {
        arabic: 'أصول عائلتي من مدينة أخرى، لكننا نسكن هنا منذ سنوات.',
        german: 'Meine Familie kommt ursprünglich aus einer anderen Stadt, aber wir wohnen schon lange hier.'
      }
    ]
  },
  {
    id: 25,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'ماذا يعني لك كلمة الوطن أو البيت؟',
    questionDe: 'Was bedeutet Heimat oder Zuhause für dich?',
    answers: [
      {
        arabic: 'بالنسبة لي، البيت هو المكان الذي أشعر فيه بالأمان ومع عائلتي.',
        german: 'Für mich ist Zuhause der Ort, an dem ich mich sicher fühle und bei meiner Familie bin.'
      },
      {
        arabic: 'الوطن يرتبط بالذكريات والعائلة والناس الذين أحبهم.',
        german: 'Heimat verbindet sich für mich mit Erinnerungen, der Familie und Menschen, die ich liebe.'
      }
    ]
  },
  {
    id: 26,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'ما حالتك الاجتماعية؟ هل أنت أعزب أم متزوج أم مخطوب؟',
    questionDe: 'Wie ist dein Familienstand? Bist du ledig, verheiratet oder verlobt?',
    answers: [
      {
        arabic: 'أنا أعزب وأعيش في شقتي.',
        german: 'Ich bin ledig und wohne in meiner Wohnung.'
      },
      {
        arabic: 'أنا متزوج ولدي طفلان.',
        german: 'Ich bin verheiratet und habe zwei Kinder.'
      }
    ]
  },
  {
    id: 27,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'متى يكون موعد الزفاف أو الخطوبة؟',
    questionDe: 'Wann findet die Hochzeit oder die Verlobung statt?',
    answers: [
      {
        arabic: 'الخطوبة هذا الشهر، والزفاف سيكون في الصيف القادم.',
        german: 'Die Verlobung ist diesen Monat und die Hochzeit findet im nächsten Sommer statt.'
      },
      {
        arabic: 'نخطط لحفل صغير مع العائلة والأصدقاء المقربين.',
        german: 'Wir planen eine kleine Feier mit der Familie und engen Freunden.'
      }
    ]
  },
  {
    id: 28,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'من ستحضرون إلى حفل الزفاف؟',
    questionDe: 'Wen ladet ihr zur Hochzeit ein?',
    answers: [
      {
        arabic: 'سندعو الأقارب والأصدقاء وزملاء العمل المقربين.',
        german: 'Wir laden Verwandte, Freunde und nahe Kollegen ein.'
      },
      {
        arabic: 'سيكون حفلًا عائليًا هادئًا يضم الأسرة والأصدقاء فقط.',
        german: 'Es wird eine ruhige Familienfeier nur mit der Familie und Freunden.'
      }
    ]
  },
  {
    id: 29,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'ما الذي يجعل الزواج أو العلاقة ناجحة ومستقرة برأيك؟',
    questionDe: 'Was macht eine Ehe oder Beziehung deiner Meinung nach glücklich und stabil?',
    answers: [
      {
        arabic: 'الثقة المتبادلة، والاحترام، والحوار الصريح اليومي.',
        german: 'Gegenseitiges Vertrauen, Respekt und offene Gespräche im Alltag.'
      },
      {
        arabic: 'الصبر، والمودة، ومساعدة كل طرف للآخر في الأوقات الصعبة.',
        german: 'Geduld, Zuneigung und gegenseitige Hilfe in schwierigen Zeiten.'
      }
    ]
  },
  {
    id: 30,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'كيف تستعدون عندما يرزق الزوجان بمولود جديد؟',
    questionDe: 'Wie bereitet ihr euch vor, wenn ein Baby kommt?',
    answers: [
      {
        arabic: 'نجهز غرفة الطفل ونشتري مستلزمات الرضيع بهدوء.',
        german: 'Wir richten das Kinderzimmer ein und kaufen in Ruhe die Babysachen.'
      },
      {
        arabic: 'نطلب نصيحة القابلة أو الأهل ونرتب وقتنا جيدًا.',
        german: 'Wir fragen die Hebamme oder Familie nach Rat und planen unsere Zeit gut.'
      }
    ]
  },
  {
    id: 31,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'متى تحتفلون بأعياد الميلاد في العائلة؟',
    questionDe: 'Wie feiert ihr Geburtstage in der Familie?',
    answers: [
      {
        arabic: 'نلتقي في المساء ونحضر كعكة وهدية بسيطة ونقول كل عام وأنت بخير.',
        german: 'Wir treffen uns am Abend, bringen einen Kuchen und ein kleines Geschenk mit und sagen Alles Gute zum Geburtstag.'
      },
      {
        arabic: 'أحيانًا نخرج معًا لتناول العشاء في مطعم هادئ.',
        german: 'Manchmal gehen wir zusammen in einem ruhigen Restaurant essen.'
      }
    ]
  },
  {
    id: 32,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'كيف تهنيء صديقك أو قريبك بمناسبة سعيدة؟',
    questionDe: 'Wie gratulierst du einem Freund oder Verwandten zu einem schönen Anlass?',
    answers: [
      {
        arabic: 'أقول له: أهنئك بحرارة بعيد ميلادك أو بخطوبتك.',
        german: 'Ich sage: Ich gratuliere dir herzlich zum Geburtstag oder zur Verlobung.'
      },
      {
        arabic: 'أرسل رسالة تهنئة لطيفة وأتمنى له السعادة والنجاح.',
        german: 'Ich schicke eine nette Glückwunschnachricht und wünsche Glück und Erfolg.'
      }
    ]
  },
  {
    id: 33,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'أين تعرفت على أفضل أصدقائك؟',
    questionDe: 'Wo hast du deine besten Freunde kennengelernt?',
    answers: [
      {
        arabic: 'تعرفت عليهم منذ أيام المدرسة، وما زلنا أصدقاء حتى اليوم.',
        german: 'Ich habe sie schon in der Schulzeit kennengelernt und wir sind bis heute befreundet.'
      },
      {
        arabic: 'تعرفت على بعضهم في الدراسة وعلى آخرين في العمل.',
        german: 'Einige habe ich im Studium und andere bei der Arbeit kennengelernt.'
      }
    ]
  },
  {
    id: 34,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'هل تسكن وحدك أم مع شريك سكن؟',
    questionDe: 'Wohnst du allein oder mit einem Mitbewohner?',
    answers: [
      {
        arabic: 'أسكن مع شريك سكن ونتقاسم ترتيب المطبخ وتنظيف الشقة.',
        german: 'Ich wohne mit einem Mitbewohner zusammen und wir teilen uns Küche und Putzen.'
      },
      {
        arabic: 'أسكن وحدي وأحب الهدوء بعد يوم عمل طويل.',
        german: 'Ich wohne allein und mag die Ruhe nach einem langen Arbeitstag.'
      }
    ]
  },
  {
    id: 35,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'كيف هي علاقتك بجيرانك؟',
    questionDe: 'Wie ist dein Verhältnis zu deinen Nachbarn?',
    answers: [
      {
        arabic: 'جيراننا لطفاء جدًا، نحيي بعضنا ونساعد بعضنا عند الحاجة.',
        german: 'Unsere Nachbarn sind sehr nett, wir grüßen uns und helfen uns bei Bedarf.'
      },
      {
        arabic: 'جارتنا تستلم الطرود لنا عندما نكون في الخارج.',
        german: 'Unsere Nachbarin nimmt Pakete für uns an, wenn wir nicht da sind.'
      }
    ]
  },
  {
    id: 36,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'ماذا تفعل عندما يزورك ضيف في المنزل؟',
    questionDe: 'Was machst du, wenn ein Gast zu Besuch kommt?',
    answers: [
      {
        arabic: 'أرحب به بحرارة وأقدم له الشاي أو القهوة أو الماء.',
        german: 'Ich heiße ihn herzlich willkommen und biete ihm Tee, Kaffee oder Wasser an.'
      },
      {
        arabic: 'أجهز له مكانًا مريحًا للجلوس ونتحدث معًا بهدوء.',
        german: 'Ich mache einen gemütlichen Platz fertig und wir unterhalten uns in Ruhe.'
      }
    ]
  },
  {
    id: 37,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'كيف تتعامل مع زملائك ومديرك في العمل؟',
    questionDe: 'Wie gehst du mit Kollegen und dem Chef bei der Arbeit um?',
    answers: [
      {
        arabic: 'نعمل معًا باحترام وتعاون ونساعد بعضنا في المهام اليومية.',
        german: 'Wir arbeiten respektvoll und hilfsbereit zusammen und unterstützen uns im Alltag.'
      },
      {
        arabic: 'في وقت الاستراحة نشرب القهوة معًا ونتبادل أطراف الحديث.',
        german: 'In der Pause trinken wir zusammen Kaffee und plaudern ein wenig.'
      }
    ]
  },
  {
    id: 38,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'ماذا تقول عندما يسألك شخص غريب عن الطريق؟',
    questionDe: 'Was sagst du, wenn dich ein Fremder nach dem Weg fragt?',
    answers: [
      {
        arabic: 'أجيب بلطف وأوضح له الاتجاه بوضوح قدر الإمكان.',
        german: 'Ich antworte freundlich und erkläre den Weg so klar wie möglich.'
      },
      {
        arabic: 'إذا لم أكن متأكدًا أعتذر بلطف وأساعده بالبحث في الخريطة.',
        german: 'Wenn ich nicht sicher bin, entschuldige ich mich höflich und helfe mit der Karte.'
      }
    ]
  },
  {
    id: 39,
    categoryNum: 6,
    categoryTitle: 'الناس والأصدقاء والجيران والزملاء',
    questionAr: 'ماذا يسألك الموظف أو المسؤول عند تسجيل بياناتك؟',
    questionDe: 'Wonach fragt man dich bei der Anmeldung oder auf einem Formular?',
    answers: [
      {
        arabic: 'يسألون عادةً عن الاسم الأول واسم العائلة والعنوان والجنسية والحالة الاجتماعية.',
        german: 'Man fragt meist nach Vorname, Nachname, Adresse, Nationalität und Familienstand.'
      },
      {
        arabic: 'أحيانًا يطلبون تهجئة اسم العائلة أو كتابته بخط واضح.',
        german: 'Manchmal bittet man darum, den Nachnamen zu buchstabieren oder deutlich zu schreiben.'
      }
    ]
  },
  {
    id: 40,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'كيف حالك اليوم؟ هل تشعر بالراحة أم بالتعب؟',
    questionDe: 'Wie geht es dir heute? Fühlst du dich fit oder müde?',
    answers: [
      {
        arabic: 'أنا بخير ونشيط اليوم، شكرًا لسؤالك.',
        german: 'Mir geht es heute gut und ich bin fit, danke der Nachfrage.'
      },
      {
        arabic: 'أنا متعب قليلًا بعد العمل، وأريد أن أرتاح في المساء.',
        german: 'Ich bin nach der Arbeit ein wenig müde und möchte mich am Abend ausruhen.'
      }
    ]
  },
  {
    id: 41,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'ماذا تفعل عندما يكون أحد أفراد عائلتك مريضًا؟',
    questionDe: 'Was machst du, wenn jemand in deiner Familie krank ist?',
    answers: [
      {
        arabic: 'أحضر له شايًا دافئًا وأساعده في المنزل حتى يرتاح.',
        german: 'Ich bringe ihm warmen Tee und helfe zu Hause, damit er sich ausruhen kann.'
      },
      {
        arabic: 'نحجز موعدًا عند الطبيب ونعتني به باهتمام.',
        german: 'Wir machen einen Termin beim Arzt und kümmern uns aufmerksam um ihn.'
      }
    ]
  },
  {
    id: 42,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'كيف تتصرف عندما تكون متوترًا أو منفعلًا قبل امتحان أو لقاء مهم؟',
    questionDe: 'Wie verhältst du dich, wenn du vor einer Prüfung oder einem Gespräch nervös oder aufgeregt bist?',
    answers: [
      {
        arabic: 'آخذ نفسًا عميقًا وأحاول أن أهدأ وأراجع بهدوء.',
        german: 'Ich atme tief ein, versuche ruhig zu bleiben und wiederhole in Ruhe.'
      },
      {
        arabic: 'أتحدث مع شخص قريب يشجعني ويخفف عني التوتر.',
        german: 'Ich spreche mit einer nahen Person, die mich ermutigt und beruhigt.'
      }
    ]
  },
  {
    id: 43,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'ماذا تقول عندما تلاحظ أن صديقك حزين أو قلق؟',
    questionDe: 'Was sagst du, wenn du merkst, dass dein Freund traurig ist oder sich Sorgen macht?',
    answers: [
      {
        arabic: 'أسأله: ما بك؟ أنا هنا لأستمع إليك وأساعدك.',
        german: 'Ich frage: Was ist los? Ich bin da, um dir zuzuhören und zu helfen.'
      },
      {
        arabic: 'أقول له: لا تقلق، سنحل هذا معًا.',
        german: 'Ich sage: Mach dir keine Sorgen, wir lösen das zusammen.'
      }
    ]
  },
  {
    id: 44,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'كيف تعتذر بلطف إذا تأخرت أو أخطأت في حق أحد؟',
    questionDe: 'Wie entschuldigst du dich höflich, wenn du zu spät kommst oder einen Fehler machst?',
    answers: [
      {
        arabic: 'أقول: أنا آسف جدًا على التأخير، لم يكن ذلك مقصودًا.',
        german: 'Ich sage: Es tut mir sehr leid wegen der Verspätung, das war keine Absicht.'
      },
      {
        arabic: 'أعتذر بصراحة وأحاول إصلاح الأمر فورًا.',
        german: 'Ich entschuldige mich ehrlich und versuche, es sofort gutzumachen.'
      }
    ]
  },
  {
    id: 45,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'متى تشعر بالفخر بنفسك أو بعائلتك؟',
    questionDe: 'Wann bist du stolz auf dich oder auf deine Familie?',
    answers: [
      {
        arabic: 'أشعر بالفخر عندما أنجز مهمة صعبة أو أنجح في اختبار.',
        german: 'Ich bin stolz, wenn ich eine schwere Aufgabe schaffe oder eine Prüfung bestehe.'
      },
      {
        arabic: 'أفخر بعائلتي عندما نساعد بعضنا ونتجاوز الأوقات الصعبة معًا.',
        german: 'Ich bin stolz auf meine Familie, wenn wir uns helfen und schwere Zeiten zusammen meistern.'
      }
    ]
  },
  {
    id: 46,
    categoryNum: 7,
    categoryTitle: 'المشاعر والحالة الصحية والتواصل اليومي',
    questionAr: 'لماذا نحتاج إلى الصبر في تعلم اللغة أو في التعامل مع الناس؟',
    questionDe: 'Warum brauchen wir Geduld beim Sprachenlernen und im Umgang mit Menschen?',
    answers: [
      {
        arabic: 'لأن التقدم الحقيقي يحتاج إلى وقت وممارسة مستمرة دون استعجال.',
        german: 'Weil echter Fortschritt Zeit und regelmäßige Übung ohne Eile braucht.'
      },
      {
        arabic: 'ولأن الصبر يجعل التواصل أهدأ وأكثر تفاهمًا واحترامًا.',
        german: 'Und weil Geduld Gespräche ruhiger, verständnisvoller und respektvoller macht.'
      }
    ]
  },
  {
    id: 47,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف تقدم أختك أو أخوك لصديقك؟',
    questionDe: 'Wie stellst du deinen Bruder oder deine Schwester einem Freund vor?',
    answers: [
      {
        arabic: 'أقول: هذا أخي، أو هذه أختي، ويسعدنا لقاؤك.',
        german: 'Ich sage: Das ist mein Bruder oder Das ist meine Schwester, freut uns, dich zu treffen.'
      },
      {
        arabic: 'أذكر اسمه وماذا يحب أن يفعل لكي يبدأ الحديث بسهولة.',
        german: 'Ich nenne den Namen und was er gern macht, damit das Gespräch leicht startet.'
      }
    ]
  },
  {
    id: 48,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'ماذا تقول عندما يهديك أحد هدية جميلة؟',
    questionDe: 'Was sagst du, wenn dir jemand ein schönes Geschenk macht?',
    answers: [
      {
        arabic: 'أشكره بحرارة وأقول: الهدية جميلة جدًا، شكرًا لك من القلب.',
        german: 'Ich danke herzlich und sage: Das Geschenk ist sehr schön, vielen Dank.'
      },
      {
        arabic: 'أعبر عن فرحتي وأقول: لقد أسعدتني كثيرًا بهذه الهدية.',
        german: 'Ich zeige meine Freude und sage: Du hast mir damit eine große Freude gemacht.'
      }
    ]
  },
  {
    id: 49,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف تطلب المساعدة من زميل أو صديق عندما تحتاج إليها؟',
    questionDe: 'Wie bittest du einen Kollegen oder Freund um Hilfe, wenn du sie brauchst?',
    answers: [
      {
        arabic: 'أقول: هل لديك وقت قليل؟ أحتاج إلى مساعدتك في هذا الأمر.',
        german: 'Ich sage: Hast du kurz Zeit? Ich brauche deine Hilfe dabei.'
      },
      {
        arabic: 'أطلب بلطف وأوضح ما أحتاجه بالضبط.',
        german: 'Ich bitte freundlich und erkläre genau, was ich brauche.'
      }
    ]
  },
  {
    id: 50,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف ترفض دعوة أو طلبًا بلطف دون أن تكون غير مهذب؟',
    questionDe: 'Wie lehnst du eine Einladung oder Bitte höflich ab, ohne unhöflich zu sein?',
    answers: [
      {
        arabic: 'أشكره على الدعوة وأقول: للأسف لدي موعد آخر اليوم، ربما في وقت قريب.',
        german: 'Ich danke für die Einladung und sage: Leider habe ich heute schon etwas vor, vielleicht bald.'
      },
      {
        arabic: 'أعتذر بلطف وأوضح السبب ببساطة ووضوح.',
        german: 'Ich entschuldige mich freundlich und nenne den Grund einfach und klar.'
      }
    ]
  },
  {
    id: 51,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'ماذا تفعل عندما يعتذر لك شخص عن خطأ أو تأخير؟',
    questionDe: 'Was machst du, wenn sich jemand für einen Fehler oder eine Verspätung entschuldigt?',
    answers: [
      {
        arabic: 'أقول له: لا بأس، كل شيء على ما يرام.',
        german: 'Ich sage: Kein Problem, alles ist gut.'
      },
      {
        arabic: 'أقدر صراحته وأتقبل اعتذاره بروح طيبة.',
        german: 'Ich schätze die Ehrlichkeit und nehme die Entschuldigung freundlich an.'
      }
    ]
  },
  {
    id: 52,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف تشارك في مجموعة دراسية أو فريق عمل بنجاح؟',
    questionDe: 'Wie arbeitest du erfolgreich in einer Lerngruppe oder einem Team?',
    answers: [
      {
        arabic: 'نستمع لبعضنا البعض، ونقسم المهام بوضوح، ونساعد من يحتاج إلى شرح.',
        german: 'Wir hören einander zu, teilen Aufgaben klar auf und helfen, wenn jemand eine Erklärung braucht.'
      },
      {
        arabic: 'نلتزم بالمواعيد ونحترم رأي كل شخص في المجموعة.',
        german: 'Wir halten Zeiten ein und respektieren die Meinung jedes Mitglieds in der Gruppe.'
      }
    ]
  },
  {
    id: 53,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'من الشخص الذي تعتبره قدوة لك في حياتك؟',
    questionDe: 'Wer ist für dich ein Vorbild in deinem Leben?',
    answers: [
      {
        arabic: 'والداي قدوة كبيرة لي بسبب عملهما الجاد وصبرهما.',
        german: 'Meine Eltern sind ein großes Vorbild für mich wegen ihrer Arbeit und Geduld.'
      },
      {
        arabic: 'أقدر الأشخاص الصادقين الذين يساعدون الآخرين بأفعالهم.',
        german: 'Ich schätze ehrliche Menschen, die anderen durch ihre Taten helfen.'
      }
    ]
  },
  {
    id: 54,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'هل تفضل قضاء الوقت في مجموعة كبيرة أم مع عدد قليل من المقربين؟',
    questionDe: 'Verbringst du lieber Zeit in einer großen Gruppe oder mit wenigen engen Menschen?',
    answers: [
      {
        arabic: 'أفضل قضاء الوقت مع عدد قليل من المقربين حيث يكون الحديث أعمق وأهدأ.',
        german: 'Ich verbringe lieber Zeit mit wenigen engen Menschen, weil Gespräche ruhiger und tiefer sind.'
      },
      {
        arabic: 'في المناسبات الكبيرة أحب لقاء العائلة والأصدقاء، وفي الأيام العادية أفضل الهدوء.',
        german: 'Bei großen Feiern treffe ich gern viele, und im Alltag mag ich es ruhiger.'
      }
    ]
  },
  {
    id: 55,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف ترحب بشخص جديد جاء إلى مدينتكم أو حيكم؟',
    questionDe: 'Wie begrüßt du eine neue Person in eurer Stadt oder Nachbarschaft?',
    answers: [
      {
        arabic: 'أرحب به بلطف وأساعده في معرفة الأماكن المهمة القريبة.',
        german: 'Ich begrüße sie freundlich und helfe ihr, wichtige Orte in der Nähe zu finden.'
      },
      {
        arabic: 'أجيب عن أسئلته بصبر لكي يشعر بالارتياح بسرعة.',
        german: 'Ich beantworte ihre Fragen geduldig, damit sie sich schnell wohlfühlt.'
      }
    ]
  },
  {
    id: 56,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'ماذا تفعل عندما يطلب منك طفل أو شخص مسن مساعدة بسيطة؟',
    questionDe: 'Was machst du, wenn ein Kind oder ein älterer Mensch um kleine Hilfe bittet?',
    answers: [
      {
        arabic: 'أساعده فورًا وبكل ترحيب، مثل حمل حقيبة أو عبور الطريق.',
        german: 'Ich helfe sofort und gern, zum Beispiel beim Tragen einer Tasche oder beim Überqueren der Straße.'
      },
      {
        arabic: 'أتعامل معه بصبر ولطف وأتأكد أنه بخير.',
        german: 'Ich gehe geduldig und freundlich damit um und achte darauf, dass alles passt.'
      }
    ]
  },
  {
    id: 57,
    categoryNum: 8,
    categoryTitle: 'مواقف يومية وأسئلة محادثة متنوعة',
    questionAr: 'كيف تكتب رسالة أو دعوة قصيرة لصديق أو قريب؟',
    questionDe: 'Wie schreibst du eine kurze Nachricht oder Einladung an einen Freund oder Verwandten?',
    answers: [
      {
        arabic: 'أبدأ بتحية لطيفة، ثم أذكر الموعد والمكان بوضوح، وأختم بود.',
        german: 'Ich beginne mit einem netten Gruß, nenne klar Zeit und Ort und schließe herzlich ab.'
      },
      {
        arabic: 'أكتب رسالة واضحة وبسيطة وأسأل عن حاله أيضًا.',
        german: 'Ich schreibe eine klare, einfache Nachricht und frage auch, wie es geht.'
      }
    ]
  },

  // أسئلة وأجوبة إضافية واقعية مأخوذة ومعدلة من جمل العائلة السابقة
  {
    id: 58,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ماذا يقرأ والدك وماذا تفعل أنت لمساعدة والدتك في المنزل؟',
    questionDe: 'Was liest dein Vater morgens und wie hilfst du deiner Mutter im Haushalt?',
    answers: [
      {
        arabic: 'أبي يقرأ الجريدة كل صباح، وأنا أساعد أمي في أعمال المنزل.',
        german: 'Mein Vater liest jeden Morgen die Zeitung und ich helfe meiner Mutter im Haushalt.'
      },
      {
        arabic: 'أبي يقرأ الصحيفة مع القهوة، وأساعد أمي في ترتيب البيت أو المطبخ.',
        german: 'Mein Vater liest beim Kaffee die Zeitung und ich helfe meiner Mutter beim Aufräumen oder in der Küche.'
      }
    ]
  },
  {
    id: 59,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'هل تطبخ والدتك جيدًا وهل تتصل بها باستمرار؟',
    questionDe: 'Kocht deine Mutter gut und rufst du sie regelmäßig an?',
    answers: [
      {
        arabic: 'نعم، أمي تطبخ جيدًا جدًا وأتصل بها كل يوم.',
        german: 'Ja, meine Mutter kocht sehr gut und ich rufe sie jeden Tag an.'
      },
      {
        arabic: 'أكل أمي لذيذ جدًا، وإذا كنت بعيدًا أتصل بها يوميًا لأطمئن عليها.',
        german: 'Das Essen meiner Mutter schmeckt super, und wenn ich weg bin, rufe ich sie täglich an.'
      }
    ]
  },
  {
    id: 60,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'كم يكبرك أخوك وماذا يدرس أو يحب؟',
    questionDe: 'Wie alt ist dein Bruder und was macht er gern oder studiert er?',
    answers: [
      {
        arabic: 'أخي أكبر مني بسنتين، يدرس الطب ويحب لعب كرة القدم.',
        german: 'Mein Bruder ist zwei Jahre älter als ich, studiert Medizin und spielt gern Fußball.'
      },
      {
        arabic: 'نحن نتفاهم جيدًا جدًا، وهو يساعدني كثيرًا عندما أحتاج إليه.',
        german: 'Wir verstehen uns sehr gut und er hilft mir oft, wenn ich Hilfe brauche.'
      }
    ]
  },
  {
    id: 61,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ماذا تفعل أختك وماذا تحب في يومها؟',
    questionDe: 'Was macht deine Schwester und was mag sie gern?',
    answers: [
      {
        arabic: 'أختي تذهب إلى المدرسة، وهي ذكية جدًا وتحب الاستماع إلى الموسيقى.',
        german: 'Meine Schwester geht noch zur Schule, ist sehr klug und hört gern Musik.'
      },
      {
        arabic: 'أحيانًا نتشاجر قليلًا، لكننا نلعب ونتحدث معًا كثيرًا.',
        german: 'Manchmal streiten wir ein wenig, aber wir spielen und reden viel zusammen.'
      }
    ]
  },
  {
    id: 62,
    categoryNum: 3,
    categoryTitle: 'الأجداد والأحفاد والأجيال',
    questionAr: 'أين تسكن جدتك وماذا يحب جدك أن يفعل؟',
    questionDe: 'Wo wohnt deine Großmutter und was macht dein Großvater gern?',
    answers: [
      {
        arabic: 'جدتي تعيش في الريف وتحضّر كعكًا لذيذًا، وجدي يحب رواية القصص.',
        german: 'Meine Oma wohnt auf dem Land und bäckt leckeren Kuchen, und mein Opa erzählt gern Geschichten.'
      },
      {
        arabic: 'أزور جدتي كل يوم جمعة، وجدي دائمًا ما يعطينا نصائح مفيدة.',
        german: 'Ich besuche meine Oma jeden Freitag und mein Großvater gibt uns oft gute Ratschläge.'
      }
    ]
  },
  {
    id: 63,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'أين يعيش عمك أو خالك وماذا يعمل؟',
    questionDe: 'Wo wohnt dein Onkel und was arbeitet er?',
    answers: [
      {
        arabic: 'عمي يعيش في برلين ويعمل طبيبًا.',
        german: 'Mein Onkel wohnt in Berlin und arbeitet als Arzt.'
      },
      {
        arabic: 'لدي خال يعمل في شركة كبيرة، وعمتي تسكن في مدينة أخرى ولديها طفلان.',
        german: 'Ich habe einen Onkel, der bei einer großen Firma arbeitet, und meine Tante wohnt in einer anderen Stadt und hat zwei Kinder.'
      }
    ]
  },
  {
    id: 64,
    categoryNum: 4,
    categoryTitle: 'الأعمام والأخوال والأقارب',
    questionAr: 'ماذا يدرس ابن عمك أو ابنة عمك وهل تزورون أقاربكم؟',
    questionDe: 'Was studiert dein Cousin oder deine Cousine und besucht ihr eure Verwandten?',
    answers: [
      {
        arabic: 'ابنة عمي تدرس الطب في الجامعة وهي لطيفة جدًا، ونزور أقاربنا في عطلة نهاية الأسبوع.',
        german: 'Meine Cousine studiert Medizin an der Universität und ist sehr nett, und wir besuchen unsere Verwandten am Wochenende.'
      },
      {
        arabic: 'لدي أقارب في الخارج أيضًا، وفي الإجازات نلتقي بالأسرة والأقارب.',
        german: 'Ich habe auch Verwandte im Ausland, und in den Ferien treffen wir Familie und Verwandte.'
      }
    ]
  },
  {
    id: 65,
    categoryNum: 5,
    categoryTitle: 'الزواج والخطوبة والحالة الاجتماعية',
    questionAr: 'ماذا يعمل زوجك أو زوجتك وهل لديكم أطفال؟',
    questionDe: 'Was arbeitet dein Partner und habt ihr Kinder?',
    answers: [
      {
        arabic: 'زوجي يعمل مهندسًا ولدينا ابن وابنة.',
        german: 'Mein Mann arbeitet als Ingenieur und wir haben einen Sohn und eine Tochter.'
      },
      {
        arabic: 'زوجتي صبورة جدًا، وابنتي تذهب إلى الروضة بينما ابني ما زال صغيرًا.',
        german: 'Meine Frau ist sehr geduldig, unsere Tochter geht in den Kindergarten und unser Sohn ist noch klein.'
      }
    ]
  },
  {
    id: 66,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'كيف تقضون أوقاتكم معًا في العائلة؟',
    questionDe: 'Wie verbringt ihr eure Zeit zusammen in der Familie?',
    answers: [
      {
        arabic: 'نتناول الطعام معًا كل مساء، ونحتفل بالأعياد وأعياد الميلاد جميعًا.',
        german: 'Wir essen jeden Abend zusammen und feiern Feste und Geburtstage immer alle zusammen.'
      },
      {
        arabic: 'يوم الأحد نقوم برحلة عائلية، ونشرب القهوة معًا بعد الظهر.',
        german: 'Am Sonntag machen wir einen Familienausflug und trinken nachmittags oft zusammen Kaffee.'
      }
    ]
  },
  {
    id: 67,
    categoryNum: 2,
    categoryTitle: 'العائلة والوالدان والأشقاء',
    questionAr: 'ما الذي يميز علاقتكم داخل العائلة؟',
    questionDe: 'Was zeichnet den Zusammenhalt in eurer Familie aus?',
    answers: [
      {
        arabic: 'عائلتنا متماسكة دائمًا وتمنحني القوة والدعم في تحقيق أهدافي.',
        german: 'Unsere Familie hält immer zusammen und gibt mir Kraft und Unterstützung für meine Ziele.'
      },
      {
        arabic: 'نساعد بعضنا البعض في الأوقات الصعبة، وفي المنزل أشعر بالراحة أكثر من أي مكان.',
        german: 'Wir helfen uns in schwierigen Zeiten, und zu Hause fühle ich mich am wohlsten.'
      }
    ]
  }
];

export default function FamilieFragenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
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

  const renderColoredGerman = (textStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#22c55e',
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
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = familyQuestionsData.filter(
    (item) =>
      item.questionAr.includes(searchTerm) ||
      item.questionDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.categoryTitle.includes(searchTerm) ||
      item.answers.some(
        (ans) =>
          ans.arabic.includes(searchTerm) ||
          ans.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  let lastCategoryNum = null;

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
          margin-bottom: 24px;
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
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          min-width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 20px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .top-speaker-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
        }
        .item-number {
          position: absolute;
          top: -10px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: bold;
          z-index: 2;
        }
        .question-block {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .question-arabic {
          direction: rtl;
          text-align: right;
          font-size: 1.05rem;
          font-weight: 900;
          line-height: 1.55;
        }
        .question-german {
          direction: ltr;
          text-align: left;
          font-size: 1.0rem;
          font-weight: 800;
          line-height: 1.55;
        }
        .answers-box {
          width: 100%;
          margin-top: 10px;
          margin-bottom: 6px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .answer-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
        }
        .answer-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.95rem;
          font-weight: 800;
          line-height: 1.55;
          width: 100%;
        }
        .answer-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
          width: 100%;
        }
        .toggle-answers-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 999px;
          padding: 5px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          line-height: 1.25;
        }
        .toggle-answers-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-answers-btn.hide-btn {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">أسئلة وأجوبة العائلة والناس</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن سؤال أو إجابة أو قسم..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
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
              <div
                className="vocab-card"
                onClick={() => {
                  if (!isOpen) {
                    toggleCard(item.id);
                  }
                  speakGerman(item.questionDe);
                }}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="question-block">
                  <div className="question-arabic">{item.questionAr}</div>
                  <div className="question-german">{renderColoredGerman(item.questionDe)}</div>
                </div>

                {isOpen && (
                  <div
                    className="answers-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item.answers.map((ans, idx) => (
                      <div
                        key={idx}
                        className="answer-row"
                        onClick={() => speakGerman(ans.german)}
                      >
                        <div className="answer-arabic">{ans.arabic}</div>
                        <div className="answer-german">{renderColoredGerman(ans.german)}</div>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCard(item.id);
                  }}
                  className={`toggle-answers-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الإجابات' : `إظهار الإجابات (${item.answers.length})`}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}