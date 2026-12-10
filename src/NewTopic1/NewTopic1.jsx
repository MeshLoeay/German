import React from 'react';
import { Link } from 'react-router-dom';

export default function AllTopic() {
  const topics = [
    {
      to: "/NewTopic1/Haus",
      label: "المنزل و السكن ومستلزماته : كلمات - جمل",
    },
    {
      to: "/NewTopic1/HausQuestion",
      label: "أسئله على المنزل",
    },
    {
      to: "/NewTopic1/Family",
      label: "العائله و الاشخاص",
    },
    {
      to: "/NewTopic1/FamilyQuestion",
      label: "أسئله على العائله",
    },
    // تقدر تضيف باقي الزراير هنا وهتتلون وتتقسم تلقائياً كل اتنين
  ];

  // ألوان متناسقة مع Dark & Light Mode لكل زوج من الزراير
  const pairThemes = [
    {
      bg: 'rgba(255, 0, 0, 0.3)',     // سماوي
      border: '1px solid rgba(56, 189, 248, 0.5)',
    },
    {
      bg: 'rgba(34, 197, 94, 0.3)',      // أخضر
      border: '1px solid rgba(34, 197, 94, 0.5)',
    },
    {
      bg: 'rgba(236, 72, 153, 0.15)',     // وردي
      border: '1px solid rgba(236, 72, 153, 0.5)',
    },
    {
      bg: 'rgba(249, 115, 22, 0.15)',     // برتقالي
      border: '1px solid rgba(249, 115, 22, 0.5)',
    },
    {
      bg: 'rgba(168, 85, 247, 0.15)',     // بنفسجي
      border: '1px solid rgba(168, 85, 247, 0.5)',
    },
    {
      bg: 'rgba(234, 179, 8, 0.15)',      // أصفر ذهبي
      border: '1px solid rgba(234, 179, 8, 0.5)',
    },
  ];

  return (
    <div
      className="quiz-container"
      style={{
        width: '100%',
        maxWidth: '500px',
        margin: '0 auto',
        textAlign: 'center',
        padding: '10px 15px 25px 15px',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="quiz-title-section"
        style={{ marginBottom: '25px', marginTop: '20px' }}
      >
        <h1 style={{ margin: '0 0 5px 0', fontSize: '22px' }}>
          أهم الموضوعات في اللغة الألمانية 🇩🇪
        </h1>
        <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>
          اختر الموضوع الذي تريد مراجعته.
        </p>
      </div>

      <div
        className="main-center-wrapper"
        style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}
      >
        <nav
          className="nav-links-container"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {topics.map((item, idx) => {
            const currentNum = `${idx + 1}`;
            const theme = pairThemes[Math.floor(idx / 2) % pairThemes.length];
            const isEndOfPair = idx % 2 === 1 && idx !== topics.length - 1;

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
                  backgroundColor: theme.bg,
                  color: 'inherit',
                  textDecoration: 'none',
                  borderRadius: '30px 6px',
                  border: theme.border,
                  marginBottom: isEndOfPair ? '22px' : '0px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  fontFamily: "'Cairo', 'Courgette', sans-serif",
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
                    zIndex: 10,
                  }}
                >
                  {currentNum}
                </span>

                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}