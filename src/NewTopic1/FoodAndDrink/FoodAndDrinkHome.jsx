import React from 'react';
import { Link } from 'react-router-dom';

export default function HausHome() {
  const topicGroups = [
    // مجموعة المنزل لوحدها
    [
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkIm",
        label: "اهم كلمات الطعام",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkAf3aal",
        label: "أفعال الطعام",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkSefat",
        label: "الصفات و حالات الطعام و الطعم",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkHangry",
        label: "الوجبات و الجوع و العطش",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkFruit",
        label: "الفاكهه",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkVegetables",
        label: "الخضراوات",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkMksarat",
        label: "المكسرات و البذور",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkRooz",
        label: "الارز و المكرونه",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkM5bozat",
        label: "الخبز و المخبوزات",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkGbna",
        label: "الالبان و الجبن و انواع البيض",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkL7maa",
        label: "اللحوم و الدواجن و مصنعات اللحوم",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkFish",
        label: "الاسماك و المأكولات البحريه",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkBokoloyat",
        label: "البقوليات و الاعشاب و النكهات",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkZayoot",
        label: "الزيوت و الصلصات و الخل",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrink3sal",
        label: "العسل و المربى و الحلويات",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkMshrobat",
        label: "المشروبات البارده و الساخنه",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkSentences",
        label: "جمل - الطعام و الشراب و الوجبات",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkFruitAndVeg",
        label: "جمل - الفاكهه و الخضراوات و الاطعمه",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkQuestion",
        label: "أسئله - عن الطعام و الشراب",
      },
      {
        to: "/NewTopic1/FoodAndDrink/FoodAndDrinkMo7dsaa",
        label: "محادثه - عن الطعام و الشراب",
      },

    ],
  ];

  return (
    <div className="quiz-container" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '10px 15px 25px 15px', boxSizing: 'border-box' }}>

      <div className="quiz-title-section" style={{ marginBottom: '25px', marginTop: '20px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '22px' }}>أهم الموضوعات في اللغة الألمانية 🇩🇪</h1>
        <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>اختر الموضوع الذي تريد مراجعته.</p>
      </div>

      <div className="main-center-wrapper" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {topicGroups.map((group, groupIdx) => (
          <nav
            key={groupIdx}
            className="nav-links-container"
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px'
            }}
          >
            {group.map((item, idx) => {
              const currentNum = `${idx + 1}`;

              return (
                <Link
                  key={idx}
                  to={item.to}
                  className="nav-link-item"
                  style={{
                    position: 'relative',
                    overflow: 'visible',
                    display: 'block',
                    padding: '14px 18px',
                    // backgroundColor: 'rgba(0, 43, 62, 0.08)',
                    color: 'inherit',
                    textDecoration: 'none',
                    borderRadius: '30px 6px',
                    border: '1px solid rgba(56, 189, 248, 0.5)',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Cairo', 'Courgette', sans-serif"
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '8px',
                      width: '26px',
                      height: '26px',
                      backgroundColor: '#ef4444',
                      color: '#ffffff',
                      fontSize: '17px',
                      fontWeight: 'bold',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                      zIndex: 10
                    }}
                  >
                    {currentNum}
                  </span>

                  {item.label}
                </Link>
              );
            })}
          </nav>
        ))}
      </div>

    </div>
  );
}