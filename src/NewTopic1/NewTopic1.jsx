// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function AllTopic() {
//   // كل Array يمثل مجموعة مستقلة بعدد الأزرار واللون الذي تريده
//   const topicGroups = [
//     // مجموعة المنزل لوحدها
//     [
//       {
//         to: "/NewTopic1/Haus",
//         label: "المنزل و السكن ومستلزماته",
//       },
//       {
//         to: "/NewTopic1/HausQuestion",
//         label: "أسئله على المنزل",
//       },
//       {
//         to: "/NewTopic1/HausSentences",
//         label: "جمل على المنزل",
//       },
//       {
//         to: "/NewTopic1/FamilyConversation",
//         label: "محادثات داخل المنزل",
//       },
//       {
//         to: "/NewTopic1/HausConversation",
//         label: "محادثات عن المنزل و السكن",
//       },
//     ],

//     // مجموعة العائلة لوحدها
//     [
//       {
//         to: "/NewTopic1/Family",
//         label: "العائله و الاشخاص",
//       },
//       {
//         to: "/NewTopic1/FamilyQuestion",
//         label: "أسئله على العائله",
//       },
//       {
//         to: "/NewTopic1/FamilySentences",
//         label: "جمل على العائله",
//       },
//       {
//         to: "/NewTopic1/FamilyWifeConversation",
//         label: "محادثات مضحكه مع الزوجه",
//       },
//       {
//         to: "/NewTopic1/FamilyConversation",
//         label: "محادثات مع العائله",
//       },
//       {
//         to: "/NewTopic1/FamilyAboutConversation",
//         label: "محادثات عن العائله",
//       },
//       {
//         to: "/NewTopic1/FamilyStory",
//         label: "قصه عن العائله",
//       },
//     ],

//     // مثال: أضف أي مجموعة جديدة بنفس الشكل (2 أو 3 أو 5 أزرار...)
//     // [
//     //   { to: "/NewTopic1/Essen", label: "الطعام والشراب" },
//     //   { to: "/NewTopic1/EssenQuestion", label: "أسئلة على الطعام" },
//     //   { to: "/NewTopic1/EssenVocab", label: "كلمات الطعام" },
//     // ],
//   ];

//   // ألوان متناسقة مع Dark & Light Mode لكل مجموعة
//   const groupThemes = [
//     {
//       bg: 'rgba(255, 0, 0, 0.3)',        // أحمر شفاف
//       border: '1px solid rgba(56, 189, 248, 0.5)',
//     },
//     {
//       bg: 'rgba(34, 197, 94, 0.3)',       // أخضر
//       border: '1px solid rgba(34, 197, 94, 0.5)',
//     },
//     {
//       bg: 'rgba(236, 72, 153, 0.15)',     // وردي
//       border: '1px solid rgba(236, 72, 153, 0.5)',
//     },
//     {
//       bg: 'rgba(249, 115, 22, 0.15)',     // برتقالي
//       border: '1px solid rgba(249, 115, 22, 0.5)',
//     },
//     {
//       bg: 'rgba(168, 85, 247, 0.15)',     // بنفسجي
//       border: '1px solid rgba(168, 85, 247, 0.5)',
//     },
//     {
//       bg: 'rgba(234, 179, 8, 0.15)',      // أصفر ذهبي
//       border: '1px solid rgba(234, 179, 8, 0.5)',
//     },
//   ];

//   return (
//     <div
//       className="quiz-container"
//       style={{
//         width: '100%',
//         maxWidth: '500px',
//         margin: '0 auto',
//         textAlign: 'center',
//         padding: '10px 15px 25px 15px',
//         boxSizing: 'border-box',
//       }}
//     >
//       <div
//         className="quiz-title-section"
//         style={{ marginBottom: '25px', marginTop: '20px' }}
//       >
//         <h1 style={{ margin: '0 0 5px 0', fontSize: '22px' }}>
//           أهم الموضوعات في اللغة الألمانية 🇩🇪
//         </h1>
//         <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>
//           اختر الموضوع الذي تريد مراجعته.
//         </p>
//       </div>

//       <div
//         className="main-center-wrapper"
//         style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}
//       >
//         <nav
//           className="nav-links-container"
//           style={{
//             width: '100%',
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '16px',
//           }}
//         >
//           {topicGroups.map((group, groupIdx) => {
//             const theme = groupThemes[groupIdx % groupThemes.length];
//             const isLastGroup = groupIdx === topicGroups.length - 1;

//             // حساب عدد الأزرار في المجموعات السابقة لضمان ترقيم صحيح ودائم
//             const previousCount = topicGroups
//               .slice(0, groupIdx)
//               .reduce((sum, prevGroup) => sum + prevGroup.length, 0);

//             return group.map((item, itemIdx) => {
//               const currentNum = `${previousCount + itemIdx + 1}`;
//               const isEndOfGroup = itemIdx === group.length - 1 && !isLastGroup;

//               return (
//                 <Link
//                   key={`${groupIdx}-${itemIdx}`}
//                   to={item.to}
//                   className="nav-link-item"
//                   style={{
//                     position: 'relative',
//                     overflow: 'visible',
//                     display: 'block',
//                     padding: '14px 18px',
//                     backgroundColor: theme.bg,
//                     color: 'inherit',
//                     textDecoration: 'none',
//                     borderRadius: '30px 6px',
//                     border: theme.border,
//                     marginBottom: isEndOfGroup ? '22px' : '0px',
//                     fontWeight: 'bold',
//                     textAlign: 'center',
//                     transition: 'all 0.3s ease',
//                     fontFamily: "'Cairo', 'Courgette', sans-serif",
//                   }}
//                 >
//                   <span
//                     style={{
//                       position: 'absolute',
//                       top: '-10px',
//                       right: '8px',
//                       width: '26px',
//                       height: '26px',
//                       backgroundColor: '#ef4444',
//                       color: '#ffffff',
//                       fontSize: '17px',
//                       fontWeight: 'bold',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
//                       zIndex: 10,
//                     }}
//                   >
//                     {currentNum}
//                   </span>

//                   {item.label}
//                 </Link>
//               );
//             });
//           })}
//         </nav>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import { Link } from 'react-router-dom';

export default function NewTopic1() {
  const topicGroups = [
    // مجموعة المنزل لوحدها
    [
      {
        to: "/NewTopic1/Ta7eyaaHome",
        label: "التحيه و التعارف و الوداع",
      },
      {
        to: "/NewTopic1/FamilyHome",
        label: "العائله",
      },
      {
        to: "/NewTopic1/HausHome",
        label: "المنزل و السكن",
      },
      {
        to: "/NewTopic1/ChildHome",
        label: "الاطفال و التربيه",
      },
      {
        to: "/NewTopic1/FoodAndDrinkHome",
        label: "دلع كرشك - الطعام و الشراب",
      },
      {
        to: "/NewTopic1/KitchenHome",
        label: "المطبخ",
      },
      {
        to: "/NewTopic1/RestaurantHome",
        label: "المطعم و المقهى",
      },
      {
        to: "/NewTopic1/SuperMarktHome",
        label: "السوبر ماركت",
      },
      {
        to: "/NewTopic1/CityAndTransportaHome",
        label: "المدينه و الاماكن و المواصلات",
      },
      {
        to: "/NewTopic1/SafarWaSey7aHome",
        label: "السفر و السياحه و الرحلات و الفنادق",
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
                    backgroundColor: 'rgba(40, 0, 0, 0.9)',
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