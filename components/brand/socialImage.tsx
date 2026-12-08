import { ImageResponse } from 'next/og';
import { MA_PATH } from '@/components/brand/ma-path';
import { getContent } from '@/content';

const t = getContent('en');

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

/**
 * Open Graph / Twitter card: the logo on navy, 1200 × 630 PNG. Served by the
 * /opengraph-image and /twitter-image routes and referenced from lib/metadata.ts.
 * (Route handlers rather than the file convention: at the app root, outside any
 * layout, the file convention resolves without metadataBase and warns at build.)
 */
export function socialImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0B2545',
        padding: '72px 80px',
        color: '#FFFFFF',
      }}
    >
      <svg width="132" height="132" viewBox="0 0 120 120">
        <rect width="120" height="120" fill="#FFFFFF" />
        <path d={MA_PATH} fill="#0B2545" />
        <rect x="40" y="86" width="40" height="3" fill="#8DB0EC" />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 64, letterSpacing: -1, lineHeight: 1.1 }}>{t.meta.siteName}</div>
        <div style={{ marginTop: 20, fontSize: 30, color: '#8DB0EC' }}>{t.meta.tagline}</div>
      </div>
      <div style={{ display: 'flex', height: 3, width: 160, background: '#1F4FA3' }} />
    </div>,
    SOCIAL_IMAGE_SIZE,
  );
}
