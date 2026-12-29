import { ImageResponse } from 'next/og';
import { SITE } from '@/data/projects';

export const alt = `${SITE.fullName} — Web Developer`;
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
          backgroundColor: '#F5F0E9',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          border: '16px solid #001E25',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: '#6B6B68',
          }}
        >
          <span>{SITE.role}</span>
          <span>{SITE.location.toUpperCase()}</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              fontSize: 168,
              fontWeight: 900,
              lineHeight: 0.85,
              letterSpacing: '-0.04em',
              color: '#001E25',
            }}
          >
            <span>{SITE.brand}</span>
            <span style={{ color: '#E63A3F' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 34,
              fontWeight: 500,
              color: '#001E25',
              maxWidth: 900,
            }}
          >
            {`${SITE.fullName} — Laravel, CodeIgniter 4, Filament v3 & React Native (Expo)`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #C7BEB5',
            paddingTop: 24,
            fontSize: 22,
            color: '#B92532',
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          <span>{SITE.status.toUpperCase()}</span>
          <span style={{ color: '#001E25' }}>PORTFOLIO {SITE.year}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
