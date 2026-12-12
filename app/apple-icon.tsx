import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          borderRadius: '36px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: '76px',
            fontWeight: 800,
            letterSpacing: '-0.05em',
            color: '#ffffff',
            lineHeight: 1,
          }}
        >
          <span>Q</span>
          <span style={{ color: '#34d399' }}>T</span>
        </div>
        <div
          style={{
            marginTop: '14px',
            width: '112px',
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#10b981',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
