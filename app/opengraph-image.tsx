import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#ffffff',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#047857',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 700,
            }}
          >
            PB
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            <span>Pas</span>
            <span style={{ color: '#34d399' }}>Bureau</span>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              fontSize: '18px',
              color: '#a1a1aa',
              border: '1px solid #27272a',
              padding: '8px 16px',
              borderRadius: '999px',
            }}
          >
            Comparateur France 2026
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Le bon tapis de marche sous bureau, sans erreur de taille ni de bruit.
          </div>
          <div style={{ display: 'flex', fontSize: '25px', color: '#a1a1aa', lineHeight: 1.35 }}>
            22 walking pads et tapis compacts · Filtres temps reel · Quiz 4 questions · 16 duels
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '28px',
            fontSize: '20px',
            color: '#34d399',
            fontWeight: 600,
          }}
        >
          <span>Decibels mesures</span>
          <span>·</span>
          <span>Hauteur pliee &lt; 14 cm</span>
          <span>·</span>
          <span>Prix multi-marchands</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
