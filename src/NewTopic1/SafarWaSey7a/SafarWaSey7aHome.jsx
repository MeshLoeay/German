import React from 'react';
import { Link } from 'react-router-dom';

export default function HausHome() {
  const topicGroups = [
    // مجموعة المنزل لوحدها
    [
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aAf3al",
        label: "أفعال السفر و الرحلات",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7a",
        label: "السفر و المطارات و التذاكر",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aRe7alat",
        label: "السياحه و الرحلات الطبيعيه",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aFanadek",
        label: "الفنادق و الاقامه",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aMata3em",
        label: "المطعم و المقهى و طلب الطعام",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aTaks",
        label: "المناخ و الطقس",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aTasawok",
        label: "التسوق و التذكارات",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aSafar",
        label: "جمل - السفر و الرحلات و الحجز",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aMatar",
        label: "جمل - المطار و الرحلات الجويه",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aFondok",
        label: "جمل - الفندق",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aAamaken",
        label: "جمل - السؤال عن الاماكن",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aAmaknSey7a",
        label: "جمل - الاماكن السياحيه",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aRe7laa",
        label: "جمل - الرحلات و الاجازات و المصايف",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aTayaraan",
        label: "السفر و الطيران و الفنادق و السياحه",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aTaa5eer",
        label: "جمل - التاخير و الالغاء و المشكلات",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aAmaan",
        label: "الامان و الطوارئ فى السفر",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aQuestion",
        label: "أسئله - السفر و السياحه و الفنادق",
      },
      {
        to: "/NewTopic1/SafarWaSey7a/SafarWaSey7aMo7adsaa",
        label: "محادثه - السفر و السياحه و الفنادق",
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