import React, { useState } from 'react';

const kitchenToolsData = [
  // --- أدوات المطبخ (Küchenutensilien & Geschirr) ---
  { id: 1, category: " أدوات المطبخ", german: "der Löffel", plural: "die Löffel", arabic: "ملعقة", img: "https://onsyelsoroury.com/wp-content/uploads/2024/06/420021-3.jpg" },
  { id: 2, category: " أدوات المطبخ", german: "die Gabel", plural: "die Gabeln", arabic: "شوكة", img: "https://i.ebayimg.com/images/g/GbQAAeSwCJxqqoBs/s-l1600.webp" },
  { id: 3, category: " أدوات المطبخ", german: "das Messer", plural: "die Messer", arabic: "سكين", img: "https://media.zid.store/cae66093-5c44-41d1-9fb7-71acf1488926/90423202-b31a-43b2-a29e-39d971b8da4a.png" },
  { id: 4, category: " أدوات المطبخ", german: "das Messerset", plural: "die Messersets", arabic: "طقم سكاكين المطبخ", img: "https://assets.kenzz.com/products/462578/001_ADA5-022.jpeg" },
  { id: 5, category: " أدوات المطبخ", german: "das Besteck", plural: "die Bestecke", arabic: "أدوات المائدة (طقم)", img: "https://i.ebayimg.com/images/g/o38AAeSwkEFqPPLC/s-l1600.webp" },
  { id: 6, category: " أدوات المطبخ", german: "der Teller", plural: "die Teller", arabic: "طبق", img: "https://png.pngtree.com/png-vector/20240131/ourlarge/pngtree-white-round-empty-plate-isolated-on-transparent-background-png-image_11600515.png" },
  { id: 7, category: " أدوات المطبخ", german: "die Schüssel", plural: "die Schüsseln", arabic: "سلطانية / وعاء عميق", img: "https://www.ikea.com/eg/ar/images/products/vitblecka-serving-bowl-white__1279937_pe931603_s5.jpg?f=xl" },
  { id: 8, category: " أدوات المطبخ", german: "die Rührschüssel", plural: "die Rührschüsseln", arabic: "بولة خفق / وعاء عجين", img: "https://cdn.mafrservices.com/sys-master-root/hdf/h76/64788159332382/512951_1.jpg" },
  { id: 9, category: " أدوات المطبخ", german: "das Glas", plural: "die Gläser", arabic: "كوب زجاجي", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/31/5940431/2.jpg?5899" },
  { id: 10, category: " أدوات المطبخ", german: "die Tasse", plural: "die Tassen", arabic: "فنجان / مج", img: "https://image.made-in-china.com/203f0j00fybELFeWgDzr/Ceramic-White-Coffee-Cup-White-Porcelain-Coffee-Cup-Red-Tea-Cup-and-Saucer.webp" },
  { id: 11, category: " أدوات المطبخ", german: "das Tablett", plural: "die Tabletts", arabic: "صينية تقديم", img: "https://hawaaeg.com/wp-content/uploads/2025/07/d8e140de-840a-42cf-9cd0-8cc65dc9d050-768x768.jpeg" },
  { id: 12, category: " أدوات المطبخ", german: "die Serviette", plural: "die Servietten", arabic: "منديل سفرة", img: "https://m.media-amazon.com/images/I/81JHG2RKJiL._AC_SX679_.jpg" },
  { id: 13, category: " أدوات المطبخ", german: "der Topf", plural: "die Töpfe", arabic: "حلة / قدر", img: "https://cdn.supercommerce.io/zahran/uploads/G6%20Armatal%20Stewpot-1699349199.jpg" },
  { id: 14, category: " أدوات المطبخ", german: "der Schnellkochtopf", plural: "die Schnellkochtöpfe", arabic: "حلة ضغط (بريستو)", img: "https://m.media-amazon.com/images/I/610Ny1DrCSL._AC_SX679_.jpg" },
  { id: 15, category: " أدوات المطبخ", german: "die Pfanne", plural: "die Pfannen", arabic: "طاسة / مقلاة", img: "https://cdn.supercommerce.io/zahran/uploads/1-1699794097.jpg" },
  { id: 16, category: " أدوات المطبخ", german: "das Schneidebrett", plural: "die Schneidebretter", arabic: "لوح تقطيع", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/23/565094/1.jpg?9485" },
  { id: 17, category: " أدوات المطبخ", german: "der Kochlöffel", plural: "die Kochlöffel", arabic: "ملعقة طهي خشبية", img: "https://img.joomcdn.net/c29473023a6a4a299c8e8600eb2f734099c1b2a7_1024_1024.jpeg" },
  { id: 18, category: " أدوات المطبخ", german: "die Schöpfkelle", plural: "die Schöpfkellen", arabic: "مغرفة شوربة", img: "https://img.joomcdn.net/6c79f275b2d1edc83388fd7d6824eef8881373ad_original.jpeg" },
  { id: 19, category: " أدوات المطبخ", german: "die Zange", plural: "die Zangen", arabic: "ملقاط طعام", img: "https://image.made-in-china.com/203f0j00hCJVrlqcwebw/Food-Tongs-Stainless-Steel-Food-Tongs-for-Restaurant.webp" },
  { id: 20, category: " أدوات المطبخ", german: "das Sieb", plural: "die Siebe", arabic: "مصفاة", img: "https://www.ikea.com/eg/ar/images/products/idealisk-strainer-stainless-steel__0713138_pe729278_s5.jpg?f=xl" },
  { id: 21, category: " أدوات المطبخ", german: "die Reibe", plural: "die Reiben", arabic: "مبشرة", img: "https://evaleltorkey.com/wp-content/uploads/2022/12/%D9%85%D8%A8%D8%B4%D8%B1%D9%87-%D9%85%D8%B1%D8%A8%D8%B9%D9%87-%D8%A7%D8%B3%D8%AA%D8%A7%D9%86%D9%84%D8%B3.png" },
  { id: 22, category: " أدوات المطبخ", german: "der Schäler", plural: "die Schäler", arabic: "قشارة خضار", img: "https://alswaiket.com/image/cache/catalog/products/16131/4892889302148-1-1600x1600.jpg" },
  { id: 23, category: " أدوات المطبخ", german: "der Dosenöffner", plural: "die Dosenöffner", arabic: "فتاحة معلبات", img: "https://cdn.almorshedy.store/file/mor-catalog/products/1373013300147/1373013300147-1-final-20260725_original.jpg" },
  { id: 24, category: " أدوات المطبخ", german: "das Nudelholz", plural: "die Nudelhölzer", arabic: "نشابة فرد العجين", img: "https://eg.jumia.is/45mhg3cXO4lwmIslKcuRpOaykjQ=/fit-in/500x500/filters:fill(white)/product/08/90425/1.jpg?6323" },
  { id: 25, category: " أدوات المطبخ", german: "der Schneebesen", plural: "die Schneebesen", arabic: "مضرب بيض يدوي", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/34/1009331/1.jpg?0821" },
  { id: 26, category: " أدوات المطبخ", german: "die Kanne", plural: "die Kannen", arabic: "إبريق / براد", img: "https://www.palmirafood.com/wp-content/uploads/2020/03/teapot-1.jpg" },
  { id: 27, category: " أدوات المطبخ", german: "die Backform", plural: "die Backformen", arabic: "قالب كيك / صينية خبز", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/32/6968431/1.jpg?4642" },
  { id: 28, category: " أدوات المطبخ", german: "der Pinsel", plural: "die Pinsel", arabic: "فرشاة دهن المعجنات", img: "https://images-na.ssl-images-amazon.com/images/I/31LPjEwUhRL._SL500_._AC_SL500_.jpg" },
  { id: 29, category: " أدوات المطبخ", german: "die Knoblauchpresse", plural: "die Knoblauchpressen", arabic: "هراسة ثوم", img: "https://homesegy.com/cdn/shop/files/FB_IMG_1718892976910.jpg?v=1718890944&width=600" },
  { id: 30, category: " أدوات المطبخ", german: "der Mörser", plural: "die Mörser", arabic: "هون / مدق التوابل", img: "https://f.nooncdn.com/p/pzsku/Z4C6590B2A139FF865773Z/45/_/1781776600/367a70a1-dcb0-413b-9063-1878131d07cd.jpg?width=1200" },
  { id: 31, category: " أدوات المطبخ", german: "die Küchenschere", plural: "die Küchenscheren", arabic: "مقص مطبخ", img: "https://image.made-in-china.com/2f0j00GCDVzEodvLYp/Multi-Purpose-Stainless-Steel-Kitchen-Scissors-Heavy-Duty-Cooking-Cutting-Tool-Mi24579.jpg" },
  { id: 32, category: " أدوات المطبخ", german: "der Korkenzieher", plural: "die Korkenzieher", arabic: "فتاحة زجاجات", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/24/7014331/1.jpg?5223" },
  { id: 33, category: " أدوات المطبخ", german: "der Wetzstahl", plural: "die Wetzstähle", arabic: "مسنّ السكاكين", img: "https://m.media-amazon.com/images/I/71kwBzBlyEL._AC_SX679_.jpg" },
  { id: 34, category: " أدوات المطبخ", german: "der Messbecher", plural: "die Messbecher", arabic: "كوب معياري (مكيال)", img: "https://z.nooncdn.com/products/tr:n-t_400/pzsku/Z00A0196DFB5FC49BD10CZ/45/_/1738076676/91fe127f-df76-4740-9d1c-8e82c9190bfc.jpg" },
  { id: 35, category: " أدوات المطبخ", german: "der Trichter", plural: "die Trichter", arabic: "قمع تعبئة", img: "https://image.made-in-china.com/2f0j00VykhYSErCqob/64-Oz-Liquid-Handling-Plastic-Transmission-Funnel-PP-Economy-Utility-Funnel.webp" },
  { id: 36, category: " أدوات المطبخ", german: "der Teigschaber", plural: "die Teigschaber", arabic: "اسباتيولا / مقشطة عجين", img: "https://image.made-in-china.com/2f0j00FSzVHpygEPud/MSN-Putty-Knife-Household-Decoration-Tools-Stainless-Carbon-Steel-Wooden-Handle-Wall-Scraper.webp" },
  { id: 37, category: " أدوات المطبخ", german: "der Pfannenwender", plural: "die Pfannenwender", arabic: "ملعقة تقليب (سباتولة طهي)", img: "https://m.media-amazon.com/images/I/31dR1MRIHWL._AC_.jpg" },
  { id: 38, category: " أدوات المطبخ", german: "die Geflügelschere", plural: "die Geflügelscheren", arabic: "مقص تقطيع الدجاج", img: "https://www.raneen.com/media/catalog/product/2/7/271a3519_zhyqdq1jyuzcrwt9.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 39, category: " أدوات المطبخ", german: "das Teesieb", plural: "die Teesiebe", arabic: "مصفاة شاي صغيرة", img: "https://m.media-amazon.com/images/I/715+3hDxgOL._AC_SX679_.jpg" },
  { id: 40, category: " أدوات المطبخ", german: "der Eiswürfelbehälter", plural: "die Eiswürfelbehälter", arabic: "صينية / قالب ثلج", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/21/1920431/1.jpg?9236" },
  { id: 126, category: " أدوات المطبخ", german: "der Apfelstecher", plural: "die Apfelstecher", arabic: "أداة تفريغ قلب التفاح", img: "https://thegadgetshop.sk/files/de5fcc51f53d3c58383a94bddd52e6d5/product_images/2023-01-03/f0d413da5af201106fbdf5fdbd17441402e4dbf355d39ef951c84813e8060ec1.jpg" },
  { id: 127, category: " أدوات المطبخ", german: "die Kasserolle", plural: "die Kasserollen", arabic: "كاسرول / حلة صغيرة ذات يد", img: "https://cdn.salla.sa/GNQxE/2e450abf-a19b-4319-a578-e933120aedec-1000x1000-iMkxC0upc1POBvWBLA1aiGuh7tKyGbPfIV8OScLk.jpg" },
  { id: 128, category: " أدوات المطبخ", german: "der Fleischklopfer", plural: "die Fleischklopfer", arabic: "مطرقة دق اللحم", img: "https://img.joomcdn.net/51065ea69de463f8a0e655755c7f2f694ee2362b_original.jpeg" },
  { id: 129, category: " أدوات المطبخ", german: "die Schüssel aus Edelstahl", plural: "die Schüsseln", arabic: "سلطانية ستانلس ستيل", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/28/8755431/1.jpg?1481" },
  { id: 130, category: " أدوات المطبخ", german: "der Messlöffel", plural: "die Messlöffel", arabic: "ملعقة قياس معيارية", img: "https://coffeetown.store/wp-content/uploads/2024/06/b312139a-e58b-421e-a87a-61895825fc8c.jpeg" },

  // --- أجهزة المطبخ (Küchengeräte) ---
  { id: 41, category: " أجهزة المطبخ", german: "der Herd", plural: "die Herde", arabic: "بوتاجاز / موقد", img: "https://alharaminstore.com/wp-content/uploads/2024/09/e977e3f4f4e0_vlbx3egcg8es0bua.webp" },
  { id: 42, category: " أجهزة المطبخ", german: "der Ofen", plural: "die Öfen", arabic: "فرن", img: "https://www.lg.com/content/dam/channel/wcms/eg_ar/images/cooking-appliances/wsed7613s_bstzeec_efeg_eg_ar_c/gallery/large03.jpg" },
  { id: 43, category: " أجهزة المطبخ", german: "die Mikrowelle", plural: "die Mikrowellen", arabic: "ميكروويف", img: "https://cdn-img.oraimo.com/CI/product/2025/10/16/oraimo-Microwave-Oven-InfiWave-Lite-OMO-521A-0.png" },
  { id: 44, category: " أجهزة المطبخ", german: "der Kühlschrank", plural: "die Kühlschränke", arabic: "ثلاجة", img: "https://www.lg.com/content/dam/channel/wcms/eg_ar/images/refrigerators/gc-x257cqew/DZ-01.jpg/jcr:content/renditions/thum-1600x1062.jpeg?w=800" },
  { id: 45, category: " أجهزة المطبخ", german: "der Gefrierschrank", plural: "die Gefrierschränke", arabic: "ديب فريزر / مجمد", img: "https://electrostar.com.eg/wp-content/uploads/2026/02/2-5.webp" },
  { id: 46, category: " أجهزة المطبخ", german: "die Spülmaschine", plural: "die Spülmaschinen", arabic: "غسالة أطباق", img: "https://prod-fastly.rayashop.com/media/catalog/product/cache/4e49ac3a70c0b98a165f3fa6633ffee1/a/9/a9clw4q_kbmz4vmms3k0tg2y_mdf1y0ahnaqoyjej_1.jpeg?format" },
  { id: 47, category: " أجهزة المطبخ", german: "die Dunstabzugshaube", plural: "die Dunstabzugshauben", arabic: "شفاط المطبخ", img: "https://alharaminstore.com/wp-content/uploads/2024/09/16-3.jpg" },
  { id: 48, category: " أجهزة المطبخ", german: "der Wasserkocher", plural: "die Wasserkocher", arabic: "غلاية مياه (كاتيل)", img: "https://alharaminstore.com/wp-content/uploads/2024/09/WhatsApp-Image-2026-01-19-at-8.02.20-PM.jpeg" },
  { id: 49, category: " أجهزة المطبخ", german: "der Mixer", plural: "die Mixer", arabic: "خلاط كهربائي", img: "https://elghazawy.b-cdn.net/182077/SBL101R-Black-copy.webp" },
  { id: 50, category: " أجهزة المطبخ", german: "der Stabmixer", plural: "die Stabmixer", arabic: "هاند بلندر (خلاط يدوي)", img: "https://be.fresh.com.eg/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/f/r/fresh_hand_blender_hp-600_black.jpg" },
  { id: 51, category: " أجهزة المطبخ", german: "die Küchenmaschine", plural: "die Küchenmaschinen", arabic: "عجانة / محضر طعام (كبة)", img: "https://image.made-in-china.com/2f0j00ekEgocWRvHba/Blender-and-Meat-Grinder-Kneading-Machine-Egg-Beater.webp" },
  { id: 52, category: " أجهزة المطبخ", german: "der Toaster", plural: "die Toaster", arabic: "محمصة خبز (توستر)", img: "https://images-na.ssl-images-amazon.com/images/I/41necSTmmDL._SL500_._AC_SL500_.jpg" },
  { id: 53, category: " أجهزة المطبخ", german: "die Kaffeemaschine", plural: "die Kaffeemaschinen", arabic: "ماكينة قهوة", img: "https://elghazawy.b-cdn.net/188852/DCP-Espresso-Coffee-Maker--850-Watt--Silver--KA30927.webp" },
  { id: 160, category: " أجهزة المطبخ", german: "die Kaffeemühle", plural: "die Kaffeemühlen", arabic: "مطحنة قهوة", img: "https://cdn.salla.sa/QgNwv/bd72a9f6-e476-4fda-a447-a2c6bf6830f6-729.92700729927x1000-APQDm8nGbhXcBadhgcbVv8VjQ8sNRfNSh2BkgHQR.png" },
  { id: 54, category: " أجهزة المطبخ", german: "die Heißluftfritteuse", plural: "die Heißluftfritteusen", arabic: "قلاية هوائية (إير فراير)", img: "https://m.media-amazon.com/images/I/514lJXtOPXL.jpg" },
  { id: 55, category: " أجهزة المطبخ", german: "der Entsafter", plural: "die Entsafter", arabic: "عصارة فواكه", img: "https://m.media-amazon.com/images/I/51DbJfV2JzL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 56, category: " أجهزة المطبخ", german: "der Grill", plural: "die Grills", arabic: "شواية كهربائية", img: "https://eliraqi.com.eg/images/thumbs/0026006_zada-electrical-grill-2200-watt-black-zg-200_600.jpeg" },
  { id: 57, category: " أجهزة المطبخ", german: "die Küchenwaage", plural: "die Küchenwaagen", arabic: "ميزان مطبخ رقمي", img: "https://www.cattallog.com/wp-content/uploads/%D9%85%D9%8A%D8%B2%D8%A7%D9%86-%D9%85%D8%B7%D8%A8%D8%AE.jpg" },
  { id: 58, category: " أجهزة المطبخ", german: "das Fleischthermometer", plural: "die Fleischthermometer", arabic: "ميزان حرارة اللحوم", img: "https://images-na.ssl-images-amazon.com/images/I/31cJRnhT6tL._SL500_._AC_SL500_.jpg" },
  { id: 59, category: " أجهزة المطبخ", german: "das Handrührgerät", plural: "die Handrührgeräte", arabic: "مضرب بيض كهربائي", img: "https://menashopeg.com/wp-content/uploads/2024/05/HM500-BK.webp" },
  { id: 60, category: " أجهزة المطبخ", german: "der Reiskocher", plural: "die Reiskocher", arabic: "حلة طهي الأرز الكهربائية", img: "https://aghezty.com/uploads/item1721300780.webp" },
  { id: 61, category: " أجهزة المطبخ", german: "der Sandwichmaker", plural: "die Sandwichmaker", arabic: "صانعة الساندويتشات", img: "https://m.media-amazon.com/images/I/61juF3RsvTL._AC_SX300_SY300_QL70_ML2_.jpg" },
  { id: 62, category: " أجهزة المطبخ", german: "der Fleischwolf", plural: "die Fleischwölfe", arabic: "مفرمة لحوم", img: "https://m.media-amazon.com/images/I/71BGXXRs65L._AC_SX679_.jpg" },
  { id: 85, category: " أجهزة المطبخ", german: "der Eierkocher", plural: "die Eierkocher", arabic: "سلاّقة البيض الكهربائية", img: "https://cdn.salla.sa/rEzNX/oIuGGsIqoSHkpIUjDaCLcfkQaTUHcQ6dWH2g5Mck.jpg" },
  { id: 86, category: " أجهزة المطبخ", german: "der Standmixer", plural: "die Standmixer", arabic: "خلاط الكوكتيل الدورقي", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQGzWtUBBZNbb69_bt5f6gd1Tb7lXWGT97O3F0qAm77Q&s=10" },
  { id: 87, category: " أجهزة المطبخ", german: "der Spülmaschinentab", plural: "die Spülmaschinentabs", arabic: "قرص غسالة الأطباق", img: "https://media3.bosch-home.com/Images/3200x/18175629_Tabs_Stage_2400x930.webp" },
  { id: 88, category: " أجهزة المطبخ", german: "der Mückenvernichter", plural: "die Mückenvernichter", arabic: "صاعق الحشرات الكهربائي", img: "https://www.m5-baghdad.uk/wp-content/uploads/2023/12/EA25988F-3AE5-480E-9712-992D9627E1C3-scaled.jpeg" },
  { id: 131, category: " أجهزة المطبخ", german: "der Stabstaubsauger", plural: "die Stabstaubsauger", arabic: "مكنسة المطبخ اللاسلكية", img: "https://z.nooncdn.com/products/tr:n-t_400/pzsku/Z77C82177A177E544776DZ/45/_/1776216709/4f561f73-9351-442d-bb99-51c105ef4b53.jpg" },
  { id: 132, category: " أجهزة المطبخ", german: "der Milchaufschäumer", plural: "die Milchaufschäumer", arabic: "صانع رغوة الحليب", img: "https://cdn.salla.sa/gdVXE/aJYFm3AWFbQQnItPh93DfcbGY2vzZa7l8LpZB7ib.jpg" },
  { id: 133, category: " أجهزة المطبخ", german: "die Zitruspresse elektrisch", plural: "die Zitruspressen", arabic: "عصارة حمضيات كهربائية", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2cdbkXvip3pMZJcX_M2WexK2VP_nO9POZy2hx7E7cFGNYZbZd-nF9frLr&s=10" },
  { id: 134, category: " أجهزة المطبخ", german: "der Tischgrill", plural: "die Tischgrills", arabic: "شواية طاولة كهربائية", img: "https://ewvyeqxhgqzqkyawobgv.supabase.co/storage/v1/object/public/media/2021/06/Barbecue-Electrique-Sur-Pieds-Ou-De-Table-2en1-2000W-Techwood-TBQ-836P.webp" },
  { id: 135, category: " أجهزة المطبخ", german: "der Standventilator", plural: "die Standventilatoren", arabic: "مروحة المطبخ", img: "https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/68/4246431/2.jpg?7267" },

  // // --- التوابل ومستلزمات النكهة (Gewürze & Aromen) ---
  // { id: 170, category: " التوابل ومستلزمات النكهة", german: "das Salz", plural: "die Salze", arabic: "ملح", img: "https://upload.wikimedia.org/wikipedia/commons/7/78/Salt_shaker_on_white_background.jpg?utm_source=ar.wikipedia.org&utm_campaign=index&utm_content=original" },
  // { id: 171, category: " التوابل ومستلزمات النكهة", german: "der Pfeffer", plural: "die Pfeffer", arabic: "فلفل أسود", img: "https://m.media-amazon.com/images/I/61RUKXRkYFL._AC_SX300_SY300_QL70_ML2_.jpg" },
  // { id: 172, category: " التوابل ومستلزمات النكهة", german: "die Gewürze", plural: "die Gewürze", arabic: "توابل / بهارات متنوعة", img: "https://cdn.salla.sa/EjdZB/9643e578-47d8-4151-9b82-2e7e9055bf65-1000x606.4453125-fwu9PKbywTlBiWixdxu6aFXM5iouvAdBgieP8J7U.png" },
  // { id: 173, category: " التوابل ومستلزمات النكهة", german: "der Zucker", plural: "die Zucker", arabic: "سكر", img: "https://assets.wuiltstore.com/clxa5tzlo0xov01gi40bl6bo9_kinder-2552-Sugar-final-header.jpg" },
  // { id: 174, category: " التوابل ومستلزمات النكهة", german: "der Gewürzmühle", plural: "die Gewürzmühlen", arabic: "مطحنة توابل وملح", img: "https://m.media-amazon.com/images/I/71qJDseO5sL._AC_SX679_.jpg" },
  // { id: 175, category: " التوابل ومستلزمات النكهة", german: "die Kräuter", plural: "die Kräuter", arabic: "أعشاب طازجة / مجففة", img: "https://yummy.awicdn.com/site-images/sites/default/files/prod/article/b/f/769740/b6d83c045c3bc90a29d00db9e22f3fb57d6503e8-220825065031.jpg?preset=v3.0_970XDYN&rnd=12344&save-png=1" },
  // { id: 176, category: " التوابل ومستلزمات النكهة", german: "der Zimt", plural: "die Zimte", arabic: "قرفة", img: "https://alhabeebmarket.com/storage/product/48175/16496.webp" },
  // { id: 177, category: " التوابل ومستلزمات النكهة", german: "der Kümmel", plural: "die Kümmel", arabic: "كمون / كرويا", img: "https://benselemanmarket.com/wp-content/uploads/2025/02/10337-1.webp" },
  // { id: 178, category: " التوابل ومستلزمات النكهة", german: "der Koriander", plural: "die Koriander", arabic: "كزبرة مطحونة", img: "https://www.elsupplier.com/_next/image?url=https%3A%2F%2Fportal.elsupplier.com%2Fbackend%2Fpublic%2Fstorage%2Fproducts%2F%D9%83%D8%B2%D8%A8%D8%B1941817120.jpg&w=640&q=50" },
  // { id: 179, category: " التوابل ومستلزمات النكهة", german: "die Nelke", plural: "die Nelken", arabic: "قرنفل", img: "https://alhabeebmarket.com/storage/product/47728/2895.webp" },
  // { id: 180, category: " التوابل ومستلزمات النكهة", german: "der Chili", plural: "die Chilis", arabic: "فلفل حار / شطة", img: "https://cdn.salla.sa/eDgEv/pdooppJ2OtFV3KZ4apJ1pnisjFLA85o6e1r6EutS.png" },
  // { id: 181, category: " التوابل ومستلزمات النكهة", german: "der Ingwer", plural: "die Ingwer", arabic: "زنجبيل", img: "https://kumquaty.com/public/uploads/all/R9wb7SnKBdhMSmp43JkAkRjvMcreSVeb68oUKqhf.jpg" },
  // { id: 182, category: " التوابل ومستلزمات النكهة", german: "der Kurkuma", plural: "die Kurkumas", arabic: "كركم", img: "https://healthyshopegypt.com/wp-content/uploads/2026/01/1720503323temp5228570808093946455.jpg" },
  // { id: 183, category: " التوابل ومستلزمات النكهة", german: "das Paprikapulver", plural: "die Paprikapulver", arabic: "بابريكا / فلفل احمر حلو", img: "https://alhabeebmarket.com/storage/product/47783/9330.webp" },
  // { id: 184, category: " التوابل ومستلزمات النكهة", german: "das Lorbeerblatt", plural: "die Lorbeerblätter", arabic: "ورق لورا / ورق غار", img: "https://cdn.mafrservices.com/sys-master-root/ha0/h72/13271286874142/389717_main.jpg" },

  // --- مستلزمات وأثاث المطبخ (Küchenmöbel & Zubehör) ---
  { id: 63, category: " مستلزمات وأثاث المطبخ", german: "die Spüle", plural: "die Spülen", arabic: "حوض المطبخ", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/97/399322/1.jpg?8804" },
  { id: 166, category: " مستلزمات وأثاث المطبخ", german: "der Wasserhahn", plural: "die Wasserhähne", arabic: "حنفية / صنبور المياه", img: "https://elsamr.com/cdn/shop/files/rn-image_picker_lib_temp_2ba24570-b8e2-4ec5-bd17-5e7ae913bce7.png?v=1792687595" },
  { id: 64, category: " مستلزمات وأثاث المطبخ", german: "der Tisch", plural: "die Tische", arabic: "ترابيزة / طاولة", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/49/1691531/1.jpg?6734" },
  { id: 65, category: " مستلزمات وأثاث المطبخ", german: "der Stuhl", plural: "die Stühle", arabic: "كرسي", img: "https://www.ikea.com/eg/en/images/products/grejsimojs-cover-for-childrens-chair-faux-fur-pink__1430959_pe982192_s5.jpg?f=xl" },
  { id: 66, category: " مستلزمات وأثاث المطبخ", german: "der Küchenschrank", plural: "die Küchenschränke", arabic: "دولاب المطبخ", img: "8.jpg" },
  { id: 67, category: " مستلزمات وأثاث المطبخ", german: "die Vorratsdose", plural: "die Vorratsdosen", arabic: "برطمان / علبة حفظ طعام", img: "https://www.ikea.com/eg/ar/images/products/guldfisk-spice-jar-clear-glass-stainless-steel__1196299_pe902878_s5.jpg?f=xl" },
  { id: 68, category: " مستلزمات وأثاث المطبخ", german: "das Abtropfgestell", plural: "die Abtropfgestelle", arabic: "حامل تجفيف الأطباق", img: "https://images-na.ssl-images-amazon.com/images/I/415jpP1Al8L._SL500_._AC_SL500_.jpg" },
  { id: 69, category: " مستلزمات وأثاث المطبخ", german: "der Mülleimer", plural: "die Mülleimer", arabic: "سلة مهملات المطبخ", img: "9.jpg" },
  { id: 70, category: " مستلزمات وأثاث المطبخ", german: "der Müllbeutel", plural: "die Müllbeutel", arabic: "كيس زبالة / كيس قمامة", img: "https://m.media-amazon.com/images/I/51AgwDCwZOL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 71, category: " مستلزمات وأثاث المطبخ", german: "die Plastiktüte", plural: "die Plastiktüten", arabic: "كيس نظيف / كيس بلاستيك", img: "https://png.pngtree.com/png-clipart/20191121/original/pngtree-plastic-hanger-pocket-bag-vector-transparent-hang-bag-wrap-empty-product-png-image_5139221.jpg" },
  { id: 72, category: " مستلزمات وأثاث المطبخ", german: "der Gefrierbeutel", plural: "die Gefrierbeutel", arabic: "كيس حفظ / تفريز الطعام", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRI4RmQ6s_BKCaAN4OogmMJLSsWwtCiMz2RGeyTyzStw&s=10" },
  { id: 73, category: " مستلزمات وأثاث المطبخ", german: "die Alufolie", plural: "die Alufolien", arabic: "ورق قصدير / ألومنيوم", img: "https://grbanipack.com/wp-content/uploads/2026/06/%D8%B1%D9%88%D9%84-%D8%A7%D9%84%D9%85%D9%86%D9%8A%D9%88%D9%85-%D9%82%D8%B5%D8%AF%D9%8A%D8%B1-30-%D9%85%D8%AA%D8%B1.webp" },
  { id: 74, category: " مستلزمات وأثاث المطبخ", german: "die Frischhaltefolie", plural: "die Frischhaltefolien", arabic: "بلاستيك تغليف الطعام (استرتش)", img: "https://stretch-packaging-factories.com/wp-content/uploads/2024/01/food2.jpg" },
  { id: 75, category: " مستلزمات وأثاث المطبخ", german: "das Backpapier", plural: "die Backpapiere", arabic: "ورق زبدة للخبز", img: "https://arkankuw.com/wp-content/uploads/2026/01/61-iJFFxAxL._AC_SL1500_.jpg" },
  { id: 76, category: " مستلزمات وأثاث المطبخ", german: "die Küchenrolle", plural: "die Küchenrollen", arabic: "بكرة مناديل مطبخ", img: "https://bassanttissue.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-22-at-9.55.53-AM-1.jpeg" },
  { id: 77, category: " مستلزمات وأثاث المطبخ", german: "der Küchenrollenhalter", plural: "die Küchenrollenhalter", arabic: "حامل بكرة مناديل المطبخ", img: "https://z.nooncdn.com/products/tr:n-t_400/pzsku/ZD47BA756CBC6598CC57BZ/45/_/1692167530/74b816bc-e8a7-421e-8a4d-f5718245b0b7.jpg" },
  { id: 78, category: " مستلزمات وأثاث المطبخ", german: "der Brotkasten", plural: "die Brotkästen", arabic: "علبة حفظ الخبز", img: "https://m.media-amazon.com/images/I/811b5VCQPPL._AC_SY300_SX300_QL70_ML2_.jpg" },
  { id: 79, category: " مستلزمات وأثاث المطبخ", german: "das Geschirrtuch", plural: "die Geschirrtücher", arabic: "فوطة مطبخ / تجفيف", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/97/030381/1.jpg?2824" },
  { id: 80, category: " مستلزمات وأثاث المطبخ", german: "der Topflappen", plural: "die Topflappen", arabic: "مساكة حلل ساخنة", img: "https://alahramcookware.com/media/71.0848.webp" },
  { id: 81, category: " مستلزمات وأثاث المطبخ", german: "die Schürze", plural: "die Schürzen", arabic: "مريلة مطبخ", img: "https://amazingegp.com/cdn/shop/products/41-uAQ7czBL._AC.jpg?v=1662290561" },
  { id: 82, category: " مستلزمات وأثاث المطبخ", german: "der Küchenschwamm", plural: "die Küchenschwämme", arabic: "اسفنجة المطبخ", img: "https://www.raneen.com/media/catalog/product/1/_/1_20__158_2.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
  { id: 83, category: " مستلزمات وأثاث المطبخ", german: "das Spülmittel", plural: null, arabic: "سائل غسيل الأطباق", img: "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/08/556422/1.jpg?3870" },
  { id: 84, category: " مستلزمات وأثاث المطبخ", german: "der Haushaltshandschuh", plural: "die Haushaltshandschuhe", arabic: "قفازات التنظيف", img: "https://image.made-in-china.com/2f0j00jGtUdHwILmqB/cleaning-Gloves-Kitchen-Latex-Household-Gloves.webp" }
];

export default function KitchenToolsPage() {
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

  const filteredTools = kitchenToolsData.filter((item) => {
    return (
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.plural && item.plural.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm)
    );
  });

  const categories = [
    { key: "utensils", name: " أدوات المطبخ", title: " أدوات المطبخ" },
    { key: "appliances", name: " أجهزة المطبخ", title: " أجهزة المطبخ" },
    // { key: "spices", name: " التوابل ومستلزمات النكهة", title: " التوابل ومستلزمات النكهة" },
    { key: "furniture", name: " مستلزمات وأثاث المطبخ", title: " مستلزمات وأثاث المطبخ" }
  ];

  const scrollToSection = (catName) => {
    const element = document.getElementById(`section-${catName}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
          margin-bottom: 10px;
          color: inherit;
          direction: rtl;
        }

        .header-banner {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 20px;
          text-align: center;
        }

        .banner-img-wrapper {
          width: 100%;
          max-width: 450px;
          // height: 310px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 6px 15px rgba(0,0,0,0.15);
          margin-bottom: 12px;
          background-color: #f0f0f0;
        }

        .banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .glowing-text {
          font-size: 1.15rem;
          font-weight: 900;
          direction: rtl;
          color: #ff758c;
          text-shadow: 0 0 10px rgba(255, 117, 140, 0.6),
                       0 0 20px rgba(255, 117, 140, 0.4),
                       0 0 30px rgba(255, 117, 140, 0.2);
          animation: glowPulse 2s infinite alternate;
        }

        @keyframes glowPulse {
          0% {
            color: #ff758c;
            text-shadow: 0 0 8px rgba(255, 117, 140, 0.5), 0 0 15px rgba(255, 117, 140, 0.3);
          }
          100% {
            color: #00f2fe;
            text-shadow: 0 0 15px rgba(0, 242, 254, 0.8), 0 0 25px rgba(0, 242, 254, 0.5);
          }
        }

        .quick-nav-bar {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }

        .nav-btn {
          padding: 6px 14px;
          border-radius: 20px;
          border: 1.5px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-btn:hover {
          background: currentColor;
          color: #fff;
          transform: translateY(-2px);
        }

        .section-title {
          font-size: 1.2rem;
          font-weight: 800;
          margin: 30px 0 12px 0;
          padding-bottom: 6px;
          border-bottom: 2px solid currentColor;
          direction: rtl;
          text-align: center;
          color: inherit;
          scroll-margin-top: 20px;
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
          margin-bottom: 20px;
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
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          width: 100%;
          direction: ltr;
          align-items: stretch;
          margin-bottom: 25px;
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
      `}</style>

      <div className="page-container">
        <h1 className="page-title">أدوات المطبخ (Küchengeräte & Geschirr)</h1>

        <div className="header-banner">
          <div className="banner-img-wrapper">
            <img
              src="https://png.pngtree.com/png-vector/20240510/ourlarge/pngtree-cute-cartoon-queen-stock-photo-png-image_12381691.png"
              alt="Kitchen Banner"
              className="banner-img"
            />
          </div>
          <div className="glowing-text">
           مطبخ الاميره الملكه البنوته ست البيت
           <h5>شكرا لكل بنت و لكل ام
            <br/>
            بتتعب فى المطبخ عشان خاطر تسعد اللى حوليها
            <br/>
            كل الدعم يا قمر ❤️
           </h5>
          </div>
        </div>

        <div className="quick-nav-bar" dir="rtl">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => scrollToSection(cat.name)}
              className="nav-btn"
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="ابحث عن أدوات، أجهزة، توابل، حنفية..."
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

        {categories.map((cat) => {
          const itemsInCategory = filteredTools.filter(item => item.category === cat.name);
          if (itemsInCategory.length === 0) return null;

          return (
            <div key={cat.key} id={`section-${cat.name}`}>
              <h2 className="section-title">{cat.title}</h2>
              <div className="cards-grid">
                {itemsInCategory.map((item) => {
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
          );
        })}
      </div>
    </div>
  );
}