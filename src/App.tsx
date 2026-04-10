import React, { useState, useEffect } from 'react';

// --- 1. STYLING & ANIMATIE (De 'Vibes') ---
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @import url('https://fonts.googleapis.com/css2?family=Exo:wght@100..900&family=Poppins:wght@100..900&family=Varela+Round&display=swap');

  @keyframes textHintPulse {
    0% { transform: scale(1); text-shadow: none; }
    50% { transform: scale(1.05); text-shadow: 0 0 10px rgba(59, 130, 246, 0.5); }
    100% { transform: scale(1); text-shadow: none; }
  }
`;
document.head.appendChild(styleTag);

export default function App() {
  // --- 2. DE STATE (Het geheugen van je app) ---
  const [isProUser, setIsProUser] = useState(false); // Zet op 'true' om Pro te testen
  const [showPaywall, setShowPaywall] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const [data, setData] = useState(() => {
    const opgeslagen = localStorage.getItem('bottleCounter_Final');
    return opgeslagen
      ? JSON.parse(opgeslagen)
      : {
          saldo: 0,
          aantallen: {
            blik: 0,
            fles: 0,
            leegKrat: 0,
            bierKrat: 0,
            klapKrat: 0,
          },
          goalName: 'Pizza Avond',
          goalPrice: 15.0,
          themeBg: '#e0e5ec',
          themeAccent: '#31456a',
          themeFont: "'Exo', sans-serif",
        };
  });

  useEffect(() => {
    localStorage.setItem('bottleCounter_Final', JSON.stringify(data));
  }, [data]);

  // --- 3. LOGICA (Hoe de knoppen werken) ---
  const mutate = (type, waarde, op) => {
    const factor = op === 'plus' ? 1 : -1;
    setData((prev) => ({
      ...prev,
      saldo: Math.max(0, prev.saldo + waarde * factor),
      aantallen: {
        ...prev.aantallen,
        [type]: Math.max(0, prev.aantallen[type] + factor),
      },
    }));
  };

  const progressPercentage = Math.min(100, (data.saldo / data.goalPrice) * 100);

  // --- 4. HET ONTWERP (De HTML/JSX) ---
  return (
    <div
      style={{
        ...pageStyle,
        backgroundColor: data.themeBg,
        fontFamily: data.themeFont,
      }}
    >
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <header style={headerStyle}>
          <div style={logoContainer3D}>
            <div style={neumorphicBottle}>
              <div
                style={{ ...bottleFill, height: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          <h1
            style={{
              ...exoTitle,
              color: data.themeAccent,
              fontFamily: data.themeFont,
            }}
          >
            BOTTLE COUNTER
          </h1>
        </header>

        {/* SALDO SCHERM */}
        <div style={screen3D} onClick={() => setShowReward(!showReward)}>
          <div style={labelExo}>
            {showReward
              ? `Voortgang naar ${data.goalName}`
              : 'Totaal aan statiegeld'}
          </div>
          <div
            style={{
              ...amountExo,
              color: data.themeAccent,
              animation: 'textHintPulse 2s ease-in-out infinite',
            }}
          >
            {showReward
              ? `${progressPercentage.toFixed(0)}%`
              : `€ ${data.saldo.toFixed(2)}`}
          </div>
          {showReward && (
            <div style={subLabelExo}>
              Nog € {Math.max(0, data.goalPrice - data.saldo).toFixed(2)} te
              gaan
            </div>
          )}
        </div>

        {/* INSTELLINGEN (SPAARDOEL & THEMA) */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <button
            style={textBtn}
            onClick={() => isProUser ? setShowSettings(!showSettings) : setShowPaywall(true)}
          >
            {showSettings
              ? 'Instellingen sluiten'
              : 'Spaardoel & Thema aanpassen'}{' '}
            {!isProUser && '🔒'}
          </button>

          {showSettings && (
            <div style={editGoalContainer}>
              <h3 style={settingsHeader}>Spaardoel</h3>
              <input
                type="text"
                placeholder="Naam (bijv. Pizza)"
                value={data.goalName}
                onChange={(e) => setData({ ...data, goalName: e.target.value })}
                style={inputStyle}
              />
              <input
                type="number"
                placeholder="Prijs"
                value={data.goalPrice}
                onChange={(e) =>
                  setData({
                    ...data,
                    goalPrice: parseFloat(e.target.value) || 0,
                  })
                }
                style={inputStyle}
              />

              {isProUser ? (
                <div
                  style={{
                    marginTop: '15px',
                    borderTop: '1px solid #d1d9e6',
                    paddingTop: '15px',
                  }}
                >
                  <h3 style={settingsHeader}>Thema (Pro)</h3>
                  <div style={themeControl}>
                    <span>Achtergrond:</span>
                    <input
                      type="color"
                      value={data.themeBg}
                      onChange={(e) =>
                        setData({ ...data, themeBg: e.target.value })
                      }
                    />
                  </div>
                  <div style={themeControl}>
                    <span>Accentkleur:</span>
                    <input
                      type="color"
                      value={data.themeAccent}
                      onChange={(e) =>
                        setData({ ...data, themeAccent: e.target.value })
                      }
                    />
                  </div>
                </div>
              ) : (
                <button onClick={() => setShowPaywall(true)} style={unlockBtn}>
                  ONTGRENDEL PRO THEMA'S
                </button>
              )}
            </div>
          )}
        </div>

        {/* DE LIJST MET ITEMS */}
        <div style={listStyle}>
          <ItemCard
            label="Blikje / Flesje"
            price={0.15}
            count={data.aantallen.blik}
            onPlus={() => mutate('blik', 0.15, 'plus')}
            onMin={() => mutate('blik', 0.15, 'min')}
            color="#3b82f6"
          />
          <ItemCard
            label="Grote Fles"
            price={0.25}
            count={data.aantallen.fles}
            onPlus={() => mutate('fles', 0.25, 'plus')}
            onMin={() => mutate('fles', 0.25, 'min')}
            color="#6366f1"
          />
          <ItemCard
            label="Lege Bierkrat"
            price={1.5}
            count={data.aantallen.leegKrat}
            onPlus={() => mutate('leegKrat', 1.5, 'plus')}
            onMin={() => mutate('leegKrat', 1.5, 'min')}
            color="#8b5cf6"
          />
          <ItemCard
            label="Volle Bierkrat"
            price={3.9}
            count={data.aantallen.bierKrat}
            onPlus={() => mutate('bierKrat', 3.9, 'plus')}
            onMin={() => mutate('bierKrat', 3.9, 'min')}
            color="#ec4899"
          />
          <ItemCard
            label="Klapkrat"
            price={5.0}
            count={data.aantallen.klapKrat}
            onPlus={() => mutate('klapKrat', 5.0, 'plus')}
            onMin={() => mutate('klapKrat', 5.0, 'min')}
            color="#f43f5e"
          />
        </div>

        <button
          onClick={() => {
            if (window.confirm('Alles resetten?'))
              setData({
                ...data,
                saldo: 0,
                aantallen: {
                  blik: 0,
                  fles: 0,
                  leegKrat: 0,
                  bierKrat: 0,
                  klapKrat: 0,
                },
              });
          }}
          style={resetBtn3D}
        >
          RESET ALLES
        </button>

        {/* DE PAYWALL (POP-UP) */}
        {showPaywall && (
          <div style={modalOverlay}>
            <div style={modalContent}>
              <h2 style={{ color: '#31456a', marginBottom: '10px' }}>
                Upgrade naar PRO ✨
              </h2>
              <p style={{ fontSize: '0.85rem', marginBottom: '15px' }}>
                Kies je eigen kleuren, fonts en stel onbeperkt doelen in!
              </p>
              <button
                onClick={() => {
                  setIsProUser(true);
                  setShowPaywall(false);
                }}
                style={buyButton}
              >
                NU ONTGRENDELEN - € 1,49
              </button>
              <button
                onClick={() => setShowPaywall(false)}
                style={{ ...textBtn, marginTop: '10px' }}
              >
                Misschien later
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- 5. COMPONENT VOOR DE KAARTJES ---
const ItemCard = ({ label, price, count, onPlus, onMin, color }) => (
  <div style={card3D}>
    <div style={{ textAlign: 'left', flex: 1 }}>
      <div style={labelExoSmall}>{label}</div>
      <div style={{ fontSize: '0.75rem', color: '#a3b1c6' }}>
        € {price.toFixed(2)}
      </div>
      <div style={{ fontSize: '1.6rem', fontWeight: '900', color: color }}>
        {count} x
      </div>
    </div>
    <div style={{ display: 'flex', gap: '8px' }}>
      <button onClick={onMin} style={{ ...btn3D, color: color }}>
        -
      </button>
      <button onClick={onPlus} style={{ ...btn3D, color: color }}>
        +
      </button>
    </div>
  </div>
);

// --- 6. ALLE STYLES (Neumorphic) ---
const pageStyle = {
  minHeight: '100vh',
  padding: '30px 20px',
  transition: 'all 0.3s ease',
};
const headerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  marginBottom: '25px',
};
const exoTitle = {
  fontSize: '1.4rem',
  fontWeight: '900',
  letterSpacing: '2px',
};
const logoContainer3D = {
  width: '50px',
  height: '50px',
  backgroundColor: '#e0e5ec',
  borderRadius: '12px',
  boxShadow: '5px 5px 10px #b8b9be, -5px -5px 10px #ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
const neumorphicBottle = {
  width: '20px',
  height: '30px',
  backgroundColor: '#e0e5ec',
  clipPath:
    'polygon(35% 0%, 65% 0%, 65% 15%, 60% 15%, 60% 35%, 85% 50%, 85% 100%, 15% 100%, 15% 50%, 40% 35%, 40% 15%, 35% 15%)',
  boxShadow: 'inset 3px 3px 5px #b8b9be, inset -2px -2px 5px #ffffff',
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-end',
};
const bottleFill = {
  width: '100%',
  backgroundColor: '#3b82f6',
  transition: 'height 0.5s ease',
  opacity: 0.5,
};
const screen3D = {
  padding: '25px',
  backgroundColor: '#e0e5ec',
  borderRadius: '20px',
  boxShadow: 'inset 6px 6px 12px #b8b9be, inset -6px -6px 12px #ffffff',
  marginBottom: '20px',
  textAlign: 'center',
  cursor: 'pointer',
};
const amountExo = { fontSize: '2.2rem', fontWeight: '700', margin: '5px 0' };
const labelExo = {
  fontSize: '0.75rem',
  fontWeight: '800',
  color: '#9baacf',
  letterSpacing: '2px',
};
const subLabelExo = { fontSize: '0.65rem', color: '#a3b1c6' };
const textBtn = {
  background: 'none',
  border: 'none',
  color: '#9baacf',
  fontSize: '0.75rem',
  fontWeight: '700',
  cursor: 'pointer',
  textDecoration: 'underline',
};
const editGoalContainer = {
  marginTop: '10px',
  padding: '15px',
  backgroundColor: '#e0e5ec',
  borderRadius: '15px',
  boxShadow: 'inset 3px 3px 6px #b8b9be, inset -3px -3px 6px #ffffff',
};
const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  backgroundColor: '#e0e5ec',
  boxShadow: 'inset 2px 2px 4px #b8b9be, inset -2px -2px 4px #ffffff',
  width: '100%',
  boxSizing: 'border-box',
  marginBottom: '8px',
  color: '#31456a',
  fontSize: '0.8rem',
};
const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginBottom: '25px',
};
const card3D = {
  padding: '15px',
  backgroundColor: '#e0e5ec',
  borderRadius: '15px',
  boxShadow: '6px 6px 12px #b8b9be, -6px -6px 12px #ffffff',
  display: 'flex',
  alignItems: 'center',
};
const labelExoSmall = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: '#9baacf',
};
const btn3D = {
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  border: 'none',
  backgroundColor: '#e0e5ec',
  boxShadow: '3px 3px 6px #b8b9be, -3px -3px 6px #ffffff',
  cursor: 'pointer',
  fontSize: '1.4rem',
  fontWeight: '900',
};
const resetBtn3D = {
  width: '100%',
  padding: '12px',
  borderRadius: '12px',
  border: 'none',
  backgroundColor: '#e0e5ec',
  boxShadow: '4px 4px 8px #b8b9be, -4px -4px 8px #ffffff',
  color: '#f43f5e',
  fontWeight: '900',
  cursor: 'pointer',
};
const modalOverlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(224, 229, 236, 0.85)',
  backdropFilter: 'blur(8px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};
const modalContent = {
  width: '80%',
  maxWidth: '300px',
  backgroundColor: '#e0e5ec',
  padding: '25px',
  borderRadius: '25px',
  boxShadow: '15px 15px 40px #b8b9be, -15px -15px 40px #ffffff',
  textAlign: 'center',
};
const buyButton = {
  width: '100%',
  padding: '16px', // Iets dikker voor een 'premium' gevoel
  borderRadius: '14px', // Mooi afgerond
  border: 'none',
  // Een subtiele gradient van lichtblauw naar donkerblauw
  background: 'linear-gradient(145deg, #4da3ff, #357ae8)',
  color: '#fff',
  fontWeight: '900',
  fontSize: '1rem', // Iets groter lettertype
  letterSpacing: '1px', // Professionele letterafstand
  cursor: 'pointer',
  // De Neumorphic schaduw die de knop laat 'zweven'
  boxShadow: '6px 6px 12px #b8b9be, -2px -2px 8px rgba(255, 255, 255, 0.5)',
  // Een zachte animatie voor als je eroverheen zweeft
  transition: 'all 0.2s ease-in-out',
};
const themeControl = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: '8px 0',
  fontSize: '0.75rem',
};
const unlockBtn = {
  marginTop: '5px',
  padding: '8px',
  backgroundColor: '#3b82f6',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '800',
  cursor: 'pointer',
  fontSize: '0.65rem',
};
const settingsHeader = {
  fontSize: '0.8rem',
  fontWeight: '900',
  color: '#31456a',
  textAlign: 'left',
  marginBottom: '5px',
};
