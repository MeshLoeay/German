import React, { useState, useEffect, useRef } from "react";

const HEART_IMG_URL = "https://meshloeay.github.io/Your-Age/My-img/5.png";
const MOBILE_BG_URL = "https://meshloeay.github.io/Your-Age/My-img/2.jpg";
const DESKTOP_BG_URL = "https://meshloeay.github.io/Your-Age/My-img/1.jpg";
const PALON_LOTTIE_URL =
  "https://lottie.host/8f86411e-62ad-4265-82f2-090d0013ab30/htVwgBREr1.lottie";
const CAKE_LOTTIE_URL =
  "https://lottie.host/9dea8efc-7766-403d-99bf-ff21432450cb/7Hj4pHv7ML.lottie";

const formatYears = (n) => {
  if (n === 1) return "سنة";
  if (n === 2) return "سنتين";
  if (n >= 3 && n <= 10) return `${n} سنوات`;
  return `${n} سنة`;
};

const formatMonths = (n) => {
  if (n === 1) return "شهر";
  if (n === 2) return "شهرين";
  if (n >= 3 && n <= 10) return `${n} شهور`;
  return `${n} شهر`;
};

const formatDays = (n) => {
  if (n === 1) return "يوم";
  if (n === 2) return "يومين";
  if (n >= 3 && n <= 10) return `${n} أيام`;
  return `${n} يوم`;
};

const addMonthsKeepDay = (date, months) => {
  const d = new Date(date.getTime());
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() !== day) {
    d.setDate(0);
  }
  return d;
};

const AgeCalculator = () => {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [gender, setGender] = useState("");
  const [bgImage, setBgImage] = useState(null);
  const [ageData, setAgeData] = useState(null);

  const [showTorta, setShowTorta] = useState(false);
  const [showCake, setShowCake] = useState(false);
  const [showPalon, setShowPalon] = useState(false);
  const [palonActive, setPalonActive] = useState(false);
  const [palonKey, setPalonKey] = useState(0);
  const [showAgeDiv, setShowAgeDiv] = useState(false);
  const [hideGenderp, setHideGenderp] = useState(false);

  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const getArabicDayName = (d, m, y) => {
    const days = [
      "الأحد",
      "الإثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
      "السبت",
    ];
    const dateObj = new Date(y, m - 1, d);
    return days[dateObj.getDay()];
  };

  const handleDayChange = (e) => {
    let val = e.target.value.replace(/[^0-9]/g, "").slice(0, 2);
    if (val && (Number(val) < 1 || Number(val) > 31)) {
      alert("اليوم لازم يكون من 1 لحد 31");
      setDay("");
      return;
    }
    setDay(val);
  };

  const handleMonthChange = (e) => {
    let val = e.target.value.replace(/[^0-9]/g, "").slice(0, 2);
    if (val && (Number(val) < 1 || Number(val) > 12)) {
      alert("الشهر لازم يكون من 1 لحد 12");
      setMonth("");
      return;
    }
    setMonth(val);
  };

  const handleYearChange = (e) => {
    let val = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
    setYear(val);
    if (val.length === 4) {
      const numYear = Number(val);
      if (numYear < 1900 || numYear > 2100) {
        alert("السنة لازم تكون بين 1900 و 2100");
      }
    }
  };

  const handleBgChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setBgImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // تطبيق صورة الخلفية على الصفحة بالكامل (body) لتكون خلف أي أزرار مثل الرجوع والرئيسية
  useEffect(() => {
    const applyFullPageBg = () => {
      if (bgImage) {
        document.body.style.backgroundImage = `url(${bgImage})`;
      } else if (window.innerWidth <= 768) {
        document.body.style.backgroundImage = `url("${MOBILE_BG_URL}")`;
      } else {
        document.body.style.backgroundImage = `url("${DESKTOP_BG_URL}")`;
      }
      document.body.style.backgroundColor = "gray";
      document.body.style.backgroundRepeat = "no-repeat";
      document.body.style.backgroundSize = "100% 100%";
      document.body.style.backgroundAttachment = "fixed";
      document.body.style.minHeight = "100vh";
      document.body.style.width = "100%";
      document.body.style.position = "relative";
    };

    applyFullPageBg();
    window.addEventListener("resize", applyFullPageBg);

    return () => {
      window.removeEventListener("resize", applyFullPageBg);
      document.body.style.backgroundImage = "";
      document.body.style.backgroundColor = "";
      document.body.style.backgroundRepeat = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundAttachment = "";
      document.body.style.minHeight = "";
      document.body.style.width = "";
      document.body.style.position = "";
    };
  }, [bgImage]);

  const computeAgeDetails = (isLiveTick = false) => {
    const dInput = Number(day);
    const mInput = Number(month);
    const yInput = Number(year);

    if (
      !day.trim() ||
      !month.trim() ||
      !year.trim() ||
      !dInput ||
      !mInput ||
      !yInput
    ) {
      if (!isLiveTick)
        alert("من فضلك املأ خانات اليوم والشهر والسنة أولاً");
      return null;
    }

    if (yInput < 1900 || yInput > 2100 || year.toString().length !== 4) {
      if (!isLiveTick) alert("السنة لازم تكون 4 أرقام ما بين 1900 و 2100");
      return null;
    }

    const birthDate = new Date(yInput, mInput - 1, dInput);
    const now = new Date();

    if (isNaN(birthDate.getTime())) {
      if (!isLiveTick) alert("التاريخ اللي كتبته غير صالح");
      return null;
    }

    if (birthDate > now) {
      if (!isLiveTick) alert("و دى نحسبهالك ازاى بذكائك");
      return null;
    }

    const diffMs = now.getTime() - birthDate.getTime();
    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    const utcNow = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const utcBirth = Date.UTC(
      birthDate.getFullYear(),
      birthDate.getMonth(),
      birthDate.getDate()
    );
    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    const daysDiff = Math.floor((utcNow - utcBirth) / MS_PER_DAY);
    const weeks = Math.floor(daysDiff / 7);

    let y = now.getFullYear() - birthDate.getFullYear();
    let m = now.getMonth() - birthDate.getMonth();
    let d = now.getDate() - birthDate.getDate();

    if (d < 0) {
      m--;
      d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    const yearsDiff = y;
    const monthsDiff = y * 12 + m;

    let prefixText = "";
    if (gender === "male" && y < 4) {
      prefixText =
        '<span style="color:gold;">❤️🥰 الكتكوت الصغنن تم 🥰❤️</span><br>';
    } else if (gender === "female" && y < 4) {
      prefixText =
        '<span style="color:gold;">❤️🥰 الكتكوته الصغننه تمت 🥰❤️</span><br>';
    } else {
      prefixText = "عمرك ";
    }

    let ageText = "";
    if (y >= 1) {
      ageText = `${prefixText}${formatYears(y)}`;
      if (m > 0) ageText += ` و ${formatMonths(m)}`;
      if (d > 0) ageText += ` و ${formatDays(d)}`;
    } else if (m >= 1) {
      ageText = `${prefixText}${formatMonths(m)}`;
      if (d > 0) ageText += ` و ${formatDays(d)}`;
    } else {
      ageText = `${prefixText}${formatDays(d)}`;
    }

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let nextBirthday = new Date(
      now.getFullYear(),
      birthDate.getMonth(),
      birthDate.getDate()
    );

    if (nextBirthday < today) {
      nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }

    const diffToBday = nextBirthday.getTime() - now.getTime();
    const daysToBday = Math.round(
      (Date.UTC(
        nextBirthday.getFullYear(),
        nextBirthday.getMonth(),
        nextBirthday.getDate()
      ) -
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) /
        MS_PER_DAY
    );

    let monthsLeft = 0;
    let temp = new Date(today.getTime());
    while (true) {
      const nextStep = addMonthsKeepDay(temp, 1);
      const nextStepUTC = Date.UTC(
        nextStep.getFullYear(),
        nextStep.getMonth(),
        nextStep.getDate()
      );
      const nbUTC = Date.UTC(
        nextBirthday.getFullYear(),
        nextBirthday.getMonth(),
        nextBirthday.getDate()
      );
      if (nextStepUTC <= nbUTC) {
        monthsLeft++;
        temp = nextStep;
      } else {
        break;
      }
      if (monthsLeft > 120) break;
    }

    const daysLeft = Math.round(
      (Date.UTC(
        nextBirthday.getFullYear(),
        nextBirthday.getMonth(),
        nextBirthday.getDate()
      ) -
        Date.UTC(temp.getFullYear(), temp.getMonth(), temp.getDate())) /
        MS_PER_DAY
    );

    let extraLine = "";
    if (y < 18) {
      extraLine = `❤️🥰 <span style="color:gold; font-weight:bold;">كل سنة وانتو طيبين</span> 🥰❤️<br>
      <span style="color:gold; font-weight:bold;">❤️🥰 و عقبال 100 سنه ان شاء الله 🥰❤️</span>`;
    }

    let birthdayHtml = "";
    if (
      daysToBday === 0 &&
      now.getDate() === birthDate.getDate() &&
      now.getMonth() === birthDate.getMonth()
    ) {
      birthdayHtml = `${extraLine}<br>
      <span style="color:gold; font-weight:bold;">❤️🥰 انهارده يوم مش عادى 🥰❤️</span><br>
      <span style="color:gold; font-weight:bold;">🎂🎉 انهارده عيد ميلادى 🎉🎂</span>`;
    } else if (diffToBday < MS_PER_DAY) {
      const hoursLeft = Math.floor(diffToBday / (1000 * 60 * 60));
      const minutesLeft = Math.floor(
        (diffToBday % (1000 * 60 * 60)) / (1000 * 60)
      );
      const secondsLeft = Math.floor((diffToBday % (1000 * 60)) / 1000);

      birthdayHtml = `${extraLine}<br>
      <span style="color:gold; font-weight:bold;font-size:18px">🎂🎉 فاضل على عيد ميلادك ساعات قليلة 🎉🎂</span><br>
      <span style="color:lightblue; font-weight:bold;">⌛ المدة المتبقية: ${hoursLeft} ساعة و ${minutesLeft} دقيقة و ${secondsLeft} ثانية</span>`;
    } else if (daysToBday <= 30) {
      birthdayHtml = `${extraLine}<br>
      <span style="color:gold; font-weight:bold;">🎂🎉 فاضل على عيد ميلادك ${formatDays(
        daysToBday
      )} 🎉🎂</span><br>
      <span style="color:lightblue; font-weight:bold;">⌛ المدة المتبقية: ${daysToBday} يوم</span>`;
    } else {
      birthdayHtml = `${extraLine}<br>
      <span style="color:gold; font-weight:bold;">🎂🎉 فاضل على عيد ميلادك ${formatMonths(
        monthsLeft
      )} و ${formatDays(daysLeft)} 🎉🎂</span><br>
      <span style="
        display: block;
        width: fit-content;
        margin: 3px auto;
        font-size: 12px;
        color: red;
        background-color: white;
        padding: 1px 5px;
        border-radius: 10px;
        font-weight: bold;
      ">⌛ المدة المتبقية: ${daysToBday} يوم</span>`;
    }

    return {
      finalAgeHtml: `<h3>${ageText}</h3>`,
      bornDay: getArabicDayName(dInput, mInput, yInput),
      years: yearsDiff.toLocaleString(),
      months: monthsDiff.toLocaleString(),
      weeks: weeks.toLocaleString(),
      days: daysDiff.toLocaleString(),
      hours: hours.toLocaleString(),
      minutes: minutes.toLocaleString(),
      seconds: seconds.toLocaleString(),
      birthdayLeftHtml: `<h5>${birthdayHtml}</h5>`,
    };
  };

  const calcAge = () => {
    const computed = computeAgeDetails(false);
    if (!computed) return;

    clearAllTimers();
    setAgeData(computed);

    setShowTorta(true);
    setPalonActive(false);
    setPalonKey((prev) => prev + 1);
    setHideGenderp(true);
    setShowAgeDiv(false);
    setShowCake(true);
    setShowPalon(true);

    const t1 = setTimeout(() => {
      setShowCake(false);
      setShowAgeDiv(true);
    }, 2000);

    timersRef.current.push(t1);
  };

  const handlePalonClick = () => {
    setShowTorta(true);
    setShowPalon(true);
    setPalonActive(false);
    setPalonKey((prev) => prev + 1);
    setTimeout(() => {
      setPalonActive(true);
    }, 20);
  };

  useEffect(() => {
    if (!ageData) return;
    const interval = setInterval(() => {
      const updated = computeAgeDetails(true);
      if (updated) {
        setAgeData(updated);
      }
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(ageData), day, month, year, gender]);

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html,
        body {
          font-family: "Cairo", serif;
          min-height: 100vh;
          width: 100%;
          background-image: url("${DESKTOP_BG_URL}");
          background-color: gray;
          background-repeat: no-repeat;
          background-size: 100% 100%;
          background-attachment: fixed;
          position: relative;
          line-height: 1.3;
        }

        body::before {
          content: "";
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.600);
          z-index: 0;
          pointer-events: none;
        }

        body > * {
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          html,
          body {
            background-image: url("${MOBILE_BG_URL}");
            background-size: 100% 100%;
            min-height: 100vh;
          }
        }

        /* Small */
        @media (min-width: 768px) {
          .container {
            width: 750px;
          }
        }

        /* Medium */
        @media (min-width: 992px) {
          .container {
            width: 970px;
          }
        }

        /* Large */
        @media (min-width: 1200px) {
          .container {
            width: 1170px;
          }
        }

        /* Start Grand */
        .grand {
          width: 100%;
          min-height: 100vh;
          background-color: transparent;
          position: relative;
          z-index: 1;
        }

        .grand::before {
          content: none;
        }

        .parent {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          text-align: center;
          color: white;
          width: 100vw;
          height: 100vh;
        }

        .com {
          z-index: 10;
          font-size: 40px;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .time {
          display: flex;
          justify-content: space-between;
          width: 500px;
          margin: 0 auto;
          z-index: 10;
          font-size: 20px;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .time {
            width: 100%;
            max-width: 500px;
            gap: 5px;
            scale: 0.95;
          }
        }

        span {
          padding: 4px 3px;
          border-bottom: 1px solid white;
        }

        .time div {
          display: flex;
          flex-direction: column;
          background-color: rgba(255, 255, 255, 0.2);
          font-weight: 640;
          width: 100px;
          padding: 8px;
          border-radius: 12px;
          -webkit-border-radius: 12px;
          -moz-border-radius: 12px;
          -ms-border-radius: 12px;
          -o-border-radius: 12px;
        }

        @media (max-width: 768px) {
          .time div {
            width: 100px;
            scale: 0.9;
            padding: 5px;
            font-size: 17px;
          }
        }

        .love {
          width: 400px;
          color: white;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          margin-left: 50px;
        }

        @media (max-width: 768px) {
          .love {
            display: flex;
            flex-direction: column;
            width: 90%;
            margin-left: 0;
          }
        }

        .love p {
          font-size: 40px;
        }

        .love img {
          width: 100px;
          height: 130px;
          animation-name: love;
          animation-duration: 0.8s;
          animation-iteration-count: infinite;
        }

        @media (max-width: 768px) {
          .love img {
            margin-top: -20px;
          }
        }

        @keyframes love {
          0%,
          100% {
            scale: 1;
          }

          60% {
            scale: 1.2;
          }

          75% {
            scale: 1;
          }

          90% {
            scale: 1.2;
          }
        }

        /* Start Parent1 */
        .parent1 {
          padding-top: 20px;
          margin: 0 auto;
        }

        /* Start IMG */
        .parent1 .img {
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1;
          position: relative;
          background-color: white;
          width: fit-content;
          margin: 0 auto;
          padding: 4px 10px;
          border-radius: 12px;
          -webkit-border-radius: 12px;
          -moz-border-radius: 12px;
          -ms-border-radius: 12px;
          -o-border-radius: 12px;
        }

        .parent1 .img h2 {
          margin: 0 6px;
          color: #000000;
          line-height: 1.2;
        }

        .parent1 .img img {
          animation-name: love-one;
          animation-duration: 1s;
          animation-iteration-count: infinite;
          width: 25px;
        }

        @keyframes love-one {
          0%,
          100% {
            scale: 1;
          }

          60% {
            scale: 1.1;
          }

          75% {
            scale: 1;
          }

          90% {
            scale: 1.1;
          }
        }

        /* End IMG */
        /* Gender */
        .gender {
          margin-top: 14px;
          color: white;
          display: flex;
          justify-content: center;
          flex-direction: column;
          row-gap: 8px;
        }

        .gender .sn {
          display: flex;
          justify-content: center;
          column-gap: 20px;
        }

        .gender .sora {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          width: 100%;
          margin-top: 10px;
        }

        .custom-btn {
          padding: 4px 10px;
          background-color: white;
          color: red;
          border-radius: 12px;
          cursor: pointer;
          font-size: 12px;
          font-weight: bold;
          margin: 0;
          -webkit-border-radius: 12px;
          -moz-border-radius: 12px;
          -ms-border-radius: 12px;
          -o-border-radius: 12px;
        }

        .gender .sora input {
          width: 180px;
        }

        .gender .ppp {
          width: fit-content;
          margin: 6px auto 10px;
          font-size: 12px;
          color: red;
          background-color: white;
          padding: 2px 6px;
          border-radius: 8px;
          -webkit-border-radius: 8px;
          -moz-border-radius: 8px;
          -ms-border-radius: 8px;
          -o-border-radius: 8px;
        }

        /* Start Your-Age */
        .parent1 .your-age {
          margin: 14px auto 0;
          width: fit-content;
          text-align: center;
          z-index: 1;
          position: relative;
        }

        .parent1 .your-age h2 {
          color: white;
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .parent1 .my-age {
          display: flex;
          justify-content: center;
          direction: rtl;
          color: black;
          gap: 14px;
        }

        .parent1 .my-age input {
          display: block;
          border: none;
          width: 50px;
          height: 30px;
          margin-top: 3px;
          text-align: center;
          border-radius: 8px;
          -webkit-border-radius: 8px;
          -moz-border-radius: 8px;
          -ms-border-radius: 8px;
          -o-border-radius: 8px;
        }

        .parent1 .my-age input:focus,
        .parent1 .age-click:focus {
          outline: none;
        }

        .parent1 .my-age label {
          color: white;
          text-align: center;
          line-height: 1.2;
        }

        .parent1 .age-click {
          border: none;
          cursor: pointer;
          padding: 5px 10px;
          margin-top: 10px;
          font-size: 17px;
          border-radius: 12px;
          -webkit-border-radius: 12px;
          -moz-border-radius: 12px;
          -ms-border-radius: 12px;
          -o-border-radius: 12px;
        }

        #result {
          color: white;
          margin-top: 12px;
          text-align: center;
          direction: rtl;
          text-decoration: none;
          line-height: 1.25;
        }

        #result span {
          text-decoration: none;
          border: none;
          padding: 0 2px;
        }

        #result .age {
          opacity: 0;
          transition: opacity 0.8s ease-in-out;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        #result .age.age-visible {
          opacity: 1;
        }

        #result .age p,
        #result .age h3,
        #result .age h5 {
          margin: 0;
          line-height: 1.25;
        }

        /* اخفاء الاسهم من الانبوت */
        .parent1 input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        .parent1 input[type=number] {
          -moz-appearance: textfield;
        }

        /* اللى فاضل على عيد ميلادك */
        .birthdayLeft {
          font-size: 16px;
          max-width: 90%;
          line-height: 1.25;
        }

        /* Torta */
        .torta {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          opacity: 1;
          pointer-events: auto;
          transition: opacity 0.8s ease-in-out;
          z-index: 999;
        }

        .torta-show {
          opacity: 1;
          pointer-events: auto;
        }

        .cake {
          opacity: 0;
          transition: opacity 0.8s ease-in-out;
        }

        .cake-show {
          opacity: 1;
        }

        .palon {
          opacity: 1;
          cursor: pointer;
          pointer-events: auto;
          transition: opacity 1.2s ease-in-out, transform 0.35s ease;
        }

        .palon-show {
          opacity: 1;
        }

        .palon.palon-clicked {
          opacity: 1;
          transform: scale(1.15);
        }
      `}</style>

      <div className="grand">
        {/* Start Parent */}
        {/* End Parent */}
        {/* Start Parent 1 */}
        <div className="parent1 container">
          <div className="img">
            <img src={HEART_IMG_URL} alt="" />
            <h2>صلى على محمد</h2>
            <img src={HEART_IMG_URL} alt="" />
          </div>
          <div className="your-age">
            <h2>حاسبة العمر</h2>
            <div className="my-age">
              <div>
                <label htmlFor="day">اليوم</label>
                <input
                  type="number"
                  id="day"
                  placeholder="Day"
                  min="1"
                  max="31"
                  value={day}
                  onChange={handleDayChange}
                />
              </div>

              <div>
                <label htmlFor="month">الشهر</label>
                <input
                  type="number"
                  id="month"
                  placeholder="Month"
                  min="1"
                  max="12"
                  value={month}
                  onChange={handleMonthChange}
                />
              </div>

              <div>
                <label htmlFor="year">السنة</label>
                <input
                  type="number"
                  id="year"
                  placeholder="Year"
                  min="1900"
                  max="2100"
                  value={year}
                  onChange={handleYearChange}
                />
              </div>
            </div>

            <div
              className="genderp"
              style={{ display: hideGenderp ? "none" : undefined }}
            >
              <div className="gender">
                <div className="sn">
                  <div>
                    <label>انثى</label>
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={gender === "female"}
                      onChange={(e) => setGender(e.target.value)}
                    />
                  </div>
                  <div>
                    <label>ذكر</label>
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={gender === "male"}
                      onChange={(e) => setGender(e.target.value)}
                    />
                  </div>
                </div>
                <p className="ppp">اختار لو العمر اصغر من 4 سنوات</p>
                <div className="sora">
                  <label htmlFor="bgInput" className="custom-btn">
                    اضغط هنا لتغيير الصوره
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    id="bgInput"
                    style={{ display: "none" }}
                    onChange={handleBgChange}
                  />
                </div>
              </div>
              <button className="age-click" onClick={calcAge}>
                اضغط هنا لحساب العمر
              </button>
            </div>

            <div id="result" style={{ display: ageData ? "block" : "none" }}>
              <div className={`age ${showAgeDiv ? "age-visible" : ""}`}>
                <div
                  id="finalAge"
                  dangerouslySetInnerHTML={{
                    __html: ageData?.finalAgeHtml || "",
                  }}
                />
                <p style={{ fontWeight: "bold" }}>❤️ يا رب بارك لى فى عمرى ❤️</p>
                <p>
                  مولود يوم : <span id="bornDay">{ageData?.bornDay}</span>
                </p>
                <p>
                  العمر : <span id="years">{ageData?.years}</span> سنة
                </p>
                <p>
                  بالشهور : <span id="months">{ageData?.months}</span>
                </p>
                <p>
                  بالأسابيع : <span id="weeks">{ageData?.weeks}</span>
                </p>
                <p>
                  بالأيام : <span id="days">{ageData?.days}</span>
                </p>
                <p>
                  بالساعات : <span id="hours">{ageData?.hours}</span>
                </p>
                <p>
                  بالدقايق : <span id="minutes">{ageData?.minutes}</span>
                </p>
                <p>
                  بالثواني : <span id="seconds">{ageData?.seconds}</span>
                </p>
                <div
                  id="birthdayLeft"
                  dangerouslySetInnerHTML={{
                    __html: ageData?.birthdayLeftHtml || "",
                  }}
                />
              </div>
              <div
                className={`torta ${showTorta ? "torta-show" : ""}`}
                style={{ display: showTorta ? "block" : "none" }}
              >
                <div
                  className={`palon ${showPalon ? "palon-show" : ""} ${
                    palonActive ? "palon-clicked" : ""
                  }`}
                  style={{
                    display: showPalon ? "block" : "none",
                    opacity: showPalon ? 1 : 0,
                  }}
                  onClick={handlePalonClick}
                >
                  <dotlottie-wc
                    key={palonKey}
                    src={PALON_LOTTIE_URL}
                    style={{ width: "300px", height: "300px" }}
                    autoplay
                    loop
                  ></dotlottie-wc>
                </div>
                <div
                  className={`cake ${showCake ? "cake-show" : ""}`}
                  style={{ display: showCake ? "block" : "none" }}
                >
                  <dotlottie-wc
                    src={CAKE_LOTTIE_URL}
                    style={{ width: "300px", height: "300px" }}
                    autoplay
                    loop
                  ></dotlottie-wc>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Parent 1 */}
      </div>
    </>
  );
};

export default AgeCalculator;