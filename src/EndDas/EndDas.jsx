import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

export default function A1SentencesNew() {
  const a1Sections = [
    {
      // title: "الأسئلة والتدريبات الأساسية",
      links: [
        // {
        //   to: "/EndDas/EndDasChen",
        //   ar: "كلمات نهايتها",
        //   en: "Chen",
        //   enColor: "#f50b0b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        {
          to: "/EndDas/EndDasChen",
          ar: "كلمات نهايتها",
          en: "Chen",
          enColor: "#f59e0b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasLein",
          ar: "كلمات نهايتها",
          en: "Lein",
          enColor: "#0b9bf5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasMent",
          ar: "كلمات نهايتها",
          en: "Ment",
          enColor: "#ff00c8", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasUm",
          ar: "كلمات نهايتها",
          en: "Um",
          enColor: "#bfff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasMa",
          ar: "كلمات نهايتها",
          en: "Ma",
          enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasO",
          ar: "كلمات نهايتها",
          en: "O",
          enColor: "#ff9100", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasTum",
          ar: "كلمات نهايتها",
          en: "Tum",
          enColor: "#e1ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasNis",
          ar: "كلمات نهايتها",
          en: "Nis",
          enColor: "#3cff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },
        {
          to: "/EndDas/EndDasZeug",
          ar: "كلمات نهايتها",
          en: "Zeug",
          enColor: "#00ffbb", // لون الكتابة الإنجليزي (برتقالي ذهبي)
          isSpecial: true
        },

        // {
        //   to: "/EndDer/EndDerLoge",
        //   ar: "كلمات نهايتها",
        //   en: "Loge",
        //   enColor: "#00ddff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerOge",
        //   ar: "كلمات نهايتها",
        //   en: "Oge",
        //   enColor: "#0015ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerAr",
        //   ar: "كلمات نهايتها",
        //   en: "Ar",
        //   enColor: "#b700ff", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerÄr",
        //   ar: "كلمات نهايتها",
        //   en: "Är",
        //   enColor: "#ff008c", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerIer",
        //   ar: "كلمات نهايتها",
        //   en: "Ier",
        //   enColor: "#ff0000", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerAst",
        //   ar: "كلمات نهايتها",
        //   en: "Ast",
        //   enColor: "#ff6600", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerIch",
        //   ar: "كلمات نهايتها",
        //   en: "Ich",
        //   enColor: "#e1ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerIg",
        //   ar: "كلمات نهايتها",
        //   en: "Ig",
        //   enColor: "#37ff00", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerUs",
        //   ar: "كلمات نهايتها",
        //   en: "Us",
        //   enColor: "#22c55e", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerEn",
        //   ar: "كلمات نهايتها",
        //   en: "En",
        //   enColor: "#22c5bd", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerEl",
        //   ar: "كلمات نهايتها",
        //   en: "El",
        //   enColor: "#224bc5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerLer",
        //   ar: "كلمات نهايتها",
        //   en: "Ler",
        //   enColor: "#a222c5", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },
        // {
        //   to: "/EndDer/EndDerNer",
        //   ar: "كلمات نهايتها",
        //   en: "Ner",
        //   enColor: "#c5225b", // لون الكتابة الإنجليزي (برتقالي ذهبي)
        //   isSpecial: true
        // },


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
        <h1 style={{ margin: '0 0 5px 0', fontSize: '30px', color:"#00ff5e" }}>نهايه كلمات  ( Das )</h1>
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