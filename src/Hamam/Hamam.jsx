import React, { useState } from 'react';

const vocabularyData = [
  // 1. Im Badezimmer (في الحمام) - مرتبة حسب الارتباط ببعضها
  { id: 1, category: "badezimmer", german: "das Badezimmer", plural: "die Badezimmer", arabic: "الحمام", img: "https://media.antonovich-design.ae/uploads/post/2022/9/antonovich-design-2022mWGgF8v6o4yg.webp?width=1200" },
  { id: 115, category: "badezimmer", german: "das Badezimmerfenster", plural: "die Badezimmerfenster", arabic: "شباك الحمام", img: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?w=400&auto=format&fit=crop&q=80" },
  { id: 20, category: "badezimmer", german: "die Tür", plural: "die Türen", arabic: "باب", img: "https://eg-rv.homzmart.net/catalog/product/M/A/MAGARDOA380-env.jpg" },
  { id: 135, category: "badezimmer", german: "der Spiegelschrank", plural: "die Spiegelschränke", arabic: "دولاب المرآة", img: "https://m.media-amazon.com/images/I/61McGGhS-0L._AC_SX679_.jpg" },
  { id: 16, category: "badezimmer", german: "die Fliese", plural: "die Fliesen", arabic: "بلاطة / سيراميك", img: "https://s.alicdn.com/@sc04/kf/HTB1vCVMJpYqK1RjSZLeq6zXppXax.jpg_960x960q80.jpg" },
  { id: 17, category: "badezimmer", german: "die Lampe", plural: "die Lampen", arabic: "مصباح / لمبة", img: "https://png.pngtree.com/png-clipart/20241231/original/pngtree-glowing-light-bulb-clipart-perfect-for-innovation-and-energy-designs-png-image_18425052.png" },
  { id: 124, category: "badezimmer", german: "die Lüftung", plural: "die Lüftungen", arabic: "شفاط / تهوية", img: "https://alharaminstore.com/wp-content/uploads/2024/09/16-3.jpg" },

  // أحواض المياه والسباكة والسخان
  { id: 2, category: "badezimmer", german: "die Badewanne", plural: "die Badewannen", arabic: "بانيو / حوض الاستحمام", img: "https://d3usa7hclic8la.cloudfront.net/YD78D4OGH/conversions/Golden-Modern-Acrylic-Oval-Bathroom-Bathtub-Size-170x80-cm,-White-Color-size_500_500.webp" },
  { id: 4, category: "badezimmer", german: "das Waschbecken", plural: "die Waschbecken", arabic: "حوض غسيل الوجه", img: "https://www.ceramicbasin.com/wp-content/uploads/2024/07/beautiful-wholesale-marble-wash-basins-with-high-quality-1-750x600.webp" },
  { id: 147, category: "badezimmer", german: "der Waschbeckenunterschrank", plural: "die Waschbeckenunterschränke", arabic: "خزانة تحت الحوض", img: "https://f.nooncdn.com/p/pzsku/Z9468EF0C8B21DA4A37AAZ/45/_/1789560007/6aa7039b-e76b-4abe-9d15-52a234ddf684.jpg?width=800" },
  { id: 119, category: "badezimmer", german: "das Fußbad", plural: "die Fußbäder", arabic: "حوض الرجل / غسيل القدم", img: "https://s.alicdn.com/@sc04/kf/H97ef823ce8da4819995fb91a80c66535e.jpg" },
  { id: 18, category: "badezimmer", german: "der Wasserhahn", plural: "die Wasserhähne", arabic: "صنبور المياه / حنفية", img: "https://elsamr.com/cdn/shop/files/rn-image_picker_lib_temp_2ba24570-b8e2-4ec5-bd17-5e7ae913bce7.png?v=1792687595" },
  { id: 122, category: "badezimmer", german: "der Stöpsel", plural: "die Stöpsel", arabic: "سدادة الحوض", img: "https://img.joomcdn.net/e4672e5418c63faabb2fddc5de70fbbae4ce04e1_original.jpeg" },
  { id: 123, category: "badezimmer", german: "der Abfluss", plural: "die Abflüsse", arabic: "مصفاة البالوعة / البالوعة", img: "https://m.media-amazon.com/images/I/514+Biv9t5L._AC_SX679_.jpg" },
  { id: 116, category: "badezimmer", german: "der Boiler", plural: "die Boiler", arabic: "السخان", img: "https://be.fresh.com.eg/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/g/a/gas_heater_spa_-_6l_black.jpg" },

  // الدش وستارة الحمام
  { id: 3, category: "badezimmer", german: "die Dusche", plural: "die Duschen", arabic: "الدش", img: "https://png.pngtree.com/png-clipart/20250421/original/pngtree-modern-rain-shower-head-with-water-droplets-png-image_20836159.png" },
  { id: 114, category: "badezimmer", german: "der Duschvorhang", plural: "die Duschvorhänge", arabic: "ستارة الحمام", img: "https://alraya-store.com/wp-content/uploads/2025/05/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%A8%D8%A7%D9%86%D9%8A%D9%88-2.png" },

  // المرحاض والشطافة والورق
  { id: 5, category: "badezimmer", german: "die Toilette", plural: "die Toiletten", arabic: "المرحاض", img: "https://mashreqy.com/images/webp-main/1005297-1.webp" },
  { id: 153, category: "badezimmer", german: "der Toilettensitz", plural: "die Toilettensitze", arabic: "مقعد المرحاض", img: "https://amazingegp.com/cdn/shop/products/519aU82WPeL._AC_SX466.jpg?v=1733995713" },
  { id: 154, category: "badezimmer", german: "der Toilettensitzbezug", plural: "die Toilettensitzbezüge", arabic: "غطاء قماش لمقعد المرحاض", img: "https://m.media-amazon.com/images/I/71nzPZOCgPL.jpg" },
  { id: 136, category: "badezimmer", german: "der Toilettendeckel", plural: "die Toilettendeckel", arabic: "غطاء المرحاض", img: "https://royal.ps/storage/products/June2021/DJSQlH3S59cGlEZ0euRC.jpg" },
  { id: 138, category: "badezimmer", german: "der Spülkasten", plural: "die Spülkästen", arabic: "سيفون", img: "https://images-eu.ssl-images-amazon.com/images/I/61cpVWJhnpL._AC_UL495_SR435,495_.jpg" },
  { id: 125, category: "badezimmer", german: "das Bidet", plural: "die Bidets", arabic: "الشطافة", img: "https://m.media-amazon.com/images/I/6181LsRHjmL._AC_SX679_.jpg" },
  { id: 14, category: "badezimmer", german: "das Toilettenpapier", plural: "die Toilettenpapiere", arabic: "ورق تواليت", img: "https://img.magnific.com/premium-psd/white-quilted-toilet-paper-roll-with-wavy-embossed-pattern-white-background-keywords-toilet_1030909-3977.jpg?ga=GA1.1.340777611.1787810755" },
  { id: 139, category: "badezimmer", german: "das Feuchttuch", plural: "die Feuchttücher", arabic: "مناديل مبللة", img: "https://medimixegypt.com/wp-content/uploads/2026/10/MediMiX-Baby-Wipes-80.jpg" },
  { id: 112, category: "badezimmer", german: "der Toilettenpapierhalter", plural: "die Toilettenpapierhalter", arabic: "حامل المناديل / الورق", img: "https://www.sebakashop.com/wp-content/uploads/2024/03/%D9%88%D8%B1%D8%A7%D9%82%D8%A9-%D8%AD%D8%A7%D8%A6%D8%B7%D9%8A%D8%A9-%D8%A7%D8%B3%D9%88%D8%AF-%D8%A3%D9%84%D8%AA%D8%B1%D8%A7-%D8%A8%D8%B1%D9%81-%D8%AD%D8%A7%D9%85%D9%84-%D9%84%D9%84%D8%A3%D8%BA%D8%B1%D8%A7%D8%B6-%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D9%84%D9%81%D8%A9-Black-Toilet-Paper-Holder.jpg" },

  // المناشف والروب والسجاد
  { id: 7, category: "badezimmer", german: "das Handtuch", plural: "die Handtücher", arabic: "منشفة / فوطة", img: "https://cdn.salla.sa/ePKgWd/0324d705-e672-4994-986a-290fc3c9ad6c-1000x1000-uJaWYQvEMCcBAAjF7uSzhFzfzRyvpS803AEbCxY8.png" },
  { id: 120, category: "badezimmer", german: "der Handtuchhalter", plural: "die Handtuchhalter", arabic: "حامل المناشف", img: "https://m.media-amazon.com/images/I/71DhVxJ-JMS._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 137, category: "badezimmer", german: "der Handtuchring", plural: "die Handtuchringe", arabic: "علّاقة حلقية للمناشف", img: "https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/44/1644431/2.jpg?3427" },
  { id: 97, category: "badezimmer", german: "der Waschlappen", plural: "die Waschlappen", arabic: "فوطة وجه صغيرة", img: "https://m.media-amazon.com/images/I/9126ovgw8JL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 131, category: "badezimmer", german: "der Bademantel", plural: "die Bademäntel", arabic: "الروب / برنس الاستحمام", img: "https://images-na.ssl-images-amazon.com/images/I/31MPjYwOxIS._SL500_._AC_SL500_.jpg" },
  { id: 15, category: "badezimmer", german: "die Matte", plural: "die Matten", arabic: "سجادة حمام / دواسة", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/03/4163431/1.jpg?5607" },
  { id: 101, category: "badezimmer", german: "der Badeteppich", plural: "die Badeteppiche", arabic: "سجادة حمام كبيرة", img: "https://images-na.ssl-images-amazon.com/images/I/513j-eM2rOL._SL500_._AC_SL500_.jpg" },

  // الصابون ومستلزمات الاستحمام والجسم
  { id: 10, category: "badezimmer", german: "die Seife", plural: "die Seifen", arabic: "صابون", img: "https://funnysquishy.com/img/products/heroes/mini-yellow-soap-squishy-crunchy-bead-filled-stress-toy.png" },
  { id: 102, category: "badezimmer", german: "die Seifenschale", plural: "die Seifenschalen", arabic: "صبّانة / طبق الصابون", img: "https://www.sebakashop.com/wp-content/uploads/2026/09/Black-Wire-Soap-Dish-Holder-1-1.jpg" },
  { id: 117, category: "badezimmer", german: "der Seifenspender", plural: "die Seifenspender", arabic: "موزّع الصابون", img: "https://assets.kenzz.com/products/532021/001_1041-Black.jpeg" },
  { id: 148, category: "badezimmer", german: "das Desinfektionsmittel", plural: "die Desinfektionsmittel", arabic: "معقم يدين", img: "https://m.media-amazon.com/images/I/612DVFs-H-L._AC_SY879_.jpg" },
  { id: 149, category: "badezimmer", german: "das Waschgel", plural: "die Waschgele", arabic: "غسول وجه", img: "https://www.raneen.com/media/catalog/product/r/a/ran-c811564_emuuzgf6eqmvz1i5.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 98, category: "badezimmer", german: "das Duschgel", plural: "die Duschgels", arabic: "جل الاستحمام", img: "https://cirashop.net/cdn/shop/files/shower_gel.jpg?v=1774968203&width=800" },
  { id: 113, category: "badezimmer", german: "die Bodylotion", plural: "die Bodylotions", arabic: "غسول الجسم", img: "https://valiapic.com/cdn/shop/files/09.jpg?v=1776434767" },
  { id: 126, category: "badezimmer", german: "das Peeling", plural: "die Peelings", arabic: "مقشر الجسم", img: "https://www.dumyah.com/image/cache/data/2025/09/1757840691676286588-800x800.webp" },
  { id: 127, category: "badezimmer", german: "der Badeschwamm", plural: "die Badeschwämme", arabic: "ليفة الاستحمام", img: "https://m.media-amazon.com/images/I/71t21qCwEHL._AC_SX522_.jpg" },

  // العناية بالأسنان والفم (فرشاة الأسنان وحاملها جنب بعض)
  { id: 8, category: "badezimmer", german: "die Zahnbürste", plural: "die Zahnbürsten", arabic: "فرشاة أسنان", img: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/gru/gru08276/y/7.jpg" },
  { id: 132, category: "badezimmer", german: "der Zahnbürstenhalter", plural: "die Zahnbürstenhalter", arabic: "حامل فرشاة الأسنان", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/74/1797431/1.jpg?0920" },
  { id: 9, category: "badezimmer", german: "die Zahnpasta", plural: "die Zahnpasten", arabic: "معجون أسنان", img: "https://victoryoflights.com/wp-content/uploads/2024/12/0a772456-f095-42d3-ab35-81d7fcbde1db-1000x1000-HQDMEjBpWAU2jNz6M5IIIUHA25dH1nSWwfkgd25w.png" },
  { id: 110, category: "badezimmer", german: "der Zahnputzbecher", plural: "die Zahnputzbecher", arabic: "كوب الحمام / الفرشاة", img: "https://m.media-amazon.com/images/I/61vmd4m75qL._AC_SX679_.jpg" },
  { id: 105, category: "badezimmer", german: "das Mundwasser", plural: "die Mundwässer", arabic: "غسول الفم", img: "https://images.ctfassets.net/z7cr8rgccizj/2vHIVkOksyldIUTckqLnaE/b247eee6f0b8df08974b25adfadabfb8/3574661057088-listerine-mouthwash-total-care-milder-taste-500-ml-en-gb?fm=avif&w=1080&q=80" },
  { id: 128, category: "badezimmer", german: "die Zahnseide", plural: "die Zahnseiden", arabic: "خيط الأسنان", img: "https://image.made-in-china.com/2f0j00wGYCOoUIADcK/Customized-Dental-Picks-Disposable-Dental-Floss-Pick-Customized-Toothpick-Flosser.webp" },

  // العناية بالشعر والمكواة والحلاقة والأظافر
  { id: 11, category: "badezimmer", german: "das Shampoo", plural: "die Shampoos", arabic: "شامبو", img: "https://images.matjrah.online/1356/image/catalog/1739604400-EDE78463-9C00-432A-983D-79464364836D-1100x1100.jpeg" },
  { id: 109, category: "badezimmer", german: "die Spülung", plural: "die Spülungen", arabic: "بلسم الشعر", img: "https://ecombe.nahdionline.com/media/catalog/product/1/0/103772943_af66ecff7241d9de7_77272.png?width=1050&height=1050&canvas=1050,1050&optimize=high&bg-color=255,255,255&fit=bounds" },
  { id: 12, category: "badezimmer", german: "die Bürste", plural: "die Bürsten", arabic: "فرشاة شعر", img: "https://halawagroup.com/wp-content/uploads/2023/07/E-18-4-3-768x768.jpg" },
  { id: 13, category: "badezimmer", german: "der Kamm", plural: "die Kämme", arabic: "مشط", img: "https://image.made-in-china.com/2f0j00BJPaWKHsSNrO/10-Jumbo-Comb-Hair-Combs-Black-Wide-Tooth-Comb-Detangling-Hair-Brush-Paddle-Hair-Comb-Care-Handgrip-Comb-Best-Styling-Comb-for-Long.webp" },
  { id: 142, category: "badezimmer", german: "das Haargummi", plural: "die Haargummis", arabic: "توكة شعر", img: "https://i.ebayimg.com/images/g/9oMAAeSw3EVqi2TT/s-l1600.webp" },
  { id: 150, category: "badezimmer", german: "die Haarklammer", plural: "die Haarklammern", arabic: "دبوس شعر", img: "https://i.ebayimg.com/images/g/9KoAAeSwvaVqS6CU/s-l1600.webp" },
  { id: 96, category: "badezimmer", german: "der Föhn", plural: "die Föhne", arabic: "مجفف شعر (سيشوار)", img: "https://www.raneen.com/media/catalog/product/p/r/product_image_1765574969960_1.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 129, category: "badezimmer", german: "das Glätteisen", plural: "die Glätteisen", arabic: "مكواة تمليس الشعر", img: "https://www.rwadalanaya.com/images/thumbs/0003982_-lizze-extreme-lizze.webp" },
  { id: 130, category: "badezimmer", german: "der Lockenstab", plural: "die Lockenstäbe", arabic: "مكواة تجعيد الشعر", img: "https://m.media-amazon.com/images/I/61pJqWUe7mL._AC_SX679_.jpg" },
  { id: 99, category: "badezimmer", german: "der Rasierer", plural: "die Rasierer", arabic: "ماكينة / شفرة حلاقة", img: "https://image.made-in-china.com/203f0j00NLvcAyrdNkoF/2-Blade-Razors-Best-Head-Shaving-Razors-Men.webp" },
  { id: 111, category: "badezimmer", german: "die Nagelschere", plural: "die Nagelscheren", arabic: "مقص الأظافر", img: "https://img.joomcdn.net/74c2aff5a9c3185842e473337823f3b19a82a869_original.jpeg" },
  { id: 141, category: "badezimmer", german: "der Nagelknipser", plural: "die Nagelknipser", arabic: "قصّافة", img: "https://i.ebayimg.com/images/g/zOQAAeSwICxqrQli/s-l1600.webp" },
  { id: 151, category: "badezimmer", german: "der Nagellack", plural: "die Nagellacke", arabic: "طلاء الأظافر", img: "https://cdn.salla.sa/KgKND/3408ed17-3eab-4735-9c20-626c3f3e3e98-1000x1000-YxlrVt9h2ZEbgZWWDY6eqNOtqWvLCbp1TfG4thlw.jpg" },
  { id: 152, category: "badezimmer", german: "der Nagellackentferner", plural: "die Nagellackentferner", arabic: "مزيل طلاء الأظافر", img: "https://f.nooncdn.com/p/pzsku/ZCFCFA57A3AD344940EAEZ/45/_/1795516891/57d05214-314e-4302-b369-ae46b2fb987b.jpg?width=800" },
  { id: 100, category: "badezimmer", german: "das Wattestäbchen", plural: "die Wattestäbchen", arabic: "أعواد قطنية للأذن", img: "https://cdn.sheeel.com/catalog/product/cache/074f467fdf747a38ab5e8f88243fd86f/c/o/cotton_ear_swabs_3_packs1.jpg" },
  { id: 118, category: "badezimmer", german: "die Wattepads", plural: "die Wattepads", arabic: "مزيل المكياج / قطن إزالة المكياج", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0NN4eDqlvDWMzlB6TUAOhaUmsF4p1_8z3Vd-xcyxXkw&s=10" },

  // المرايا والرفوف والقمامة والتنظيف
  { id: 6, category: "badezimmer", german: "der Spiegel", plural: "die Spiegel", arabic: "مرآة", img: "https://images.kemitt.com/img/product/images-1687443014665.jpg?class=Product" },
  { id: 106, category: "badezimmer", german: "der Kosmetikspiegel", plural: "die Kosmetikspiegel", arabic: "مرآة مكبرة", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/02/116312/1.jpg?8205" },
  { id: 19, category: "badezimmer", german: "das Regal", plural: "die Regale", arabic: "رف", img: "https://m.media-amazon.com/images/I/817+RUqIQpL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 108, category: "badezimmer", german: "der Haken", plural: "die Haken", arabic: "خطاف / علّاقة", img: "https://fra1.digitaloceanspaces.com/cdn.syrazo/stores/my-kitchen/fcbe2015-f380-4f88-9e74-c6898148b679.webp" },
  { id: 93, category: "badezimmer", german: "der Mülleimer", plural: "die Mülleimer", arabic: "سلة قمامة", img: "https://media.zid.store/cd9db128-ebb6-4f68-bfbd-a0a93263f354/9fe873a8-6407-43af-8abd-842eb1d0e985.jpg" },
  { id: 94, category: "badezimmer", german: "der neue Müllbeutel", plural: "die neuen Müllbeutel", arabic: "كيس قمامة جديد / نظيف", img: "https://png.pngtree.com/png-clipart/20191121/original/pngtree-plastic-hanger-pocket-bag-vector-transparent-hang-bag-wrap-empty-product-png-image_5139221.jpg" },
  { id: 107, category: "badezimmer", german: "das Raumspray", plural: "die Raumsprays", arabic: "معطر الجو", img: "https://www.elsupplier.com/_next/image?url=https%3A%2F%2Fportal.elsupplier.com%2Fbackend%2Fpublic%2Fstorage%2Fproducts%2F1655986682.jpeg&w=828&q=75" },
  { id: 121, category: "badezimmer", german: "der Badreiniger", plural: "die Badreiniger", arabic: "منظف الحمام", img: "https://alswaiket.com/image/cache/catalog/products/13720/6281065007140-1-1600x1600.jpg" },

  // 2. Essential Objects (أغراض أساسية)
  { id: 31, category: "objects", german: "die Schere", plural: "die Scheren", arabic: "مقص", img: "https://image.made-in-china.com/2f0j00GCDVzEodvLYp/Multi-Purpose-Stainless-Steel-Kitchen-Scissors-Heavy-Duty-Cooking-Cutting-Tool-Mi24579.jpg" },
  { id: 28, category: "objects", german: "der Eimer", plural: "die Eimer", arabic: "دلو / جردل", img: "https://m.media-amazon.com/images/I/51EWBLRFn+L._AC_SX679_.jpg" },
  { id: 103, category: "objects", german: "der Stuhl", plural: "die Stühle", arabic: "كرسي", img: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&auto=format&fit=crop&q=80" },

  // 3. In der Apotheke & Erste Hilfe (في الصيدلية والإسعافات الأولية)
  { id: 52, category: "apotheke", german: "das Pflaster", plural: "die Pflaster", arabic: "لاصقة جروح", img: "https://image.made-in-china.com/2f0j00qbPiQnLsbDVI/Senior-Standard-Waterproof-Carton-Medical-Adhesive-Plaster-with-CE-Certification.webp" },
  { id: 53, category: "apotheke", german: "die Binde", plural: "die Binden", arabic: "ضمادة / فوطة صحية", img: "https://image.made-in-china.com/2f0j00CnHkOEAMSQcZ/Ladies-Sanitary-Pads-in-Tanzania-Herbal-Pads-Sanitary-Maternity-Mugwort-Sanitary-Napkins-Russian.jpg" },
  { id: 62, category: "apotheke", german: "die Mullbinde", plural: "die Mullbinden", arabic: "رباط شاش", img: "https://cdn.globalso.com/jumbomed/Gauze-Bandage-Rolls-2.png" },
  { id: 63, category: "apotheke", german: "die Kompresse", plural: "die Kompressen", arabic: "ضمادة شاش", img: "https://m.media-amazon.com/images/I/514T5iHanAL.jpg" },
  { id: 68, category: "apotheke", german: "die Kühlkompresse", plural: "die Kühlkompressen", arabic: "كمادة باردة", img: "https://m.media-amazon.com/images/I/71a0-AKmOwL._AC_SX522_.jpg" },
  { id: 66, category: "apotheke", german: "das Dreiecktuch", plural: "die Dreiecktücher", arabic: "الرباط المثلث", img: "https://m.media-amazon.com/images/I/719ir3IGcsL.jpg" },
  { id: 54, category: "apotheke", german: "das Fieberthermometer", plural: "die Fieberthermometer", arabic: "ترمومتر قياس الحرارة", img: "https://shop.mammy.app/images/thumbs/0034627_-.jpeg" },
  { id: 57, category: "apotheke", german: "die Creme", plural: "die Cremes", arabic: "كريم", img: "https://cdn.chefaa.com/filters:format(webp)/fit-in/718x718/public/uploads/products/1607499658-0000s-0019-cleocinpng" },
  { id: 64, category: "apotheke", german: "die Pinzette", plural: "die Pinzetten", arabic: "ملقط", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/67/2500911/1.jpg?2844" },
  { id: 65, category: "apotheke", german: "die Einmalhandschuhe", plural: "die Einmalhandschuhe", arabic: "قفازات أحادية الاستعمال", img: "https://m.media-amazon.com/images/I/61GZAMghB7L._AC_SX679_.jpg" },
  { id: 58, category: "apotheke", german: "die Zahnseide", plural: "die Zahnseiden", arabic: "خيط الأسنان", img: "https://cdn.chefaa.com/filters:format(webp)/fit-in/718x718/public/uploads/products/frost-anti-inflammatory-spray-100ml-209q-01722772094.png" },

  // 4. In der Drogerie (في متجر المستلزمات)
  { id: 72, category: "drogerie", german: "die Wundcreme", plural: "die Wundcremes", arabic: "كريم للجروح", img: "https://cdn.chefaa.com/filters:format(webp)/fit-in/718x718/public/uploads/products/1607499658-0000s-0019-cleocinpng" },
  { id: 104, category: "drogerie", german: "die Haarcreme", plural: "die Haarcremes", arabic: "كريم الشعر", img: "https://senor-store.com/data/products/p2.jpg" },
  { id: 70, category: "drogerie", german: "das Deodorant", plural: "die Deodorants", arabic: "مزيل عرق", img: "https://d1aq4ubbxe020v.cloudfront.net/image/product/24220/8601893_1725359584_29c0adeafa0695bb71c6456bfdb4f7b3.png?format=auto" },
  { id: 73, category: "drogerie", german: "das Spray", plural: "die Sprays", arabic: "بخاخ / سبراي", img: "https://cdn.chefaa.com/filters:format(webp)/fit-in/718x718/public/uploads/products/frost-anti-inflammatory-spray-100ml-209q-01722772094.png" },
  { id: 71, category: "drogerie", german: "das Kosmetiktuch", plural: "die Kosmetiktücher", arabic: "مناديل ورقية", img: "https://prakritii.com/cdn/shop/files/LENAPPAGEARTSDELATABLE100Serviettesenouate2Plis33x33cmBlancFSC_2048x.jpg?v=1750326915" },
  { id: 74, category: "drogerie", german: "die Nagelfeile", plural: "die Nagelfeilen", arabic: "مبرد أظافر", img: "https://media.zid.store/59f5030e-d740-46b7-87ee-cfe0c8d6d366/51dc8fd9-dc06-49ea-94e7-f40680959d81.jpg" },

  // 5. Reinigungsmittel / Cleaning Tools (أدوات التنظيف)
  { id: 75, category: "cleaning", german: "der Wischmopp", plural: "die Wischmopps", arabic: "ممسحة أرضيات / شرشوبة", img: "https://i.ebayimg.com/images/g/Y6kAAeSwJG5q8Zjo/s-l1600.webp" },
  { id: 155, category: "cleaning", german: "der Bodenwischer", plural: "die Bodenwischer", arabic: "مساحة أرضيات", img: "https://media.homecentre.com/i/homecentre/166622700-166622700-HC07062024_01-2100.jpg?$prodimg-d-sqr-pdp-2x$&$quality-retina$&fmt=auto&sm=c" },
  { id: 156, category: "cleaning", german: "der Wischerstiel", plural: "die Wischerstiele", arabic: "عصاية المساحة", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/639832/1728369604/639832_main.jpg" },
  { id: 143, category: "cleaning", german: "der Besen", plural: "die Besen", arabic: "مقشة", img: "https://i.ebayimg.com/images/g/fJgAAeSwoT1q4-FS/s-l1600.webp" },
  { id: 144, category: "cleaning", german: "die Kehrschaufel", plural: "die Kehrschaufeln", arabic: "جاروف", img: "https://www.raneen.com/media/catalog/product/p/r/product_image_1788425899384_1.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 78, category: "cleaning", german: "der Schwamm", plural: "die Schwämme", arabic: "إسفنجة", img: "https://www.raneen.com/media/catalog/product/1/_/1_20__158_2.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 145, category: "cleaning", german: "das Putztuch", plural: "die Putztücher", arabic: "قطعة قماش للتنظيف", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Qz8pE0_R-cxR-b5yKCR7TRlu9skaH6HAtDQSEHRptQ&s" },
  { id: 81, category: "cleaning", german: "die Scheuerbürste", plural: "die Scheuerbürsten", arabic: "فرشاة تنظيف وفرك", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/660676/1756026004/660676_main.jpg" },
  { id: 88, category: "cleaning", german: "die Toilettenbürste", plural: "die Toilettenbürsten", arabic: "فرشاة المرحاض", img: "https://m.media-amazon.com/images/I/51fUl+LXKJL._AC_SY879_.jpg" },
  { id: 140, category: "cleaning", german: "die Saugglocke", plural: "die Saugglocken", arabic: "مكبس تسليك", img: "https://www.raneen.com/media/catalog/product/1/_/1_10__54.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 79, category: "cleaning", german: "die Sprühflasche", plural: "die Sprühflaschen", arabic: "زجاجة بخاخ للتنظيف", img: "https://png.pngtree.com/png-vector/20251012/ourmid/pngtree-cleaning-spray-bottle-png-image_17698292.webp" },
  { id: 146, category: "cleaning", german: "der Glasreiniger", plural: "die Glasreiniger", arabic: "منظف الزجاج", img: "https://f.nooncdn.com/p/pzsku/ZCFC7E6C8D88F60BC75C4Z/45/_/1777210271/edbe5f28-3dd4-4b8e-95eb-924f86ca7353.jpg?width=800" },
  { id: 86, category: "cleaning", german: "das Spülmittel", plural: "die Spülmittel", arabic: "سائل غسيل الصحون", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/08/556422/1.jpg?3870" },
  { id: 87, category: "cleaning", german: "das Bleichmittel", plural: "die Bleichmittel", arabic: "مبيض / كلور", img: "https://cdn.mafrservices.com/pim-content/EGY/media/product/328956/1733146804/328956_main.jpg" },
  { id: 82, category: "cleaning", german: "die Gummihandschuhe", plural: "die Gummihandschuhe", arabic: "قفازات مطاطية للتنظيف", img: "https://image.made-in-china.com/2f0j00rcqlpsdwyBoW/Latex-Household-Newly-Natural-Gloves-for-House-Cleaning.webp" },
  { id: 83, category: "cleaning", german: "der Müllsack", plural: "die Müllsäcke", arabic: "كيس قمامة", img: "https://m.media-amazon.com/images/I/51AgwDCwZOL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 84, category: "cleaning", german: "der Fensterwischer", plural: "die Fensterwischer", arabic: "مساحة زجاج", img: "https://www.alyasserco.com/upload/16a4b429dd49849875fa527b87d42808.jpg" },
  { id: 85, category: "cleaning", german: "die Fusselrolle", plural: "die Fusselrollen", arabic: "رول إزالة الوبر", img: "https://arkankuw.com/wp-content/uploads/2023/12/b.jpg" },
  { id: 89, category: "cleaning", german: "der Wäschekorb", plural: "die Wäschekörbe", arabic: "سلة الغسيل", img: "https://www.max-plast.com/cdn/shop/files/IMG_6125.png?v=1778318385&width=810" },
  { id: 90, category: "cleaning", german: "die Wäscheklammer", plural: "die Wäscheklammern", arabic: "مشبك غسيل", img: "https://media.elbalad.news/2024/10/large/352/7/30.jpg" },
  { id: 92, category: "cleaning", german: "die Waschmaschine", plural: "die Waschmaschinen", arabic: "غسالة ملابس", img: "https://www.raneen.com/media/catalog/product/e/l/el1110454blk_z36s09xmlb20onwy.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" }
];

const categories = [
  { key: "all", label: `الكل (${vocabularyData.length})` },
  { key: "badezimmer", label: "الحمام" },
  { key: "objects", label: "أغراض أساسية" },
  { key: "apotheke", label: "الصيدلية والإسعافات" },
  { key: "drogerie", label: "العناية الشخصية" },
  { key: "cleaning", label: "أدوات التنظيف" }
];

export default function DailyItemsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const getArticleStyle = (text, isPlural = false) => {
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

  const filteredItems = vocabularyData.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '0', color: 'inherit', background: 'transparent', boxSizing: 'border-box', width: '100%' }}>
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
          font-size: 1.3rem;
          font-weight: 900;
          margin-bottom: 10px;
          color: inherit;
        }

        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 8px;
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

        .category-tabs {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 6px;
          padding-bottom: 6px;
          margin-bottom: 8px;
          direction: rtl;
        }

        .category-btn {
          padding: 6px 12px;
          border-radius: 16px;
          border: 1.5px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 0.78rem;
          font-weight: bold;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .category-btn.active {
          background: #0f172a;
          color: #ffffff;
          border-color: #0f172a;
        }

        .articles-legend {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 0.72rem;
          font-weight: bold;
          margin-bottom: 10px;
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

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: auto;
          align-items: stretch;
          gap: 10px;
          width: 100%;
          direction: ltr;
        }

        @media (min-width: 640px) {
          .cards-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }
        }

        @media (min-width: 1024px) {
          .cards-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 14px;
          }
        }

        .single-card {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 150px;
          background-color: #ffffff;
          border-radius: 26px 6px;
          padding: 8px 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
          box-sizing: border-box;
          cursor: pointer;
          transition: transform 0.15s ease;
          user-select: none;
          overflow: hidden;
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
          margin-bottom: 5px;
          height: 20px;
          flex-shrink: 0;
        }

        .article-pill {
          padding: 2px 12px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .speaker-btn {
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.95rem;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-wrapper {
          width: 99px;
          height: 99px;
          flex-shrink: 0;
          border-radius: 14px;
          background-color: #f8fafc;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 5px;
          padding: 7.5px;
          box-sizing: border-box;
        }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .card-texts {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .german-singular {
          font-size: 0.88rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.2;
          direction: ltr;
          word-break: break-word;
        }

        .german-plural {
          font-size: 0.78rem;
          font-weight: 800;
          font-style: italic;
          line-height: 1.2;
          margin-top: 2px;
          direction: ltr;
          word-break: break-word;
        }

        .arabic-word {
          font-size: 0.78rem;
          font-weight: bold;
          color: #555555;
          margin-top: 10px;
          margin-bottom: 10px;
          line-height: 1.2;
          direction: rtl;
        }
      `}</style>

      <div className="page-container">
        <h1 className="page-title">Alltagsgegenstände (أدوات ومستلزمات)</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث بالألمانية أو العربية..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`category-btn ${selectedCategory === cat.key ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="articles-legend" dir="rtl">
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#00bfff' }}></span> der (مذكر)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#22c55e' }}></span> das (محايد)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#ec4899' }}></span> die (مفرد مؤنث)</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span> die (جمع)</span>
        </div>

        <div className="cards-grid">
          {filteredItems.map((item) => {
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
                  {item.img && <img src={item.img} alt={item.arabic} className="item-image" />}
                </div>

                <div className="card-texts">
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
    </div>
  );
}
/* ============================================================================
   العناصر التي كانت معلقة (مظللة) في vocabularyData - تم نقلها للأسفل:
   ============================================================================

  // 2. Essential Objects (أغراض أساسية)
  // { id: 21, category: "objects", german: "der Schlüssel", plural: "die Schlüssel", arabic: "مفتاح", img: "https://cdn-icons-png.flaticon.com/512/807/807292.png" },
  // { id: 22, category: "objects", german: "die Geldbörse", plural: "die Geldbörsen", arabic: "محفظة نقود", img: "https://cdn-icons-png.flaticon.com/512/2169/2169862.png" },
  // { id: 23, category: "objects", german: "der Koffer", plural: "die Koffer", arabic: "حقيبة سفر", img: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png" },
  // { id: 24, category: "objects", german: "der Rucksack", plural: "die Rucksäcke", arabic: "حقيبة ظهر", img: "https://cdn-icons-png.flaticon.com/512/2855/2855718.png" },
  // { id: 25, category: "objects", german: "die Brille", plural: "die Brillen", arabic: "نظارة", img: "https://cdn-icons-png.flaticon.com/512/2562/2562028.png" },
  // { id: 26, category: "objects", german: "die Uhr", plural: "die Uhren", arabic: "ساعة يد / حائط", img: "https://cdn-icons-png.flaticon.com/512/2972/2972531.png" },
  // { id: 27, category: "objects", german: "die Leiter", plural: "die Leitern", arabic: "سلم", img: "https://cdn-icons-png.flaticon.com/512/2942/2942589.png" },
  // { id: 29, category: "objects", german: "der Besen", plural: "die Besen", arabic: "مكنسة يدوية", img: "https://cdn-icons-png.flaticon.com/512/2942/2942491.png" },
  // { id: 30, category: "objects", german: "der Hammer", plural: "die Hämmer", arabic: "مطرقة / شاكوش", img: "https://cdn-icons-png.flaticon.com/512/2942/2942556.png" },
  // { id: 32, category: "objects", german: "der Kleber", plural: "die Kleber", arabic: "صمغ / لاصق", img: "https://cdn-icons-png.flaticon.com/512/2541/2541975.png" },
  // { id: 33, category: "objects", german: "die Kerze", plural: "die Kerzen", arabic: "شمعة", img: "https://cdn-icons-png.flaticon.com/512/2484/2484998.png" },
  // { id: 34, category: "objects", german: "die Batterie", plural: "die Batterien", arabic: "بطارية", img: "https://cdn-icons-png.flaticon.com/512/3103/3103446.png" },
  // { id: 35, category: "objects", german: "der Akku", plural: "die Akkus", arabic: "بطارية قابلة للشحن", img: "https://cdn-icons-png.flaticon.com/512/3103/3103460.png" },
  // { id: 36, category: "objects", german: "die Flasche", plural: "die Flaschen", arabic: "زجاجة", img: "https://cdn-icons-png.flaticon.com/512/2738/2738890.png" },
  // { id: 37, category: "objects", german: "das Glas", plural: "die Gläser", arabic: "كوب زجاجي", img: "https://cdn-icons-png.flaticon.com/512/3050/3050253.png" },
  // { id: 38, category: "objects", german: "die Dose", plural: "die Dosen", arabic: "علبة صفيح / محفوظات", img: "https://cdn-icons-png.flaticon.com/512/2674/2674505.png" },
  // { id: 39, category: "objects", german: "der Karton", plural: "die Kartons", arabic: "صندوق كرتون", img: "https://cdn-icons-png.flaticon.com/512/679/679821.png" },
  // { id: 40, category: "objects", german: "das Paket", plural: "die Pakete", arabic: "طرد بريدي", img: "https://cdn-icons-png.flaticon.com/512/679/679720.png" },
  // { id: 41, category: "objects", german: "der Brief", plural: "die Briefe", arabic: "رسالة / خطاب", img: "https://cdn-icons-png.flaticon.com/512/561/561127.png" },
  // { id: 42, category: "objects", german: "die Münze", plural: "die Münzen", arabic: "عملة معدنية", img: "https://cdn-icons-png.flaticon.com/512/217/217853.png" },
  // { id: 43, category: "objects", german: "der Ausweis", plural: "die Ausweise", arabic: "بطاقة هوية", img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" },
  // { id: 44, category: "objects", german: "der Schlüsselbund", plural: "die Schlüsselbünde", arabic: "ميدالية مفاتيح", img: "https://cdn-icons-png.flaticon.com/512/2592/2592201.png" },

  // 3. In der Apotheke & Erste Hilfe (في الصيدلية والإسعافات الأولية)
  // { id: 45, category: "apotheke", german: "die Apotheke", plural: "die Apotheken", arabic: "صيدلية", img: "https://cdn-icons-png.flaticon.com/512/4320/4320337.png" },
  // { id: 46, category: "apotheke", german: "der Apotheker", plural: "die Apotheker", arabic: "صيدلي", img: "https://cdn-icons-png.flaticon.com/512/3304/3304567.png" },
  // { id: 47, category: "apotheke", german: "das Medikament", plural: "die Medikamente", arabic: "دواء", img: "https://cdn-icons-png.flaticon.com/512/883/883407.png" },
  // { id: 48, category: "apotheke", german: "die Tablette", plural: "die Tabletten", arabic: "قرص دواء / حبة", img: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png" },
  // { id: 49, category: "apotheke", german: "die Kapsel", plural: "die Kapseln", arabic: "كبسولة", img: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png" },
  // { id: 50, category: "apotheke", german: "der Sirup", plural: "die Sirupe", arabic: "دواء شراب", img: "https://cdn-icons-png.flaticon.com/512/3004/3004458.png" },
  // { id: 51, category: "apotheke", german: "die Salbe", plural: "die Salben", arabic: "مرهم", img: "https://cdn-icons-png.flaticon.com/512/2966/2966468.png" },
  // { id: 55, category: "apotheke", german: "die Spritze", plural: "die Spritzen", arabic: "حقنة / سرنجة", img: "https://cdn-icons-png.flaticon.com/512/2966/2966418.png" },
  // { id: 56, category: "apotheke", german: "das Verbandsmaterial", plural: "die Verbandsmaterialien", arabic: "مواد التضميد", img: "https://cdn-icons-png.flaticon.com/512/2966/2966356.png" },
  // { id: 59, category: "apotheke", german: "das Desinfektionsmittel", plural: "die Desinfektionsmittel", arabic: "معقم / مطهر", img: "https://cdn-icons-png.flaticon.com/512/2913/2913465.png" },
  // { id: 60, category: "apotheke", german: "die Packung", plural: "die Packungen", arabic: "عبوة / علبة دواء", img: "https://cdn-icons-png.flaticon.com/512/2966/2966475.png" },
  // { id: 61, category: "apotheke", german: "der Verbandskasten", plural: "die Verbandskästen", arabic: "صندوق الإسعافات الأولية", img: "https://cdn-icons-png.flaticon.com/512/2966/2966334.png" },
  // { id: 67, category: "apotheke", german: "die Rettungsdecke", plural: "die Rettungsdecken", arabic: "بطانية الإنقاذ", img: "https://cdn-icons-png.flaticon.com/512/2966/2966445.png" },
  // { id: 69, category: "apotheke", german: "die Trage", plural: "die Tragen", arabic: "نقالة إسعاف", img: "https://cdn-icons-png.flaticon.com/512/2966/2966425.png" },

  // 5. Reinigungsmittel / Cleaning Tools (أدوات التنظيف)
  // { id: 76, category: "cleaning", german: "der Staubsauger", plural: "die Staubsauger", arabic: "مكنسة كهربائية", img: "https://cdn-icons-png.flaticon.com/512/2942/2942572.png" },
  // { id: 77, category: "cleaning", german: "die Kehrschaufel", plural: "die Kehrschaufeln", arabic: "جاروف", img: "https://cdn-icons-png.flaticon.com/512/2942/2942515.png" },
  // { id: 80, category: "cleaning", german: "der Staubwedel", plural: "die Staubwedel", arabic: "منفضة غبار", img: "https://cdn-icons-png.flaticon.com/512/2942/2942576.png" },
  // { id: 91, category: "cleaning", german: "das Bügeleisen", plural: "die Bügeleisen", arabic: "مكواة", img: "https://cdn-icons-png.flaticon.com/512/2942/2942500.png" },
*/