import React from 'react';
import { Link } from 'react-router-dom';

export default function Wfragen() {
  const WFrage = [
    // القسم الأول: Wohin
    {
      title: "الى أين Wohin",
      links: [
        // {
        //   to: "/WFragen/WohinIn",
        //   label: "Wohin In",
        //   isSpecial: true,
        //   accentColor: "#38bdf8" // سماوي
        // },
        {
          to: "/WFragen/WohinInDen",
          label: "Wohin InDen",
          isSpecial: true,
          accentColor: "#ec4899" // وردي
        },
        {
          to: "/WFragen/WohinInDie",
          label: "Wohin InDie",
          isSpecial: true,
          accentColor: "#22c55e" // أخضر
        },
        {
          to: "/WFragen/WohinIns",
          label: "Wohin Ins",
          isSpecial: true,
          accentColor: "#f59e0b" // برتقالي ذهبي
        },
        {
          to: "/WFragen/WohinNach",
          label: "Wohin Nach",
          isSpecial: true,
          accentColor: "#a855f7" // بنفسجي
        },
        {
          to: "/WFragen/WohinOufDen",
          label: "Wohin AufDen",
          isSpecial: true,
          accentColor: "#fb7185" // مرجاني
        },
        {
          to: "/WFragen/WohinZu",
          label: "Wohin Zu - Zur - Zum",
          isSpecial: true,
          accentColor: "#2dd4bf" // تركواز
        },
      ]
    },

    // 👇 القسم الثاني الجديد (يمكنك تعديل العنوان والروابط كما تريد)
    // {
    //   title: "Wo أين", // العنوان الجديد للقسم
    //   links: [
    //     {
    //       to: "/WFragen/WoIm",
    //       label: "Wo Im",
    //       isSpecial: true,
    //       accentColor: "#38bdf8" // سماوي
    //     },
    //     {
    //       to: "/WFragen/WoInDer",
    //       label: "Wo InDer",
    //       isSpecial: true,
    //       accentColor: "#f59e0b" // برتقالي ذهبي
    //     },
    //     {
    //       to: "/WFragen/WoAuf",
    //       label: "Wo Auf",
    //       isSpecial: true,
    //       accentColor: "#a855f7" // بنفسجي
    //     },
    //   ]
    // }
  ];

  // دالة تفصل أول كلمة عن باقي النص وتمنع تكرار اللون مع العنصر السابق
  const formatLabel = (text, secondColor, prevColor) => {
    const fallbackPalette = ['#38bdf8', '#ec4899', '#22c55e', '#f59e0b', '#a855f7'];
    let chosenColor = secondColor || fallbackPalette[0];

    if (chosenColor === prevColor) {
      chosenColor = fallbackPalette.find((c) => c !== prevColor) || '#38bdf8';
    }

    const spaceIndex = text.indexOf(' ');
    if (spaceIndex === -1) return { node: text, colorUsed: chosenColor };

    const firstWord = text.slice(0, spaceIndex);
    const restOfText = text.slice(spaceIndex);

    return {
      node: (
        <>
          <span>{firstWord}</span>
          <span style={{ color: chosenColor }}>{restOfText}</span>
        </>
      ),
      colorUsed: chosenColor
    };
  };

  return (
    <div className="quiz-container" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '10px 15px', boxSizing: 'border-box' }}>

      <div className="quiz-title-section" style={{ marginBottom: '20px', marginTop: '30px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '30px' }}>W - Fragen</h1>
        <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>اختر القسم المطلوب للمراجعة والتدريب.</p>
      </div>

      <div className="main-center-wrapper" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {/* تم زيادة المسافة بين الأقسام (gap: 28px) ليكون الفصل بينها أوضح */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {WFrage.map((section, idx) => {
            let lastColor = null;

            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

                <div style={{ fontSize: '25px', fontWeight: 'bold', textAlign: 'center', color: '#38bdf8', borderBottom: '1px solid rgba(56, 189, 248, 0.2)', paddingBottom: '4px' }}>
                  {section.title}
                </div>

                <nav className="nav-links-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {section.links.map((linkItem, linkIdx) => {
                    const { node, colorUsed } = formatLabel(linkItem.label, linkItem.accentColor, lastColor);
                    lastColor = colorUsed;

                    return (
                      <Link
                        key={linkIdx}
                        to={linkItem.to}
                        className="nav-link-item"
                        style={{
                          display: 'block',
                          padding: '12px 18px',
                          backgroundColor: linkItem.isSpecial ? 'rgba(0, 0, 0, 0.18)' : 'rgb(255, 0, 0)',
                          color: 'inherit',
                          textDecoration: 'none',
                          borderRadius: '30px 6px',
                          border: linkItem.isSpecial ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(128, 128, 128, 0.2)',
                          fontWeight: 'bold',
                          textAlign: 'center',
                          transition: 'all 0.3s ease',
                          fontSize: "18px",
                          // marginBottom:"10px"
                        }}
                      >
                        {node}
                      </Link>
                    );
                  })}
                </nav>

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}