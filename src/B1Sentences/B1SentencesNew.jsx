import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

export default function B1SentencesNew() {
  const a1Sections = [
    {
      // title: "الأسئلة والتدريبات الأساسية",
      links: [
        {
          to: "/B1Sentences/B1Da",
          ar: "جمل على",
          en: "Da",
          enColor: "#eeff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Also",
          ar: "جمل على",
          en: "Also",
          enColor: "#ff6600", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Doch",
          ar: "جمل على",
          en: "Doch",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Obwohl",
          ar: "جمل على",
          en: "Obwohl",
          enColor: "#00ff11", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Während",
          ar: "جمل على",
          en: "Während",
          enColor: "#00fff2", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Wegen",
          ar: "جمل على",
          en: "Wegen",
          enColor: "#0015ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Trotz",
          ar: "جمل على",
          en: "Trotz",
          enColor: "#f700ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Nämlich",
          ar: "جمل على",
          en: "Nämlich",
          enColor: "#ff006f", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Sodass",
          ar: "جمل على",
          en: "Sodass",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1AuchWenn",
          ar: "جمل على",
          en: "Auch Wenn",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1ZwarAber",
          ar: "جمل على",
          en: "Zwar ... Aber",
          enColor: "#91ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Jedoch",
          ar: "جمل على",
          en: "Jedoch",
          enColor: "#ff7300", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Dagegen",
          ar: "جمل على",
          en: "Dagegen",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Allerdings",
          ar: "جمل على",
          en: "Allerdings",
          enColor: "#00bbff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1ImGegensatzZu",
          ar: "جمل على",
          en: "Im Gegensatz Zu",
          enColor: "#ff00d9", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Dank",
          ar: "جمل على",
          en: "Dank",
          enColor: "#fffb00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Daher",
          ar: "جمل على",
          en: "Daher",
          enColor: "#37ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Deswegen",
          ar: "جمل على",
          en: "Deswegen",
          enColor: "#00ffd0", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Darum",
          ar: "جمل على",
          en: "Darum",
          enColor: "#0033ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/B1Sentences/B1Aber",
          ar: "جمل على",
          en: "Aber",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },


        // {
        //   to: "/A1/important-words",
        //   ar: "📚 أهم الكلمات والمفردات",
        //   en: "A1",
        //   enColor: "#22c55e",
        //   isSpecial: true
        // }
      ]
    },
    // {
    //   title: "الوحدات الدراسية",
    //   links: [
    //     {
    //       to: "/A1/lektion1",
    //       ar: "الدرس الأول",
    //       en: "Lektion 1",
    //       enColor: "#a855f7",
    //       isSpecial: true
    //     }
    //   ]
    // }
  ];

  const fallbackPalette = ['#38bdf8', '#ec4899', '#22c55e', '#f59e0b', '#a855f7'];

  // دالة تعرض العربي عادي وتلوّن الإنجليزي حسب enColor بدون تكرار نفس اللون ورا بعض
  const formatLinkContent = (linkItem, lastEnColor) => {
    const arText = (linkItem.ar || '').trim();
    const enText = (linkItem.en || '').trim();

    // توافق خلفي لو استخدمت label القديمة
    if (!arText && !enText && linkItem.label) {
      let chosen = linkItem.accentColor || fallbackPalette[0];
      if (chosen === lastEnColor) {
        chosen = fallbackPalette.find((c) => c !== lastEnColor) || '#38bdf8';
      }
      return {
        node: <span style={{ color: chosen }}>{linkItem.label}</span>,
        nextEnColor: chosen
      };
    }

    let chosenEnColor = lastEnColor;
    if (enText) {
      chosenEnColor = linkItem.enColor || fallbackPalette[0];
      if (chosenEnColor === lastEnColor) {
        chosenEnColor = fallbackPalette.find((c) => c !== lastEnColor) || '#38bdf8';
      }
    }

    return {
      node: (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap'
          }}
        >
          {arText && <span>{arText}</span>}
          {enText && (
            <span style={{ color: chosenEnColor, direction: 'ltr' }}>
              {enText}
            </span>
          )}
        </span>
      ),
      nextEnColor: chosenEnColor
    };
  };

  return (
    <div className="quiz-container" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '10px 15px', boxSizing: 'border-box' }}>

      <div className="quiz-title-section" style={{ marginBottom: '20px', marginTop: '30px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '30px' }}>مستوى اللغة الألمانية (B1)</h1>
        <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>اختر القسم المطلوب للمراجعة والتدريب.</p>
      </div>

      <div className="main-center-wrapper" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {a1Sections.map((section, idx) => {
            let lastEnColor = null;

            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

                <div style={{ fontSize: '25px', fontWeight: 'bold', textAlign: 'center', color: '#38bdf8', borderBottom: '1px solid rgba(56, 189, 248, 0.2)', paddingBottom: '4px' }}>
                  {section.title}
                </div>

                <nav className="nav-links-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {section.links.map((linkItem, linkIdx) => {
                    const { node, nextEnColor } = formatLinkContent(linkItem, lastEnColor);
                    lastEnColor = nextEnColor;

                    return (
                      <Link
                        key={linkIdx}
                        to={linkItem.to}
                        className="nav-link-item"
                        style={{
                          display: 'block',
                          padding: '12px 18px',
                          backgroundColor: linkItem.isSpecial ? 'rgba(0, 0, 0, 0.18)' : 'rgba(255, 255, 255, 0.07)',
                          color: 'inherit',
                          textDecoration: 'none',
                          borderRadius: '30px 6px',
                          border: linkItem.isSpecial ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(128, 128, 128, 0.2)',
                          fontWeight: 'bold',
                          textAlign: 'center',
                          transition: 'all 0.3s ease',
                          fontSize: '18px'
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