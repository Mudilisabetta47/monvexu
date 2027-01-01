import { ImageResponse } from 'next/og';
import { WORDMARK } from '@/components/ui/logo-paths';

export const alt = 'MONVEX – Deine Werbeagentur aus Bremen';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  const ww = 360;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FF4A1C', padding: 72, color: '#0B0B0D', fontFamily: 'sans-serif' }}>
        <svg width={ww} height={(ww * WORDMARK.height) / WORDMARK.width} viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}>
          <path d={WORDMARK.ember} fill="#FFFFFF" />
          <path d={WORDMARK.ink} fill="#0B0B0D" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 118, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <div style={{ display: 'flex' }}>DEINE</div>
          <div style={{ display: 'flex', color: '#FFFFFF' }}>WERBEAGENTUR</div>
          <div style={{ display: 'flex' }}>AUS BREMEN.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 700 }}>Websites · Social Media · Google Ads · Logos · Flyer</div>
      </div>
    ),
    size,
  );
}
