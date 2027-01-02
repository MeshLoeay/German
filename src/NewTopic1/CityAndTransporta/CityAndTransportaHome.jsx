import React from 'react';
import { Link } from 'react-router-dom';

export default function HausHome() {
  const topicGroups = [
    // مجموعة المنزل لوحدها
    [
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaAf3al",
        label: "أفعال الحركه و التنقل و السفر",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMadena",
        label: "المدينه و الاماكن",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMabany",
        label: "المبانى",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMwasalat",
        label: "وسائل المواصلات",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMror",
        label: "الاتجاهات و المرور",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransporta7orof",
        label: "حروف الجر و ظروف المكان",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaKarat",
        label: "القارات و الدول",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaTabe3a",
        label: "الطبيعه و الجغرافيا",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaWe7dat",
        label: "وحدات المسافه و الموقع",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaWasf",
        label: "جمل - المدينه و وصف الطريق",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMataar",
        label: "جمل - فى المطار",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMetro",
        label: "جمل - المواصلات و القطار و المترو",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransporta7agz",
        label: "جمل - الحجز و التذاكر و الاسعار",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMaschkelaa",
        label: "المشكلات و التاخر و الالغاء و القياده و المرور",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaQuestion",
        label: "أسئله - عن الاماكن و المواصلات",
      },
      {
        to: "/NewTopic1/CityAndTransporta/CityAndTransportaMo7adsaa",
        label: "محادثه - عن الاماكن و المواصلات",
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
                    padding: '14px 0',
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