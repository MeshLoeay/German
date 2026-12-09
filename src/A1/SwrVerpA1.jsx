import React from 'react';

const SchoolFieldResearch = () => {
  const images = Array.from({ length: 7 }, (_, i) => `A1-Verp-${i + 1}.jpg`);

  return (
    <div className="edit-p7s-one container">
      <div className="one">
        <h2>Nominativ - Akkusativ - Dativ</h2>
        {images.map((img, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              margin: '24px 0',
            }}
          >
            <img
              src={`${process.env.PUBLIC_URL}/SwrVerpA1/${img}`}
              alt={`صورة ${index + 1}`}
              loading="lazy"
              style={{
                width: '90vw',
                maxWidth: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
            <span
              style={{
                marginTop: '6px',
                backgroundColor: '#e11d48',
                color: '#ffffff',
                padding: '6px 18px',
                borderRadius: '30px 6px 30px 6px',
                fontSize: '0.95rem',
                fontWeight: '700',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.18)',
              }}
            >
              {index + 1} / {images.length}
            </span>
          </div>
        ))}
        <h3 style={{ fontSize: '1rem', textAlign: 'center' }}>
          ❤️ متنساش تدعيلى لو سهلت عليك المعلومه ❤️
        </h3>
      </div>
    </div>
  );
};

export default SchoolFieldResearch;