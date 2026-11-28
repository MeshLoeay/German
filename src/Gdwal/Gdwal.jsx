import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Gdwal = () => {
  const table1Ref = useRef(null);
  const table2Ref = useRef(null);

  // قائمة الأسماء الموحدة والمواد للجداول
  const defaultTeachers = [
    { id: 1, name: 'سامي عبد الرحمن إبراهيم', subject: 'محاسبة مالية' },
    { id: 2, name: 'مصطفى عبد الحكيم صابر', subject: 'س . ف .' },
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
    return saved ? JSON.parse(saved) : defaultTeachers.map(item => ({ ...item, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }));
  });

  // 2. بيانات الجدول الثاني (السبت - الخميس)
  const [tableData2, setTableData2] = useState(() => {
    const saved = localStorage.getItem('gdwal_tableData2');
    return saved ? JSON.parse(saved) : defaultTeachers.map(item => ({ ...item, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' }));
  });

  // 3. تواريخ أسفل أيام الأسبوع للجدول الأول
  const [dates1, setDates1] = useState(() => {
    const saved = localStorage.getItem('gdwal_dates1');
    return saved ? JSON.parse(saved) : { sun1: '', sun2: '', mon1: '', mon2: '', tue1: '', tue2: '', wed1: '', wed2: '', thu1: '', thu2: '' };
  });

  // 4. تواريخ أسفل أيام الأسبوع للجدول الثاني
  const [dates2, setDates2] = useState(() => {
    const saved = localStorage.getItem('gdwal_dates2');
    return saved ? JSON.parse(saved) : { sat1: '', sat2: '', sun1: '', sun2: '', mon1: '', mon2: '', tue1: '', tue2: '', wed1: '', wed2: '', thu1: '', thu2: '' };
  });

  // 5. بيانات الهيدر المزدوج للتاريخ (السنة العربية ٢٠٢٦)
  const [headerInfo, setHeaderInfo] = useState(() => {
    const saved = localStorage.getItem('gdwal_headerInfo');
    return saved ? JSON.parse(saved) : { fromDay: '', fromMonth: '', fromYear: '٢٠٢٦', toDay: '', toMonth: '', toYear: '٢٠٢٦' };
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
    const styleTag = document.createElement('style');
    styleTag.id = 'table-responsive-styles';
    styleTag.innerHTML = `
      .doc-table {
        table-layout: fixed !important;
      }
      .doc-table th, .doc-table td {
        border: 1px solid #000 !important;
        padding: 11px 2px !important;
        text-align: center;
        vertical-align: middle;
        box-sizing: border-box;
        overflow: hidden;
      }
      .doc-table th {
        background-color: #f8f9fa;
        font-size: 17px;
        font-weight: bold;
        line-height: 1.5;
      }
      .doc-table input {
        line-height: 1.5 !important;
        height: 100% !important;
        min-height: 26px !important;
        padding: 5px 2px !important;
        margin: 0 !important;
        box-sizing: border-box !important;
        border: none !important;
        outline: none !important;
        background: transparent !important;
        vertical-align: middle !important;
        font-weight: bold !important;
        width: 100% !important;
      }
      .doc-table input:focus {
        background-color: #e8f0fe !important;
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

  const clearNamesAndSubjects1 = () => setTableData1(tableData1.map(row => ({ ...row, name: '', subject: '' })));
  const clearNamesAndSubjects2 = () => setTableData2(tableData2.map(row => ({ ...row, name: '', subject: '' })));

  const restoreDefault1 = () => {
    setTableData1(defaultTeachers.map(item => ({ ...item, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  const restoreDefault2 = () => {
    setTableData2(defaultTeachers.map(item => ({ ...item, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  };

  const clearFields1 = () => setTableData1(tableData1.map(row => ({ ...row, sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));
  const clearFields2 = () => setTableData2(tableData2.map(row => ({ ...row, sat: '', sun: '', mon: '', tue: '', wed: '', thu: '', notes: '' })));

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

  const exportAsImage = async (elementRef, filename) => {
    if (!elementRef.current) return;
    const hideElements = elementRef.current.querySelectorAll('.no-print');
    hideElements.forEach(el => (el.style.display = 'none'));

    try {
      const canvas = await html2canvas(elementRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `${filename}.png`;
      link.click();
    } catch (error) {
      console.error('خطأ أثناء تصدير الصورة:', error);
    } finally {
      hideElements.forEach(el => (el.style.display = 'block'));
    }
  };

  const exportAsPDF = async (elementRef, filename) => {
    if (!elementRef.current) return;
    const hideElements = elementRef.current.querySelectorAll('.no-print');
    hideElements.forEach(el => (el.style.display = 'none'));

    try {
      const canvas = await html2canvas(elementRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        scrollY: -window.scrollY
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('خطأ أثناء تصدير PDF:', error);
    } finally {
      hideElements.forEach(el => (el.style.display = 'block'));
    }
  };

  const RenderHeader = () => (
    <div style={styles.headerRow}>
      <div style={styles.headerRight}>
        <p>مديرية التربية والتعليم</p>
        <p>إدارة التعليم التجاري</p>
        <p>مكتب توجيه المواد التجارية</p>
      </div>
      <div style={styles.headerCenter}>
        <h2 style={{ margin: '0 0 5px 0', fontSize: '22px', fontWeight: 'bold' }}>الموجهون العموم والأوائل</h2>
        <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>والموجهون</h3>
      </div>
      <div style={styles.headerLeft}>
        <div style={styles.dateLine}>
          <span>من</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromDay}
            onChange={(e) => setHeaderInfo({ ...headerInfo, fromDay: e.target.value })}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromMonth}
            onChange={(e) => setHeaderInfo({ ...headerInfo, fromMonth: e.target.value })}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.fromYear}
            onChange={(e) => setHeaderInfo({ ...headerInfo, fromYear: e.target.value })}
            style={styles.yearInput}
          />
        </div>
        <div style={{ ...styles.dateLine, marginTop: '6px' }}>
          <span>إلى</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toDay}
            onChange={(e) => setHeaderInfo({ ...headerInfo, toDay: e.target.value })}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toMonth}
            onChange={(e) => setHeaderInfo({ ...headerInfo, toMonth: e.target.value })}
            style={styles.blankDateInput}
          />
          <span>/</span>
          <input
            type="text"
            autoComplete="off"
            value={headerInfo.toYear}
            onChange={(e) => setHeaderInfo({ ...headerInfo, toYear: e.target.value })}
            style={styles.yearInput}
          />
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
          <button style={styles.clearNameBtn} onClick={clearNamesAndSubjects1}>❌ مسح الأسماء والمواد</button>
          <button style={styles.restoreBtn} onClick={restoreDefault1}>🔄 استعادة الأسماء الأصلية</button>
          <button style={styles.clearFieldsBtn} onClick={clearFields1}>🧹 تفريغ الخانات</button>
        </div>

        <div style={styles.tableWrapper}>
          <div ref={table1Ref} style={styles.documentPage} dir="rtl">
            <RenderHeader />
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
                  <th style={styles.notesCol}>ملاحظات</th>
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
                    <td style={styles.notesCol}><input autoComplete="off" style={styles.notesColumnInput} value={row.notes || ''} onChange={(e) => handleInput1Change(idx, 'notes', e.target.value)} /></td>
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
          <button style={styles.clearNameBtn} onClick={clearNamesAndSubjects2}>❌ مسح الأسماء والمواد</button>
          <button style={styles.restoreBtn} onClick={restoreDefault2}>🔄 استعادة الأسماء الأصلية</button>
          <button style={styles.clearFieldsBtn} onClick={clearFields2}>🧹 تفريغ الخانات</button>
        </div>

        <div style={styles.tableWrapper}>
          <div ref={table2Ref} style={styles.documentPage} dir="rtl">
            <RenderHeader />
            <h4 style={styles.sectionTitle}>الجدول الثاني (من السبت إلى الخميس)</h4>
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
                  <th style={styles.notesCol}>ملاحظات</th>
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
                    <td style={styles.notesCol}><input autoComplete="off" style={styles.notesColumnInput} value={row.notes} onChange={(e) => handleInput2Change(idx, 'notes', e.target.value)} /></td>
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
    position:'absolute',
    top:"90px",
    right:'0',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  tableCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '50px',
    width: '100%',
  },
  tableWrapper: {
    width: '1050px',
    maxWidth: '1250px',
    overflowX: 'auto',
    paddingBottom: '10px',
    margin: '0 auto',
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
  clearNameBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#ef6c00', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  restoreBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  clearFieldsBtn: {
    padding: '8px 16px', fontSize: '17px', fontWeight: 'bold', backgroundColor: '#455a64', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer',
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
    width: '1500px',
    minWidth: '1050px',
    position: 'relative',
    right: '0',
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
  headerLeft: { textAlign: 'left', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },
  dateLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  blankDateInput: {
    border: 'none',
    outline: 'none',
    fontSize: '18px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    background: 'transparent',
    textAlign: 'center',
    width: '45px',
    borderBottom: '1px solid #000',
    padding: '2px 0',
  },
  yearInput: {
    border: 'none',
    outline: 'none',
    fontSize: '18px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    background: 'transparent',
    textAlign: 'center',
    width: '55px',
    borderBottom: 'none',
    padding: '2px 0',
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
    width: '160px', minWidth: '160px', maxWidth: '160px',
  },
  notesCol: {
    width: '100px', minWidth: '100px', maxWidth: '100px',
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