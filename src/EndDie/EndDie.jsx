import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

export default function A1SentencesNew() {
  const a1Sections = [
    {
      // title: "الأسئلة والتدريبات الأساسية",
      links: [
        // {
        //   to: "/EndDas/EndDasNew",
        //   ar: "كلمات نهايتها مختلفه",
        //   en: "استثنائات",
        //   enColor: "#f50b0b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        {
          to: "/EndDie/EndDieKeit",
          ar: "كلمات نهايتها",
          en: "Keit",
          enColor: "#f59e0b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieSchaft",
          ar: "كلمات نهايتها",
          en: "Schaft",
          enColor: "#0b9bf5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieTion",
          ar: "كلمات نهايتها",
          en: "Tion",
          enColor: "#ff00c8", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieTät",
          ar: "كلمات نهايتها",
          en: "Tät",
          enColor: "#bfff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieIk",
          ar: "كلمات نهايتها",
          en: "Ik",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieIe",
          ar: "كلمات نهايتها",
          en: "Ie",
          enColor: "#ff9100", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieEi",
          ar: "كلمات نهايتها",
          en: "Ei",
          enColor: "#e1ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieUr",
          ar: "كلمات نهايتها",
          en: "Ur",
          enColor: "#3cff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieE",
          ar: "كلمات نهايتها",
          en: "E",
          enColor: "#00ffbb", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieEnz",
          ar: "كلمات نهايتها",
          en: "Enz",
          enColor: "#00ddff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieAnz",
          ar: "كلمات نهايتها",
          en: "Anz",
          enColor: "#0015ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieSion",
          ar: "كلمات نهايتها",
          en: "Sion",
          enColor: "#b700ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieAde",
          ar: "كلمات نهايتها",
          en: "Ade",
          enColor: "#ff008c", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieAge",
          ar: "كلمات نهايتها",
          en: "Age",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieIsse",
          ar: "كلمات نهايتها",
          en: "Isse",
          enColor: "#ff6600", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieItis",
          ar: "كلمات نهايتها",
          en: "Itis",
          enColor: "#e1ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieIve",
          ar: "كلمات نهايتها",
          en: "Ive",
          enColor: "#37ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieUre",
          ar: "كلمات نهايتها",
          en: "Ure",
          enColor: "#22c55e", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieEsse",
          ar: "كلمات نهايتها",
          en: "Esse",
          enColor: "#22c5bd", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieIne",
          ar: "كلمات نهايتها",
          en: "Ine",
          enColor: "#224bc5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieEtte",
          ar: "كلمات نهايتها",
          en: "Ette",
          enColor: "#a222c5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieElle",
          ar: "كلمات نهايتها",
          en: "Elle",
          enColor: "#c5225b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieAnce",
          ar: "كلمات نهايتها",
          en: "Ance",
          enColor: "#c52222", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDie/EndDieOse",
          ar: "كلمات نهايتها",
          en: "Ose",
          enColor: "#c56922", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },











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
        <h1 style={{ margin: '0 0 5px 0', fontSize: '30px', color:"rgb(255, 40, 147)" }}>نهايه كلمات  ( Die )</h1>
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