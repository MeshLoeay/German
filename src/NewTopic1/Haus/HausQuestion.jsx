import React, { useState } from 'react';

const houseQuestionsData = [
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'أين تسكن العائلة؟',
    questionDe: 'Wo wohnt die Familie?',
    answers: [
      {
        arabic: 'العائلة تسكن في منزل كبير بحديقة في شارع هادئ.',
        german: 'Die Familie wohnt in einem großen Haus mit Garten in einer ruhigen Straße.'
      },
      {
        arabic: 'نحن نسكن في شقة من ثلاث غرف في وسط المدينة.',
        german: 'Wir wohnen in einer Drei-Zimmer-Wohnung im Zentrum.'
      }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'في أي طابق تقع الشقة؟',
    questionDe: 'In welchem Stock liegt die Wohnung?',
    answers: [
      {
        arabic: 'الشقة تقع في الطابق الثالث ويوجد مصعد في المبنى.',
        german: 'Die Wohnung liegt im dritten Stock und es gibt einen Aufzug.'
      },
      {
        arabic: 'شقتنا في الطابق الأرضي بجوار المدخل.',
        german: 'Unsere Wohnung ist im Erdgeschoss direkt am Eingang.'
      },
      {
        arabic: 'الشقة في الطابق الأول فوق الصيدلية.',
        german: 'Die Wohnung liegt im ersten Stock über der Apotheke.'
      }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'كيف تبدو الغرفة بعد الترتيب والتهوية؟',
    questionDe: 'Wie ist das Zimmer nach dem Aufräumen und Lüften?',
    answers: [
      {
        arabic: 'الغرفة نظيفة ومرتبة ومضيئة والهواء فيها منعش.',
        german: 'Das Zimmer ist sauber, ordentlich und hell und die Luft ist frisch.'
      },
      {
        arabic: 'الغرفة مريحة وهادئة جدًا.',
        german: 'Das Zimmer ist gemütlich und sehr ruhig.'
      }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'ماذا يوجد عادة في غرفة النوم؟',
    questionDe: 'Was steht meistens im Schlafzimmer?',
    answers: [
      {
        arabic: 'في غرفة النوم يوجد سرير أو سرير مزدوج ودولاب ملابس وكومودينو.',
        german: 'Im Schlafzimmer stehen ein Bett oder Doppelbett, ein Kleiderschrank und ein Nachttisch.'
      },
      {
        arabic: 'توجد أيضًا مرتبة ومخدة ولحاف وملاءة.',
        german: 'Dort sind auch Matratze, Kissen, Bettdecke und Laken.'
      }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'أين تقضون المساء في المنزل؟',
    questionDe: 'Wo verbringt ihr den Abend zu Hause?',
    answers: [
      {
        arabic: 'نجلس في المساء في غرفة المعيشة ونشاهد التلفزيون.',
        german: 'Wir sitzen am Abend im Wohnzimmer und schauen Fernsehen.'
      },
      {
        arabic: 'في الصيف نجلس على التراس أو الشرفة عندما يكون الجو لطيفًا.',
        german: 'Im Sommer sitzen wir auf der Terrasse oder dem Balkon, wenn das Wetter schön ist.'
      }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'ماذا تفعلون في غرفة الأطفال وغرفة العمل؟',
    questionDe: 'Was macht ihr im Kinderzimmer und im Arbeitszimmer?',
    answers: [
      {
        arabic: 'في غرفة الأطفال يلعب الأطفال بالألعاب والدمى ويرتبون غرفتهم.',
        german: 'Im Kinderzimmer spielen die Kinder mit Spielsachen und Puppen und räumen auf.'
      },
      {
        arabic: 'في غرفة العمل أعمل وأذاكر على المكتب والحاسوب أو اللابتوب.',
        german: 'Im Arbeitszimmer arbeite und lerne ich am Schreibtisch mit Computer oder Laptop.'
      }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'أين تتناولون الطعام وتستقبلون الضيوف؟',
    questionDe: 'Wo esst ihr und wo schlafen Gäste?',
    answers: [
      {
        arabic: 'نتناول الطعام في غرفة السفرة، ونفطر أحيانًا في المطبخ.',
        german: 'Wir essen im Esszimmer und frühstücken manchmal in der Küche.'
      },
      {
        arabic: 'الضيوف ينامون في غرفة الضيوف، وحمام الضيوف بجوار الممر.',
        german: 'Gäste schlafen im Gästezimmer und das Gäste-WC ist neben dem Flur.'
      }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    questionAr: 'ما وظيفة الممر والقبو والعلية وغرفة التخزين؟',
    questionDe: 'Wofür nutzt ihr Flur, Keller, Dachboden und Abstellraum?',
    answers: [
      {
        arabic: 'في الممر نخلع الأحذية والجاكتات، وفي القبو أو العلية نحفظ الأغراض القديمة.',
        german: 'Im Flur ziehen wir Schuhe und Jacken aus, im Keller oder auf dem Dachboden lagern wir alte Sachen.'
      },
      {
        arabic: 'في غرفة التخزين نضع المكنسة الكهربائية والمنظفات، وفي المخزن نحفظ المؤن.',
        german: 'Im Abstellraum stehen Staubsauger und Putzmittel, in der Speisekammer lagern Vorräte.'
      },
      {
        arabic: 'في غرفة الغسيل بالبدروم تقف الغسالة، والمدخل والسطح يحميان المنزل.',
        german: 'Im Waschkeller steht die Waschmaschine, und Eingang und Dach schützen das Haus.'
      }
    ]
  },
  {
    id: 9,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    questionAr: 'أين تركن السيارة وكيف تفتح بوابة الكراج؟',
    questionDe: 'Wo parkt das Auto und wie öffnest du das Garagentor?',
    answers: [
      {
        arabic: 'أركن السيارة في الكراج أو على موقف السيارات الخاص أو في مكان ركن فارغ.',
        german: 'Ich parke das Auto in der Garage, auf dem Stellplatz oder auf einem freien Parkplatz.'
      },
      {
        arabic: 'أفتح بوابة الكراج بجهاز التحكم، وأترك مدخل السيارات خاليًا.',
        german: 'Ich öffne das Garagentor mit der Fernbedienung und halte die Einfahrt frei.'
      }
    ]
  },
  {
    id: 10,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    questionAr: 'بماذا تتنقل وماذا تفعل بإطارات السيارة؟',
    questionDe: 'Womit fährst du und was machst du mit den Autoreifen?',
    answers: [
      {
        arabic: 'أتنقل بالسيارة أو الدراجة الهوائية أو الدراجة الكهربائية أو الدراجة النارية أو السكوتر.',
        german: 'Ich fahre mit Auto, Fahrrad, E-Bike, Motorrad oder E-Scooter.'
      },
      {
        arabic: 'نغيّر إطارات السيارة في الشتاء والصيف حتى تكون القيادة آمنة.',
        german: 'Wir wechseln die Autoreifen im Winter und Sommer für sicheres Fahren.'
      }
    ]
  },
  {
    id: 11,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    questionAr: 'ماذا تفعل بالباب والنافذة عند الدخول والخروج والتهوية؟',
    questionDe: 'Was machst du mit Tür und Fenster beim Kommen, Gehen und Lüften?',
    answers: [
      {
        arabic: 'أمسك مقبض الباب وأفتح الباب أو أغلقه، وعند الخروج أقفل الباب بالمفتاح.',
        german: 'Ich fasse den Türgriff an, öffne oder schließe die Tür und schließe sie beim Gehen ab.'
      },
      {
        arabic: 'أفتح النافذة لتهوية الغرفة ودخول الضوء، وأغلقها عند البرد أو المطر.',
        german: 'Ich öffne das Fenster zum Lüften und für Licht und schließe es bei Kälte oder Regen.'
      }
    ]
  },
  {
    id: 12,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    questionAr: 'ماذا يوجد على الحائط والأرضية والسقف وحافة الشباك؟',
    questionDe: 'Was ist an Wand, Boden, Decke und Fensterbank?',
    answers: [
      {
        arabic: 'على الحائط ورق حائط ولوحات، وعلى الأرضية باركيه أو سجادة.',
        german: 'An der Wand sind Tapete und Bilder, auf dem Boden Parkett oder Teppich.'
      },
      {
        arabic: 'في السقف يوجد مصباح، وعلى حافة الشباك نباتات، وفي الأعلى درج ومصعد ومزراب.',
        german: 'An der Decke ist eine Lampe, auf der Fensterbank sind Pflanzen, und oben sind Treppe, Aufzug und Dachrinne.'
      }
    ]
  },
  {
    id: 13,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    questionAr: 'أين تحفظ الطعام وكيف تطبخه وتخبزه وتسخّنه؟',
    questionDe: 'Wo bewahrst du Essen auf und wie kochst, bäckst und wärmst du es?',
    answers: [
      {
        arabic: 'نحفظ الطعام الطازج في الثلاجة والمجمد في الفريزر.',
        german: 'Frisches Essen liegt im Kühlschrank und Gefrorenes im Gefrierschrank.'
      },
      {
        arabic: 'نطبخ على الموقد بالقدر والمقلاة، ونخبز في الفرن، ونسخّن في الميكروويف مع تشغيل الشفاط.',
        german: 'Wir kochen auf dem Herd mit Topf und Pfanne, backen im Ofen und wärmen in der Mikrowelle mit Haube.'
      }
    ]
  },
  {
    id: 14,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    questionAr: 'ما الأدوات التي تستخدمها للأكل وتحضير المشروبات وتجهيز الطعام؟',
    questionDe: 'Welche Sachen nutzt du zum Essen, für Getränke und zum Vorbereiten?',
    answers: [
      {
        arabic: 'للأكل والشرب نستخدم الطبق والكوب والفنجان والسكين والشوكة والملعقة، ونغسلها في غسالة الأطباق عند الحوض.',
        german: 'Zum Essen und Trinken nutzen wir Teller, Glas, Tasse, Messer, Gabel und Löffel und spülen in der Spülmaschine an der Spüle.'
      },
      {
        arabic: 'نحضّر القهوة بصانعة القهوة والماء بالغلاية، ونقطّع على لوح التقطيع ونصفي بالمصفاة.',
        german: 'Kaffee machen wir mit Kaffeemaschine und Wasser mit Wasserkocher, schneiden am Schneidebrett und gießen durch das Sieb.'
      }
    ]
  },
  {
    id: 15,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    questionAr: 'ماذا تفعل في الحمام للعناية الشخصية والاستحمام؟',
    questionDe: 'Was machst du im Badezimmer für Pflege und Duschen?',
    answers: [
      {
        arabic: 'أغسل وجهي ويدي عند المغسلة مع الحنفية، وأغسل أسناني بالفرشاة والمعجون.',
        german: 'Ich wasche Gesicht und Hände am Waschbecken mit Wasserhahn und putze Zähne mit Zahnbürste und Zahnpasta.'
      },
      {
        arabic: 'أستحم تحت الدش أو في حوض الاستحمام باستخدام الصابون أو الشامبو أو جل الاستحمام، وأجفف بالمنشفة أو المجفف.',
        german: 'Ich dusche oder bade mit Seife, Shampoo oder Duschgel und trockne mit Handtuch oder Föhn.'
      },
      {
        arabic: 'في الحمام نستخدم أيضًا المشط أو الفرشاة وورق المرحاض والميزان وكبينة الدش أو ستارة الدش وفرشاة المرحاض.',
        german: 'Im Bad nutzen wir auch Kamm oder Bürste, Toilettenpapier, Waage, Duschkabine oder Duschvorhang und Toilettenbürste.'
      }
    ]
  },
  {
    id: 16,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    questionAr: 'ما الأثاث الأساسي في غرفة المعيشة وغرفة النوم؟',
    questionDe: 'Welche Möbel sind typisch für Wohnzimmer und Schlafzimmer?',
    answers: [
      {
        arabic: 'في غرفة المعيشة توجد أريكة وكرسي فوتيه وطاولة قهوة وسجادة ولوحات وستائر أو شاش أو إستورة ومزهرية.',
        german: 'Im Wohnzimmer stehen Sofa, Sessel, Couchtisch und Teppich sowie Bilder, Vorhänge, Gardinen oder Rollläden und eine Vase.'
      },
      {
        arabic: 'في غرفة النوم يوجد سرير أو سرير مزدوج ومرتبة ومخدة ولحاف وملاءة وكومودينو ودولاب ملابس وشيفونيرة ومرآة.',
        german: 'Im Schlafzimmer stehen Bett oder Doppelbett, Matratze, Kissen, Bettdecke, Laken, Nachttisch, Kleiderschrank, Kommode und Spiegel.'
      }
    ]
  },
  {
    id: 17,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    questionAr: 'ما الأجهزة الكهربائية في المنزل وكيف تعمل؟',
    questionDe: 'Welche Elektrogeräte gibt es zu Hause und wie funktionieren sie?',
    answers: [
      {
        arabic: 'نغسل بالغسالة ونجفف بالنشافة أو مجفف الملابس، ونكوي بالمكواة على طاولة الكي، ونكنس بالمكنسة الكهربائية.',
        german: 'Wir waschen mit Waschmaschine, trocknen mit Trockner oder Wäschetrockner, bügeln mit Bügeleisen auf Bügelbrett und saugen mit Staubsauger.'
      },
      {
        arabic: 'نشاهد التلفزيون ونسمع الراديو، ونستخدم التدفئة شتاءً والمكيف أو المروحة صيفًا.',
        german: 'Wir schauen Fernseher und hören Radio und nutzen im Winter Heizung und im Sommer Klimaanlage oder Ventilator.'
      }
    ]
  },
  {
    id: 18,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    questionAr: 'بماذا نوصل الكهرباء ونضيء الغرفة ونعرف الوقت ونفتح الباب؟',
    questionDe: 'Womit verbinden wir Strom, beleuchten das Zimmer, sehen die Zeit und öffnen die Tür?',
    answers: [
      {
        arabic: 'نستخدم المقبس والقابس والكابل أو وصلة الكهرباء والبطارية، ونضغط المفتاح لتشغيل المصباح أو المصباح الأرضي أو الضوء أو اللمبة أو الشمعة.',
        german: 'Wir nutzen Steckdose, Stecker, Kabel oder Verlängerungskabel und Batterie und drücken Schalter für Lampe, Stehlampe, Licht, Glühbirne oder Kerze.'
      },
      {
        arabic: 'نعرف الوقت بالساعة أو المنبه، ونفتح الباب بالمفتاح والقفل وندقق عند سماع الجرس.',
        german: 'Die Zeit sehen wir an Uhr oder Wecker, öffnen mit Schlüssel und Schloss und gehen bei der Klingel zur Tür.'
      }
    ]
  },
  {
    id: 19,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    questionAr: 'بماذا تنظف المنزل والغسيل وكيف تنظم الأشياء والقمامة؟',
    questionDe: 'Womit putzt du Haus und Wäsche und wie ordnest du Dinge und Müll?',
    answers: [
      {
        arabic: 'نكنس بالمقشة ونمسح بالممسحة أو قطعة القماش مع الجردل، ونستخدم مسحوق الغسيل ومنعم الأقمشة والمنظفات والإسفنجة.',
        german: 'Wir fegen mit Besen, wischen mit Mopp oder Lappen und Eimer und nutzen Waschmittel, Weichspüler, Reinigungsmittel, Putzmittel und Schwamm.'
      },
      {
        arabic: 'ننشر الغسيل على منشر الغسيل بالمشابك، ونضع القمامة في سلة المهملات بأكياس القمامة، وننظم الأغراض في العلب والسلال والصناديق وعلى الشماعات والخطافات، ونحمل المظلة عند المطر.',
        german: 'Wäsche hängt am Wäscheständer mit Wäscheklammern, Müll kommt in Mülleimer mit Müllbeuteln, Dinge kommen in Box, Korb und Kiste sowie an Kleiderbügel und Haken, und bei Regen nehmen wir den Schirm.'
      }
    ]
  },
  {
    id: 20,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    questionAr: 'كيف تعتني بالحديقة وماذا يوجد فيها؟',
    questionDe: 'Wie pflegst du den Garten und was gibt es dort?',
    answers: [
      {
        arabic: 'في الحديقة نقص العشب بآلة قص العشب، ونسقي بخرطوم المياه أو إبريق السقي، ونحفر بالمجرفة، وننقل بعربة اليد، ونُهذّب السياج بمقص السياج، ونجمع الأوراق بالمذراة الزراعية.',
        german: 'Im Garten mähen wir mit Rasenmäher, gießen mit Gartenschlauch oder Gießkanne, graben mit Schaufel, fahren mit Schubkarre, schneiden mit Heckenschere und sammeln Laub mit der Harke.'
      },
      {
        arabic: 'توجد في الحديقة أصص زرع ومقعد للحديقة وكنبة خارجية وشواية للحديقة.',
        german: 'Im Garten gibt es Blumentöpfe, Gartenbank, Bank und einen Grill.'
      }
    ]
  },
  {
    id: 21,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    questionAr: 'ما الأدوات المنزلية المستخدمة في الصيانة والقياس والإضاءة المؤقتة؟',
    questionDe: 'Welche Werkzeuge nutzt du für Reparatur, Messen und Licht?',
    answers: [
      {
        arabic: 'نستخدم الأدوات مثل المطرقة والمسمار العادي، والمفك والبرغي، والكماشة، والمثقاب، والمنشار.',
        german: 'Wir nutzen Werkzeug wie Hammer und Nagel, Schraubenzieher und Schraube, Zange, Bohrmaschine und Säge.'
      },
      {
        arabic: 'نقيس بشريط القياس، ونصعد على السلم المتنقل، ونلصق بشريط اللصق، ونستخدم الكشاف اليدوي في الظلام.',
        german: 'Wir messen mit dem Zollstock, steigen auf die Leiter, kleben mit Klebeband und nutzen im Dunkeln die Taschenlampe.'
      }
    ]
  },
  {
    id: 22,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    questionAr: 'ماذا تحتاج للعمل والدراسة والاتصال على المكتب؟',
    questionDe: 'Was brauchst du zum Arbeiten, Lernen und für Internet am Schreibtisch?',
    answers: [
      {
        arabic: 'أحتاج مكتب عمل وكرسي مكتب ومصباح مكتب، وحاسوبًا أو لابتوبًا مع لوحة المفاتيح والفأرة والطابعة.',
        german: 'Ich brauche Schreibtisch, Bürostuhl und Schreibtischlampe sowie Computer oder Laptop mit Tastatur, Maus und Drucker.'
      },
      {
        arabic: 'أستخدم الورق والقلم الجاف والمقص للكتابة والقص، والراوتر للإنترنت.',
        german: 'Ich nutze Papier, Kugelschreiber und Schere sowie den Router für das Internet.'
      }
    ]
  },
  {
    id: 23,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    questionAr: 'كيف تقضي أوقات التسلية واللعب في البيت والحديقة؟',
    questionDe: 'Wie verbringst du Spiele und Freizeit zu Hause und im Garten?',
    answers: [
      {
        arabic: 'نلعب لعبة لوحية أو ورق لعب أو شطرنج، ونركب بازل، أو نلعب على جهاز الألعاب بيد التحكم، أو نقرأ كتابًا.',
        german: 'Wir spielen Brettspiel, Spielkarten oder Schach, machen ein Puzzle, spielen an der Spielkonsole mit Controller oder lesen ein Buch.'
      },
      {
        arabic: 'نلعب بالكرة أو نتأرجح على الأرجوحة أو نلعب على طاولة تنس الطاولة.',
        german: 'Wir spielen mit dem Ball, schaukeln auf der Schaukel oder spielen an der Tischtennisplatte.'
      }
    ]
  },
  {
    id: 24,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    questionAr: 'ما الخطوات والتكاليف المهمة عند استئجار سكن أو الانتقال إليه؟',
    questionDe: 'Welche Schritte und Kosten sind bei Miete und Umzug wichtig?',
    answers: [
      {
        arabic: 'نقرأ إعلان الشقق، ونعاين المكان، ثم يستأجر المستأجر من المؤجر أو ينتقل للسكن أو يغادر السكن أو ينتقل.',
        german: 'Wir lesen die Anzeige, besichtigen den Ort, und dann mietet der Mieter vom Vermieter, zieht ein, zieht aus oder zieht um.'
      },
      {
        arabic: 'ندفع الإيجار ومصاريف الخدمات ومبلغ التأمين المسترد.',
        german: 'Wir zahlen Miete, Nebenkosten und Kaution.'
      }
    ]
  },
  {
    id: 25,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    questionAr: 'ما أنواع السكن وكيف تكتب العنوان الصحيح؟',
    questionDe: 'Welche Wohnformen gibt es und wie lautet eine vollständige Adresse?',
    answers: [
      {
        arabic: 'من أنواع السكن: بيت عائلي، سكن جامعي، سكن مشترك، أو فندق، في طابق أو دور معين.',
        german: 'Wohnformen sind Einfamilienhaus, Studentenwohnheim, WG oder Hotel in einem Stockwerk, Stock oder einer Etage.'
      },
      {
        arabic: 'العنوان يتكوّن من الشارع أو الزاوية ورقم المنزل والرمز البريدي، ونستلم الرسائل في صندوق البريد.',
        german: 'Die Adresse besteht aus Straße oder Ecke, Hausnummer und Postleitzahl, und Briefe kommen in den Briefkasten.'
      }
    ]
  },
  {
    id: 26,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    questionAr: 'ماذا يحيط بالمنزل وماذا يوجد في الحي والمنطقة المحيطة؟',
    questionDe: 'Was liegt rund um das Haus und was gibt es in Nachbarschaft und Umgebung?',
    answers: [
      {
        arabic: 'حول المنزل يوجد الفناء والسور والسياج النباتي والعشب والزهور والنباتات والرصيف وحاوية القمامة وكوخ صغير.',
        german: 'Rund um das Haus liegen Hof, Zaun, Hecke, Rasen, Blumen, Pflanzen, Gehweg, Mülltonne und eine Hütte.'
      },
      {
        arabic: 'في الحي والمنطقة المحيطة توجد حديقة عامة وملعب أطفال ومبانٍ مثل البرج السكني والبيت المتصل.',
        german: 'In Nachbarschaft und Umgebung gibt es Park, Spielplatz und Gebäude wie Hochhaus oder Reihenhaus.'
      }
    ]
  },
  {
    id: 27,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    questionAr: 'ما الأفعال اليومية للسكن والتنظيف والترتيب والتعامل مع الأشياء؟',
    questionDe: 'Welche Verben passen zu Wohnen, Putzen, Aufräumen und Umgang mit Dingen?',
    answers: [
      {
        arabic: 'نسكن ونستأجر أو نؤجّر أو نشتري أو نبني أو نجدد ونجهّز المنزل، وعند الانتقال ننتقل للسكن أو ننتقل أو نغادر السكن.',
        german: 'Wir wohnen, mieten oder vermieten, kaufen, bauen oder renovieren und richten ein, und beim Umzug ziehen wir ein, um oder aus.'
      },
      {
        arabic: 'نرتب وننظف ونكنس ونمسح ونكنس بالمكنسة، ونغسل ونكوي ونهوّي وندفّئ.',
        german: 'Wir räumen auf, putzen, fegen, wischen und saugen, waschen, bügeln, lüften und heizen.'
      },
      {
        arabic: 'نطرق أو ندق الجرس، ونفتح أو نغلق أو نقفل بالمفتاح أو نفتح بالمفتاح، ونعلّق أو نضع واقفًا أو مستلقيًا، وإذا تعطلت نصلّحها لتعمل.',
        german: 'Wir klopfen oder klingeln, öffnen, schließen, schließen ab oder schließen auf, hängen auf, stellen oder legen hin, und reparieren, damit es funktioniert.'
      }
    ]
  },
  {
    id: 28,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    questionAr: 'بأي صفات نصف المنزل والغرف والنظافة والإضاءة والصوت والمساحة؟',
    questionDe: 'Mit welchen Adjektiven beschreiben wir Haus, Zimmer, Sauberkeit, Licht, Lautstärke und Platz?',
    answers: [
      {
        arabic: 'نصف المكان بأنه نظيف أو متسخ، ومرتب أو غير مرتب، ومريح ودافئ، وجميل.',
        german: 'Wir beschreiben es als sauber oder schmutzig, ordentlich oder unordentlich, gemütlich und schön.'
      },
      {
        arabic: 'ونصفه بأنه مضيء أو مظلم، وهادئ الصوت أو مزعج، وواسع أو ضيق، وعصري أو قديم أو جديد، ومفروش أو فارغ.',
        german: 'Und als hell oder dunkel, leise oder laut, geräumig oder eng, modern, alt oder neu sowie möbliert oder leer.'
      }
    ]
  },
  {
    id: 29,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    questionAr: 'بأي صفات نصف الموقع والحرارة والرطوبة والوزن والراحة والاستخدام؟',
    questionDe: 'Mit welchen Adjektiven beschreiben wir Lage, Temperatur, Feuchtigkeit, Gewicht, Komfort und Nutzung?',
    answers: [
      {
        arabic: 'الموقع يكون هادئًا أو مركزيًا، وقريبًا أو بعيدًا.',
        german: 'Die Lage ist ruhig oder zentral und in der Nähe oder weit.'
      },
      {
        arabic: 'والحالة تكون دافئة أو باردة، ومبللة أو جافة، وثقيلة أو خفيفة، ومريحة أو عملية، ومفتوحة أو مغلقة، وخالية أو مشغولة أو معطّلة.',
        german: 'Und der Zustand ist warm oder kalt, nass oder trocken, schwer oder leicht, bequem oder praktisch, offen oder geschlossen sowie frei, besetzt oder kaputt.'
      }
    ]
  }
];

export default function HausUndWohnenFragenPage() {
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

  const filteredData = houseQuestionsData.filter(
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
      `}
      </style>

      <h1 className="page-title">أسئلة وأجوبة المنزل والسكن</h1>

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