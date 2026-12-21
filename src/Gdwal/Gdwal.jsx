import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Gdwal = () => {
  const table1Ref = useRef(null);
  const table2Ref = useRef(null);

  // قائمة الأسماء الموحدة والمواد للجداول
  const defaultTeachers = [
    { id: 1, name: 'سامي عبد الرحمن إبراهيم', subject: 'محاسبة مالية' },
    { id: 2, name: 'مصطفى عبد الحكيم صابر', subject: "س . ف , س . ع" },
    { id: 3, name: 'أمل مصطفى سليمان', subject: 'رياضة مالية وإحصاء' },
    { id: 4, name: 'فاطمة محروس عبد الفتاح', subject: 'تأمينات' },
    { id: 5, name: 'سامي عبد الرازق عبد الجليل', subject: 'حاسب آلي' },
    { id: 6, name: 'صباح عبد الواحد إدريس', subject: 'قوانين العمل' },
    { id: 7, name: 'عزة سمير حسن', subject: 'مواد قانون' },
    { id: 8, name: 'أحمد محمود أحمد علي', subject: 'صيانة حاسب' },
    { id: 9, name: 'أحمد محمدي أحمد الجابري', subject: 'حاسب آلي' },
    { id: 10, name: 'موسى عبد الله موسى', subject: 'س . ع .' },
    { id: 11, name: 'غادة محمد رمضان', subject: 'مواد فندقية' },
    { id: 12, name: 'عبد العال منصور عبد العال', subject: 'مواد قانون' },
    { id: 13, name: 'عبد الغني محمد عبد الغني', subject: 'مواد قانون' },
  ];

  // 1. بيانات الجدول الأول (الأحد - الخميس)
  const [tableData1, setTableData1] = useState(() => {
    const saved = localStorage.getItem('gdwal_tableData1');
    return saved
      ? JSON.parse(saved)
      : defaultTeachers.map(teacher => ({ ...teacher, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }));
  });

  // 2. بيانات الجدول الثاني (السبت - الخميس)
  const [tableData2, setTableData2] = useState(() => {
    const saved = localStorage.getItem('gdwal_tableData2');
    return saved
      ? JSON.parse(saved)
      : defaultTeachers.map(teacher => ({ ...teacher, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }));
  });

  // 3. تواريخ أسفل أيام الأسبوع للجدول الأول
  const [dates1, setDates1] = useState(() => {
    const saved = localStorage.getItem('gdwal_dates1');
    return saved
      ? JSON.parse(saved)
      : { sun1: '', sun2: '', mon1: '', mon2: '', tue1: '', tue2: '', wed1: '', wed2: '', thu1: '', thu2: '' };
  });

  // 4. تواريخ أسفل أيام الأسبوع للجدول الثاني
  const [dates2, setDates2] = useState(() => {
    const saved = localStorage.getItem('gdwal_dates2');
    return saved
      ? JSON.parse(saved)
      : { sat1: '', sat2: '', sun1: '', sun2: '', mon1: '', mon2: '', tue1: '', tue2: '', wed1: '', wed2: '', thu1: '', thu2: '' };
  });

  // 5. بيانات الهيدر المزدوج للتاريخ (السنة العربية ٢٠٢٦)
  const [headerInfo, setHeaderInfo] = useState(() => {
    const saved = localStorage.getItem('gdwal_headerInfo');
    return saved
      ? JSON.parse(saved)
      : { fromDay: '', fromMonth: '', fromYear: '٢٠٢٦', toDay: '', toMonth: '', toYear: '٢٠٢٦' };
  });

  // حالة إظهار/إخفاء خانة الملاحظات للجدولين
  const [showNotes1, setShowNotes1] = useState(() => {
    const saved = localStorage.getItem('gdwal_showNotes1');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [showNotes2, setShowNotes2] = useState(() => {
    const saved = localStorage.getItem('gdwal_showNotes2');
    return saved !== null ? JSON.parse(saved) : true;
  });

  // حفظ التغيرات في LocalStorage
  useEffect(() => {
    localStorage.setItem('gdwal_tableData1', JSON.stringify(tableData1));
  }, [tableData1]);

  useEffect(() => {
    localStorage.setItem('gdwal_tableData2', JSON.stringify(tableData2));
  }, [tableData2]);

  useEffect(() => {
    localStorage.setItem('gdwal_dates1', JSON.stringify(dates1));
  }, [dates1]);

  useEffect(() => {
    localStorage.setItem('gdwal_dates2', JSON.stringify(dates2));
  }, [dates2]);

  useEffect(() => {
    localStorage.setItem('gdwal_headerInfo', JSON.stringify(headerInfo));
  }, [headerInfo]);

  useEffect(() => {
    localStorage.setItem('gdwal_showNotes1', JSON.stringify(showNotes1));
  }, [showNotes1]);

  useEffect(() => {
    localStorage.setItem('gdwal_showNotes2', JSON.stringify(showNotes2));
  }, [showNotes2]);

  useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.id = 'table-responsive-styles';
    styleTag.innerHTML = `
      .doc-table {
        table-layout: fixed !important;
        width: 100% !important;
      }
      .doc-table th, .doc-table td {
        border: 1px solid #000 !important;
        padding: 4px 2px 14px 2px !important;
        text-align: center;
        vertical-align: middle;
        box-sizing: border-box;
        overflow: visible !important;
      }
      .doc-table th {
        background-color: #f8f9fa;
        font-size: 17px;
        font-weight: bold;
        line-height: 1.5;
        padding-bottom: 10px !important;
      }
      .doc-table input {
        line-height: 1.8 !important;
        height: auto !important;
        min-height: 36px !important;
        margin: 0 !important;
        box-sizing: border-box !important;
        border: none !important;
        outline: none !important;
        background: transparent !important;
        vertical-align: middle !important;
        font-weight: bold !important;
        width: 100% !important;
        overflow: visible !important;
      }
      .doc-table input:focus {
        background-color: #e8f0fe !important;
      }

      /* الكمبيوتر: الجدول يبان كامل */
      .gdwal-wrapper {
        width: 100%;
        overflow-x: visible;
        display: flex;
        justify-content: center;
      }
      .gdwal-page {
        width: 100%;
        max-width: 1450px;
        min-width: 1050px;
      }

      /* الموبايل: سكرول أفقي سلس داخل كارت الجدول */
      @media (max-width: 1080px) {
        .gdwal-wrapper {
          width: 100vw !important;
          max-width: 100% !important;
          overflow-x: auto !important;
          -webkit-overflow-scrolling: touch;
          justify-content: flex-start !important;
          padding: 0 8px 15px 8px;
          box-sizing: border-box;
        }
        .gdwal-page {
          width: 1150px !important;
          min-width: 1150px !important;
          margin: 0 !important;
        }
      }
    `;
    document.head.appendChild(styleTag);
    return () => {
      const existingStyle = document.getElementById('table-responsive-styles');
      if (existingStyle) existingStyle.remove();
    };
  }, []);

  const handleInput1Change = (index, field, value) => {
    setTableData1(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleInput2Change = (index, field, value) => {
    setTableData2(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  // مسح الأسماء فقط مع الإبقاء على المواد
  const clearNamesOnly1 = () => setTableData1(tableData1.map(row => ({ ...row, name: '' })));
  const clearNamesOnly2 = () => setTableData2(tableData2.map(row => ({ ...row, name: '' })));

  const restoreDefault1 = () => {
    setTableData1(defaultTeachers.map(teacher => ({ ...teacher, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  const restoreDefault2 = () => {
    setTableData2(defaultTeachers.map(teacher => ({ ...teacher, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  // تفريغ الخانات مع حفظ نسخة احتياطية للاستعادة
  const clearFields1 = () => {
    const backup = tableData1.map(row => ({
      id: row.id,
      sun: row.sun,
      mon: row.mon,
      tue: row.tue,
      wed: row.wed,
      thu: row.thu,
      notes: row.notes || '',
    }));
    localStorage.setItem('gdwal_fieldsBackup1', JSON.stringify(backup));
    setTableData1(tableData1.map(row => ({ ...row, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  const clearFields2 = () => {
    const backup = tableData2.map(row => ({
      id: row.id,
      sat: row.sat,
      sun: row.sun,
      mon: row.mon,
      tue: row.tue,
      wed: row.wed,
      thu: row.thu,
      notes: row.notes || '',
    }));
    localStorage.setItem('gdwal_fieldsBackup2', JSON.stringify(backup));
    setTableData2(tableData2.map(row => ({ ...row, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  // استعادة الخانات من النسخة الاحتياطية
  const restoreFields1 = () => {
    const savedBackup = localStorage.getItem('gdwal_fieldsBackup1');
    if (!savedBackup) return;
    const backup = JSON.parse(savedBackup);
    setTableData1(prev =>
      prev.map((row, idx) => {
        const match = backup.find(b => b.id === row.id) || backup[idx];
        return match
          ? {
              ...row,
              sun: match.sun ?? '',
              mon: match.mon ?? '',
              tue: match.tue ?? '',
              wed: match.wed ?? '',
              thu: match.thu ?? '',
              notes: match.notes ?? '',
            }
          : row;
      })
    );
  };

  const restoreFields2 = () => {
    const savedBackup = localStorage.getItem('gdwal_fieldsBackup2');
    if (!savedBackup) return;
    const backup = JSON.parse(savedBackup);
    setTableData2(prev =>
      prev.map((row, idx) => {
        const match = backup.find(b => b.id === row.id) || backup[idx];
        return match
          ? {
              ...row,
              sat: match.sat ?? '',
              sun: match.sun ?? '',
              mon: match.mon ?? '',
              tue: match.tue ?? '',
              wed: match.wed ?? '',
              thu: match.thu ?? '',
              notes: match.notes ?? '',
            }
          : row;
      })
    );
  };

  const addRow1 = () => {
    setTableData1([...tableData1, { id: tableData1.length + 1, name: '', subject: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }]);
  };

  const addRow2 = () => {
    setTableData2([...tableData2, { id: tableData2.length + 1, name: '', subject: '', sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }]);
  };

  const removeRow1 = () => {
    if (tableData1.length > 0) {
      setTableData1(tableData1.slice(0, -1));
    }
  };

  const removeRow2 = () => {
    if (tableData2.length > 0) {
      setTableData2(tableData2.slice(0, -1));
    }
  };

  const renderElementToCanvas = async (element) => {
    const hideElements = element.querySelectorAll('.no-print');
    const replacements = [];
    const headerDates = element.querySelector('[data-export-header-dates="true"]');
    const prevHeaderStyle = headerDates
      ? {
          width: headerDates.style.width,
          minWidth: headerDates.style.minWidth,
          maxWidth: headerDates.style.maxWidth,
        }
      : null;

    // تثبيت أبعاد الصفحة والجدول وقت التصوير بنفس حجم العرض والكتابة
    const capturedWidth = Math.max(element.scrollWidth, element.getBoundingClientRect().width, 1150);
    const prevElementStyle = {
      width: element.style.width,
      minWidth: element.style.minWidth,
      maxWidth: element.style.maxWidth,
    };
    element.style.width = `${capturedWidth}px`;
    element.style.minWidth = `${capturedWidth}px`;
    element.style.maxWidth = `${capturedWidth}px`;

    const tableEl = element.querySelector('.doc-table');
    const prevTableStyle = tableEl
      ? {
          tableLayout: tableEl.style.tableLayout,
          width: tableEl.style.width,
        }
      : null;
    if (tableEl) {
      tableEl.style.tableLayout = 'fixed';
      tableEl.style.width = '100%';
    }

    // 250px وقت التصوير فقط
    if (headerDates) {
      headerDates.style.width = '250px';
      headerDates.style.minWidth = '250px';
      headerDates.style.maxWidth = '250px';
    }

    hideElements.forEach(el => {
      el.dataset.prevDisplay = el.style.display;
      el.style.display = 'none';
    });

    const inputs = Array.from(element.querySelectorAll('input')).map(input => {
      const rect = input.getBoundingClientRect();
      const computed = window.getComputedStyle(input);
      return { input, rect, computed };
    });

    inputs.forEach(({ input, rect, computed }) => {
      const div = document.createElement('div');
      const isTableInput = Boolean(input.closest('.doc-table tbody'));
      const isDayNumberInput = isTableInput && input.style.fontSize === '18px';
      const isHeaderDateInput = Boolean(input.closest('[data-export-header-dates="true"]'));
      const exactHeight = Math.max(rect.height || 0, 36);
      const exactWidth = isHeaderDateInput ? 60 : Math.max(rect.width || 0, 24);

      div.textContent = input.value || '';
      div.style.display = 'flex';
      div.style.alignItems = 'center';
      div.style.justifyContent = 'center';
      div.style.width = isHeaderDateInput ? '60px' : '100%';
      div.style.minWidth = `${exactWidth}px`;
      div.style.maxWidth = isHeaderDateInput ? '60px' : '100%';
      div.style.height = `${exactHeight}px`;
      div.style.minHeight = `${exactHeight}px`;
      div.style.margin = '0';
      if (isDayNumberInput) {
        div.style.padding = '12px 2px 0 2px';
      } else if (isTableInput) {
        div.style.padding = computed.padding || '5px 2px';
      } else {
        div.style.padding = '0 2px 10px 2px';
      }
      div.style.fontSize = computed.fontSize;
      div.style.fontWeight = 'bold';
      div.style.fontFamily = computed.fontFamily;
      div.style.textAlign = 'center';
      div.style.lineHeight = computed.lineHeight || '1.8';
      div.style.color = '#000';
      div.style.borderBottom = computed.borderBottom;
      div.style.boxSizing = 'border-box';
      div.style.whiteSpace = 'nowrap';
      div.style.overflow = 'visible';

      input.parentNode.insertBefore(div, input);
      input.style.display = 'none';
      replacements.push({ input, div });
    });

    try {
      return await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: -window.scrollY,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowWidth: Math.max(document.documentElement.scrollWidth, element.scrollWidth),
      });
    } finally {
      replacements.forEach(({ input, div }) => {
        input.style.display = '';
        div.remove();
      });
      hideElements.forEach(el => {
        el.style.display = el.dataset.prevDisplay || '';
      });
      if (tableEl && prevTableStyle) {
        tableEl.style.tableLayout = prevTableStyle.tableLayout;
        tableEl.style.width = prevTableStyle.width;
      }
      element.style.width = prevElementStyle.width;
      element.style.minWidth = prevElementStyle.minWidth;
      element.style.maxWidth = prevElementStyle.maxWidth;
      if (headerDates && prevHeaderStyle) {
        headerDates.style.width = prevHeaderStyle.width;
        headerDates.style.minWidth = prevHeaderStyle.minWidth;
        headerDates.style.maxWidth = prevHeaderStyle.maxWidth;
      }
    }
  };

  const exportAsImage = async (elementRef, filename) => {
    if (!elementRef.current) return;
    try {
      const canvas = await renderElementToCanvas(elementRef.current);
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `${filename}.png`;
      link.click();
    } catch (error) {
      console.error('خطأ أثناء تصدير الصورة:', error);
    }
  };

  const exportAsPDF = async (elementRef, filename) => {
    if (!elementRef.current) return;
    try {
      const canvas = await renderElementToCanvas(elementRef.current);
      const imgData = canvas.toDataURL('image/png');
      const imgWidthPx = canvas.width;
      const imgHeightPx = canvas.height;
      const orientation = imgWidthPx >= imgHeightPx ? 'landscape' : 'portrait';

      // مقاس الصفحة يطابق أبعاد الصورة بالكامل عشان الجدول يطلع كامل بدون قص
      const pdf = new jsPDF({
        orientation,
        unit: 'px',
        format: [imgWidthPx, imgHeightPx],
        hotfixes: ['px_scaling'],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidthPx, imgHeightPx);
      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('خطأ أثناء تصدير PDF:', error);
    }
  };

  const renderHeader = () => (
    <div style={styles.headerRow}>
      <div style={styles.headerRight}>
        <p>مديرية التربية والتعليم</p>
        <p>إدارة التعليم التجاري</p>
        <p>مكتب توجيه المواد التجارية</p>
      </div>
      <div style={styles.headerCenter}>
        <h2 style={{ margin: '30px 0 0 0', fontSize: '22px', fontWeight: 'bold' }}>
        الموجهون العموم والأوائل
        <br/>
        و الموجهون
        </h2>
      </div>
      <div style={styles.headerLeft} data-export-header-dates="true">
        <div style={styles.dateLine} dir="ltr">
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromYear}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, fromYear: e.target.value }))}
            style={styles.yearInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromMonth}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, fromMonth: e.target.value }))}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromDay}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, fromDay: e.target.value }))}
            style={styles.blankDateInput}
          />
          <span>من</span>
        </div>
        <div style={{ ...styles.dateLine, marginTop: '6px' }} dir="ltr">
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toYear}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, toYear: e.target.value }))}
            style={styles.yearInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toMonth}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, toMonth: e.target.value }))}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toDay}
            onChange={(e) => setHeaderInfo(prev => ({ ...prev, toDay: e.target.value }))}
            style={styles.blankDateInput}
          />
          <span>إلى</span>
        </div>
      </div>
    </div>
  );

  const RenderFooter = () => (
    <div style={styles.footerRow}>
      <div style={styles.footerCol}><p>مدير مكتب التوجيه</p></div>
      <div style={styles.footerCol}><p>مدير إدارة التعليم التجاري</p></div>
      <div style={styles.footerCol}>
        <p>يعتمد ،،</p>
        <p style={{ fontWeight: 'bold', marginTop: '15px' }}>مدير عام التعليم الفني</p>
      </div>
    </div>
  );

  const renderDayThWithSplitDate = (dayName, prefix, datesState, setDatesState) => (
    <th style={styles.dayCol}>
      <div style={{ fontWeight: 'bold', marginBottom: '4px', fontSize: '17px' }}>{dayName}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
        <input
          type="text"
          autoComplete="off"
          value={datesState[`${prefix}1`]}
          onChange={(e) => setDatesState({ ...datesState, [`${prefix}1`]: e.target.value })}
          style={styles.splitDateInput}
        />
        <span style={{ fontSize: '17px', fontWeight: 'bold' }}>/</span>
        <input
          type="text"
          autoComplete="off"
          value={datesState[`${prefix}2`]}
          onChange={(e) => setDatesState({ ...datesState, [`${prefix}2`]: e.target.value })}
          style={styles.splitDateInput}
        />
      </div>
    </th>
  );

  return (
    <div style={styles.container}>

      {/* ======================= الجدول الأول (من الأحد إلى الخميس) ======================= */}
      <div style={styles.tableCard}>
        <div style={styles.actionsBar}>
          <button style={styles.pngBtn} onClick={() => exportAsImage(table1Ref, 'جدول_الأحد')}>🖼️ حفظ صورة</button>
          <button style={styles.pdfBtn} onClick={() => exportAsPDF(table1Ref, 'جدول_الأحد')}>📄 حفظ PDF</button>
          <button style={styles.toggleNotesBtn} onClick={() => setShowNotes1(prev => !prev)}>
            {showNotes1 ? '🙈 إخفاء الملاحظات' : '👁️ إظهار الملاحظات'}
          </button>
          <button style={styles.clearNameBtn} onClick={clearNamesOnly1}>❌ مسح الأسماء</button>
          <button style={styles.restoreBtn} onClick={restoreDefault1}>🔄 استعادة الأسماء الأصلية</button>
          <button style={styles.clearFieldsBtn} onClick={clearFields1}>🧹 تفريغ الخانات</button>
          <button style={styles.restoreFieldsBtn} onClick={restoreFields1}>↩️ استعادة الخانات</button>
        </div>

        <div className="gdwal-wrapper">
          <div ref={table1Ref} className="gdwal-page" style={styles.documentPage} dir="rtl">
            {renderHeader()}
            <table className="doc-table" style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.idCol}>م</th>
                  <th style={styles.nameCol}>الاسم</th>
                  <th style={styles.subjectCol}>المادة</th>
                  {renderDayThWithSplitDate('الأحد', 'sun', dates1, setDates1)}
                  {renderDayThWithSplitDate('الإثنين', 'mon', dates1, setDates1)}
                  {renderDayThWithSplitDate('الثلاثاء', 'tue', dates1, setDates1)}
                  {renderDayThWithSplitDate('الأربعاء', 'wed', dates1, setDates1)}
                  {renderDayThWithSplitDate('الخميس', 'thu', dates1, setDates1)}
                  {showNotes1 && <th style={styles.notesCol}>ملاحظات</th>}
                </tr>
              </thead>
              <tbody>
                {tableData1.map((row, idx) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 'bold' }}>{row.id}</td>
                    <td style={styles.nameCol}>
                      <input autoComplete="off" style={styles.nameColumnInput} value={row.name} onChange={(e) => handleInput1Change(idx, 'name', e.target.value)} />
                    </td>
                    <td style={styles.subjectCol}>
                      <input autoComplete="off" style={styles.subjectColumnInput} value={row.subject} onChange={(e) => handleInput1Change(idx, 'subject', e.target.value)} />
                    </td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.sun} onChange={(e) => handleInput1Change(idx, 'sun', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.mon} onChange={(e) => handleInput1Change(idx, 'mon', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.tue} onChange={(e) => handleInput1Change(idx, 'tue', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.wed} onChange={(e) => handleInput1Change(idx, 'wed', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.thu} onChange={(e) => handleInput1Change(idx, 'thu', e.target.value)} /></td>
                    {showNotes1 && (
                      <td style={styles.notesCol}><input autoComplete="off" style={styles.notesColumnInput} value={row.notes || ''} onChange={(e) => handleInput1Change(idx, 'notes', e.target.value)} /></td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            <RenderFooter />

            <div className="no-print" style={{ textAlign: 'center', marginTop: '10px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button style={styles.addRowBtnInside} onClick={addRow1}>➕ إضافة صف جديد</button>
              <button style={styles.removeRowBtnInside} onClick={removeRow1}>🗑️ مسح صف</button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================= الجدول الثاني (من السبت إلى الخميس) ======================= */}
      <div style={styles.tableCard}>
        <div style={styles.actionsBar}>
          <button style={styles.pngBtn} onClick={() => exportAsImage(table2Ref, 'جدول_السبت')}>🖼️ حفظ صورة</button>
          <button style={styles.pdfBtn} onClick={() => exportAsPDF(table2Ref, 'جدول_السبت')}>📄 حفظ PDF</button>
          <button style={styles.toggleNotesBtn} onClick={() => setShowNotes2(prev => !prev)}>
            {showNotes2 ? '🙈 إخفاء الملاحظات' : '👁️ إظهار الملاحظات'}
          </button>
          <button style={styles.clearNameBtn} onClick={clearNamesOnly2}>❌ مسح الأسماء</button>
          <button style={styles.restoreBtn} onClick={restoreDefault2}>🔄 استعادة الأسماء الأصلية</button>
          <button style={styles.clearFieldsBtn} onClick={clearFields2}>🧹 تفريغ الخانات</button>
          <button style={styles.restoreFieldsBtn} onClick={restoreFields2}>↩️ استعادة الخانات</button>
        </div>

        <div className="gdwal-wrapper">
          <div ref={table2Ref} className="gdwal-page" style={styles.documentPage} dir="rtl">
            {renderHeader()}
            <table className="doc-table" style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.idCol}>م</th>
                  <th style={styles.nameCol}>الاسم</th>
                  <th style={styles.subjectCol}>المادة</th>
                  {renderDayThWithSplitDate('السبت', 'sat', dates2, setDates2)}
                  {renderDayThWithSplitDate('الأحد', 'sun', dates2, setDates2)}
                  {renderDayThWithSplitDate('الإثنين', 'mon', dates2, setDates2)}
                  {renderDayThWithSplitDate('الثلاثاء', 'tue', dates2, setDates2)}
                  {renderDayThWithSplitDate('الأربعاء', 'wed', dates2, setDates2)}
                  {renderDayThWithSplitDate('الخميس', 'thu', dates2, setDates2)}
                  {showNotes2 && <th style={styles.notesCol}>ملاحظات</th>}
                </tr>
              </thead>
              <tbody>
                {tableData2.map((row, idx) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 'bold' }}>{row.id}</td>
                    <td style={styles.nameCol}>
                      <input autoComplete="off" style={styles.nameColumnInput} value={row.name} onChange={(e) => handleInput2Change(idx, 'name', e.target.value)} />
                    </td>
                    <td style={styles.subjectCol}>
                      <input autoComplete="off" style={styles.subjectColumnInput} value={row.subject} onChange={(e) => handleInput2Change(idx, 'subject', e.target.value)} />
                    </td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.sat} onChange={(e) => handleInput2Change(idx, 'sat', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.sun} onChange={(e) => handleInput2Change(idx, 'sun', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.mon} onChange={(e) => handleInput2Change(idx, 'mon', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.tue} onChange={(e) => handleInput2Change(idx, 'tue', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.wed} onChange={(e) => handleInput2Change(idx, 'wed', e.target.value)} /></td>
                    <td style={styles.dayCol}><input autoComplete="off" style={styles.tableCellBoldInput} value={row.thu} onChange={(e) => handleInput2Change(idx, 'thu', e.target.value)} /></td>
                    {showNotes2 && (
                      <td style={styles.notesCol}><input autoComplete="off" style={styles.notesColumnInput} value={row.notes} onChange={(e) => handleInput2Change(idx, 'notes', e.target.value)} /></td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            <RenderFooter />

            <div className="no-print" style={{ textAlign: 'center', marginTop: '10px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button style={styles.addRowBtnInside} onClick={addRow2}>➕ إضافة صف جديد</button>
              <button style={styles.removeRowBtnInside} onClick={removeRow2}>🗑️ مسح صف</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '30px 10px',
    backgroundColor: '#eceff1',
    minHeight: '100vh',
    width: '100%',
    boxSizing: 'border-box',
    marginTop: '90px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  tableCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '50px',
    width: '100%',
  },
  actionsBar: {
    display: 'flex',
    gap: '10px',
    marginBottom: '15px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  pngBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#00695c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  pdfBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#c62828', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  toggleNotesBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#6a1b9a', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  clearNameBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#ef6c00', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  restoreBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  clearFieldsBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#455a64', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  restoreFieldsBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#0277bd', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  addRowBtnInside: {
    padding: '6px 16px',
    fontSize: '17px',
    fontWeight: 'bold',
    backgroundColor: '#1976d2',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  removeRowBtnInside: {
    padding: '6px 16px',
    fontSize: '17px',
    fontWeight: 'bold',
    backgroundColor: '#d32f2f',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  documentPage: {
    backgroundColor: '#ffffff',
    padding: '25px 35px',
    border: '1px solid #b0bec5',
    boxShadow: '0 0 12px rgba(0,0,0,0.1)',
    color: '#000000',
    boxSizing: 'border-box',
    margin: '0 auto',
    fontWeight: 'bold',
  },
  headerRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', fontSize: '17px', fontWeight: 'bold',
  },
  headerRight: { textAlign: 'right', lineHeight: '1.5' },
  headerCenter: { textAlign: 'center' },
  headerLeft: { textAlign: 'left', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minWidth: '240px' },
  dateLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  blankDateInput: {
    border: 'none',
    outline: 'none',
    fontSize: '18px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    background: 'transparent',
    textAlign: 'center',
    width: '60px',
    borderBottom: '1px solid #000',
    padding: '2px 2px',
  },
  yearInput: {
    border: 'none',
    outline: 'none',
    fontSize: '18px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    background: 'transparent',
    textAlign: 'center',
    width: '60px',
    borderBottom: 'none',
    padding: '2px 2px',
  },
  splitDateInput: {
    border: 'none',
    outline: 'none',
    fontSize: '17px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    background: 'transparent',
    textAlign: 'center',
    width: '38px',
    borderBottom: '1px dashed #666',
    marginTop: '2px',
    padding: '2px 0',
  },
  sectionTitle: {
    margin: '15px 0 8px 0', fontSize: '18px', fontWeight: 'bold', color: '#333', textAlign: 'right',
  },
  table: {
    width: '100%', borderCollapse: 'collapse', border: '2px solid #000000', marginBottom: '10px',
  },
  idCol: {
    width: '35px', minWidth: '35px', maxWidth: '35px',
  },
  nameCol: {
    width: '200px', minWidth: '200px', maxWidth: '200px',
  },
  subjectCol: {
    width: '150px', minWidth: '150px', maxWidth: '150px',
  },
  notesCol: {
    width: '80px', minWidth: '80px', maxWidth: '80px',
  },
  dayCol: {
    verticalAlign: 'middle',
  },
  nameColumnInput: {
    width: '100%', border: 'none', outline: 'none', padding: '5px 2px', fontSize: '16px', fontFamily: 'inherit', fontWeight: 'bold', backgroundColor: 'transparent', textAlign: 'center', display: 'block', boxSizing: 'border-box',
  },
  subjectColumnInput: {
    width: '100%', border: 'none', outline: 'none', padding: '5px 2px', fontSize: '16px', fontFamily: 'inherit', fontWeight: 'bold', backgroundColor: 'transparent', textAlign: 'center', display: 'block', boxSizing: 'border-box',
  },
  notesColumnInput: {
    width: '100%', border: 'none', outline: 'none', padding: '5px 2px', fontSize: '15px', fontFamily: 'inherit', fontWeight: 'bold', backgroundColor: 'transparent', textAlign: 'center', display: 'block', boxSizing: 'border-box',
  },
  tableCellBoldInput: {
    width: '100%', border: 'none', outline: 'none', padding: '5px 2px', fontSize: '18px', fontFamily: 'inherit', fontWeight: 'bold', backgroundColor: 'transparent', textAlign: 'center', display: 'block', boxSizing: 'border-box',
  },
  footerRow: {
    display: 'flex', justifyContent: 'space-between', marginTop: '20px', padding: '0 10px', fontSize: '17px', fontWeight: 'bold', textAlign: 'center',
  },
  footerCol: { flex: 1 },
};

export default Gdwal;