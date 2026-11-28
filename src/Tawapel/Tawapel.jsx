import React, { useState } from 'react';

// --- قسم التوابل والبهارات والأعشاب الجافة ---
const spicesOnlyData = [
  { id: 170, category: "التوابل والبهارات", german: "das Salz", plural: "die Salze", arabic: "ملح", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 171, category: "التوابل والبهارات", german: "der Pfeffer", plural: "die Pfeffer", arabic: "فلفل أسود", img: "https://m.media-amazon.com/images/I/61RUKXRkYFL._AC_SX300_SY300_QL70_ML2_.jpg" },
  { id: 172, category: "التوابل والبهارات", german: "die Gewürze", plural: "die Gewürze", arabic: "توابل / بهارات متنوعة", img: "https://cdn.salla.sa/EjdZB/9643e578-47d8-4151-9b82-2e7e9055bf65-1000x606.4453125-fwu9PKbywTlBiWixdxu6aFXM5iouvAdBgieP8J7U.png" },
  { id: 174, category: "التوابل والبهارات", german: "die Gewürzmühle", plural: "die Gewürzmühlen", arabic: "مطحنة توابل وملح", img: "https://m.media-amazon.com/images/I/71qJDseO5sL._AC_SX679_.jpg" },
  { id: 175, category: "التوابل والبهارات", german: "die Kräuter", plural: "die Kräuter", arabic: "أعشاب طازجة / مجففة", img: "https://yummy.awicdn.com/site-images/sites/default/files/prod/article/b/f/769740/b6d83c045c3bc90a29d00db9e22f3fb57d6503e8-220825065031.jpg?preset=v3.0_970XDYN&rnd=12344&save-png=1" },
  { id: 176, category: "التوابل والبهارات", german: "der Zimt", plural: "die Zimte", arabic: "قرفة", img: "https://alhabeebmarket.com/storage/product/48175/16496.webp" },
  { id: 177, category: "التوابل والبهارات", german: "der Kümmel", plural: "die Kümmel", arabic: "كمون / كرويا", img: "https://benselemanmarket.com/wp-content/uploads/2025/02/10337-1.webp" },
  { id: 178, category: "التوابل والبهارات", german: "der Koriander", plural: "die Koriander", arabic: "كزبرة مطحونة", img: "https://www.elsupplier.com/_next/image?url=https%3A%2F%2Fportal.elsupplier.com%2Fbackend%2Fpublic%2Fstorage%2Fproducts%2F%D9%83%D8%B2%D8%A8%D8%B1941817120.jpg&w=640&q=50" },
  { id: 179, category: "التوابل والبهارات", german: "die Nelke", plural: "die Nelken", arabic: "قرنفل", img: "https://alhabeebmarket.com/storage/product/47728/2895.webp" },
  { id: 180, category: "التوابل والبهارات", german: "der Chili", plural: "die Chilis", arabic: "فلفل حار / شطة", img: "https://cdn.salla.sa/eDgEv/pdooppJ2OtFV3KZ4apJ1pnisjFLA85o6e1r6EutS.png" },
  { id: 181, category: "التوابل والبهارات", german: "der Ingwer", plural: "die Ingwer", arabic: "زنجبيل", img: "https://kumquaty.com/public/uploads/all/R9wb7SnKBdhMSmp43JkAkRjvMcreSVeb68oUKqhf.jpg" },
  { id: 182, category: "التوابل والبهارات", german: "der Kurkuma", plural: "die Kurkumas", arabic: "كركم", img: "https://healthyshopegypt.com/wp-content/uploads/2026/01/1720503323temp5228570808093946455.jpg" },
  { id: 183, category: "التوابل والبهارات", german: "das Paprikapulver", plural: "die Paprikapulver", arabic: "بابريكا / فلفل احمر حلو", img: "https://alhabeebmarket.com/storage/product/47783/9330.webp" },
  { id: 184, category: "التوابل والبهارات", german: "das Lorbeerblatt", plural: "die Lorbeerblätter", arabic: "ورق لورا / ورق غار", img: "https://cdn.mafrservices.com/sys-master-root/ha0/h72/13271286874142/389717_main.jpg" },
  { id: 185, category: "التوابل والبهارات", german: "das Knoblauchpulver", plural: "die Knoblauchpulver", arabic: "بودرة ثوم", img: "https://m.media-amazon.com/images/I/61k8pU2L1sL._AC_SX679_.jpg" },
  { id: 186, category: "التوابل والبهارات", german: "das Zwiebelpulver", plural: "die Zwiebelpulver", arabic: "بودرة بصل", img: "https://m.media-amazon.com/images/I/61H-o4eR-tL._AC_SX679_.jpg" },
  { id: 187, category: "التوابل والبهارات", german: "die Muskatnuss", plural: "die Muskatnüsse", arabic: "جوزة الطيب", img: "https://m.media-amazon.com/images/I/71R2o5Dk0sL._AC_SX679_.jpg" },
  { id: 188, category: "التوابل والبهارات", german: "der Safran", plural: "die Safrane", arabic: "زعفران", img: "https://m.media-amazon.com/images/I/61Q6545Ff-L._AC_SX679_.jpg" },
  { id: 189, category: "التوابل والبهارات", german: "der Thymian", plural: "die Thymiane", arabic: "زعتر بري (ثيميان)", img: "https://m.media-amazon.com/images/I/71vW1lT8-oL._AC_SX679_.jpg" },
  { id: 190, category: "التوابل والبهارات", german: "der Rosmarin", plural: "die Rosmarine", arabic: "إكليل الجبل (روزماري)", img: "https://m.media-amazon.com/images/I/71P4z4D8L2L._AC_SX679_.jpg" },
  { id: 191, category: "التوابل والبهارات", german: "die Petersilie", plural: "die Petersilien", arabic: "بقدونس مجفف", img: "https://m.media-amazon.com/images/I/71m5N3R9V+L._AC_SX679_.jpg" },
  { id: 192, category: "التوابل والبهارات", german: "der Kardamom", plural: "die Kardamome", arabic: "هيل / حبهان", img: "https://m.media-amazon.com/images/I/71C7uF9S8bL._AC_SX679_.jpg" },
  { id: 193, category: "التوابل والبهارات", german: "das Currypulver", plural: "die Currypulver", arabic: "مسحوق الكاري", img: "https://m.media-amazon.com/images/I/71vJvV590lL._AC_SX679_.jpg" },
  { id: 195, category: "التوابل والبهارات", german: "das Backpulver", plural: "die Backpulver", arabic: "بيكنج بودر / خميرة الحلويات", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 196, category: "التوابل والبهارات", german: "die Hefe", plural: "die Hefen", arabic: "خميرة فورية / خميرة بيرة", img: "https://m.media-amazon.com/images/I/71c6S9X9aSL._AC_SX679_.jpg" },
  { id: 201, category: "التوابل والبهارات", german: "der Sternanis", plural: "die Sternanise", arabic: "يانسون نجمي", img: "https://m.media-amazon.com/images/I/71R2o5Dk0sL._AC_SX679_.jpg" },
  { id: 202, category: "التوابل والبهارات", german: "die Wacholderbeere", plural: "die Wacholderbeeren", arabic: "توت البرعر (شيح / عرعر)", img: "https://m.media-amazon.com/images/I/71P4z4D8L2L._AC_SX679_.jpg" },
  { id: 203, category: "التوابل والبهارات", german: "der Majoran", plural: "die Majorane", arabic: "مرقدوش", img: "https://m.media-amazon.com/images/I/71vW1lT8-oL._AC_SX679_.jpg" },
  { id: 204, category: "التوابل والبهارات", german: "der Oregano", plural: "die Oreganos", arabic: "أوريجانو / زعتر مجفف", img: "https://m.media-amazon.com/images/I/71vW1lT8-oL._AC_SX679_.jpg" },
  { id: 205, category: "التوابل والبهارات", german: "der Dill", plural: "die Dille", arabic: "شبت مجفف/طازج", img: "https://m.media-amazon.com/images/I/71m5N3R9V+L._AC_SX679_.jpg" },
  { id: 206, category: "التوابل والبهارات", german: "der Schnittlauch", plural: "die Schnittlauche", arabic: "ثوم معمر", img: "https://m.media-amazon.com/images/I/61k8pU2L1sL._AC_SX679_.jpg" },
  { id: 207, category: "التوابل والبهارات", german: "das Basilikum", plural: "die Basiliken", arabic: "ريحان", img: "https://m.media-amazon.com/images/I/71P4z4D8L2L._AC_SX679_.jpg" },
  { id: 208, category: "التوابل والبهارات", german: "die Brühe", plural: "die Brühen", arabic: "مرقة / مكعبات مرقة (خضار أو لحم)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 216, category: "التوابل والبهارات", german: "der Kümmel (gemahlen)", plural: "die Kümmel", arabic: "كمون مطحون", img: "https://benselemanmarket.com/wp-content/uploads/2025/02/10337-1.webp" },
  { id: 219, category: "التوابل والبهارات", german: "die Speisestärke", plural: "die Speisestärken", arabic: "نشا الذرة (كورن فلور)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 220, category: "التوابل والبهارات", german: "das Meersalz", plural: "die Meersalze", arabic: "ملح بحري", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 224, category: "التوابل والبهارات", german: "das Bohnenkraut", plural: "die Bohnenkräuter", arabic: "عشبة الشونيت (توابل الفاصوليا)", img: "https://m.media-amazon.com/images/I/71vW1lT8-oL._AC_SX679_.jpg" },
  { id: 225, category: "التوابل والبهارات", german: "der Bärlauch", plural: "die Bärlauche", arabic: "ثوم البراري (ثوم الدببة)", img: "https://m.media-amazon.com/images/I/61k8pU2L1sL._AC_SX679_.jpg" },
  { id: 230, category: "التوابل والبهارات", german: "das Tomatenmark", plural: "die Tomatenmarke", arabic: "معجون طماطم / صلصة مركزة", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 237, category: "التوابل والبهارات", german: "der Kakao", plural: "die Kakaos", arabic: "مسحوق الكاكاو الخام", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 239, category: "التوابل والبهارات", german: "die Zitronensäure", plural: "die Zitronensäuren", arabic: "ملح ليمون / حمض الستريك", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 240, category: "التوابل والبهارات", german: "das Kräutersalz", plural: "die Kräutersalze", arabic: "ملح بالأعشاب", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  { id: 245, category: "التوابل والبهارات", german: "das Bratenfett", plural: "die Bratenfette", arabic: "دهن التحمير / مرقة التحمير", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 251, category: "التوابل والبهارات", german: "das Natron", plural: "die Natrons", arabic: "بيكربونات الصوديوم (كربوناتو)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 254, category: "التوابل والبهارات", german: "die Minze", plural: "die Minzen", arabic: "نعناع طازج / مجفف", img: "https://m.media-amazon.com/images/I/71P4z4D8L2L._AC_SX679_.jpg" },
  { id: 255, category: "التوابل والبهارات", german: "der Salbei", plural: "die Salbeie", arabic: "مريمية", img: "https://m.media-amazon.com/images/I/71vW1lT8-oL._AC_SX679_.jpg" },
  { id: 256, category: "التوابل والبهارات", german: "der Fenchel", plural: "die Fenchel", arabic: "شمر", img: "https://benselemanmarket.com/wp-content/uploads/2025/02/10337-1.webp" },
  { id: 257, category: "التوابل والبهارات", german: "der Anis", plural: "die Anise", arabic: "يانسون", img: "https://m.media-amazon.com/images/I/71R2o5Dk0sL._AC_SX679_.jpg" },
  { id: 258, category: "التوابل والبهارات", german: "der Sesam", plural: "die Sesame", arabic: "سمسم", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 259, category: "التوابل والبهارات", german: "der Mohn", plural: "die Mohne", arabic: "بذور الخشخاش (مشهورة بالمخبوزات الألمانية)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 260, category: "التوابل والبهارات", german: "der Sumach", plural: "die Sumache", arabic: "سماق", img: "https://alhabeebmarket.com/storage/product/47783/9330.webp" },
  { id: 262, category: "التوابل والبهارات", german: "die Gelatine", plural: "die Gelatinen", arabic: "جيلاتين (للحلويات)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" }
];

// --- قسم السوائل، الزيوت، الصوصات والمنكهات السائلة ---
const liquidsAndSaucesData = [
  { id: 173, category: "السوائل والزيوت والصوصات", german: "der Zucker", plural: "die Zucker", arabic: "سكر", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 194, category: "السوائل والزيوت والصوصات", german: "die Vanille", plural: "die Vanillen", arabic: "فانيليا", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 197, category: "السوائل والزيوت والصوصات", german: "der Essig", plural: "die Essige", arabic: "خل", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 198, category: "السوائل والزيوت والصوصات", german: "das Öl", plural: "die Öle", arabic: "زيت طعام", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 199, category: "السوائل والزيوت والصوصات", german: "die Sojasauce", plural: "die Sojasaucen", arabic: "صويا صوص", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 200, category: "السوائل والزيوت والصوصات", german: "der Senf", plural: "die Senfe", arabic: "مستردة / خردل", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 209, category: "السوائل والزيوت والصوصات", german: "das Olivenöl", plural: "die Olivenöle", arabic: "زيت زيتون", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 210, category: "السوائل والزيوت والصوصات", german: "das Sonnenblumenöl", plural: "die Sonnenblumenöle", arabic: "زيت عباد الشمس", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 211, category: "السوائل والزيوت والصوصات", german: "der Apfelessig", plural: "die Apfelessige", arabic: "خل تفاح", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 212, category: "السوائل والزيوت والصوصات", german: "die Worcestershire-Sauce", plural: "die Worcestershire-Saucen", arabic: "صوص ورشستر", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 213, category: "السوائل والزيوت والصوصات", german: "die Mayonnaise", plural: "die Mayonnaisen", arabic: "مايونيز", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 214, category: "السوائل والزيوت والصوصات", german: "der Ketchup", plural: "die Ketchups", arabic: "كاتشب", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 215, category: "السوائل والزيوت والصوصات", german: "der Vanillezucker", plural: "die Vanillezucker", arabic: "سكر فانيليا", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 217, category: "السوائل والزيوت والصوصات", german: "das Zitronenaroma", plural: "die Zitronenaromen", arabic: "منكه طعم الليمون (للحلويات)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 218, category: "السوائل والزيوت والصوصات", german: "das Rumaroma", plural: "die Rumaromen", arabic: "منكه برائحة الروم (للحلويات)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 221, category: "السوائل والزيوت والصوصات", german: "der Puderzucker", plural: "die Puderzucker", arabic: "سكر بودرة", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 222, category: "السوائل والزيوت والصوصات", german: "der Rohrzucker", plural: "die Rohrzucker", arabic: "سكر بني (سكر قصب)", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 223, category: "السوائل والزيوت والصوصات", german: "die Salatcreme", plural: "die Salatcremes", arabic: "كريمة السلطة (صوص سلطة)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 226, category: "السوائل والزيوت والصوصات", german: "das Knoblauchöl", plural: "die Knoblauchöle", arabic: "زيت الثوم", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 227, category: "السوائل والزيوت والصوصات", german: "der Balsamico-Essig", plural: "die Balsamico-Essige", arabic: "خل البلسمك", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 228, category: "السوائل والزيوت والصوصات", german: "die Chilisauce", plural: "die Chilisaucen", arabic: "صوص الفلفل الحار (شطة سائلة)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 229, category: "السوائل والزيوت والصوصات", german: "der Senf (mittelscharf)", plural: "die Senfe", arabic: "مستردة متوسطة الحرارة (النوع الأشهر بألمانيا)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 231, category: "السوائل والزيوت والصوصات", german: "das Rapsöl", plural: "die Rapsöle", arabic: "زيت اللفت (الزيت الأكثر استخداماً للتحمير بألمانيا)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 232, category: "السوائل والزيوت والصوصات", german: "das Butterschmalz", plural: "die Butterschmalze", arabic: "زبدة صففا / سمن بلدي (للتحمير)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 233, category: "السوائل والزيوت والصوصات", german: "der Weinessig", plural: "die Weinessige", arabic: "خل العنب", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 234, category: "السوائل والزيوت والصوصات", german: "die Knoblauchsauce", plural: "die Knoblauchsaucen", arabic: "صوص الثوم", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 235, category: "السوائل والزيوت والصوصات", german: "die Barbecuesauce", plural: "die Barbecuesaucen", arabic: "صوص باربكيو", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 236, category: "السوائل والزيوت والصوصات", german: "das Vanilleextrakt", plural: "die Vanilleextrakte", arabic: "خلاصة الفانيليا السائلة", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 238, category: "السوائل والزيوت والصوصات", german: "die Sojasauce (dunkel)", plural: "die Sojasaucen", arabic: "صويا صوص داكنة", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 241, category: "السوائل والزيوت والصوصات", german: "das Leinöl", plural: "die Leinöle", arabic: "زيت الكتان (مشهور جداً بالمطبخ الألماني)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 242, category: "السوائل والزيوت والصوصات", german: "das Kürbiskernöl", plural: "die Kürbiskernöle", arabic: "زيت بذر اليقطين / القرع", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 243, category: "السوائل والزيوت والصوصات", german: "die Cocktailsauce", plural: "die Cocktailsaucen", arabic: "صوص الكوكتيل", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 244, category: "السوائل والزيوت والصوصات", german: "die Remoulade", plural: "die Remouladen", arabic: "صوص ريمولاد (مايونيز بالأعشاب والخيار والمستردة)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 246, category: "السوائل والزيوت والصوصات", german: "der Kräuteressig", plural: "die Kräuteressige", arabic: "خل بالأعشاب", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 247, category: "السوائل والزيوت والصوصات", german: "das Orangenaroma", plural: "die Orangenaromen", arabic: "منكه طعم البرتقال (للحلويات)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 248, category: "السوائل والزيوت والصوصات", german: "das Bittermandelaroma", plural: "die Bittermandelaromen", arabic: "منكه اللوز المر (للحلويات والمخبوزات)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 249, category: "السوائل والزيوت والصوصات", german: "die Salatkrönung", plural: "die Salatkrönungen", arabic: "توابل السلطة الجاهزة (خلطة تتبيل السلطة)", img: "https://m.media-amazon.com/images/I/71l0Q197gCL._AC_SX679_.jpg" },
  { id: 250, category: "السوائل والزيوت والصوصات", german: "der Agavendicksaft", plural: "die Agavendicksafte", arabic: "شراب الأغاف (بديل صحي للسكر)", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 252, category: "السوائل والزيوت والصوصات", german: "der Honig", plural: "die Honige", arabic: "عسل نحل", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 253, category: "السوائل والزيوت والصوصات", german: "der Meerrettich", plural: "die Meerrettiche", arabic: "فجل حار (صوص مشهور بألمانيا)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 261, category: "السوائل والزيوت والصوصات", german: "das Pesto", plural: "die Pestos", arabic: "صوص بيستو (ريحان وزيت زيتون)", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 263, category: "السوائل والزيوت والصوصات", german: "der Ahornsirup", plural: "die Ahornsirupe", arabic: "شراب القيقب (مابل سيرب)", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  { id: 264, category: "السوائل والزيوت والصوصات", german: "das Kokosöl", plural: "die Kokosöle", arabic: "زيت جوز الهند", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" },
  { id: 265, category: "السوائل والزيوت والصوصات", german: "das Sesamöl", plural: "die Sesamöle", arabic: "زيت السمسم", img: "https://m.media-amazon.com/images/I/61NfJ6Dk5+L._AC_SX679_.jpg" }
];

// --- بيانات قسم الأسئلة والجمل الشائعة للتوابل والمطبخ ---
// const spicesQuestionsData = [
//   {
//     id: 1,
//     german: "Kannst du mir bitte das Salz und den Pfeffer reichen?",
//     arabic: "ممكن تناولني الملح والفلفل الأسود من فضلك؟",
//     note: "طلب رسمي أو مهذب على مائدة الطعام"
//   },
//   {
//     id: 2,
//     german: "Wo steht das Olivenöl?",
//     arabic: "فين مكان زيت الزيتون؟",
//     note: "السؤال عن مكان شيء في المطبخ"
//   },
//   {
//     id: 3,
//     german: "Welche Gewürze kommen in dieses Gericht?",
//     arabic: "إيه التوابل اللي بتتحط في الأكلة دي؟",
//     note: "السؤال عن مكونات التتبيلة أو الوصفة"
//   },
//   {
//     id: 4,
//     german: "Ist das Essen scharf?",
//     arabic: "هل الأكل ده حراق (مشطشط)؟",
//     note: "كلمة scharf تعني حار/حراق"
//   },
//   {
//     id: 5,
//     german: "Haben wir noch Zucker und Zimt zu Hause?",
//     arabic: "هل لسه عندنا سكر وقرفة في البيت؟",
//     note: "السؤال قبل التسوق أو تحضير الحلويات"
//   },
//   {
//     id: 6,
//     german: "Wie viel Knoblauchpulver soll ich nehmen?",
//     arabic: "أحط قد إيه من بودرة الثوم؟",
//     note: "السؤال عن الكمية أثناء الطبخ"
//   },
//   {
//     id: 7,
//     german: "Magst du lieber Ketchup oder Mayonnaise?",
//     arabic: "بتحب الكاتشب أكتر ولا المايونيز؟",
//     note: "تخيير شخص بين صوصين"
//   },
//   {
//     id: 8,
//     german: "Fehlt noch etwas Salz an der Suppe?",
//     arabic: "هل الشوربة لسه ناقصها شوية ملح؟",
//     note: "للسؤال عن ضبط الطعم"
//   },
//   {
//     id: 9,
//     german: "Wo kann ich hier im Supermarkt die Gewürze finden?",
//     arabic: "ألاقي فين قسم التوابل هنا في السوبر ماركت؟",
//     note: "سؤال مهم عند التسوق في ألمانيا"
//   },
//   {
//     id: 10,
//     german: "Hast du frische Kräuter oder nur getrocknete?",
//     arabic: "عندك أعشاب طازجة ولا مجففة بس؟",
//     note: "frisch = طازج / getrocknet = مجفف"
//   }
// ];

export default function SpicesAndLiquidsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.65; // صوت أبطأ وواضح
      window.speechSynthesis.speak(utterance);
    }
  };

  const getArticleStyle = (text, isPlural = false) => {
    if (!text) return { article: '', word: '', color: '#888', bgBadge: '#f3f4f6' };
    const match = text.trim().match(/^(der|das|die)\s+(.*)$/i);
    if (!match) {
      return { article: '', word: text, color: '#888', bgBadge: '#f3f4f6' };
    }
    const article = match[1].toLowerCase();
    const word = match[2];

    if (article === 'der') {
      return { article: 'der', word, color: '#00bfff', bgBadge: '#e0f7ff' };
    } else if (article === 'das') {
      return { article: 'das', word, color: '#22c55e', bgBadge: '#dcfce7' };
    } else if (article === 'die') {
      return isPlural
        ? { article: 'die', word, color: '#f97316', bgBadge: '#ffedd5' }
        : { article: 'die', word, color: '#ec4899', bgBadge: '#fce7f3' };
    }
    return { article: '', word: text, color: '#888', bgBadge: '#f3f4f6' };
  };

  const filteredSpices = spicesOnlyData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  const filteredLiquids = liquidsAndSaucesData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  return (
    <div style={{ padding: '10px 10px 40px 10px', color: 'inherit', background: 'transparent', boxSizing: 'border-box', width: '100%' }}>
      <style>{`
        .page-container {
          background: transparent;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: 900;
          margin-bottom: 20px;
          color: inherit;
          direction: rtl;
        }

        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 15px;
        }

        .search-input {
          width: 100%;
          max-width: 500px;
          padding: 8px 14px;
          border-radius: 20px;
          border: 1.5px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.9rem;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }

        .articles-legend {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 0.72rem;
          font-weight: bold;
          margin-bottom: 25px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
        }

        .group-container {
          margin-bottom: 35px;
        }

        .group-title {
          font-size: 1.3rem;
          font-weight: 900;
          margin-bottom: 15px;
          padding-bottom: 6px;
          border-bottom: 2.5px solid currentColor;
          direction: rtl;
          text-align: right;
          color: inherit;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          width: 100%;
          direction: ltr;
          align-items: stretch;
        }

        @media (min-width: 768px) {
          .cards-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .cards-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .single-card {
          position: relative;
          background-color: #ffffff;
          border-radius: 30px 6px;
          padding: 12px 8px 14px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: space-between;
          height: 100%;
          min-height: 220px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
          box-sizing: border-box;
          cursor: pointer;
          transition: transform 0.15s ease;
          user-select: none;
        }

        .single-card:active {
          transform: scale(0.97);
        }

        .card-top-bar {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 8px;
          height: 22px;
        }

        .article-pill {
          padding: 2px 14px;
          border-radius: 12px;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .speaker-btn {
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-wrapper {
          width: 90px;
          height: 90px;
          border-radius: 16px;
          background-color: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 8px;
          flex-shrink: 0;
        }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-content-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          flex-grow: 1;
          justify-content: center;
        }

        .german-singular {
          font-size: 0.95rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          direction: ltr;
        }

        .german-plural {
          font-size: 0.82rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.3;
          margin-top: 2px;
          direction: ltr;
        }

        .arabic-word {
          font-size: 0.82rem;
          font-weight: bold;
          color: #555555;
          margin-top: 6px;
          direction: rtl;
        }

        /* --- تنسيقات قسم الأسئلة --- */
        .questions-section {
          margin-top: 40px;
          padding-top: 25px;
          border-top: 2px dashed rgba(156, 163, 175, 0.5);
        }

        .questions-section-title {
          text-align: center;
          font-size: 1.4rem;
          font-weight: 900;
          margin-bottom: 18px;
          color: inherit;
          direction: rtl;
        }

        .questions-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
          width: 100%;
        }

        @media (min-width: 768px) {
          .questions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .question-card {
          background-color: #ffffff;
          border: 2px solid #8b5cf6;
          border-radius: 18px;
          padding: 14px 16px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          user-select: none;
        }

        .question-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(139, 92, 246, 0.15);
        }

        .question-card:active {
          transform: scale(0.98);
        }

        .question-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          direction: ltr;
          margin-bottom: 8px;
        }

        .question-german {
          font-size: 1rem;
          font-weight: 800;
          color: #1f2937;
          line-height: 1.4;
          text-align: left;
        }

        .question-speaker {
          font-size: 1.15rem;
          flex-shrink: 0;
          background: #f3e8ff;
          padding: 4px 8px;
          border-radius: 10px;
        }

        .question-arabic {
          font-size: 0.92rem;
          font-weight: 700;
          color: #4b5563;
          direction: rtl;
          text-align: right;
          margin-bottom: 6px;
        }

        .question-note {
          font-size: 0.76rem;
          font-weight: 600;
          color: #7c3aed;
          background-color: #f5f3ff;
          padding: 4px 10px;
          border-radius: 8px;
          direction: rtl;
          text-align: right;
          align-self: flex-start;
        }
      `}</style>

      <div className="page-container">
        <h1 className="page-title">التوابل ومستلزمات النكهة (Gewürze & Aromen)</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن توابل، بهارات، زيوت، صوصات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="articles-legend" dir="rtl">
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#00bfff' }}></span> der (مذكر)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#22c55e' }}></span> das (محايد)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#ec4899' }}></span> die (مفرد مؤنث)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span> die (جمع)</span>
        </div>

        {/* --- المجموعة الأولى: التوابل والبهارات والأعشاب الجافة --- */}
        {filteredSpices.length > 0 && (
          <div className="group-container">
            <h2 className="group-title">🌿 التوابل والبهارات والأعشاب (Gewürze & Kräuter)</h2>
            <div className="cards-grid">
              {filteredSpices.map((item) => {
                const singularInfo = getArticleStyle(item.german, false);
                const pluralInfo = item.plural ? getArticleStyle(item.plural, true) : null;

                return (
                  <div
                    key={item.id}
                    className="single-card"
                    style={{ border: `2.5px solid ${singularInfo.color}` }}
                    onClick={() => speakGerman(item.plural ? `${item.german}, ${item.plural}` : item.german)}
                  >
                    <div className="card-top-bar">
                      {singularInfo.article && (
                        <span
                          className="article-pill"
                          style={{
                            color: singularInfo.color,
                            backgroundColor: singularInfo.bgBadge
                          }}
                        >
                          {singularInfo.article}
                        </span>
                      )}
                      <span className="speaker-btn">🔊</span>
                    </div>

                    <div className="img-wrapper">
                      <img src={item.img} alt={item.arabic} className="item-image" />
                    </div>

                    <div className="card-content-area">
                      <div className="german-singular">
                        <span style={{ color: singularInfo.color }}>{singularInfo.article}</span>{' '}
                        <span style={{ color: '#000000' }}>{singularInfo.word}</span>
                      </div>

                      {pluralInfo && (
                        <div className="german-plural">
                          <span style={{ color: '#f97316' }}>{pluralInfo.article}</span>{' '}
                          <span style={{ color: '#000000' }}>{pluralInfo.word}</span>
                        </div>
                      )}

                      <div className="arabic-word">{item.arabic}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --- المجموعة الثانية: السوائل والزيوت والصوصات والمنكهات --- */}
        {filteredLiquids.length > 0 && (
          <div className="group-container">
            <h2 className="group-title">🍯 السوائل والزيوت والصوصات (Öle, Saucen & Aromen)</h2>
            <div className="cards-grid">
              {filteredLiquids.map((item) => {
                const singularInfo = getArticleStyle(item.german, false);
                const pluralInfo = item.plural ? getArticleStyle(item.plural, true) : null;

                return (
                  <div
                    key={item.id}
                    className="single-card"
                    style={{ border: `2.5px solid ${singularInfo.color}` }}
                    onClick={() => speakGerman(item.plural ? `${item.german}, ${item.plural}` : item.german)}
                  >
                    <div className="card-top-bar">
                      {singularInfo.article && (
                        <span
                          className="article-pill"
                          style={{
                            color: singularInfo.color,
                            backgroundColor: singularInfo.bgBadge
                          }}
                        >
                          {singularInfo.article}
                        </span>
                      )}
                      <span className="speaker-btn">🔊</span>
                    </div>

                    <div className="img-wrapper">
                      <img src={item.img} alt={item.arabic} className="item-image" />
                    </div>

                    <div className="card-content-area">
                      <div className="german-singular">
                        <span style={{ color: singularInfo.color }}>{singularInfo.article}</span>{' '}
                        <span style={{ color: '#000000' }}>{singularInfo.word}</span>
                      </div>

                      {pluralInfo && (
                        <div className="german-plural">
                          <span style={{ color: '#f97316' }}>{pluralInfo.article}</span>{' '}
                          <span style={{ color: '#000000' }}>{pluralInfo.word}</span>
                        </div>
                      )}

                      <div className="arabic-word">{item.arabic}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --- قسم الأسئلة والشحنات --- */}
        {/* <div className="questions-section">
          <h2 className="questions-section-title">
            أسئلة وجمل شائعة عن التوابل والمطبخ (Fragen & Sätze)
          </h2>

          <div className="questions-grid">
            {spicesQuestionsData.map((q) => (
              <div
                key={q.id}
                className="question-card"
                onClick={() => speakGerman(q.german)}
              >
                <div className="question-header">
                  <div className="question-german">{q.german}</div>
                  <span className="question-speaker">🔊</span>
                </div>
                <div className="question-arabic">{q.arabic}</div>
                {q.note && <div className="question-note">💡 {q.note}</div>}
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
}