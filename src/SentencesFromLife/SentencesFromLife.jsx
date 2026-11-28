import React from 'react';
import { Link } from 'react-router-dom';
import '../style.css';

export default function SentencesFromLife() {
  const Sentences = [
    {
      links: [
        { to: "/SentencesFromLife/Sentences1", label: "الحدود والخصوصية", isSpecial: true },
        { to: "/SentencesFromLife/Sentences2", label: "الطرد والرفض والغضب والإهانة", isSpecial: true },
        { to: "/SentencesFromLife/Sentences3", label: 'الضيق والملل ونفاد الصبر', isSpecial: true },
        { to: "/SentencesFromLife/Sentences4", label: 'الهدوء وراحة البال وعدم القلق', isSpecial: true },
        { to: "/SentencesFromLife/Sentences5", label: 'المشاعر والمزاج والحالة النفسية', isSpecial: true },
        { to: "/SentencesFromLife/Sentences6", label: 'التشجيع والدعم والتمنيات', isSpecial: true },
        { to: "/SentencesFromLife/Sentences7", label: 'التفاهم والخلاف وإبداء الرأي', isSpecial: true },
        { to: "/SentencesFromLife/Sentences8", label: 'التفكير والقرارات والاختيارات', isSpecial: true },
        { to: "/SentencesFromLife/Sentences9", label: 'التوضيح والشرح والمقاطعة والاستماع', isSpecial: true },
        { to: "/SentencesFromLife/Sentences10", label: 'الدهشة والصدمة وعدم التصديق', isSpecial: true },
        { to: "/SentencesFromLife/Sentences11", label: 'الأخطاء والاعتذار والنية', isSpecial: true },
        { to: "/SentencesFromLife/Sentences12", label: 'الشك والثقة والكذب والخداع', isSpecial: true },
        { to: "/SentencesFromLife/Sentences13", label: 'الوقت والصبر والتأجيل والاستعجال', isSpecial: true },
        { to: "/SentencesFromLife/Sentences14", label: 'الدراسة والعمل والامتحانات والتعلم', isSpecial: true },
        { to: "/SentencesFromLife/Sentences15", label: 'المستقبل والأهداف والحياة', isSpecial: true },
        { to: "/SentencesFromLife/Sentences16", label: 'التواصل والمكالمات والطلبات', isSpecial: true },
        { to: "/SentencesFromLife/Sentences17", label: 'العلاقات الاجتماعية والتعامل اليومي', isSpecial: true },
        { to: "/SentencesFromLife/Sentences18", label: 'التعب والإرهاق والصحة والنوم', isSpecial: true },
        { to: "/SentencesFromLife/Sentences19", label: 'النسيان والذاكرة والتركيز', isSpecial: true },
        { to: "/SentencesFromLife/Sentences20", label: 'المنطق والتفسير والسبب والنتيجة', isSpecial: true },
        { to: "/SentencesFromLife/Sentences21", label: 'التعبيرات الاصطلاحية والأمثال الألمانية', isSpecial: true },
        { to: "/SentencesFromLife/Sentences22", label: 'الوقت والأرقام والكمية والمقارنة', isSpecial: true },
        { to: "/SentencesFromLife/Sentences23", label: "الحياة اليومية والتسوق والخدمات والسكن", isSpecial: true },
        { to: "/SentencesFromLife/Sentences24", label: "التعبيرات المتنوعة والمواقف العابرة", isSpecial: true },
      ]
    }
  ];

  // الألوان الـ 5 بترتيب: لبني، أخضر فاتح، بمبي، أحمر، برتقاني
  const colorsList = [
    '#3b82f6', // لبني (أزرق)
    '#22c55e', // أخضر فاتح
    '#ec4899', // بمبي (وردي)
    '#ef4444', // أحمر
    '#f97316', // برتقاني
  ];

  return (
    <div className="quiz-container" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '10px 15px', boxSizing: 'border-box' }}>

      <div className="quiz-title-section" style={{ marginBottom: '20px', marginTop: '30px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '22px', color: '#fff' }}>تعبيرات من الحياه اليوميه</h1>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '22px', color: '#14ffdc' }}>شكر خاص للبشمهندس احمد
          <br />
          لمساعدته فى الجمل ❤️
        </h1>
      </div>

      <div className="main-center-wrapper" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {Sentences.map((section, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

              <nav className="nav-links-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {section.links.map((linkItem, linkIdx) => {
                  // المعادلة دي بتخلي كل 4 أزرار ورا بعض ياخدوا نفس اللون، وبعدين تنتقل للون اللي بعده
                  const colorIndex = Math.floor(linkIdx / 4) % colorsList.length;
                  const currentColor = colorsList[colorIndex];

                  return (
                    <Link
                      key={linkIdx}
                      to={linkItem.to}
                      className="nav-link-item"
                      style={{
                        position: 'relative',
                        display: 'block',
                        padding: '12px 18px',
                        backgroundColor: currentColor,
                        color: '#ffffff',
                        textDecoration: 'none',
                        borderRadius: '30px 6px',
                        border: '1px solid rgba(255, 255, 255, 0.4)',
                        fontWeight: 'bold',
                        textAlign: 'center',
                        transition: 'all 0.3s ease',
                        marginTop: '10px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)'
                      }}
                    >
                      {/* دائرة رقم الترتيب */}
                      <span style={{
                        position: 'absolute',
                        top: '-12px',
                        right: '20px',
                        backgroundColor: '#1e293b',
                        color: '#ffffff',
                        borderRadius: '50%',
                        width: '26px',
                        height: '26px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: 'bold',
                        border: '2px solid rgba(255, 255, 255, 0.5)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                      }}>
                        {linkIdx + 1}
                      </span>

                      {linkItem.label}
                    </Link>
                  );
                })}
              </nav>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}